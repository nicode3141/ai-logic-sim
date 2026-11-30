    class HistoryRing {
      constructor(capacity = 512) {
        this._cap = Math.max(1, capacity | 0);
        this._slots = new Array(this._cap);
        this._head = 0;
        this._count = 0;
      }

      get length() { return this._count; }
      set length(v) { if (v === 0) this.clear(); }

      clear() {
        this._head = 0;
        this._count = 0;
      }

      setCapacity(cap) {
        const c = Math.max(1, cap | 0);
        if (c === this._cap) return;
        const items = [];
        for (let i = Math.max(0, this._count - c); i < this._count; i++) {
          items.push(this.at(i));
        }
        this._cap = c;
        this._slots = new Array(c);
        for (let i = 0; i < items.length; i++) this._slots[i] = items[i];
        this._head = 0;
        this._count = items.length;
      }

      peekEvictSlot() {
        return this._count >= this._cap ? this._slots[this._head] : null;
      }

      push(item) {
        if (this._count < this._cap) {
          const idx = (this._head + this._count) % this._cap;
          this._slots[idx] = item;
          this._count++;
        } else {
          this._slots[this._head] = item;
          this._head = (this._head + 1) % this._cap;
        }
      }

      pop() {
        if (this._count <= 0) return undefined;
        this._count--;
        const idx = (this._head + this._count) % this._cap;
        const val = this._slots[idx];
        return val;
      }

      shift() {
        if (this._count <= 0) return undefined;
        const val = this._slots[this._head];
        this._head = (this._head + 1) % this._cap;
        this._count--;
        return val;
      }

      at(offset) {
        if (offset < 0 || offset >= this._count) return undefined;
        return this._slots[(this._head + offset) % this._cap];
      }

      findByTick(targetTick) {
        const n = this._count;
        if (n === 0) return null;
        const oldest = this._slots[this._head];
        const newest = this._slots[(this._head + n - 1) % this._cap];
        if (!oldest || !newest) return null;
        if (targetTick < oldest.tickCount || targetTick > newest.tickCount) return null;
        // Fast O(1) direct calculation when ticks are contiguous
        if (newest.tickCount - oldest.tickCount === n - 1) {
          const cand = this.at(targetTick - oldest.tickCount);
          if (cand && cand.tickCount === targetTick) return cand;
        }
        let lo = 0, hi = n - 1;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          const s = this.at(mid);
          if (s.tickCount === targetTick) return s;
          if (s.tickCount < targetTick) lo = mid + 1;
          else hi = mid - 1;
        }
        return null;
      }

      find(pred) {
        for (let i = 0; i < this._count; i++) {
          const s = this.at(i);
          if (pred(s, i)) return s;
        }
        return undefined;
      }
    }

    /**
     * Discrete Two-Phase Simulation Engine
     */
    class SimulationEngine {
      constructor(circuit, ringBuffer, onUpdateCallback) {
        this.circuit = circuit;
        this.secondaryCircuit = null;
        this.ringBuffer = ringBuffer;
        this.onUpdate = onUpdateCallback;

        this.mode = 'edit';
        this.running = false;
        this.frequency = 10;
        this.tickCount = 0;

        this.lastFrameTime = 0;
        this.accumulator = 0;
        this.rafId = null;

        this._maxHistory = 512;
        this._historyRing = new HistoryRing(512);
        this._headSnapshot = null;
        this._isScrubbed = false;
        this._probeSamplesCache = new Map();
        this._deferTickUpdate = false;
      }

      get maxHistory() { return this._maxHistory; }
      set maxHistory(v) {
        const n = Math.max(1, parseInt(v, 10) || 512);
        this._maxHistory = n;
        if (this._historyRing) this._historyRing.setCapacity(n);
      }

      get history() { return this._historyRing; }
      set history(val) {
        if (!this._historyRing) this._historyRing = new HistoryRing(this._maxHistory || 512);
        this._historyRing.clear();
        if (Array.isArray(val)) {
          for (let i = 0; i < val.length; i++) this._historyRing.push(val[i]);
        }
      }

      setMode(newMode) {
        if (newMode !== 'edit' && newMode !== 'sim') return;
        if (newMode === this.mode) return;
        this.mode = newMode;
        if (this.mode === 'edit') {
          this.pause();
          this.history = [];
          this._headSnapshot = null;
          this._isScrubbed = false;
          for (const comp of this.circuit.components) {
            if (!comp || !comp.state) continue;
            comp.state.delayTimer = 0;
            comp.state.pendingOutput = null;
            comp.state.pendingOutputs = null;
            if (comp.state.currentVal !== undefined) comp.state.committedVal = comp.state.currentVal;
            if (comp.state.count !== undefined) comp.state.committedCount = comp.state.count;
            if (Array.isArray(comp.state.bits)) comp.state.committedBits = [...comp.state.bits];
            if (comp.state.q !== undefined) comp.state.committedQ = comp.state.q;
          }
        } else {
          this.circuit.syncImmediateWireLevels();
          if (this.secondaryCircuit && this.secondaryCircuit !== this.circuit) {
            this.secondaryCircuit.syncImmediateWireLevels();
          }
        }
        if (typeof this.onUpdate === 'function') this.onUpdate();
      }

      start() {
        if (this.mode !== 'sim' || this.running) return;
        if (this._isScrubbed && this._headSnapshot) {
          this.restoreSnapshot(this._headSnapshot);
          this._isScrubbed = false;
        }
        this.running = true;
        this.lastFrameTime = performance.now();
        this.accumulator = 0;
        this.loop(this.lastFrameTime);
        if (typeof this.onUpdate === 'function') this.onUpdate();
      }

      pause() {
        this.running = false;
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        if (typeof this.onUpdate === 'function') this.onUpdate();
      }

      toggleRun() {
        if (this.running) this.pause();
        else this.start();
      }

      setFrequency(hz) {
        const oldFreq = this.frequency || 10;
        const newFreq = Math.max(1, Math.min(60, parseInt(hz, 10) || 10));
        this.frequency = newFreq;
        if (this.running) {
          const oldInterval = 1000 / oldFreq;
          const newInterval = 1000 / newFreq;
          this.accumulator = Math.max(0, Math.min(newInterval, (this.accumulator / oldInterval) * newInterval));
        }
        if (typeof this.onFrequencyChange === 'function') {
          this.onFrequencyChange(newFreq, oldFreq);
        }
      }

      reset() {
        this.pause();
        this.tickCount = 0;
        this.history = [];
        this._headSnapshot = null;
        this._isScrubbed = false;
        for (const comp of this.circuit.components) {
          comp.resetState();
        }
        this.circuit.syncImmediateWireLevels();
        if (this.secondaryCircuit && this.secondaryCircuit !== this.circuit) {
          for (const comp of this.secondaryCircuit.components) {
            comp.resetState();
          }
          this.secondaryCircuit.syncImmediateWireLevels();
        }
        this.ringBuffer.clear();
        if (typeof this.onUpdate === 'function') this.onUpdate();
      }

      cloneState(state) {
        if (!state || typeof state !== 'object') return {};
        const copy = { ...state };
        if (Array.isArray(state.bits)) copy.bits = [...state.bits];
        if (Array.isArray(state.committedBits)) copy.committedBits = [...state.committedBits];
        if (Array.isArray(state.pendingOutputs)) copy.pendingOutputs = [...state.pendingOutputs];
        if (Array.isArray(state.delayLine)) copy.delayLine = [...state.delayLine];
        if (Array.isArray(state.nextBits)) copy.nextBits = [...state.nextBits];
        return copy;
      }

      _snapshotComponent(comp) {
        const inVals = new Array(comp.inputs.length);
        for (let p = 0; p < comp.inputs.length; p++) inVals[p] = comp.inputs[p].value;
        const outVals = new Array(comp.outputs.length);
        for (let p = 0; p < comp.outputs.length; p++) outVals[p] = comp.outputs[p].value;
        const snap = {
          id: comp.id,
          state: this.cloneState(comp.state),
          inputs: inVals,
          outputs: outVals,
          nextOutputs: comp.nextOutputs ? [...comp.nextOutputs] : []
        };
        if (Array.isArray(comp._internalComps)) {
          snap.internalComps = comp._internalComps.map(ic => this._snapshotComponent(ic));
        }
        return snap;
      }

      _restoreComponentSnapshot(comp, cs) {
        comp.state = this.cloneState(cs.state);
        for (let i = 0; i < cs.inputs.length && i < comp.inputs.length; i++) {
          comp.inputs[i].value = cs.inputs[i];
        }
        for (let i = 0; i < cs.outputs.length && i < comp.outputs.length; i++) {
          comp.outputs[i].value = cs.outputs[i];
        }
        for (let i = 0; i < cs.nextOutputs.length && i < comp.nextOutputs.length; i++) {
          comp.nextOutputs[i] = cs.nextOutputs[i];
        }
        if (Array.isArray(cs.internalComps) && Array.isArray(comp._internalComps)) {
          for (let k = 0; k < cs.internalComps.length && k < comp._internalComps.length; k++) {
            this._restoreComponentSnapshot(comp._internalComps[k], cs.internalComps[k]);
          }
        }
      }

      _getSnapshotTopology() {
        const circuit = this.circuit;
        const comps = circuit.components;
        const compCount = comps.length;
        const ver = circuit._topoVersion || 0;
        const cached = this._snapTopo;
        if (cached && cached.circuit === circuit && cached.ver === ver && cached.compCount === compCount) {
          return cached;
        }
        let totalIn = 0;
        let totalOut = 0;
        let totalNext = 0;
        const compIds = new Array(compCount);
        const inCounts = new Uint16Array(compCount);
        const outCounts = new Uint16Array(compCount);
        const nextCounts = new Uint16Array(compCount);
        const isStatefulType = new Uint8Array(compCount);
        for (let i = 0; i < compCount; i++) {
          const c = comps[i];
          compIds[i] = c.id;
          const ic = c.inputs.length;
          const oc = c.outputs.length;
          const nc = c.nextOutputs ? c.nextOutputs.length : 0;
          inCounts[i] = ic;
          outCounts[i] = oc;
          nextCounts[i] = nc;
          totalIn += ic;
          totalOut += oc;
          totalNext += nc;
          const t = c.type;
          if (t === 'SWITCH' || t === 'BUTTON' || t === 'CLOCK' || t === 'INPUT_PIN' || t === 'COUNTER' || t === 'SHIFT_REG' ||
              t === 'SR_FF' || t === 'D_FF' || t === 'JK_FF' || t === 'T_FF' || t === 'D_LATCH' || t === 'BCD_DEC' || t === 'CUSTOM_IC') {
            isStatefulType[i] = 1;
          }
        }
        const topo = {
          circuit, ver, compCount, compIds, inCounts, outCounts, nextCounts, isStatefulType,
          totalIn, totalOut, totalNext,
          inWordsLen: (totalIn + 31) >>> 5,
          outWordsLen: (totalOut + 31) >>> 5,
          nextWordsLen: (totalNext + 31) >>> 5
        };
        this._snapTopo = topo;
        return topo;
      }

      createSnapshot(reuseSlot = null) {
        const comps = this.circuit.components;
        const topo = this._getSnapshotTopology();
        const compCount = topo.compCount;
        const wires = this.circuit.wires;
        const wireLen = wires.length;
        const wireWordsLen = (wireLen + 31) >>> 5;

        const canReuse = reuseSlot && reuseSlot.bitPacked &&
          reuseSlot.inWords && reuseSlot.inWords.length === topo.inWordsLen &&
          reuseSlot.outWords && reuseSlot.outWords.length === topo.outWordsLen &&
          reuseSlot.nextWords && reuseSlot.nextWords.length === topo.nextWordsLen &&
          reuseSlot.wireWords && reuseSlot.wireWords.length === wireWordsLen;

        const inWords = canReuse ? reuseSlot.inWords : new Uint32Array(topo.inWordsLen);
        const outWords = canReuse ? reuseSlot.outWords : new Uint32Array(topo.outWordsLen);
        const nextWords = canReuse ? reuseSlot.nextWords : new Uint32Array(topo.nextWordsLen);
        const wireWords = canReuse ? reuseSlot.wireWords : new Uint32Array(wireWordsLen);
        if (canReuse) {
          inWords.fill(0);
          outWords.fill(0);
          nextWords.fill(0);
          wireWords.fill(0);
        }

        const statefulEntries = [];
        const isStatefulType = topo.isStatefulType;

        let inOff = 0;
        let outOff = 0;
        let nextOff = 0;
        for (let i = 0; i < compCount; i++) {
          const comp = comps[i];
          const ins = comp.inputs;
          const ic = ins.length;
          for (let p = 0; p < ic; p++) {
            if (ins[p].value) inWords[inOff >>> 5] |= (1 << (inOff & 31));
            inOff++;
          }

          const outs = comp.outputs;
          const oc = outs.length;
          for (let p = 0; p < oc; p++) {
            if (outs[p].value) outWords[outOff >>> 5] |= (1 << (outOff & 31));
            outOff++;
          }

          const nexts = comp.nextOutputs;
          if (nexts) {
            const nc = nexts.length;
            for (let p = 0; p < nc; p++) {
              if (nexts[p]) nextWords[nextOff >>> 5] |= (1 << (nextOff & 31));
              nextOff++;
            }
          }

          const st = comp.state;
          const hasInternal = Array.isArray(comp._internalComps);
          if (hasInternal || (st && (isStatefulType[i] || st.delayTimer > 0 || (st.pendingOutput !== null && st.pendingOutput !== undefined) || (st.pendingOutputs !== null && st.pendingOutputs !== undefined) || st.delayLine))) {
            const entry = { idx: i, id: comp.id, state: this.cloneState(st) };
            if (hasInternal) {
              entry.internalComps = comp._internalComps.map(ic => this._snapshotComponent(ic));
            }
            statefulEntries.push(entry);
          }
        }

        for (let i = 0; i < wireLen; i++) {
          if (wires[i].level) wireWords[i >>> 5] |= (1 << (i & 31));
        }

        if (canReuse) {
          reuseSlot.tickCount = this.tickCount;
          reuseSlot.compIds = topo.compIds;
          reuseSlot.inCounts = topo.inCounts;
          reuseSlot.outCounts = topo.outCounts;
          reuseSlot.nextCounts = topo.nextCounts;
          reuseSlot.wireLen = wireLen;
          reuseSlot.statefulEntries = statefulEntries;
          return reuseSlot;
        }

        return {
          tickCount: this.tickCount,
          compact: true,
          bitPacked: true,
          compIds: topo.compIds,
          inCounts: topo.inCounts,
          outCounts: topo.outCounts,
          nextCounts: topo.nextCounts,
          inWords,
          outWords,
          nextWords,
          wireWords,
          wireLen,
          statefulEntries
        };
      }

      restoreSnapshot(snap) {
        if (!snap) return;
        this.tickCount = snap.tickCount;
        if (snap.bitPacked) {
          const comps = this.circuit.components;
          const compIds = snap.compIds;
          const count = compIds.length;
          const sameOrder = comps.length === count;
          const inWords = snap.inWords;
          const outWords = snap.outWords;
          const nextWords = snap.nextWords;
          let inOff = 0;
          let outOff = 0;
          let nextOff = 0;
          for (let i = 0; i < count; i++) {
            const ic = snap.inCounts[i];
            const oc = snap.outCounts[i];
            const nc = snap.nextCounts[i];
            const comp = (sameOrder && comps[i] && comps[i].id === compIds[i])
              ? comps[i]
              : this.circuit.getComponent(compIds[i]);
            if (comp) {
              const ins = comp.inputs;
              const inLimit = Math.min(ic, ins.length);
              for (let p = 0; p < inLimit; p++) {
                const bitIdx = inOff + p;
                ins[p].value = (inWords[bitIdx >>> 5] >>> (bitIdx & 31)) & 1;
              }

              const outs = comp.outputs;
              const outLimit = Math.min(oc, outs.length);
              for (let p = 0; p < outLimit; p++) {
                const bitIdx = outOff + p;
                outs[p].value = (outWords[bitIdx >>> 5] >>> (bitIdx & 31)) & 1;
              }

              const nexts = comp.nextOutputs;
              if (nexts) {
                const nextLimit = Math.min(nc, nexts.length);
                for (let p = 0; p < nextLimit; p++) {
                  const bitIdx = nextOff + p;
                  nexts[p] = (nextWords[bitIdx >>> 5] >>> (bitIdx & 31)) & 1;
                }
              }

              if (comp.state) {
                comp.state.delayTimer = 0;
                comp.state.pendingOutput = null;
                comp.state.pendingOutputs = null;
                comp.state.delayLine = null;
              }
            }
            inOff += ic;
            outOff += oc;
            nextOff += nc;
          }
          const entries = snap.statefulEntries;
          for (let k = 0; k < entries.length; k++) {
            const e = entries[k];
            const comp = (sameOrder && comps[e.idx] && comps[e.idx].id === e.id)
              ? comps[e.idx]
              : this.circuit.getComponent(e.id);
            if (comp) {
              comp.state = this.cloneState(e.state);
              if (Array.isArray(e.internalComps) && Array.isArray(comp._internalComps)) {
                for (let m = 0; m < e.internalComps.length && m < comp._internalComps.length; m++) {
                  this._restoreComponentSnapshot(comp._internalComps[m], e.internalComps[m]);
                }
              }
            }
          }
          const wires = this.circuit.wires;
          const wireWords = snap.wireWords;
          const wLimit = Math.min(snap.wireLen, wires.length);
          for (let i = 0; i < wLimit; i++) {
            wires[i].level = (wireWords[i >>> 5] >>> (i & 31)) & 1;
          }
          return;
        }
        if (snap.compact) {
          const comps = this.circuit.components;
          const compIds = snap.compIds;
          const count = compIds.length;
          const sameOrder = comps.length === count;
          let inOff = 0;
          let outOff = 0;
          let nextOff = 0;
          for (let i = 0; i < count; i++) {
            const ic = snap.inCounts[i];
            const oc = snap.outCounts[i];
            const nc = snap.nextCounts[i];
            const comp = (sameOrder && comps[i] && comps[i].id === compIds[i])
              ? comps[i]
              : this.circuit.getComponent(compIds[i]);
            if (comp) {
              const ins = comp.inputs;
              const inLimit = Math.min(ic, ins.length);
              for (let p = 0; p < inLimit; p++) ins[p].value = snap.inVals[inOff + p];

              const outs = comp.outputs;
              const outLimit = Math.min(oc, outs.length);
              for (let p = 0; p < outLimit; p++) outs[p].value = snap.outVals[outOff + p];

              const nexts = comp.nextOutputs;
              if (nexts) {
                const nextLimit = Math.min(nc, nexts.length);
                for (let p = 0; p < nextLimit; p++) nexts[p] = snap.nextVals[nextOff + p];
              }

              if (comp.state) {
                comp.state.delayTimer = 0;
                comp.state.pendingOutput = null;
                comp.state.pendingOutputs = null;
                comp.state.delayLine = null;
              }
            }
            inOff += ic;
            outOff += oc;
            nextOff += nc;
          }
          const entries = snap.statefulEntries;
          for (let k = 0; k < entries.length; k++) {
            const e = entries[k];
            const comp = (sameOrder && comps[e.idx] && comps[e.idx].id === e.id)
              ? comps[e.idx]
              : this.circuit.getComponent(e.id);
            if (comp) {
              comp.state = this.cloneState(e.state);
              if (Array.isArray(e.internalComps) && Array.isArray(comp._internalComps)) {
                for (let m = 0; m < e.internalComps.length && m < comp._internalComps.length; m++) {
                  this._restoreComponentSnapshot(comp._internalComps[m], e.internalComps[m]);
                }
              }
            }
          }
        } else if (snap.comps) {
          for (let s = 0; s < snap.comps.length; s++) {
            const cs = snap.comps[s];
            const comp = this.circuit.getComponent(cs.id);
            if (comp) {
              this._restoreComponentSnapshot(comp, cs);
            }
          }
        }
        if (snap.wireLevels) {
          const wires = this.circuit.wires;
          for (let i = 0; i < snap.wireLevels.length && i < wires.length; i++) {
            wires[i].level = snap.wireLevels[i];
          }
        } else if (snap.wires) {
          for (let s = 0; s < snap.wires.length; s++) {
            const ws = snap.wires[s];
            const w = this.circuit.getWire(ws.id);
            if (w) {
              w.level = ws.level;
            }
          }
        }
      }

      scrubToTick(targetTick) {
        if (!this._isScrubbed && this.tickCount === targetTick) {
          return true;
        }
        if (this._headSnapshot && this._headSnapshot.tickCount === targetTick) {
          this.restoreSnapshot(this._headSnapshot);
          this._isScrubbed = false;
          this._headSnapshot = null;
          return true;
        }
        if (!this._historyRing || this._historyRing.length === 0) return false;
        const snap = this._historyRing.findByTick(targetTick);
        if (!snap) return false;
        if (!this._isScrubbed) {
          this._headSnapshot = this.createSnapshot();
        }
        this.restoreSnapshot(snap);
        this._isScrubbed = true;
        return true;
      }

      stepBackTick() {
        if (this.mode !== 'sim' || this.running || this._historyRing.length === 0) return;
        if (this._isScrubbed && this._headSnapshot) {
          this.restoreSnapshot(this._headSnapshot);
          this._isScrubbed = false;
          this._headSnapshot = null;
        }
        const snap = this._historyRing.pop();
        this.restoreSnapshot(snap);
        this._headSnapshot = null;
        this.ringBuffer.rewind();
        if (typeof this.onUpdate === 'function') this.onUpdate();
      }

      stepCircuit(circuit) {
        if (!circuit) return;
        circuit.step();
      }

      stepTick() {
        if (this._isScrubbed && this._headSnapshot) {
          this.restoreSnapshot(this._headSnapshot);
          this._isScrubbed = false;
          this._headSnapshot = null;
        }
        const reuseSlot = this._historyRing.peekEvictSlot();
        this._historyRing.push(this.createSnapshot(reuseSlot));

        this.stepCircuit(this.circuit);
        if (this.secondaryCircuit && this.secondaryCircuit !== this.circuit) {
          this.stepCircuit(this.secondaryCircuit);
        }

        this.tickCount++;
        this._headSnapshot = null;

        const probeSamples = this._probeSamplesCache || new Map();
        probeSamples.clear();
        const probes = this.circuit.probes;
        for (let i = 0; i < probes.length; i++) {
          const probe = probes[i];
          if (probe.compId) {
            const comp = this.circuit.getComponent(probe.compId);
            if (comp) {
              const value = comp.type === 'INPUT_PIN'
                ? (comp.outputs[0]?.value || 0)
                : (comp.getEffectiveInputValue ? comp.getEffectiveInputValue(0) : (comp.inputs[0]?.value || 0));
              probeSamples.set(probe.id, value ? 1 : 0);
            } else {
              probeSamples.set(probe.id, 0);
            }
            continue;
          }
          const wire = this.circuit.getWire(probe.wireId);
          probeSamples.set(probe.id, wire ? wire.level : 0);
        }
        if (this.circuit._probeCompCount > 0) {
          const comps = this.circuit.components;
          for (let i = 0; i < comps.length; i++) {
            const comp = comps[i];
            if (comp.type === 'PROBE') {
              probeSamples.set(comp.id, comp.inputs[0]?.value || 0);
            }
          }
        }
        this.ringBuffer.record(this.tickCount, probeSamples);

        if (!this._deferTickUpdate && typeof this.onUpdate === 'function') this.onUpdate();
      }

      loop(now) {
        if (!this.running) return;
        const dt = Math.max(0, Math.min(250, now - this.lastFrameTime));
        this.lastFrameTime = now;
        this.accumulator += dt;

        const interval = 1000 / this.frequency;
        let ticksThisFrame = 0;
        // Catch-up ticks of one frame share a single UI refresh: intermediate states are never painted anyway.
        this._deferTickUpdate = true;
        try {
          while (this.accumulator >= interval && ticksThisFrame < 5) {
            this.stepTick();
            this.accumulator -= interval;
            ticksThisFrame++;
          }
        } finally {
          this._deferTickUpdate = false;
        }
        if (ticksThisFrame > 0 && typeof this.onUpdate === 'function') this.onUpdate();
        if (this.accumulator > interval * 2) {
          this.accumulator = interval;
        }

        this.rafId = (typeof requestAnimationFrame === 'function') ? requestAnimationFrame((t) => this.loop(t)) : null;
      }
    }

    /**
     * Built-in Demo Circuit Presets
     */
    const DEMO_PRESETS = {
      bcd_clock: {
        version: 1,
        components: [
          { id: 'c_clk', type: 'CLOCK',     x: 80,  y: 140, params: { label: 'Taktgeber', halfPeriod: 2 } },
          { id: 'c_en',  type: 'SWITCH',    x: 80,  y: 180, params: { label: 'Enable (EN)', initialValue: 1 } },
          { id: 'c_rst', type: 'BUTTON',    x: 80,  y: 220, params: { label: 'Reset (RST)' } },
          { id: 'c_cnt', type: 'COUNTER',   x: 260, y: 140, params: { label: 'BCD-Counter', mode: 'bcd' } },
          { id: 'c_dec', type: 'BCD_DEC',   x: 480, y: 120, params: { label: 'BCD->7Seg', hexMode: true } },
          { id: 'c_seg', type: 'SEVEN_SEG', x: 700, y: 120, params: { label: 'Digitalziffer', color: 'green' } },
          { id: 'c_led_co', type: 'LED',    x: 480, y: 220, params: { label: 'Carry (CO)', color: 'yellow' } }
        ],
        wires: [
          { id: 'w1', fromCompId: 'c_clk', fromPin: 0, toCompId: 'c_cnt', toPin: 0 },
          { id: 'w2', fromCompId: 'c_en',  fromPin: 0, toCompId: 'c_cnt', toPin: 1 },
          { id: 'w3', fromCompId: 'c_rst', fromPin: 0, toCompId: 'c_cnt', toPin: 2 },
          { id: 'w4', fromCompId: 'c_cnt', fromPin: 0, toCompId: 'c_dec', toPin: 0 },
          { id: 'w5', fromCompId: 'c_cnt', fromPin: 1, toCompId: 'c_dec', toPin: 1 },
          { id: 'w6', fromCompId: 'c_cnt', fromPin: 2, toCompId: 'c_dec', toPin: 2 },
          { id: 'w7', fromCompId: 'c_cnt', fromPin: 3, toCompId: 'c_dec', toPin: 3 },
          { id: 'w8', fromCompId: 'c_cnt', fromPin: 4, toCompId: 'c_led_co', toPin: 0 },
          { id: 'w9',  fromCompId: 'c_dec', fromPin: 0, toCompId: 'c_seg', toPin: 0 },
          { id: 'w10', fromCompId: 'c_dec', fromPin: 1, toCompId: 'c_seg', toPin: 1 },
          { id: 'w11', fromCompId: 'c_dec', fromPin: 2, toCompId: 'c_seg', toPin: 2 },
          { id: 'w12', fromCompId: 'c_dec', fromPin: 3, toCompId: 'c_seg', toPin: 3 },
          { id: 'w13', fromCompId: 'c_dec', fromPin: 4, toCompId: 'c_seg', toPin: 4 },
          { id: 'w14', fromCompId: 'c_dec', fromPin: 5, toCompId: 'c_seg', toPin: 5 },
          { id: 'w15', fromCompId: 'c_dec', fromPin: 6, toCompId: 'c_seg', toPin: 6 }
        ],
        probes: [
          { id: 'p_clk', wireId: 'w1', name: 'CLK', color: '#00b0ff', offsetRatio: 0.5 },
          { id: 'p_q0',  wireId: 'w4', name: 'Q0 (LSB)', color: '#00e676', offsetRatio: 0.35 },
          { id: 'p_q1',  wireId: 'w5', name: 'Q1', color: '#ffb300', offsetRatio: 0.5 },
          { id: 'p_q2',  wireId: 'w6', name: 'Q2', color: '#ff4081', offsetRatio: 0.65 },
          { id: 'p_q3',  wireId: 'w7', name: 'Q3 (MSB)', color: '#b388ff', offsetRatio: 0.8 }
        ]
      },
      lfsr_light: {
        version: 1,
        components: [
          { id: 'l_din',  type: 'SWITCH',    x: 60,  y: 80,  params: { label: 'Seed (DIN)', initialValue: 1 } },
          { id: 'l_clk',  type: 'CLOCK',     x: 60,  y: 180, params: { label: 'System-Takt', halfPeriod: 2 } },
          { id: 'l_rst',  type: 'SWITCH',    x: 60,  y: 260, params: { label: 'Reset (RST)', initialValue: 0 } },
          { id: 'l_xor',  type: 'XOR',       x: 220, y: 80,  params: { label: 'LFSR-XOR', numInputs: 3, xorMode: 'parity' } },
          { id: 'l_sipo', type: 'SHIFT_REG', x: 400, y: 140, params: { label: '4-Bit SIPO' } },
          { id: 'l_led0', type: 'LED',       x: 640, y: 140, params: { label: 'Lampe Q0', color: 'green' } },
          { id: 'l_led1', type: 'LED',       x: 640, y: 180, params: { label: 'Lampe Q1', color: 'yellow' } },
          { id: 'l_led2', type: 'LED',       x: 640, y: 240, params: { label: 'Lampe Q2', color: 'blue' } },
          { id: 'l_led3', type: 'LED',       x: 640, y: 300, params: { label: 'Lampe Q3', color: 'red' } }
        ],
        wires: [
          { id: 'lw1', fromCompId: 'l_din',  fromPin: 0, toCompId: 'l_xor',  toPin: 0 },
          { id: 'lw2', fromCompId: 'l_sipo', fromPin: 2, toCompId: 'l_xor',  toPin: 1, waypoints: [{ x: 570, y: 220 }, { x: 570, y: 260 }, { x: 720, y: 260 }, { x: 720, y: 400 }, { x: 180, y: 400 }, { x: 180, y: 120 }] },
          { id: 'lw3', fromCompId: 'l_sipo', fromPin: 3, toCompId: 'l_xor',  toPin: 2, waypoints: [{ x: 540, y: 240 }, { x: 540, y: 320 }, { x: 700, y: 320 }, { x: 700, y: 370 }, { x: 200, y: 370 }, { x: 200, y: 140 }] },
          { id: 'lw4', fromCompId: 'l_xor',  fromPin: 0, toCompId: 'l_sipo', toPin: 0 },
          { id: 'lw5', fromCompId: 'l_clk',  fromPin: 0, toCompId: 'l_sipo', toPin: 1 },
          { id: 'lw6', fromCompId: 'l_rst',  fromPin: 0, toCompId: 'l_sipo', toPin: 2 },
          { id: 'lw7',  fromCompId: 'l_sipo', fromPin: 0, toCompId: 'l_led0', toPin: 0 },
          { id: 'lw8',  fromCompId: 'l_sipo', fromPin: 1, toCompId: 'l_led1', toPin: 0 },
          { id: 'lw9',  fromCompId: 'l_sipo', fromPin: 2, toCompId: 'l_led2', toPin: 0, waypoints: [{ x: 570, y: 220 }, { x: 570, y: 260 }] },
          { id: 'lw10', fromCompId: 'l_sipo', fromPin: 3, toCompId: 'l_led3', toPin: 0, waypoints: [{ x: 540, y: 240 }, { x: 540, y: 320 }] }
        ],
        probes: [
          { id: 'lp_clk', wireId: 'lw5', name: 'CLK', color: '#00b0ff', offsetRatio: 0.5 },
          { id: 'lp_q0',  wireId: 'lw7', name: 'Q0',  color: '#00e676', offsetRatio: 0.4 },
          { id: 'lp_q1',  wireId: 'lw8', name: 'Q1',  color: '#ffd600', offsetRatio: 0.5 },
          { id: 'lp_q2',  wireId: 'lw9', name: 'Q2',  color: '#00b0ff', offsetRatio: 0.75 },
          { id: 'lp_q3',  wireId: 'lw10', name: 'Q3', color: '#ff5252', offsetRatio: 0.75 }
        ]
      },
      full_adder: {
        version: 1,
        components: [
          { id: 'fa_a',    type: 'SWITCH', x: 60,  y: 80,  params: { label: 'Eingang A', initialValue: 1 } },
          { id: 'fa_b',    type: 'SWITCH', x: 60,  y: 160, params: { label: 'Eingang B', initialValue: 1 } },
          { id: 'fa_cin',  type: 'SWITCH', x: 60,  y: 260, params: { label: 'Carry-In (Cin)', initialValue: 0 } },
          { id: 'fa_xor1', type: 'XOR',    x: 220, y: 100, params: { label: 'XOR-1 (A⊕B)', numInputs: 2 } },
          { id: 'fa_xor2', type: 'XOR',    x: 420, y: 100, params: { label: 'XOR-2 (Summe)', numInputs: 2 } },
          { id: 'fa_and1', type: 'AND',    x: 220, y: 220, params: { label: 'AND-1 (A·B)', numInputs: 2 } },
          { id: 'fa_and2', type: 'AND',    x: 420, y: 220, params: { label: 'AND-2', numInputs: 2 } },
          { id: 'fa_or',   type: 'OR',     x: 600, y: 220, params: { label: 'OR (Cout)', numInputs: 2 } },
          { id: 'fa_led_s',  type: 'LED',  x: 600, y: 100, params: { label: 'Summe (S)', color: 'green' } },
          { id: 'fa_led_co', type: 'LED',  x: 760, y: 220, params: { label: 'Carry-Out (Cout)', color: 'red' } }
        ],
        wires: [
          { id: 'faw1', fromCompId: 'fa_a', fromPin: 0, toCompId: 'fa_xor1', toPin: 0 },
          { id: 'faw2', fromCompId: 'fa_b', fromPin: 0, toCompId: 'fa_xor1', toPin: 1 },
          { id: 'faw3', fromCompId: 'fa_a', fromPin: 0, toCompId: 'fa_and1', toPin: 0 },
          { id: 'faw4', fromCompId: 'fa_b', fromPin: 0, toCompId: 'fa_and1', toPin: 1 },
          { id: 'faw5', fromCompId: 'fa_xor1', fromPin: 0, toCompId: 'fa_xor2', toPin: 0 },
          { id: 'faw6', fromCompId: 'fa_xor1', fromPin: 0, toCompId: 'fa_and2', toPin: 1 },
          { id: 'faw7', fromCompId: 'fa_cin', fromPin: 0, toCompId: 'fa_xor2', toPin: 1 },
          { id: 'faw8', fromCompId: 'fa_cin', fromPin: 0, toCompId: 'fa_and2', toPin: 0 },
          { id: 'faw9', fromCompId: 'fa_xor2', fromPin: 0, toCompId: 'fa_led_s', toPin: 0 },
          { id: 'faw10', fromCompId: 'fa_and1', fromPin: 0, toCompId: 'fa_or', toPin: 1 },
          { id: 'faw11', fromCompId: 'fa_and2', fromPin: 0, toCompId: 'fa_or', toPin: 0 },
          { id: 'faw12', fromCompId: 'fa_or', fromPin: 0, toCompId: 'fa_led_co', toPin: 0 }
        ],
        probes: [
          { id: 'fap_a',   wireId: 'faw1', name: 'A',    color: '#00b0ff', offsetRatio: 0.4 },
          { id: 'fap_b',   wireId: 'faw2', name: 'B',    color: '#ffd600', offsetRatio: 0.5 },
          { id: 'fap_cin', wireId: 'faw7', name: 'Cin',  color: '#ff4081', offsetRatio: 0.35 },
          { id: 'fap_s',   wireId: 'faw9', name: 'S',    color: '#00e676', offsetRatio: 0.5 },
          { id: 'fap_co',  wireId: 'faw12', name: 'Cout', color: '#ff5252', offsetRatio: 0.5 }
        ]
      },
      sr_latch: {
        version: 1,
        components: [
          { id: 'sr_r', type: 'BUTTON', x: 80,  y: 80,  params: { label: 'Reset (R)' } },
          { id: 'sr_s', type: 'BUTTON', x: 80,  y: 220, params: { label: 'Set (S)' } },
          { id: 'sr_nor1', type: 'NOR', x: 260, y: 80,  params: { label: 'NOR-1', numInputs: 2 } },
          { id: 'sr_nor2', type: 'NOR', x: 260, y: 220, params: { label: 'NOR-2', numInputs: 2 } },
          { id: 'sr_led_q',  type: 'LED', x: 480, y: 80,  params: { label: 'Ausgang Q', color: 'green' } },
          { id: 'sr_led_qn', type: 'LED', x: 480, y: 220, params: { label: 'Ausgang /Q', color: 'red' } }
        ],
        wires: [
          { id: 'srw1', fromCompId: 'sr_r', fromPin: 0, toCompId: 'sr_nor1', toPin: 0 },
          { id: 'srw2', fromCompId: 'sr_s', fromPin: 0, toCompId: 'sr_nor2', toPin: 1 },
          { id: 'srw3', fromCompId: 'sr_nor1', fromPin: 0, toCompId: 'sr_led_q', toPin: 0 },
          { id: 'srw4', fromCompId: 'sr_nor2', fromPin: 0, toCompId: 'sr_led_qn', toPin: 0 },
          { id: 'srw5', fromCompId: 'sr_nor1', fromPin: 0, toCompId: 'sr_nor2', toPin: 0, waypoints: [{ x: 380, y: 100 }, { x: 380, y: 170 }, { x: 220, y: 170 }, { x: 220, y: 230 }] },
          { id: 'srw6', fromCompId: 'sr_nor2', fromPin: 0, toCompId: 'sr_nor1', toPin: 1, waypoints: [{ x: 400, y: 240 }, { x: 400, y: 190 }, { x: 200, y: 190 }, { x: 200, y: 120 }] }
        ],
        probes: [
          { id: 'srp_r',  wireId: 'srw1', name: 'R',  color: '#ff5252', offsetRatio: 0.5 },
          { id: 'srp_s',  wireId: 'srw2', name: 'S',  color: '#00e676', offsetRatio: 0.5 },
          { id: 'srp_q',  wireId: 'srw3', name: 'Q',  color: '#00b0ff', offsetRatio: 0.4 },
          { id: 'srp_qn', wireId: 'srw4', name: '/Q', color: '#ffb300', offsetRatio: 0.4 }
        ]
      },
      mux_2to1: {
        version: 1,
        components: [
          { id: 'mx_d0',  type: 'SWITCH', x: 80,  y: 80,  params: { label: 'Daten D0', initialValue: 1 } },
          { id: 'mx_d1',  type: 'SWITCH', x: 80,  y: 180, params: { label: 'Daten D1', initialValue: 0 } },
          { id: 'mx_sel', type: 'SWITCH', x: 80,  y: 280, params: { label: 'Select (S)', initialValue: 0 } },
          { id: 'mx_not', type: 'NOT',    x: 240, y: 280, params: { label: 'NOT (S)' } },
          { id: 'mx_and0', type: 'AND',   x: 400, y: 90,  params: { label: 'AND-0 (D0·!S)', numInputs: 2 } },
          { id: 'mx_and1', type: 'AND',   x: 400, y: 200, params: { label: 'AND-1 (D1·S)', numInputs: 2 } },
          { id: 'mx_or',   type: 'OR',    x: 580, y: 140, params: { label: 'OR', numInputs: 2 } },
          { id: 'mx_led',  type: 'LED',   x: 740, y: 140, params: { label: 'Ausgang (Y)', color: 'blue' } }
        ],
        wires: [
          { id: 'mxw1', fromCompId: 'mx_d0',  fromPin: 0, toCompId: 'mx_and0', toPin: 0 },
          { id: 'mxw2', fromCompId: 'mx_d1',  fromPin: 0, toCompId: 'mx_and1', toPin: 0 },
          { id: 'mxw3', fromCompId: 'mx_sel', fromPin: 0, toCompId: 'mx_not',  toPin: 0 },
          { id: 'mxw4', fromCompId: 'mx_not', fromPin: 0, toCompId: 'mx_and0', toPin: 1 },
          { id: 'mxw5', fromCompId: 'mx_sel', fromPin: 0, toCompId: 'mx_and1', toPin: 1 },
          { id: 'mxw6', fromCompId: 'mx_and0', fromPin: 0, toCompId: 'mx_or',   toPin: 0 },
          { id: 'mxw7', fromCompId: 'mx_and1', fromPin: 0, toCompId: 'mx_or',   toPin: 1 },
          { id: 'mxw8', fromCompId: 'mx_or',   fromPin: 0, toCompId: 'mx_led',  toPin: 0 }
        ],
        probes: [
          { id: 'mxp_d0',  wireId: 'mxw1', name: 'D0',  color: '#00e676', offsetRatio: 0.4 },
          { id: 'mxp_d1',  wireId: 'mxw2', name: 'D1',  color: '#ffd600', offsetRatio: 0.4 },
          { id: 'mxp_sel', wireId: 'mxw3', name: 'SEL', color: '#00b0ff', offsetRatio: 0.4 },
          { id: 'mxp_y',   wireId: 'mxw8', name: 'Y',   color: '#b388ff', offsetRatio: 0.5 }
        ]
      },
      binary_counter_4bit: {
        version: 1,
        components: [
          { id: 'bc_clk', type: 'CLOCK',   x: 80,  y: 100, params: { label: 'Takt (CLK)', halfPeriod: 2 } },
          { id: 'bc_en',  type: 'SWITCH',  x: 80,  y: 180, params: { label: 'Enable (EN)', initialValue: 1 } },
          { id: 'bc_rst', type: 'BUTTON',  x: 80,  y: 260, params: { label: 'Reset (RST)' } },
          { id: 'bc_cnt', type: 'COUNTER', x: 260, y: 120, params: { label: '4-Bit Binärzähler', mode: 'binary' } },
          { id: 'bc_l0',  type: 'LED',     x: 500, y: 100, params: { label: 'Bit 0 (LSB)', color: 'green' } },
          { id: 'bc_l1',  type: 'LED',     x: 500, y: 160, params: { label: 'Bit 1', color: 'yellow' } },
          { id: 'bc_l2',  type: 'LED',     x: 500, y: 220, params: { label: 'Bit 2', color: 'blue' } },
          { id: 'bc_l3',  type: 'LED',     x: 500, y: 280, params: { label: 'Bit 3 (MSB)', color: 'red' } },
          { id: 'bc_lco', type: 'LED',     x: 500, y: 340, params: { label: 'Carry (CO)', color: 'yellow' } }
        ],
        wires: [
          { id: 'bcw1', fromCompId: 'bc_clk', fromPin: 0, toCompId: 'bc_cnt', toPin: 0 },
          { id: 'bcw2', fromCompId: 'bc_en',  fromPin: 0, toCompId: 'bc_cnt', toPin: 1 },
          { id: 'bcw3', fromCompId: 'bc_rst', fromPin: 0, toCompId: 'bc_cnt', toPin: 2 },
          { id: 'bcw4', fromCompId: 'bc_cnt', fromPin: 0, toCompId: 'bc_l0',  toPin: 0 },
          { id: 'bcw5', fromCompId: 'bc_cnt', fromPin: 1, toCompId: 'bc_l1',  toPin: 0 },
          { id: 'bcw6', fromCompId: 'bc_cnt', fromPin: 2, toCompId: 'bc_l2',  toPin: 0 },
          { id: 'bcw7', fromCompId: 'bc_cnt', fromPin: 3, toCompId: 'bc_l3',  toPin: 0 },
          { id: 'bcw8', fromCompId: 'bc_cnt', fromPin: 4, toCompId: 'bc_lco', toPin: 0 }
        ],
        probes: [
          { id: 'bcp_clk', wireId: 'bcw1', name: 'CLK', color: '#00b0ff', offsetRatio: 0.5 },
          { id: 'bcp_q0',  wireId: 'bcw4', name: 'Q0',  color: '#00e676', offsetRatio: 0.5 },
          { id: 'bcp_q1',  wireId: 'bcw5', name: 'Q1',  color: '#ffd600', offsetRatio: 0.5 },
          { id: 'bcp_q2',  wireId: 'bcw6', name: 'Q2',  color: '#00b0ff', offsetRatio: 0.5 },
          { id: 'bcp_q3',  wireId: 'bcw7', name: 'Q3',  color: '#ff5252', offsetRatio: 0.5 }
        ]
      },
      jk_counter: {
        version: 1,
        components: [
          { id: 'jk_clk',  type: 'CLOCK',  x: 60,  y: 140, params: { label: 'Takt (CLK)', halfPeriod: 2 } },
          { id: 'jk_hi',   type: 'SWITCH', x: 60,  y: 60,  params: { label: 'High (J=K=1)', initialValue: 1 } },
          { id: 'jk_ff0',  type: 'JK_FF',  x: 220, y: 100, params: { label: 'Bit 0 (LSB)', trigger: 'falling' } },
          { id: 'jk_ff1',  type: 'JK_FF',  x: 420, y: 100, params: { label: 'Bit 1', trigger: 'falling' } },
          { id: 'jk_ff2',  type: 'JK_FF',  x: 620, y: 100, params: { label: 'Bit 2 (MSB)', trigger: 'falling' } },
          { id: 'jk_l0',   type: 'LED',    x: 340, y: 220, params: { label: 'Q0 (LSB)', color: 'green' } },
          { id: 'jk_l1',   type: 'LED',    x: 540, y: 220, params: { label: 'Q1', color: 'yellow' } },
          { id: 'jk_l2',   type: 'LED',    x: 740, y: 220, params: { label: 'Q2 (MSB)', color: 'blue' } }
        ],
        wires: [
          { id: 'jkw_j0', fromCompId: 'jk_hi',  fromPin: 0, toCompId: 'jk_ff0', toPin: 0 },
          { id: 'jkw_k0', fromCompId: 'jk_hi',  fromPin: 0, toCompId: 'jk_ff0', toPin: 2 },
          { id: 'jkw_c0', fromCompId: 'jk_clk', fromPin: 0, toCompId: 'jk_ff0', toPin: 1 },
          { id: 'jkw_j1', fromCompId: 'jk_hi',  fromPin: 0, toCompId: 'jk_ff1', toPin: 0 },
          { id: 'jkw_k1', fromCompId: 'jk_hi',  fromPin: 0, toCompId: 'jk_ff1', toPin: 2 },
          { id: 'jkw_c1', fromCompId: 'jk_ff0', fromPin: 0, toCompId: 'jk_ff1', toPin: 1 },
          { id: 'jkw_j2', fromCompId: 'jk_hi',  fromPin: 0, toCompId: 'jk_ff2', toPin: 0 },
          { id: 'jkw_k2', fromCompId: 'jk_hi',  fromPin: 0, toCompId: 'jk_ff2', toPin: 2 },
          { id: 'jkw_c2', fromCompId: 'jk_ff1', fromPin: 0, toCompId: 'jk_ff2', toPin: 1 },
          { id: 'jkw_out0', fromCompId: 'jk_ff0', fromPin: 0, toCompId: 'jk_l0', toPin: 0 },
          { id: 'jkw_out1', fromCompId: 'jk_ff1', fromPin: 0, toCompId: 'jk_l1', toPin: 0 },
          { id: 'jkw_out2', fromCompId: 'jk_ff2', fromPin: 0, toCompId: 'jk_l2', toPin: 0 }
        ],
        probes: [
          { id: 'jkp_clk', wireId: 'jkw_c0',   name: 'CLK', color: '#00b0ff', offsetRatio: 0.5 },
          { id: 'jkp_q0',  wireId: 'jkw_out0', name: 'Q0',  color: '#00e676', offsetRatio: 0.5 },
          { id: 'jkp_q1',  wireId: 'jkw_out1', name: 'Q1',  color: '#ffd600', offsetRatio: 0.5 },
          { id: 'jkp_q2',  wireId: 'jkw_out2', name: 'Q2',  color: '#00b0ff', offsetRatio: 0.5 }
        ]
      },
      d_shift_reg: {
        version: 1,
        components: [
          { id: 'd_din', type: 'SWITCH', x: 60,  y: 80,  params: { label: 'Daten-In (DIN)', initialValue: 1 } },
          { id: 'd_clk', type: 'CLOCK',  x: 60,  y: 180, params: { label: 'Takt (CLK)', halfPeriod: 3 } },
          { id: 'd_ff0', type: 'D_FF',   x: 220, y: 100, params: { label: 'Stufe 0' } },
          { id: 'd_ff1', type: 'D_FF',   x: 420, y: 100, params: { label: 'Stufe 1' } },
          { id: 'd_ff2', type: 'D_FF',   x: 620, y: 100, params: { label: 'Stufe 2' } },
          { id: 'd_l0',  type: 'LED',    x: 340, y: 220, params: { label: 'Q0', color: 'green' } },
          { id: 'd_l1',  type: 'LED',    x: 540, y: 220, params: { label: 'Q1', color: 'yellow' } },
          { id: 'd_l2',  type: 'LED',    x: 740, y: 220, params: { label: 'Q2', color: 'red' } }
        ],
        wires: [
          { id: 'dw_din', fromCompId: 'd_din', fromPin: 0, toCompId: 'd_ff0', toPin: 0 },
          { id: 'dw_c0',  fromCompId: 'd_clk', fromPin: 0, toCompId: 'd_ff0', toPin: 1 },
          { id: 'dw_c1',  fromCompId: 'd_clk', fromPin: 0, toCompId: 'd_ff1', toPin: 1 },
          { id: 'dw_c2',  fromCompId: 'd_clk', fromPin: 0, toCompId: 'd_ff2', toPin: 1 },
          { id: 'dw_q0_d1', fromCompId: 'd_ff0', fromPin: 0, toCompId: 'd_ff1', toPin: 0 },
          { id: 'dw_q1_d2', fromCompId: 'd_ff1', fromPin: 0, toCompId: 'd_ff2', toPin: 0 },
          { id: 'dw_l0', fromCompId: 'd_ff0', fromPin: 0, toCompId: 'd_l0', toPin: 0 },
          { id: 'dw_l1', fromCompId: 'd_ff1', fromPin: 0, toCompId: 'd_l1', toPin: 0 },
          { id: 'dw_l2', fromCompId: 'd_ff2', fromPin: 0, toCompId: 'd_l2', toPin: 0 }
        ],
        probes: [
          { id: 'dp_din', wireId: 'dw_din', name: 'DIN', color: '#ff5252', offsetRatio: 0.5 },
          { id: 'dp_clk', wireId: 'dw_c0',  name: 'CLK', color: '#00b0ff', offsetRatio: 0.5 },
          { id: 'dp_q0',  wireId: 'dw_l0',  name: 'Q0',  color: '#00e676', offsetRatio: 0.5 },
          { id: 'dp_q1',  wireId: 'dw_l1',  name: 'Q1',  color: '#ffd600', offsetRatio: 0.5 },
          { id: 'dp_q2',  wireId: 'dw_l2',  name: 'Q2',  color: '#ff4081', offsetRatio: 0.5 }
        ]
      },
      t_divider: {
        version: 1,
        components: [
          { id: 't_clk', type: 'CLOCK',  x: 80,  y: 120, params: { label: 'Master-CLK (f)', halfPeriod: 2 } },
          { id: 't_hi',  type: 'SWITCH', x: 80,  y: 200, params: { label: 'T=1 (Toggle)', initialValue: 1 } },
          { id: 't_ff0', type: 'T_FF',   x: 260, y: 120, params: { label: 'T-FF (f / 2)' } },
          { id: 't_ff1', type: 'T_FF',   x: 480, y: 120, params: { label: 'T-FF (f / 4)' } },
          { id: 't_l0',  type: 'LED',    x: 400, y: 220, params: { label: 'f / 2', color: 'green' } },
          { id: 't_l1',  type: 'LED',    x: 620, y: 220, params: { label: 'f / 4', color: 'blue' } }
        ],
        wires: [
          { id: 'tw_c0',  fromCompId: 't_clk', fromPin: 0, toCompId: 't_ff0', toPin: 1 },
          { id: 'tw_t0',  fromCompId: 't_hi',  fromPin: 0, toCompId: 't_ff0', toPin: 0 },
          { id: 'tw_t1',  fromCompId: 't_hi',  fromPin: 0, toCompId: 't_ff1', toPin: 0 },
          { id: 'tw_c1',  fromCompId: 't_ff0', fromPin: 0, toCompId: 't_ff1', toPin: 1 },
          { id: 'tw_l0',  fromCompId: 't_ff0', fromPin: 0, toCompId: 't_l0',  toPin: 0 },
          { id: 'tw_l1',  fromCompId: 't_ff1', fromPin: 0, toCompId: 't_l1',  toPin: 0 }
        ],
        probes: [
          { id: 'tp_clk', wireId: 'tw_c0', name: 'f (CLK)', color: '#00b0ff', offsetRatio: 0.5 },
          { id: 'tp_q0',  wireId: 'tw_l0', name: 'f / 2',   color: '#00e676', offsetRatio: 0.5 },
          { id: 'tp_q1',  wireId: 'tw_l1', name: 'f / 4',   color: '#b388ff', offsetRatio: 0.5 }
        ]
      }
    };

    /**
     * ============================================================================
     * SCENARIO LIBRARY — from a single switch to complete state machines
     * ============================================================================
     * Scenarios are described as pure netlists (no coordinates). When a scenario is
     * loaded the Auto-Align engine places the parts and routes the wires, so every
     * scenario doubles as a regression test for the layout quality.
     */
    class ScenarioBuilder {
      constructor() {
        this.components = [];
        this.wires = [];
        this.probes = [];
      }

      add(type, label, params = {}) {
        const id = `n${this.components.length + 1}`;
        this.components.push({ id, type, x: 0, y: this.components.length * 100, params: Object.assign({ label }, params) });
        return id;
      }

      sw(label, on = 0) { return this.add('SWITCH', label, { initialValue: on ? 1 : 0 }); }
      btn(label) { return this.add('BUTTON', label); }
      clk(label = 'Takt', halfPeriod = 2) { return this.add('CLOCK', label, { halfPeriod }); }
      one(label = 'Dauer-1') { return this.add('CONST', label, { value: 1 }); }
      zero(label = 'Dauer-0') { return this.add('CONST', label, { value: 0 }); }
      pin(label, value = 0) { return this.add('INPUT_PIN', label, { label, initialValue: value ? 1 : 0 }); }
      out(label) { return this.add('OUTPUT_PIN', label, { label }); }
      led(label, color = 'green') { return this.add('LED', label, { color }); }
      gate(type, label, numInputs = 2) { return this.add(type, label, { numInputs }); }
      not(label = 'NOT') { return this.add('NOT', label); }

      /** from: id | [id, outPin]   to: id | [id, inPin] */
      w(from, to, toPin = 0) {
        const f = Array.isArray(from) ? from : [from, 0];
        const t = Array.isArray(to) ? to : [to, toPin];
        const id = `w${this.wires.length + 1}`;
        this.wires.push({ id, fromCompId: f[0], fromPin: f[1], toCompId: t[0], toPin: t[1] });
        return id;
      }

      probe(wireId, name, color = null) {
        const idx = this.probes.length;
        this.probes.push({ id: `p${idx + 1}`, wireId, name, color: color || PROBE_PALETTE[idx % PROBE_PALETTE.length], offsetRatio: 0.5 });
      }

      toJSON() {
        return { version: 1, components: this.components, wires: this.wires, probes: this.probes };
      }
    }

    const SCENARIO_LEVELS = [
      { id: 1, title: 'Einstieg', hint: 'Ein Schalter, ein Gatter, eine Lampe', color: '#00e676' },
      { id: 2, title: 'Grundlagen', hint: 'Mehrere Gatter arbeiten zusammen', color: '#00b0ff' },
      { id: 3, title: 'Aufbau', hint: 'Rechnen, Auswählen und erstes Speichern', color: '#ffb300' },
      { id: 4, title: 'Fortgeschritten', hint: 'Takt, Zähler und Schieberegister', color: '#ff6e40' },
      { id: 5, title: 'Meister', hint: 'Rechenwerke und Automaten', color: '#b388ff' }
    ];

    const SCENARIOS = [
      {
        key: 'switch_led', level: 1, title: 'Schalter & Lampe',
        summary: 'Die kleinste Schaltung überhaupt: Ein Schalter gibt 1 oder 0 aus, die Lampe zeigt das Signal an.',
        tryIt: ['Klicke auf den Schalter – die Leitung leuchtet grün, sobald sie eine 1 führt.', 'Ziehe weitere Bauteile aus der Palette links auf die Fläche.'],
        tags: ['Eingang', 'Ausgang'],
        truth: { in: ['Schalter'], out: { 'Lampe': (s) => s } },
        build: (b) => { const s = b.sw('Schalter'); const l = b.led('Lampe', 'yellow'); b.w(s, l); }
      },
      {
        key: 'not_gate', level: 1, title: 'Der Inverter (NICHT)',
        summary: 'Ein NOT-Gatter dreht das Signal um: aus 1 wird 0, aus 0 wird 1.',
        tryIt: ['Schalte A um und vergleiche die beiden Lampen – sie sind immer gegensätzlich.'],
        tags: ['NOT'],
        truth: { in: ['A'], out: { 'A (Original)': (a) => a, 'NICHT A': (a) => 1 - a } },
        build: (b) => {
          const a = b.sw('A', 1); const n = b.not('NOT');
          const l1 = b.led('A (Original)', 'blue'); const l2 = b.led('NICHT A', 'red');
          b.w(a, l1); b.w(a, n); b.w(n, l2);
        }
      },
      {
        key: 'and_gate', level: 1, title: 'UND: Zwei-Hand-Sicherung',
        summary: 'Eine Presse darf nur laufen, wenn beide Hände am Schalter sind. Das AND-Gatter gibt nur dann 1 aus, wenn alle Eingänge 1 sind.',
        tryIt: ['Schalte erst eine, dann beide Hände ein.', 'Öffne „Analyse → Wahrheitstabelle“ (Strg+T) für alle vier Kombinationen.'],
        tags: ['AND'],
        truth: { in: ['Hand links', 'Hand rechts'], out: { 'Presse läuft': (a, c) => a & c } },
        build: (b) => {
          const a = b.sw('Hand links'); const c = b.sw('Hand rechts'); const g = b.gate('AND', 'UND');
          const l = b.led('Presse läuft', 'green'); b.w(a, g, 0); b.w(c, g, 1); b.w(g, l);
        }
      },
      {
        key: 'or_gate', level: 1, title: 'ODER: Die Türklingel',
        summary: 'Es klingelt, wenn an der Haustür ODER an der Wohnungstür gedrückt wird. Das OR-Gatter gibt 1 aus, sobald mindestens ein Eingang 1 ist.',
        tryIt: ['Halte einen Taster gedrückt – Taster liefern nur während des Klicks eine 1.'],
        tags: ['OR', 'Taster'],
        truth: { in: ['Haustür', 'Wohnungstür'], out: { 'Klingel': (a, c) => a | c } },
        build: (b) => {
          const a = b.btn('Haustür'); const c = b.btn('Wohnungstür'); const g = b.gate('OR', 'ODER');
          const l = b.led('Klingel', 'yellow'); b.w(a, g, 0); b.w(c, g, 1); b.w(g, l);
        }
      },
      {
        key: 'xor_gate', level: 1, title: 'XOR: Wechselschaltung im Treppenhaus',
        summary: 'Das Licht lässt sich von oben und von unten schalten. XOR gibt 1 aus, wenn die Eingänge verschieden sind.',
        tryIt: ['Schalte das Licht unten ein und oben wieder aus.'],
        tags: ['XOR'],
        truth: { in: ['Schalter unten', 'Schalter oben'], out: { 'Treppenlicht': (a, c) => a ^ c } },
        build: (b) => {
          const a = b.sw('Schalter unten'); const c = b.sw('Schalter oben', 1); const g = b.gate('XOR', 'XOR');
          const l = b.led('Treppenlicht', 'yellow'); b.w(a, g, 0); b.w(c, g, 1); b.w(g, l);
        }
      },
      {
        key: 'gates_overview', level: 1, title: 'Alle Grundgatter im Vergleich',
        summary: 'Zwei Eingänge, sechs Gatter: So siehst du auf einen Blick, wie sich AND, OR, NAND, NOR, XOR und XNOR unterscheiden.',
        tryIt: ['Probiere alle vier Kombinationen von A und B durch.', 'Wechsle unter „Norm“ zwischen DIN-, IEC- und ANSI-Symbolen.'],
        tags: ['Überblick'],
        truth: {
          in: ['A', 'B'],
          out: { 'AND': (a, c) => a & c, 'OR': (a, c) => a | c, 'NAND': (a, c) => 1 - (a & c), 'NOR': (a, c) => 1 - (a | c), 'XOR': (a, c) => a ^ c, 'XNOR': (a, c) => 1 - (a ^ c) }
        },
        build: (b) => {
          const a = b.sw('A', 1); const c = b.sw('B');
          const colors = ['green', 'blue', 'yellow', 'red', 'green', 'blue'];
          ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'].forEach((t, i) => {
            const g = b.gate(t, ''); const l = b.led(t, colors[i]);
            b.w(a, g, 0); b.w(c, g, 1); b.w(g, l);
          });
        }
      },

      {
        key: 'half_adder', level: 2, title: 'Halbaddierer',
        summary: 'Addiert zwei Bits: XOR liefert die Summe, AND den Übertrag. 1 + 1 ergibt binär 10.',
        tryIt: ['Schalte A und B ein: Summe 0, Übertrag 1.'],
        tags: ['Arithmetik'],
        truth: { in: ['A', 'B'], out: { 'Summe (S)': (a, c) => a ^ c, 'Übertrag (C)': (a, c) => a & c } },
        build: (b) => {
          const a = b.sw('A', 1); const c = b.sw('B');
          const x = b.gate('XOR', 'XOR'); const g = b.gate('AND', 'AND');
          const ls = b.led('Summe (S)', 'green'); const lc = b.led('Übertrag (C)', 'red');
          b.w(a, x, 0); b.w(c, x, 1); b.w(a, g, 0); b.w(c, g, 1); b.w(x, ls); b.w(g, lc);
        }
      },
      {
        key: 'mux_2to1', level: 2, title: '2:1-Multiplexer (Datenselektor)', legacy: 'mux_2to1',
        summary: 'Der Select-Eingang entscheidet, welcher der beiden Dateneingänge zum Ausgang durchgeschaltet wird.',
        tryIt: ['Stelle D0 = 1, D1 = 0 ein und schalte Select um.'],
        tags: ['Auswahl'],
        truth: { in: ['Daten D0', 'Daten D1', 'Select (S)'], out: { 'Ausgang (Y)': (d0, d1, s) => (s ? d1 : d0) } }
      },
      {
        key: 'majority', level: 2, title: 'Mehrheitsentscheid (2 aus 3)',
        summary: 'Drei Sensoren stimmen ab. Der Ausgang folgt der Mehrheit – einmal aus Gattern gebaut, einmal als fertiges Mehrheitsgatter.',
        tryIt: ['Schalte zwei beliebige Sensoren ein – beide Lampen müssen gleich reagieren.'],
        tags: ['Abstimmung', 'Fehlertoleranz'],
        truth: {
          in: ['Sensor A', 'Sensor B', 'Sensor C'],
          out: { 'Mehrheit (Gatter)': (a, c, d) => ((a + c + d) >= 2 ? 1 : 0), 'Mehrheit (Baustein)': (a, c, d) => ((a + c + d) >= 2 ? 1 : 0) }
        },
        build: (b) => {
          const a = b.sw('Sensor A', 1); const c = b.sw('Sensor B'); const d = b.sw('Sensor C');
          const g1 = b.gate('AND', 'A·B'); const g2 = b.gate('AND', 'A·C'); const g3 = b.gate('AND', 'B·C');
          const o = b.gate('OR', 'ODER', 3); const l1 = b.led('Mehrheit (Gatter)', 'green');
          const m = b.add('MAJORITY', 'Mehrheit'); const l2 = b.led('Mehrheit (Baustein)', 'blue');
          b.w(a, g1, 0); b.w(c, g1, 1); b.w(a, g2, 0); b.w(d, g2, 1); b.w(c, g3, 0); b.w(d, g3, 1);
          b.w(g1, o, 0); b.w(g2, o, 1); b.w(g3, o, 2); b.w(o, l1);
          b.w(a, m, 0); b.w(c, m, 1); b.w(d, m, 2); b.w(m, l2);
        }
      },
      {
        key: 'decoder_gates', level: 2, title: '2-zu-4-Decoder aus Gattern',
        summary: 'Zwei Adressbits wählen genau eine von vier Leitungen aus – das Grundprinzip jeder Speicheradressierung.',
        tryIt: ['Zähle mit A1 A0 von 00 bis 11 und beobachte, wie die 1 von Y0 nach Y3 wandert.'],
        tags: ['Adressierung'],
        truth: {
          in: ['A0', 'A1'],
          out: { 'Y0': (a0, a1) => (a0 + 2 * a1 === 0 ? 1 : 0), 'Y1': (a0, a1) => (a0 + 2 * a1 === 1 ? 1 : 0), 'Y2': (a0, a1) => (a0 + 2 * a1 === 2 ? 1 : 0), 'Y3': (a0, a1) => (a0 + 2 * a1 === 3 ? 1 : 0) }
        },
        build: (b) => {
          const a0 = b.sw('A0'); const a1 = b.sw('A1');
          const n0 = b.not('NOT A0'); const n1 = b.not('NOT A1');
          b.w(a0, n0); b.w(a1, n1);
          const src = [[n0, n1], [a0, n1], [n0, a1], [a0, a1]];
          const colors = ['green', 'yellow', 'blue', 'red'];
          src.forEach((pair, i) => {
            const g = b.gate('AND', ''); const l = b.led(`Y${i}`, colors[i]);
            b.w(pair[0], g, 0); b.w(pair[1], g, 1); b.w(g, l);
          });
        }
      },
      {
        key: 'comparator', level: 2, title: '1-Bit-Vergleicher',
        summary: 'Vergleicht zwei Bits und meldet größer, gleich oder kleiner. Genau eine der drei Lampen leuchtet.',
        tryIt: ['Prüfe alle vier Kombinationen – es leuchtet immer genau eine Lampe.'],
        tags: ['Vergleich'],
        truth: { in: ['A', 'B'], out: { 'A > B': (a, c) => (a > c ? 1 : 0), 'A = B': (a, c) => (a === c ? 1 : 0), 'A < B': (a, c) => (a < c ? 1 : 0) } },
        build: (b) => {
          const a = b.sw('A', 1); const c = b.sw('B');
          const nb = b.not('NOT B'); const gt = b.gate('AND', ''); const eq = b.gate('XNOR', ''); const na = b.not('NOT A'); const lt = b.gate('AND', '');
          const l1 = b.led('A > B', 'red'); const l2 = b.led('A = B', 'green'); const l3 = b.led('A < B', 'blue');
          b.w(c, nb); b.w(a, gt, 0); b.w(nb, gt, 1); b.w(gt, l1);
          b.w(a, eq, 0); b.w(c, eq, 1); b.w(eq, l2);
          b.w(a, na); b.w(na, lt, 0); b.w(c, lt, 1); b.w(lt, l3);
        }
      },
      {
        key: 'de_morgan', level: 2, title: 'Die De-Morgan-Regel',
        summary: 'NICHT (A UND B) ist dasselbe wie (NICHT A) ODER (NICHT B). Beide Wege liefern immer das gleiche Ergebnis.',
        tryIt: ['Die Lampe „Gleich?“ bleibt bei jeder Kombination an – das ist der Beweis.'],
        tags: ['Schaltalgebra'],
        truth: {
          in: ['A', 'B'],
          out: { 'NICHT (A·B)': (a, c) => 1 - (a & c), 'NICHT A + NICHT B': (a, c) => (1 - a) | (1 - c), 'Gleich?': () => 1 }
        },
        build: (b) => {
          const a = b.sw('A', 1); const c = b.sw('B', 1);
          const nand = b.gate('NAND', 'NAND'); const l1 = b.led('NICHT (A·B)', 'yellow');
          const na = b.not('NOT A'); const nb = b.not('NOT B'); const or = b.gate('OR', 'ODER'); const l2 = b.led('NICHT A + NICHT B', 'blue');
          const eq = b.gate('XNOR', 'Vergleich'); const l3 = b.led('Gleich?', 'green');
          b.w(a, nand, 0); b.w(c, nand, 1); b.w(nand, l1);
          b.w(a, na); b.w(c, nb); b.w(na, or, 0); b.w(nb, or, 1); b.w(or, l2);
          b.w(nand, eq, 0); b.w(or, eq, 1); b.w(eq, l3);
        }
      },
      {
        key: 'nand_universal', level: 2, title: 'NAND als Universalgatter',
        summary: 'Aus NAND-Gattern allein lassen sich NOT, AND und OR nachbauen – deshalb heißt NAND „universell“.',
        tryIt: ['Vergleiche die drei Lampen mit dem, was du von NOT, AND und OR erwartest.'],
        tags: ['NAND', 'Schaltalgebra'],
        truth: { in: ['A', 'B'], out: { 'NICHT A': (a) => 1 - a, 'A UND B': (a, c) => a & c, 'A ODER B': (a, c) => a | c } },
        build: (b) => {
          const a = b.sw('A', 1); const c = b.sw('B');
          const n1 = b.gate('NAND', 'NAND als NOT'); const l1 = b.led('NICHT A', 'red');
          const n2 = b.gate('NAND', ''); const n3 = b.gate('NAND', 'NAND als NOT'); const l2 = b.led('A UND B', 'green');
          const n5 = b.gate('NAND', 'NAND als NOT'); const n6 = b.gate('NAND', ''); const l3 = b.led('A ODER B', 'blue');
          b.w(a, n1, 0); b.w(a, n1, 1); b.w(n1, l1);
          b.w(a, n2, 0); b.w(c, n2, 1); b.w(n2, n3, 0); b.w(n2, n3, 1); b.w(n3, l2);
          b.w(c, n5, 0); b.w(c, n5, 1); b.w(n1, n6, 0); b.w(n5, n6, 1); b.w(n6, l3);
        }
      },
      {
        key: 'xor_nand', level: 2, title: 'XOR aus vier NAND-Gattern',
        summary: 'Ein Klassiker der Digitaltechnik: Vier NAND-Gatter ergeben zusammen ein XOR. Die Kontrolllampe zeigt ein echtes XOR-Gatter zum Vergleich.',
        tryIt: ['Beide Lampen müssen sich immer gleich verhalten.'],
        tags: ['NAND', 'XOR'],
        truth: { in: ['A', 'B'], out: { 'XOR (aus NAND)': (a, c) => a ^ c, 'Kontrolle (XOR)': (a, c) => a ^ c } },
        build: (b) => {
          const a = b.sw('A', 1); const c = b.sw('B');
          const n1 = b.gate('NAND', 'NAND 1'); const n2 = b.gate('NAND', 'NAND 2'); const n3 = b.gate('NAND', 'NAND 3'); const n4 = b.gate('NAND', 'NAND 4');
          const l1 = b.led('XOR (aus NAND)', 'green'); const x = b.gate('XOR', 'XOR'); const l2 = b.led('Kontrolle (XOR)', 'blue');
          b.w(a, n1, 0); b.w(c, n1, 1); b.w(a, n2, 0); b.w(n1, n2, 1); b.w(n1, n3, 0); b.w(c, n3, 1);
          b.w(n2, n4, 0); b.w(n3, n4, 1); b.w(n4, l1); b.w(a, x, 0); b.w(c, x, 1); b.w(x, l2);
        }
      },

      {
        key: 'full_adder', level: 3, title: '1-Bit-Volladdierer', legacy: 'full_adder',
        summary: 'Addiert drei Bits (A, B und den Übertrag von rechts). Aus zwei Halbaddierern und einem OR aufgebaut.',
        tryIt: ['Schalte alle drei Eingänge ein: 1 + 1 + 1 = 11 (Summe 1, Übertrag 1).'],
        tags: ['Arithmetik'],
        truth: {
          in: ['Eingang A', 'Eingang B', 'Carry-In (Cin)'],
          out: { 'Summe (S)': (a, c, d) => (a + c + d) & 1, 'Carry-Out (Cout)': (a, c, d) => (a + c + d) >> 1 }
        }
      },
      {
        key: 'parity', level: 3, title: 'Paritätsbit (Fehlererkennung)',
        summary: 'Drei XOR-Gatter zählen, ob eine ungerade Anzahl Einsen anliegt. So erkennt man einzelne Übertragungsfehler.',
        tryIt: ['Kippe ein einzelnes Datenbit – das Paritätsbit wechselt sofort.'],
        tags: ['XOR', 'Datenübertragung'],
        truth: { in: ['D0', 'D1', 'D2', 'D3'], out: { 'Parität (ungerade)': (a, c, d, e) => a ^ c ^ d ^ e } },
        build: (b) => {
          const d = [b.sw('D0', 1), b.sw('D1'), b.sw('D2', 1), b.sw('D3', 1)];
          const x1 = b.gate('XOR', ''); const x2 = b.gate('XOR', ''); const x3 = b.gate('XOR', ''); const l = b.led('Parität (ungerade)', 'yellow');
          b.w(d[0], x1, 0); b.w(d[1], x1, 1); b.w(d[2], x2, 0); b.w(d[3], x2, 1); b.w(x1, x3, 0); b.w(x2, x3, 1); b.w(x3, l);
        }
      },
      {
        key: 'seven_seg_manual', level: 3, title: '7-Segment-Anzeige von Hand',
        summary: 'Vier Schalter bilden eine Binärzahl. Der Decoder übersetzt sie in die sieben Segmente a–g.',
        tryIt: ['Stelle 1001 ein – die Anzeige zeigt eine 9.', 'Werte über 9 erscheinen als A, b, C, d, E, F.'],
        tags: ['Anzeige', 'Decoder'],
        build: (b) => {
          const s = [b.sw('Bit 0 (Wert 1)', 1), b.sw('Bit 1 (Wert 2)'), b.sw('Bit 2 (Wert 4)', 1), b.sw('Bit 3 (Wert 8)')];
          const dec = b.add('BCD_DEC', 'Decoder', { hexMode: true }); const seg = b.add('SEVEN_SEG', 'Ziffer', { color: 'red' });
          s.forEach((id, i) => b.w(id, dec, i));
          for (let i = 0; i < 7; i++) b.w([dec, i], seg, i);
        }
      },
      {
        key: 'mux_4to1', level: 3, title: '4:1-Multiplexer aus Bausteinen',
        summary: 'Drei 2:1-Multiplexer wählen einen von vier Kanälen aus. S0 entscheidet in der ersten Stufe, S1 in der zweiten.',
        tryIt: ['Stelle S1 S0 = 10 ein: Jetzt bestimmt allein Kanal 2 den Ausgang.'],
        tags: ['Auswahl', 'Bausteine'],
        truth: { in: ['Kanal 0', 'Kanal 1', 'Kanal 2', 'Kanal 3', 'S0', 'S1'], out: { 'Ausgang': (k0, k1, k2, k3, s0, s1) => [k0, k1, k2, k3][s0 + 2 * s1] } },
        build: (b) => {
          const k = [b.sw('Kanal 0', 1), b.sw('Kanal 1'), b.sw('Kanal 2', 1), b.sw('Kanal 3')];
          const s0 = b.sw('S0'); const s1 = b.sw('S1');
          const m1 = b.add('MUX', 'MUX A'); const m2 = b.add('MUX', 'MUX B'); const m3 = b.add('MUX', 'MUX C'); const l = b.led('Ausgang', 'green');
          b.w(k[0], m1, 0); b.w(k[1], m1, 1); b.w(s0, m1, 2);
          b.w(k[2], m2, 0); b.w(k[3], m2, 1); b.w(s0, m2, 2);
          b.w(m1, m3, 0); b.w(m2, m3, 1); b.w(s1, m3, 2); b.w(m3, l);
        }
      },
      {
        key: 'sr_latch', level: 3, title: 'RS-Speicher (NOR-Latch)', legacy: 'sr_latch',
        summary: 'Zwei über Kreuz verbundene NOR-Gatter merken sich ein Bit: Set schaltet ein, Reset schaltet aus.',
        tryIt: ['Drücke kurz Set – die Lampe bleibt an, auch wenn du loslässt.', 'Drücke Reset zum Löschen.'],
        tags: ['Speicher', 'Rückkopplung']
      },
      {
        key: 'd_latch_gates', level: 3, title: 'D-Latch aus NAND-Gattern',
        summary: 'Solange Enable 1 ist, folgt der Ausgang den Daten. Bei Enable 0 bleibt der letzte Wert gespeichert.',
        tryIt: ['Enable ein, D umschalten: Q folgt.', 'Enable aus, D umschalten: Q bleibt stehen.'],
        tags: ['Speicher', 'Rückkopplung'],
        build: (b) => {
          const d = b.sw('Daten (D)', 1); const en = b.sw('Enable (EN)', 1);
          const nd = b.not('NOT D'); const n1 = b.gate('NAND', 'Setzen'); const n2 = b.gate('NAND', 'Rücksetzen');
          const q = b.gate('NAND', 'Speicher Q'); const qn = b.gate('NAND', 'Speicher /Q');
          const lq = b.led('Q', 'green'); const lqn = b.led('/Q', 'red');
          b.w(d, nd); const wd = b.w(d, n1, 0); const we = b.w(en, n1, 1); b.w(nd, n2, 0); b.w(en, n2, 1);
          b.w(n1, q, 0); b.w(qn, q, 1); b.w(q, qn, 0); b.w(n2, qn, 1);
          const wq = b.w(q, lq); b.w(qn, lqn);
          b.probe(wd, 'D'); b.probe(we, 'EN'); b.probe(wq, 'Q');
        }
      },
      {
        key: 'toggle_button', level: 3, title: 'Stromstoßschalter (Taster-Toggle)', sequential: true,
        summary: 'Jeder Tastendruck schaltet das Licht um: Ein T-Flipflop wechselt bei jeder steigenden Flanke seinen Zustand.',
        tryIt: ['Starte die Simulation und klicke mehrmals auf den Taster.'],
        tags: ['Flipflop', 'Flanke'],
        build: (b) => {
          const t = b.btn('Taster'); const one = b.one('Dauer-1'); const ff = b.add('T_FF', 'T-Flipflop'); const l = b.led('Licht', 'yellow');
          b.w(one, ff, 0); const wc = b.w(t, ff, 1); const wq = b.w(ff, l);
          b.probe(wc, 'Taster'); b.probe(wq, 'Licht');
        }
      },
      {
        key: 't_divider', level: 3, title: 'Frequenzteiler (f/2 und f/4)', legacy: 't_divider', sequential: true,
        summary: 'Jedes T-Flipflop halbiert die Frequenz. Im Impulsdiagramm unten siehst du die drei Rechtecksignale übereinander.',
        tryIt: ['Starte die Simulation und beobachte das Impulsdiagramm.'],
        tags: ['Flipflop', 'Takt']
      },
      {
        key: 'd_shift_reg', level: 3, title: 'Schieberegister aus D-Flipflops', legacy: 'd_shift_reg', sequential: true,
        summary: 'Mit jedem Takt wandert das Datenbit eine Stufe weiter – aus seriellen Daten werden parallele.',
        tryIt: ['Starte die Simulation und schalte den Dateneingang zwischendurch um.'],
        tags: ['Flipflop', 'Schieben']
      },

      {
        key: 'binary_counter_4bit', level: 4, title: '4-Bit-Binärzähler', legacy: 'binary_counter_4bit', sequential: true,
        summary: 'Der Zählerbaustein zählt mit jeder Taktflanke von 0 bis 15. Enable hält ihn an, Reset setzt ihn auf 0.',
        tryIt: ['Starte die Simulation.', 'Schalte Enable aus – der Zähler bleibt stehen.'],
        tags: ['Zähler']
      },
      {
        key: 'jk_counter', level: 4, title: 'Asynchroner Zähler (JK-Flipflops)', legacy: 'jk_counter', sequential: true,
        summary: 'Jedes Flipflop taktet das nächste: ein „Ripple Counter“. Die Bits kippen nacheinander wie umfallende Dominosteine.',
        tryIt: ['Starte die Simulation und vergleiche Q0, Q1, Q2 im Impulsdiagramm.'],
        tags: ['Zähler', 'Flipflop']
      },
      {
        key: 'sync_counter', level: 4, title: 'Synchroner 3-Bit-Zähler', sequential: true,
        summary: 'Alle Flipflops hängen am selben Takt. Ein Bit kippt genau dann, wenn alle niedrigeren Bits 1 sind.',
        tryIt: ['Starte die Simulation – die Hex-Anzeige zählt 0 bis 7.'],
        tags: ['Zähler', 'Synchron'],
        build: (b) => {
          const c = b.clk('Takt', 2); const one = b.one('Dauer-1');
          const f0 = b.add('T_FF', 'Bit 0'); const f1 = b.add('T_FF', 'Bit 1'); const f2 = b.add('T_FF', 'Bit 2');
          const and = b.gate('AND', 'Q0·Q1'); const hex = b.add('HEX_DISPLAY', 'Zählerstand', { color: 'green' });
          b.w(one, f0, 0); const wc = b.w(c, f0, 1); b.w(c, f1, 1); b.w(c, f2, 1);
          b.w(f0, f1, 0); b.w(f0, and, 0); b.w(f1, and, 1); b.w(and, f2, 0);
          const w0 = b.w(f0, hex, 0); const w1 = b.w(f1, hex, 1); const w2 = b.w(f2, hex, 2);
          b.probe(wc, 'CLK'); b.probe(w0, 'Q0'); b.probe(w1, 'Q1'); b.probe(w2, 'Q2');
        }
      },
      {
        key: 'johnson_counter', level: 4, title: 'Johnson-Zähler (Lauflicht)', sequential: true,
        summary: 'Ein Schieberegister, dessen invertierter Ausgang zurück an den Anfang führt. Es füllt sich mit Einsen und leert sich wieder.',
        tryIt: ['Starte die Simulation: erst laufen die Lampen an, dann wieder aus.'],
        tags: ['Schieben', 'Rückkopplung'],
        build: (b) => {
          const c = b.clk('Takt', 3);
          const f = [0, 1, 2, 3].map(i => b.add('D_FF', `Stufe ${i}`));
          const colors = ['green', 'yellow', 'blue', 'red'];
          const wc = b.w(c, f[0], 1); b.w(c, f[1], 1); b.w(c, f[2], 1); b.w(c, f[3], 1);
          b.w(f[0], f[1], 0); b.w(f[1], f[2], 0); b.w(f[2], f[3], 0); b.w([f[3], 1], f[0], 0);
          b.probe(wc, 'CLK');
          f.forEach((id, i) => { const l = b.led(`Q${i}`, colors[i]); const w = b.w(id, l); b.probe(w, `Q${i}`); });
        }
      },
      {
        key: 'running_light', level: 4, title: 'Lauflicht mit Zähler und Decoder', sequential: true,
        summary: 'Der Zähler liefert eine Adresse, der Decoder schaltet genau die passende Lampe ein – so entsteht ein Lauflicht.',
        tryIt: ['Starte die Simulation.', 'Ändere im Inspector die Halbperiode des Taktgebers.'],
        tags: ['Zähler', 'Decoder'],
        build: (b) => {
          const c = b.clk('Takt', 3); const one = b.one('Dauer-1');
          const cnt = b.add('COUNTER', 'Zähler', { mode: 'binary' }); const dec = b.add('DECODER', 'Decoder');
          const wc = b.w(c, cnt, 0); b.w(one, cnt, 1);
          const wa = b.w([cnt, 0], dec, 0); const wb = b.w([cnt, 1], dec, 1);
          const colors = ['green', 'yellow', 'blue', 'red'];
          for (let i = 0; i < 4; i++) { const l = b.led(`Lampe ${i}`, colors[i]); b.w([dec, i], l); }
          b.probe(wc, 'CLK'); b.probe(wa, 'A0'); b.probe(wb, 'A1');
        }
      },
      {
        key: 'bcd_clock', level: 4, title: 'Digitale Ziffer 0–9', legacy: 'bcd_clock', sequential: true,
        summary: 'Takt → BCD-Zähler → Decoder → 7-Segment-Anzeige: die Grundschaltung jeder Digitaluhr.',
        tryIt: ['Starte die Simulation.', 'Halte Reset gedrückt, um auf 0 zurückzuspringen.'],
        tags: ['Zähler', 'Anzeige']
      },
      {
        key: 'lfsr_light', level: 4, title: 'Pseudo-Zufall mit Schieberegister (LFSR)', legacy: 'lfsr_light', sequential: true,
        summary: 'Ein XOR führt zwei Ausgänge des Schieberegisters zurück an den Eingang. Es entsteht eine scheinbar zufällige Bitfolge.',
        tryIt: ['Starte die Simulation.', 'Schalte „Seed“ aus, sobald die erste 1 im Register ist.'],
        tags: ['Schieben', 'Rückkopplung']
      },
      {
        key: 'traffic_light', level: 4, title: 'Ampelsteuerung', sequential: true,
        summary: 'Zwei Zählerbits bestimmen die Phase: Rot → Rot+Gelb → Grün → Gelb. Drei kleine Gatter erzeugen daraus die Lampensignale.',
        tryIt: ['Starte die Simulation und beobachte die vier Phasen.'],
        tags: ['Zähler', 'Steuerung'],
        build: (b) => {
          const c = b.clk('Takt', 6); const one = b.one('Dauer-1'); const cnt = b.add('COUNTER', 'Phasenzähler', { mode: 'binary' });
          const n1 = b.not('NOT Q1'); const n0 = b.not('NOT Q0'); const g = b.gate('AND', 'Q1·/Q0');
          const lr = b.led('Rot', 'red'); const ly = b.led('Gelb', 'yellow'); const lg = b.led('Grün', 'green');
          const wc = b.w(c, cnt, 0); b.w(one, cnt, 1);
          b.w([cnt, 1], n1); const wr = b.w(n1, lr); const wy = b.w([cnt, 0], ly);
          b.w([cnt, 0], n0); b.w([cnt, 1], g, 0); b.w(n0, g, 1); const wg = b.w(g, lg);
          b.probe(wc, 'CLK'); b.probe(wr, 'Rot', '#ff5252'); b.probe(wy, 'Gelb', '#ffd600'); b.probe(wg, 'Grün', '#00e676');
        }
      },

      {
        key: 'ripple_adder', level: 5, title: '4-Bit-Addierer mit Anzeige',
        summary: 'Vier Volladdierer in Reihe addieren zwei 4-Bit-Zahlen. Die Hex-Anzeigen zeigen A, B und die Summe.',
        tryIt: ['Stelle A = 7 und B = 5 ein: Die Summe zeigt C (= 12).', 'Bei mehr als 15 leuchtet der Übertrag.'],
        tags: ['Arithmetik', 'Bausteine'],
        truthBus: true,
        build: (b) => {
          const a = [0, 1, 2, 3].map(i => b.sw(`A${i}`, i < 2 ? 1 : 0));
          const bb = [0, 1, 2, 3].map(i => b.sw(`B${i}`, i === 0 || i === 2 ? 1 : 0));
          const fa = [0, 1, 2, 3].map(i => b.add('FULL_ADDER', `Volladdierer ${i}`));
          const ha = b.add('HEX_DISPLAY', 'Zahl A', { color: 'blue' }); const hb = b.add('HEX_DISPLAY', 'Zahl B', { color: 'yellow' });
          const hs = b.add('HEX_DISPLAY', 'Summe', { color: 'green' }); const lc = b.led('Übertrag', 'red');
          for (let i = 0; i < 4; i++) {
            b.w(a[i], fa[i], 0); b.w(bb[i], fa[i], 1); b.w(a[i], ha, i); b.w(bb[i], hb, i); b.w([fa[i], 0], hs, i);
            if (i < 3) b.w([fa[i], 1], fa[i + 1], 2);
          }
          b.w([fa[3], 1], lc);
        }
      },
      {
        key: 'add_sub', level: 5, title: 'Addierer / Subtrahierer (Zweierkomplement)',
        summary: 'Ein Schalter macht aus dem Addierer einen Subtrahierer: XOR-Gatter invertieren B, und der Übertragseingang addiert die fehlende 1.',
        tryIt: ['Stelle A = 9, B = 3 ein und schalte „Subtrahieren“ ein: Ergebnis 6.'],
        tags: ['Arithmetik', 'Zweierkomplement'],
        truthBus: true,
        build: (b) => {
          const a = [0, 1, 2, 3].map(i => b.sw(`A${i}`, i === 0 || i === 3 ? 1 : 0));
          const bb = [0, 1, 2, 3].map(i => b.sw(`B${i}`, i < 2 ? 1 : 0));
          const m = b.sw('Subtrahieren', 1);
          const x = [0, 1, 2, 3].map(i => b.gate('XOR', `B${i} ⊕ M`));
          const fa = [0, 1, 2, 3].map(i => b.add('FULL_ADDER', `Volladdierer ${i}`));
          const hs = b.add('HEX_DISPLAY', 'Ergebnis', { color: 'green' }); const lc = b.led('Übertrag', 'red');
          for (let i = 0; i < 4; i++) {
            b.w(bb[i], x[i], 0); b.w(m, x[i], 1); b.w(a[i], fa[i], 0); b.w(x[i], fa[i], 1); b.w([fa[i], 0], hs, i);
            if (i < 3) b.w([fa[i], 1], fa[i + 1], 2);
          }
          b.w(m, fa[0], 2); b.w([fa[3], 1], lc);
        }
      },
      {
        key: 'ripple_adder_gates', level: 5, title: '4-Bit-Addierer auf Gatterebene',
        summary: 'Derselbe Addierer, aber komplett aus 20 Einzelgattern. Ideal, um „Auto-Anordnen“ und das Wandern des Übertrags zu beobachten.',
        tryIt: ['Schalte A0 und B0 ein und verfolge den Übertrag durch die Stufen.'],
        tags: ['Arithmetik', 'Groß'],
        truthBus: true,
        build: (b) => {
          const a = [0, 1, 2, 3].map(i => b.sw(`A${i}`, i === 0 ? 1 : 0));
          const bb = [0, 1, 2, 3].map(i => b.sw(`B${i}`, i === 0 ? 1 : 0));
          let carry = null;
          const colors = ['green', 'green', 'green', 'green'];
          for (let i = 0; i < 4; i++) {
            const x1 = b.gate('XOR', `A${i}⊕B${i}`); const g1 = b.gate('AND', `A${i}·B${i}`);
            b.w(a[i], x1, 0); b.w(bb[i], x1, 1); b.w(a[i], g1, 0); b.w(bb[i], g1, 1);
            const ls = b.led(`S${i}`, colors[i]);
            if (carry === null) {
              b.w(x1, ls); carry = g1;
            } else {
              const x2 = b.gate('XOR', `Summe ${i}`); const g2 = b.gate('AND', ''); const o = b.gate('OR', `Übertrag ${i}`);
              b.w(x1, x2, 0); b.w(carry, x2, 1); b.w(x1, g2, 0); b.w(carry, g2, 1); b.w(g2, o, 0); b.w(g1, o, 1); b.w(x2, ls);
              carry = o;
            }
          }
          const lc = b.led('Übertrag (C4)', 'red'); b.w(carry, lc);
        }
      },
      {
        key: 'stopwatch', level: 5, title: 'Stoppuhr 00–99', sequential: true,
        summary: 'Zwei kaskadierte BCD-Zähler: Der Übertrag der Einer gibt die Zehner frei. Jede Stelle hat ihren eigenen Decoder und ihre eigene Anzeige.',
        tryIt: ['Starte die Simulation, „Start/Stopp“ hält die Uhr an.', 'Der Reset-Taster setzt beide Stellen auf 0.'],
        tags: ['Zähler', 'Anzeige', 'Groß'],
        build: (b) => {
          const c = b.clk('Takt', 1); const run = b.sw('Start/Stopp', 1); const rst = b.btn('Reset');
          const c1 = b.add('COUNTER', 'Einer', { mode: 'bcd' }); const c10 = b.add('COUNTER', 'Zehner', { mode: 'bcd' });
          const d1 = b.add('BCD_DEC', 'Decoder Einer'); const d10 = b.add('BCD_DEC', 'Decoder Zehner');
          const s10 = b.add('SEVEN_SEG', 'Zehner', { color: 'green' }); const s1 = b.add('SEVEN_SEG', 'Einer', { color: 'green' });
          const wc = b.w(c, c1, 0); b.w(run, c1, 1); b.w(rst, c1, 2);
          b.w(c, c10, 0); const wco = b.w([c1, 4], c10, 1); b.w(rst, c10, 2);
          for (let i = 0; i < 4; i++) { b.w([c1, i], d1, i); b.w([c10, i], d10, i); }
          for (let i = 0; i < 7; i++) { b.w([d1, i], s1, i); b.w([d10, i], s10, i); }
          b.probe(wc, 'CLK'); b.probe(wco, 'Übertrag');
        }
      },
      {
        key: 'fsm_101', level: 5, title: 'Automat: Erkennung der Folge 1-0-1', sequential: true,
        summary: 'Ein endlicher Automat mit zwei D-Flipflops merkt sich, wie weit die Bitfolge 1-0-1 schon erkannt ist, und meldet einen Treffer.',
        tryIt: ['Starte die Simulation und schalte X im Rhythmus 1 – 0 – 1.', 'Verfolge Q0 und Q1 im Impulsdiagramm.'],
        tags: ['Automat', 'Flipflop'],
        build: (b) => {
          const x = b.sw('Eingang X', 1); const c = b.clk('Takt', 4);
          const nx = b.not('NOT X'); const g1 = b.gate('AND', 'Q0·/X');
          const f0 = b.add('D_FF', 'Zustand Q0'); const f1 = b.add('D_FF', 'Zustand Q1');
          const g2 = b.gate('AND', 'Q1·X'); const lz = b.led('Treffer: 1-0-1', 'green');
          const l0 = b.led('Q0', 'blue'); const l1 = b.led('Q1', 'yellow');
          const wx = b.w(x, f0, 0); const wc = b.w(c, f0, 1); b.w(c, f1, 1);
          b.w(x, nx); b.w(f0, g1, 0); b.w(nx, g1, 1); b.w(g1, f1, 0);
          b.w(f1, g2, 0); b.w(x, g2, 1); const wz = b.w(g2, lz);
          const w0 = b.w(f0, l0); const w1 = b.w(f1, l1);
          b.probe(wc, 'CLK'); b.probe(wx, 'X'); b.probe(w0, 'Q0'); b.probe(w1, 'Q1'); b.probe(wz, 'Treffer');
        }
      },
      {
        key: 'pedestrian_light', level: 5, title: 'Fußgängerampel mit Anforderungstaster', sequential: true,
        summary: 'Ein RS-Speicher merkt sich den Tastendruck und gibt den Zähler frei. Der Zähler steuert die Phasen und löscht am Ende den Speicher wieder.',
        tryIt: ['Starte die Simulation – die Autos haben Grün.', 'Drücke kurz den Anforderungstaster und beobachte den kompletten Ablauf.'],
        tags: ['Automat', 'Speicher', 'Zähler', 'Groß'],
        build: (b) => {
          const s = b.btn('Anforderung'); const c = b.clk('Takt', 3);
          const qn = b.gate('NOR', 'Speicher /Q'); const q = b.gate('NOR', 'Speicher Q');
          const cnt = b.add('COUNTER', 'Phasenzähler', { mode: 'binary' });
          const xn = b.gate('XNOR', 'Phase 0/3'); const or = b.gate('OR', 'Phase 1–3'); const xr = b.gate('XOR', 'Phase 1/2');
          const gy = b.gate('AND', ''); const gr = b.gate('AND', ''); const gf = b.gate('AND', ''); const nf = b.not('NOT');
          const ag = b.led('Auto Grün', 'green'); const ay = b.led('Auto Gelb', 'yellow'); const ar = b.led('Auto Rot', 'red');
          const fg = b.led('Fußgänger Grün', 'green'); const fr = b.led('Fußgänger Rot', 'red');
          b.w([cnt, 3], q, 0); b.w(qn, q, 1); b.w(q, qn, 0); const ws = b.w(s, qn, 1);
          const wc = b.w(c, cnt, 0); const wq = b.w(q, cnt, 1); b.w(qn, cnt, 2);
          b.w([cnt, 2], xn, 0); b.w([cnt, 1], xn, 1); b.w([cnt, 2], or, 0); b.w([cnt, 1], or, 1); b.w([cnt, 2], xr, 0); b.w([cnt, 1], xr, 1);
          b.w(q, gy, 0); b.w(xn, gy, 1); b.w(q, gr, 0); b.w(or, gr, 1); b.w(q, gf, 0); b.w(xr, gf, 1);
          b.w(qn, ag); b.w(gy, ay); const war = b.w(gr, ar); const wfg = b.w(gf, fg); b.w(gf, nf); b.w(nf, fr);
          b.probe(wc, 'CLK'); b.probe(ws, 'Taster'); b.probe(wq, 'Anforderung'); b.probe(war, 'Auto Rot', '#ff5252'); b.probe(wfg, 'Fuß Grün', '#00e676');
        }
      },
      {
        key: 'riscv_r_type_alu', level: 5, title: 'RISC-V-Assembler: R-Typ-ALU (Gatterebene)',
        summary: 'Ein vereinfachter RISC-V-R-Typ-Befehl wird über Opcode- und Funktionsbits gesteuert: Der Decoder wählt ADD, SUB, XOR oder AND, ein gatterbasiertes Rechenwerk berechnet das Ergebnis und Beschriftungs-Pins bilden die CPU-Schnittstelle.',
        tryIt: ['Stelle die Funktionsbits auf 00 (ADD), 01 (SUB), 10 (XOR) oder 11 (AND) und beobachte die Hex-Anzeige.', 'Schalte „Opcode gültig“ aus: Die Ergebnis-Pins fallen auf 0 und die Zero-Flamme leuchtet.'],
        tags: ['RISC-V', 'Assembler', 'Gatterebene'],
        build: (b) => {
          const op = b.pin('Opcode gültig', 1);
          const fs0 = b.pin('Funktionsbit 0', 0);
          const fs1 = b.pin('Funktionsbit 1', 0);
          const dec = b.add('DECODER', 'R-Typ Funktionsdecoder');
          b.w(fs0, dec, 0); b.w(fs1, dec, 1);

          const validFn = b.gate('OR', 'Funktion gültig', 4);
          for (let i = 0; i < 4; i++) b.w([dec, i], validFn, i);
          const valid = b.add('AND', 'R-Typ gültig');
          b.w(validFn, valid, 1);
          const wOp = b.w(op, valid, 0);
          b.probe(wOp, 'Opcode');

          const zero = b.zero();
          const results = [];
          let carry = null;
          for (let i = 0; i < 4; i++) {
            const a = b.pin(`A${i}`, (5 >> i) & 1);
            const bb = b.pin(`B${i}`, (3 >> i) & 1);
            const inv = b.not(`/B${i}`);
            b.w(bb, inv);

            const bSel = b.add('MUX', `B ${i} / -B`);
            b.w(bb, bSel, 0); b.w(inv, bSel, 1);
            const wSub = b.w([dec, 1], bSel, 2);
            if (i === 0) b.probe(wSub, 'Subtrahieren');

            const fa = b.add('FULL_ADDER', `Addierer Bit ${i}`);
            b.w(a, fa, 0); b.w(bSel, fa, 1);
            if (i === 0) b.w([dec, 1], fa, 2); else b.w([carry, 1], fa, 2);

            const xr = b.gate('XOR', `XOR Bit ${i}`);
            b.w(a, xr, 0); b.w(bb, xr, 1);
            const and = b.add('AND', `AND Bit ${i}`);
            b.w(a, and, 0); b.w(bb, and, 1);

            const mx = b.add('MUX', `ALU Auswahl ${i}`);
            b.w(fa, mx, 0); b.w(xr, mx, 1); b.w([dec, 2], mx, 2);
            const my = b.add('MUX', `Funktion ${i}`);
            b.w(mx, my, 0); b.w(and, my, 1); b.w([dec, 3], my, 2);

            const fin = b.add('MUX', `Freigabe Bit ${i}`);
            b.w(zero, fin, 0); b.w(my, fin, 1); b.w(valid, fin, 2);
            const outPin = b.out(`Y${i}`);
            const wY = b.w(fin, outPin);
            if (i === 0) b.probe(wY, 'Ergebnis');
            results.push(fin);
            carry = fa;
          }

          const hex = b.add('HEX_DISPLAY', 'Ergebnis');
          results.forEach((fin, i) => b.w(fin, hex, i));
          const nor = b.gate('NOR', 'Zero Flag', 4);
          results.forEach((fin, i) => b.w(fin, nor, i));
          b.w(nor, b.out('Zero'));
          b.w([carry, 1], b.out('Carry'));
          b.w(results[3], b.out('Negativ'));
        }
      }
    ];

    const SCENARIO_MAP = new Map(SCENARIOS.map(sc => [sc.key, sc]));

    /** Returns a fresh circuit JSON for the scenario (legacy presets keep their probes). */
    /** Scenario circuits are written in German; labels follow the active language. */
    function localizeScenarioCircuit(json) {
      if (!json || I18N.currentLang !== 'en') return json;
      (json.components || []).forEach(c => { if (c.params && c.params.label) c.params.label = I18N.label(c.params.label); });
      (json.probes || []).forEach(p => { if (p.name) p.name = I18N.label(p.name); });
      return json;
    }

    function buildScenarioCircuit(key) {
      const sc = SCENARIO_MAP.get(key);
      if (!sc) return null;
      if (typeof sc.build === 'function') {
        const builder = new ScenarioBuilder();
        sc.build(builder);
        return localizeScenarioCircuit(builder.toJSON());
      }
      const preset = DEMO_PRESETS[sc.legacy];
      if (!preset) return null;
      const json = JSON.parse(JSON.stringify(preset));
      json.wires.forEach(w => { delete w.waypoints; });
      return localizeScenarioCircuit(json);
    }

    /**
     * Canvas Renderer with Support for:
     * - DIN 40700 (Ursprünglich Deutsch)
     * - DIN EN 60617 (IEC Rechteck)
     * - ANSI / IEEE 91 (US Distinctive Shapes)
     */
