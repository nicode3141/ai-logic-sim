    class CanvasRenderer {
      constructor(canvas, circuit, engine) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.circuit = circuit;
        this.engine = engine;

        this.symbolStandard = 'DIN_EN_60617'; // Default: IEC rectangular gates
        this.highSignalColor = '#00ff66';
        this.highSignalGlow = 'rgba(0, 255, 102, 0.7)';
        this.lowSignalColor = null;
        this.canvasTheme = 'tech_dots';
        this.appTheme = 'modern';

        this.panX = 0;
        this.panY = 0;
        this.zoom = 1.0;
        this._initialCenterDone = false;

        this.selectedCompIds = new Set();
        this.selectedWireIds = new Set();
        this._primaryWireId = null;
        this.selectedProbeId = null;
        this.hoveredPin = null;
        this.hoveredWireId = null;
        this.hoveredProbeId = null;
        this.hoveredWaypoint = null;
        this.hoveredMidpoint = null;
        this.hoveredSegment = null;
        this.hoveredTerminus = null;
        this.hoveredJunction = null;
        this.activeWaypointDrag = null;
        this.activeWireDrag = null;
        this.activeTerminusDrag = null;
        this.activeJunctionDrag = null;
        this.selectionBox = null;
        this.showWireBridges = true;
        this.allowDiagonalWires = true;
        this.showGateDelay = false;
        this.highSignalColor = '#00ff66';
        this.highSignalGlow = 'rgba(0, 255, 102, 0.7)';
        this.lowSignalColor = null;
      }

      // Called many times per frame; the palette only depends on the theme and the HIGH signal color.
      getThemePalette() {
        const theme = this.appTheme;
        const high = this.highSignalColor;
        const memo = this._paletteMemo;
        if (memo && memo.theme === theme && memo.high === high) return memo.pal;
        const pal = this._buildThemePalette();
        this._paletteMemo = { theme, high, pal };
        return pal;
      }

      _buildThemePalette() {
        switch (this.appTheme) {
          case 'pitch_black':
            return {
              bg: '#000000',
              gridDot: '#27272a',
              gridMajor: '#3f3f46',
              gridCrosshair: 'rgba(0, 230, 118, 0.2)',
              gridBorder: 'rgba(0, 230, 118, 0.35)',
              gridText: 'rgba(0, 230, 118, 0.75)',
              gateFill: '#09090b',
              gateStroke: '#71717a',
              chassisFill: '#09090b',
              chassisStroke: '#52525b',
              moduleFill: '#000000',
              moduleStroke: '#3f3f46',
              moduleTitle: '#d4d4d8',
              moduleText: '#f4f4f5',
              moduleSub: '#a1a1aa',
              moduleValue: this.highSignalColor || '#00ff66',
              displayWellFill: '#000000',
              displayWellStroke: '#27272a',
              segOff: '#18181b',
              pinFill: '#09090b',
              pinStroke: '#71717a',
              wireLow: '#52525b',
              textLabel: '#ffffff',
              textMuted: '#d4d4d8',
              leadLine: '#52525b',
              shadowBlur: 0,
              boxRadius: 2
            };
          case 'java_swing':
            return {
              bg: '#ffffff',
              gridDot: '#b8b4a8',
              gridMajor: '#808080',
              gridCrosshair: 'rgba(0, 0, 128, 0.25)',
              gridBorder: 'rgba(0, 0, 128, 0.45)',
              gridText: '#000080',
              gateFill: '#ffffff',
              gateStroke: '#000000',
              chassisFill: '#ece9d8',
              chassisStroke: '#000000',
              moduleFill: '#ece9d8',
              moduleStroke: '#808080',
              moduleTitle: '#000080',
              moduleText: '#000000',
              moduleSub: '#333333',
              moduleValue: '#b45309',
              displayWellFill: '#000000',
              displayWellStroke: '#808080',
              segOff: '#222222',
              pinFill: '#ffffff',
              pinStroke: '#000000',
              wireLow: '#555555',
              textLabel: '#000000',
              textMuted: '#222222',
              leadLine: '#000000',
              shadowBlur: 0,
              boxRadius: 0
            };
          case 'blueprint':
            return {
              bg: '#071527',
              gridDot: '#173b66',
              gridMajor: '#255994',
              gridCrosshair: 'rgba(56, 189, 248, 0.25)',
              gridBorder: 'rgba(56, 189, 248, 0.45)',
              gridText: '#38bdf8',
              gateFill: '#0c233f',
              gateStroke: '#38bdf8',
              chassisFill: '#0c233f',
              chassisStroke: '#25599c',
              moduleFill: '#071527',
              moduleStroke: '#1e497d',
              moduleTitle: '#7dd3fc',
              moduleText: '#e0f2fe',
              moduleSub: '#60a5fa',
              moduleValue: '#ffffff',
              displayWellFill: '#030b14',
              displayWellStroke: '#173b66',
              segOff: '#0b203a',
              pinFill: '#0c233f',
              pinStroke: '#38bdf8',
              wireLow: '#255994',
              textLabel: '#e0f2fe',
              textMuted: '#93c5fd',
              leadLine: '#1e497d',
              shadowBlur: 3,
              boxRadius: 3
            };
          case 'light_cad':
            return {
              bg: '#f8fafc',
              gridDot: '#cbd5e1',
              gridMajor: '#94a3b8',
              gridCrosshair: 'rgba(2, 132, 199, 0.22)',
              gridBorder: 'rgba(2, 132, 199, 0.4)',
              gridText: '#0284c7',
              gateFill: '#ffffff',
              gateStroke: '#0f172a',
              chassisFill: '#ffffff',
              chassisStroke: '#94a3b8',
              moduleFill: '#f1f5f9',
              moduleStroke: '#cbd5e1',
              moduleTitle: '#0f172a',
              moduleText: '#0f172a',
              moduleSub: '#475569',
              moduleValue: '#0f172a',
              displayWellFill: '#0f172a',
              displayWellStroke: '#334155',
              segOff: '#1e293b',
              pinFill: '#f1f5f9',
              pinStroke: '#0f172a',
              wireLow: '#64748b',
              textLabel: '#0f172a',
              textMuted: '#475569',
              leadLine: '#64748b',
              shadowBlur: 0,
              boxRadius: 4
            };
          case 'modern':
          default:
            return {
              bg: '#10141d',
              gridDot: '#1e2638',
              gridMajor: '#2c3b54',
              gridCrosshair: 'rgba(56, 189, 248, 0.22)',
              gridBorder: 'rgba(56, 189, 248, 0.35)',
              gridText: 'rgba(56, 189, 248, 0.75)',
              gateFill: '#182030',
              gateStroke: '#3b4d6b',
              chassisFill: '#161d2a',
              chassisStroke: '#334155',
              moduleFill: '#0e131d',
              moduleStroke: '#2c3b52',
              moduleTitle: '#94a3b8',
              moduleText: '#f1f5f9',
              moduleSub: '#64748b',
              moduleValue: this.highSignalColor || '#00e676',
              displayWellFill: '#090d14',
              displayWellStroke: '#1e293b',
              segOff: '#151c28',
              pinFill: '#182030',
              pinStroke: '#475569',
              wireLow: '#38465c',
              textLabel: '#f1f5f9',
              textMuted: '#8294ad',
              leadLine: '#38465c',
              shadowBlur: 4,
              boxRadius: 4
            };
        }
      }

      get selectedCompId() {
        return this.selectedCompIds.size === 1 ? Array.from(this.selectedCompIds)[0] : null;
      }

      set selectedCompId(id) {
        this.selectedCompIds.clear();
        if (id) this.selectedCompIds.add(id);
      }

      get selectedWireId() {
        return this.selectedWireIds.size === 1 ? this.selectedWireIds.values().next().value : (this._primaryWireId || null);
      }

      set selectedWireId(id) {
        this.selectedWireIds.clear();
        if (id) this.selectedWireIds.add(id);
        this._primaryWireId = id;
      }

      screenToWorld(screenX, screenY) {
        return {
          x: (screenX - this.panX) / this.zoom,
          y: (screenY - this.panY) / this.zoom
        };
      }

      worldToScreen(worldX, worldY) {
        return {
          x: worldX * this.zoom + this.panX,
          y: worldY * this.zoom + this.panY
        };
      }

      resize() {
        const parent = this.canvas && this.canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : { width: 1200, height: 800 };
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        this.canvas.height = Math.max(1, Math.floor(rect.height * dpr));
        if (!this._initialCenterDone) {
          const w = this.canvas.width / dpr;
          const h = this.canvas.height / dpr;
          this.panX = Math.round(w / 2);
          this.panY = Math.round(h / 2);
          this._initialCenterDone = true;
        }
        this.render();
      }

      getWireControlPoints(x1, y1, x2, y2) {
        return { cp1x: (x1 + x2) / 2, cp1y: y1, cp2x: (x1 + x2) / 2, cp2y: y2 };
      }

      /**
       * Computes polyline path between p1 and p2.
       * Supports diagonal routing, waypoints, and orthogonal Manhattan routing with optional channelOffset.
       */
      computeWirePath(p1, p2, waypoints = null, channelOffset = 0, style = null) {
        const canDiagonal = this.allowDiagonalWires !== false;
        if (style === 'diagonal' && canDiagonal) {
          if (waypoints && waypoints.length > 0) {
            return this.simplifyCollinear([{ x: p1.x, y: p1.y }, ...waypoints, { x: p2.x, y: p2.y }]);
          }
          return [{ x: p1.x, y: p1.y }, { x: p2.x, y: p2.y }];
        }

        if (waypoints && waypoints.length > 0) {
          const fullPts = [{ x: p1.x, y: p1.y }];
          const allWps = [...waypoints, { x: p2.x, y: p2.y }];
          for (const nextPt of allWps) {
            const lastPt = fullPts[fullPts.length - 1];
            if (lastPt.x !== nextPt.x && lastPt.y !== nextPt.y) {
              fullPts.push({ x: nextPt.x, y: lastPt.y });
            }
            fullPts.push({ x: nextPt.x, y: nextPt.y });
          }
          return this.simplifyCollinear(fullPts);
        }

        const x1 = p1.x;
        const y1 = p1.y;
        const x2 = p2.x;
        const y2 = p2.y;
        const pts = [{ x: x1, y: y1 }];

        if (x2 >= x1 + 20) {
          let targetMid = (x1 + x2) / 2;
          if (x2 - x1 > 200) {
            targetMid = (y1 < y2) ? (x1 + 80) : (x2 - 80);
          }
          let midX = Math.round(targetMid / GRID_SIZE) * GRID_SIZE + (channelOffset || 0);
          if (x2 > x1 + 20) {
            midX = Math.max(x1 + 20, Math.min(x2 - 20, midX));
          }
          if (y1 === y2) {
            pts.push({ x: x2, y: y2 });
          } else {
            pts.push({ x: midX, y: y1 });
            pts.push({ x: midX, y: y2 });
            pts.push({ x: x2, y: y2 });
          }
        } else {
          if (x1 - x2 <= 140) {
            const trackX = x1 + 20 + Math.abs(channelOffset || 0);
            pts.push({ x: trackX, y: y1 });
            pts.push({ x: trackX, y: y2 });
            pts.push({ x: x2, y: y2 });
          } else {
            let circuitMaxY = 400;
            if (this.circuit && this.circuit.components && this.circuit.components.length > 0) {
              let cMaxY = -Infinity;
              for (const c of this.circuit.components) {
                if (c.y + c.height > cMaxY) cMaxY = c.y + c.height;
              }
              if (cMaxY > -Infinity) circuitMaxY = cMaxY;
            }

            const exitX = Math.round((x1 + 40 + (channelOffset || 0)) / GRID_SIZE) * GRID_SIZE;
            const routeY = Math.round((circuitMaxY + 40 + Math.abs(channelOffset || 0)) / GRID_SIZE) * GRID_SIZE;
            const enterX = Math.round((x2 - 20 - Math.abs(channelOffset || 0)) / GRID_SIZE) * GRID_SIZE;

            pts.push({ x: exitX, y: y1 });
            pts.push({ x: exitX, y: routeY });
            pts.push({ x: enterX, y: routeY });
            pts.push({ x: enterX, y: y2 });
            pts.push({ x: x2, y: y2 });
          }
        }

        return this.simplifyCollinear(pts);
      }

      simplifyCollinear(pts) {
        if (!pts || pts.length <= 2) return pts || [];
        const res = [pts[0]];
        for (let i = 1; i < pts.length - 1; i++) {
          const prev = res[res.length - 1];
          const curr = pts[i];
          const next = pts[i + 1];

          if (curr.x === prev.x && curr.y === prev.y) continue;
          const cross = (curr.y - prev.y) * (next.x - curr.x) - (curr.x - prev.x) * (next.y - curr.y);
          if (Math.abs(cross) > 0.001) {
            res.push(curr);
          }
        }
        res.push(pts[pts.length - 1]);
        return res;
      }

      getWireNet(wire) {
        if (!wire) return '';
        let curr = wire;
        let hops = 0;
        while (curr && curr.fromWireId && !curr.fromCompId && hops < 16) {
          const parent = this.circuit ? (this.circuit.getWire ? this.circuit.getWire(curr.fromWireId) : (this.circuit.wires ? this.circuit.wires.find(x => x.id === curr.fromWireId) : null)) : null;
          if (!parent) break;
          curr = parent;
          hops++;
        }
        if (curr && curr.fromCompId) {
          return `${curr.fromCompId}:${curr.fromPin}`;
        }
        return curr ? curr.id : wire.id;
      }

      _getCircuitMaxY() {
        const comps = this.circuit && this.circuit.components;
        if (!comps || comps.length === 0) return 400;
        let h = 2166136261;
        for (let i = 0; i < comps.length; i++) {
          const c = comps[i];
          h = Math.imul(h ^ (c.y | 0), 16777619);
          h = Math.imul(h ^ (c.height | 0), 16777619);
        }
        if (this._maxYCache && this._maxYCache.len === comps.length && this._maxYCache.hash === h) {
          return this._maxYCache.val;
        }
        let cMaxY = -Infinity;
        for (let i = 0; i < comps.length; i++) {
          const bottom = comps[i].y + comps[i].height;
          if (bottom > cMaxY) cMaxY = bottom;
        }
        const val = cMaxY > -Infinity ? cMaxY : 400;
        this._maxYCache = { len: comps.length, hash: h, val };
        return val;
      }

      getWirePolyline(wire, depth = 0) {
        if (!wire || depth > 24) return [];
        let p1x = NaN, p1y = NaN;
        let p2x = NaN, p2y = NaN;

        if (wire._fromCompId) {
          const fc = (wire._fromComp && wire._fromComp.id === wire._fromCompId && this.circuit.compMap.get(wire._fromCompId) === wire._fromComp)
            ? wire._fromComp
            : this.circuit.getComponent(wire._fromCompId);
          if (fc) {
            wire._fromComp = fc;
            const pin = fc.outputs[wire._fromPin];
            if (pin) { p1x = fc.x + pin.relX; p1y = fc.y + pin.relY; }
            else { p1x = fc.x; p1y = fc.y; }
          }
        }
        if (Number.isNaN(p1x) && wire.fromPoint) {
          p1x = wire.fromPoint.x;
          p1y = wire.fromPoint.y;
        } else if (Number.isNaN(p1x) && wire._fromWireId) {
          const fw = this.circuit.getWire(wire._fromWireId);
          if (fw) {
            if (wire.fromPoint) {
              p1x = wire.fromPoint.x;
              p1y = wire.fromPoint.y;
            } else {
              const fwPts = this.getWirePolyline(fw, depth + 1);
              p1x = fwPts.length > 0 ? fwPts[0].x : 0;
              p1y = fwPts.length > 0 ? fwPts[0].y : 0;
            }
          }
        }

        if (wire._toCompId) {
          const tc = (wire._toComp && wire._toComp.id === wire._toCompId && this.circuit.compMap.get(wire._toCompId) === wire._toComp)
            ? wire._toComp
            : this.circuit.getComponent(wire._toCompId);
          if (tc) {
            wire._toComp = tc;
            const pin = tc.inputs[wire._toPin];
            if (pin) { p2x = tc.x + pin.relX; p2y = tc.y + pin.relY; }
            else { p2x = tc.x; p2y = tc.y; }
          }
        }
        if (Number.isNaN(p2x) && wire.toPoint) {
          p2x = wire.toPoint.x;
          p2y = wire.toPoint.y;
        } else if (Number.isNaN(p2x) && wire._toWireId) {
          const tw = this.circuit.getWire(wire._toWireId);
          if (tw) {
            if (wire.toPoint) {
              p2x = wire.toPoint.x;
              p2y = wire.toPoint.y;
            } else {
              const twPts = this.getWirePolyline(tw, depth + 1);
              p2x = twPts.length > 0 ? twPts[twPts.length - 1].x : 0;
              p2y = twPts.length > 0 ? twPts[twPts.length - 1].y : 0;
            }
          }
        }

        if (Number.isNaN(p1x) || Number.isNaN(p2x)) return [];

        const wps = wire._preview ? null : wire.waypoints;
        const wpLen = wps ? wps.length : 0;
        let wpHash = wpLen;
        for (let i = 0; i < wpLen; i++) {
          const wp = wps[i];
          wpHash = Math.imul(wpHash ^ (wp.x | 0), 16777619) ^ (wp.y | 0);
        }
        const canDiag = this.allowDiagonalWires !== false ? 1 : 0;
        const chOff = wire.channelOffset || 0;
        const stCode = wire.style === 'diagonal' ? 1 : 0;
        const backMaxY = (wpLen === 0 && stCode === 0 && p1x - p2x > 140) ? this._getCircuitMaxY() : 0;

        const cache = wire._polyCache;
        if (cache &&
            cache.p1x === p1x && cache.p1y === p1y &&
            cache.p2x === p2x && cache.p2y === p2y &&
            cache.wpLen === wpLen && cache.wpHash === wpHash &&
            cache.canDiag === canDiag && cache.chOff === chOff &&
            cache.stCode === stCode && cache.backMaxY === backMaxY) {
          return cache.pts;
        }

        const pts = this.computeWirePath({ x: p1x, y: p1y }, { x: p2x, y: p2y }, wps, chOff, wire.style);
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        let stamp = Math.imul(2166136261 ^ (p1x | 0), 16777619);
        stamp = Math.imul(stamp ^ (p1y | 0), 16777619);
        stamp = Math.imul(stamp ^ (p2x | 0), 16777619);
        stamp = Math.imul(stamp ^ (p2y | 0), 16777619);
        stamp = Math.imul(stamp ^ wpHash, 16777619);
        stamp = Math.imul(stamp ^ ((canDiag << 16) ^ (stCode << 8) ^ (chOff | 0)), 16777619) | 0;
        for (let i = 0; i < pts.length; i++) {
          const px = pts[i].x, py = pts[i].y;
          if (px < minX) minX = px;
          if (px > maxX) maxX = px;
          if (py < minY) minY = py;
          if (py > maxY) maxY = py;
        }
        wire._polyCache = {
          p1x, p1y, p2x, p2y, wpLen, wpHash, canDiag, chOff, stCode, backMaxY,
          pts, minX, minY, maxX, maxY, stamp
        };
        return pts;
      }

      /**
       * Maintains a 64x64 Uniform Spatial Grid (cellSize = 160 px over [-5120, +5120]^2)
       * plus cached wire crossings and junction templates invalidated by rolling geometry hash.
       */
      _ensureSpatialScene(needBridges = false, needJunctions = false) {
        const circuit = this.circuit;
        if (!circuit) return null;
        const comps = circuit.components || [];
        const wires = circuit.wires || [];

        let gHash = (2166136261 ^ comps.length) | 0;
        for (let i = 0; i < comps.length; i++) {
          const c = comps[i];
          gHash = Math.imul(gHash ^ (c.x | 0), 16777619);
          gHash = Math.imul(gHash ^ (c.y | 0), 16777619);
          gHash = Math.imul(gHash ^ ((c.width << 10) ^ c.height), 16777619);
        }

        const wireEntries = [];
        for (let i = 0; i < wires.length; i++) {
          const w = wires[i];
          const pts = this.getWirePolyline(w);
          if (pts.length < 2) continue;
          const pc = w._polyCache;
          gHash = Math.imul(gHash ^ (pc ? pc.stamp : pts.length), 16777619);
          wireEntries.push({
            wire: w,
            idx: i,
            pts,
            minX: pc ? pc.minX : -5000,
            minY: pc ? pc.minY : -5000,
            maxX: pc ? pc.maxX : 5000,
            maxY: pc ? pc.maxY : 5000
          });
        }
        gHash = Math.imul(gHash ^ (Wire._linkEpoch | 0), 16777619) | 0;

        let sc = this._spatialSceneCache;
        if (!sc || sc.circuit !== circuit || sc.gHash !== gHash || sc.compLen !== comps.length || sc.wireEntryLen !== wireEntries.length) {
          const CELL = 160;
          const OFFSET = 5120;
          const GRID_DIM = 64;
          const compGrid = new Map();
          const wireGrid = new Map();
          const clampCell = (v) => v < 0 ? 0 : (v >= GRID_DIM ? GRID_DIM - 1 : v);

          for (let i = comps.length - 1; i >= 0; i--) {
            const c = comps[i];
            const pad = 24;
            const gx0 = clampCell(((c.x - pad + OFFSET) / CELL) | 0);
            const gx1 = clampCell(((c.x + c.width + pad + OFFSET) / CELL) | 0);
            const gy0 = clampCell(((c.y - pad + OFFSET) / CELL) | 0);
            const gy1 = clampCell(((c.y + c.height + pad + OFFSET) / CELL) | 0);
            for (let gy = gy0; gy <= gy1; gy++) {
              const rowOff = gy << 6;
              for (let gx = gx0; gx <= gx1; gx++) {
                const key = rowOff | gx;
                let bucket = compGrid.get(key);
                if (!bucket) { bucket = []; compGrid.set(key, bucket); }
                bucket.push(c);
              }
            }
          }

          for (let eIdx = wireEntries.length - 1; eIdx >= 0; eIdx--) {
            const entry = wireEntries[eIdx];
            const pts = entry.pts;
            const visitedCells = new Set();
            for (let s = 0; s < pts.length - 1; s++) {
              const pA = pts[s], pB = pts[s + 1];
              const sx0 = clampCell(((Math.min(pA.x, pB.x) - 12 + OFFSET) / CELL) | 0);
              const sx1 = clampCell(((Math.max(pA.x, pB.x) + 12 + OFFSET) / CELL) | 0);
              const sy0 = clampCell(((Math.min(pA.y, pB.y) - 12 + OFFSET) / CELL) | 0);
              const sy1 = clampCell(((Math.max(pA.y, pB.y) + 12 + OFFSET) / CELL) | 0);
              for (let gy = sy0; gy <= sy1; gy++) {
                const rowOff = gy << 6;
                for (let gx = sx0; gx <= sx1; gx++) {
                  const key = rowOff | gx;
                  if (visitedCells.has(key)) continue;
                  visitedCells.add(key);
                  let bucket = wireGrid.get(key);
                  if (!bucket) { bucket = []; wireGrid.set(key, bucket); }
                  bucket.push(entry);
                }
              }
            }
          }

          sc = {
            circuit,
            gHash,
            compLen: comps.length,
            wireEntryLen: wireEntries.length,
            wireEntries,
            compGrid,
            wireGrid,
            crossingsMap: null,
            junctionTemplates: null
          };
          this._spatialSceneCache = sc;
        }

        if (needBridges && !sc.crossingsMap) {
          sc.crossingsMap = this._computeSegmentCrossings(sc.wireEntries);
        }
        if (needJunctions && !sc.junctionTemplates) {
          sc.junctionTemplates = this._computeJunctionTemplates(sc.wireEntries);
        }
        return sc;
      }

      _computeSegmentCrossings(wireEntries) {
        const segmentCrossingsMap = new Map();
        const horizSegs = [];
        const vertSegs = [];
        const diagSegs = [];
        const allSegs = [];

        for (let e = 0; e < wireEntries.length; e++) {
          const entry = wireEntries[e];
          const w = entry.wire;
          const pts = entry.pts;
          const net = this.getWireNet(w);
          for (let i = 0; i < pts.length - 1; i++) {
            const pA = pts[i];
            const pB = pts[i + 1];
            const dx = pB.x - pA.x;
            const dy = pB.y - pA.y;
            const len = Math.hypot(dx, dy);
            if (len < 16) continue;
            const isH = Math.abs(dy) < 1e-4;
            const isV = Math.abs(dx) < 1e-4;
            const rank = isH ? 3 : (isV ? 1 : 2);
            const seg = {
              id: allSegs.length,
              wireId: w.id,
              net,
              segIndex: i,
              pA,
              pB,
              dx,
              dy,
              len,
              rank,
              minX: Math.min(pA.x, pB.x),
              maxX: Math.max(pA.x, pB.x),
              minY: Math.min(pA.y, pB.y),
              maxY: Math.max(pA.y, pB.y)
            };
            allSegs.push(seg);
            if (isH) horizSegs.push(seg);
            else if (isV) vertSegs.push(seg);
            else diagSegs.push(seg);
          }
        }

        const recordPair = (s1, s2) => {
          if (s1.wireId === s2.wireId || s1.net === s2.net) return;
          if (s1.maxX < s2.minX + 6 || s1.minX > s2.maxX - 6 ||
              s1.maxY < s2.minY + 6 || s1.minY > s2.maxY - 6) {
            return;
          }
          const denom = s1.dx * s2.dy - s1.dy * s2.dx;
          if (Math.abs(denom) < 1e-6) return;

          const deltaX = s2.pA.x - s1.pA.x;
          const deltaY = s2.pA.y - s1.pA.y;
          const t = (deltaX * s2.dy - deltaY * s2.dx) / denom;
          const u = (deltaX * s1.dy - deltaY * s1.dx) / denom;

          const minDist = 8;
          const tMargin = minDist / s1.len;
          const uMargin = minDist / s2.len;

          if (t >= tMargin && t <= 1 - tMargin && u >= uMargin && u <= 1 - uMargin) {
            const ix = s1.pA.x + t * s1.dx;
            const iy = s1.pA.y + t * s1.dy;

            let s1Wins = false;
            if (s1.rank !== s2.rank) {
              s1Wins = s1.rank > s2.rank;
            } else if (s1.wireId !== s2.wireId) {
              s1Wins = String(s1.wireId) < String(s2.wireId);
            } else {
              s1Wins = s1.segIndex < s2.segIndex;
            }

            const winSeg = s1Wins ? s1 : s2;
            const winDist = (s1Wins ? t : u) * winSeg.len;
            const key = `${winSeg.wireId}:${winSeg.segIndex}`;
            let list = segmentCrossingsMap.get(key);
            if (!list) {
              list = [];
              segmentCrossingsMap.set(key, list);
            }
            list.push({ x: ix, y: iy, dist: winDist });
          }
        };

        // 1. Orthogonal Plane-Sweep across X with 64px Y-Band Buckets: O((H + V) log(H + V) + k)
        if (horizSegs.length > 0 && vertSegs.length > 0) {
          const Y_SHIFT = 6; // 64 px bands
          const Y_OFFSET = 5248;
          const NUM_BANDS = 168;
          const yBands = Array.from({ length: NUM_BANDS }, () => []);
          const bandOf = (y) => {
            const b = ((y + Y_OFFSET) | 0) >> Y_SHIFT;
            return b < 0 ? 0 : (b >= NUM_BANDS ? NUM_BANDS - 1 : b);
          };

          const events = [];
          for (let i = 0; i < horizSegs.length; i++) {
            const hs = horizSegs[i];
            if (hs.maxX - hs.minX < 12) continue;
            events.push({ x: hs.minX + 6, type: 0, seg: hs });
            events.push({ x: hs.maxX - 6, type: 2, seg: hs });
          }
          for (let i = 0; i < vertSegs.length; i++) {
            const vs = vertSegs[i];
            if (vs.maxY - vs.minY < 12) continue;
            events.push({ x: vs.pA.x, type: 1, seg: vs });
          }
          events.sort((a, b) => (a.x - b.x) || (a.type - b.type));

          for (let i = 0; i < events.length; i++) {
            const ev = events[i];
            if (ev.type === 0) {
              yBands[bandOf(ev.seg.pA.y)].push(ev.seg);
            } else if (ev.type === 2) {
              const bucket = yBands[bandOf(ev.seg.pA.y)];
              const idx = bucket.indexOf(ev.seg);
              if (idx !== -1) {
                bucket[idx] = bucket[bucket.length - 1];
                bucket.pop();
              }
            } else {
              const vs = ev.seg;
              const b0 = bandOf(vs.minY + 6);
              const b1 = bandOf(vs.maxY - 6);
              for (let b = b0; b <= b1; b++) {
                const bucket = yBands[b];
                for (let k = 0; k < bucket.length; k++) {
                  recordPair(bucket[k], vs);
                }
              }
            }
          }
        }

        // 2. Diagonal segments via 160px Spatial Cells (skipped entirely when diagSegs.length === 0)
        if (diagSegs.length > 0) {
          const CELL = 160;
          const OFFSET = 5120;
          const cellMap = new Map();
          const clampC = (v) => v < 0 ? 0 : (v >= 64 ? 63 : v);
          for (let i = 0; i < allSegs.length; i++) {
            const s = allSegs[i];
            const gx0 = clampC(((s.minX + OFFSET) / CELL) | 0);
            const gx1 = clampC(((s.maxX + OFFSET) / CELL) | 0);
            const gy0 = clampC(((s.minY + OFFSET) / CELL) | 0);
            const gy1 = clampC(((s.maxY + OFFSET) / CELL) | 0);
            for (let gy = gy0; gy <= gy1; gy++) {
              const row = gy << 6;
              for (let gx = gx0; gx <= gx1; gx++) {
                const key = row | gx;
                let b = cellMap.get(key);
                if (!b) { b = []; cellMap.set(key, b); }
                b.push(s);
              }
            }
          }
          const testedPairs = new Set();
          for (let d = 0; d < diagSegs.length; d++) {
            const ds = diagSegs[d];
            const gx0 = clampC(((ds.minX + OFFSET) / CELL) | 0);
            const gx1 = clampC(((ds.maxX + OFFSET) / CELL) | 0);
            const gy0 = clampC(((ds.minY + OFFSET) / CELL) | 0);
            const gy1 = clampC(((ds.maxY + OFFSET) / CELL) | 0);
            for (let gy = gy0; gy <= gy1; gy++) {
              const row = gy << 6;
              for (let gx = gx0; gx <= gx1; gx++) {
                const bucket = cellMap.get(row | gx);
                if (!bucket) continue;
                for (let k = 0; k < bucket.length; k++) {
                  const os = bucket[k];
                  if (os.id === ds.id) continue;
                  // Skip HxV pairs already processed above
                  if (os.rank !== 2 && ds.rank !== 2) continue;
                  const lo = ds.id < os.id ? ds.id : os.id;
                  const hi = ds.id < os.id ? os.id : ds.id;
                  const pKey = lo * 65536 + hi;
                  if (testedPairs.has(pKey)) continue;
                  testedPairs.add(pKey);
                  recordPair(allSegs[lo], allSegs[hi]);
                }
              }
            }
          }
        }

        for (const list of segmentCrossingsMap.values()) {
          if (list.length > 1) list.sort((a, b) => a.dist - b.dist);
        }
        return segmentCrossingsMap;
      }

      _computeJunctionTemplates(wireEntries) {
        if (!wireEntries || wireEntries.length === 0) return [];
        const templates = [];
        const juncGrid = new Map();
        const JCELL = 8;
        const hasNearJunction = (px, py, rad) => {
          const rSq = rad * rad;
          const cx = Math.floor(px / JCELL), cy = Math.floor(py / JCELL);
          for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
              const list = juncGrid.get((cx + dx) * 131072 + (cy + dy));
              if (!list) continue;
              for (let i = 0; i < list.length; i++) {
                const j = list[i];
                const ddx = j.x - px, ddy = j.y - py;
                if (ddx * ddx + ddy * ddy < rSq) return true;
              }
            }
          }
          return false;
        };
        const addTemplate = (tpl) => {
          templates.push(tpl);
          const cx = Math.floor(tpl.x / JCELL), cy = Math.floor(tpl.y / JCELL);
          const key = cx * 131072 + cy;
          let list = juncGrid.get(key);
          if (!list) { list = []; juncGrid.set(key, list); }
          list.push(tpl);
        };

        const pinGroups = new Map();
        const entryById = new Map();
        const SCELL = 80;
        const segGrid = new Map();

        for (let idx = 0; idx < wireEntries.length; idx++) {
          const entry = wireEntries[idx];
          const w = entry.wire;
          entryById.set(w.id, entry);
          if (w._fromCompId) {
            const key = `${w._fromCompId}:${w._fromPin}`;
            let grp = pinGroups.get(key);
            if (!grp) { grp = []; pinGroups.set(key, grp); }
            grp.push(entry);
          }
          const pts = entry.pts;
          const seenCells = new Set();
          for (let m = 0; m < pts.length - 1; m++) {
            const sA = pts[m], sB = pts[m + 1];
            const gx0 = Math.floor((Math.min(sA.x, sB.x) - 5) / SCELL);
            const gx1 = Math.floor((Math.max(sA.x, sB.x) + 5) / SCELL);
            const gy0 = Math.floor((Math.min(sA.y, sB.y) - 5) / SCELL);
            const gy1 = Math.floor((Math.max(sA.y, sB.y) + 5) / SCELL);
            for (let gy = gy0; gy <= gy1; gy++) {
              for (let gx = gx0; gx <= gx1; gx++) {
                const cKey = gx * 131072 + gy;
                if (seenCells.has(cKey)) continue;
                seenCells.add(cKey);
                let bucket = segGrid.get(cKey);
                if (!bucket) { bucket = []; segGrid.set(cKey, bucket); }
                bucket.push(entry);
              }
            }
          }
        }

        for (const group of pinGroups.values()) {
          if (group.length < 2) continue;
          const p0 = group[0].pts[0];
          const candidatePoints = new Map();
          const groupWires = group.map(e => e.wire);

          for (let i = 0; i < group.length; i++) {
            const pts1 = group[i].pts;
            for (let k = 1; k < pts1.length - 1; k++) {
              const pt = pts1[k];
              const kKey = `${Math.round(pt.x)},${Math.round(pt.y)}`;
              if (candidatePoints.has(kKey)) continue;
              let hit = false;
              for (let j = 0; j < group.length && !hit; j++) {
                if (i === j) continue;
                const pts2 = group[j].pts;
                for (let m = 0; m < pts2.length - 1; m++) {
                  const sA = pts2[m], sB = pts2[m + 1];
                  if (pt.x >= Math.min(sA.x, sB.x) - 0.5 && pt.x <= Math.max(sA.x, sB.x) + 0.5 &&
                      pt.y >= Math.min(sA.y, sB.y) - 0.5 && pt.y <= Math.max(sA.y, sB.y) + 0.5) {
                    hit = true;
                    break;
                  }
                }
              }
              if (hit) {
                candidatePoints.set(kKey, { x: pt.x, y: pt.y, wireA: groupWires[0], wireB: null, groupWires });
              }
            }
          }

          for (const cp of candidatePoints.values()) {
            if (Math.hypot(cp.x - p0.x, cp.y - p0.y) >= 4) {
              addTemplate(cp);
            }
          }
        }

        const findAttachedEntry = (w, pt, linkedWireId) => {
          if (linkedWireId) {
            const direct = entryById.get(linkedWireId);
            if (direct && direct.wire.id !== w.id) return direct;
          }
          const cKey = Math.floor(pt.x / SCELL) * 131072 + Math.floor(pt.y / SCELL);
          const bucket = segGrid.get(cKey);
          if (!bucket) return null;
          for (let i = 0; i < bucket.length; i++) {
            const other = bucket[i];
            if (other.wire.id === w.id) continue;
            if (this.distToWireSq(pt.x, pt.y, other.pts) <= 16) return other;
          }
          return null;
        };

        for (let idx = 0; idx < wireEntries.length; idx++) {
          const entry = wireEntries[idx];
          const w = entry.wire;
          if (w._fromWireId || w.fromPoint) {
            const startPt = entry.pts[0];
            const other = findAttachedEntry(w, startPt, w._fromWireId);
            if (other && !hasNearJunction(startPt.x, startPt.y, 6)) {
              addTemplate({ x: startPt.x, y: startPt.y, wireA: w, wireB: other.wire, groupWires: null });
            }
          }
          if (w._toWireId || w.toPoint) {
            const endPt = entry.pts[entry.pts.length - 1];
            const other = findAttachedEntry(w, endPt, w._toWireId);
            if (other && !hasNearJunction(endPt.x, endPt.y, 6)) {
              addTemplate({ x: endPt.x, y: endPt.y, wireA: w, wireB: other.wire, groupWires: null });
            }
          }
        }

        return templates;
      }

      _materializeJunctions(templates) {
        if (!templates || templates.length === 0) return [];
        const selSet = this.selectedWireIds;
        const primarySel = this.selectedWireId;
        const out = new Array(templates.length);
        for (let i = 0; i < templates.length; i++) {
          const t = templates[i];
          let isSelected = false;
          if (t.groupWires) {
            for (let k = 0; k < t.groupWires.length; k++) {
              const gwId = t.groupWires[k].id;
              if (selSet.has(gwId) || gwId === primarySel) { isSelected = true; break; }
            }
          } else {
            const aId = t.wireA.id;
            const bId = t.wireB ? t.wireB.id : '';
            isSelected = selSet.has(aId) || (bId !== '' && selSet.has(bId)) || aId === primarySel;
          }
          out[i] = {
            x: t.x,
            y: t.y,
            level: t.wireA.level,
            isSelected
          };
        }
        return out;
      }

      findPinAt(worldX, worldY, radius = 10) {
        if (!this.circuit || !this.circuit.components || this.circuit.components.length === 0) return null;
        const rSq = radius * radius;
        const sc = this._ensureSpatialScene(false, false);
        const CELL = 160, OFFSET = 5120;
        const clampC = (v) => v < 0 ? 0 : (v >= 64 ? 63 : v);
        const gx0 = clampC(((worldX - radius + OFFSET) / CELL) | 0);
        const gx1 = clampC(((worldX + radius + OFFSET) / CELL) | 0);
        const gy0 = clampC(((worldY - radius + OFFSET) / CELL) | 0);
        const gy1 = clampC(((worldY + radius + OFFSET) / CELL) | 0);

        const cands = gx0 === gx1 && gy0 === gy1
          ? (sc.compGrid.get((gy0 << 6) | gx0) || [])
          : (() => {
              const seen = new Set();
              const arr = [];
              for (let gy = gy0; gy <= gy1; gy++) {
                for (let gx = gx0; gx <= gx1; gx++) {
                  const b = sc.compGrid.get((gy << 6) | gx);
                  if (!b) continue;
                  for (let k = 0; k < b.length; k++) {
                    if (!seen.has(b[k])) { seen.add(b[k]); arr.push(b[k]); }
                  }
                }
              }
              if (arr.length > 1) {
                const comps = this.circuit.components;
                arr.sort((a, b) => comps.indexOf(b) - comps.indexOf(a));
              }
              return arr;
            })();

        for (let i = 0; i < cands.length; i++) {
          const comp = cands[i];
          for (let p = 0; p < comp.outputs.length; p++) {
            const pin = comp.outputs[p];
            const px = comp.x + pin.relX;
            const py = comp.y + pin.relY;
            const dx = worldX - px;
            const dy = worldY - py;
            if (dx * dx + dy * dy <= rSq) {
              return { compId: comp.id, isOutput: true, pinIndex: p, x: px, y: py };
            }
          }
          for (let p = 0; p < comp.inputs.length; p++) {
            const pin = comp.inputs[p];
            const px = comp.x + pin.relX;
            const py = comp.y + pin.relY;
            const dx = worldX - px;
            const dy = worldY - py;
            if (dx * dx + dy * dy <= rSq) {
              return { compId: comp.id, isOutput: false, pinIndex: p, x: px, y: py };
            }
          }
        }
        return null;
      }

      resolveWireEndpointPin(worldX, worldY, options = {}) {
        if (!this.circuit || !this.circuit.components || this.circuit.components.length === 0) return null;
        const wantInput = options.wantInput !== false;
        const wantOutput = options.wantOutput !== false;
        const originCompId = options.originCompId || null;
        const originIsOutput = options.originIsOutput ?? null;
        const originPinIndex = options.originPinIndex ?? null;
        const ignoreWireId = options.ignoreWireId || null;
        const forbidSameComp = Boolean(options.forbidSameComp);
        const pinRadius = options.pinRadius !== undefined ? options.pinRadius : 20;
        const allowBodySnap = options.allowBodySnap !== false;

        const sc = this._ensureSpatialScene(false, false);
        const CELL = 160, OFFSET = 5120;
        const clampC = (v) => v < 0 ? 0 : (v >= 64 ? 63 : v);
        const queryPad = Math.max(pinRadius, 48);
        const gx0 = clampC(((worldX - queryPad + OFFSET) / CELL) | 0);
        const gx1 = clampC(((worldX + queryPad + OFFSET) / CELL) | 0);
        const gy0 = clampC(((worldY - queryPad + OFFSET) / CELL) | 0);
        const gy1 = clampC(((worldY + queryPad + OFFSET) / CELL) | 0);

        const cands = [];
        const seen = new Set();
        for (let gy = gy0; gy <= gy1; gy++) {
          for (let gx = gx0; gx <= gx1; gx++) {
            const b = sc.compGrid.get((gy << 6) | gx);
            if (!b) continue;
            for (let k = 0; k < b.length; k++) {
              if (!seen.has(b[k])) { seen.add(b[k]); cands.push(b[k]); }
            }
          }
        }
        if (cands.length === 0) return null;
        if (cands.length > 1) {
          const comps = this.circuit.components;
          cands.sort((a, b) => comps.indexOf(b) - comps.indexOf(a));
        }

        // 1. Magnetic snap to nearest open compatible pin within pinRadius
        let bestPin = null;
        let bestScore = Infinity;
        for (let i = 0; i < cands.length; i++) {
          const comp = cands[i];
          if (forbidSameComp && comp.id === originCompId) continue;
          if (wantOutput) {
            for (let p = 0; p < comp.outputs.length; p++) {
              if (comp.id === originCompId && originIsOutput === true && p === originPinIndex) continue;
              const pin = comp.outputs[p];
              const px = comp.x + pin.relX;
              const py = comp.y + pin.relY;
              const d = Math.hypot(worldX - px, worldY - py);
              if (d <= pinRadius) {
                const score = d + Math.abs(worldY - py) * 0.35;
                if (score < bestScore) {
                  bestScore = score;
                  bestPin = { compId: comp.id, isOutput: true, pinIndex: p, x: px, y: py };
                }
              }
            }
          }
          if (wantInput) {
            for (let p = 0; p < comp.inputs.length; p++) {
              if (comp.id === originCompId && originIsOutput === false && p === originPinIndex) continue;
              const existing = this.circuit.getWireToInput(comp.id, p);
              if (existing && existing.id !== ignoreWireId) continue;
              const pin = comp.inputs[p];
              const px = comp.x + pin.relX;
              const py = comp.y + pin.relY;
              const d = Math.hypot(worldX - px, worldY - py);
              if (d <= pinRadius) {
                const score = d + Math.abs(worldY - py) * 0.35;
                if (score < bestScore) {
                  bestScore = score;
                  bestPin = { compId: comp.id, isOutput: false, pinIndex: p, x: px, y: py };
                }
              }
            }
          }
        }
        if (bestPin) return bestPin;

        // 2. Open-module body & lead-in capture: dropping/hovering on an open module enters its nearest free pin
        if (allowBodySnap) {
          for (let i = 0; i < cands.length; i++) {
            const comp = cands[i];
            if (comp.id === originCompId) continue;
            const stubPad = ONLY_GATE_TYPES[comp.type] ? GATE_PIN_STUB : 0;
            const leftPad = wantInput ? (stubPad + 20) : 6;
            const rightPad = wantOutput ? (stubPad + 20) : 6;
            const yPad = 8;
            if (
              worldX < comp.x - leftPad || worldX > comp.x + comp.width + rightPad ||
              worldY < comp.y - yPad || worldY > comp.y + comp.height + yPad
            ) {
              continue;
            }
            let modPin = null;
            let modScore = Infinity;
            if (wantInput) {
              for (let p = 0; p < comp.inputs.length; p++) {
                const existing = this.circuit.getWireToInput(comp.id, p);
                if (existing && existing.id !== ignoreWireId) continue;
                const pin = comp.inputs[p];
                const px = comp.x + pin.relX;
                const py = comp.y + pin.relY;
                const score = Math.abs(worldY - py) * 3 + Math.hypot(worldX - px, worldY - py);
                if (score < modScore) {
                  modScore = score;
                  modPin = { compId: comp.id, isOutput: false, pinIndex: p, x: px, y: py };
                }
              }
            }
            if (wantOutput) {
              for (let p = 0; p < comp.outputs.length; p++) {
                const pin = comp.outputs[p];
                const px = comp.x + pin.relX;
                const py = comp.y + pin.relY;
                const hasOut = this.circuit.wires.some(ow => ow.id !== ignoreWireId && ow.fromCompId === comp.id && ow.fromPin === p);
                const score = Math.abs(worldY - py) * 3 + Math.hypot(worldX - px, worldY - py) + (hasOut ? 6 : 0);
                if (score < modScore) {
                  modScore = score;
                  modPin = { compId: comp.id, isOutput: true, pinIndex: p, x: px, y: py };
                }
              }
            }
            if (modPin) return modPin;
          }
        }
        return null;
      }

      wireHasConnectorOrSegmentInModule(wire, pts, comp) {
        if (!wire || !pts || pts.length < 2 || !comp) return false;
        const x1 = comp.x;
        const y1 = comp.y;
        const x2 = comp.x + comp.width;
        const y2 = comp.y + comp.height;
        const cache = wire._polyCache;
        if (cache && cache.pts === pts) {
          if (cache.maxX < x1 || cache.minX > x2 || cache.maxY < y1 || cache.minY > y2) return false;
        }

        const root = this.circuit && this.circuit.resolveWireRoot
          ? this.circuit.resolveWireRoot(wire)
          : { compId: wire.fromCompId, pin: wire.fromPin };
        let ownStartOnComp = wire.fromCompId === comp.id;
        if (!ownStartOnComp && !wire.fromCompId && root.compId === comp.id) {
          const rp = comp.getPinWorldPos(true, root.pin);
          if (Math.abs(pts[0].x - rp.x) < 1 && Math.abs(pts[0].y - rp.y) < 1) ownStartOnComp = true;
        }
        const ownEndOnComp = wire.toCompId === comp.id;

        const pStart = pts[0];
        if (!ownStartOnComp && pStart.x >= x1 && pStart.x <= x2 && pStart.y >= y1 && pStart.y <= y2) {
          return true;
        }
        const pEnd = pts[pts.length - 1];
        if (!ownEndOnComp && pEnd.x >= x1 && pEnd.x <= x2 && pEnd.y >= y1 && pEnd.y <= y2) {
          return true;
        }
        for (let i = 1; i < pts.length - 1; i++) {
          const p = pts[i];
          if (p.x >= x1 && p.x <= x2 && p.y >= y1 && p.y <= y2) return true;
        }
        if (Array.isArray(wire.waypoints)) {
          for (let i = 0; i < wire.waypoints.length; i++) {
            const wp = wire.waypoints[i];
            if (pts.length === 2 && ownEndOnComp && Math.abs(wp.x - pEnd.x) < 1 && Math.abs(wp.y - pEnd.y) < 1) continue;
            if (wp.x >= x1 && wp.x <= x2 && wp.y >= y1 && wp.y <= y2) return true;
          }
        }

        if (x2 - x1 > 2 && y2 - y1 > 2 && this.isWireIntersectingBox(pts, x1 + 1, y1 + 1, x2 - 1, y2 - 1)) {
          return true;
        }
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1];
          if (Math.abs(a.y - b.y) < 0.5) {
            if (a.y >= y1 && a.y <= y2) {
              const ov = Math.min(Math.max(a.x, b.x), x2) - Math.max(Math.min(a.x, b.x), x1);
              if (ov > 1) return true;
            }
          } else if (Math.abs(a.x - b.x) < 0.5) {
            if (a.x >= x1 && a.x <= x2) {
              const ov = Math.min(Math.max(a.y, b.y), y2) - Math.max(Math.min(a.y, b.y), y1);
              if (ov > 1) return true;
            }
          }
        }
        return false;
      }


      findComponentAt(worldX, worldY) {
        if (!this.circuit || !this.circuit.components || this.circuit.components.length === 0) return null;
        const sc = this._ensureSpatialScene(false, false);
        const CELL = 160, OFFSET = 5120;
        const gx = Math.max(0, Math.min(63, ((worldX + OFFSET) / CELL) | 0));
        const gy = Math.max(0, Math.min(63, ((worldY + OFFSET) / CELL) | 0));
        const bucket = sc.compGrid.get((gy << 6) | gx);
        if (!bucket) return null;
        for (let i = 0; i < bucket.length; i++) {
          const c = bucket[i];
          if (worldX >= c.x && worldX <= c.x + c.width && worldY >= c.y && worldY <= c.y + c.height) {
            return c;
          }
        }
        return null;
      }


      findWireAt(worldX, worldY, tolerance = 7) {
        if (!this.circuit || !this.circuit.wires || this.circuit.wires.length === 0) return null;
        const tolSq = tolerance * tolerance;
        const sc = this._ensureSpatialScene(false, false);
        const CELL = 160, OFFSET = 5120;
        const clampC = (v) => v < 0 ? 0 : (v >= 64 ? 63 : v);
        const gx0 = clampC(((worldX - tolerance + OFFSET) / CELL) | 0);
        const gx1 = clampC(((worldX + tolerance + OFFSET) / CELL) | 0);
        const gy0 = clampC(((worldY - tolerance + OFFSET) / CELL) | 0);
        const gy1 = clampC(((worldY + tolerance + OFFSET) / CELL) | 0);

        let bestWire = null;
        let bestDistSq = tolSq;
        let bestIdx = -1;

        for (let gy = gy0; gy <= gy1; gy++) {
          const row = gy << 6;
          for (let gx = gx0; gx <= gx1; gx++) {
            const bucket = sc.wireGrid.get(row | gx);
            if (!bucket) continue;
            for (let b = 0; b < bucket.length; b++) {
              const entry = bucket[b];
              if (worldX < entry.minX - tolerance || worldX > entry.maxX + tolerance ||
                  worldY < entry.minY - tolerance || worldY > entry.maxY + tolerance) {
                continue;
              }
              const pts = entry.pts;
              for (let j = 0; j < pts.length - 1; j++) {
                const pA = pts[j];
                const pB = pts[j + 1];
                const dSq = this.distToSegmentSq(worldX, worldY, pA.x, pA.y, pB.x, pB.y);
                if (dSq < bestDistSq || (dSq <= bestDistSq && (!bestWire || entry.idx > bestIdx))) {
                  bestDistSq = dSq;
                  bestWire = entry.wire;
                  bestIdx = entry.idx;
                }
              }
            }
          }
        }
        return bestWire;
      }

      isWireIntersectingBox(pts, minX, minY, maxX, maxY) {
        if (!pts || pts.length < 2) return false;

        for (const p of pts) {
          if (p.x >= minX && p.x <= maxX && p.y >= minY && p.y <= maxY) {
            return true;
          }
        }

        for (let i = 0; i < pts.length - 1; i++) {
          const p1 = pts[i];
          const p2 = pts[i + 1];

          if (p1.y === p2.y) {
            const segMinX = Math.min(p1.x, p2.x);
            const segMaxX = Math.max(p1.x, p2.x);
            if (p1.y >= minY && p1.y <= maxY && segMaxX >= minX && segMinX <= maxX) {
              return true;
            }
          } else if (p1.x === p2.x) {
            const segMinY = Math.min(p1.y, p2.y);
            const segMaxY = Math.max(p1.y, p2.y);
            if (p1.x >= minX && p1.x <= maxX && segMaxY >= minY && segMinY <= maxY) {
              return true;
            }
          } else {
            let t0 = 0, t1 = 1;
            const dx = p2.x - p1.x, dy = p2.y - p1.y;
            const checks = [[-dx, p1.x - minX], [dx, maxX - p1.x], [-dy, p1.y - minY], [dy, maxY - p1.y]];
            let hit = true;
            for (let k = 0; k < 4; k++) {
              const p = checks[k][0], q = checks[k][1];
              if (Math.abs(p) < 1e-9) {
                if (q < 0) { hit = false; break; }
              } else {
                const r = q / p;
                if (p < 0) { if (r > t1) { hit = false; break; } if (r > t0) t0 = r; }
                else { if (r < t0) { hit = false; break; } if (r < t1) t1 = r; }
              }
            }
            if (hit && t0 <= t1) return true;
          }
        }
        return false;
      }

      distToWireSq(px, py, pts) {
        if (!pts || pts.length < 2) return Infinity;
        let minD = Infinity;
        for (let i = 0; i < pts.length - 1; i++) {
          const d = this.distToSegmentSq(px, py, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y);
          if (d < minD) minD = d;
        }
        return minD;
      }

      findWireJunctions(wireEntries) {
        if (!wireEntries || wireEntries.length === 0) return [];
        const templates = this._computeJunctionTemplates(wireEntries);
        return this._materializeJunctions(templates);
      }

      findJunctionAt(worldX, worldY, radius = 10) {
        if (!this.circuit || !Array.isArray(this.circuit.wires) || this.circuit.wires.length === 0) return null;
        const sc = this._ensureSpatialScene(false, true);
        const wireEntries = sc.wireEntries;
        const templates = sc.junctionTemplates;
        if (!templates || templates.length === 0) return null;

        const rSq = radius * radius;
        let best = null;
        let bestDistSq = rSq;
        for (let i = 0; i < templates.length; i++) {
          const j = templates[i];
          const dx = worldX - j.x;
          const dy = worldY - j.y;
          const dSq = dx * dx + dy * dy;
          if (dSq <= bestDistSq) {
            bestDistSq = dSq;
            best = j;
          }
        }
        if (!best) return null;

        const jx = best.x;
        const jy = best.y;
        const endWires = [];
        const startWires = [];
        const passWires = [];

        const CELL = 160, OFFSET = 5120;
        const clampC = (v) => v < 0 ? 0 : (v >= 64 ? 63 : v);
        const gx0 = clampC(((jx - 8 + OFFSET) / CELL) | 0);
        const gx1 = clampC(((jx + 8 + OFFSET) / CELL) | 0);
        const gy0 = clampC(((jy - 8 + OFFSET) / CELL) | 0);
        const gy1 = clampC(((jy + 8 + OFFSET) / CELL) | 0);
        const nearEntries = [];
        const seen = new Set();
        for (let gy = gy0; gy <= gy1; gy++) {
          const row = gy << 6;
          for (let gx = gx0; gx <= gx1; gx++) {
            const b = sc.wireGrid.get(row | gx);
            if (!b) continue;
            for (let k = 0; k < b.length; k++) {
              if (!seen.has(b[k])) { seen.add(b[k]); nearEntries.push(b[k]); }
            }
          }
        }

        for (let idx = 0; idx < nearEntries.length; idx++) {
          const { wire: w, pts } = nearEntries[idx];
          const first = pts[0];
          const last = pts[pts.length - 1];
          const atStart = (!w.fromCompId && (w.fromPoint || w.fromWireId)) && Math.hypot(first.x - jx, first.y - jy) <= 4;
          const atEnd = (!w.toCompId && (w.toPoint || w.toWireId)) && Math.hypot(last.x - jx, last.y - jy) <= 4;
          if (atEnd) endWires.push(w);
          if (atStart) startWires.push(w);
          if (!atStart && !atEnd) {
            for (let k = 1; k < pts.length - 1; k++) {
              if (Math.hypot(pts[k].x - jx, pts[k].y - jy) <= 4) {
                passWires.push({ wire: w, waypointIndex: k - 1 });
                break;
              }
            }
          }
        }
        return { x: jx, y: jy, endWires, startWires, passWires };
      }


      findOpenTerminusAt(worldX, worldY, radius = 12) {
        if (!this.circuit || !this.circuit.wires) return null;
        const rSq = radius * radius;
        const wires = this.selectedWireId
          ? [this.circuit.wires.find(w => w.id === this.selectedWireId), ...this.circuit.wires.filter(w => w.id !== this.selectedWireId)].filter(Boolean)
          : this.circuit.wires;

        for (const wire of wires) {
          if (!wire.toCompId && !wire.toWireId && wire.toPoint && !(this.circuit.isForkTrunkWire && this.circuit.isForkTrunkWire(wire))) {
            const dx = worldX - wire.toPoint.x;
            const dy = worldY - wire.toPoint.y;
            if (dx * dx + dy * dy <= rSq) {
              return { wire, isEnd: true, isStart: false, point: wire.toPoint, x: wire.toPoint.x, y: wire.toPoint.y };
            }
          }
          if (!wire.fromCompId && !wire.fromWireId && wire.fromPoint) {
            const dx = worldX - wire.fromPoint.x;
            const dy = worldY - wire.fromPoint.y;
            if (dx * dx + dy * dy <= rSq) {
              return { wire, isEnd: false, isStart: true, point: wire.fromPoint, x: wire.fromPoint.x, y: wire.fromPoint.y };
            }
          }
        }
        return null;
      }

      findWaypointAt(worldX, worldY, radius = 9) {
        const rSq = radius * radius;
        const targetWires = (this.selectedWireIds && this.selectedWireIds.size > 0)
          ? this.circuit.wires.filter(w => this.selectedWireIds.has(w.id))
          : (this.selectedWireId
              ? [this.circuit.wires.find(w => w.id === this.selectedWireId)].filter(Boolean)
              : this.circuit.wires);

        for (const wire of targetWires) {
          const pts = this.getWirePolyline(wire);
          if (pts.length <= 2) continue;
          for (let i = 1; i < pts.length - 1; i++) {
            const p = pts[i];
            const dx = worldX - p.x;
            const dy = worldY - p.y;
            if (dx * dx + dy * dy <= rSq) {
              return { wire, waypointIndex: i - 1, x: p.x, y: p.y, totalCorners: pts.length - 2 };
            }
          }
        }
        return null;
      }


      findMidpointHandleAt(worldX, worldY, radius = 8) {
        const targetWires = (this.selectedWireIds && this.selectedWireIds.size > 0)
          ? this.circuit.wires.filter(w => this.selectedWireIds.has(w.id))
          : (this.selectedWireId
              ? [this.circuit.wires.find(w => w.id === this.selectedWireId)].filter(Boolean)
              : []);
        if (targetWires.length === 0) return null;

        const rSq = radius * radius;
        for (const wire of targetWires) {
          const pts = this.getWirePolyline(wire);
          if (pts.length < 2) continue;

          for (let i = 0; i < pts.length - 1; i++) {
            const pA = pts[i];
            const pB = pts[i + 1];
            const len = Math.hypot(pB.x - pA.x, pB.y - pA.y);
            if (len < 22) continue;
            const mx = (pA.x + pB.x) / 2;
            const my = (pA.y + pB.y) / 2;
            const dx = worldX - mx;
            const dy = worldY - my;
            if (dx * dx + dy * dy <= rSq) {
              return { wire, segmentIndex: i, x: mx, y: my };
            }
          }
        }
        return null;
      }


      findWireSegmentAt(worldX, worldY, tolerance = 6) {
        const targetWires = (this.selectedWireIds && this.selectedWireIds.size > 0)
          ? this.circuit.wires.filter(w => this.selectedWireIds.has(w.id))
          : (this.selectedWireId
              ? [this.circuit.wires.find(w => w.id === this.selectedWireId)].filter(Boolean)
              : []);
        if (targetWires.length === 0) return null;

        const tolSq = tolerance * tolerance;
        let best = null;
        let bestDistSq = tolSq;
        for (const wire of targetWires) {
          const pts = this.getWirePolyline(wire);
          if (pts.length < 2) continue;

          for (let i = 0; i < pts.length - 1; i++) {
            const pA = pts[i];
            const pB = pts[i + 1];
            const dSq = this.distToSegmentSq(worldX, worldY, pA.x, pA.y, pB.x, pB.y);
            if (dSq <= bestDistSq) {
              bestDistSq = dSq;
              const isHorizontal = pA.y === pB.y;
              const isVertical = pA.x === pB.x;
              best = { wire, segmentIndex: i, isHorizontal, isVertical, pA, pB };
            }
          }
        }
        return best;
      }


      distToSegmentSq(px, py, x1, y1, x2, y2) {
        const l2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
        if (l2 === 0) return (px - x1) * (px - x1) + (py - y1) * (py - y1);
        let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
        t = Math.max(0, Math.min(1, t));
        const projX = x1 + t * (x2 - x1);
        const projY = y1 + t * (y2 - y1);
        return (px - projX) * (px - projX) + (py - projY) * (py - projY);
      }

      getPointAlongPolyline(pts, ratio = 0.5) {
        if (!pts || pts.length === 0) return null;
        if (pts.length === 1) return { x: pts[0].x, y: pts[0].y };

        let totalLen = 0;
        const segLens = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const dx = pts[i + 1].x - pts[i].x;
          const dy = pts[i + 1].y - pts[i].y;
          const len = Math.hypot(dx, dy);
          segLens.push(len);
          totalLen += len;
        }

        if (totalLen === 0) return { x: pts[0].x, y: pts[0].y };

        const targetDist = Math.max(0.02, Math.min(0.98, ratio)) * totalLen;
        let accum = 0;
        for (let i = 0; i < segLens.length; i++) {
          const len = segLens[i];
          if (accum + len >= targetDist || i === segLens.length - 1) {
            const segRatio = len > 0 ? (targetDist - accum) / len : 0;
            return {
              x: pts[i].x + (pts[i + 1].x - pts[i].x) * segRatio,
              y: pts[i].y + (pts[i + 1].y - pts[i].y) * segRatio
            };
          }
          accum += len;
        }
        return { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y };
      }

      projectPointOnPolyline(pts, worldPos) {
        if (!pts || pts.length < 2 || !worldPos) {
          return { ratio: 0.5, distAlong: 0, totalLen: 0, distSq: Infinity };
        }
        let totalLen = 0;
        const segLens = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
          segLens.push(len);
          totalLen += len;
        }
        if (totalLen === 0) {
          const dx = worldPos.x - pts[0].x;
          const dy = worldPos.y - pts[0].y;
          return { ratio: 0.5, distAlong: 0, totalLen: 0, distSq: dx * dx + dy * dy };
        }

        let bestDistSq = Infinity;
        let bestDistAlong = 0;
        let accum = 0;

        for (let i = 0; i < pts.length - 1; i++) {
          const A = pts[i];
          const B = pts[i + 1];
          const len = segLens[i];
          if (len === 0) continue;

          const dx = B.x - A.x;
          const dy = B.y - A.y;
          const t = Math.max(0, Math.min(1, ((worldPos.x - A.x) * dx + (worldPos.y - A.y) * dy) / (len * len)));
          const projX = A.x + t * dx;
          const projY = A.y + t * dy;
          const dSq = (worldPos.x - projX) ** 2 + (worldPos.y - projY) ** 2;

          if (dSq < bestDistSq) {
            bestDistSq = dSq;
            bestDistAlong = accum + t * len;
          }
          accum += len;
        }

        return {
          ratio: Math.max(0.05, Math.min(0.95, bestDistAlong / totalLen)),
          distAlong: bestDistAlong,
          totalLen,
          distSq: bestDistSq
        };
      }

      getProjectedRatioOnPolyline(pts, worldPos) {
        return this.projectPointOnPolyline(pts, worldPos).ratio;
      }

      getWireRootKey(wire) {
        if (!wire || !this.circuit) return '';
        let curr = wire;
        const seen = new Set([curr.id]);
        while (curr.fromWireId && !curr.fromCompId) {
          const parent = this.circuit.getWire
            ? this.circuit.getWire(curr.fromWireId)
            : this.circuit.wires.find(w => w.id === curr.fromWireId);
          if (!parent || seen.has(parent.id)) break;
          seen.add(parent.id);
          curr = parent;
        }
        return curr.fromCompId ? `comp:${curr.fromCompId}:${curr.fromPin}` : `wire:${curr.id}`;
      }

      /**
       * Returns all wire IDs belonging to a fork when clicking upstream of (or at) a junction.
       * Clicking downstream of a fork selects only the clicked branch (unless it forks further down).
       */
      getForkWireIdsAt(worldX, worldY, hitWire, tolerance = 7) {
        if (!hitWire || !this.circuit || !Array.isArray(this.circuit.wires)) return [];
        const wires = this.circuit.wires;
        const tolSq = tolerance * tolerance;
        const clickPt = { x: worldX, y: worldY };
        const polyMap = new Map();
        const wireById = new Map();
        for (const w of wires) {
          wireById.set(w.id, w);
          const pts = this.getWirePolyline(w);
          if (pts && pts.length >= 2) polyMap.set(w.id, pts);
        }

        const rootKey = this.getWireRootKey(hitWire);
        const selected = new Set();
        const queue = [];

        const enqueue = (w, minDistAlong) => {
          if (!w || selected.has(w.id)) return;
          selected.add(w.id);
          queue.push({ wire: w, minDistAlong });
        };

        const hitPts = polyMap.get(hitWire.id);
        const hitProj = hitPts ? this.projectPointOnPolyline(hitPts, clickPt) : { distAlong: 0 };
        enqueue(hitWire, hitProj.distAlong);

        // Overlapping same-source trunk wires that pass through the exact clicked point (not perpendicular branches)
        const overlapDistLimit = Math.max(4, (hitProj.distSq || 0) + 2);
        for (const w of wires) {
          if (w.id === hitWire.id) continue;
          if (this.getWireRootKey(w) !== rootKey) continue;
          const pts = polyMap.get(w.id);
          if (!pts) continue;
          const proj = this.projectPointOnPolyline(pts, clickPt);
          if (hitWire.fromWireId === w.id && hitProj.distAlong > 0.5) continue;
          if (w.fromWireId && w.fromWireId === hitWire.fromWireId && hitProj.distAlong > 0.5 && proj.distAlong <= 0.5) continue;
          if (proj.distSq <= overlapDistLimit) {
            enqueue(w, proj.distAlong);
          }
        }

        while (queue.length > 0) {
          const { wire: cur, minDistAlong } = queue.shift();
          const curPts = polyMap.get(cur.id);
          if (!curPts) continue;

          // Explicit wire-to-wire child branches splitting at or downstream of minDistAlong
          for (const child of wires) {
            if (selected.has(child.id) || child.fromWireId !== cur.id) continue;
            const childPts = polyMap.get(child.id);
            if (!childPts) continue;
            const bProj = this.projectPointOnPolyline(curPts, childPts[0]);
            if (bProj.distAlong >= minDistAlong - 1) {
              enqueue(child, 0);
            }
          }

          // Stem wire terminating into a target wire at a junction
          if (cur.toWireId && !selected.has(cur.toWireId)) {
            const target = wireById.get(cur.toWireId);
            const targetPts = target ? polyMap.get(target.id) : null;
            if (target && targetPts) {
              const tProj = this.projectPointOnPolyline(targetPts, curPts[curPts.length - 1]);
              enqueue(target, tProj.distAlong);
            }
          }

          // Shared-output-pin sibling wires that fork off a downstream junction on cur
          if (cur.fromCompId) {
            const p0 = curPts[0];
            for (const sib of wires) {
              if (selected.has(sib.id)) continue;
              if (sib.fromCompId !== cur.fromCompId || sib.fromPin !== cur.fromPin) continue;
              const sibPts = polyMap.get(sib.id);
              if (!sibPts) continue;
              for (let k = 1; k < curPts.length - 1; k++) {
                const jp = curPts[k];
                if (Math.hypot(jp.x - p0.x, jp.y - p0.y) < 4) continue;
                const jProj = this.projectPointOnPolyline(curPts, jp);
                if (jProj.distAlong >= minDistAlong - 1 && this.distToWireSq(jp.x, jp.y, sibPts) <= 16) {
                  const sibClickProj = this.projectPointOnPolyline(sibPts, clickPt);
                  if (sibClickProj.distSq <= 25 || this.distToWireSq(curPts[1].x, curPts[1].y, sibPts) <= 16) {
                    enqueue(sib, this.projectPointOnPolyline(sibPts, jp).distAlong);
                    break;
                  }
                }
              }
            }
          }
        }

        return Array.from(selected);
      }

      getClosestPointOnPolyline(pts, worldPos) {
        if (!pts || pts.length === 0) return { x: worldPos.x, y: worldPos.y };
        if (pts.length === 1) return { x: pts[0].x, y: pts[0].y };
        const ratio = this.getProjectedRatioOnPolyline(pts, worldPos);
        return this.getPointAlongPolyline(pts, ratio) || { x: worldPos.x, y: worldPos.y };
      }

      getProbeBadgeRect(probe) {
        if (!probe) return null;
        const nameStr = (probe.name || 'PRB').slice(0, 5);
        const badgeW = Math.max(34, Math.min(48, 18 + nameStr.length * 5.2));
        const badgeH = 14;
        const makeRect = (pos, level, wire = null, comp = null) => ({
          x: Math.round(pos.x - badgeW / 2),
          y: Math.round(pos.y - 17),
          w: badgeW,
          h: badgeH,
          pos,
          hitPos: wire ? pos : { x: pos.x, y: pos.y - 10 },
          nameStr,
          wire: wire || { level },
          comp
        });
        if (probe.compId) {
          const comp = this.circuit.getComponent ? this.circuit.getComponent(probe.compId) : null;
          if (!comp) return null;
          const isOutput = comp.type === 'INPUT_PIN';
          const pos = comp.getPinWorldPos(isOutput, 0);
          const level = comp.type === 'INPUT_PIN'
            ? (comp.outputs[0]?.value || 0)
            : (comp.getEffectiveInputValue ? comp.getEffectiveInputValue(0) : (comp.inputs[0]?.value || 0));
          return makeRect(pos, level ? 1 : 0, null, comp);
        }
        const wire = this.circuit.getWire ? this.circuit.getWire(probe.wireId) : this.circuit.wires.find(w => w.id === probe.wireId);
        if (!wire) return null;
        const pts = this.getWirePolyline(wire);
        const pos = this.getPointAlongPolyline(pts, probe.offsetRatio ?? 0.5);
        if (!pos) return null;
        return makeRect(pos, wire.level || 0, wire);
      }

      findProbeBadgeAt(worldX, worldY) {
        const probes = this.circuit.getProbes();
        for (let i = probes.length - 1; i >= 0; i--) {
          const probe = probes[i];
          const rect = this.getProbeBadgeRect(probe);
          if (!rect) continue;
          if (worldX >= rect.x && worldX <= rect.x + rect.w && worldY >= rect.y && worldY <= rect.y + rect.h) {
            return { probe, rect };
          }
        }
        return null;
      }

      findProbeAt(worldX, worldY) {
        const probes = this.circuit.getProbes();

        for (let i = probes.length - 1; i >= 0; i--) {
          const probe = probes[i];
          const rect = this.getProbeBadgeRect(probe);
          if (!rect) continue;
          const hitPos = rect.hitPos || rect.pos;
          const dx = worldX - hitPos.x;
          const dy = worldY - hitPos.y;
          if (dx * dx + dy * dy <= 60) {
            return probe;
          }
          if (worldX >= rect.x && worldX <= rect.x + rect.w && worldY >= rect.y && worldY <= rect.y + rect.h) {
            return probe;
          }
        }
        return null;
      }


      drawProbes(ctx) {
        const probes = this.circuit.getProbes();
        if (!probes || probes.length === 0) return;
        const pal = this.getThemePalette();

        for (const probe of probes) {
          const rect = this.getProbeBadgeRect(probe);
          if (!rect) continue;
          const { x: bx, y: by, w: badgeW, h: badgeH, pos, nameStr, wire } = rect;

          const isSelected = this.selectedProbeId === probe.id;
          const isHovered = this.hoveredProbeId === probe.id;
          const isHigh = wire.level === 1;
          const probeColor = probe.color || '#00e676';

          ctx.save();

          ctx.beginPath();
          ctx.moveTo(pos.x, pos.y);
          ctx.lineTo(pos.x, by + badgeH);
          ctx.strokeStyle = isSelected ? '#00b0ff' : (isHovered ? probeColor : pal.leadLine);
          ctx.lineWidth = isSelected ? 1.5 : 1.0;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = probeColor;
          if (isSelected) {
            ctx.shadowColor = '#00b0ff';
            ctx.shadowBlur = 8;
          } else if (isHigh) {
            ctx.shadowColor = probeColor;
            ctx.shadowBlur = 5;
          }
          ctx.fill();
          ctx.shadowBlur = 0;

          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();

          ctx.fillStyle = pal.moduleFill;
          ctx.strokeStyle = isSelected ? '#00b0ff' : (isHovered ? pal.gateStroke : pal.moduleStroke);
          ctx.lineWidth = isSelected ? 1.6 : 1.0;
          if (isSelected) {
            ctx.shadowColor = 'rgba(0, 176, 255, 0.4)';
            ctx.shadowBlur = 6;
          }
          this.roundRect(ctx, bx, by, badgeW, badgeH, 3);
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.fillStyle = probeColor;
          this.roundRect(ctx, bx + 2.5, by + 2.5, 2.5, badgeH - 5, 1);
          ctx.fill();

          ctx.fillStyle = pal.textLabel;
          ctx.font = '600 8.5px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(nameStr, bx + 7.5, by + 10);

          ctx.fillStyle = isHigh ? (this.highSignalColor || '#00ff66') : (pal.textMuted || '#8294ad');
          ctx.font = '700 9px monospace';
          ctx.textAlign = 'right';
          ctx.fillText(isHigh ? '1' : '0', bx + badgeW - 4.5, by + 10.5);

          ctx.restore();
        }
      }

      render() {
        const ctx = this.ctx;
        const dpr = window.devicePixelRatio || 1;
        const width = this.canvas.width / dpr;
        const height = this.canvas.height / dpr;

        ctx.save();
        ctx.scale(dpr, dpr);

        const pal = this.getThemePalette();
        ctx.fillStyle = pal.bg;
        ctx.fillRect(0, 0, width, height);

        if (!this.circuit) {
          ctx.restore();
          return;
        }

        ctx.save();
        ctx.translate(this.panX, this.panY);
        ctx.scale(this.zoom, this.zoom);

        this.drawDotGrid(ctx, width, height);
        this.drawWires(ctx);
        this.drawActiveWireDrag(ctx);
        this.drawComponents(ctx, width, height);
        this.drawProbes(ctx);
        this.drawSelectionBox(ctx);
        this.drawPaletteDragGhost(ctx);
        this.drawPlacementPreview(ctx);

        ctx.restore();
        ctx.restore();
      }

      drawPlacementPreview(ctx) {
        const app = this.app || (typeof window !== 'undefined' ? (window.logicSimApp || window.app) : null);
        if (!app || !app.pendingPlacement || !app.placementHover) return;
        // If the drag-ghost is already active, it has already been drawn above.
        if (this.paletteDragGhost) return;
        const ph = app.placementHover;
        const x = Number(ph.x);
        const y = Number(ph.y);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return;
        const type = app.pendingPlacement.type;
        const actualType = (type === 'NEGATOR') ? 'NOT' : type;
        let w = 80, h = 40;
        if (actualType && !String(actualType).startsWith('MODULE:')) {
          try {
            const comp = new Component('__placement_preview__', actualType, x, y, (typeof app.getDefaultParamsForNewComponent === 'function') ? app.getDefaultParamsForNewComponent(actualType) : {});
            w = comp.width || w;
            h = comp.height || h;
          } catch (_) {}
        } else if (String(actualType).startsWith('MODULE:')) {
          try {
            const mod = (typeof app.findCustomModule === 'function') ? app.findCustomModule(actualType.slice(7)) : null;
            if (mod && mod.kind === 'ic') { w = 120; h = 80; }
          } catch (_) {}
        }
        ctx.save();
        ctx.globalAlpha = 0.45;
        ctx.strokeStyle = '#00b0ff';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(x, y, w, h);
        ctx.setLineDash([]);
        ctx.restore();
      }

      drawSelectionBox(ctx) {
        if (!this.selectionBox) return;
        const { startX, startY, currX, currY } = this.selectionBox;
        const x = Math.min(startX, currX);
        const y = Math.min(startY, currY);
        const w = Math.abs(currX - startX);
        const h = Math.abs(currY - startY);

        ctx.save();
        ctx.fillStyle = 'rgba(0, 176, 255, 0.14)';
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#00b0ff';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(x, y, w, h);
        ctx.restore();
      }

      drawPaletteDragGhost(ctx) {
        const ghost = this.paletteDragGhost;
        if (!ghost) return;
        ctx.save();
        ctx.globalAlpha = 0.72;
        if (ghost.comp) {
          this.drawSingleComponent(ctx, ghost.comp);
        } else if (Array.isArray(ghost.comps)) {
          if (Array.isArray(ghost.links)) {
            const pal = this.getThemePalette();
            ctx.save();
            ctx.strokeStyle = pal.wireLow || '#64748b';
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            for (const link of ghost.links) {
              ctx.beginPath();
              ctx.moveTo(link.p1.x, link.p1.y);
              if (Array.isArray(link.wp)) {
                for (const pt of link.wp) ctx.lineTo(pt.x, pt.y);
              }
              ctx.lineTo(link.p2.x, link.p2.y);
              ctx.stroke();
            }
            ctx.restore();
          }
          for (const c of ghost.comps) {
            this.drawSingleComponent(ctx, c);
          }
        } else if (ghost.type === 'PROBE') {
          ctx.beginPath();
          ctx.arc(ghost.x, ghost.y, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#00b0ff';
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        if (ghost.snapHint) {
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.arc(ghost.snapHint.x, ghost.snapHint.y, 10, 0, Math.PI * 2);
          ctx.strokeStyle = '#00b0ff';
          ctx.lineWidth = 2;
          ctx.setLineDash([3, 3]);
          ctx.stroke();
        }
        ctx.restore();
      }

      drawDotGrid(ctx, screenW, screenH) {
        const step = GRID_SIZE;
        if (step * this.zoom < 6) return;

        const FIELD_MIN = -5000;
        const FIELD_MAX = 5000;
        const topLeft = this.screenToWorld(0, 0);
        const botRight = this.screenToWorld(screenW, screenH);

        const startX = Math.max(FIELD_MIN, Math.floor(topLeft.x / step) * step);
        const endX = Math.min(FIELD_MAX, Math.ceil(botRight.x / step) * step);
        const startY = Math.max(FIELD_MIN, Math.floor(topLeft.y / step) * step);
        const endY = Math.min(FIELD_MAX, Math.ceil(botRight.y / step) * step);

        const pal = this.getThemePalette();
        const dotSize = 1.6 / Math.sqrt(this.zoom);
        const majorStep = step * 5;
        const minorHalf = dotSize * 0.6;
        const minorFull = dotSize * 1.2;
        const majorFull = dotSize * 2;

        // Dots never overlap, so collecting each colour's dots into one path and filling it once
        // yields the same pixels as one fillRect per dot at a fraction of the per-call overhead.
        ctx.fillStyle = pal.gridDot;
        ctx.beginPath();
        for (let x = startX; x <= endX; x += step) {
          const isMajorX = (x % majorStep === 0);
          for (let y = startY; y <= endY; y += step) {
            if (isMajorX && (y % majorStep === 0)) continue;
            ctx.rect(x - minorHalf, y - minorHalf, minorFull, minorFull);
          }
        }
        ctx.fill();

        ctx.fillStyle = pal.gridMajor;
        const majorStartX = Math.ceil(startX / majorStep) * majorStep;
        const majorStartY = Math.ceil(startY / majorStep) * majorStep;
        ctx.beginPath();
        for (let x = majorStartX; x <= endX; x += majorStep) {
          for (let y = majorStartY; y <= endY; y += majorStep) {
            ctx.rect(x - dotSize, y - dotSize, majorFull, majorFull);
          }
        }
        ctx.fill();

        ctx.save();
        ctx.strokeStyle = pal.gridBorder;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(FIELD_MIN, FIELD_MIN, FIELD_MAX - FIELD_MIN, FIELD_MAX - FIELD_MIN);

        // Center crosshair axis lines through origin (0, 0)
        ctx.strokeStyle = pal.gridCrosshair;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(FIELD_MIN, 0); ctx.lineTo(FIELD_MAX, 0);
        ctx.moveTo(0, FIELD_MIN); ctx.lineTo(0, FIELD_MAX);
        ctx.stroke();

        ctx.fillStyle = pal.gridText;
        ctx.font = '10px monospace';
        ctx.fillText('-5000, -5000 px', FIELD_MIN + 8, FIELD_MIN + 16);
        ctx.fillText(I18N.phrase('0, 0 px (Zentrum)'), 8, -6);
        ctx.fillText(I18N.phrase('5000, 5000 px (Feldgrenze)'), FIELD_MAX - 165, FIELD_MAX - 10);
        ctx.restore();
      }

      drawWires(ctx) {
        if (!this.circuit.wires || this.circuit.wires.length === 0) return;

        const showBridges = Boolean(this.showWireBridges);
        const sc = this._ensureSpatialScene(showBridges, true);
        const wireEntries = sc.wireEntries;
        if (wireEntries.length === 0) return;
        const segmentCrossingsMap = showBridges ? sc.crossingsMap : null;

        const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
        const rawW = (ctx && ctx.canvas) ? ctx.canvas.width : (this.canvas ? this.canvas.width : 100000);
        const rawH = (ctx && ctx.canvas) ? ctx.canvas.height : (this.canvas ? this.canvas.height : 100000);
        const canvasW = rawW / dpr;
        const canvasH = rawH / dpr;
        const cullPad = 60;
        const viewLeft = -this.panX / this.zoom - cullPad;
        const viewTop = -this.panY / this.zoom - cullPad;
        const viewRight = (canvasW - this.panX) / this.zoom + cullPad;
        const viewBottom = (canvasH - this.panY) / this.zoom + cullPad;

        const pal = this.getThemePalette();
        const isLightCanvas = this.appTheme === 'java_swing' || this.appTheme === 'light_cad';
        const noGlowTheme = this.appTheme === 'java_swing' || this.appTheme === 'pitch_black';
        const contrastStroke = isLightCanvas ? '#0f172a' : '#ffffff';
        const accentBlue = isLightCanvas ? '#0284c7' : '#00b0ff';

        const normalEntries = [];
        const hoveredEntries = [];
        const selectedEntries = [];
        const isEditMode = Boolean(this.engine && this.engine.mode === 'edit');
        const dragWireId = this.activeWaypointDrag && this.activeWaypointDrag.wire ? this.activeWaypointDrag.wire.id : null;
        for (let eIdx = 0; eIdx < wireEntries.length; eIdx++) {
          const entry = wireEntries[eIdx];
          const w = entry.wire;
          if ((entry.maxX < viewLeft || entry.minX > viewRight ||
               entry.maxY < viewTop || entry.minY > viewBottom) && w.id !== dragWireId) {
            continue;
          }
          const isSelected = this.selectedWireIds.has(w.id) || w.id === this.selectedWireId;
          const isHovered = w.id === this.hoveredWireId;
          if (isSelected) selectedEntries.push(entry);
          else if (isHovered && isEditMode) hoveredEntries.push(entry);
          else normalEntries.push(entry);
        }
        const orderedEntries = [...normalEntries, ...hoveredEntries, ...selectedEntries];

        // Pass 1: Wire strokes (normal -> hovered -> selected so active wires sit cleanly on top)
        for (let eIdx = 0; eIdx < orderedEntries.length; eIdx++) {
          const entry = orderedEntries[eIdx];
          const { wire: w, pts } = entry;
          const isSelected = this.selectedWireIds.has(w.id) || w.id === this.selectedWireId;
          const isHovered = w.id === this.hoveredWireId;
          const isHigh = w.level === 1;

          ctx.save();
          if (isSelected) {
            ctx.strokeStyle = '#ff5252';
            ctx.lineWidth = 4;
            ctx.shadowColor = 'rgba(255, 82, 82, 0.7)';
            ctx.shadowBlur = noGlowTheme ? 0 : 10;
          } else if (isHovered && isEditMode) {
            ctx.strokeStyle = '#00b0ff';
            ctx.lineWidth = 3.5;
          } else if (isHigh) {
            ctx.strokeStyle = this.highSignalColor || '#00ff66';
            ctx.lineWidth = 2.8;
            ctx.shadowColor = this.highSignalGlow || 'rgba(0, 255, 102, 0.7)';
            ctx.shadowBlur = noGlowTheme ? 0 : 8;
          } else {
            ctx.strokeStyle = this.lowSignalColor || pal.wireLow;
            ctx.lineWidth = 2.2;
          }

          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);

          for (let i = 0; i < pts.length - 1; i++) {
            const pA = pts[i];
            const pB = pts[i + 1];

            const crossings = showBridges ? segmentCrossingsMap.get(`${w.id}:${i}`) : null;

            if (crossings && crossings.length > 0) {
              const dx = pB.x - pA.x;
              const dy = pB.y - pA.y;
              const theta = Math.atan2(dy, dx);
              const cosT = Math.cos(theta);
              const sinT = Math.sin(theta);
              const r = 5;

              let lastDist = -Infinity;
              for (const c of crossings) {
                if (c.dist - lastDist < 10) continue;
                lastDist = c.dist;

                const ex = c.x - r * cosT;
                const ey = c.y - r * sinT;
                ctx.lineTo(ex, ey);
                ctx.arc(c.x, c.y, r, theta + Math.PI, theta, false);
              }
              ctx.lineTo(pB.x, pB.y);
            } else {
              ctx.lineTo(pB.x, pB.y);
            }
          }
          ctx.stroke();
          ctx.restore();
        }

        // Pass 2: Open endpoints and junctions
        for (const entry of wireEntries) {
          const { wire: w, pts } = entry;
          if (!pts || pts.length === 0) continue;
          const isHigh = w.level === 1;
          const termColor = isHigh ? (this.highSignalColor || '#00ff66') : (this.lowSignalColor || pal.wireLow);
          const isWireSel = this.selectedWireIds.has(w.id) || this.selectedWireId === w.id;

          const openEndpoints = [];
          if (!w.toCompId && !w.toWireId && w.toPoint && !(this.circuit && this.circuit.isForkTrunkWire && this.circuit.isForkTrunkWire(w))) {
            openEndpoints.push({ pt: pts[pts.length - 1], isEnd: true });
          }
          if (!w.fromCompId && !w.fromWireId && w.fromPoint) {
            openEndpoints.push({ pt: pts[0], isEnd: false });
          }

          for (const ep of openEndpoints) {
            const isHovered = this.hoveredTerminus && this.hoveredTerminus.wire.id === w.id && (ep.isEnd ? this.hoveredTerminus.isEnd : this.hoveredTerminus.isStart);
            const isDragging = this.activeTerminusDrag && this.activeTerminusDrag.wire.id === w.id && (ep.isEnd ? this.activeTerminusDrag.isEnd : this.activeTerminusDrag.isStart);

            ctx.save();
            if (isHovered || isDragging || isWireSel) {
              ctx.beginPath();
              ctx.arc(ep.pt.x, ep.pt.y, isDragging ? 8 : 6.5, 0, Math.PI * 2);
              ctx.strokeStyle = isDragging ? contrastStroke : accentBlue;
              ctx.lineWidth = isDragging ? 2.2 : 1.8;
              if (!noGlowTheme) {
                ctx.shadowColor = isDragging ? (isLightCanvas ? 'rgba(15, 23, 42, 0.35)' : 'rgba(255, 255, 255, 0.8)') : (isLightCanvas ? 'rgba(2, 132, 199, 0.45)' : 'rgba(0, 176, 255, 0.6)');
                ctx.shadowBlur = 8;
              }
              ctx.stroke();
              ctx.shadowBlur = 0;
              ctx.shadowColor = 'transparent';
            }

            ctx.beginPath();
            ctx.arc(ep.pt.x, ep.pt.y, isDragging ? 5.2 : (isHovered ? 4.8 : 4), 0, Math.PI * 2);
            ctx.fillStyle = isDragging ? accentBlue : termColor;
            ctx.fill();
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = isHovered ? contrastStroke : (isLightCanvas ? '#0f172a' : '#080b10');
            ctx.stroke();
            ctx.restore();
          }
        }

        const junctions = this._materializeJunctions(sc.junctionTemplates);
        for (const junc of junctions) {
          if (junc.x < viewLeft || junc.x > viewRight || junc.y < viewTop || junc.y > viewBottom) continue;
          ctx.save();
          const isHigh = junc.level === 1;
          const isSel = junc.isSelected;
          const isJuncHovered = Boolean(this.hoveredJunction && Math.hypot(this.hoveredJunction.x - junc.x, this.hoveredJunction.y - junc.y) <= 4);
          const isJuncDragging = Boolean(this.activeJunctionDrag && Math.hypot(this.activeJunctionDrag.x - junc.x, this.activeJunctionDrag.y - junc.y) <= 4);

          if (isJuncHovered || isJuncDragging) {
            ctx.beginPath();
            ctx.arc(junc.x, junc.y, isJuncDragging ? 9 : 8.5, 0, Math.PI * 2);
            ctx.strokeStyle = isJuncDragging ? contrastStroke : accentBlue;
            ctx.lineWidth = isJuncDragging ? 2.2 : 1.8;
            if (!noGlowTheme) {
              ctx.shadowColor = isJuncDragging
                ? (isLightCanvas ? 'rgba(15, 23, 42, 0.35)' : 'rgba(255, 255, 255, 0.8)')
                : (isLightCanvas ? 'rgba(2, 132, 199, 0.45)' : 'rgba(0, 176, 255, 0.6)');
              ctx.shadowBlur = 8;
            }
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.shadowColor = 'transparent';
          }

          const dotRadius = (isJuncHovered || isJuncDragging) ? 6 : (isSel ? 4.8 : 4.0);
          const juncHighColor = this.highSignalColor || '#00ff66';
          const juncLowColor = this.lowSignalColor || pal.wireLow;
          const fillColor = (isJuncHovered || isJuncDragging) ? '#00e676' : (isSel ? accentBlue : (isHigh ? juncHighColor : juncLowColor));

          if (!noGlowTheme && (isHigh || isSel || isJuncHovered || isJuncDragging)) {
            ctx.shadowColor = (isJuncHovered || isJuncDragging)
              ? 'rgba(0, 230, 118, 0.7)'
              : (isSel ? 'rgba(0, 176, 255, 0.6)' : (this.highSignalGlow || 'rgba(0, 255, 102, 0.6)'));
            ctx.shadowBlur = 6;
          }

          ctx.beginPath();
          ctx.arc(junc.x, junc.y, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = fillColor;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.shadowColor = 'transparent';

          ctx.lineWidth = 1.4;
          ctx.strokeStyle = isJuncDragging ? contrastStroke : (isLightCanvas ? '#0f172a' : '#080b10');
          ctx.stroke();
          ctx.restore();
        }

        // Pass 3: Selected-wire edit overlays (drawn last with shadow reset)
        if (isEditMode && selectedEntries.length > 0) {
          for (const entry of selectedEntries) {
            const { wire: w, pts } = entry;
            ctx.save();
            ctx.shadowBlur = 0;
            ctx.shadowColor = 'transparent';
            ctx.setLineDash([]);

            const isDraggingThisWp = Boolean(this.activeWaypointDrag && this.activeWaypointDrag.wire.id === w.id);
            const dragWp = (isDraggingThisWp && w.waypoints) ? w.waypoints[this.activeWaypointDrag.index] : null;

            // 3a. Active waypoint drag crosshair behind handles
            if (dragWp) {
              ctx.save();
              ctx.shadowBlur = 0;
              ctx.shadowColor = 'transparent';
              ctx.setLineDash([3, 3]);
              ctx.strokeStyle = isLightCanvas ? 'rgba(4, 120, 87, 0.55)' : 'rgba(0, 230, 118, 0.6)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(dragWp.x - 30, dragWp.y); ctx.lineTo(dragWp.x + 30, dragWp.y);
              ctx.moveTo(dragWp.x, dragWp.y - 30); ctx.lineTo(dragWp.x, dragWp.y + 30);
              ctx.stroke();
              ctx.restore();
            }

            // 3b. Segment midpoint handles
            for (let i = 0; i < pts.length - 1; i++) {
              const pA = pts[i];
              const pB = pts[i + 1];
              const segLen = Math.hypot(pB.x - pA.x, pB.y - pA.y);
              if (segLen < 22) continue;

              const mx = (pA.x + pB.x) / 2;
              const my = (pA.y + pB.y) / 2;
              const isHoveredMid = this.hoveredMidpoint &&
                                   this.hoveredMidpoint.wire.id === w.id &&
                                   this.hoveredMidpoint.segmentIndex === i;

              ctx.save();
              ctx.shadowBlur = 0;
              ctx.shadowColor = 'transparent';
              ctx.setLineDash([]);
              ctx.beginPath();
              ctx.arc(mx, my, isHoveredMid ? 6 : 3.5, 0, Math.PI * 2);
              ctx.fillStyle = isHoveredMid ? '#00e676' : (isLightCanvas ? '#0284c7' : '#38bdf8');
              ctx.fill();
              ctx.lineWidth = 1.4;
              ctx.strokeStyle = isHoveredMid ? '#061014' : contrastStroke;
              ctx.stroke();

              if (isHoveredMid) {
                ctx.strokeStyle = '#061014';
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(mx - 3, my); ctx.lineTo(mx + 3, my);
                ctx.moveTo(mx, my - 3); ctx.lineTo(mx, my + 3);
                ctx.stroke();
              }
              ctx.restore();
            }

            // 3c. Visible waypoint corner handles derived from rendered polyline
            const startPt = pts[0];
            const endPt = pts[pts.length - 1];
            const handleItems = [];
            let matchedDragWp = false;
            if (pts.length > 2) {
              for (let i = 1; i < pts.length - 1; i++) {
                const p = pts[i];
                if (Math.hypot(p.x - startPt.x, p.y - startPt.y) <= 0.5 ||
                    Math.hypot(p.x - endPt.x, p.y - endPt.y) <= 0.5) {
                  continue;
                }
                const isDragMatch = Boolean(dragWp && Math.hypot(p.x - dragWp.x, p.y - dragWp.y) <= 0.5);
                if (isDragMatch) matchedDragWp = true;
                const isHoveredWp = !isDraggingThisWp && Boolean(
                  this.hoveredWaypoint &&
                  this.hoveredWaypoint.wire.id === w.id &&
                  this.hoveredWaypoint.waypointIndex === (i - 1)
                );
                handleItems.push({ pt: p, isActive: isDragMatch || isHoveredWp });
              }
            }
            if (dragWp && !matchedDragWp) {
              handleItems.push({ pt: dragWp, isActive: true });
            }

            for (const item of handleItems) {
              const wp = item.pt;
              ctx.save();
              ctx.shadowBlur = 0;
              ctx.shadowColor = 'transparent';
              ctx.setLineDash([]);
              if (item.isActive) {
                ctx.beginPath();
                ctx.arc(wp.x, wp.y, 8, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 230, 118, 0.45)';
                ctx.fill();
              }

              ctx.beginPath();
              ctx.arc(wp.x, wp.y, item.isActive ? 5.5 : 4, 0, Math.PI * 2);
              ctx.fillStyle = item.isActive ? '#00e676' : '#ffffff';
              ctx.fill();
              ctx.lineWidth = 1.8;
              ctx.strokeStyle = item.isActive ? '#061014' : accentBlue;
              ctx.stroke();
              ctx.restore();
            }

            // 3d. Active waypoint drag coordinate readout pill
            if (dragWp) {
              ctx.save();
              ctx.shadowBlur = 0;
              ctx.shadowColor = 'transparent';
              ctx.setLineDash([]);
              ctx.font = '600 10px monospace';
              ctx.textAlign = 'left';
              ctx.textBaseline = 'alphabetic';
              const coordText = `${dragWp.x}, ${dragWp.y}`;
              const tx = dragWp.x + 10;
              const ty = dragWp.y - 8;
              const textW = (typeof ctx.measureText === 'function' ? ctx.measureText(coordText).width : coordText.length * 6) || (coordText.length * 6);
              ctx.fillStyle = isLightCanvas ? 'rgba(255, 255, 255, 0.92)' : 'rgba(15, 23, 42, 0.88)';
              ctx.strokeStyle = isLightCanvas ? 'rgba(4, 120, 87, 0.35)' : 'rgba(0, 230, 118, 0.4)';
              ctx.lineWidth = 1;
              this.roundRect(ctx, tx - 4, ty - 11, textW + 8, 15, 3);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = isLightCanvas ? '#047857' : '#00e676';
              ctx.fillText(coordText, tx, ty);
              ctx.restore();
            }

            ctx.restore();
          }
        }
      }

      drawActiveWireDrag(ctx) {
        if (!this.activeWireDrag) return;
        const drag = this.activeWireDrag;
        const startX = drag.startX;
        const startY = drag.startY;
        const currX = Math.round(drag.currX / GRID_SIZE) * GRID_SIZE;
        const currY = Math.round(drag.currY / GRID_SIZE) * GRID_SIZE;

        const isForward = drag.isOutput !== false;
        const p1 = isForward ? { x: startX, y: startY } : { x: currX, y: currY };
        const p2 = isForward ? { x: currX, y: currY } : { x: startX, y: startY };

        let pts;
        if (drag.waypoints && drag.waypoints.length > 0) {
          const directWps = drag.isOutput ? drag.waypoints : [...drag.waypoints].reverse();
          pts = [{ x: p1.x, y: p1.y }, ...directWps, { x: p2.x, y: p2.y }];
        } else if (drag.style === 'diagonal' && this.allowDiagonalWires !== false) {
          pts = [{ x: p1.x, y: p1.y }, { x: p2.x, y: p2.y }];
        } else {
          pts = this.computeWirePath(p1, p2, null);
        }
        if (!pts || pts.length < 2) return;

        const isLightCanvas = this.appTheme === 'java_swing' || this.appTheme === 'light_cad';
        const contrastStroke = isLightCanvas ? '#0f172a' : '#ffffff';
        const accentBlue = isLightCanvas ? '#0284c7' : '#00b0ff';

        ctx.save();
        ctx.strokeStyle = accentBlue;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([5, 4]);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();

        ctx.setLineDash([]);
        if (drag.waypoints && drag.waypoints.length > 0) {
          for (const wp of drag.waypoints) {
            ctx.beginPath();
            ctx.arc(wp.x, wp.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = accentBlue;
            ctx.fill();
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = contrastStroke;
            ctx.stroke();
          }
        }

        const endPt = isForward ? pts[pts.length - 1] : pts[0];
        ctx.beginPath();
        ctx.arc(endPt.x, endPt.y, 7.5, 0, Math.PI * 2);
        ctx.strokeStyle = contrastStroke;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(endPt.x, endPt.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = accentBlue;
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = contrastStroke;
        ctx.stroke();

        ctx.restore();
      }

      drawComponents(ctx, screenW = null, screenH = null) {
        const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
        const rawW = (ctx && ctx.canvas) ? ctx.canvas.width : (this.canvas ? this.canvas.width : 100000);
        const rawH = (ctx && ctx.canvas) ? ctx.canvas.height : (this.canvas ? this.canvas.height : 100000);
        const canvasW = screenW !== null ? screenW : (rawW / dpr);
        const canvasH = screenH !== null ? screenH : (rawH / dpr);
        const margin = 100;
        const viewLeft = -this.panX / this.zoom - margin;
        const viewTop = -this.panY / this.zoom - margin;
        const viewRight = (canvasW - this.panX) / this.zoom + margin;
        const viewBottom = (canvasH - this.panY) / this.zoom + margin;

        const comps = this.circuit.components;
        for (let i = 0; i < comps.length; i++) {
          const comp = comps[i];
          if (comp.x + comp.width < viewLeft || comp.x > viewRight ||
              comp.y + comp.height < viewTop || comp.y > viewBottom) {
            continue; // Viewport cull off-screen components
          }
          this.drawSingleComponent(ctx, comp);
        }
      }

      isGate(type) {
        return Boolean(ONLY_GATE_TYPES[type]);
      }

      drawSingleComponent(ctx, comp) {
        const isSelected = this.selectedCompIds.has(comp.id);
        const { x, y, width, height, type } = comp;

        ctx.save();

        if (this.isGate(type)) {
          if (this.symbolStandard === 'DIN_EN_60617') {
            this.drawGateIEC(ctx, comp, isSelected);
          } else if (this.symbolStandard === 'ANSI') {
            this.drawGateShape(ctx, comp, isSelected, 'ANSI');
          } else {
            this.drawGateShape(ctx, comp, isSelected, 'DIN_40700');
          }
        } else if (type === 'LED') {
          this.drawLampComponent(ctx, comp, isSelected);
        } else {
          this.drawChassisBox(ctx, x, y, width, height, isSelected, type);
          this.drawComponentInterior(ctx, comp);
        }

        const pal = this.getThemePalette();
        if (type !== 'PROBE' && !this._hideTopLabelInPreview) {
          ctx.fillStyle = pal.textLabel;
          ctx.font = '600 10.5px Inter, sans-serif';
          ctx.textAlign = 'center';
          const refPrefix = comp.params.ref ? `${comp.params.ref} · ` : '';
          ctx.fillText(`${refPrefix}${comp.params.label || type}`, x + width / 2, y - 5);
          if (this.showGateDelay && GATE_DELAY_TYPES[type]) {
            const effDelay = typeof comp.getEffectiveDelay === 'function' ? comp.getEffectiveDelay() : parseGateDelay(comp.params.delay, 1);
            if (effDelay >= 0) {
              ctx.font = '600 9px monospace';
              ctx.globalAlpha = 0.75;
              ctx.fillText(`Δt ${effDelay}`, x + width / 2, y + height + 9);
              ctx.globalAlpha = 1;
            }
          }
        }

        this.drawComponentPins(ctx, comp);

        ctx.restore();
      }

      drawChassisBox(ctx, x, y, width, height, isSelected, type = null) {
        const pal = this.getThemePalette();
        if (isSelected) {
          ctx.shadowColor = 'rgba(0, 176, 255, 0.5)';
          ctx.shadowBlur = 12;
        } else {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
          ctx.shadowBlur = pal.shadowBlur;
        }

        const isInputSource = (type === 'SWITCH' || type === 'BUTTON' || type === 'CLOCK' || type === 'CONST' || type === 'INPUT_PIN');
        ctx.fillStyle = isInputSource ? (pal.gateFill || pal.chassisFill) : pal.chassisFill;
        ctx.strokeStyle = isSelected ? '#00b0ff' : pal.chassisStroke;
        ctx.lineWidth = isSelected ? 2 : 1.5;

        this.roundRect(ctx, x, y, width, height, pal.boxRadius);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.stroke();
      }

      drawLampComponent(ctx, comp, isSelected) {
        const { x, y, width, height } = comp;
        const w = width || 40;
        const h = height || 40;
        const cx = x + w / 2;
        const cy = y + (comp.inputs[0]?.relY ?? h / 2);
        const r = 14;
        const pal = this.getThemePalette();
        const isOn = comp.inputs[0]?.value === 1;
        const cObj = LED_COLORS[comp.params.color] || LED_COLORS.green;
        const highColor = this.highSignalColor || '#00ff66';

        // 1. Lead line from pin on left edge to circle edge
        const inPinX = x + (comp.inputs[0]?.relX ?? 0);
        const circleLeftX = cx - r;
        if (circleLeftX > inPinX) {
          ctx.beginPath();
          ctx.moveTo(inPinX, cy);
          ctx.lineTo(circleLeftX, cy);
          ctx.strokeStyle = isOn ? highColor : pal.leadLine;
          ctx.lineWidth = isOn ? 2.2 : 1.5;
          ctx.stroke();
        }

        // 2. Selection ring / aura
        if (isSelected) {
          ctx.beginPath();
          ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
          ctx.strokeStyle = '#00b0ff';
          ctx.lineWidth = 2.4;
          ctx.shadowColor = 'rgba(0, 176, 255, 0.6)';
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.shadowBlur = 0;
        }

        // 3. Lamp Circle Fill
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        if (isOn) {
          if (this.appTheme !== 'java_swing' && this.appTheme !== 'pitch_black') {
            ctx.shadowColor = cObj.glow || cObj.on;
            ctx.shadowBlur = 18;
          }
          if (typeof ctx.createRadialGradient === 'function') {
            const grad = ctx.createRadialGradient(cx - 3, cy - 3, 2, cx, cy, r);
            grad.addColorStop(0, '#ffffff');
            grad.addColorStop(0.35, cObj.on);
            grad.addColorStop(1, cObj.border || cObj.on);
            ctx.fillStyle = grad;
          } else {
            ctx.fillStyle = cObj.on;
          }
          ctx.fill();
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = pal.displayWellFill || '#090d14';
          ctx.fill();
        }
        ctx.shadowBlur = 0;

        // 4. Circle Stroke
        const outlineColor = isOn 
          ? (this.appTheme === 'java_swing' ? '#000000' : '#ffffff') 
          : (cObj.border || pal.chassisStroke);
        ctx.lineWidth = 2;
        ctx.strokeStyle = outlineColor;
        ctx.stroke();

        // 5. Cross ('X') inside lamp (same color as outline)
        const crossExtent = r * 0.707;
        ctx.beginPath();
        ctx.moveTo(cx - crossExtent, cy - crossExtent);
        ctx.lineTo(cx + crossExtent, cy + crossExtent);
        ctx.moveTo(cx + crossExtent, cy - crossExtent);
        ctx.lineTo(cx - crossExtent, cy + crossExtent);
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }

      /**
       * Draws Gates in DIN 40700 (Historical German) or ANSI (US) Shapes
       */
      drawGateShape(ctx, comp, isSelected, style = 'DIN_40700') {
        const { x, y, width, height, type } = comp;
        const isOutInv = comp.params.invertedOutput !== undefined ? Boolean(comp.params.invertedOutput) : (type === 'NOT' || type === 'NAND' || type === 'NOR' || type === 'XNOR');
        const isXorType = type === 'XOR' || type === 'XNOR';
        const rBubble = GATE_RENDER_METRICS.bubbleRadius;
        const dBubble = GATE_RENDER_METRICS.bubbleDiameter;
        // Input inversion bubbles sit on the external GATE_PIN_STUB so the gate body keeps full size
        const inLeadInset = 0;

        const gx1 = x + inLeadInset + (isXorType ? (style === 'ANSI' ? 7 : 5) : 0);
        const gx2 = isOutInv ? (x + width - dBubble - 2) : (x + width);
        const gy1 = y + 4;
        const gy2 = y + height - 4;
        const cy = y + (comp.outputs[0]?.relY ?? height / 2);
        const bodyEnd = gx2;

        const highColor = this.highSignalColor || '#00e676';
        const highGlow = this.highSignalGlow || 'rgba(0, 230, 118, 0.6)';

        const pal = this.getThemePalette();
        if (isSelected) {
          ctx.shadowColor = 'rgba(0, 176, 255, 0.55)';
          ctx.shadowBlur = 12;
        } else {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
          ctx.shadowBlur = pal.shadowBlur;
        }

        ctx.fillStyle = pal.gateFill;
        ctx.strokeStyle = isSelected ? '#00b0ff' : pal.gateStroke;
        ctx.lineWidth = isSelected ? 2.2 : 1.6;

        ctx.beginPath();

        if (type === 'NOT' || type === 'BUFFER' || type === 'TRI_STATE') {
          ctx.moveTo(gx1, gy1);
          ctx.lineTo(bodyEnd, cy);
          ctx.lineTo(gx1, gy2);
          ctx.closePath();
        } else if (type === 'AND' || type === 'NAND' || type === 'MAJORITY') {
          const straightX = gx1 + (bodyEnd - gx1) * 0.38;
          const ctrlX = straightX + (bodyEnd - straightX) * (4 / 3);
          ctx.moveTo(gx1, gy1);
          ctx.lineTo(straightX, gy1);
          ctx.bezierCurveTo(ctrlX, gy1, ctrlX, gy2, straightX, gy2);
          ctx.lineTo(gx1, gy2);
          ctx.closePath();
        } else if (type === 'OR' || type === 'NOR' || isXorType) {
          if (style === 'ANSI') {
            const h = gy2 - gy1;
            const xs = Math.max(gx1, bodyEnd - 0.866 * h);       // where the flat edge turns into the arc
            const rx = (bodyEnd - xs) / 0.866;
            ctx.lineJoin = 'miter';
            ctx.moveTo(gx1, gy1);
            ctx.lineTo(xs, gy1);
            this.ellipseArc(ctx, xs, gy2, rx, h, -Math.PI / 2, -Math.PI / 6);   // top edge -> tip
            this.ellipseArc(ctx, xs, gy1, rx, h, Math.PI / 6, Math.PI / 2);     // tip -> bottom edge
            ctx.lineTo(gx1, gy2);
            this.ansiBackArc(ctx, gx1, gy1, gy2, true);
            ctx.closePath();
          } else {
            ctx.moveTo(gx1, gy1);
            ctx.bezierCurveTo(gx1 + (bodyEnd - gx1) * 0.5, gy1 - 2, bodyEnd - 4, cy - 2, bodyEnd, cy);
            ctx.bezierCurveTo(bodyEnd - 4, cy + 2, gx1 + (bodyEnd - gx1) * 0.5, gy2 + 2, gx1, gy2);
            ctx.lineTo(gx1, gy1);
            ctx.closePath();
          }
        }

        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.stroke();

        if (isXorType) {
          ctx.save();
          ctx.beginPath();
          if (style === 'ANSI') {
            ctx.moveTo(x + inLeadInset, gy2);
            this.ansiBackArc(ctx, x + inLeadInset, gy1, gy2, true);
          } else {
            ctx.moveTo(x + inLeadInset, gy1);
            ctx.lineTo(x + inLeadInset, gy2);
          }
          ctx.strokeStyle = isSelected ? '#00b0ff' : pal.gateStroke;
          ctx.lineWidth = isSelected ? 2 : 1.5;
          ctx.stroke();
          ctx.restore();
        }

        // 3. Output Inversion Bubble & Lead Line
        const outPinStub = GATE_PIN_STUB;
        const inPinStub = GATE_PIN_STUB;
        const outPinX = x + width + outPinStub;
        const isOutHigh = comp.outputs[0]?.value === 1;

        if (isOutInv) {
          const bx = bodyEnd + rBubble + 1;
          ctx.beginPath();
          ctx.arc(bx, cy, rBubble, 0, Math.PI * 2);
          ctx.fillStyle = pal.bg;
          ctx.fill();
          ctx.strokeStyle = isSelected ? '#00b0ff' : (isOutHigh ? highColor : pal.gateStroke);
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        const outLeadStart = isOutInv ? bodyEnd + dBubble + 1 : bodyEnd;
        if (outLeadStart < outPinX) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(outLeadStart, cy);
          ctx.lineTo(outPinX, cy);
          ctx.strokeStyle = isOutHigh ? highColor : pal.leadLine;
          ctx.lineWidth = isOutHigh ? 2.2 : 1.4;
          if (isOutHigh) {
            ctx.shadowColor = highGlow;
            ctx.shadowBlur = (this.appTheme === 'java_swing' || this.appTheme === 'pitch_black') ? 0 : 6;
          }
          ctx.stroke();
          ctx.restore();
        }

        const inputBoundaryX = isXorType ? (x + inLeadInset) : gx1;
        for (let i = 0; i < comp.inputs.length; i++) {
          const pin = comp.inputs[i];
          const py = y + pin.relY;
          const isHigh = pin.value === 1;
          const isInv = Boolean(comp.params.invertedInputs && comp.params.invertedInputs[i]);

          const curved = (type === 'OR' || type === 'NOR' || isXorType) && style === 'ANSI';
          const backOffset = curved ? this.ansiBackOffset(py - (gy1 + gy2) / 2, gy2 - gy1) : 0;

          if (isInv) {
            const bx = inputBoundaryX + backOffset - rBubble - 1;
            ctx.beginPath();
            ctx.arc(bx, py, rBubble, 0, Math.PI * 2);
            ctx.fillStyle = pal.bg;
            ctx.fill();
            ctx.strokeStyle = isSelected ? '#00b0ff' : (isHigh ? highColor : pal.gateStroke);
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          const leadTargetX = inputBoundaryX + backOffset;
          const inLeadEnd = isInv ? leadTargetX - dBubble - 1 : leadTargetX;
          if (inLeadEnd > x - inPinStub) {
            ctx.save();
            ctx.beginPath();
            ctx.lineCap = 'butt';
            ctx.moveTo(x - inPinStub, py);
            ctx.lineTo(inLeadEnd, py);
            ctx.strokeStyle = isHigh ? highColor : pal.leadLine;
            ctx.lineWidth = isHigh ? 2.2 : 1.4;
            if (isHigh) {
              ctx.shadowColor = highGlow;
              ctx.shadowBlur = (this.appTheme === 'java_swing' || this.appTheme === 'pitch_black') ? 0 : 6;
            }
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      /** Geometry of the concave ANSI back: a circular arc through both corners (bulge capped for tall gates). */
      ansiBackGeometry(h) {
        const half = h / 2;
        const sag = Math.min(0.134 * h, 12);
        const radius = (half * half + sag * sag) / (2 * sag);
        return { half, sag, radius };
      }

      /** Horizontal distance between the back chord and the arc, `dy` pixels away from the gate centre. */
      ansiBackOffset(dy, h) {
        const g = this.ansiBackGeometry(h);
        const d = Math.min(Math.abs(dy), g.half);
        return Math.sqrt(g.radius * g.radius - d * d) - (g.radius - g.sag);
      }

      /** Appends the back arc from (x, gy2) up to (x, gy1) to the current path. */
      ansiBackArc(ctx, xChord, gy1, gy2, upwards) {
        const g = this.ansiBackGeometry(gy2 - gy1);
        const angle = Math.asin(g.half / g.radius);
        const cx = xChord + g.sag - g.radius, cy = (gy1 + gy2) / 2;
        if (upwards) this.ellipseArc(ctx, cx, cy, g.radius, g.radius, angle, -angle);
        else this.ellipseArc(ctx, cx, cy, g.radius, g.radius, -angle, angle);
      }

      /** Elliptical arc as one cubic Bezier (exact enough below 90 degrees); continues the current path. */
      ellipseArc(ctx, cx, cy, rx, ry, a0, a1) {
        const k = (4 / 3) * Math.tan((a1 - a0) / 4);
        const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        ctx.lineTo(cx + rx * c0, cy + ry * s0);
        ctx.bezierCurveTo(
          cx + rx * (c0 - k * s0), cy + ry * (s0 + k * c0),
          cx + rx * (c1 + k * s1), cy + ry * (s1 - k * c1),
          cx + rx * c1, cy + ry * s1
        );
      }

      /**
       * Modern IEC Gate Drawing (DIN EN 60617)
       */
      drawGateIEC(ctx, comp, isSelected) {
        const { x, y, width, height, type } = comp;
        const isOutInv = comp.params.invertedOutput !== undefined ? Boolean(comp.params.invertedOutput) : (type === 'NOT' || type === 'NAND' || type === 'NOR' || type === 'XNOR');
        const cx = x + width / 2;
        const cy = y + (comp.outputs[0]?.relY ?? height / 2);
        const rBubble = GATE_RENDER_METRICS.bubbleRadius;
        const dBubble = GATE_RENDER_METRICS.bubbleDiameter;
        const inLeadInset = 0;

        const gx1 = x + inLeadInset;
        const gx2 = isOutInv ? (x + width - dBubble - 2) : (x + width);
        const gy1 = y + 4;
        const gy2 = y + height - 4;

        const highColor = this.highSignalColor || '#00e676';
        const highGlow = this.highSignalGlow || 'rgba(0, 230, 118, 0.6)';

        const pal = this.getThemePalette();
        if (isSelected) {
          ctx.shadowColor = 'rgba(0, 176, 255, 0.55)';
          ctx.shadowBlur = 12;
        } else {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
          ctx.shadowBlur = pal.shadowBlur;
        }

        ctx.fillStyle = pal.gateFill;
        ctx.strokeStyle = isSelected ? '#00b0ff' : pal.gateStroke;
        ctx.lineWidth = isSelected ? 2.2 : 1.6;

        ctx.beginPath();
        ctx.moveTo(gx1, gy1);
        ctx.lineTo(gx2, gy1);
        ctx.lineTo(gx2, gy2);
        ctx.lineTo(gx1, gy2);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.stroke();

        ctx.fillStyle = pal.textLabel;
        ctx.font = '700 14px monospace';
        ctx.textAlign = 'center';
        const sym = GATE_IEC_SYMBOLS[type] || (type.startsWith('X') ? (comp.params.xorMode === 'parity' ? '≠' : '=1') : '&');
        ctx.fillText(sym, (gx1 + gx2) / 2, cy + 5);

        // Output Bubble & Lead Line
        const outPinStub = GATE_PIN_STUB;
        const inPinStub = GATE_PIN_STUB;
        const outPinX = x + width + outPinStub;
        const isOutHigh = comp.outputs[0]?.value === 1;

        if (isOutInv) {
          const bx = gx2 + rBubble + 1;
          ctx.beginPath();
          ctx.arc(bx, cy, rBubble, 0, Math.PI * 2);
          ctx.fillStyle = pal.bg;
          ctx.fill();
          ctx.strokeStyle = isSelected ? '#00b0ff' : (isOutHigh ? highColor : pal.gateStroke);
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        const outLeadStart = isOutInv ? gx2 + dBubble + 1 : gx2;
        if (outLeadStart < outPinX) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(outLeadStart, cy);
          ctx.lineTo(outPinX, cy);
          ctx.strokeStyle = isOutHigh ? highColor : pal.leadLine;
          ctx.lineWidth = isOutHigh ? 2.2 : 1.4;
          if (isOutHigh) {
            ctx.shadowColor = highGlow;
            ctx.shadowBlur = (this.appTheme === 'java_swing' || this.appTheme === 'pitch_black') ? 0 : 6;
          }
          ctx.stroke();
          ctx.restore();
        }

        for (let i = 0; i < comp.inputs.length; i++) {
          const pin = comp.inputs[i];
          const py = y + pin.relY;
          const isHigh = pin.value === 1;
          const isInv = Boolean(comp.params.invertedInputs && comp.params.invertedInputs[i]);

          if (isInv) {
            const bx = gx1 - rBubble - 1;
            ctx.beginPath();
            ctx.arc(bx, py, rBubble, 0, Math.PI * 2);
            ctx.fillStyle = pal.bg;
            ctx.fill();
            ctx.strokeStyle = isSelected ? '#00b0ff' : (isHigh ? highColor : pal.gateStroke);
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          const inLeadEnd = isInv ? gx1 - dBubble - 1 : gx1;
          if (inLeadEnd > x - inPinStub) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(x - inPinStub, py);
            ctx.lineTo(inLeadEnd, py);
            ctx.strokeStyle = isHigh ? highColor : pal.leadLine;
            ctx.lineWidth = isHigh ? 2.2 : 1.4;
            if (isHigh) {
              ctx.shadowColor = highGlow;
              ctx.shadowBlur = (this.appTheme === 'java_swing' || this.appTheme === 'pitch_black') ? 0 : 6;
            }
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      drawComponentInterior(ctx, comp) {
        const { x, y, width, height, type } = comp;
        const cx = x + width / 2;
        const cy = y + height / 2;
        const pal = this.getThemePalette();
        const highColor = this.highSignalColor || '#00e676';

        switch (type) {
          case 'INPUT_PIN':
          case 'OUTPUT_PIN': {
            const isInput = type === 'INPUT_PIN';
            const value = isInput
              ? ((comp.state && comp.state.value) ? 1 : 0)
              : (comp.inputs[0]?.value ? 1 : 0);
            const label = String(comp.params.label || (isInput ? 'IN' : 'OUT')).slice(0, 12);

            ctx.beginPath();
            ctx.arc(isInput ? x + width - 1 : x + 1, cy, 3, 0, Math.PI * 2);
            ctx.fillStyle = value ? highColor : pal.leadLine;
            ctx.fill();

            ctx.font = '600 10px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = pal.textLabel;
            ctx.fillText(label, cx, cy - 3);
            ctx.font = '700 11px monospace';
            ctx.fillStyle = value ? highColor : pal.textMuted;
            ctx.fillText(value ? '1' : '0', cx, cy + 12);
            break;
          }

          case 'SWITCH': {
            const isOn = comp.state.value === 1;
            const pivotX = x + width - 14;
            const pivotY = cy;
            const termX = x + 24;
            const topY = cy - 9;
            const botY = cy + 9;

            ctx.fillStyle = pal.leadLine;
            ctx.beginPath();
            ctx.arc(termX, topY, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(termX, botY, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(pivotX, pivotY, 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.font = '700 9px monospace';
            ctx.fillStyle = isOn ? highColor : pal.textMuted;
            ctx.fillText('1', termX - 8, topY + 3);
            ctx.fillStyle = !isOn ? pal.textLabel : pal.textMuted;
            ctx.fillText('0', termX - 8, botY + 3);

            ctx.strokeStyle = isOn ? highColor : pal.leadLine;
            ctx.lineWidth = isOn ? 2.2 : 1.5;
            ctx.beginPath();
            ctx.moveTo(pivotX, pivotY);
            ctx.lineTo(x + width, cy);
            ctx.stroke();

            const targetY = isOn ? topY : botY;
            ctx.strokeStyle = isOn ? highColor : (pal.textLabel || '#e2e8f0');
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(pivotX, pivotY);
            ctx.lineTo(termX + 2, targetY);
            ctx.stroke();
            break;
          }

          case 'BUTTON': {
            const isPressed = comp.state.pressed === 1;
            const pivotX = x + width - 14;
            const pivotY = cy;
            const termX = x + 24;
            const topY = cy - 9;
            const botY = cy + 9;

            // 1. Separate, isolated contact and pivot dots
            ctx.fillStyle = pal.leadLine;
            ctx.beginPath();
            ctx.arc(termX, topY, 2.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(termX, botY, 2.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(pivotX, pivotY, 3, 0, Math.PI * 2);
            ctx.fill();

            // 2. Terminal labels '1' and '0'
            ctx.font = '700 9px monospace';
            ctx.fillStyle = isPressed ? highColor : pal.textMuted;
            ctx.fillText('1', termX - 8, topY + 3);
            ctx.fillStyle = !isPressed ? pal.textLabel : pal.textMuted;
            ctx.fillText('0', termX - 8, botY + 3);

            // 3. Fixed output connection from pivot to right chassis border
            ctx.strokeStyle = isPressed ? highColor : pal.leadLine;
            ctx.lineWidth = isPressed ? 2.2 : 1.5;
            ctx.beginPath();
            ctx.moveTo(pivotX, pivotY);
            ctx.lineTo(x + width, cy);
            ctx.stroke();

            // 4. Contact blade / lever:
            // When pressed -> connects cleanly to 1 (topY); when released -> rests cleanly on 0 (botY)
            const targetY = isPressed ? topY : botY;
            ctx.strokeStyle = isPressed ? highColor : (pal.textLabel || '#e2e8f0');
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(pivotX, pivotY);
            ctx.lineTo(termX + 2, targetY);
            ctx.stroke();

            // 5. Push-button actuator symbol (DIN EN 60617 Stößel & Betätigungstaste)
            // Centered safely on the blade without colliding with terminal pins
            const midX = Math.round((pivotX + termX + 2) / 2);
            const leverMidY = Math.round((pivotY + targetY) / 2);
            const capY = isPressed ? cy - 10 : cy - 14;

            ctx.strokeStyle = isPressed ? highColor : (pal.chassisStroke || pal.leadLine);
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(midX, leverMidY);
            ctx.lineTo(midX, capY);
            ctx.moveTo(midX - 4, capY);
            ctx.lineTo(midX + 4, capY);
            ctx.stroke();
            break;
          }

          case 'CLOCK': {
            const isHigh = comp.outputs[0]?.value === 1;
            ctx.strokeStyle = isHigh ? highColor : (this.appTheme === 'java_swing' ? '#000080' : (this.appTheme === 'pitch_black' ? '#00e676' : '#00b0ff'));
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            const wx = x + 12;
            const wy = cy - 3;
            ctx.moveTo(wx, wy + 5);
            ctx.lineTo(wx, wy - 5);
            ctx.lineTo(wx + 9, wy - 5);
            ctx.lineTo(wx + 9, wy + 5);
            ctx.lineTo(wx + 18, wy + 5);
            ctx.lineTo(wx + 18, wy - 5);
            ctx.lineTo(wx + 27, wy - 5);
            ctx.stroke();

            ctx.fillStyle = pal.moduleSub;
            ctx.font = '600 9.5px monospace';
            ctx.textAlign = 'center';
            const fallbackHp = Number.isFinite(comp.params.halfPeriod) ? comp.params.halfPeriod : 5;
            const highT = Number.isFinite(comp.params.highTicks) ? comp.params.highTicks : fallbackHp;
            const lowT = Number.isFinite(comp.params.lowTicks) ? comp.params.lowTicks : fallbackHp;
            const clkText = (highT === lowT) ? `T½=${highT}` : `H:${highT} L:${lowT}`;
            ctx.fillText(clkText, cx - 4, y + height - 6);
            break;
          }

          case 'LED': {
            const isOn = comp.inputs[0]?.value === 1;
            const cObj = LED_COLORS[comp.params.color] || LED_COLORS.green;
            const lr = 13;
            const lcx = cx + 4;

            ctx.save();
            ctx.beginPath();
            ctx.arc(lcx, cy, lr, 0, Math.PI * 2);
            if (isOn) {
              if (this.appTheme !== 'java_swing' && this.appTheme !== 'pitch_black') {
                ctx.shadowColor = cObj.glow || cObj.on;
                ctx.shadowBlur = 16;
              }
              if (typeof ctx.createRadialGradient === 'function') {
                const grad = ctx.createRadialGradient(lcx - 3, cy - 3, 2, lcx, cy, lr);
                grad.addColorStop(0, '#ffffff');
                grad.addColorStop(0.35, cObj.on);
                grad.addColorStop(1, cObj.border || cObj.on);
                ctx.fillStyle = grad;
              } else {
                ctx.fillStyle = cObj.on;
              }
              ctx.fill();
            } else {
              ctx.fillStyle = pal.displayWellFill || '#090d14';
              ctx.fill();
            }
            ctx.shadowBlur = 0;

            const outlineColor = isOn 
              ? (this.appTheme === 'java_swing' ? '#000000' : '#ffffff') 
              : (cObj.border || pal.chassisStroke);
            ctx.lineWidth = 2;
            ctx.strokeStyle = outlineColor;
            ctx.stroke();

            const cr = 7;
            ctx.beginPath();
            ctx.moveTo(lcx - cr * 0.7, cy - cr * 0.7);
            ctx.lineTo(lcx + cr * 0.7, cy + cr * 0.7);
            ctx.moveTo(lcx + cr * 0.7, cy - cr * 0.7);
            ctx.lineTo(lcx - cr * 0.7, cy + cr * 0.7);
            ctx.strokeStyle = outlineColor;
            ctx.lineWidth = 1.6;
            ctx.stroke();

            ctx.restore();
            break;
          }

          case 'SEVEN_SEG': {
            const cObj = LED_COLORS[comp.params.color] || LED_COLORS.red;
            const dispX = x + 26;
            const dispY = y + 14;
            const dispW = 58;
            const dispH = 120;

            ctx.fillStyle = pal.displayWellFill;
            ctx.strokeStyle = pal.displayWellStroke;
            ctx.lineWidth = 1;
            this.roundRect(ctx, dispX, dispY, dispW, dispH, 4);
            ctx.fill();
            ctx.stroke();

            const vals = comp.inputs.map(p => p.value);
            const sx = dispX + 12;
            const sy = dispY + 12;
            const sw = 30;
            const sh = 44;

            const segCoords = [
              { x: sx + 3, y: sy, w: sw - 6, h: 5 },
              { x: sx + sw - 4, y: sy + 4, w: 5, h: sh - 6 },
              { x: sx + sw - 4, y: sy + sh + 4, w: 5, h: sh - 6 },
              { x: sx + 3, y: sy + sh * 2, w: sw - 6, h: 5 },
              { x: sx - 1, y: sy + sh + 4, w: 5, h: sh - 6 },
              { x: sx - 1, y: sy + 4, w: 5, h: sh - 6 },
              { x: sx + 3, y: sy + sh, w: sw - 6, h: 5 }
            ];

            for (let i = 0; i < 7; i++) {
              const s = segCoords[i];
              const active = vals[i] === 1;
              ctx.save();
              if (active) {
                ctx.fillStyle = cObj.on;
                ctx.shadowColor = cObj.on;
                ctx.shadowBlur = 10;
              } else {
                ctx.fillStyle = pal.segOff;
              }
              this.roundRect(ctx, s.x, s.y, s.w, s.h, 2);
              ctx.fill();
              ctx.restore();
            }

            const dpActive = vals[7] === 1;
            ctx.save();
            ctx.beginPath();
            ctx.arc(dispX + dispW - 7, sy + sh * 2 + 2.5, 3.2, 0, Math.PI * 2);
            if (dpActive) {
              ctx.fillStyle = cObj.on;
              ctx.shadowColor = cObj.on;
              ctx.shadowBlur = 8;
            } else {
              ctx.fillStyle = pal.segOff;
            }
            ctx.fill();
            ctx.restore();
            break;
          }

          case 'CONST': {
            const one = comp.params.value ? 1 : 0;
            ctx.save();
            ctx.font = '700 20px monospace';
            ctx.textAlign = 'center';
            if (one) {
              ctx.fillStyle = highColor;
              ctx.shadowColor = this.highSignalGlow || 'rgba(0, 230, 118, 0.65)';
              ctx.shadowBlur = (this.appTheme === 'java_swing' || this.appTheme === 'pitch_black') ? 0 : 8;
            } else {
              ctx.fillStyle = pal.textLabel;
              ctx.globalAlpha = 0.55;
            }
            ctx.fillText(one ? '1' : '0', cx - 8, cy + 7);
            ctx.restore();
            break;
          }

          case 'HEX_DISPLAY': {
            const cObj = LED_COLORS[comp.params.color] || LED_COLORS.green;
            const value = (comp.inputs[0]?.value ? 1 : 0) + (comp.inputs[1]?.value ? 2 : 0) + (comp.inputs[2]?.value ? 4 : 0) + (comp.inputs[3]?.value ? 8 : 0);
            const segs = BCD_SEGMENT_TABLE[value] || BCD_SEGMENT_TABLE[0];
            const dispX = x + 30, dispY = y + 10, dispW = 42, dispH = 80;
            ctx.fillStyle = pal.displayWellFill;
            ctx.strokeStyle = pal.displayWellStroke;
            ctx.lineWidth = 1;
            this.roundRect(ctx, dispX, dispY, dispW, dispH, 4);
            ctx.fill();
            ctx.stroke();
            const sx = dispX + 10, sy = dispY + 10, sw = 22, sh = 28;
            const coords = [
              { x: sx + 2, y: sy, w: sw - 4, h: 4 },
              { x: sx + sw - 3, y: sy + 3, w: 4, h: sh - 4 },
              { x: sx + sw - 3, y: sy + sh + 3, w: 4, h: sh - 4 },
              { x: sx + 2, y: sy + sh * 2, w: sw - 4, h: 4 },
              { x: sx - 1, y: sy + sh + 3, w: 4, h: sh - 4 },
              { x: sx - 1, y: sy + 3, w: 4, h: sh - 4 },
              { x: sx + 2, y: sy + sh, w: sw - 4, h: 4 }
            ];
            for (let i = 0; i < 7; i++) {
              const sg = coords[i];
              ctx.save();
              if (segs[i] === 1) {
                ctx.fillStyle = cObj.on;
                ctx.shadowColor = cObj.on;
                ctx.shadowBlur = (this.appTheme === 'java_swing' || this.appTheme === 'pitch_black') ? 0 : 8;
              } else {
                ctx.fillStyle = pal.segOff;
              }
              this.roundRect(ctx, sg.x, sg.y, sg.w, sg.h, 1.5);
              ctx.fill();
              ctx.restore();
            }
            break;
          }

          case 'FULL_ADDER':
          case 'MUX':
          case 'DECODER': {
            const symbol = type === 'FULL_ADDER' ? 'Σ' : (type === 'MUX' ? 'MUX' : 'DX');
            let detail = '';
            if (type === 'FULL_ADDER') {
              detail = `${(comp.inputs[0]?.value || 0)}+${(comp.inputs[1]?.value || 0)}+${(comp.inputs[2]?.value || 0)}`;
            } else if (type === 'MUX') {
              detail = `S=${comp.inputs[2]?.value ? 1 : 0}→D${comp.inputs[2]?.value ? 1 : 0}`;
            } else {
              detail = `→Y${(comp.inputs[0]?.value ? 1 : 0) + (comp.inputs[1]?.value ? 2 : 0)}`;
            }
            ctx.save();
            ctx.textAlign = 'center';
            ctx.fillStyle = pal.textLabel;
            ctx.font = type === 'FULL_ADDER' ? '700 20px monospace' : '700 12px monospace';
            ctx.fillText(symbol, cx, cy + (type === 'FULL_ADDER' ? 4 : 0));
            ctx.fillStyle = pal.moduleSub;
            ctx.font = '600 8.5px monospace';
            ctx.fillText(detail, cx, cy + 17);
            ctx.restore();
            break;
          }

          case 'BCD_DEC': {
            const val = (comp.state.delayTimer > 0 && comp.state.committedVal !== undefined) ? comp.state.committedVal : (comp.state.currentVal ?? 0);
            const hexChar = (val <= 9 || comp.params.hexMode) ? HEX_CHARS[val] : '-';

            ctx.fillStyle = pal.moduleFill;
            ctx.strokeStyle = pal.moduleStroke;
            this.roundRect(ctx, cx - 22, cy - 22, 44, 44, 5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = pal.moduleTitle;
            ctx.font = '600 9px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('BCD/7S', cx, cy - 9);

            ctx.fillStyle = pal.moduleValue || highColor;
            ctx.font = '700 13px monospace';
            ctx.fillText(`${val} (${hexChar})`, cx, cy + 9);

            ctx.fillStyle = pal.moduleSub;
            ctx.font = '500 8.5px monospace';
            ctx.fillText(comp.params.hexMode ? 'HEX: ON' : 'HEX: OFF', cx, cy + 19);
            break;
          }

          case 'COUNTER': {
            const cnt = (comp.state.delayTimer > 0 && comp.state.committedCount !== undefined) ? comp.state.committedCount : (comp.state.count ?? 0);
            const hexStr = '0x' + cnt.toString(16).toUpperCase();
            const modeStr = comp.params.mode === 'bcd' ? 'MOD 10' : 'MOD 16';

            ctx.fillStyle = pal.moduleFill;
            ctx.strokeStyle = pal.moduleStroke;
            this.roundRect(ctx, cx - 24, cy - 24, 48, 48, 5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = pal.moduleTitle;
            ctx.font = '700 9px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(modeStr, cx, cy - 10);

            ctx.fillStyle = pal.moduleValue || highColor;
            ctx.font = '700 14px monospace';
            ctx.fillText(`${cnt}`, cx, cy + 6);

            ctx.fillStyle = pal.moduleSub;
            ctx.font = '500 9px monospace';
            ctx.fillText(hexStr, cx, cy + 19);
            break;
          }

          case 'SHIFT_REG': {
            const bits = (comp.state.delayTimer > 0 && comp.state.committedBits) ? comp.state.committedBits : (comp.state.bits || [0, 0, 0, 0]);
            const bitStr = `${bits[3]}${bits[2]}${bits[1]}${bits[0]}`;
            const val = bits[3] * 8 + bits[2] * 4 + bits[1] * 2 + bits[0];

            ctx.fillStyle = pal.moduleFill;
            ctx.strokeStyle = pal.moduleStroke;
            this.roundRect(ctx, cx - 25, cy - 20, 50, 40, 5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = pal.moduleTitle;
            ctx.font = '600 8.5px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('SIPO 4B', cx, cy - 7);

            ctx.fillStyle = pal.moduleValue || highColor;
            ctx.font = '700 11px monospace';
            ctx.fillText(bitStr, cx, cy + 6);

            ctx.fillStyle = pal.moduleSub;
            ctx.font = '500 8.5px monospace';
            ctx.fillText(`0x${val.toString(16).toUpperCase()}`, cx, cy + 16);
            break;
          }

          case 'SR_FF':
          case 'D_FF':
          case 'JK_FF':
          case 'T_FF':
          case 'D_LATCH': {
            const q = (comp.state.delayTimer > 0 && comp.state.committedQ !== undefined) ? comp.state.committedQ : (comp.state.q ?? 0);
            const names = {
              SR_FF: 'SR-FF',
              D_FF: 'D-FF',
              JK_FF: 'JK-FF',
              T_FF: 'T-FF',
              D_LATCH: 'D-LATCH'
            };
            const ffName = names[type] || 'FF';

            ctx.fillStyle = pal.moduleFill;
            ctx.strokeStyle = pal.moduleStroke;
            this.roundRect(ctx, cx - 22, cy - 22, 44, 44, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = pal.moduleTitle;
            ctx.font = '700 9px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(ffName, cx, cy - 7);

            ctx.fillStyle = q === 1 ? (pal.moduleValue || highColor) : pal.textMuted;
            ctx.font = '700 13px monospace';
            ctx.fillText(`Q=${q}`, cx, cy + 8);

            ctx.fillStyle = pal.moduleSub;
            ctx.font = '500 8px monospace';
            const trigLabel = comp.params.trigger === 'falling' ? 'CLK: ↓' : (comp.params.trigger === 'transparent' ? 'STATIC' : 'CLK: ↑');
            ctx.fillText(type === 'D_LATCH' ? 'LEVEL' : trigLabel, cx, cy + 18);
            break;
          }

          case 'PROBE': {
            const isHigh = comp.inputs[0]?.value === 1;
            const probeColor = comp.params.color || '#00e676';

            ctx.fillStyle = probeColor;
            this.roundRect(ctx, x + 8, y + 7, 5, height - 14, 2);
            ctx.fill();

            ctx.fillStyle = pal.textLabel;
            ctx.font = '700 11px monospace';
            ctx.textAlign = 'left';
            const displayName = (comp.params.name || 'PRB').slice(0, 7);
            ctx.fillText(displayName, x + 17, cy + 4);

            ctx.fillStyle = isHigh ? highColor : pal.wireLow;
            ctx.font = '700 10px monospace';
            ctx.textAlign = 'right';
            ctx.fillText(isHigh ? '1' : '0', x + width - 7, cy + 3.5);
            break;
          }

          case 'CUSTOM_IC': {
            const isSel = this.selectedCompIds ? this.selectedCompIds.has(comp.id) : (this.selectedCompId === comp.id);
            ctx.fillStyle = pal.moduleFill || '#18202c';
            ctx.strokeStyle = isSel ? (this.accentColor || '#00b0ff') : (pal.chassisStroke || '#334155');
            ctx.lineWidth = isSel ? 2.2 : 1.6;
            this.roundRect(ctx, x, y, width, height, 4);
            ctx.fill();
            ctx.stroke();

            // IC orientation notch at top
            ctx.fillStyle = pal.leadLine || '#334155';
            ctx.beginPath();
            ctx.arc(cx, y + 2, 4, 0, Math.PI);
            ctx.fill();

            // Center Chip Label
            ctx.font = '700 11px Inter, sans-serif';
            ctx.fillStyle = isSel ? (this.accentColor || '#00b0ff') : (pal.textLabel || '#f8fafc');
            ctx.textAlign = 'center';
            ctx.fillText(comp.params?.label || 'IC', cx, cy + 4);
            break;
          }
        }
      }

      drawComponentPins(ctx, comp) {
        const isGateComp = this.isGate(comp.type);
        const pal = this.getThemePalette();

        const rBubble = 3.2;

        for (let i = 0; i < comp.inputs.length; i++) {
          const pin = comp.inputs[i];
          const px = comp.x + pin.relX;
          const py = comp.y + pin.relY;
          const isHovered =
            this.hoveredPin &&
            this.hoveredPin.compId === comp.id &&
            !this.hoveredPin.isOutput &&
            this.hoveredPin.pinIndex === i;
          const isInv = Boolean(comp.params.invertedInputs && comp.params.invertedInputs[i]);

          if (isHovered) {
            this.drawPinCircle(ctx, px, py, pin.value === 1, isHovered);
          }

          if (!isGateComp && isInv) {
            const bx = px - rBubble - 1;
            ctx.beginPath();
            ctx.arc(bx, py, rBubble, 0, Math.PI * 2);
            ctx.fillStyle = pal.bg || '#ffffff';
            ctx.fill();
            ctx.strokeStyle = isHovered ? '#00b0ff' : (pin.value === 1 ? (this.highSignalColor || '#00ff66') : (pal.gateStroke || pal.leadLine || '#808080'));
            ctx.lineWidth = pin.value === 1 ? 2 : 1.5;
            ctx.stroke();
          }

          if (pin.name === 'CLK' || pin.defaultName === 'CLK') {
            ctx.strokeStyle = pal.leadLine;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(comp.x + 1, py - 4);
            ctx.lineTo(comp.x + 6, py);
            ctx.lineTo(comp.x + 1, py + 4);
            ctx.stroke();
          }

          const hasCustomInLabel = pin.defaultName !== undefined && pin.name !== pin.defaultName;
          const drawDefaultInLabel = !isGateComp && !['SWITCH', 'BUTTON', 'CLOCK', 'CONST', 'INPUT_PIN', 'OUTPUT_PIN', 'LED', 'PROBE'].includes(comp.type);
          if (pin.name && (drawDefaultInLabel || hasCustomInLabel)) {
            ctx.fillStyle = pal.textLabel;
            ctx.font = '600 9px monospace';
            ctx.textAlign = 'left';
            if (isGateComp) {
              ctx.fillText(pin.name, comp.x + 6, py + 3);
            } else if (comp.type === 'LED' || comp.type === 'PROBE') {
              ctx.fillText(pin.name, px + 6, py - 7);
            } else {
              ctx.fillText(pin.name, px + 9, py + 3);
            }
          }
        }

        for (let i = 0; i < comp.outputs.length; i++) {
          const pin = comp.outputs[i];
          const px = comp.x + pin.relX;
          const py = comp.y + pin.relY;
          const isHovered =
            this.hoveredPin &&
            this.hoveredPin.compId === comp.id &&
            this.hoveredPin.isOutput &&
            this.hoveredPin.pinIndex === i;

          const isFF = ['SR_FF', 'D_FF', 'JK_FF', 'T_FF', 'D_LATCH'].includes(comp.type);
          const isNegatedQ = isFF && (pin.name === '!Q' || pin.defaultName === '!Q');
          const isInv = isFF ? (isNegatedQ || (i === 0 && Boolean(comp.params.invertedOutput))) : Boolean(comp.params.invertedOutput);

          if (isHovered) {
            this.drawPinCircle(ctx, px, py, pin.value === 1, isHovered);
          }

          if (!isGateComp && isInv) {
            const bx = px + rBubble + 1;
            ctx.beginPath();
            ctx.arc(bx, py, rBubble, 0, Math.PI * 2);
            ctx.fillStyle = pal.bg || '#ffffff';
            ctx.fill();
            ctx.strokeStyle = isHovered ? '#00b0ff' : (pin.value === 1 ? (this.highSignalColor || '#00ff66') : (pal.gateStroke || pal.leadLine || '#808080'));
            ctx.lineWidth = pin.value === 1 ? 2 : 1.5;
            ctx.stroke();
          }

          const hasCustomOutLabel = pin.defaultName !== undefined && pin.name !== pin.defaultName;
          const drawDefaultOutLabel = !isGateComp && !['SWITCH', 'BUTTON', 'CLOCK', 'CONST', 'INPUT_PIN', 'OUTPUT_PIN', 'LED', 'PROBE'].includes(comp.type);
          if (pin.name && (drawDefaultOutLabel || hasCustomOutLabel)) {
            ctx.fillStyle = pal.textLabel;
            ctx.font = '600 9px monospace';
            ctx.textAlign = 'right';
            const displayName = (isNegatedQ && pin.name === '!Q') ? 'Q̅' : pin.name;
            if (isGateComp) {
              ctx.fillText(displayName, comp.x + comp.width - 6, py + 3);
            } else if (['SWITCH', 'BUTTON', 'CLOCK', 'CONST'].includes(comp.type)) {
              ctx.fillText(displayName, px - 6, py - 7);
            } else {
              ctx.fillText(displayName, px - 9, py + 3);
            }
          }
        }
      }

      drawPinCircle(ctx, x, y, isHigh, isHovered) {
        ctx.save();
        ctx.beginPath();
        const r = isHovered ? 6 : 4.2;
        ctx.arc(x, y, r, 0, Math.PI * 2);

        const highColor = this.highSignalColor || '#00ff66';
        const highGlow = this.highSignalGlow || 'rgba(0, 255, 102, 0.7)';
        const pal = this.getThemePalette();
        const lowColor = this.lowSignalColor || pal.pinFill;

        if (isHovered) {
          ctx.fillStyle = '#00b0ff';
          ctx.shadowColor = '#00b0ff';
          ctx.shadowBlur = 8;
        } else if (isHigh) {
          ctx.fillStyle = highColor;
          ctx.shadowColor = highGlow;
          ctx.shadowBlur = (this.appTheme === 'java_swing' || this.appTheme === 'pitch_black') ? 0 : 6;
        } else {
          ctx.fillStyle = lowColor;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';

        ctx.lineWidth = 1.5;
        ctx.strokeStyle = isHovered ? '#ffffff' : (isHigh ? highColor : (this.lowSignalColor ? this.lowSignalColor : pal.pinStroke));
        ctx.stroke();
        ctx.restore();
      }

      roundRect(ctx, x, y, w, h, r) {
        if (!r || r <= 0) {
          ctx.beginPath();
          ctx.rect(x, y, w, h);
          ctx.closePath();
          return;
        }
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
      }
    }

    /** Opens an inline text input overlay to rename a probe directly in place. */
    function openInlineProbeRenameInput(container, box, probe, onCommit) {
      if (!container || !probe || typeof document.createElement !== 'function') return null;
      if (typeof container.querySelectorAll === 'function') {
        container.querySelectorAll('.probe-inline-rename-input').forEach(el => {
          if (typeof el._cancelInlineRename === 'function') el._cancelInlineRename();
          if (typeof el.remove === 'function') el.remove();
        });
      }
      const prevName = probe.name || 'PRB';
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'probe-inline-rename-input';
      input.value = prevName;
      input.maxLength = 50;
      input.style.left = `${Math.max(0, Math.round(box.x))}px`;
      input.style.top = `${Math.max(0, Math.round(box.y))}px`;
      input.style.width = `${Math.max(48, Math.round(box.w))}px`;
      input.style.height = `${Math.max(18, Math.round(box.h))}px`;
      if (box.fontSize) input.style.fontSize = box.fontSize;

      let finished = false;
      const cleanup = () => {
        if (typeof input.remove === 'function') input.remove();
        else if (container.removeChild) {
          try { container.removeChild(input); } catch (e) { /* ignore */ }
        }
      };
      const finish = (save) => {
        if (finished) return;
        finished = true;
        const val = save ? (String(input.value || '').trim().slice(0, 50) || 'PRB') : prevName;
        cleanup();
        if (save && typeof onCommit === 'function') {
          onCommit(val);
        }
      };
      input._cancelInlineRename = () => finish(false);

      input.addEventListener('keydown', (ke) => {
        if (ke && ke.stopPropagation) ke.stopPropagation();
        if (ke.key === 'Enter') {
          if (ke.preventDefault) ke.preventDefault();
          finish(true);
        } else if (ke.key === 'Escape') {
          if (ke.preventDefault) ke.preventDefault();
          finish(false);
        }
      });
      input.addEventListener('blur', () => finish(true));
      input.addEventListener('mousedown', (me) => { if (me && me.stopPropagation) me.stopPropagation(); });
      input.addEventListener('click', (ce) => { if (ce && ce.stopPropagation) ce.stopPropagation(); });

      container.appendChild(input);
      if (typeof input.focus === 'function') input.focus();
      if (typeof input.select === 'function') input.select();
      return input;
    }

    /**
     * Logic Analyzer / Timing Diagram Renderer
     */
    class LogicAnalyzerRenderer {
      constructor(canvas, circuit, ringBuffer, callbacks = {}) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.circuit = circuit;
        this.ringBuffer = ringBuffer;
        this.callbacks = callbacks;
        this.appTheme = 'modern';

        this.pixelsPerTick = 12;
        this.scrollRatio = 1.0;
        this.hoverX = null;
        this.hoverY = null;
        this.gutterWidth = 180;

        this.playheadOffset = null;
        this.isScrubbing = false;
        this.isPanningTimeline = false;
        this.panStartX = null;
        this.panStartScrollRatio = 0;
        this.scrubStartedInRuler = false;
        this.scrubOriginY = null;
        this.scrubOriginPixelsPerTick = 12;
        this.autoscrollTimer = null;
        this.loopRange = null; // { inOffset: number, outOffset: number, inTick: number, outTick: number }
        this.isLoopPlaying = false;
        this.loopInterval = null;
        this.activeBracketDrag = null; // 'in' | 'out' | null
        this.channelDrag = null; // { probeId, startIndex, startY, currentY, active }
        this._suppressNextClick = false;
        this.simFrequency = 10;

        this.setupEvents();
      }

      getProbeCurrentValue(probe) {
        if (!probe) return 0;
        if (probe.compId) {
          const comp = this.circuit && this.circuit.getComponent ? this.circuit.getComponent(probe.compId) : null;
          if (!comp) return 0;
          const value = comp.type === 'INPUT_PIN'
            ? (comp.outputs[0]?.value || 0)
            : (comp.getEffectiveInputValue ? comp.getEffectiveInputValue(0) : (comp.inputs[0]?.value || 0));
          return value ? 1 : 0;
        }
        const wire = this.circuit && this.circuit.getWire
          ? this.circuit.getWire(probe.wireId)
          : (this.circuit ? this.circuit.wires.find(w => w.id === probe.wireId) : null);
        return wire ? (wire.level ? 1 : 0) : 0;
      }

      getRowLayout(probeCount = null) {
        const count = probeCount !== null ? probeCount : (this.circuit ? this.circuit.getProbes().length : 0);
        const headerH = 22;
        const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
        const canvasH = (this.canvas ? this.canvas.height : 200) / dpr;
        const availH = Math.max(40, canvasH - headerH);
        const rowH = Math.max(26, Math.min(44, Math.floor(availH / (count || 1))));
        return { headerH, availH, rowH };
      }

      getChannelRowButtons(rowTop, rowH) {
        const btnY = rowTop + (rowH - 16) / 2;
        const renameH = Math.max(18, Math.min(22, rowH - 6));
        const renameY = rowTop + (rowH - renameH) / 2;
        return {
          rename: { x: 24, y: renameY, w: Math.max(44, this.gutterWidth - 102), h: renameH },
          up: { x: this.gutterWidth - 58, y: btnY, w: 16, h: 16 },
          down: { x: this.gutterWidth - 40, y: btnY, w: 16, h: 16 },
          remove: { x: this.gutterWidth - 22, y: btnY, w: 16, h: 16 }
        };
      }

      hitTestGutter(mx, my) {
        if (mx < 0 || mx > this.gutterWidth) return null;
        const probes = this.circuit.getProbes();
        if (!probes || probes.length === 0) return null;
        const { headerH, rowH } = this.getRowLayout(probes.length);
        if (my < headerH) return null;
        const pIdx = Math.floor((my - headerH) / rowH);
        if (pIdx < 0 || pIdx >= probes.length) return null;

        const probe = probes[pIdx];
        const rowTop = headerH + pIdx * rowH;
        const btns = this.getChannelRowButtons(rowTop, rowH);
        const inBox = (b) => mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h;

        if (inBox(btns.remove)) return { pIdx, probe, action: 'remove' };
        if (inBox(btns.up)) return { pIdx, probe, action: pIdx > 0 ? 'up' : 'disabled' };
        if (inBox(btns.down)) return { pIdx, probe, action: pIdx < probes.length - 1 ? 'down' : 'disabled' };
        if (inBox(btns.rename)) return { pIdx, probe, action: 'rename', box: btns.rename };
        return { pIdx, probe, action: 'row' };
      }

      startInlineRename(probe, box) {
        if (!probe || !box) return null;
        const container = this.canvas ? this.canvas.parentElement : null;
        return openInlineProbeRenameInput(container, box, probe, (nextName) => {
          probe.name = nextName;
          if (this.callbacks?.onRenameProbe) {
            this.callbacks.onRenameProbe(probe.id, nextName);
          } else {
            this.render();
          }
        });
      }

      moveProbe(probeId, targetIndex, commit = true) {
        const moved = this.circuit.moveProbe(probeId, targetIndex);
        if (!moved) return false;
        if (this.callbacks?.onMoveProbe) {
          this.callbacks.onMoveProbe(probeId, targetIndex, { commit });
        }
        this.render();
        return true;
      }

      startEdgeAutoScroll(direction) {
        if (this.autoscrollTimer) return;
        this.autoscrollTimer = setInterval(() => {
          if (!this.isScrubbing || !this.ringBuffer || this.ringBuffer.count === 0) {
            this.stopEdgeAutoScroll();
            return;
          }
          const totalSamples = this.ringBuffer.count;
          const plotW = Math.max(50, (this.canvas.width / (window.devicePixelRatio || 1)) - this.gutterWidth - 12);
          const visibleTicks = Math.max(1, Math.floor(plotW / this.pixelsPerTick));
          const maxStartOffset = Math.max(0, totalSamples - visibleTicks);

          if (direction > 0) {
            this.scrollRatio = Math.min(1.0, this.scrollRatio + 0.025);
          } else {
            this.scrollRatio = Math.max(0.0, this.scrollRatio - 0.025);
          }

          const scrollSlider = document.getElementById('slider-time-scroll');
          if (scrollSlider) scrollSlider.value = Math.round(this.scrollRatio * 100);

          const curStartOffset = Math.round(maxStartOffset * this.scrollRatio);
          const plotRight = this.gutterWidth + plotW;
          const clampedX = Math.max(this.gutterWidth, Math.min(plotRight, this.hoverX ?? plotRight));
          const relIdx = Math.floor((clampedX - this.gutterWidth) / this.pixelsPerTick);
          const targetOffset = Math.max(0, Math.min(totalSamples - 1, curStartOffset + relIdx));
          this.setPlayheadOffset(targetOffset);
          this.render();
        }, 30);
      }

      stopEdgeAutoScroll() {
        if (this.autoscrollTimer) {
          clearInterval(this.autoscrollTimer);
          this.autoscrollTimer = null;
        }
      }

      setupEvents() {
        const handleScrubMove = (clientX, clientY) => {
          const rect = this.canvas.getBoundingClientRect();
          this.hoverX = clientX - rect.left;
          this.hoverY = clientY - rect.top;

          const totalSamples = this.ringBuffer.count;
          if (totalSamples === 0) return;
          const plotW = Math.max(50, (this.canvas.width / (window.devicePixelRatio || 1)) - this.gutterWidth - 12);
          const visibleTicks = Math.max(1, Math.floor(plotW / this.pixelsPerTick));
          const maxStartOffset = Math.max(0, totalSamples - visibleTicks);

          if (this.activeBracketDrag === 'in' && this.loopRange) {
            if (this.hoverX < this.gutterWidth + 24 && maxStartOffset > 0) {
              const overDist = Math.max(1, (this.gutterWidth + 24) - this.hoverX);
              const step = Math.min(0.05, (overDist / 20) * 0.03);
              this.scrollRatio = Math.max(0.0, this.scrollRatio - step);
              const scrollSlider = document.getElementById('slider-time-scroll');
              if (scrollSlider) scrollSlider.value = Math.round(this.scrollRatio * 100);
            }
            const currentStartOffset = Math.round(maxStartOffset * this.scrollRatio);
            const relIdx = Math.round((this.hoverX - this.gutterWidth) / this.pixelsPerTick);
            const targetOffset = Math.max(0, Math.min(this.loopRange.outOffset - 1, currentStartOffset + relIdx));
            this.loopRange.inOffset = targetOffset;
            this.loopRange.inTick = this.ringBuffer.getTickAtOffset(targetOffset);
            this.canvas.style.cursor = 'ew-resize';
            this.updateLoopUi();
            this.render();
            return;
          } else if (this.activeBracketDrag === 'out' && this.loopRange) {
            const plotRight = this.gutterWidth + plotW;
            if (this.hoverX > plotRight - 24 && maxStartOffset > 0) {
              const overDist = Math.max(1, this.hoverX - (plotRight - 24));
              const step = Math.min(0.05, (overDist / 20) * 0.03);
              this.scrollRatio = Math.min(1.0, this.scrollRatio + step);
              const scrollSlider = document.getElementById('slider-time-scroll');
              if (scrollSlider) scrollSlider.value = Math.round(this.scrollRatio * 100);
            }
            const currentStartOffset = Math.round(maxStartOffset * this.scrollRatio);
            const relIdx = Math.round((this.hoverX - this.gutterWidth) / this.pixelsPerTick);
            const targetOffset = Math.min(totalSamples - 1, Math.max(this.loopRange.inOffset + 1, currentStartOffset + relIdx));
            this.loopRange.outOffset = targetOffset;
            this.loopRange.outTick = this.ringBuffer.getTickAtOffset(targetOffset);
            this.canvas.style.cursor = 'ew-resize';
            this.updateLoopUi();
            this.render();
            return;
          }

          if (this.isPanningTimeline && this.panStartX !== null) {
            const dx = clientX - this.panStartX;
            if (Math.abs(dx) > 3) {
              this.panHasMoved = true;
            }
            const deltaTicks = dx / this.pixelsPerTick;
            const deltaFrac = deltaTicks / Math.max(1, maxStartOffset);
            this.scrollRatio = Math.max(0.0, Math.min(1.0, this.panStartScrollRatio - deltaFrac));
            const scrollSlider = document.getElementById('slider-time-scroll');
            if (scrollSlider) scrollSlider.value = Math.round(this.scrollRatio * 100);
            this.canvas.style.cursor = 'grabbing';
            this.render();
            return;
          }

          // Direct smooth playhead navigation along the time axis (Tickstrahl)
          const plotRight = this.gutterWidth + plotW;
          if (this.hoverX < this.gutterWidth + 24 && maxStartOffset > 0) {
            const overDist = Math.max(1, (this.gutterWidth + 24) - this.hoverX);
            const step = Math.min(0.05, (overDist / 20) * 0.03);
            this.scrollRatio = Math.max(0.0, this.scrollRatio - step);
            const scrollSlider = document.getElementById('slider-time-scroll');
            if (scrollSlider) scrollSlider.value = Math.round(this.scrollRatio * 100);
          } else if (this.hoverX > plotRight - 24 && maxStartOffset > 0) {
            const overDist = Math.max(1, this.hoverX - (plotRight - 24));
            const step = Math.min(0.05, (overDist / 20) * 0.03);
            this.scrollRatio = Math.min(1.0, this.scrollRatio + step);
            const scrollSlider = document.getElementById('slider-time-scroll');
            if (scrollSlider) scrollSlider.value = Math.round(this.scrollRatio * 100);
          }

          const currentStartOffset = Math.round(maxStartOffset * this.scrollRatio);
          const clampedX = Math.max(this.gutterWidth, Math.min(plotRight, this.hoverX));
          const relIdx = Math.floor((clampedX - this.gutterWidth) / this.pixelsPerTick);
          const targetOffset = Math.max(0, Math.min(totalSamples - 1, currentStartOffset + relIdx));
          this.setPlayheadOffset(targetOffset);

          this.canvas.style.cursor = 'ew-resize';
          this.render();
        };

        const handleChannelDragMove = (clientY) => {
          if (!this.channelDrag) return;
          const rect = this.canvas.getBoundingClientRect();
          const my = clientY - rect.top;
          this.channelDrag.currentY = my;

          if (!this.channelDrag.active && Math.abs(my - this.channelDrag.startY) > 5) {
            this.channelDrag.active = true;
          }
          if (!this.channelDrag.active) return;

          const probes = this.circuit.getProbes();
          if (probes.length > 1) {
            const { headerH, rowH } = this.getRowLayout(probes.length);
            const targetIdx = Math.max(0, Math.min(probes.length - 1, Math.floor((my - headerH) / rowH)));
            const curIdx = probes.findIndex(p => p.id === this.channelDrag.probeId);
            if (curIdx !== -1 && curIdx !== targetIdx) {
              this.moveProbe(this.channelDrag.probeId, targetIdx, false);
            }
          }
          this.canvas.style.cursor = 'grabbing';
          this.render();
        };

        this.canvas.addEventListener('mousemove', (e) => {
          const rect = this.canvas.getBoundingClientRect();
          this.hoverX = e.clientX - rect.left;
          this.hoverY = e.clientY - rect.top;

          if (this.channelDrag) {
            handleChannelDragMove(e.clientY);
            return;
          }

          const totalSamples = this.ringBuffer.count;
          const plotW = Math.max(50, (this.canvas.width / (window.devicePixelRatio || 1)) - this.gutterWidth - 12);
          const visibleTicks = Math.max(1, Math.floor(plotW / this.pixelsPerTick));
          const maxStartOffset = Math.max(0, totalSamples - visibleTicks);
          const startOffset = Math.round(maxStartOffset * this.scrollRatio);

          if ((this.isScrubbing || this.isPanningTimeline || this.activeBracketDrag) && totalSamples > 0) {
            handleScrubMove(e.clientX, e.clientY);
            return;
          }

          const phX = (this.playheadOffset !== null && totalSamples > 0)
            ? this.gutterWidth + (this.playheadOffset - startOffset + 0.5) * this.pixelsPerTick
            : -999;
          const isNearPlayhead = Math.abs(this.hoverX - phX) <= 8;

          if (this.hoverX <= this.gutterWidth) {
            const hit = this.hitTestGutter(this.hoverX, this.hoverY);
            const probeCount = this.circuit.getProbes().length;
            if (hit && (hit.action === 'up' || hit.action === 'down' || hit.action === 'remove')) {
              this.canvas.style.cursor = 'pointer';
            } else if (hit && hit.action === 'rename') {
              this.canvas.style.cursor = 'text';
            } else if (hit && hit.action === 'disabled') {
              this.canvas.style.cursor = 'default';
            } else if (hit && hit.action === 'row' && probeCount > 1) {
              this.canvas.style.cursor = 'grab';
            } else {
              this.canvas.style.cursor = 'pointer';
            }
          } else if (isNearPlayhead) {
            this.canvas.style.cursor = 'ew-resize';
          } else if (this.hoverY <= 22 && this.loopRange) {
            const inX = this.gutterWidth + (this.loopRange.inOffset - startOffset) * this.pixelsPerTick;
            const outX = this.gutterWidth + (this.loopRange.outOffset - startOffset + 1) * this.pixelsPerTick;
            if (Math.abs(this.hoverX - inX) <= 8 || Math.abs(this.hoverX - outX) <= 8) {
              this.canvas.style.cursor = 'ew-resize';
            } else {
              this.canvas.style.cursor = 'ew-resize';
            }
          } else if (this.hoverY <= 22) {
            this.canvas.style.cursor = 'ew-resize';
          } else {
            this.canvas.style.cursor = 'grab';
          }
          this.render();
        });

        window.addEventListener('mousemove', (e) => {
          if (this.channelDrag) {
            handleChannelDragMove(e.clientY);
            return;
          }
          if ((this.isScrubbing || this.isPanningTimeline || this.activeBracketDrag) && this.ringBuffer.count > 0) {
            handleScrubMove(e.clientX, e.clientY);
          }
        });

        this.canvas.addEventListener('mousedown', (e) => {
          const rect = this.canvas.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          const my = e.clientY - rect.top;

          if (e.button === 0 && mx >= 0 && mx <= this.gutterWidth) {
            const hit = this.hitTestGutter(mx, my);
            if (hit && (hit.action === 'row' || hit.action === 'rename') && this.circuit.getProbes().length > 1) {
              this.channelDrag = {
                probeId: hit.probe.id,
                startIndex: hit.pIdx,
                startY: my,
                currentY: my,
                active: false
              };
            }
            return;
          }

          if (mx > this.gutterWidth) {
            const totalSamples = this.ringBuffer.count;
            if (totalSamples === 0) return;
            const plotW = Math.max(50, (this.canvas.width / (window.devicePixelRatio || 1)) - this.gutterWidth - 12);
            const visibleTicks = Math.max(1, Math.floor(plotW / this.pixelsPerTick));
            const maxStartOffset = Math.max(0, totalSamples - visibleTicks);
            const startOffset = Math.round(maxStartOffset * this.scrollRatio);

            // Middle click (button 1) or Shift + click pans the timeline view
            if (e.button === 1 || e.shiftKey) {
              e.preventDefault();
              this.isPanningTimeline = true;
              this.panStartX = e.clientX;
              this.panStartScrollRatio = this.scrollRatio;
              this.panHasMoved = false;
              this.canvas.style.cursor = 'grabbing';
              return;
            }

            if (e.button !== 0) return;

            if (my <= 22 && this.loopRange) {
              const inX = this.gutterWidth + (this.loopRange.inOffset - startOffset) * this.pixelsPerTick;
              const outX = this.gutterWidth + (this.loopRange.outOffset - startOffset + 1) * this.pixelsPerTick;
              if (Math.abs(mx - inX) <= 8) {
                this.activeBracketDrag = 'in';
                this.canvas.style.cursor = 'ew-resize';
                return;
              } else if (Math.abs(mx - outX) <= 8) {
                this.activeBracketDrag = 'out';
                this.canvas.style.cursor = 'ew-resize';
                return;
              }
            }

            if (this.isLoopPlaying) {
              this.stopLoopAnimation();
            }

            const phX = (this.playheadOffset !== null)
              ? this.gutterWidth + (this.playheadOffset - startOffset + 0.5) * this.pixelsPerTick
              : -999;
            const isNearPlayhead = Math.abs(mx - phX) <= 8;

            if (my <= 22 || isNearPlayhead) {
              this.isScrubbing = true;
              this.scrubStartedInRuler = true;
              const relIdx = Math.floor((mx - this.gutterWidth) / this.pixelsPerTick);
              const targetOffset = Math.max(0, Math.min(totalSamples - 1, startOffset + relIdx));
              this.setPlayheadOffset(targetOffset);
              this.canvas.style.cursor = 'ew-resize';
              this.render();
            } else {
              this.isPanningTimeline = true;
              this.panStartX = e.clientX;
              this.panStartScrollRatio = this.scrollRatio;
              this.panHasMoved = false;
              const relIdx = Math.floor((mx - this.gutterWidth) / this.pixelsPerTick);
              this.panClickTargetOffset = Math.max(0, Math.min(totalSamples - 1, startOffset + relIdx));
              this.canvas.style.cursor = 'grabbing';
            }
          }
        });

        window.addEventListener('mouseup', () => {
          const hadActive = Boolean(this.channelDrag || this.isScrubbing || this.isPanningTimeline || this.activeBracketDrag || this.autoscrollTimer);
          if (!hadActive) return;
          if (this.channelDrag) {
            const wasActive = this.channelDrag.active;
            const draggedId = this.channelDrag.probeId;
            const startIdx = this.channelDrag.startIndex;
            const finalIdx = this.circuit.getProbes().findIndex(p => p.id === draggedId);
            this.channelDrag = null;
            if (wasActive) {
              this._suppressNextClick = true;
              if (finalIdx !== -1 && finalIdx !== startIdx && this.callbacks?.onMoveProbeComplete) {
                this.callbacks.onMoveProbeComplete(draggedId, finalIdx);
              }
            }
            this.canvas.style.cursor = 'default';
          }
          if (this.isPanningTimeline && !this.panHasMoved && this.panClickTargetOffset !== undefined) {
            this.setPlayheadOffset(this.panClickTargetOffset);
          }
          this.isScrubbing = false;
          this.isPanningTimeline = false;
          this.panStartX = null;
          this.panHasMoved = false;
          this.panClickTargetOffset = undefined;
          this.activeBracketDrag = null;
          this.scrubStartedInRuler = false;
          this.scrubOriginY = null;
          this.stopEdgeAutoScroll();
          this.render();
        });

        this.canvas.addEventListener('mouseleave', () => {
          if (!this.isScrubbing && !this.activeBracketDrag && !this.channelDrag) {
            this.hoverX = null;
            this.hoverY = null;
            this.canvas.style.cursor = 'default';
            this.render();
          }
        });

        this.canvas.addEventListener('click', (e) => {
          if (this._suppressNextClick) {
            this._suppressNextClick = false;
            return;
          }
          const rect = this.canvas.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          const my = e.clientY - rect.top;

          const hit = this.hitTestGutter(mx, my);
          if (!hit) return;

          if (hit.action === 'remove') {
            if (this.callbacks?.onRemoveProbe) {
              this.callbacks.onRemoveProbe(hit.probe.id);
            }
          } else if (hit.action === 'up') {
            this.moveProbe(hit.probe.id, hit.pIdx - 1, true);
          } else if (hit.action === 'down') {
            this.moveProbe(hit.probe.id, hit.pIdx + 1, true);
          } else if (hit.action === 'rename') {
            if (this.callbacks?.onSelectProbe) {
              this.callbacks.onSelectProbe(hit.probe.id);
            }
            this.startInlineRename(hit.probe, hit.box);
          } else if (hit.action === 'row') {
            if (this.callbacks?.onSelectProbe) {
              this.callbacks.onSelectProbe(hit.probe.id);
            }
          }
        });

        this.canvas.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          const rect = this.canvas.getBoundingClientRect();
          const my = e.clientY - rect.top;

          const probes = this.circuit.getProbes();
          const { headerH, rowH } = this.getRowLayout(probes.length);

          for (let pIdx = 0; pIdx < probes.length; pIdx++) {
            const probe = probes[pIdx];
            const rowTop = headerH + pIdx * rowH;
            if (my >= rowTop && my < rowTop + rowH) {
              if (this.callbacks?.onContextMenu) {
                this.callbacks.onContextMenu(e.clientX, e.clientY, probe);
              }
              return;
            }
          }
        });

        this.canvas.addEventListener('wheel', (e) => {
          e.preventDefault();
          if (e.ctrlKey || e.shiftKey || (this.hoverY !== null && this.hoverY <= 22)) {
            const zoomIn = e.deltaY < 0;
            const subSteps = [0.1, 0.25, 0.5, 1, 2, 4];
            if (this.pixelsPerTick < 4 || (this.pixelsPerTick === 4 && !zoomIn)) {
              let bestIdx = 0;
              for (let k = 0; k < subSteps.length; k++) {
                if (Math.abs(subSteps[k] - this.pixelsPerTick) < Math.abs(subSteps[bestIdx] - this.pixelsPerTick)) {
                  bestIdx = k;
                }
              }
              const nextIdx = Math.max(0, Math.min(subSteps.length - 1, bestIdx + (zoomIn ? 1 : -1)));
              this.pixelsPerTick = subSteps[nextIdx];
            } else {
              const delta = zoomIn ? 2 : -2;
              this.pixelsPerTick = Math.max(4, Math.min(32, Math.round(this.pixelsPerTick) + delta));
            }
            const zoomSlider = document.getElementById('slider-time-zoom');
            const zoomLabel = document.getElementById('label-time-zoom');
            if (zoomSlider) zoomSlider.value = String(Math.max(0.25, this.pixelsPerTick));
            if (zoomLabel) {
              const fmt = this.pixelsPerTick < 1 ? this.pixelsPerTick.toFixed(2) : String(Math.round(this.pixelsPerTick * 100) / 100);
              zoomLabel.textContent = `${fmt} px/T`;
            }
          } else {
            const step = e.deltaY > 0 ? 0.06 : -0.06;
            this.scrollRatio = Math.max(0, Math.min(1, this.scrollRatio + step));
            const scrollSlider = document.getElementById('slider-time-scroll');
            if (scrollSlider) scrollSlider.value = Math.round(this.scrollRatio * 100);
          }
          this.render();
        }, { passive: false });

        window.addEventListener('keydown', (e) => {
          const activeTag = document.activeElement ? document.activeElement.tagName : '';
          if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;

          if (this.hoverX !== null && this.hoverX >= this.gutterWidth) {
            if (e.key.toLowerCase() === 'i') {
              this.setInPoint();
              e.preventDefault();
            } else if (e.key.toLowerCase() === 'o') {
              this.setOutPoint();
              e.preventDefault();
            } else if (e.key.toLowerCase() === 'l') {
              this.toggleLoopAnimation();
              e.preventDefault();
            }
          }

          if (this.hoverX !== null || this.playheadOffset !== null) {
            if (e.key === 'ArrowLeft' && (this.hoverX !== null || document.activeElement === this.canvas)) {
              this.stepPlayhead(-1);
              e.preventDefault();
            } else if (e.key === 'ArrowRight' && (this.hoverX !== null || document.activeElement === this.canvas)) {
              this.stepPlayhead(1);
              e.preventDefault();
            }
          }
        });
      }

      setPlayheadOffset(offset) {
        this.playheadOffset = offset;
        this.updateLoopUi();
        if (this.callbacks?.onPlayheadChange) {
          this.callbacks.onPlayheadChange(offset);
        }
      }

      stepPlayhead(delta) {
        const total = this.ringBuffer.count;
        if (total === 0) return false;

        let current = this.playheadOffset;
        if (current === null) {
          current = total - 1;
        }

        const target = current + delta;
        if (target < 0) {
          this.setPlayheadOffset(0);
          this.ensurePlayheadVisible();
          this.render();
          return false;
        }

        if (target >= total) {
          if (delta > 0 && this.callbacks?.onStepForwardAtEnd) {
            const stepped = this.callbacks.onStepForwardAtEnd();
            if (stepped) {
              this.setPlayheadOffset(this.ringBuffer.count - 1);
              this.ensurePlayheadVisible();
              this.render();
              return true;
            }
          }
          this.setPlayheadOffset(total - 1);
          this.ensurePlayheadVisible();
          this.render();
          return false;
        }

        this.setPlayheadOffset(target);
        this.ensurePlayheadVisible();
        this.render();
        return true;
      }

      ensurePlayheadVisible() {
        if (this.playheadOffset === null || this.ringBuffer.count === 0) return;
        const dpr = window.devicePixelRatio || 1;
        const plotW = Math.max(50, (this.canvas.width / dpr) - this.gutterWidth - 12);
        const visibleTicks = Math.max(1, Math.floor(plotW / this.pixelsPerTick));
        const maxStartOffset = Math.max(0, this.ringBuffer.count - visibleTicks);
        if (maxStartOffset === 0) {
          this.scrollRatio = 1.0;
          return;
        }

        const currentStart = Math.round(maxStartOffset * this.scrollRatio);
        const currentEnd = currentStart + visibleTicks;

        if (this.playheadOffset < currentStart) {
          this.scrollRatio = Math.max(0, Math.min(1, this.playheadOffset / maxStartOffset));
        } else if (this.playheadOffset >= currentEnd - 1) {
          const targetStart = Math.max(0, this.playheadOffset - visibleTicks + 2);
          this.scrollRatio = Math.max(0, Math.min(1, targetStart / maxStartOffset));
        }

        const scrollSlider = document.getElementById('slider-time-scroll');
        if (scrollSlider) scrollSlider.value = Math.round(this.scrollRatio * 100);
      }

      setInPoint(offset = null) {
        const total = this.ringBuffer.count;
        if (total === 0) return;
        const target = offset !== null ? offset : (this.playheadOffset !== null ? this.playheadOffset : this.getHoveredOffset());
        const effective = Math.max(0, Math.min(total - 1, target !== null ? target : total - 1));
        const inTick = this.ringBuffer.getTickAtOffset(effective);

        let outOffset = this.loopRange ? Math.min(total - 1, this.loopRange.outOffset) : Math.min(total - 1, effective + (this.simFrequency || 10));
        let outTick = this.loopRange ? (this.loopRange.outTick ?? this.ringBuffer.getTickAtOffset(outOffset)) : (inTick + (this.simFrequency || 10));

        if (effective >= outOffset) {
          outOffset = Math.min(total - 1, effective + 1);
          outTick = this.ringBuffer.getTickAtOffset(outOffset);
        }

        const clampedIn = total <= 1 ? 0 : Math.max(0, Math.min(effective, outOffset - 1));
        this.loopRange = {
          inOffset: clampedIn,
          outOffset: outOffset,
          inTick: this.ringBuffer.getTickAtOffset(clampedIn),
          outTick: outTick
        };
        this.updateLoopUi();
        this.render();
        if (this.callbacks?.onLoopStateChange) this.callbacks.onLoopStateChange();
      }

      setOutPoint(offset = null) {
        const total = this.ringBuffer.count;
        if (total === 0) return;
        const target = offset !== null ? offset : (this.playheadOffset !== null ? this.playheadOffset : this.getHoveredOffset());
        const effective = Math.max(0, Math.min(total - 1, target !== null ? target : total - 1));
        const outTick = this.ringBuffer.getTickAtOffset(effective);

        let inOffset = this.loopRange ? Math.max(0, Math.min(total - 1, this.loopRange.inOffset)) : Math.max(0, effective - (this.simFrequency || 10));
        let inTick = this.loopRange ? (this.loopRange.inTick ?? this.ringBuffer.getTickAtOffset(inOffset)) : Math.max(0, outTick - (this.simFrequency || 10));

        if (effective <= inOffset) {
          inOffset = Math.max(0, effective - 1);
          inTick = this.ringBuffer.getTickAtOffset(inOffset);
        }

        const clampedOut = total <= 1 ? 0 : Math.min(total - 1, Math.max(inOffset + 1, effective));
        this.loopRange = {
          inOffset: inOffset,
          outOffset: clampedOut,
          inTick: inTick,
          outTick: this.ringBuffer.getTickAtOffset(clampedOut)
        };
        this.updateLoopUi();
        this.render();
        if (this.callbacks?.onLoopStateChange) this.callbacks.onLoopStateChange();
      }

      clearLoopRange() {
        this.stopLoopAnimation();
        this.loopRange = null;
        this.updateLoopUi();
        this.render();
        if (this.callbacks?.onLoopStateChange) this.callbacks.onLoopStateChange();
      }

      toggleLoopAnimation() {
        if (this.isLoopPlaying) {
          this.stopLoopAnimation();
        } else {
          this.startLoopAnimation();
        }
      }

      startLoopAnimation() {
        const total = this.ringBuffer.count;
        if (total === 0) return;

        if (!this.loopRange) {
          const inOff = Math.max(0, total - (this.simFrequency || 10));
          const out = total - 1;
          this.loopRange = {
            inOffset: inOff,
            outOffset: out,
            inTick: this.ringBuffer.getTickAtOffset(inOff),
            outTick: this.ringBuffer.getTickAtOffset(out)
          };
        }

        this.isLoopPlaying = true;
        this.playheadOffset = this.loopRange.inOffset;
        this.updateLoopUi();
        if (this.callbacks?.onLoopStateChange) this.callbacks.onLoopStateChange();

        const btnLoop = document.getElementById('btn-analyzer-loop');
        if (btnLoop) btnLoop.classList.add('active');
        const loopText = document.getElementById('analyzer-loop-text');
        if (loopText) loopText.textContent = 'Pause Loop';

        if (this.loopInterval) clearInterval(this.loopInterval);
        const loopTickMs = Math.max(10, Math.round(1000 / (this.simFrequency || 10)));
        this.loopInterval = setInterval(() => {
          if (!this.loopRange || this.ringBuffer.count === 0) {
            this.stopLoopAnimation();
            return;
          }
          this.playheadOffset++;
          if (this.playheadOffset > this.loopRange.outOffset) {
            this.playheadOffset = this.loopRange.inOffset;
          }
          if (this.callbacks?.onPlayheadChange) {
            this.callbacks.onPlayheadChange(this.playheadOffset);
          }
          this.render();
        }, loopTickMs);
      }

      stopLoopAnimation() {
        this.isLoopPlaying = false;
        if (this.loopInterval) {
          clearInterval(this.loopInterval);
          this.loopInterval = null;
        }
        const btnLoop = document.getElementById('btn-analyzer-loop');
        if (btnLoop) btnLoop.classList.remove('active');
        const loopText = document.getElementById('analyzer-loop-text');
        if (loopText) loopText.textContent = 'Loop Play';
        this.updateLoopUi();
        if (this.callbacks?.onLoopStateChange) this.callbacks.onLoopStateChange();
      }

      setSimulationFrequency(freq) {
        const oldFreq = this.simFrequency || 10;
        const newFreq = Math.max(1, Math.min(60, parseInt(freq, 10) || 10));
        this.simFrequency = newFreq;

        const speedBadge = document.getElementById('analyzer-speed-badge');
        if (speedBadge) {
          speedBadge.textContent = `${newFreq} Hz (${Math.round(1000 / newFreq)} ms)`;
        }

        if (this.loopRange && this.ringBuffer && this.ringBuffer.count > 0 && oldFreq !== newFreq) {
          const inOffset = Math.max(0, Math.min(this.ringBuffer.count - 1, this.loopRange.inOffset));
          const oldSpan = Math.max(1, this.loopRange.outOffset - inOffset);
          const maxSpan = Math.max(0, this.ringBuffer.count - 1 - inOffset);
          const scaledSpan = maxSpan === 0 ? 0 : Math.max(1, Math.min(maxSpan, Math.round(oldSpan * (newFreq / oldFreq))));
          this.loopRange.inOffset = inOffset;
          this.loopRange.outOffset = inOffset + scaledSpan;
          this.loopRange.inTick = this.ringBuffer.getTickAtOffset(this.loopRange.inOffset);
          this.loopRange.outTick = this.ringBuffer.getTickAtOffset(this.loopRange.outOffset);
        }

        if (this.isLoopPlaying) {
          if (this.loopInterval) clearInterval(this.loopInterval);
          const loopTickMs = Math.max(10, Math.round(1000 / newFreq));
          this.loopInterval = setInterval(() => {
            if (!this.loopRange || this.ringBuffer.count === 0) {
              this.stopLoopAnimation();
              return;
            }
            this.playheadOffset++;
            if (this.playheadOffset > this.loopRange.outOffset) {
              this.playheadOffset = this.loopRange.inOffset;
            }
            if (this.callbacks?.onPlayheadChange) {
              this.callbacks.onPlayheadChange(this.playheadOffset);
            }
            this.render();
          }, loopTickMs);
        }

        this.updateLoopUi();
        this.render();
      }

      getOffsetForTick(tick) {
        const count = this.ringBuffer ? this.ringBuffer.count : 0;
        if (count === 0) return 0;
        const firstTick = this.ringBuffer.getTickAtOffset(0);
        const lastTick = this.ringBuffer.getTickAtOffset(count - 1);
        if (lastTick - firstTick === count - 1) {
          return Math.max(0, Math.min(count - 1, tick - firstTick));
        }
        let low = 0;
        let high = count - 1;
        while (low <= high) {
          const mid = (low + high) >> 1;
          const t = this.ringBuffer.getTickAtOffset(mid);
          if (t === tick) return mid;
          if (t < tick) low = mid + 1;
          else high = mid - 1;
        }
        return Math.max(0, Math.min(count - 1, low));
      }

      syncLoopRange() {
        if (!this.loopRange || !this.ringBuffer || this.ringBuffer.count === 0) return;
        if (this.activeBracketDrag) return;

        const total = this.ringBuffer.count;
        const oldestTick = this.ringBuffer.getTickAtOffset(0);
        const newestTick = this.ringBuffer.getTickAtOffset(total - 1);

        if (this.loopRange.inTick !== undefined && this.loopRange.outTick !== undefined) {
          if (this.loopRange.inTick >= oldestTick && this.loopRange.inTick <= newestTick) {
            this.loopRange.inOffset = this.getOffsetForTick(this.loopRange.inTick);
          } else if (this.loopRange.inTick < oldestTick) {
            this.loopRange.inOffset = 0;
          }

          if (this.loopRange.outTick >= oldestTick && this.loopRange.outTick <= newestTick) {
            this.loopRange.outOffset = this.getOffsetForTick(this.loopRange.outTick);
          } else if (this.loopRange.outTick > newestTick) {
            this.loopRange.outOffset = total - 1;
          }
        }
      }

      updateLoopUi() {
        const speedBadge = document.getElementById('analyzer-speed-badge');
        const freq = this.simFrequency || 10;
        const tickMs = Math.round(1000 / freq);
        if (speedBadge) {
          speedBadge.textContent = `${freq} Hz (${tickMs} ms)`;
        }

        const badge = document.getElementById('analyzer-playhead-info');
        if (!badge) return;

        const totalSamples = this.ringBuffer ? this.ringBuffer.count : 0;
        if (totalSamples === 0) {
          this.playheadOffset = null;
        } else if (this.playheadOffset !== null && this.playheadOffset >= totalSamples) {
          this.playheadOffset = totalSamples - 1;
        }
        const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
        const plotW = Math.max(50, ((this.canvas ? this.canvas.width : 1200) / dpr) - this.gutterWidth - 12);
        const visibleTicks = Math.max(1, Math.floor(plotW / this.pixelsPerTick));
        const maxStartOffset = Math.max(0, totalSamples - visibleTicks);
        const startOffset = Math.round(maxStartOffset * this.scrollRatio);
        const endOffset = Math.min(totalSamples, startOffset + visibleTicks);

        const parts = [];
        if (this.playheadOffset !== null && totalSamples > 0) {
          const tick = this.ringBuffer.getTickAtOffset(this.playheadOffset);
          parts.push(`Playhead: t = ${tick}`);
        }
        if (totalSamples > 0) {
          const tStart = this.ringBuffer.getTickAtOffset(startOffset);
          const tEnd = this.ringBuffer.getTickAtOffset(Math.max(0, endOffset - 1));
          parts.push(`Zeitrahmen: ${tStart}..${tEnd} (${endOffset - startOffset} Ticks)`);
        }
        if (this.loopRange && totalSamples > 0) {
          const tIn = this.ringBuffer.getTickAtOffset(this.loopRange.inOffset);
          const tOut = this.ringBuffer.getTickAtOffset(this.loopRange.outOffset);
          const span = Math.max(1, tOut - tIn);
          const ms = Math.round((span / freq) * 1000);
          parts.push(`Klammern: t = ${tIn}..${tOut} (${span} T | ${ms} ms)`);
        }
        badge.textContent = parts.join(' | ');
      }

      getHoveredOffset() {
        if (this.hoverX === null || this.hoverX < this.gutterWidth || this.ringBuffer.count === 0) return null;
        const plotW = Math.max(50, (this.canvas.width / (window.devicePixelRatio || 1)) - this.gutterWidth - 12);
        const visibleTicks = Math.max(1, Math.floor(plotW / this.pixelsPerTick));
        const maxStartOffset = Math.max(0, this.ringBuffer.count - visibleTicks);
        const startOffset = Math.round(maxStartOffset * this.scrollRatio);
        const relIdx = Math.floor((this.hoverX - this.gutterWidth) / this.pixelsPerTick);
        const candidate = startOffset + relIdx;
        return (candidate >= 0 && candidate < this.ringBuffer.count) ? candidate : null;
      }

      roundRect(ctx, x, y, w, h, r = 4) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
      }

      resize() {
        const parent = this.canvas && this.canvas.parentElement;
        const rect = parent ? parent.getBoundingClientRect() : { width: 1200, height: 800 };
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        this.canvas.height = Math.max(1, Math.floor(rect.height * dpr));
        if (!this._initialCenterDone) {
          const w = this.canvas.width / dpr;
          const h = this.canvas.height / dpr;
          this.panX = Math.round(w / 2);
          this.panY = Math.round(h / 2);
          this._initialCenterDone = true;
        }
        this.render();
      }

      render() {
        const ctx = this.ctx;
        const dpr = window.devicePixelRatio || 1;
        const width = this.canvas.width / dpr;
        const height = this.canvas.height / dpr;

        ctx.save();
        ctx.scale(dpr, dpr);

        const isLight = this.appTheme === 'java_swing' || this.appTheme === 'light_cad';
        const isOled = this.appTheme === 'pitch_black';
        const isBlue = this.appTheme === 'blueprint';
        const bgColor = isLight ? (this.appTheme === 'java_swing' ? '#ffffff' : '#f8fafc') : (isOled ? '#000000' : (isBlue ? '#071527' : '#10141d'));
        const headerBg = isLight ? (this.appTheme === 'java_swing' ? '#ece9d8' : '#e2e8f0') : (isOled ? '#09090b' : (isBlue ? '#0b1d3a' : '#161d2a'));
        const gutterBg = isLight ? (this.appTheme === 'java_swing' ? '#ece9d8' : '#ffffff') : (isOled ? '#09090b' : (isBlue ? '#0b1d3a' : '#131822'));
        const textColor = isLight ? '#0f172a' : (isBlue ? '#93c5fd' : '#94a3b8');
        const gutterTextColor = isLight ? '#0f172a' : (isBlue ? '#e0f2fe' : '#f1f5f9');
        const gridBorder = isLight ? '#cbd5e1' : (isOled ? '#27272a' : (isBlue ? '#1e3a66' : '#253144'));
        const rowDivider = isLight ? (this.appTheme === 'java_swing' ? '#d4d0c8' : '#e2e8f0') : (isOled ? '#18181b' : (isBlue ? '#143261' : '#1e2638'));
        const tickDividerMajor = isLight ? '#cbd5e1' : (isOled ? '#27272a' : (isBlue ? '#1e3a66' : '#2c3b54'));
        const tickDividerMinor = isLight ? '#f1f5f9' : (isOled ? '#121215' : (isBlue ? '#10243e' : '#1a2233'));
        const tickLabelColor = isLight ? '#475569' : (isBlue ? '#60a5fa' : '#8294ad');

        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);

        this.syncLoopRange();
        this.updateLoopUi();

        const probes = this.circuit.getProbes();
        const countLabel = document.getElementById('analyzer-probe-count');
        if (countLabel) {
          const chStr = probes.length === 1 ? '1 Kanal' : `${probes.length} Kanäle`;
          countLabel.textContent = `(${chStr})`;
        }

        if (probes.length === 0) {
          ctx.fillStyle = textColor;
          ctx.font = '12px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            'Bringe Messpunkte (Probes) an Leitungen an, um deren digitale Signalverläufe hier aufzuzeichnen.',
            width / 2,
            height / 2
          );
          ctx.restore();
          return;
        }

        const headerH = 22;
        const availH = Math.max(40, height - headerH);
        const rowH = Math.max(26, Math.min(44, Math.floor(availH / probes.length)));
        const plotW = Math.max(50, width - this.gutterWidth - 12);
        const totalSamples = this.ringBuffer.count;
        const visibleTicks = Math.max(1, Math.floor(plotW / this.pixelsPerTick));

        const maxStartOffset = Math.max(0, totalSamples - visibleTicks);
        let startOffset;
        if (this.loopRange && totalSamples > 0 && this.isLoopPlaying) {
          const bracketCenter = (this.loopRange.inOffset + this.loopRange.outOffset) / 2;
          const targetStart = Math.round(bracketCenter - visibleTicks / 2);
          startOffset = Math.max(0, Math.min(maxStartOffset, targetStart));
        } else {
          startOffset = Math.round(maxStartOffset * this.scrollRatio);
        }
        const endOffset = Math.min(totalSamples, startOffset + visibleTicks);

        ctx.fillStyle = headerBg;
        ctx.fillRect(0, 0, width, headerH);

        ctx.strokeStyle = gridBorder;
        ctx.beginPath();
        ctx.moveTo(0, headerH);
        ctx.lineTo(width, headerH);
        ctx.stroke();

        ctx.fillStyle = textColor;
        ctx.font = '600 10px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(I18N.phrase('KANAL'), 10, 14);

        if (this.loopRange && totalSamples > 0) {
          const inX = this.gutterWidth + (this.loopRange.inOffset - startOffset) * this.pixelsPerTick;
          const outX = this.gutterWidth + (this.loopRange.outOffset - startOffset + 1) * this.pixelsPerTick;
          const bandX = Math.max(this.gutterWidth, inX);
          const bandW = Math.max(0, Math.min(width, outX) - bandX);

          if (bandW > 0) {
            ctx.save();
            ctx.fillStyle = 'rgba(0, 230, 118, 0.08)';
            ctx.fillRect(bandX, headerH, bandW, height - headerH);
            ctx.fillStyle = 'rgba(0, 230, 118, 0.45)';
            ctx.fillRect(bandX, headerH - 3, bandW, 3);
            ctx.restore();
          }
        }

        const ppt = this.pixelsPerTick;
        const labelInterval = ppt >= 18 ? 2 : (ppt >= 10 ? 5 : (ppt >= 4 ? 10 : (ppt >= 2 ? 25 : (ppt >= 1 ? 50 : (ppt >= 0.5 ? 100 : (ppt >= 0.2 ? 250 : 500))))));
        const drawMinorGrid = ppt >= 4;
        if (drawMinorGrid) {
          for (let i = 0; i <= visibleTicks; i++) {
            const offset = startOffset + i;
            const x = this.gutterWidth + i * ppt;
            if (x > width) break;

            const tickNum = offset < totalSamples
              ? this.ringBuffer.getTickAtOffset(offset)
              : (totalSamples > 0 ? this.ringBuffer.getTickAtOffset(totalSamples - 1) + (offset - totalSamples + 1) : i + 1);

            const isMajor = (tickNum % labelInterval) === 0;
            ctx.strokeStyle = isMajor ? tickDividerMajor : tickDividerMinor;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x, headerH);
            ctx.lineTo(x, height);
            ctx.stroke();

            if (isMajor && offset < totalSamples) {
              ctx.fillStyle = tickLabelColor;
              ctx.font = '9.5px monospace';
              ctx.textAlign = 'center';
              ctx.fillText(`${tickNum}`, x, 14);
            }
          }
        } else {
          const baseTick = totalSamples > 0 ? this.ringBuffer.getTickAtOffset(startOffset) : 1;
          const firstMod = baseTick % labelInterval;
          let stepIdx = firstMod === 0 ? 0 : (labelInterval - firstMod);
          while (stepIdx <= visibleTicks) {
            const offset = startOffset + stepIdx;
            const x = this.gutterWidth + stepIdx * ppt;
            if (x > width) break;
            const tickNum = offset < totalSamples
              ? this.ringBuffer.getTickAtOffset(offset)
              : (totalSamples > 0 ? this.ringBuffer.getTickAtOffset(totalSamples - 1) + (offset - totalSamples + 1) : stepIdx + 1);
            ctx.strokeStyle = tickDividerMajor;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x, headerH);
            ctx.lineTo(x, height);
            ctx.stroke();
            if (offset < totalSamples) {
              ctx.fillStyle = tickLabelColor;
              ctx.font = '9.5px monospace';
              ctx.textAlign = 'center';
              ctx.fillText(`${tickNum}`, x, 14);
            }
            stepIdx += labelInterval;
          }
        }

        if (this.loopRange && totalSamples > 0) {
          const inX = this.gutterWidth + (this.loopRange.inOffset - startOffset) * this.pixelsPerTick;
          const outX = this.gutterWidth + (this.loopRange.outOffset - startOffset + 1) * this.pixelsPerTick;

          if (inX >= this.gutterWidth && inX <= width) {
            ctx.fillStyle = '#ffd600';
            ctx.fillRect(inX - 1, 2, 3, headerH - 4);
            ctx.fillRect(inX, 2, 7, 3);
            ctx.fillRect(inX, headerH - 5, 7, 3);
            ctx.strokeStyle = 'rgba(255, 214, 0, 0.5)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(inX, headerH);
            ctx.lineTo(inX, height);
            ctx.stroke();
          }

          if (outX >= this.gutterWidth && outX <= width) {
            ctx.fillStyle = '#00b0ff';
            ctx.fillRect(outX - 2, 2, 3, headerH - 4);
            ctx.fillRect(outX - 8, 2, 7, 3);
            ctx.fillRect(outX - 8, headerH - 5, 7, 3);
            ctx.strokeStyle = 'rgba(0, 176, 255, 0.5)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(outX, headerH);
            ctx.lineTo(outX, height);
            ctx.stroke();
          }
        }

        const hoveredOffset = this.getHoveredOffset();

        const hoverBgColor = isLight ? (this.appTheme === 'java_swing' ? '#0a246a' : '#3b82f6') : '#3b82f6';
        const btnNormalColor = isLight ? '#475569' : '#94a3b8';
        const btnDisabledColor = isLight ? '#b8b4a8' : '#334155';
        const dragTint = isLight ? 'rgba(37, 99, 235, 0.10)' : 'rgba(59, 130, 246, 0.14)';

        for (let pIdx = 0; pIdx < probes.length; pIdx++) {
          const probe = probes[pIdx];
          const rowTop = headerH + pIdx * rowH;
          if (rowTop + 8 > height) break;

          const isDraggedRow = Boolean(this.channelDrag?.active && this.channelDrag.probeId === probe.id);
          const highY = rowTop + 6;
          const lowY = rowTop + rowH - 6;
          const color = probe.color || probe.params?.color || '#00e676';
          const probeName = probe.name || probe.params?.name || 'PRB';

          if (isDraggedRow) {
            ctx.fillStyle = dragTint;
            ctx.fillRect(this.gutterWidth, rowTop, width - this.gutterWidth, rowH - 1);
          }

          ctx.strokeStyle = rowDivider;
          ctx.beginPath();
          ctx.moveTo(0, rowTop + rowH);
          ctx.lineTo(width, rowTop + rowH);
          ctx.stroke();

          if (endOffset > startOffset) {
            ctx.save();
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            const fillH = lowY - highY;

            if (ppt >= 1.5 || typeof this.ringBuffer.getRangeSummary !== 'function') {
              ctx.beginPath();
              let prevVal = this.ringBuffer.getValueAtOffset(probe.id, startOffset);
              let prevY = prevVal === 1 ? highY : lowY;
              ctx.moveTo(this.gutterWidth, prevY);
              let runStart = prevVal === 1 ? 0 : -1;
              const highRuns = [];

              for (let offset = startOffset + 1; offset < endOffset; offset++) {
                const i = offset - startOffset;
                const val = this.ringBuffer.getValueAtOffset(probe.id, offset);
                if (val !== prevVal) {
                  const xEdge = this.gutterWidth + i * ppt;
                  ctx.lineTo(xEdge, prevY);
                  prevY = val === 1 ? highY : lowY;
                  ctx.lineTo(xEdge, prevY);
                  if (val === 1) {
                    runStart = i;
                  } else if (runStart >= 0) {
                    highRuns.push(runStart, i);
                    runStart = -1;
                  }
                  prevVal = val;
                }
              }
              const totalCount = endOffset - startOffset;
              ctx.lineTo(this.gutterWidth + totalCount * ppt, prevY);
              if (runStart >= 0) {
                highRuns.push(runStart, totalCount);
              }
              ctx.stroke();

              if (highRuns.length > 0) {
                ctx.fillStyle = color;
                ctx.globalAlpha = 0.08;
                for (let r = 0; r < highRuns.length; r += 2) {
                  const sIdx = highRuns[r];
                  const eIdx = highRuns[r + 1];
                  ctx.fillRect(this.gutterWidth + sIdx * ppt, highY, (eIdx - sIdx) * ppt, fillH);
                }
              }
            } else {
              // Sub-pixel Mipmap Envelope Mode (O(plotW)): preserves 1-tick glitches at arbitrary zoom-out
              const spanTicks = endOffset - startOffset;
              const usedCols = Math.max(1, Math.min(Math.ceil(plotW), Math.ceil(spanTicks * ppt)));
              ctx.beginPath();
              let prevLevelY = null;
              let runStartPx = -1;
              const highPxRuns = [];

              for (let px = 0; px < usedCols; px++) {
                const t0 = startOffset + Math.floor(px / ppt);
                if (t0 >= endOffset) break;
                const t1 = Math.min(endOffset, Math.max(t0 + 1, startOffset + Math.floor((px + 1) / ppt)));
                const sigma = this.ringBuffer.getRangeSummary(probe.id, t0, t1);
                const xL = this.gutterWidth + px;
                const xR = xL + 1;

                if (sigma === 3) {
                  // Both 0 and 1 occurred in [t0, t1): draw full vertical transition/glitch envelope
                  if (prevLevelY === null) {
                    ctx.moveTo(xL + 0.5, lowY);
                  } else {
                    ctx.lineTo(xL + 0.5, prevLevelY);
                    ctx.lineTo(xL + 0.5, prevLevelY === highY ? lowY : highY);
                  }
                  ctx.lineTo(xL + 0.5, highY);
                  ctx.lineTo(xL + 0.5, lowY);
                  const endVal = this.ringBuffer.getValueAtOffset(probe.id, t1 - 1);
                  prevLevelY = endVal === 1 ? highY : lowY;
                  ctx.moveTo(xL + 0.5, prevLevelY);
                  ctx.lineTo(xR, prevLevelY);
                  if (runStartPx < 0) runStartPx = px;
                } else {
                  const y = sigma === 2 ? highY : lowY;
                  if (prevLevelY === null) {
                    ctx.moveTo(xL, y);
                  } else if (prevLevelY !== y) {
                    ctx.lineTo(xL, prevLevelY);
                    ctx.lineTo(xL, y);
                  }
                  ctx.lineTo(xR, y);
                  prevLevelY = y;
                  if (sigma === 2) {
                    if (runStartPx < 0) runStartPx = px;
                  } else if (runStartPx >= 0) {
                    highPxRuns.push(runStartPx, px);
                    runStartPx = -1;
                  }
                }
              }
              if (runStartPx >= 0) {
                highPxRuns.push(runStartPx, usedCols);
              }
              ctx.stroke();

              if (highPxRuns.length > 0) {
                ctx.fillStyle = color;
                ctx.globalAlpha = 0.08;
                for (let r = 0; r < highPxRuns.length; r += 2) {
                  ctx.fillRect(this.gutterWidth + highPxRuns[r], highY, highPxRuns[r + 1] - highPxRuns[r], fillH);
                }
              }
            }
            ctx.restore();
          }

          ctx.fillStyle = gutterBg;
          ctx.fillRect(0, rowTop, this.gutterWidth, rowH - 1);
          if (isDraggedRow) {
            ctx.fillStyle = dragTint;
            ctx.fillRect(0, rowTop, this.gutterWidth, rowH - 1);
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(0, rowTop, 3, rowH - 1);
          }

          if (probes.length > 1) {
            const gripCy = rowTop + rowH / 2;
            ctx.fillStyle = isDraggedRow ? '#3b82f6' : (isLight ? 'rgba(15, 23, 42, 0.32)' : 'rgba(148, 163, 184, 0.38)');
            for (let gx = 0; gx < 2; gx++) {
              for (let gy = -1; gy <= 1; gy++) {
                ctx.beginPath();
                ctx.arc(6 + gx * 3.5, gripCy + gy * 4, 1.1, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(19, rowTop + rowH / 2, 4, 0, Math.PI * 2);
          ctx.fill();

          const btns = this.getChannelRowButtons(rowTop, rowH);
          const isOverBox = (b) => !this.channelDrag?.active && this.hoverX !== null &&
            this.hoverX >= b.x && this.hoverX <= b.x + b.w &&
            this.hoverY >= b.y && this.hoverY <= b.y + b.h;

          const isRenameHover = isOverBox(btns.rename);
          ctx.save();
          if (isRenameHover) {
            ctx.fillStyle = isLight ? 'rgba(2, 132, 199, 0.14)' : 'rgba(56, 189, 248, 0.16)';
            ctx.strokeStyle = isLight ? '#0284c7' : '#38bdf8';
            ctx.lineWidth = 1;
            this.roundRect(ctx, btns.rename.x, btns.rename.y, btns.rename.w, btns.rename.h, 3);
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.04)' : 'rgba(255, 255, 255, 0.04)';
            this.roundRect(ctx, btns.rename.x, btns.rename.y, btns.rename.w, btns.rename.h, 3);
            ctx.fill();
          }
          ctx.restore();

          ctx.fillStyle = gutterTextColor;
          ctx.font = '600 11px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(probeName.slice(0, 9), btns.rename.x + 4, rowTop + rowH / 2 + 4);

          const currentVal = this.getProbeCurrentValue(probe);
          const refOffset = this.playheadOffset !== null ? this.playheadOffset : hoveredOffset;
          const displayVal = refOffset !== null
            ? this.ringBuffer.getValueAtOffset(probe.id, refOffset)
            : (currentVal || 0);

          ctx.fillStyle = displayVal === 1 ? '#00e676' : tickLabelColor;
          ctx.font = '700 11px monospace';
          ctx.textAlign = 'right';
          ctx.fillText(displayVal === 1 ? '1' : '0', this.gutterWidth - 63, rowTop + rowH / 2 + 4);

          // Move Up button (▲)
          const canUp = pIdx > 0;
          const isUpHover = canUp && isOverBox(btns.up);
          if (isUpHover) {
            ctx.fillStyle = hoverBgColor;
            this.roundRect(ctx, btns.up.x, btns.up.y, btns.up.w, btns.up.h, 3);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
          } else {
            ctx.fillStyle = canUp ? btnNormalColor : btnDisabledColor;
          }
          ctx.beginPath();
          ctx.moveTo(btns.up.x + 8, btns.up.y + 4.5);
          ctx.lineTo(btns.up.x + 12.5, btns.up.y + 11.5);
          ctx.lineTo(btns.up.x + 3.5, btns.up.y + 11.5);
          ctx.closePath();
          ctx.fill();

          // Move Down button (▼)
          const canDown = pIdx < probes.length - 1;
          const isDownHover = canDown && isOverBox(btns.down);
          if (isDownHover) {
            ctx.fillStyle = hoverBgColor;
            this.roundRect(ctx, btns.down.x, btns.down.y, btns.down.w, btns.down.h, 3);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
          } else {
            ctx.fillStyle = canDown ? btnNormalColor : btnDisabledColor;
          }
          ctx.beginPath();
          ctx.moveTo(btns.down.x + 8, btns.down.y + 11.5);
          ctx.lineTo(btns.down.x + 12.5, btns.down.y + 4.5);
          ctx.lineTo(btns.down.x + 3.5, btns.down.y + 4.5);
          ctx.closePath();
          ctx.fill();

          // Remove button (✕)
          const isBtnHovered = isOverBox(btns.remove);
          if (isBtnHovered) {
            ctx.fillStyle = '#ff5252';
            this.roundRect(ctx, btns.remove.x, btns.remove.y, btns.remove.w, btns.remove.h, 3);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
          } else {
            ctx.fillStyle = btnNormalColor;
          }
          ctx.font = '700 11px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('✕', btns.remove.x + 8, btns.remove.y + 12);
        }

        ctx.strokeStyle = '#222936';
        ctx.beginPath();
        ctx.moveTo(this.gutterWidth, 0);
        ctx.lineTo(this.gutterWidth, height);
        ctx.stroke();

        if (hoveredOffset !== null && hoveredOffset !== this.playheadOffset) {
          const cursorIdx = hoveredOffset - startOffset;
          const cursorX = this.gutterWidth + (cursorIdx + 0.5) * this.pixelsPerTick;
          const tickAtCursor = this.ringBuffer.getTickAtOffset(hoveredOffset);

          ctx.save();
          ctx.strokeStyle = '#ffb300';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(cursorX, headerH);
          ctx.lineTo(cursorX, height);
          ctx.stroke();
          ctx.setLineDash([]);

          for (let pIdx = 0; pIdx < probes.length; pIdx++) {
            const probe = probes[pIdx];
            const rowTop = headerH + pIdx * rowH;
            if (rowTop + 8 > height) break;
            const val = this.ringBuffer.getValueAtOffset(probe.id, hoveredOffset);
            const py = val === 1 ? rowTop + 6 : rowTop + rowH - 6;

            ctx.fillStyle = '#ffb300';
            ctx.beginPath();
            ctx.arc(cursorX, py, 3, 0, Math.PI * 2);
            ctx.fill();
          }

          const badgeText = `t = ${tickAtCursor}`;
          ctx.font = '700 10px monospace';
          const tw = ctx.measureText(badgeText).width + 8;
          const bx = Math.min(width - tw - 4, Math.max(this.gutterWidth + 4, cursorX - tw / 2));

          ctx.fillStyle = '#ffb300';
          ctx.fillRect(bx, 3, tw, 16);
          ctx.fillStyle = '#080a0d';
          ctx.textAlign = 'center';
          ctx.fillText(badgeText, bx + tw / 2, 14);
          ctx.restore();
        }

        if (this.playheadOffset !== null && totalSamples > 0) {
          const phIdx = this.playheadOffset - startOffset;
          const phX = this.gutterWidth + (phIdx + 0.5) * this.pixelsPerTick;

          if (phX >= this.gutterWidth && phX <= width) {
            const tickAtPh = this.ringBuffer.getTickAtOffset(this.playheadOffset);

            ctx.save();
            ctx.strokeStyle = '#00e676';
            ctx.lineWidth = 2;
            ctx.shadowColor = 'rgba(0, 230, 118, 0.7)';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.moveTo(phX, headerH);
            ctx.lineTo(phX, height);
            ctx.stroke();
            ctx.shadowBlur = 0;

            ctx.fillStyle = '#00e676';
            ctx.beginPath();
            ctx.moveTo(phX - 7, 2);
            ctx.lineTo(phX + 7, 2);
            ctx.lineTo(phX + 7, 13);
            ctx.lineTo(phX, 19);
            ctx.lineTo(phX - 7, 13);
            ctx.closePath();
            ctx.fill();

            for (let pIdx = 0; pIdx < probes.length; pIdx++) {
              const probe = probes[pIdx];
              const rowTop = headerH + pIdx * rowH;
              if (rowTop + 8 > height) break;
              const val = this.ringBuffer.getValueAtOffset(probe.id, this.playheadOffset);
              const py = val === 1 ? rowTop + 6 : rowTop + rowH - 6;

              ctx.fillStyle = '#00e676';
              ctx.beginPath();
              ctx.arc(phX, py, 3.5, 0, Math.PI * 2);
              ctx.fill();
            }

            const phText = `${tickAtPh}`;
            ctx.fillStyle = '#041007';
            ctx.font = '700 8.5px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(phText, phX, 11);
            ctx.restore();
          }
        }

        ctx.restore();
      }
    }

    /**
     * Inspector Panel UI
     */
    class InspectorUI {
      constructor(containerEl, circuit, engine, ringBuffer, onChangeCallback) {
        this.container = containerEl;
        this.circuit = circuit;
        this.engine = engine;
        this.ringBuffer = ringBuffer;
        this.onChange = onChangeCallback;
      }

      render(selectedCompId, selectedWireId, selectedProbeId = null) {
        this.container.innerHTML = '';
        const isSim = this.engine.mode === 'sim';

        if (selectedProbeId) {
          const probe = this.circuit.getProbe(selectedProbeId);
          if (!probe) {
            this.renderEmpty();
            return;
          }
          const compProbe = probe.compId && this.circuit.getComponent ? this.circuit.getComponent(probe.compId) : null;
          const wire = compProbe ? null : (this.circuit.getWire ? this.circuit.getWire(probe.wireId) : this.circuit.wires.find(w => w.id === probe.wireId));
          const rootInfo = wire && this.circuit.resolveWireRoot ? this.circuit.resolveWireRoot(wire) : null;
          const fromComp = wire ? this.circuit.getComponent((rootInfo && rootInfo.compId) || wire.fromCompId) : null;
          const toComp = wire ? this.circuit.getComponent(wire.toCompId) : null;
          const signalLevel = compProbe
            ? ((compProbe.type === 'INPUT_PIN'
              ? (compProbe.outputs[0]?.value || 0)
              : (compProbe.getEffectiveInputValue ? compProbe.getEffectiveInputValue(0) : (compProbe.inputs[0]?.value || 0))) ? 1 : 0)
            : (wire ? (wire.level ? 1 : 0) : 0);
          const sourceText = compProbe
            ? `${escapeHtml(compProbe.params?.label || compProbe.id)} [${escapeHtml(compProbe.type)}]`
            : `${probe.wireId || '?'} (${escapeHtml(fromComp?.params.label || (rootInfo && rootInfo.compId) || wire?.fromCompId || '?')} &rarr; ${escapeHtml(toComp?.params.label || wire?.toCompId || '?')})`;

          const info = document.createElement('div');
          info.className = 'prop-info-box';
          info.innerHTML = `
            <div><strong>Typ:</strong> Messpunkt</div>
            <div><strong>ID:</strong> ${escapeHtml(probe.id)}</div>
            <div><strong>${compProbe ? 'Bauteil' : 'Leitung'}:</strong> ${sourceText}</div>
            <div><strong>Signalpegel:</strong> <span style="color:${signalLevel ? '#00e676' : '#94a3b8'};font-weight:700;">${signalLevel} (${signalLevel ? 'HIGH' : 'LOW'})</span></div>
          `;
          this.container.appendChild(info);

          this.addTextControl('Kanalname', probe.name, isSim, (val) => {
            probe.name = String(val || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 50) || 'PRB';
            this.onChange(false);
          });

          const colorWrap = document.createElement('div');
          colorWrap.className = 'prop-group';
          const label = document.createElement('label');
          label.textContent = 'Signalfarbe:';
          colorWrap.appendChild(label);

          const chipRow = document.createElement('div');
          chipRow.style.display = 'flex';
          chipRow.style.gap = '6px';
          chipRow.style.marginTop = '4px';

          for (const hex of PROBE_PALETTE) {
            const chip = document.createElement('div');
            chip.style.width = '22px';
            chip.style.height = '22px';
            chip.style.borderRadius = '50%';
            chip.style.backgroundColor = hex;
            chip.style.cursor = 'pointer';
            chip.style.border = probe.color === hex ? '2px solid var(--text-main)' : '1px solid var(--border-bright)';
            chip.addEventListener('click', () => {
              probe.color = hex;
              this.render(null, null, probe.id);
              this.onChange(false);
            });
            chipRow.appendChild(chip);
          }
          colorWrap.appendChild(chipRow);
          this.container.appendChild(colorWrap);

          const probesList = this.circuit.getProbes();
          const probeIdx = probesList.findIndex(p => p.id === probe.id);
          const orderWrap = document.createElement('div');
          orderWrap.className = 'prop-group';
          const orderLabel = document.createElement('label');
          orderLabel.textContent = 'Kanal-Reihenfolge:';
          orderWrap.appendChild(orderLabel);

          const orderRow = document.createElement('div');
          orderRow.style.display = 'flex';
          orderRow.style.gap = '6px';
          orderRow.style.marginTop = '4px';

          const upBtn = document.createElement('button');
          upBtn.className = 'btn';
          upBtn.style.flex = '1';
          upBtn.disabled = probeIdx <= 0;
          upBtn.textContent = '▲ Nach oben';
          upBtn.addEventListener('click', () => {
            if (this.circuit.moveProbeBy(probe.id, -1)) {
              this.render(null, null, probe.id);
              this.onChange(false);
            }
          });

          const downBtn = document.createElement('button');
          downBtn.className = 'btn';
          downBtn.style.flex = '1';
          downBtn.disabled = probeIdx === -1 || probeIdx >= probesList.length - 1;
          downBtn.textContent = '▼ Nach unten';
          downBtn.addEventListener('click', () => {
            if (this.circuit.moveProbeBy(probe.id, 1)) {
              this.render(null, null, probe.id);
              this.onChange(false);
            }
          });

          orderRow.appendChild(upBtn);
          orderRow.appendChild(downBtn);
          orderWrap.appendChild(orderRow);
          this.container.appendChild(orderWrap);

          const delBtn = document.createElement('button');
          delBtn.className = 'btn btn-danger';
          delBtn.style.marginTop = '12px';
          delBtn.disabled = isSim;
          delBtn.innerHTML = '&#128465; Messpunkt entfernen';
          delBtn.addEventListener('click', () => {
            if (this.engine.mode === 'sim') return;
            this.circuit.removeProbe(probe.id, this.ringBuffer);
            this.renderEmpty();
            this.onChange(true);
          });
          this.container.appendChild(delBtn);
          return;
        }

        if (selectedWireId) {
          const wire = this.circuit.getWire ? this.circuit.getWire(selectedWireId) : this.circuit.wires.find(w => w.id === selectedWireId);
          if (!wire) {
            this.renderEmpty();
            return;
          }
          const fromComp = wire.fromCompId ? this.circuit.getComponent(wire.fromCompId) : null;
          const toComp = wire.toCompId ? this.circuit.getComponent(wire.toCompId) : null;
          const fromLabel = fromComp ? `${fromComp.params.label || wire.fromCompId} [${fromComp.outputs[wire.fromPin]?.name || `OUT_${wire.fromPin}`}]` : (wire.fromWireId ? `Abzweig von Leitung ${wire.fromWireId}` : (wire.fromPoint ? `Punkt (${wire.fromPoint.x}, ${wire.fromPoint.y})` : 'Frei'));
          const toLabel = toComp ? `${toComp.params.label || wire.toCompId} [${toComp.inputs[wire.toPin]?.name || `IN_${wire.toPin}`}]` : (wire.toWireId ? `Mündung in Leitung ${wire.toWireId}` : (wire.toPoint ? `Punkt (${wire.toPoint.x}, ${wire.toPoint.y})` : 'Frei'));

          const info = document.createElement('div');
          info.className = 'prop-info-box';
          info.innerHTML = `
            <div><strong>Typ:</strong> Leitung</div>
            <div><strong>ID:</strong> ${escapeHtml(wire.id)}</div>
            <div><strong>Quelle:</strong> ${escapeHtml(fromLabel)}</div>
            <div><strong>Ziel:</strong> ${escapeHtml(toLabel)}</div>
            <div><strong>Pegel:</strong> <span style="color:${wire.level ? '#00e676' : '#94a3b8'};font-weight:700;">${wire.level} (${wire.level ? 'HIGH' : 'LOW'})</span></div>
          `;
          this.container.appendChild(info);

          const wpSection = document.createElement('div');
          wpSection.className = 'prop-section';
          wpSection.style.marginTop = '12px';

          const wpHeader = document.createElement('div');
          wpHeader.style.display = 'flex';
          wpHeader.style.alignItems = 'center';
          wpHeader.style.justifyContent = 'space-between';
          wpHeader.style.marginBottom = '6px';
          wpHeader.innerHTML = `
            <span style="font-weight:700;font-size:11px;text-transform:uppercase;color:var(--text-muted);letter-spacing:0.5px;">Verlauf</span>
            <span style="font-size:10px;color:var(--text-dim);">${wire.waypoints && wire.waypoints.length > 0 ? `${wire.waypoints.length} manuell` : (wire.style === 'diagonal' ? 'Diagonal' : 'Auto-Route')}</span>
          `;
          wpSection.appendChild(wpHeader);

          const styleRow = document.createElement('div');
          styleRow.style.display = 'flex';
          styleRow.style.alignItems = 'center';
          styleRow.style.justifyContent = 'space-between';
          styleRow.style.gap = '8px';
          styleRow.style.flexWrap = 'wrap';
          styleRow.style.minWidth = '0';
          styleRow.style.marginBottom = '8px';
          styleRow.innerHTML = `<span style="font-size:11px;color:var(--text-muted);flex-shrink:0;">Verlegungsart:</span>`;
          const styleSelect = document.createElement('select');
          styleSelect.className = 'inspector-select';
          styleSelect.style.padding = '3px 6px';
          styleSelect.style.fontSize = '11px';
          styleSelect.disabled = isSim;
          const diagAllowed = !window.logicSimApp || window.logicSimApp.allowDiagonalWires !== false;
          styleSelect.innerHTML = `
            <option value="orthogonal"${wire.style !== 'diagonal' ? ' selected' : ''}>Rechtwinklig</option>
            <option value="diagonal"${wire.style === 'diagonal' ? ' selected' : ''}${diagAllowed ? '' : ' disabled'}>Diagonal${diagAllowed ? '' : ' (in Einstellungen deaktiviert)'}</option>
          `;
          styleSelect.addEventListener('change', () => {
            if (this.engine.mode === 'sim') return;
            wire.style = styleSelect.value;
            this.onChange(false);
            if (window.logicSimApp) {
              window.logicSimApp.renderer.render();
            }
          });
          styleRow.appendChild(styleSelect);
          wpSection.appendChild(styleRow);

          const cleanBtn = document.createElement('button');
          cleanBtn.className = 'btn';
          cleanBtn.style.width = '100%';
          cleanBtn.style.marginBottom = '4px';
          cleanBtn.disabled = isSim || (!wire.waypoints || wire.waypoints.length === 0);
          cleanBtn.innerHTML = `<span>${ICONS.autoRoute}</span> <span>Begradigen</span>`;
          cleanBtn.addEventListener('click', () => {
            if (this.engine.mode === 'sim') return;
            if (window.logicSimApp) {
              window.logicSimApp.cleanWireWaypoints(wire);
            }
            this.render(null, wire.id);
            this.onChange(false);
          });
          wpSection.appendChild(cleanBtn);

          const autoBtn = document.createElement('button');
          autoBtn.className = 'btn';
          autoBtn.style.width = '100%';
          autoBtn.style.marginBottom = '8px';
          autoBtn.disabled = isSim || (!wire.waypoints || wire.waypoints.length === 0);
          autoBtn.innerHTML = `<span>${ICONS.autoRoute}</span> <span>Neu verlegen (Auto)</span>`;
          autoBtn.addEventListener('click', () => {
            if (this.engine.mode === 'sim') return;
            wire.waypoints = [];
            wire.channelOffset = 0;
            this.render(null, wire.id);
            this.onChange(false);
          });
          wpSection.appendChild(autoBtn);

          if (wire.waypoints && wire.waypoints.length > 0) {
            const list = document.createElement('div');
            list.style.display = 'flex';
            list.style.flexDirection = 'column';
            list.style.gap = '4px';
            list.style.marginBottom = '8px';

            wire.waypoints.forEach((wp, idx) => {
              const row = document.createElement('div');
              row.style.display = 'flex';
              row.style.alignItems = 'center';
              row.style.justifyContent = 'space-between';
              row.style.background = 'var(--bg-deep)';
              row.style.padding = '4px 8px';
              row.style.borderRadius = '5px';
              row.style.fontSize = '11px';
              row.style.border = '1px solid var(--border-dim)';

              row.innerHTML = `<span><strong>#${idx + 1}:</strong> X=${wp.x}, Y=${wp.y}</span>`;

              const delWpBtn = document.createElement('button');
              delWpBtn.title = 'Eckpunkt löschen';
              delWpBtn.style.background = 'transparent';
              delWpBtn.style.border = 'none';
              delWpBtn.style.color = 'var(--accent-red)';
              delWpBtn.style.cursor = 'pointer';
              delWpBtn.style.padding = '2px 4px';
              delWpBtn.innerHTML = ICONS.trash;
              delWpBtn.disabled = isSim;
              delWpBtn.addEventListener('click', () => {
                if (this.engine.mode === 'sim') return;
                wire.waypoints.splice(idx, 1);
                this.render(null, wire.id);
                this.onChange(false);
              });
              row.appendChild(delWpBtn);
              list.appendChild(row);
            });
            wpSection.appendChild(list);
          }

          const tip = document.createElement('div');
          tip.style.fontSize = '10.5px';
          tip.style.color = 'var(--text-dim)';
          tip.style.lineHeight = '1.4';
          tip.style.marginBottom = '8px';
          tip.innerHTML = `💡 <b>Tipp:</b> Griffe ziehen verschiebt die Leitung. Der <b>+</b>-Griff oder ein Doppelklick aufs Segment setzt einen Knick. Doppelklick auf einen Griff löscht ihn.`;
          wpSection.appendChild(tip);

          this.container.appendChild(wpSection);

          const delBtn = document.createElement('button');
          delBtn.className = 'btn btn-danger';
          delBtn.style.marginTop = '4px';
          delBtn.style.width = '100%';
          delBtn.disabled = isSim;
          delBtn.innerHTML = `<span>${ICONS.trash}</span> <span>Leitung löschen</span>`;
          delBtn.addEventListener('click', () => {
            if (this.engine.mode === 'sim') return;
            this.circuit.removeWire(wire.id, this.ringBuffer);
            this.onChange(true);
          });
          this.container.appendChild(delBtn);
          return;
        }

        if (!selectedCompId) {
          this.renderEmpty();
          return;
        }

        const comp = this.circuit.getComponent(selectedCompId);
        if (!comp) {
          this.renderEmpty();
          return;
        }

        const info = document.createElement('div');
        info.className = 'prop-info-box';
        info.innerHTML = `
          <div><strong>Bauteil:</strong> ${escapeHtml(this.getReadableTypeName(comp.type))}</div>
          <div><strong>ID:</strong> ${escapeHtml(comp.id)}</div>
          <div><strong>Position:</strong> X=${comp.x}, Y=${comp.y}</div>
        `;
        this.container.appendChild(info);

        if (comp.type === 'PROBE') {
          this.addTextControl('Kanalname', comp.params.name, isSim, (val) => {
            comp.params.name = String(val || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 50) || 'PRB';
            this.onChange(false);
          });
        } else {
          this.addTextControl('Referenz', comp.params.ref || '', isSim, (val) => {
            const ref = String(val || '').trim().toUpperCase();
            const taken = this.circuit.components.some(other => other.id !== comp.id && other.params && other.params.ref === ref);
            if (/^[A-Z]{1,4}\d{1,4}$/.test(ref) && !taken) comp.params.ref = ref;
            this.onChange(false);
          });
          this.addTextControl('Beschriftung', comp.params.label, isSim, (val) => {
            comp.params.label = String(val || '').replace(/[\u0000-\u001f]/g, '').slice(0, 120);
            this.onChange(false);
          });
        }

        if (GATE_DELAY_TYPES[comp.type]) {
          const currentEff = typeof comp.getEffectiveDelay === 'function' ? comp.getEffectiveDelay() : parseGateDelay(comp.params.delay, 1);
          this.addRangeControl('Verzögerung', currentEff, GATE_DELAY_MIN, GATE_DELAY_MAX, 'Ticks', isSim, (val) => {
            comp.params.delay = parseGateDelay(val, 1);
            comp.state.delayTimer = 0;
            comp.state.pendingOutput = null;
            comp.state.pendingOutputs = null;
            comp.state.delayLine = null;
            this.onChange(false);
          }, (val) => formatDelayWithHz(val, this.engine.frequency || 10));
        }

        switch (comp.type) {
          case 'SWITCH':
          case 'INPUT_PIN': {
            this.addSelectControl(
              'Startwert',
              String(comp.params.initialValue),
              [
                { value: '0', label: '0 (aus)' },
                { value: '1', label: '1 (ein)' }
              ],
              isSim,
              (val) => {
                const bit = parseInt(val, 10) ? 1 : 0;
                comp.params.initialValue = bit;
                comp.state.value = bit;
                comp.outputs[0].value = bit;
                comp.nextOutputs[0] = bit;
                if (isSim) {
                  this.circuit.updateWireLevelsFromDrivers();
                } else if (typeof window !== 'undefined' && window.logicSimApp && typeof window.logicSimApp.triggerEditPropagation === 'function') {
                  window.logicSimApp.triggerEditPropagation(this.circuit);
                } else {
                  this.circuit.syncImmediateWireLevels();
                }
                this.onChange(false);
              }
            );
            break;
          }

          case 'CLOCK': {
            const fallbackHp = Number.isFinite(comp.params.halfPeriod) ? comp.params.halfPeriod : 5;
            const curHigh = Number.isFinite(comp.params.highTicks) ? comp.params.highTicks : fallbackHp;
            const curLow = Number.isFinite(comp.params.lowTicks) ? comp.params.lowTicks : fallbackHp;
            this.addRangeControl(
              'HIGH-Phase (Ticks)',
              curHigh,
              1,
              50,
              'Ticks',
              isSim,
              (val) => {
                const parsed = Math.max(1, Math.min(50, parseInt(val, 10) || 1));
                comp.params.highTicks = parsed;
                comp.params.halfPeriod = Math.round((parsed + (Number.isFinite(comp.params.lowTicks) ? comp.params.lowTicks : fallbackHp)) / 2);
                this.onChange(false);
              },
              (val) => formatTicksWithHz(val, this.engine.frequency || 10)
            );
            this.addRangeControl(
              'LOW-Phase (Ticks)',
              curLow,
              1,
              50,
              'Ticks',
              isSim,
              (val) => {
                const parsed = Math.max(1, Math.min(50, parseInt(val, 10) || 1));
                comp.params.lowTicks = parsed;
                comp.params.halfPeriod = Math.round(((Number.isFinite(comp.params.highTicks) ? comp.params.highTicks : fallbackHp) + parsed) / 2);
                this.onChange(false);
              },
              (val) => formatTicksWithHz(val, this.engine.frequency || 10)
            );
            break;
          }

          case 'NOT':
          case 'BUFFER':
          case 'TRI_STATE':
          case 'MAJORITY':
          case 'AND':
          case 'OR':
          case 'NAND':
          case 'NOR':
          case 'XOR':
          case 'XNOR': {
            if (!['NOT', 'BUFFER', 'TRI_STATE', 'MAJORITY'].includes(comp.type)) {
              this.addRangeControl(
                'Eingänge (2–8)',
                comp.params.numInputs,
                2,
                8,
                'Pins',
                isSim,
                (val) => {
                  this.circuit.updateGateInputCount(comp.id, parseInt(val, 10));
                  this.render(comp.id, null);
                  this.onChange(false);
                }
              );
            }

            if (comp.type === 'XOR' || comp.type === 'XNOR') {
              this.addSelectControl(
                'XOR bei mehr als 2 Eingängen',
                comp.params.xorMode || 'exact_one',
                [
                  { value: 'exact_one', label: 'Exklusiv: genau ein Eingang 1' },
                  { value: 'parity',    label: 'Parität: ungerade Anzahl 1' }
                ],
                isSim,
                (val) => {
                  comp.params.xorMode = val;
                  this.circuit.syncImmediateWireLevels();
                  this.onChange(false);
                }
              );
            }

            const isCurOutInv = comp.params.invertedOutput !== undefined ? Boolean(comp.params.invertedOutput) : (comp.type === 'NOT' || comp.type === 'NAND' || comp.type === 'NOR' || comp.type === 'XNOR');
            this.addCheckboxControl(
              'Ausgang invertieren (○)',
              isCurOutInv,
              isSim,
              (checked) => {
                comp.params.invertedOutput = checked;
                comp.compute();
                comp.commit(true);
                this.circuit.syncImmediateWireLevels();
                this.onChange(false);
              }
            );

            const invBox = document.createElement('div');
            invBox.className = 'prop-group';
            const invLabel = document.createElement('label');
            invLabel.className = 'prop-label';
            invLabel.textContent = 'Eingänge invertieren (○):';
            invBox.appendChild(invLabel);

            const checkRow = document.createElement('div');
            checkRow.style.display = 'flex';
            checkRow.style.flexWrap = 'wrap';
            checkRow.style.gap = '8px';
            checkRow.style.marginTop = '4px';

            for (let i = 0; i < comp.inputs.length; i++) {
              const pinName = comp.inputs[i].name || `X${i+1}`;
              const lbl = document.createElement('label');
              lbl.style.display = 'inline-flex';
              lbl.style.alignItems = 'center';
              lbl.style.gap = '4px';
              lbl.style.fontSize = '11px';
              lbl.style.cursor = isSim ? 'not-allowed' : 'pointer';

              const cb = document.createElement('input');
              cb.type = 'checkbox';
              cb.checked = Boolean(comp.params.invertedInputs && comp.params.invertedInputs[i]);
              cb.disabled = isSim;
              cb.addEventListener('change', () => {
                if (!Array.isArray(comp.params.invertedInputs)) {
                  comp.params.invertedInputs = new Array(comp.inputs.length).fill(false);
                }
                comp.params.invertedInputs[i] = cb.checked;
                this.circuit.syncImmediateWireLevels();
                this.onChange(false);
              });

              lbl.appendChild(cb);
              lbl.appendChild(document.createTextNode(pinName));
              checkRow.appendChild(lbl);
            }
            invBox.appendChild(checkRow);
            this.container.appendChild(invBox);
            break;
          }

          case 'CONST': {
            this.addSelectControl(
              'Festwert',
              String(comp.params.value ? 1 : 0),
              [
                { value: '1', label: '1 (immer an)' },
                { value: '0', label: '0 (immer aus)' }
              ],
              isSim,
              (val) => {
                comp.params.value = parseInt(val, 10) ? 1 : 0;
                comp.outputs[0].value = comp.params.value;
                comp.nextOutputs[0] = comp.params.value;
                this.circuit.syncImmediateWireLevels();
                this.onChange(false);
              }
            );
            break;
          }

          case 'LED':
          case 'HEX_DISPLAY':
          case 'SEVEN_SEG': {
            this.addSelectControl(
              'Leuchtfarbe',
              comp.params.color,
              [
                { value: 'green',  label: 'Grün (#00e676)' },
                { value: 'red',    label: 'Rot (#ff5252)' },
                { value: 'yellow', label: 'Gelb (#ffd600)' },
                { value: 'blue',   label: 'Blau (#00b0ff)' }
              ],
              isSim,
              (val) => {
                comp.params.color = val;
                this.onChange(false);
              }
            );
            break;
          }

          case 'BCD_DEC': {
            this.addSelectControl(
              'Werte 10–15 als A–F',
              comp.params.hexMode ? '1' : '0',
              [
                { value: '1', label: 'An (A–F)' },
                { value: '0', label: 'Aus (dunkel)' }
              ],
              isSim,
              (val) => {
                comp.params.hexMode = val === '1';
                comp.compute(comp.inputs.map(p => p.value));
                comp.commit();
                this.circuit.syncImmediateWireLevels();
                this.onChange(false);
              }
            );
            break;
          }

          case 'COUNTER': {
            this.addSelectControl(
              'Zählmodus',
              comp.params.mode,
              [
                { value: 'binary', label: 'Binär (0–15)' },
                { value: 'bcd',    label: 'BCD (0–9)' }
              ],
              isSim,
              (val) => {
                comp.params.mode = val;
                if (val === 'bcd' && comp.state.count >= 10) {
                  comp.state.count = 0;
                  comp.state.committedCount = 0;
                }
                comp.compute();
                comp.commit(true);
                this.circuit.syncImmediateWireLevels();
                this.onChange(false);
              }
            );
            break;
          }

          case 'SR_FF':
          case 'D_FF':
          case 'JK_FF':
          case 'T_FF': {
            const trigOptions = [
              { value: 'rising',  label: 'Steigend (↑)' },
              { value: 'falling', label: 'Fallend (↓)' }
            ];
            if (comp.type === 'SR_FF') {
              trigOptions.push({ value: 'transparent', label: 'Pegelgesteuert' });
            }
            this.addSelectControl(
              'Taktflanke',
              comp.params.trigger || 'rising',
              trigOptions,
              isSim,
              (val) => {
                comp.params.trigger = val;
                this.onChange(false);
              }
            );
            this.addSelectControl(
              'Startzustand Q',
              String(comp.params.initialValue ?? 0),
              [
                { value: '0', label: '0 (rückgesetzt)' },
                { value: '1', label: '1 (gesetzt)' }
              ],
              isSim,
              (val) => {
                const bit = parseInt(val, 10) ? 1 : 0;
                const outQ = comp.params.invertedOutput ? (bit ? 0 : 1) : bit;
                comp.params.initialValue = bit;
                comp.state.q = bit;
                comp.state.committedQ = bit;
                comp.state.delayTimer = 0;
                comp.state.pendingOutput = null;
                comp.state.pendingOutputs = null;
                comp.outputs[0].value = outQ;
                comp.outputs[1].value = bit === 1 ? 0 : 1;
                comp.nextOutputs[0] = outQ;
                comp.nextOutputs[1] = bit === 1 ? 0 : 1;
                this.circuit.syncImmediateWireLevels();
                this.onChange(false);
              }
            );
            break;
          }

          case 'D_LATCH': {
            this.addSelectControl(
              'Startzustand Q',
              String(comp.params.initialValue ?? 0),
              [
                { value: '0', label: '0 (rückgesetzt)' },
                { value: '1', label: '1 (gesetzt)' }
              ],
              isSim,
              (val) => {
                const bit = parseInt(val, 10) ? 1 : 0;
                const outQ = comp.params.invertedOutput ? (bit ? 0 : 1) : bit;
                comp.params.initialValue = bit;
                comp.state.q = bit;
                comp.state.committedQ = bit;
                comp.state.delayTimer = 0;
                comp.state.pendingOutput = null;
                comp.state.pendingOutputs = null;
                comp.outputs[0].value = outQ;
                comp.outputs[1].value = bit === 1 ? 0 : 1;
                comp.nextOutputs[0] = outQ;
                comp.nextOutputs[1] = bit === 1 ? 0 : 1;
                this.circuit.syncImmediateWireLevels();
                this.onChange(false);
              }
            );
            break;
          }

          case 'PROBE': {
            const group = document.createElement('div');
            group.className = 'prop-group';
            const lbl = document.createElement('div');
            lbl.className = 'prop-label';
            lbl.textContent = 'Kurvenfarbe';
            group.appendChild(lbl);

            const swatches = document.createElement('div');
            swatches.className = 'color-swatches';
            for (const hex of PROBE_PALETTE) {
              const s = document.createElement('div');
              s.className = 'color-swatch' + (comp.params.color === hex ? ' active' : '');
              s.style.backgroundColor = hex;
              s.style.color = hex;
              s.addEventListener('click', () => {
                if (this.engine.mode === 'sim') return;
                comp.params.color = hex;
                this.render(comp.id, null);
                this.onChange(false);
              });
              swatches.appendChild(s);
            }
            group.appendChild(swatches);
            this.container.appendChild(group);
            break;
          }
        }

        if (comp.inputs.length > 0 || comp.outputs.length > 0) {
          const pinSection = document.createElement('div');
          pinSection.className = 'prop-section';
          pinSection.style.marginTop = '10px';
          pinSection.style.paddingTop = '8px';
          pinSection.style.borderTop = '1px solid var(--border-dim)';

          const pinHdr = document.createElement('div');
          pinHdr.className = 'prop-label';
          pinHdr.style.marginBottom = '6px';
          pinHdr.textContent = 'Pin-Beschriftungen';
          pinSection.appendChild(pinHdr);

          const prevContainer = this.container;
          this.container = pinSection;

          const syncCustomIcModule = (isOut, pinIdx, nextVal) => {
            if (comp.type !== 'CUSTOM_IC') return;
            const arrKey = isOut ? 'outputs' : 'inputs';
            const list = comp.params[arrKey];
            if (Array.isArray(list) && pinIdx < list.length) {
              if (typeof list[pinIdx] === 'string') list[pinIdx] = nextVal;
              else if (list[pinIdx] && typeof list[pinIdx] === 'object') list[pinIdx] = { ...list[pinIdx], name: nextVal };
            }
            const appRef = this.app || (typeof window !== 'undefined' ? (window.logicSimApp || window.app) : null);
            if (appRef && comp.params.moduleId && typeof appRef.getCustomModules === 'function' && typeof appRef.storeCustomModules === 'function') {
              const mods = appRef.getCustomModules();
              const modIdx = mods.findIndex(m => m.id === comp.params.moduleId);
              if (modIdx !== -1 && mods[modIdx]) {
                const modArr = mods[modIdx][arrKey];
                if (Array.isArray(modArr) && pinIdx < modArr.length) {
                  if (typeof modArr[pinIdx] === 'string') modArr[pinIdx] = nextVal;
                  else if (modArr[pinIdx] && typeof modArr[pinIdx] === 'object') modArr[pinIdx].name = nextVal;
                  appRef.storeCustomModules(mods);
                  if (appRef.paletteView === 'preview' && typeof appRef.renderPalettePreviews === 'function') {
                    appRef.renderPalettePreviews();
                  }
                }
              }
            }
          };

          for (let i = 0; i < comp.inputs.length; i++) {
            const pin = comp.inputs[i];
            const defName = pin.defaultName || pin.name || `IN${i}`;
            const curCustom = Array.isArray(comp.params.inputLabels) ? (comp.params.inputLabels[i] ?? '') : '';
            const displayVal = curCustom !== '' ? curCustom : (comp.type === 'CUSTOM_IC' ? defName : '');
            this.addTextControl(`Eingang ${i + 1} (${defName})`, displayVal, isSim, (val) => {
              if (!Array.isArray(comp.params.inputLabels)) comp.params.inputLabels = [];
              const cleaned = val.trim();
              comp.params.inputLabels[i] = cleaned;
              syncCustomIcModule(false, i, cleaned || defName);
              comp.rebuildPins();
              this.onChange(false);
            });
            const lastInp = pinSection.lastElementChild && typeof pinSection.lastElementChild.querySelector === 'function'
              ? pinSection.lastElementChild.querySelector('input') : null;
            if (lastInp) lastInp.placeholder = defName;
          }

          for (let j = 0; j < comp.outputs.length; j++) {
            const pin = comp.outputs[j];
            const defName = pin.defaultName || pin.name || `OUT${j}`;
            const curCustom = Array.isArray(comp.params.outputLabels) ? (comp.params.outputLabels[j] ?? '') : '';
            const displayVal = curCustom !== '' ? curCustom : (comp.type === 'CUSTOM_IC' ? defName : '');
            this.addTextControl(`Ausgang ${j + 1} (${defName})`, displayVal, isSim, (val) => {
              if (!Array.isArray(comp.params.outputLabels)) comp.params.outputLabels = [];
              const cleaned = val.trim();
              comp.params.outputLabels[j] = cleaned;
              syncCustomIcModule(true, j, cleaned || defName);
              comp.rebuildPins();
              this.onChange(false);
            });
            const lastInp = pinSection.lastElementChild && typeof pinSection.lastElementChild.querySelector === 'function'
              ? pinSection.lastElementChild.querySelector('input') : null;
            if (lastInp) lastInp.placeholder = defName;
          }

          this.container = prevContainer;
          this.container.appendChild(pinSection);
        }

        const delBtn = document.createElement('button');
        delBtn.className = 'btn btn-danger';
        delBtn.style.marginTop = '12px';
        delBtn.disabled = isSim;
        delBtn.innerHTML = '&#128465; Bauteil löschen';
        delBtn.addEventListener('click', () => {
          if (this.engine.mode === 'sim') return;
          this.circuit.removeComponent(comp.id, this.ringBuffer);
          this.onChange(true);
        });
        this.container.appendChild(delBtn);

        if (isSim) {
          const lockHint = document.createElement('div');
          lockHint.style.fontSize = '11px';
          lockHint.style.color = 'var(--accent-amber)';
          lockHint.style.marginTop = '6px';
          lockHint.textContent = 'Hinweis: Im Simulationsmodus sind Bauteilparameter und Topologie gesperrt.';
          this.container.appendChild(lockHint);
        }
      }

      renderMulti(selectedCompIds, selectedWireIds = new Set()) {
        this.container.innerHTML = '';
        const isSim = this.engine.mode === 'sim';
        const comps = Array.from(selectedCompIds).map(id => this.circuit.getComponent(id)).filter(Boolean);
        const wires = Array.from(selectedWireIds).map(id => this.circuit.getWire ? this.circuit.getWire(id) : this.circuit.wires.find(w => w.id === id)).filter(Boolean);

        const info = document.createElement('div');
        info.className = 'prop-info-box';
        info.innerHTML = `
          <div><strong>Mehrfachauswahl:</strong> ${comps.length} Bauteil(e), ${wires.length} Leitung(en)</div>
          ${comps.length > 0 ? `<div style="font-size:11px;color:var(--text-muted);margin-top:4px;">
            ${Array.from(new Set(comps.map(c => escapeHtml(this.getReadableTypeName(c.type))))).join(', ')}
          </div>` : ''}
        `;
        this.container.appendChild(info);

        const delayComps = comps.filter(c => GATE_DELAY_TYPES[c.type]);
        if (delayComps.length > 0) {
          const firstEff = typeof delayComps[0].getEffectiveDelay === 'function' ? delayComps[0].getEffectiveDelay() : parseGateDelay(delayComps[0].params.delay, 1);

          this.addRangeControl('Verzögerung (Auswahl)', firstEff, GATE_DELAY_MIN, GATE_DELAY_MAX, 'Ticks', isSim, (val) => {
            const d = parseGateDelay(val, 1);
            for (const c of delayComps) {
              c.params.delay = d;
              c.state.delayTimer = 0;
              c.state.pendingOutput = null;
              c.state.pendingOutputs = null;
              c.state.delayLine = null;
            }
            this.onChange(false);
          }, (val) => formatDelayWithHz(val, this.engine.frequency || 10));
        }

        const hint = document.createElement('div');
        hint.style.fontSize = '11px';
        hint.style.color = 'var(--text-muted)';
        hint.style.marginTop = '4px';
        hint.textContent = 'Strg+C/V: kopieren/einfügen · Strg+D: duplizieren · Entf: löschen';
        this.container.appendChild(hint);

        const dupBtn = document.createElement('button');
        dupBtn.className = 'btn';
        dupBtn.style.marginTop = '10px';
        dupBtn.disabled = isSim;
        dupBtn.innerHTML = '📋 Auswahl duplizieren (Strg+D)';
        dupBtn.addEventListener('click', () => {
          if (this.engine.mode === 'sim') return;
          this.onChange('duplicate');
        });
        this.container.appendChild(dupBtn);

        const delBtn = document.createElement('button');
        delBtn.className = 'btn btn-danger';
        delBtn.style.marginTop = '8px';
        delBtn.disabled = isSim;
        delBtn.innerHTML = `🗑️ Auswahl löschen (${comps.length + wires.length} Elemente)`;
        delBtn.addEventListener('click', () => {
          if (this.engine.mode === 'sim') return;
          this.onChange('delete');
        });
        this.container.appendChild(delBtn);
      }

      renderEmpty() {
        this.container.innerHTML = `
          <div class="empty-inspector">
            Wähle ein Bauteil oder eine Leitung aus.
          </div>
        `;
        if (typeof this.onEmpty === 'function') this.onEmpty(this.container);
      }

      addTextControl(label, value, disabled, onInput) {
        const group = document.createElement('div');
        group.className = 'prop-group';
        const lbl = document.createElement('label');
        lbl.className = 'prop-label';
        lbl.textContent = label;
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'prop-input';
        input.value = value || '';
        input.disabled = disabled;
        input.addEventListener('input', (e) => onInput(e.target.value));
        group.appendChild(lbl);
        group.appendChild(input);
        this.container.appendChild(group);
      }

      addSelectControl(label, currentVal, options, disabled, onChange) {
        const group = document.createElement('div');
        group.className = 'prop-group';
        const lbl = document.createElement('label');
        lbl.className = 'prop-label';
        lbl.textContent = label;
        const sel = document.createElement('select');
        sel.className = 'prop-input';
        sel.disabled = disabled;
        for (const opt of options) {
          const o = document.createElement('option');
          o.value = opt.value;
          o.textContent = opt.label;
          if (String(opt.value) === String(currentVal)) o.selected = true;
          sel.appendChild(o);
        }
        sel.addEventListener('change', (e) => onChange(e.target.value));
        group.appendChild(lbl);
        group.appendChild(sel);
        this.container.appendChild(group);
      }

      addRangeControl(label, currentVal, min, max, unit, disabled, onChange, formatValue = null) {
        const formatText = (val) => (typeof formatValue === 'function' ? formatValue(val) : `${val} ${unit}`);
        const group = document.createElement('div');
        group.className = 'prop-group';
        const lbl = document.createElement('label');
        lbl.className = 'prop-label';
        const nameSpan = document.createElement('span');
        nameSpan.textContent = label;
        const valSpan = document.createElement('span');
        valSpan.style.fontFamily = 'var(--font-mono)';
        valSpan.style.color = 'var(--accent-green)';
        valSpan.textContent = formatText(currentVal);
        lbl.appendChild(nameSpan);
        lbl.appendChild(valSpan);

        const slider = document.createElement('input');
        slider.type = 'range';
        slider.min = min;
        slider.max = max;
        slider.value = currentVal;
        slider.disabled = disabled;
        slider.style.marginTop = '4px';
        slider.addEventListener('input', (e) => {
          valSpan.textContent = formatText(e.target.value);
          onChange(e.target.value);
        });
        attachSliderHoldRepeat(slider);

        group.appendChild(lbl);
        group.appendChild(slider);
        this.container.appendChild(group);
      }

      addCheckboxControl(label, checked, disabled, onChange) {
        const group = document.createElement('div');
        group.className = 'prop-group';
        const lbl = document.createElement('label');
        lbl.style.display = 'flex';
        lbl.style.alignItems = 'center';
        lbl.style.gap = '8px';
        lbl.style.cursor = disabled ? 'not-allowed' : 'pointer';
        lbl.style.fontSize = '12px';
        lbl.style.fontWeight = '500';

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = Boolean(checked);
        cb.disabled = disabled;
        cb.style.cursor = disabled ? 'not-allowed' : 'pointer';
        cb.addEventListener('change', (e) => onChange(e.target.checked));

        lbl.appendChild(cb);
        lbl.appendChild(document.createTextNode(label));
        group.appendChild(lbl);
        this.container.appendChild(group);
      }

      getReadableTypeName(type) {
        const names = {
          SWITCH: 'Schalter',
          BUTTON: 'Taster',
          CLOCK: 'Taktgeber',
          INPUT_PIN: I18N.phrase('Eingangspin'),
          OUTPUT_PIN: I18N.phrase('Ausgangspin'),
          NOT: 'NOT-Gatter',
          BUFFER: 'Puffer',
          TRI_STATE: 'Tri-State-Puffer',
          MAJORITY: 'Mehrheitsgatter',
          AND: 'AND-Gatter',
          OR: 'OR-Gatter',
          NAND: 'NAND-Gatter',
          NOR: 'NOR-Gatter',
          XOR: 'XOR-Gatter',
          XNOR: 'XNOR-Gatter',
          LED: 'LED',
          SEVEN_SEG: '7-Segment-Anzeige',
          BCD_DEC: 'BCD-zu-7-Segment-Decoder',
          COUNTER: '4-Bit-Zähler',
          SHIFT_REG: '4-Bit-Schieberegister',
          SR_FF: 'SR-Flipflop',
          D_FF: 'D-Flipflop',
          JK_FF: 'JK-Flipflop',
          T_FF: 'T-Flipflop',
          D_LATCH: 'D-Latch',
          CONST: 'Konstante',
          HEX_DISPLAY: 'Hex-Anzeige',
          FULL_ADDER: 'Volladdierer',
          MUX: 'Multiplexer 2:1',
          DECODER: 'Decoder 2:4',
          CUSTOM_IC: 'Eigenes IC',
          PROBE: 'Messpunkt'
        };
        return names[type] || type;
      }
    }

    /**
     * Boolean Expression Parser, Mathematical Formatter & Logic Gate Synthesizer
     */
