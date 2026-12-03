    class AutoLayoutEngine {
      static defaults() {
        return {
          rowGap: 20,        // free space between two stacked items of a column
          labelPad: 20,      // room for the caption above every component
          minChannel: 80,    // minimum horizontal distance between two columns
          trackPitch: 20,    // width reserved per vertical wire track
          subGap: 80,        // distance between independent sub-circuits
          inputAlign: 'smart', // 'smart' | 'left' | 'near'
          sweeps: 12
        };
      }

      /**
       * Computes new positions for all components (or only those in options.scope).
       * Does NOT modify the circuit. Returns { positions: Map(id -> {x, y}), info }.
       */
      static compute(circuit, options = {}) {
        let res = AutoLayoutEngine.computeOnce(circuit, options, null);
        const count = res.positions.size;
        if (count < 2 || count > 300 || (options && options.stabilize === false)) return res;
        for (let round = 0; round < 3; round++) {
          const next = AutoLayoutEngine.computeOnce(circuit, Object.assign({}, options, { refinePass: true }), res.positions);
          let same = next.positions.size === res.positions.size;
          if (same) {
            for (const [id, p] of next.positions) {
              const q = res.positions.get(id);
              if (!q || q.x !== p.x || q.y !== p.y) { same = false; break; }
            }
          }
          res = next;
          if (same) break;
        }
        return res;
      }

      static computeOnce(circuit, options = {}, previous = null) {
        const opt = Object.assign(AutoLayoutEngine.defaults(), options || {});
        const G = GRID_SIZE;
        const snap = (v) => Math.round(v / G) * G;
        const ceilG = (v) => Math.ceil(v / G) * G;
        const positions = new Map();
        const info = { subCircuits: 0, layers: 0, feedbackWires: 0, isolated: 0 };

        if (!circuit || !Array.isArray(circuit.components)) return { positions, info };
        const scope = opt.scope ? new Set(opt.scope) : null;
        const comps = circuit.components.filter(c => c && (!scope || scope.has(c.id)));
        if (comps.length === 0) return { positions, info };

        const nodes = comps.map((c, i) => ({
          id: c.id, comp: c, idx: i, dummy: false,
          w: ceilG(c.width || G), h: ceilG(c.height || G), pad: opt.labelPad,
          ox: previous && previous.has(c.id) ? previous.get(c.id).x : (Number.isFinite(c.x) ? c.x : 0),
          oy: previous && previous.has(c.id) ? previous.get(c.id).y : (Number.isFinite(c.y) ? c.y : 0),
          seq: Boolean(LAYOUT_SEQUENTIAL_TYPES[c.type]),
          isSource: !c.inputs || c.inputs.length === 0,
          out: [], in: [], layer: 0, pos: 0, lx: 0, ly: 0
        }));
        const nodeById = new Map();
        nodes.forEach(n => nodeById.set(n.id, n));

        const edges = [];
        for (const w of (circuit.wires || [])) {
          const root = circuit.resolveWireRoot ? circuit.resolveWireRoot(w) : { compId: w.fromCompId, pin: w.fromPin };
          const a = nodeById.get(root.compId);
          const b = nodeById.get(w.toCompId);
          if (!a || !b || a === b) continue;
          const outPin = a.comp.outputs && a.comp.outputs[root.pin];
          const inPin = b.comp.inputs && b.comp.inputs[w.toPin];
          if (!outPin || !inPin) continue;
          const e = { a, b, fromPin: root.pin, toPin: w.toPin, fy: snap(outPin.relY), ty: snap(inPin.relY), kind: 'fwd' };
          edges.push(e);
          a.out.push(e);
          b.in.push(e);
        }

        const uf = nodes.map((_, i) => i);
        const find = (i) => { while (uf[i] !== i) { uf[i] = uf[uf[i]]; i = uf[i]; } return i; };
        for (const e of edges) uf[find(e.a.idx)] = find(e.b.idx);
        const groups = new Map();
        for (const n of nodes) {
          const r = find(n.idx);
          if (!groups.has(r)) groups.set(r, { nodes: [], edges: [] });
          groups.get(r).nodes.push(n);
        }
        for (const e of edges) groups.get(find(e.a.idx)).edges.push(e);

        const subs = [];
        const singles = [];
        for (const g of groups.values()) {
          if (g.nodes.length === 1) { singles.push(g.nodes[0]); continue; }
          const res = AutoLayoutEngine.layoutSubCircuit(g.nodes, g.edges, opt);
          let minOx = Infinity, minOy = Infinity;
          for (const n of g.nodes) { if (n.ox < minOx) minOx = n.ox; if (n.oy < minOy) minOy = n.oy; }
          subs.push({ nodes: g.nodes, w: res.width, h: res.height, minOx, minOy, feedback: res.feedback });
          info.layers = Math.max(info.layers, res.layers);
          info.feedbackWires += res.feedback;
        }
        info.subCircuits = subs.length;
        info.isolated = singles.length;

        let anchorX = Infinity, anchorY = Infinity;
        for (const n of nodes) {
          const cx = Number.isFinite(n.comp.x) ? n.comp.x : 0, cy = Number.isFinite(n.comp.y) ? n.comp.y : 0;
          if (cx < anchorX) anchorX = cx;
          if (cy < anchorY) anchorY = cy;
        }
        if (opt.anchor && Number.isFinite(opt.anchor.x) && Number.isFinite(opt.anchor.y)) {
          anchorX = opt.anchor.x; anchorY = opt.anchor.y;
        }
        anchorX = snap(anchorX);
        anchorY = snap(anchorY) ;

        subs.sort((p, q) => (p.minOy - q.minOy) || (p.minOx - q.minOx));
        let area = 0, widest = 0;
        for (const s of subs) { area += (s.w + opt.subGap) * (s.h + opt.subGap); if (s.w > widest) widest = s.w; }
        const rowLimit = Math.max(widest, ceilG(Math.sqrt(area * 2.2)));

        let curX = 0, curY = 0, rowH = 0, totalW = 0;
        for (const s of subs) {
          const lane = s.feedback > 0 ? Math.min(4, s.feedback + 1) * G : 0;
          const bw = s.w + lane, bh = s.h + lane * 2;
          if (curX > 0 && curX + bw > rowLimit) { curX = 0; curY += rowH + opt.subGap; rowH = 0; }
          for (const n of s.nodes) positions.set(n.id, { x: anchorX + curX + n.lx, y: anchorY + curY + lane + n.ly });
          curX += bw + opt.subGap;
          if (bh > rowH) rowH = bh;
          if (curX - opt.subGap > totalW) totalW = curX - opt.subGap;
        }
        if (subs.length > 0) curY += rowH + opt.subGap;

        if (singles.length > 0) {
          singles.sort((p, q) => (p.oy - q.oy) || (p.ox - q.ox) || (p.idx - q.idx));
          const limit = Math.max(totalW, 640);
          let sx = 0, sy = curY + opt.labelPad, sh = 0;
          for (const n of singles) {
            if (sx > 0 && sx + n.w > limit) { sx = 0; sy += sh + opt.rowGap + opt.labelPad + G; sh = 0; }
            positions.set(n.id, { x: anchorX + sx, y: anchorY + sy });
            sx += n.w + 2 * G;
            if (n.h > sh) sh = n.h;
          }
        }

        let minPx = Infinity, minPy = Infinity;
        for (const p of positions.values()) { if (p.x < minPx) minPx = p.x; if (p.y < minPy) minPy = p.y; }
        let maxRelRight = 0, maxRelBottom = 0;
        for (const n of nodes) {
          const p = positions.get(n.id);
          if (!p) continue;
          const rx = p.x - minPx, ry = p.y - minPy;
          if (rx + n.w > maxRelRight) maxRelRight = rx + n.w;
          if (ry + n.h > maxRelBottom) maxRelBottom = ry + n.h;
        }
        const safeAnchorX = snap(Math.max(-5000, Math.min(Math.max(-5000, 5000 - maxRelRight), anchorX)));
        const safeAnchorY = snap(Math.max(-5000 + opt.labelPad, Math.min(Math.max(-5000, 5000 - maxRelBottom), anchorY)));
        for (const n of nodes) {
          const p = positions.get(n.id);
          if (!p) continue;
          p.x = Math.max(-5000, Math.min(5000 - n.w, snap(p.x - minPx + safeAnchorX)));
          p.y = Math.max(-5000, Math.min(5000 - n.h, snap(p.y - minPy + safeAnchorY)));
        }
        return { positions, info };
      }

      /** Iterative Tarjan: returns the strongly connected component id per node. */
      static stronglyConnected(count, adj) {
        const index = new Int32Array(count).fill(-1);
        const low = new Int32Array(count);
        const onStack = new Uint8Array(count);
        const comp = new Int32Array(count).fill(-1);
        const stack = [];
        let counter = 0, nComp = 0;
        for (let s = 0; s < count; s++) {
          if (index[s] !== -1) continue;
          const call = [[s, 0]];
          index[s] = low[s] = counter++; stack.push(s); onStack[s] = 1;
          while (call.length > 0) {
            const frame = call[call.length - 1];
            const v = frame[0];
            if (frame[1] < adj[v].length) {
              const w = adj[v][frame[1]++];
              if (index[w] === -1) {
                index[w] = low[w] = counter++; stack.push(w); onStack[w] = 1;
                call.push([w, 0]);
              } else if (onStack[w] && index[w] < low[v]) {
                low[v] = index[w];
              }
            } else {
              call.pop();
              if (call.length > 0) {
                const p = call[call.length - 1][0];
                if (low[v] < low[p]) low[p] = low[v];
              }
              if (low[v] === index[v]) {
                let w;
                do { w = stack.pop(); onStack[w] = 0; comp[w] = nComp; } while (w !== v);
                nComp++;
              }
            }
          }
        }
        return { comp, nComp };
      }

      /** Counts wire crossings between two neighbouring columns (pin accurate). */
      static countCrossings(segList) {
        const m = segList.length;
        if (m < 2) return 0;
        if (!AutoLayoutEngine._crossCap || AutoLayoutEngine._crossCap < m) {
          const cap = Math.max(128, m * 2);
          AutoLayoutEngine._crossCap = cap;
          AutoLayoutEngine._crossU = new Float64Array(cap);
          AutoLayoutEngine._crossV = new Float64Array(cap);
          AutoLayoutEngine._crossIdx = new Int32Array(cap);
          AutoLayoutEngine._crossVals = new Float64Array(cap);
          AutoLayoutEngine._crossTmp = new Float64Array(cap);
        }
        const uArr = AutoLayoutEngine._crossU;
        const vArr = AutoLayoutEngine._crossV;
        const idxArr = AutoLayoutEngine._crossIdx;
        for (let i = 0; i < m; i++) {
          const s = segList[i];
          const u = s.u, v = s.v;
          uArr[i] = u.pos + ((u.dummy || !u.h) ? 0.5 : Math.max(0.04, Math.min(0.96, s.uy / u.h)));
          vArr[i] = v.pos + ((v.dummy || !v.h) ? 0.5 : Math.max(0.04, Math.min(0.96, s.vy / v.h)));
          idxArr[i] = i;
        }
        for (let i = 1; i < m; i++) {
          const id = idxArr[i];
          const uk = uArr[id], vk = vArr[id];
          let j = i - 1;
          while (j >= 0) {
            const jd = idxArr[j];
            const uj = uArr[jd];
            if (uj > uk || (uj === uk && vArr[jd] > vk)) {
              idxArr[j + 1] = jd;
              j--;
            } else {
              break;
            }
          }
          idxArr[j + 1] = id;
        }
        if (m <= 64) {
          let c = 0;
          for (let i = 0; i < m; i++) {
            const bi = vArr[idxArr[i]];
            for (let j = i + 1; j < m; j++) if (bi > vArr[idxArr[j]]) c++;
          }
          return c;
        }
        let vals = AutoLayoutEngine._crossVals;
        let tmp = AutoLayoutEngine._crossTmp;
        for (let i = 0; i < m; i++) vals[i] = vArr[idxArr[i]];
        let inv = 0;
        for (let width = 1; width < m; width *= 2) {
          for (let lo = 0; lo < m; lo += 2 * width) {
            const mid = Math.min(lo + width, m), hi = Math.min(lo + 2 * width, m);
            let i = lo, j = mid, k = lo;
            while (i < mid && j < hi) {
              if (vals[i] <= vals[j]) tmp[k++] = vals[i++];
              else { tmp[k++] = vals[j++]; inv += mid - i; }
            }
            while (i < mid) tmp[k++] = vals[i++];
            while (j < hi) tmp[k++] = vals[j++];
          }
          const sw = vals; vals = tmp; tmp = sw;
        }
        return inv;
      }

      static layoutSubCircuit(nodes, edges, opt) {
        const G = GRID_SIZE;
        const n = nodes.length;
        nodes.forEach((v, i) => { v.li = i; });

        const guf = nodes.map((_, i) => i);
        const gfind = (i) => { while (guf[i] !== i) { guf[i] = guf[guf[i]]; i = guf[i]; } return i; };
        const pairKey = (a, b) => a.li * n + b.li;
        const dirSet = new Set();
        for (const e of edges) dirSet.add(pairKey(e.a, e.b));
        for (const e of edges) {
          if (!e.a.seq && !e.b.seq && dirSet.has(pairKey(e.b, e.a))) {
            e.kind = 'lat';
            guf[gfind(e.a.li)] = gfind(e.b.li);
          }
        }
        for (const e of edges) {
          if (e.kind === 'fwd' && gfind(e.a.li) === gfind(e.b.li)) e.kind = 'lat';
        }
        const gid = nodes.map((_, i) => gfind(i));

        // Linear-time Weighted Eades-Lin-Smyth (ELS) Greedy Feedback Arc Set per nontrivial SCC (O(V + E))
        const sccAdj = nodes.map(() => []);
        for (const e of edges) {
          if (e.kind === 'fwd') sccAdj[gid[e.a.li]].push(gid[e.b.li]);
        }
        const { comp: sccOf, nComp } = AutoLayoutEngine.stronglyConnected(n, sccAdj);
        const sccGroups = Array.from({ length: nComp }, () => []);
        for (let i = 0; i < n; i++) {
          if (gid[i] === i) sccGroups[sccOf[i]].push(i);
        }

        const forwardPrefWeight = (e) => {
          let w = 10;
          if (!e.a.seq && e.b.seq) w += 12;          // logic -> register: natural forward path
          else if (e.a.seq && !e.b.seq) w -= 8;      // register output -> logic: natural feedback loop closure
          if (e.a.ox < e.b.ox) w += 2;
          else if (e.a.ox > e.b.ox) w -= 1;
          let extIn = 0;
          for (const ie of e.b.in) {
            if (sccOf[gid[ie.a.li]] !== sccOf[gid[e.b.li]]) extIn++;
          }
          if (extIn > 0) w -= 1;
          return Math.max(1, w);
        };

        const hasCyclicScc = sccGroups.some(grp => grp.length >= 2);
        if (hasCyclicScc) {
          const inSccEdges = Array.from({ length: nComp }, () => []);
          for (const e of edges) {
            if (e.kind !== 'fwd') continue;
            const u = gid[e.a.li], v = gid[e.b.li];
            if (u === v) { e.kind = 'lat'; continue; }
            const cu = sccOf[u];
            if (cu === sccOf[v] && sccGroups[cu].length >= 2) {
              inSccEdges[cu].push(e);
            }
          }

          const ordPos = new Int32Array(n);
          for (let cId = 0; cId < nComp; cId++) {
            const members = sccGroups[cId];
            if (members.length < 2) continue;
            const mLen = members.length;
            const localIdx = new Map();
            for (let i = 0; i < mLen; i++) localIdx.set(members[i], i);

            const outList = Array.from({ length: mLen }, () => []);
            const inList = Array.from({ length: mLen }, () => []);
            const outDeg = new Int32Array(mLen);
            const inDeg = new Int32Array(mLen);
            const outW = new Float64Array(mLen);
            const inW = new Float64Array(mLen);
            const alive = new Uint8Array(mLen);
            alive.fill(1);

            for (const e of inSccEdges[cId]) {
              const ui = localIdx.get(gid[e.a.li]);
              const vi = localIdx.get(gid[e.b.li]);
              const w = forwardPrefWeight(e);
              outList[ui].push({ to: vi, w });
              inList[vi].push({ from: ui, w });
              outDeg[ui]++;
              inDeg[vi]++;
              outW[ui] += w;
              inW[vi] += w;
            }

            const sL = [];
            const sR = [];
            const srcQ = [];
            const snkQ = [];
            for (let i = 0; i < mLen; i++) {
              if (inDeg[i] === 0) srcQ.push(i);
              else if (outDeg[i] === 0) snkQ.push(i);
            }

            const removeVertex = (ui) => {
              alive[ui] = 0;
              for (const arc of outList[ui]) {
                const vi = arc.to;
                if (!alive[vi]) continue;
                inW[vi] -= arc.w;
                if (--inDeg[vi] === 0) srcQ.push(vi);
              }
              for (const arc of inList[ui]) {
                const pi = arc.from;
                if (!alive[pi]) continue;
                outW[pi] -= arc.w;
                if (--outDeg[pi] === 0) snkQ.push(pi);
              }
            };

            let rem = mLen;
            while (rem > 0) {
              while (srcQ.length > 0) {
                const ui = srcQ.pop();
                if (!alive[ui]) continue;
                sL.push(members[ui]);
                removeVertex(ui);
                rem--;
              }
              while (snkQ.length > 0) {
                const ui = snkQ.pop();
                if (!alive[ui]) continue;
                sR.push(members[ui]);
                removeVertex(ui);
                rem--;
              }
              if (rem <= 0) break;

              let bestUi = -1;
              let bestDelta = -Infinity;
              for (let i = 0; i < mLen; i++) {
                if (!alive[i]) continue;
                const d = outW[i] - inW[i];
                if (
                  bestUi === -1 ||
                  d > bestDelta ||
                  (d === bestDelta && (nodes[members[i]].ox < nodes[members[bestUi]].ox ||
                    (nodes[members[i]].ox === nodes[members[bestUi]].ox && nodes[members[i]].idx < nodes[members[bestUi]].idx)))
                ) {
                  bestDelta = d;
                  bestUi = i;
                }
              }
              if (bestUi === -1) break;
              sL.push(members[bestUi]);
              removeVertex(bestUi);
              rem--;
            }

            for (let i = sR.length - 1; i >= 0; i--) sL.push(sR[i]);
            for (let rank = 0; rank < sL.length; rank++) {
              ordPos[sL[rank]] = rank + 1;
            }
            for (const e of inSccEdges[cId]) {
              if (ordPos[gid[e.a.li]] > ordPos[gid[e.b.li]]) {
                e.kind = 'back';
              }
            }
          }
        }

        const gOut = nodes.map(() => []);
        const gIn = nodes.map(() => []);
        for (const e of edges) {
          if (e.kind !== 'fwd') continue;
          gOut[gid[e.a.li]].push(gid[e.b.li]);
          gIn[gid[e.b.li]].push(gid[e.a.li]);
        }
        const gLayer = new Int32Array(n);
        const indeg = new Int32Array(n);
        const topo = [];
        for (let i = 0; i < n; i++) if (gid[i] === i) indeg[i] = gIn[i].length;
        for (let i = 0; i < n; i++) if (gid[i] === i && indeg[i] === 0) topo.push(i);
        for (let qi = 0; qi < topo.length; qi++) {
          const u = topo[qi];
          for (const v of gOut[u]) {
            if (gLayer[v] < gLayer[u] + 1) gLayer[v] = gLayer[u] + 1;
            if (--indeg[v] === 0) topo.push(v);
          }
        }
        // Network-Simplex-style cut-value rank tightening across internal DAG chains
        for (let sweep = 0; sweep < 3; sweep++) {
          let moved = false;
          for (let qi = topo.length - 1; qi >= 0; qi--) {
            const g = topo[qi];
            if (gIn[g].length === 0) continue;
            let hi = Infinity, wOut = 0;
            for (const v of gOut[g]) {
              if (gOut[v].length === 0) continue; // pure displays follow their driver
              wOut++;
              if (gLayer[v] - 1 < hi) hi = gLayer[v] - 1;
            }
            if (wOut === 0 || hi <= gLayer[g]) continue;
            let wIn = 0;
            for (const u of gIn[g]) wIn += gIn[u].length === 0 ? 0.5 : 1;
            if (wOut > wIn && gLayer[g] !== hi) {
              gLayer[g] = hi;
              moved = true;
            }
          }
          if (sweep > 0) {
            for (let qi = 0; qi < topo.length; qi++) {
              const g = topo[qi];
              if (gIn[g].length === 0 || gOut[g].length === 0) continue;
              let lo = 0, wIn = 0;
              for (const u of gIn[g]) {
                wIn += gIn[u].length === 0 ? 0.5 : 1;
                if (gLayer[u] + 1 > lo) lo = gLayer[u] + 1;
              }
              let wOut = 0;
              for (const v of gOut[g]) {
                if (gOut[v].length > 0) wOut++;
              }
              if (wIn > wOut && gLayer[g] > lo) {
                gLayer[g] = lo;
                moved = true;
              }
            }
          }
          if (!moved) break;
        }
        for (let i = 0; i < n; i++) {
          if (gid[i] !== i || gIn[i].length > 0 || gOut[i].length === 0) continue;
          let hi = Infinity;
          for (const v of gOut[i]) if (gLayer[v] - 1 < hi) hi = gLayer[v] - 1;
          if (opt.inputAlign === 'near' || (opt.inputAlign === 'smart' && hi > 3)) gLayer[i] = hi;
        }
        for (const g of topo) {
          if (gOut[g].length > 0 || gIn[g].length === 0) continue;
          let m = 0;
          for (const u of gIn[g]) if (gLayer[u] + 1 > m) m = gLayer[u] + 1;
          gLayer[g] = m;
        }
        const used = new Set();
        for (let i = 0; i < n; i++) if (gid[i] === i) used.add(gLayer[i]);
        const sortedLayers = Array.from(used).sort((p, q) => p - q);
        const remap = new Map();
        sortedLayers.forEach((l, i) => remap.set(l, i));
        for (const v of nodes) v.layer = remap.get(gLayer[gid[v.li]]);
        const L = sortedLayers.length;

        let feedback = 0;
        for (const e of edges) {
          if (e.kind === 'back' && e.a.layer < e.b.layer) e.kind = 'fwd';
          if (e.kind !== 'fwd') feedback++;
        }

        const layers = Array.from({ length: L }, () => []);
        for (const v of nodes) { v.segIn = []; v.segOut = []; v.alignL = null; v.alignR = null; layers[v.layer].push(v); }
        const segs = Array.from({ length: Math.max(0, L - 1) }, () => []);
        const addSeg = (u, uy, v, vy, weight, net) => {
          const s = { u, uy, v, vy, w: weight, net };
          segs[u.layer].push(s);
          u.segOut.push(s);
          v.segIn.push(s);
        };
        const nets = new Map();
        for (const e of edges) {
          if (e.kind !== 'fwd') continue;
          const key = e.a.li * 64 + e.fromPin;
          if (!nets.has(key)) nets.set(key, { key, a: e.a, fy: e.fy, sinks: [], maxLayer: 0 });
          const net = nets.get(key);
          net.sinks.push(e);
          if (e.b.layer > net.maxLayer) net.maxLayer = e.b.layer;
        }
        for (const net of nets.values()) {
          const la = net.a.layer;
          const lane = new Map();
          let prev = net.a, prevY = net.fy;
          for (let l = la + 1; l < net.maxLayer; l++) {
            const d = {
              dummy: true, id: `~${net.key}:${l}`, layer: l, w: 0, h: 0, pad: 0, pos: 0,
              oy: net.a.oy + net.fy, ox: net.a.ox, idx: net.a.idx,
              segIn: [], segOut: [], alignL: null, alignR: null, net: net.key
            };
            layers[l].push(d);
            lane.set(l, d);
            addSeg(prev, prevY, d, 0, prev.dummy ? 4 : 1, net.key);
            prev = d; prevY = 0;
          }
          for (const e of net.sinks) {
            const from = (e.b.layer - 1 === la) ? net.a : lane.get(e.b.layer - 1);
            addSeg(from, from.dummy ? 0 : e.fy, e.b, e.ty, from.dummy ? 1 : 2, net.key);
          }
        }

        const latGroups = new Map();
        for (const v of nodes) {
          const r = gid[v.li];
          if (!latGroups.has(r)) latGroups.set(r, []);
          latGroups.get(r).push(v);
        }
        const latAbove = new Map();
        for (const e of edges) {
          if (e.kind !== 'lat') continue;
          const upper = e.ty < e.b.h / 2;
          const key = e.a.li < e.b.li ? pairKey(e.a, e.b) : pairKey(e.b, e.a);
          const sign = (e.a.li < e.b.li) === upper ? 1 : -1; // +1: lower index on top
          latAbove.set(key, (latAbove.get(key) || 0) + sign);
        }
        const fixLateral = (layer) => {
          let changed = false;
          for (const grp of latGroups.values()) {
            if (grp.length < 2 || grp[0].layer !== layer[0].layer) continue;
            const members = grp.slice().sort((p, q) => p.pos - q.pos);
            if (members.length === 2) {
              const [p, q] = members;
              const lo = p.li < q.li ? p : q, hi = p.li < q.li ? q : p;
              const vote = latAbove.get(pairKey(lo, hi)) || 0;
              if (vote > 0 && members[0] !== lo) members.reverse();
              else if (vote < 0 && members[0] !== hi) members.reverse();
            }
            const first = Math.min(...grp.map(m => m.pos));
            const rest = layer.filter(it => !grp.includes(it));
            const before = rest.filter(it => it.pos < first);
            const after = rest.filter(it => it.pos >= first);
            const merged = before.concat(members, after);
            for (let i = 0; i < merged.length; i++) {
              if (layer[i] !== merged[i]) changed = true;
              layer[i] = merged[i];
            }
            layer.forEach((it, i) => { it.pos = i; });
          }
          return changed;
        };
        const applyOrder = (layer) => { layer.forEach((it, i) => { it.pos = i; }); fixLateral(layer); };
        const frac = (it, relY) => (it.dummy || !it.h) ? 0.5 : Math.max(0.04, Math.min(0.96, relY / it.h));
        const reorder = (layer, useIn) => {
          for (const it of layer) {
            const list = useIn ? it.segIn : it.segOut;
            if (list.length === 0) { it.bc = it.pos; continue; }
            let sum = 0;
            for (const s of list) sum += useIn ? (s.u.pos + frac(s.u, s.uy)) : (s.v.pos + frac(s.v, s.vy));
            it.bc = sum / list.length;
          }
          layer.sort((p, q) => (p.bc - q.bc) || (p.pos - q.pos));
          applyOrder(layer);
        };
        const totalCrossings = () => { let c = 0; for (const sl of segs) c += AutoLayoutEngine.countCrossings(sl); return c; };
        const snapshot = () => layers.map(l => l.slice());
        const restore = (snap) => { snap.forEach((l, k) => { layers[k] = l.slice(); layers[k].forEach((it, i) => { it.pos = i; }); }); };

        const runSweeps = () => {
          let best = totalCrossings();
          let bestSnap = snapshot();
          const big = n > 600;
          const rounds = big ? 3 : opt.sweeps;
          for (let r = 0; r < rounds && best > 0; r++) {
            for (let k = 1; k < L; k++) reorder(layers[k], true);
            let c = totalCrossings();
            if (c < best) { best = c; bestSnap = snapshot(); }
            for (let k = L - 2; k >= 0; k--) reorder(layers[k], false);
            c = totalCrossings();
            if (c < best) { best = c; bestSnap = snapshot(); }
          }
          restore(bestSnap);
          if (best > 0 && !big) {
            let improved = true;
            for (let round = 0; round < 6 && improved; round++) {
              improved = false;
              for (let k = 0; k < L; k++) {
                const layer = layers[k];
                for (let i = 0; i + 1 < layer.length; i++) {
                  const p = layer[i], q = layer[i + 1];
                  if (!p.dummy && !q.dummy && gid[p.li] === gid[q.li]) continue;
                  const local = () => (k > 0 ? AutoLayoutEngine.countCrossings(segs[k - 1]) : 0) + (k < L - 1 ? AutoLayoutEngine.countCrossings(segs[k]) : 0);
                  const before = local();
                  layer[i] = q; layer[i + 1] = p; p.pos = i + 1; q.pos = i;
                  if (local() < before) { improved = true; }
                  else { layer[i] = p; layer[i + 1] = q; p.pos = i; q.pos = i + 1; }
                }
              }
            }
            best = totalCrossings();
          }
          return { best, snap: snapshot() };
        };

        const byOriginal = (p, q) => ((p.oy + (p.dummy ? 0 : p.h / 2)) - (q.oy + (q.dummy ? 0 : q.h / 2))) || (p.ox - q.ox) || (p.idx - q.idx);
        for (const layer of layers) {
          layer.sort(byOriginal);
          layer.forEach((it, i) => { it.rank0 = i; });
          applyOrder(layer);
        }
        const disorder = () => {
          let d = 0;
          for (const layer of layers) {
            if (layer.length > 200) continue;
            for (let i = 0; i < layer.length; i++) for (let j = i + 1; j < layer.length; j++) if (layer[i].rank0 > layer[j].rank0) d++;
          }
          return d;
        };
        let result = runSweeps();
        result.disorder = disorder();
        const consider = () => {
          const alt = runSweeps();
          if (alt.best > result.best) return;
          restore(alt.snap);
          alt.disorder = disorder();
          if (alt.best < result.best || alt.disorder < result.disorder) result = alt;
        };
        const smallEnough = n <= 400;
        if (result.best > 0 && smallEnough) {
          for (const forward of [true, false]) {
            const seenIt = new Set();
            const fresh = layers.map(() => []);
            const visit = (root) => {
              const stack = [root];
              while (stack.length > 0) {
                const it = stack.pop();
                if (seenIt.has(it)) continue;
                seenIt.add(it);
                fresh[it.layer].push(it);
                const next = (forward ? it.segOut.map(sg => sg.v) : it.segIn.map(sg => sg.u));
                const back = (forward ? it.segIn.map(sg => sg.u) : it.segOut.map(sg => sg.v));
                for (let i = back.length - 1; i >= 0; i--) if (!seenIt.has(back[i])) stack.push(back[i]);
                for (let i = next.length - 1; i >= 0; i--) if (!seenIt.has(next[i])) stack.push(next[i]);
              }
            };
            const seeds = [];
            for (const layer of (forward ? layers : layers.slice().reverse())) for (const it of layer.slice().sort((p, q) => p.rank0 - q.rank0)) seeds.push(it);
            for (const it of seeds) visit(it);
            fresh.forEach((l, k) => { layers[k] = l; applyOrder(layers[k]); });
            consider();
            if (result.best === 0) break;
          }
        }
        if (result.best > 0 && n <= 160 && !opt.refinePass) {
          let seed = 0x2f6e2b1 ^ (n * 2654435761);
          const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
          const restarts = n <= 60 ? 28 : 10;
          const deadline = Date.now() + 90;
          for (let r = 0; r < restarts && result.best > 0 && Date.now() < deadline; r++) {
            for (const layer of layers) {
              for (let i = layer.length - 1; i > 0; i--) {
                const j = Math.floor(rnd() * (i + 1));
                const t = layer[i]; layer[i] = layer[j]; layer[j] = t;
              }
              applyOrder(layer);
            }
            consider();
          }
        }
        for (let round = 0; round < 6 && result.best > 0; round++) {
          restore(result.snap);
          const again = runSweeps();
          if (again.best >= result.best) break;
          result = again;
        }
        restore(result.snap);
        for (const layer of layers) fixLateral(layer);

        const latPartner = (p, q) => !p.dummy && !q.dummy && gid[p.li] === gid[q.li];
        const buildBlocks = (useAlignment) => {
          for (const layer of layers) for (const it of layer) { it.alignL = null; it.alignR = null; it.block = null; }
          if (useAlignment) {
            for (let k = 0; k < L - 1; k++) {
              const cands = segs[k].slice();
              const rankDist = (s) => {
                const ins = s.v.segIn, outs = s.u.segOut;
                let ri = 0, ro = 0;
                for (const t of ins) if (t.vy < s.vy) ri++;
                for (const t of outs) if ((t.v.pos + frac(t.v, t.vy)) < (s.v.pos + frac(s.v, s.vy))) ro++;
                return Math.abs(ri - (ins.length - 1) / 2) + Math.abs(ro - (outs.length - 1) / 2);
              };
              const cls = (s) => (s.u.dummy && s.v.dummy) ? 0 : ((s.u.dummy || s.v.dummy) ? 2 : 1);
              const isDisplay = (it) => !it.dummy && it.segOut.length === 0 && it.out.length === 0;
              for (const s of cands) s._p = cls(s) * 1000 + rankDist(s) + (isDisplay(s.v) ? 10 : 0);
              cands.sort((s, t) => (s._p - t._p) || (s.u.pos - t.u.pos) || (s.v.pos - t.v.pos));
              const hasRealIn = (it) => it.segIn.some(t => !t.u.dummy);
              const hasRealOut = (it) => it.segOut.some(t => !t.v.dummy);
              const accepted = [];
              for (const s of cands) {
                if (s.u.alignR || s.v.alignL) continue;
                if (s.v.dummy && !s.u.dummy && hasRealOut(s.u)) continue;
                if (s.u.dummy && !s.v.dummy && hasRealIn(s.v)) continue;
                let ok = true;
                for (const t of accepted) {
                  if ((s.u.pos - t.u.pos) * (s.v.pos - t.v.pos) <= 0) { ok = false; break; }
                }
                if (!ok) continue;
                s.u.alignR = s; s.v.alignL = s;
                accepted.push(s);
              }
            }
          }
          const blocks = [];
          for (const layer of layers) {
            for (const it of layer) {
              if (it.alignL) continue;
              const b = { items: [], pos: 0, above: [], below: [], deg: 0 };
              let cur = it, off = 0;
              while (cur) {
                cur.block = b; cur.off = off; b.items.push(cur);
                const s = cur.alignR;
                if (!s) break;
                off = off + s.uy - s.vy;
                cur = s.v;
              }
              blocks.push(b);
            }
          }
          for (const layer of layers) {
            for (let i = 0; i + 1 < layer.length; i++) {
              const p = layer[i], q = layer[i + 1];
              if (p.block === q.block) return null;
              const gap = opt.rowGap + (latPartner(p, q) ? 2 * G : 0);
              const sep = p.off + p.h + gap + q.pad - q.off;
              p.block.below.push({ b: q.block, sep });
              q.block.above.push({ b: p.block, sep });
              q.block.deg++;
            }
          }
          const order = [];
          for (const b of blocks) if (b.deg === 0) order.push(b);
          for (let qi = 0; qi < order.length; qi++) {
            for (const c of order[qi].below) if (--c.b.deg === 0) order.push(c.b);
          }
          if (order.length !== blocks.length) return null; // cyclic constraints: caller falls back
          return order;
        };

        let order = buildBlocks(true);
        if (!order) order = buildBlocks(false);

        const snapG = (v) => Math.round(v / G) * G;
        const pinY = (it, relY) => it.block.pos + it.off + relY;
        const misalignment = () => {
          let c = 0;
          for (const sl of segs) for (const s of sl) {
            if (s.u.alignR === s) continue;
            const d = Math.abs(pinY(s.v, s.vy) - pinY(s.u, s.uy));
            if (d > 0) c += s.w * (3 * G + d / 2);
          }
          return c;
        };
        const SNAP = 3 * G;
        const choose = (b, lo, hi) => {
          const cand = [];
          for (const it of b.items) {
            for (const s of it.segIn) {
              if (it.alignL === s) continue;
              cand.push([pinY(s.u, s.uy) - (it.off + s.vy), s.w]);
            }
            for (const s of it.segOut) {
              if (it.alignR === s) continue;
              cand.push([pinY(s.v, s.vy) - (it.off + s.uy), s.w]);
            }
          }
          if (cand.length === 0) return Math.min(hi, Math.max(lo, b.pos));
          cand.sort((p, q) => p[0] - q[0]);
          let total = 0;
          for (const c of cand) total += c[1];
          let acc = 0, loIdx = 0;
          for (let i = 0; i < cand.length; i++) { acc += cand[i][1]; if (acc >= total / 2) { loIdx = i; break; } }
          let med = cand[loIdx][0];
          if (acc === total / 2 && loIdx + 1 < cand.length) {
            const alt = cand[loIdx + 1][0];
            if (Math.abs(alt - b.pos) < Math.abs(med - b.pos)) med = alt;
          }
          const p0 = Math.min(hi, Math.max(lo, med));
          let best = null, bestScore = -Infinity;
          for (const [t] of cand) {
            if (t < lo || t > hi) continue;
            const dist = Math.abs(t - p0);
            if (dist > SNAP) continue;
            let sw = 0;
            for (const c of cand) if (c[0] === t) sw += c[1];
            const score = sw * 1000 - dist;
            if (score > bestScore) { bestScore = score; best = t; }
          }
          return best !== null ? best : p0;
        };

        for (const b of order) {
          let p = 0;
          for (const c of b.above) if (c.b.pos + c.sep > p) p = c.b.pos + c.sep;
          b.pos = b.above.length ? p : 0;
        }
        let bestCost = misalignment();
        let bestPos = order.map(b => b.pos);
        const iterations = n > 600 ? 4 : 24;
        for (let it = 0; it < iterations; it++) {
          for (let i = 0; i < order.length; i++) {
            const b = order[i];
            let lo = -Infinity;
            for (const c of b.above) if (c.b.pos + c.sep > lo) lo = c.b.pos + c.sep;
            b.pos = snapG(choose(b, lo, Infinity));
          }
          let c = misalignment();
          if (c < bestCost) { bestCost = c; bestPos = order.map(b => b.pos); }
          for (let i = order.length - 1; i >= 0; i--) {
            const b = order[i];
            let hi = Infinity;
            for (const cc of b.below) if (cc.b.pos - cc.sep < hi) hi = cc.b.pos - cc.sep;
            b.pos = snapG(choose(b, -Infinity, hi));
          }
          c = misalignment();
          if (c < bestCost) { bestCost = c; bestPos = order.map(b => b.pos); }
          if (bestCost === 0) break;
        }
        order.forEach((b, i) => { b.pos = bestPos[i]; });
        for (let pass = 0; pass < 4; pass++) {
          for (let i = 0; i < order.length; i++) {
            const b = order[i];
            let lo = -Infinity, hi = Infinity;
            for (const c of b.above) if (c.b.pos + c.sep > lo) lo = c.b.pos + c.sep;
            for (const cc of b.below) if (cc.b.pos - cc.sep < hi) hi = cc.b.pos - cc.sep;
            if (lo <= hi) b.pos = snapG(choose(b, lo, hi));
          }
          for (let i = order.length - 1; i >= 0; i--) {
            const b = order[i];
            let lo = -Infinity, hi = Infinity;
            for (const c of b.above) if (c.b.pos + c.sep > lo) lo = c.b.pos + c.sep;
            for (const cc of b.below) if (cc.b.pos - cc.sep < hi) hi = cc.b.pos - cc.sep;
            if (lo <= hi) b.pos = snapG(choose(b, lo, hi));
          }
        }

        let minTop = Infinity, maxBottom = -Infinity;
        for (const layer of layers) for (const it of layer) {
          it.y = snapG(it.block.pos + it.off);
          if (it.dummy) continue;
          if (it.y - it.pad < minTop) minTop = it.y - it.pad;
          if (it.y + it.h > maxBottom) maxBottom = it.y + it.h;
        }

        const colW = layers.map(layer => { let m = 0; for (const it of layer) if (!it.dummy && it.w > m) m = it.w; return m; });
        const tracks = segs.map(() => new Set());
        segs.forEach((sl, k) => {
          for (const s of sl) if ((s.u.y + s.uy) !== (s.v.y + s.vy)) tracks[k].add(s.net);
        });
        const extra = new Array(L + 1).fill(0);
        for (const e of edges) {
          if (e.kind === 'fwd') continue;
          extra[e.a.layer + 1]++;   // leaves to the right of its column
          extra[e.b.layer]++;       // enters from the left of the target column
        }
        const colX = [0];
        for (let k = 0; k + 1 < L; k++) {
          const t = tracks[k].size + Math.min(4, extra[k + 1]);
          const channel = Math.max(opt.minChannel, (t + 3) * opt.trackPitch);
          colX[k + 1] = colX[k] + colW[k] + Math.ceil(channel / G) * G;
        }
        const leftLane = Math.min(4, extra[0]) * G;
        for (const v of nodes) {
          const base = colX[v.layer] + leftLane;
          v.lx = (v.isSource && v.w < colW[v.layer]) ? base + colW[v.layer] - v.w : base;
          v.ly = v.y - minTop;
        }
        if (typeof opt.debug === 'function') {
          opt.debug(layers.map((layer, k) => layer.map(it => ({
            id: it.id, dummy: it.dummy, layer: k, y: it.y - minTop, h: it.h,
            block: order.indexOf(it.block), alignL: it.alignL ? it.alignL.u.id : null, alignR: it.alignR ? it.alignR.v.id : null
          }))));
        }
        const width = colX[L - 1] + colW[L - 1] + leftLane + Math.min(4, extra[L]) * G;
        return { width, height: maxBottom - minTop, layers: L, feedback };
      }
    }

    /**
     * Obstacle-aware orthogonal wire router (A* maze routing on the 20px grid).
     *
     * Rules that keep a schematic readable:
     *  - a wire never enters a component body and keeps clear of captions
     *  - wires of different nets never share a grid edge and never touch in a corner
     *    (the only contact allowed is a clean perpendicular crossing)
     *  - all wires driven by the same output pin form one tree (shared trunk + junctions)
     *  - cost = length + bends + crossings + closeness to components
     */
    class WireRouter {
      static _acquirePool(N) {
        let pool = WireRouter._pool;
        if (!pool || pool.cap < N) {
          let cap = pool ? pool.cap : 4096;
          while (cap < N) cap *= 2;
          pool = {
            cap,
            blocked: new Uint8Array(cap),
            cost: new Float32Array(cap),
            hist: new Float32Array(cap),
            hNet: new Int32Array(cap),
            vNet: new Int32Array(cap),
            inTree: new Uint8Array(cap),
            dist: new Float64Array(cap * 4),
            seen: new Int32Array(cap * 4),
            closed: new Int32Array(cap * 4),
            prevState: new Int32Array(cap * 4),
            qCap: Math.max(8192, cap * 4),
            heapState: new Int32Array(Math.max(8192, cap * 4)),
            heapKey: new Float64Array(Math.max(8192, cap * 4)),
            stamp: 0
          };
          WireRouter._pool = pool;
        }
        if (pool.stamp > 0x70000000) {
          pool.seen.fill(0);
          pool.closed.fill(0);
          pool.stamp = 0;
        }
        pool.blocked.fill(0, 0, N);
        pool.cost.fill(0, 0, N);
        pool.hist.fill(0, 0, N);
        pool.hNet.fill(0, 0, N);
        pool.vNet.fill(0, 0, N);
        pool.inTree.fill(0, 0, N);
        return pool;
      }

      static _growQueueArena(pool) {
        const nextCap = pool.qCap * 2;
        const ns = new Int32Array(nextCap);
        const nk = new Float64Array(nextCap);
        ns.set(pool.heapState);
        nk.set(pool.heapKey);
        pool.heapState = ns;
        pool.heapKey = nk;
        pool.qCap = nextCap;
      }

      constructor(circuit, options = {}) {
        this.circuit = circuit;
        this.opt = Object.assign({ bend: 3, cross: 24, margin: 6, maxCells: 700000, passes: 2 }, options || {});
      }

      /**
       * Routes the wires whose ids are in `targetIds` (all wires when null).
       * `fixedPolyline(wire)` may return the current polyline of wires that stay untouched;
       * they are respected as obstacles / existing trunks.
       * Returns Map(wireId -> Array<{x,y}> corner points | null when no route exists).
       */
      route(targetIds = null, fixedPolyline = null) {
        const G = GRID_SIZE;
        const circuit = this.circuit;
        const result = new Map();
        const comps = circuit.components || [];
        const compMap = new Map();
        for (const c of comps) compMap.set(c.id, c);

        const todo = [];
        const fixed = [];
        const openPts = [];
        for (const w of (circuit.wires || [])) {
          const isTarget = !targetIds || targetIds.has(w.id);
          if (!isTarget) {
            fixed.push(w);
            continue;
          }
          if (circuit.isForkTrunkWire && circuit.isForkTrunkWire(w)) continue;
          const root = circuit.resolveWireRoot ? circuit.resolveWireRoot(w) : { compId: w.fromCompId, pin: w.fromPin };
          const fc = compMap.get(root.compId), tc = compMap.get(w.toCompId);
          const hasSrc = Boolean(fc && fc.outputs && fc.outputs[root.pin]);
          const hasDst = Boolean(tc && tc.inputs && tc.inputs[w.toPin]);
          const srcPt = !hasSrc ? ((root.rootWire && root.rootWire.fromPoint) || (!w.fromWireId ? w.fromPoint : null)) : null;
          const dstPt = !hasDst ? (!w.toWireId ? w.toPoint : null) : null;
          if ((!hasSrc && !srcPt) || (!hasDst && !dstPt)) continue;
          if (srcPt) openPts.push({ x: Math.round(srcPt.x / G) * G, y: Math.round(srcPt.y / G) * G });
          if (dstPt) openPts.push({ x: Math.round(dstPt.x / G) * G, y: Math.round(dstPt.y / G) * G });
          todo.push(w);
        }
        for (const w of todo) result.set(w.id, null);
        if (todo.length === 0 || comps.length === 0) return result;

        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        for (const c of comps) {
          if (c.x < minX) minX = c.x;
          if (c.y < minY) minY = c.y;
          if (c.x + c.width > maxX) maxX = c.x + c.width;
          if (c.y + c.height > maxY) maxY = c.y + c.height;
        }
        for (const p of openPts) {
          if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
          if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
        }
        const fixedPts = new Map();
        // Orthogonal fixed wires with points between grid lines (pins at half-grid height, e.g. the
        // output of a 2-input gate): they cannot join a tree, but still block the grid edges they touch.
        const fixedLoose = new Map();
        if (fixedPolyline) {
          for (const w of fixed) {
            const pts = fixedPolyline(w);
            if (!pts || pts.length < 2) continue;
            let ok = true, onGrid = true;
            for (let i = 0; i < pts.length; i++) {
              const p = pts[i];
              if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) { ok = false; break; }
              if (p.x % G !== 0 || p.y % G !== 0) onGrid = false;
              if (i > 0 && p.x !== pts[i - 1].x && p.y !== pts[i - 1].y) { ok = false; break; }
            }
            if (!ok) continue;
            if (onGrid) fixedPts.set(w.id, pts); else fixedLoose.set(w, pts);
            for (const p of pts) {
              if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
              if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
            }
          }
        }
        const margin = this.opt.margin + Math.min(10, Math.ceil(todo.length / 3));
        const x0 = Math.floor(minX / G) * G - margin * G;
        const y0 = Math.floor(minY / G) * G - margin * G;
        const W = Math.ceil((maxX - x0) / G) + margin + 1;
        const H = Math.ceil((maxY - y0) / G) + margin + 1;
        const N = W * H;
        if (!(N > 0) || N > this.opt.maxCells) return result;

        const pool = WireRouter._acquirePool(N);
        const blocked = pool.blocked;
        const cost = pool.cost;
        const hist = pool.hist;
        const hNet = pool.hNet; // edge n -> n+1
        const vNet = pool.vNet; // edge n -> n+W
        const nodeOf = (x, y) => {
          const ix = (x - x0) / G, iy = (y - y0) / G;
          if (ix < 0 || iy < 0 || ix >= W || iy >= H || ix !== Math.floor(ix) || iy !== Math.floor(iy)) return -1;
          return iy * W + ix;
        };

        for (const c of comps) {
          const ix1 = Math.ceil((c.x - x0) / G), ix2 = Math.floor((c.x + c.width - x0) / G);
          const iy1 = Math.ceil((c.y - y0) / G), iy2 = Math.floor((c.y + c.height - y0) / G);
          for (let iy = iy1; iy <= iy2; iy++) for (let ix = ix1; ix <= ix2; ix++) blocked[iy * W + ix] = 1;
          for (let iy = iy1 - 2; iy <= iy2 + 2; iy++) {
            if (iy < 0 || iy >= H) continue;
            for (let ix = ix1 - 2; ix <= ix2 + 2; ix++) {
              if (ix < 0 || ix >= W) continue;
              const d = Math.max(ix1 - ix, ix - ix2, iy1 - iy, iy - iy2, 0);
              if (d === 0) continue;
              const pen = d === 1 ? 1.1 : 0.35;
              const k = iy * W + ix;
              if (pen > cost[k]) cost[k] = pen;
            }
          }
          const ly = iy1 - 1;
          if (ly >= 0) for (let ix = Math.max(0, ix1 - 1); ix <= Math.min(W - 1, ix2 + 1); ix++) cost[ly * W + ix] += 2.5;
        }

        // Pins between two grid rows (e.g. a 2-input gate output at half height) get a short stub:
        // pin -> one grid step straight out -> half-step jog onto the grid row towards the other end.
        const snapToward = (v, toward) => (v % G === 0 ? v : (toward > v ? Math.ceil(v / G) * G : Math.floor(v / G) * G));
        const aimAcc = new Map();
        for (const w of (circuit.wires || [])) {
          const root = circuit.resolveWireRoot ? circuit.resolveWireRoot(w) : { compId: w.fromCompId, pin: w.fromPin };
          if (!root.compId) continue;
          const tc = compMap.get(w.toCompId);
          const ty = (tc && tc.inputs && tc.inputs[w.toPin]) ? tc.getPinWorldPos(false, w.toPin).y : (w.toPoint ? w.toPoint.y : NaN);
          if (!Number.isFinite(ty)) continue;
          const k = root.compId + '\u0000' + root.pin;
          const acc = aimAcc.get(k) || { sum: 0, n: 0 };
          acc.sum += ty; acc.n++;
          aimAcc.set(k, acc);
        }

        const nets = new Map();
        const netList = [];
        const getNet = (w) => {
          const root = circuit.resolveWireRoot ? circuit.resolveWireRoot(w) : { compId: w.fromCompId, pin: w.fromPin };
          const fc = root.compId ? compMap.get(root.compId) : null;
          const hasPin = Boolean(fc && fc.outputs && fc.outputs[root.pin]);
          const key = hasPin ? (root.compId + '\u0000' + root.pin) : ('~float\u0000' + (root.rootWire ? root.rootWire.id : w.id));
          let net = nets.get(key);
          if (!net) {
            const floatRaw = !hasPin ? ((root.rootWire && root.rootWire.fromPoint) || w.fromPoint || fixedPts.get(w.id)?.[0] || null) : null;
            const p = hasPin
              ? fc.getPinWorldPos(true, root.pin)
              : (floatRaw ? { x: Math.round(floatRaw.x / G) * G, y: Math.round(floatRaw.y / G) * G } : { x: 0, y: 0 });
            let stub = null;
            if (hasPin && p.x % G === 0 && p.y % G !== 0) {
              const acc = aimAcc.get(key);
              const sy = snapToward(p.y, acc && acc.n > 0 ? acc.sum / acc.n : p.y + 1);
              stub = { x: p.x, y: p.y, sy, dir: sy > p.y ? 1 : -1 };
            }
            const srcNode = (hasPin || floatRaw) ? nodeOf(p.x, stub ? stub.sy : p.y) : -1;
            net = {
              id: netList.length + 1, key, sx: p.x, sy: p.y, src: srcNode, stub,
              hasPin,
              wires: [], parent: new Map(), base: null, edges: [],
              ok: hasPin ? true : (srcNode >= 0 && !blocked[srcNode]),
              bx0: 0, bx1: 0, by0: 0, by1: 0
            };
            nets.set(key, net);
            netList.push(net);
          }
          return net;
        };
        const setEdge = (a, b, id) => {
          const lo = a < b ? a : b;
          if (Math.abs(a - b) === 1) { if (hNet[lo] === 0 || hNet[lo] === id) { hNet[lo] = id; return true; } return false; }
          if (vNet[lo] === 0 || vNet[lo] === id) { vNet[lo] = id; return true; }
          return false;
        };

        for (const w of fixed) {
          const pts = fixedPts.get(w.id);
          if (!pts) continue;
          const net = getNet(w);
          if (net.src >= 0 && !net.parent.has(net.src)) net.parent.set(net.src, -1);
          let prev = nodeOf(pts[0].x, pts[0].y);
          if (prev < 0) continue;
          if (w.fromCompId && !net.parent.has(prev)) net.parent.set(prev, -1);
          for (let i = 1; i < pts.length && prev >= 0; i++) {
            const target = nodeOf(pts[i].x, pts[i].y);
            if (target < 0) break;
            const step = pts[i].x > pts[i - 1].x ? 1 : (pts[i].x < pts[i - 1].x ? -1 : (pts[i].y > pts[i - 1].y ? W : -W));
            let guard = 0;
            while (prev !== target && guard++ < W + H) {
              const nx = prev + step;
              setEdge(prev, nx, net.id);
              if (!net.parent.has(nx) || (nx !== net.src && net.parent.get(nx) === -1)) net.parent.set(nx, prev);
              prev = nx;
            }
          }
        }
        const gridLines = (v) => (v % G === 0 ? [v] : [Math.floor(v / G) * G, Math.ceil(v / G) * G]);
        for (const [w, pts] of fixedLoose) {
          const net = getNet(w);
          if (net.src >= 0 && !net.parent.has(net.src)) net.parent.set(net.src, -1);
          for (let i = 1; i < pts.length; i++) {
            const p = pts[i - 1], q = pts[i];
            const horizontal = p.y === q.y;
            const lo = Math.floor(Math.min(horizontal ? p.x : p.y, horizontal ? q.x : q.y) / G) * G;
            const hi = Math.ceil(Math.max(horizontal ? p.x : p.y, horizontal ? q.x : q.y) / G) * G;
            for (const line of gridLines(horizontal ? p.y : p.x)) {
              for (let v = lo; v < hi; v += G) {
                const n1 = horizontal ? nodeOf(v, line) : nodeOf(line, v);
                const n2 = horizontal ? nodeOf(v + G, line) : nodeOf(line, v + G);
                if (n1 >= 0 && n2 >= 0) setEdge(n1, n2, net.id);
              }
            }
          }
        }

        for (const w of todo) {
          const net = getNet(w);
          const tc = compMap.get(w.toCompId);
          const hasDst = Boolean(tc && tc.inputs && tc.inputs[w.toPin]);
          const tp = hasDst
            ? tc.getPinWorldPos(false, w.toPin)
            : { x: Math.round(w.toPoint.x / G) * G, y: Math.round(w.toPoint.y / G) * G };
          let stub = null;
          if (hasDst && tp.x % G === 0 && tp.y % G !== 0) {
            const sy = snapToward(tp.y, net.stub ? net.stub.sy : net.sy);
            stub = { sy, dir: sy > tp.y ? 1 : -1 };
          }
          const t = nodeOf(tp.x, stub ? stub.sy : tp.y);
          const a = hasDst ? (t - 1) : t;
          const entry = { wire: w, t, a, hasDst, ok: true, tx: tp.x, ty: tp.y, stub };
          net.wires.push(entry);
          if (net.hasPin) {
            if (net.src < 0 || (net.src % W) + 1 >= W || blocked[net.src + 1]) { net.ok = false; continue; }
          } else {
            if (net.src < 0 || blocked[net.src]) { net.ok = false; continue; }
          }
          if (hasDst) {
            if (t < 0 || (t % W) === 0 || blocked[t - 1]) { entry.ok = false; continue; }
          } else {
            if (t < 0 || blocked[t]) { entry.ok = false; continue; }
          }
        }
        for (const net of netList) {
          if (!net.ok || net.wires.length === 0) continue;
          if (net.hasPin) {
            if (!setEdge(net.src, net.src + 1, net.id)) { net.ok = false; continue; }
            if (net.stub) {
              const jog = net.src + 1 - net.stub.dir * W;
              if (jog < 0 || jog >= N || !setEdge(net.src + 1, jog, net.id)) { net.ok = false; continue; }
            }
            if (!net.parent.has(net.src)) net.parent.set(net.src, -1);
            if (!net.parent.has(net.src + 1)) net.parent.set(net.src + 1, net.src);
          } else {
            if (!net.parent.has(net.src)) net.parent.set(net.src, -1);
          }
        }
        for (const net of netList) {
          if (!net.ok) continue;
          for (const e of net.wires) {
            if (!e.ok) continue;
            if (e.hasDst && !setEdge(e.a, e.t, net.id)) { e.ok = false; continue; }
            if (e.stub) {
              const jog = e.a - e.stub.dir * W;
              if (jog < 0 || jog >= N || !setEdge(e.a, jog, net.id)) e.ok = false;
            }
          }
          net.base = new Map(net.parent);
        }

        const dist = pool.dist;
        const seen = pool.seen;
        const closed = pool.closed;
        const prevState = pool.prevState;
        const inTree = pool.inTree;
        const DELTA = [1, W, -1, -W];
        const BEND = this.opt.bend, CROSS = this.opt.cross;
        let heapLen = 0;

        // Zero-allocation Pooled TypedArray Binary Min-Heap (exact under non-monotonic trunk reuse costs)
        const push = (key, s) => {
          if (heapLen >= pool.qCap) WireRouter._growQueueArena(pool);
          const hs = pool.heapState;
          const hk = pool.heapKey;
          let i = heapLen++;
          while (i > 0) {
            const p = (i - 1) >> 1;
            if (hk[p] <= key) break;
            hs[i] = hs[p];
            hk[i] = hk[p];
            i = p;
          }
          hs[i] = s;
          hk[i] = key;
        };

        const pop = () => {
          const hs = pool.heapState;
          const hk = pool.heapKey;
          const top = hs[0];
          const len = --heapLen;
          if (len > 0) {
            const lastS = hs[len];
            const lastK = hk[len];
            let i = 0;
            for (;;) {
              let c = (i << 1) + 1;
              if (c >= len) break;
              if (c + 1 < len && hk[c + 1] < hk[c]) c++;
              if (hk[c] >= lastK) break;
              hs[i] = hs[c];
              hk[i] = hk[c];
              i = c;
            }
            hs[i] = lastS;
            hk[i] = lastK;
          }
          return top;
        };

        const edgeAt = (nd, dir) => {
          const ix = nd % W;
          if (dir === 0) return ix + 1 < W ? hNet[nd] : 0;
          if (dir === 2) return ix > 0 ? hNet[nd - 1] : 0;
          if (dir === 1) return nd + W < N ? vNet[nd] : 0;
          return nd - W >= 0 ? vNet[nd - W] : 0;
        };

        const search = (net, start) => {
          if (start < 0 || start >= N) return null;
          if (inTree[start]) return [start];
          const stamp = ++pool.stamp;
          heapLen = 0;
          const id = net.id;
          const s0 = start * 4 + 2;
          dist[s0] = 0; seen[s0] = stamp; prevState[s0] = -1;
          push(0, s0);
          let expansions = 0;
          const limit = N * 6;
          const hasBox = net.bx0 <= net.bx1 && net.by0 <= net.by1;
          while (heapLen > 0) {
            const s = pop();
            if (closed[s] === stamp) continue;
            closed[s] = stamp;
            const nd = s >> 2, d = s & 3;
            const base = dist[s];
            if (inTree[nd]) {
              const path = [];
              let cur = s;
              let pathGuard = 0;
              while (cur !== -1 && pathGuard++ <= N * 4) {
                path.push(cur >> 2);
                cur = prevState[cur];
              }
              if (cur !== -1) return null;
              path.reverse();
              return path; // start ... junction
            }
            if (++expansions > limit) break;
            const ix = nd % W, iy = (nd - ix) / W;
            for (let turn = 0; turn < 3; turn++) {
              const ndir = turn === 0 ? d : (turn === 1 ? (d + 1) & 3 : (d + 3) & 3);
              if (ndir === 0 && ix + 1 >= W) continue;
              if (ndir === 2 && ix === 0) continue;
              if (ndir === 1 && iy + 1 >= H) continue;
              if (ndir === 3 && iy === 0) continue;
              const m = nd + DELTA[ndir];
              if (blocked[m]) continue;
              const eo = edgeAt(nd, ndir);
              if (eo !== 0 && eo !== id) continue;
              const f = edgeAt(m, ndir);
              const p1 = edgeAt(m, (ndir + 1) & 3), p2 = edgeAt(m, (ndir + 3) & 3);
              const ff = f !== 0 && f !== id, f1 = p1 !== 0 && p1 !== id, f2 = p2 !== 0 && p2 !== id;
              let extra = 0;
              if (ff || f1 || f2) {
                if (!ff && f1 && f2 && p1 === p2) extra = CROSS + hist[m]; else continue;
              }
              const stepCost = eo === id ? 0.05 : 1 + cost[m] + (hist[m] * 0.2);
              let c = base + stepCost + extra;
              if (ndir !== d) c += BEND + 2 * cost[nd];
              if (inTree[m] && f !== id) c += BEND;
              const ms = m * 4 + ndir;
              if (closed[ms] === stamp) continue;
              if (seen[ms] === stamp && dist[ms] <= c) continue;
              seen[ms] = stamp; dist[ms] = c; prevState[ms] = s;
              let h = 0;
              if (hasBox) {
                const mx = m % W, my = (m - mx) / W;
                const hx = mx < net.bx0 ? net.bx0 - mx : (mx > net.bx1 ? mx - net.bx1 : 0);
                const hy = my < net.by0 ? net.by0 - my : (my > net.by1 ? my - net.by1 : 0);
                h = hx + hy;
              }
              push(c + h, ms);
            }
          }
          return null;
        };

        const growBox = (net, nd) => {
          const ix = nd % W, iy = (nd - ix) / W;
          if (ix < net.bx0) net.bx0 = ix; if (ix > net.bx1) net.bx1 = ix;
          if (iy < net.by0) net.by0 = iy; if (iy > net.by1) net.by1 = iy;
        };
        const loadTree = (net) => {
          net.bx0 = W; net.bx1 = -1; net.by0 = H; net.by1 = -1;
          for (const nd of net.parent.keys()) { inTree[nd] = 1; growBox(net, nd); }
        };
        const unloadTree = (net) => { for (const nd of net.parent.keys()) inTree[nd] = 0; };

        const routeNet = (net) => {
          if (!net.ok) return;
          loadTree(net);
          const order = net.wires.filter(e => e.ok).sort((p, q) =>
            (Math.abs(p.tx - net.sx) + Math.abs(p.ty - net.sy)) - (Math.abs(q.tx - net.sx) + Math.abs(q.ty - net.sy)));
          for (const e of order) {
            e.routed = false;
            const path = search(net, e.a);
            if (!path) continue;
            for (let i = 0; i + 1 < path.length; i++) {
              const p = path[i], q = path[i + 1];
              const lo = p < q ? p : q;
              const horizontal = Math.abs(p - q) === 1;
              if ((horizontal ? hNet[lo] : vNet[lo]) === 0) {
                if (horizontal) hNet[lo] = net.id; else vNet[lo] = net.id;
                net.edges.push(horizontal ? lo : -lo - 1);
              }
              if (!net.parent.has(p)) { net.parent.set(p, q); inTree[p] = 1; growBox(net, p); }
            }
            if (e.hasDst && !net.parent.has(e.t)) net.parent.set(e.t, e.a);
            e.routed = true;
          }
          unloadTree(net);
        };
        const ripNet = (net) => {
          for (const code of net.edges) { if (code >= 0) hNet[code] = 0; else vNet[-code - 1] = 0; }
          net.edges = [];
          net.parent = new Map(net.base);
        };

        const span = (net) => {
          let lo = net.sx, hi = net.sx, lo2 = net.sy, hi2 = net.sy;
          for (const e of net.wires) {
            if (e.tx < lo) lo = e.tx; if (e.tx > hi) hi = e.tx;
            if (e.ty < lo2) lo2 = e.ty; if (e.ty > hi2) hi2 = e.ty;
          }
          const straight = net.wires.some(e => e.ty === net.sy && e.tx > net.sx);
          const backward = net.wires.some(e => e.tx <= net.sx);
          return (hi - lo) + (hi2 - lo2) + (straight ? 0 : 100000) + (backward ? 1000000 : 0);
        };
        const active = netList.filter(nt => nt.ok && nt.wires.length > 0);
        for (const nt of active) nt.span = span(nt);
        active.sort((p, q) => (p.span - q.span) || (p.id - q.id));
        for (const nt of active) routeNet(nt);
        const isIdeal = (net) => {
          if (net.wires.length !== 1) return false;
          const e = net.wires[0];
          if (!e.ok || !e.routed) return false;
          let bends = 0, prevDir = 0, cur = e.t, hops = 0;
          while (cur !== -1 && cur !== undefined) {
            const nx = net.parent.get(cur);
            if (nx === undefined || nx === -1) break;
            const dir = nx - cur;
            if (prevDir !== 0 && dir !== prevDir) bends++;
            prevDir = dir;
            if (Math.abs(dir) === 1) { if ((vNet[cur] !== 0 && vNet[cur] !== net.id) || (cur - W >= 0 && vNet[cur - W] !== 0 && vNet[cur - W] !== net.id)) return false; }
            else if ((hNet[cur] !== 0 && hNet[cur] !== net.id) || (cur % W > 0 && hNet[cur - 1] !== 0 && hNet[cur - 1] !== net.id)) return false;
            cur = nx;
            if (++hops > N) return false;
          }
          const manhattan = (Math.abs(e.tx - net.sx) + Math.abs(e.ty - net.sy)) / G;
          return hops <= manhattan && bends <= (e.ty === net.sy ? 0 : 2);
        };
        /**
         * Single-wire nets: instead of a half-step jog right at the pin, run the wire at the pin's own
         * height up to its first turn. Allowed only when the run owns both grid rows around it (so no
         * other wire can be drawn at that height) and the vertical half-step at the turn is free.
         */
        const claimRow = (net, row, xa, xb, apply) => {
          for (let x = Math.min(xa, xb); x < Math.max(xa, xb); x += G) {
            const n1 = nodeOf(x, row), n2 = nodeOf(x + G, row);
            if (n1 < 0 || n2 < 0 || blocked[n1] || blocked[n2]) return false;
            if (hNet[n1] !== 0 && hNet[n1] !== net.id) return false;
            if (apply && hNet[n1] === 0) { hNet[n1] = net.id; net.edges.push(n1); }
          }
          return true;
        };
        const claimCol = (net, x, ya, yb, apply) => {
          const n1 = nodeOf(x, Math.min(ya, yb)), n2 = nodeOf(x, Math.max(ya, yb));
          if (n1 < 0 || n2 < 0 || blocked[n1] || blocked[n2]) return false;
          if (vNet[n1] !== 0 && vNet[n1] !== net.id) return false;
          if (apply && vNet[n1] === 0) { vNet[n1] = net.id; net.edges.push(-n1 - 1); }
          return true;
        };
        const simplifyPts = (pts) => {
          const out = [pts[0]];
          for (let i = 1; i + 1 < pts.length; i++) {
            const a = out[out.length - 1], b = pts[i], c = pts[i + 1];
            if ((a.x === b.x && b.x === c.x) || (a.y === b.y && b.y === c.y)) continue;
            out.push(b);
          }
          out.push(pts[pts.length - 1]);
          return out;
        };
        const mergeStubJogs = (net, e, pts) => {
          let q = simplifyPts(pts);
          const st = net.stub;
          if (st && q.length >= 5 && q[1].x === st.x + G && q[1].y === st.y && q[2].x === st.x + G && q[2].y === st.sy && q[3].y === st.sy) {
            const X = q[3].x, nxt = q[4];
            const other = st.sy - st.dir * G;
            if (e.stub && q.length === 6 && nxt.x === X && nxt.y === st.y && e.ty === st.y && e.stub.sy === st.sy) {
              if (claimRow(net, other, st.x + G, X, false)) {
                claimRow(net, other, st.x + G, X, true);
                q = [q[0], q[5]];
              }
            } else if (nxt.x === X && Math.sign(nxt.y - st.sy) === st.dir &&
                claimRow(net, other, st.x + G, X, false) && claimCol(net, X, st.sy, other, false)) {
              claimRow(net, other, st.x + G, X, true);
              claimCol(net, X, st.sy, other, true);
              q.splice(1, 3, { x: X, y: st.y });
            }
          }
          const es = e.stub;
          const n = q.length;
          if (es && n >= 5 && q[n - 2].x === e.tx - G && q[n - 2].y === e.ty && q[n - 3].x === e.tx - G && q[n - 3].y === es.sy && q[n - 4].y === es.sy) {
            const X = q[n - 4].x, prv = q[n - 5];
            const other = es.sy - es.dir * G;
            if (prv.x === X && Math.sign(prv.y - es.sy) === es.dir &&
                claimRow(net, other, X, e.tx - G, false) && claimCol(net, X, es.sy, other, false)) {
              claimRow(net, other, X, e.tx - G, true);
              claimCol(net, X, es.sy, other, true);
              q.splice(n - 4, 3, { x: X, y: e.ty });
            }
          }
          pts.length = 0;
          for (const p of q) pts.push(p);
        };

        const extractSolution = () => {
          const sol = new Map();
          let routedCnt = 0;
          let bendSum = 0;
          let crossCnt = 0;
          for (const net of active) {
            for (const code of net.edges) {
              if (code >= 0) {
                const rNode = code + 1;
                if (rNode < N && vNet[rNode] !== 0 && vNet[rNode] !== net.id && rNode >= W && vNet[rNode - W] === vNet[rNode]) {
                  if (net.id < vNet[rNode]) crossCnt++;
                }
              }
            }
            for (const e of net.wires) {
              if (!e.ok || !e.routed) continue;
              const pts = [];
              let cur = e.t, guard = 0;
              while (cur !== -1 && cur !== undefined && guard++ < N) {
                const ix = cur % W, iy = (cur - ix) / W;
                pts.push({ x: x0 + ix * G, y: y0 + iy * G });
                cur = net.parent.get(cur);
              }
              if (cur === undefined) continue; // broken chain: keep fallback
              pts.reverse();
              const st = net.stub;
              if (st && pts.length > 0 && pts[0].x === st.x && pts[0].y === st.sy) {
                pts.splice(0, 1, { x: st.x, y: st.y }, { x: st.x + G, y: st.y });
              }
              if (e.stub && pts.length > 0) {
                pts.splice(pts.length - 1, 1, { x: e.tx - G, y: e.ty }, { x: e.tx, y: e.ty });
              }
              if ((st || e.stub) && net.wires.length === 1) mergeStubJogs(net, e, pts);
              const corners = [];
              for (let i = 1; i + 1 < pts.length; i++) {
                const a = pts[i - 1], b = pts[i], c = pts[i + 1];
                if ((a.x === b.x && b.x === c.x) || (a.y === b.y && b.y === c.y)) continue;
                corners.push(b);
              }
              if ((!net.hasPin || !e.hasDst) && corners.length === 0 && pts.length >= 2) {
                const pA = pts[0], pB = pts[pts.length - 1];
                if (!(Math.abs(pA.y - pB.y) < 0.5 && pB.x >= pA.x + G)) {
                  corners.push({ x: pB.x, y: pB.y });
                }
              }
              routedCnt++;
              bendSum += corners.length;
              sol.set(e.wire.id, corners);
            }
          }
          const qualityCost = crossCnt * 100 + bendSum * 4;
          return { sol, routedCnt, qualityCost, crossCnt };
        };

        let bestPass = extractSolution();
        const big = N > 150000 || active.length > 400;
        const passes = big ? 0 : (active.length > 120 ? Math.min(1, this.opt.passes) : this.opt.passes);
        for (let pass = 0; pass < passes; pass++) {
          if (bestPass.crossCnt > 0) {
            for (const net of active) {
              for (const code of net.edges) {
                if (code >= 0) {
                  const rNode = code + 1;
                  if (rNode < N && rNode >= W && vNet[rNode] !== 0 && vNet[rNode] !== net.id && vNet[rNode - W] === vNet[rNode]) {
                    hist[rNode] = Math.min(18, hist[rNode] + 2.0);
                  }
                }
              }
            }
          }
          const seq = pass % 2 === 0 ? active.slice().reverse() : active;
          let changedAny = false;
          for (const nt of seq) {
            if (isIdeal(nt)) continue;
            ripNet(nt);
            routeNet(nt);
            changedAny = true;
          }
          if (!changedAny) break;
          const cand = extractSolution();
          if (
            cand.routedCnt > bestPass.routedCnt ||
            (cand.routedCnt === bestPass.routedCnt && cand.qualityCost <= bestPass.qualityCost)
          ) {
            bestPass = cand;
          }
        }

        for (const [wid, corners] of bestPass.sol) {
          result.set(wid, corners);
        }
        return result;
      }
    }

    /**
     * Objective layout quality figures (lower is better, except score).
     */
    class LayoutMetrics {
      static evaluate(circuit, getPolyline) {
        const comps = circuit.components || [];
        const res = {
          components: comps.length, wires: 0, overlaps: 0, gridErrors: 0, wireThroughComponent: 0,
          crossings: 0, sharedSegments: 0, touches: 0, bends: 0, straightWires: 0, diagonal: 0, length: 0, score: 100
        };
        for (let i = 0; i < comps.length; i++) {
          const a = comps[i];
          if (a.x % GRID_SIZE !== 0 || a.y % GRID_SIZE !== 0) res.gridErrors++;
          for (let j = i + 1; j < comps.length; j++) {
            const b = comps[j];
            if (a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) res.overlaps++;
          }
        }
        const segs = [];
        for (const w of (circuit.wires || [])) {
          const pts = getPolyline(w);
          if (!pts || pts.length < 2) continue;
          const isTrunk = Boolean(circuit.isForkTrunkWire && circuit.isForkTrunkWire(w));
          if (!isTrunk) {
            res.wires++;
            if (pts.length === 2 && pts[0].y === pts[1].y) res.straightWires++;
          }
          const root = circuit.resolveWireRoot ? circuit.resolveWireRoot(w) : { compId: w.fromCompId, pin: w.fromPin };
          const net = root.compId ? (root.compId + '\u0000' + root.pin) : (w.fromCompId ? (w.fromCompId + '\u0000' + w.fromPin) : ('~' + (root.rootWire ? root.rootWire.id : w.id)));
          res.bends += Math.max(0, pts.length - 2);
          const hit = new Set();
          for (let i = 0; i + 1 < pts.length; i++) {
            const p = pts[i], q = pts[i + 1];
            res.length += Math.abs(q.x - p.x) + Math.abs(q.y - p.y);
            if (p.x !== q.x && p.y !== q.y) { res.diagonal++; continue; }
            const s = { x1: Math.min(p.x, q.x), y1: Math.min(p.y, q.y), x2: Math.max(p.x, q.x), y2: Math.max(p.y, q.y), net, h: p.y === q.y };
            segs.push(s);
            for (const c of comps) {
              if (hit.has(c.id)) continue;
              if (s.x1 < c.x + c.width - 1 && s.x2 > c.x + 1 && s.y1 < c.y + c.height - 1 && s.y2 > c.y + 1) {
                hit.add(c.id);
                res.wireThroughComponent++;
              }
            }
          }
        }
        const crossKeys = new Set(), shareKeys = new Set(), touchKeys = new Set();
        for (let i = 0; i < segs.length; i++) {
          const a = segs[i];
          for (let j = i + 1; j < segs.length; j++) {
            const b = segs[j];
            if (a.net === b.net) continue;
            const pair = a.net < b.net ? a.net + '|' + b.net : b.net + '|' + a.net;
            if (a.h !== b.h) {
              const hs = a.h ? a : b, vs = a.h ? b : a;
              const x = vs.x1, y = hs.y1;
              if (x < hs.x1 || x > hs.x2 || y < vs.y1 || y > vs.y2) continue;
              const inner = x > hs.x1 && x < hs.x2 && y > vs.y1 && y < vs.y2;
              if (inner) crossKeys.add(x + ',' + y + '|' + pair);
              else touchKeys.add(x + ',' + y + '|' + pair);
            } else if (a.h) {
              if (a.y1 !== b.y1) continue;
              const lo = Math.max(a.x1, b.x1), hi = Math.min(a.x2, b.x2);
              if (hi > lo) shareKeys.add('h' + a.y1 + ':' + lo + '-' + hi + '|' + pair);
              else if (hi === lo) touchKeys.add(lo + ',' + a.y1 + '|' + pair);
            } else {
              if (a.x1 !== b.x1) continue;
              const lo = Math.max(a.y1, b.y1), hi = Math.min(a.y2, b.y2);
              if (hi > lo) shareKeys.add('v' + a.x1 + ':' + lo + '-' + hi + '|' + pair);
              else if (hi === lo) touchKeys.add(a.x1 + ',' + lo + '|' + pair);
            }
          }
        }
        for (const k of crossKeys) touchKeys.delete(k);
        res.crossings = crossKeys.size;
        res.sharedSegments = shareKeys.size;
        res.touches = touchKeys.size;
        const straightRatio = res.wires > 0 ? res.straightWires / res.wires : 1;
        res.straightRatio = Math.round(straightRatio * 100);
        res.score = Math.max(0, Math.min(100, Math.round(
          100 - res.overlaps * 40 - res.gridErrors * 30 - res.wireThroughComponent * 25 - res.sharedSegments * 20
          - res.touches * 10 - res.diagonal * 10 - res.crossings * 3 - (res.wires > 0 ? (res.bends / res.wires) * 4 : 0)
        )));
        return res;
      }
    }

    /**
     * O(1) Circular History Ring for SimulationEngine step-back & scrubbing.
     * Eliminates O(H) Array.shift() and O(H) linear tick search while preserving Array-like helpers.
     */
