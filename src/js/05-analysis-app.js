    class BooleanParser {
      constructor(text) {
        this.text = text;
      }

      tokenize() {
        const tokens = [];
        const s = this.text;
        let i = 0;

        while (i < s.length) {
          const c = s[i];

          if (/\s/.test(c)) {
            i++;
            continue;
          }

          if (c === ';' || c === '\n') {
            tokens.push({ type: 'SEMI', val: ';' });
            i++;
            continue;
          }

          if (c === '-' && s[i + 1] === '>') {
            tokens.push({ type: 'OP_IMPLY', val: '->' });
            i += 2;
            continue;
          }

          if (c === '<' && s[i + 1] === '-' && s[i + 2] === '>') {
            tokens.push({ type: 'OP_EQUIV', val: '<->' });
            i += 3;
            continue;
          }

          if (c === '<' && s[i + 1] === '=' && s[i + 2] === '>') {
            tokens.push({ type: 'OP_EQUIV', val: '<=>' });
            i += 3;
            continue;
          }

          if (c === '→') {
            tokens.push({ type: 'OP_IMPLY', val: '->' });
            i++;
            continue;
          }

          if (c === '↔' || c === '≡') {
            tokens.push({ type: 'OP_EQUIV', val: '<->' });
            i++;
            continue;
          }

          if (c === '=') {
            if (s[i + 1] === '>') {
              tokens.push({ type: 'OP_IMPLY', val: '=>' });
              i += 2;
            } else if (s[i + 1] === '=') {
              tokens.push({ type: 'OP_EQUIV', val: '==' });
              i += 2;
            } else {
              tokens.push({ type: 'EQUALS', val: '=' });
              i++;
            }
            continue;
          }

          if (c === '(' || c === '[') {
            tokens.push({ type: 'LPAREN', val: '(' });
            i++;
            continue;
          }
          if (c === ')' || c === ']') {
            tokens.push({ type: 'RPAREN', val: ')' });
            i++;
            continue;
          }

          if (c === '\'' || c === '’') {
            tokens.push({ type: 'PRIME', val: '\'' });
            i++;
            continue;
          }

          if (c === '!' || c === '~' || c === '¬') {
            tokens.push({ type: 'OP_NOT', val: '!' });
            i++;
            continue;
          }

          if (c === '&') {
            if (s[i + 1] === '&') i++;
            tokens.push({ type: 'OP_AND', val: '&' });
            i++;
            continue;
          }
          if (c === '*' || c === '·' || c === '∧') {
            tokens.push({ type: 'OP_AND', val: '&' });
            i++;
            continue;
          }

          if (c === '|') {
            if (s[i + 1] === '|') i++;
            tokens.push({ type: 'OP_OR', val: '|' });
            i++;
            continue;
          }
          if (c === '+' || c === '∨') {
            tokens.push({ type: 'OP_OR', val: '|' });
            i++;
            continue;
          }

          if (c === '^' || c === '⊕') {
            tokens.push({ type: 'OP_XOR', val: '^' });
            i++;
            continue;
          }

          if (/[a-zA-Z_]/.test(c)) {
            let word = '';
            while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) {
              word += s[i];
              i++;
            }
            const upper = word.toUpperCase();
            if (upper === 'NOT' || upper === 'NICHT') {
              tokens.push({ type: 'OP_NOT', val: '!' });
            } else if (upper === 'AND' || upper === 'UND') {
              tokens.push({ type: 'OP_AND', val: '&' });
            } else if (upper === 'OR' || upper === 'ODER') {
              tokens.push({ type: 'OP_OR', val: '|' });
            } else if (upper === 'XOR') {
              tokens.push({ type: 'OP_XOR', val: '^' });
            } else if (upper === 'IMPLY' || upper === 'FOLGT') {
              tokens.push({ type: 'OP_IMPLY', val: '->' });
            } else if (upper === 'NAND') {
              tokens.push({ type: 'OP_NAND', val: 'NAND' });
            } else if (upper === 'NOR') {
              tokens.push({ type: 'OP_NOR', val: 'NOR' });
            } else if (upper === 'XNOR' || upper === 'EQUIV' || upper === 'AEQUIV' || upper === 'IFF') {
              tokens.push({ type: 'OP_EQUIV', val: '<->' });
            } else if (upper === 'TRUE' || word === '1') {
              tokens.push({ type: 'CONST', val: 1 });
            } else if (upper === 'FALSE' || word === '0') {
              tokens.push({ type: 'CONST', val: 0 });
            } else {
              tokens.push({ type: 'VAR', val: word });
            }
            continue;
          }

          if (c === '0' || c === '1') {
            tokens.push({ type: 'CONST', val: parseInt(c, 10) });
            i++;
            continue;
          }

          i++;
        }

        tokens.push({ type: 'EOF', val: '' });
        return tokens;
      }

      static parse(text) {
        if (!text || typeof text !== 'string') return [];
        if (text.length > 20000) {
          throw new Error('Ausdruck zu lang (maximal 20.000 Zeichen erlaubt).');
        }

        const parser = new BooleanParser(text);
        const tokens = parser.tokenize();
        let idx = 0;

        let depth = 0;
        const MAX_PARSE_DEPTH = 100;
        const enterDepth = () => {
          depth++;
          if (depth > MAX_PARSE_DEPTH) {
            throw new Error('Maximale Verschachtelungstiefe überschritten (max. 100 Ebenen).');
          }
        };
        const leaveDepth = () => {
          depth--;
        };

        const peek = () => tokens[idx] || { type: 'EOF', val: '' };
        const consume = (expectedType) => {
          const t = peek();
          if (expectedType && t.type !== expectedType) {
            throw new Error(`Unerwartetes Zeichen '${t.val || t.type}', '${expectedType}' erwartet.`);
          }
          idx++;
          return t;
        };

        const equations = [];

        while (peek().type !== 'EOF') {
          if (peek().type === 'SEMI') {
            consume('SEMI');
            continue;
          }

          let targetName = 'Y';
          if (peek().type === 'VAR' && tokens[idx + 1] && tokens[idx + 1].type === 'EQUALS') {
            targetName = consume('VAR').val;
            consume('EQUALS');
          } else if (equations.length > 0) {
            targetName = `Y${equations.length + 1}`;
          }

          const ast = parseEquiv();
          equations.push({ target: targetName, ast });

          if (peek().type === 'SEMI') {
            consume('SEMI');
          } else if (peek().type !== 'EOF') {
            const stray = peek();
            throw new Error(`Unerwartetes Zeichen '${stray.val || stray.type}', ';' erwartet.`);
          }
        }

        function parseEquiv() {
          let node = parseImply();
          let chain = 0;
          while (peek().type === 'OP_EQUIV') {
            if (++chain + depth > MAX_PARSE_DEPTH) {
              throw new Error('Maximale Verschachtelungstiefe überschritten (max. 100 Ebenen).');
            }
            consume('OP_EQUIV');
            const right = parseImply();
            node = { type: 'XNOR', children: [node, right] };
          }
          return node;
        }

        function parseImply() {
          let node = parseOr();
          let chain = 0;
          while (peek().type === 'OP_IMPLY') {
            if (++chain + depth > MAX_PARSE_DEPTH) {
              throw new Error('Maximale Verschachtelungstiefe überschritten (max. 100 Ebenen).');
            }
            consume('OP_IMPLY');
            const right = parseOr();
            node = { type: 'IMPLY', children: [node, right] };
          }
          return node;
        }

        function parseOr() {
          let node = parseXor();
          let norChain = 0;
          while (peek().type === 'OP_OR' || peek().type === 'OP_NOR') {
            const op = consume().type;
            const right = parseXor();
            if (op === 'OP_OR') {
              if (node.type === 'OR') {
                node.children.push(right);
              } else {
                node = { type: 'OR', children: [node, right] };
              }
            } else {
              if (++norChain + depth > MAX_PARSE_DEPTH) {
                throw new Error('Maximale Verschachtelungstiefe überschritten (max. 100 Ebenen).');
              }
              node = { type: 'NOR', children: [node, right] };
            }
          }
          return node;
        }

        function parseXor() {
          let node = parseAnd();
          let xnorChain = 0;
          while (peek().type === 'OP_XOR' || peek().type === 'OP_XNOR') {
            const op = consume().type;
            const right = parseAnd();
            if (op === 'OP_XOR') {
              if (node.type === 'XOR') {
                node.children.push(right);
              } else {
                node = { type: 'XOR', children: [node, right] };
              }
            } else {
              if (++xnorChain + depth > MAX_PARSE_DEPTH) {
                throw new Error('Maximale Verschachtelungstiefe überschritten (max. 100 Ebenen).');
              }
              node = { type: 'XNOR', children: [node, right] };
            }
          }
          return node;
        }

        function parseAnd() {
          let node = parseUnary();
          let nandChain = 0;
          while (peek().type === 'OP_AND' || peek().type === 'OP_NAND') {
            const op = consume().type;
            const right = parseUnary();
            if (op === 'OP_AND') {
              if (node.type === 'AND') {
                node.children.push(right);
              } else {
                node = { type: 'AND', children: [node, right] };
              }
            } else {
              if (++nandChain + depth > MAX_PARSE_DEPTH) {
                throw new Error('Maximale Verschachtelungstiefe überschritten (max. 100 Ebenen).');
              }
              node = { type: 'NAND', children: [node, right] };
            }
          }
          return node;
        }

        function parseUnary() {
          if (peek().type === 'OP_NOT') {
            consume('OP_NOT');
            enterDepth();
            const child = parseUnary();
            leaveDepth();
            return { type: 'NOT', child };
          }
          return parsePostfix();
        }

        function parsePostfix() {
          let node = parsePrimary();
          let primeCount = 0;
          while (peek().type === 'PRIME') {
            if (++primeCount + depth > MAX_PARSE_DEPTH) {
              throw new Error('Maximale Verschachtelungstiefe überschritten (max. 100 Ebenen).');
            }
            consume('PRIME');
            node = { type: 'NOT', child: node };
          }
          return node;
        }

        function parsePrimary() {
          const t = peek();
          if (t.type === 'LPAREN') {
            consume('LPAREN');
            enterDepth();
            const expr = parseEquiv();
            leaveDepth();
            consume('RPAREN');
            return expr;
          }
          if (t.type === 'VAR') {
            consume('VAR');
            return { type: 'VAR', name: t.val };
          }
          if (t.type === 'CONST') {
            consume('CONST');
            return { type: 'CONST', value: t.val };
          }
          throw new Error(`Syntaxfehler bei '${t.val || t.type}': Variable oder Ausdruck erwartet.`);
        }

        return equations;
      }

      static evaluateAST(node, varMap, depth = 0) {
        if (!node) return 0;
        if (depth > 150) {
          throw new Error('Maximale Auswertungstiefe überschritten (max. 150 Ebenen).');
        }
        switch (node.type) {
          case 'CONST': return node.value ? 1 : 0;
          case 'VAR': return (varMap && Object.prototype.hasOwnProperty.call(varMap, node.name) && varMap[node.name]) ? 1 : 0;
          case 'NOT': return BooleanParser.evaluateAST(node.child, varMap, depth + 1) === 1 ? 0 : 1;
          case 'AND': return Array.isArray(node.children) && node.children.every(c => BooleanParser.evaluateAST(c, varMap, depth + 1) === 1) ? 1 : 0;
          case 'OR': return Array.isArray(node.children) && node.children.some(c => BooleanParser.evaluateAST(c, varMap, depth + 1) === 1) ? 1 : 0;
          case 'XOR': {
            if (!Array.isArray(node.children)) return 0;
            const sum = node.children.reduce((acc, c) => acc + BooleanParser.evaluateAST(c, varMap, depth + 1), 0);
            return sum % 2 === 1 ? 1 : 0;
          }
          case 'IMPLY': {
            if (!Array.isArray(node.children) || node.children.length < 2) return 0;
            const left = BooleanParser.evaluateAST(node.children[0], varMap, depth + 1);
            const right = BooleanParser.evaluateAST(node.children[1], varMap, depth + 1);
            return (left === 1 && right === 0) ? 0 : 1;
          }
          case 'NAND': return BooleanParser.evaluateAST({ type: 'AND', children: node.children }, varMap, depth + 1) === 1 ? 0 : 1;
          case 'NOR': return BooleanParser.evaluateAST({ type: 'OR', children: node.children }, varMap, depth + 1) === 1 ? 0 : 1;
          case 'EQUIV':
          case 'XNOR': return BooleanParser.evaluateAST({ type: 'XOR', children: node.children }, varMap, depth + 1) === 1 ? 0 : 1;
          default: return 0;
        }
      }

      static getVariables(node) {
        const vars = new Set();
        function walk(n, d = 0) {
          if (!n || d > 150) return;
          if (n.type === 'VAR') vars.add(n.name);
          if (n.child) walk(n.child, d + 1);
          if (Array.isArray(n.children)) n.children.forEach(c => walk(c, d + 1));
        }
        walk(node);
        return Array.from(vars);
      }

      static formatMath(node, depth = 0) {
        if (!node || depth > 150) return '';
        switch (node.type) {
          case 'CONST': return String(node.value ? 1 : 0);
          case 'VAR': return escapeHtml(node.name);
          case 'NOT': {
            if (!node.child) return '¬()';
            if (node.child.type === 'VAR') return `¬${escapeHtml(node.child.name)}`;
            return `¬(${BooleanParser.formatMath(node.child, depth + 1)})`;
          }
          case 'AND': return `(${(Array.isArray(node.children) ? node.children : []).map(c => BooleanParser.formatMath(c, depth + 1)).join(' ∧ ')})`;
          case 'OR': return `(${(Array.isArray(node.children) ? node.children : []).map(c => BooleanParser.formatMath(c, depth + 1)).join(' ∨ ')})`;
          case 'XOR': return `(${(Array.isArray(node.children) ? node.children : []).map(c => BooleanParser.formatMath(c, depth + 1)).join(' ⊕ ')})`;
          case 'IMPLY': return Array.isArray(node.children) && node.children.length >= 2
            ? `(${BooleanParser.formatMath(node.children[0], depth + 1)} → ${BooleanParser.formatMath(node.children[1], depth + 1)})`
            : '';
          case 'NAND': return `¬(${(Array.isArray(node.children) ? node.children : []).map(c => BooleanParser.formatMath(c, depth + 1)).join(' ∧ ')})`;
          case 'NOR': return `¬(${(Array.isArray(node.children) ? node.children : []).map(c => BooleanParser.formatMath(c, depth + 1)).join(' ∨ ')})`;
          case 'EQUIV':
          case 'XNOR': return `(${(Array.isArray(node.children) ? node.children : []).map(c => BooleanParser.formatMath(c, depth + 1)).join(' ↔ ')})`;
          default: return '';
        }
      }

      /**
       * Synthesize Equations into Circuit Components and Wires
       */
      static synthesizeToCircuit(circuit, equations, options = {}) {
        const mode = options.mode || 'append';
        if (mode === 'replace') {
          circuit.clear();
        }

        const allVarsSet = new Set();
        equations.forEach(eq => {
          BooleanParser.getVariables(eq.ast).forEach(v => allVarsSet.add(v));
        });
        const varNames = Array.from(allVarsSet).sort();

        const varMap = new Map();
        const existingSwitches = circuit.components.filter(c => c.type === 'SWITCH');

        let startX = 80;
        let startY = 120;
        if (mode === 'append' && circuit.components.length > 0) {
          const maxY = Math.max(...circuit.components.map(c => c.y + c.height));
          startY = Math.max(120, maxY + 120);
        }

        varNames.forEach((name, idx) => {
          let comp = null;
          if (mode === 'append') {
            comp = existingSwitches.find(s => s.params.label === name);
          }
          if (!comp) {
            comp = circuit.addComponent('SWITCH', startX, startY + idx * 80, { label: name });
          }
          varMap.set(name, comp);
        });

        function getNodeDepth(node, d = 0) {
          if (!node || d > 150) return 0;
          if (node.type === 'VAR' || node.type === 'CONST') return 0;
          if (node.type === 'NOT') return 1 + getNodeDepth(node.child, d + 1);
          if (node.type === 'IMPLY' && Array.isArray(node.children)) {
            return 1 + Math.max(getNodeDepth(node.children[0], d + 1), getNodeDepth(node.children[1], d + 1));
          }
          if (Array.isArray(node.children) && node.children.length > 0) {
            return 1 + Math.max(...node.children.map(c => getNodeDepth(c, d + 1)));
          }
          return 1;
        }

        let currentEqY = startY;
        const MAX_SYNTH_COMPONENTS = 2000;
        let synthCompCount = 0;

        equations.forEach((eq, eqIdx) => {
          const targetName = eq.target || `Y${eqIdx + 1}`;
          const treeDepth = Math.max(1, getNodeDepth(eq.ast));
          let gateYCounter = currentEqY;

          function buildMultiInputTree(baseType, finalType, sources, col, recDepth = 0) {
            if (recDepth > 150) return null;
            if (synthCompCount >= MAX_SYNTH_COMPONENTS || circuit.components.length >= 5000) {
              throw new Error('Synthese überschreitet das Sicherheitslimit (max. 2000 erzeugte Bauteile).');
            }
            if (sources.length === 1) {
              if (finalType === 'NAND' || finalType === 'NOR' || finalType === 'XNOR') {
                synthCompCount++;
                const invGate = circuit.addComponent('NOT', startX + col * 180, gateYCounter, { label: '' });
                gateYCounter += 80;
                circuit.addWire(sources[0].compId, sources[0].pin, invGate.id, 0);
                return { compId: invGate.id, pin: 0 };
              }
              return sources[0];
            }
            if (sources.length <= 8) {
              synthCompCount++;
              const gateInputsCount = Math.max(2, sources.length);
              const gateX = startX + col * 180;
              const extraParams = (finalType === 'XOR' || finalType === 'XNOR') ? { xorMode: 'parity' } : {};
              const gateComp = circuit.addComponent(finalType, gateX, gateYCounter, {
                numInputs: gateInputsCount,
                label: '',
                ...extraParams
              });
              gateYCounter += Math.max(80, Math.ceil((gateInputsCount * 25) / GRID_SIZE) * GRID_SIZE);
              for (let i = 0; i < sources.length && i < gateComp.inputs.length; i++) {
                circuit.addWire(sources[i].compId, sources[i].pin, gateComp.id, i);
              }
              return { compId: gateComp.id, pin: 0 };
            }
            const nextStage = [];
            const subCol = Math.max(1, col - 1);
            for (let i = 0; i < sources.length; i += 8) {
              const chunk = sources.slice(i, i + 8);
              if (chunk.length === 1) {
                nextStage.push(chunk[0]);
              } else {
                nextStage.push(buildMultiInputTree(baseType, baseType, chunk, subCol, recDepth + 1));
              }
            }
            return buildMultiInputTree(baseType, finalType, nextStage, col, recDepth + 1);
          }

          function buildNode(node, col, recDepth = 0) {
            if (!node || recDepth > 150) return null;
            if (synthCompCount >= MAX_SYNTH_COMPONENTS || circuit.components.length >= 5000) {
              throw new Error('Synthese überschreitet das Sicherheitslimit (max. 2000 erzeugte Bauteile).');
            }
            if (node.type === 'VAR') {
              const sw = varMap.get(node.name);
              return sw ? { compId: sw.id, pin: 0 } : null;
            }
            if (node.type === 'CONST') {
              synthCompCount++;
              const cSw = circuit.addComponent('CONST', startX, gateYCounter, {
                label: `Konstante ${node.value}`,
                value: node.value === 1 ? 1 : 0
              });
              gateYCounter += 80;
              return { compId: cSw.id, pin: 0 };
            }
            if (node.type === 'NOT') {
              const childSource = buildNode(node.child, Math.max(1, col - 1), recDepth + 1);
              if (!childSource) return null;
              synthCompCount++;
              const gateX = startX + col * 180;
              const gateComp = circuit.addComponent('NOT', gateX, gateYCounter, { label: '' });
              gateYCounter += 80;
              circuit.addWire(childSource.compId, childSource.pin, gateComp.id, 0);
              return { compId: gateComp.id, pin: 0 };
            }
            if (node.type === 'IMPLY' && Array.isArray(node.children)) {
              const childA = buildNode(node.children[0], Math.max(1, col - 2), recDepth + 1);
              const childB = buildNode(node.children[1], Math.max(1, col - 1), recDepth + 1);
              if (!childA || !childB) return null;
              synthCompCount += 2;
              const notComp = circuit.addComponent('NOT', startX + Math.max(1, col - 1) * 180, gateYCounter, { label: '' });
              circuit.addWire(childA.compId, childA.pin, notComp.id, 0);
              gateYCounter += 80;
              const orComp = circuit.addComponent('OR', startX + col * 180, gateYCounter, { numInputs: 2, label: '' });
              circuit.addWire(notComp.id, 0, orComp.id, 0);
              circuit.addWire(childB.compId, childB.pin, orComp.id, 1);
              gateYCounter += 80;
              return { compId: orComp.id, pin: 0 };
            }
            if (['AND', 'OR', 'XOR', 'NAND', 'NOR', 'XNOR'].includes(node.type) && Array.isArray(node.children)) {
              const childSources = node.children.map(c => buildNode(c, Math.max(1, col - 1), recDepth + 1)).filter(Boolean);
              if (childSources.length === 0) return null;
              const baseMap = { AND: 'AND', NAND: 'AND', OR: 'OR', NOR: 'OR', XOR: 'XOR', XNOR: 'XOR' };
              return buildMultiInputTree(baseMap[node.type], node.type, childSources, col, recDepth + 1);
            }
            return null;
          }

          const topSource = buildNode(eq.ast, treeDepth);

          const outX = startX + (treeDepth + 1) * 180;
          const outComp = circuit.addComponent('LED', outX, currentEqY, {
            label: targetName,
            color: eqIdx % 2 === 0 ? 'green' : 'red'
          });

          if (topSource) {
            circuit.addWire(topSource.compId, topSource.pin, outComp.id, 0);
          }

          currentEqY = Math.max(currentEqY + 100, Math.ceil((gateYCounter + 40) / GRID_SIZE) * GRID_SIZE);
        });

        if (options && options.optimizePlan && typeof circuit.optimizePlan === 'function') {
          circuit.optimizePlan({ untanglePins: true });
        }
      }
    }

    /**
     * Automated Truth Table Analysis & Canonical Normal Forms (DNF / KNF) Generator
     */
    class TruthTableGenerator {
      static analyzeCircuit(circuit) {
        const inputs = circuit.components.filter(c =>
          c.type === 'SWITCH' || c.type === 'BUTTON' || c.type === 'CLOCK' || c.type === 'INPUT_PIN'
        );

        inputs.sort((a, b) => {
          if (Math.abs(a.x - b.x) > 20) return a.x - b.x;
          return a.y - b.y;
        });

        let outputs = circuit.components.filter(c =>
          c.type === 'LED' || c.type === 'PROBE' || c.type === 'OUTPUT_PIN'
        );

        let wireProbes = [];
        if (outputs.length === 0 && Array.isArray(circuit.probes) && circuit.probes.length > 0) {
          wireProbes = circuit.probes.filter(p => p && p.wireId && (circuit.getWire ? circuit.getWire(p.wireId) : circuit.wires.some(w => w.id === p.wireId)));
        }

        if (outputs.length === 0 && wireProbes.length === 0) {
          outputs = circuit.components.filter(c =>
            ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR', 'NOT', 'BUFFER', 'TRI_STATE', 'MAJORITY', 'BCD_DEC', 'FULL_ADDER', 'MUX', 'DECODER', 'CUSTOM_IC'].includes(c.type)
          );
        }

        outputs.sort((a, b) => {
          if (Math.abs(a.x - b.x) > 20) return a.x - b.x;
          return a.y - b.y;
        });

        return { inputs, outputs, wireProbes };
      }

      static minimizeMinterms(numVars, mintermIndices, varNames) {
        const total = 1 << numVars;
        if (!Array.isArray(mintermIndices) || mintermIndices.length === 0) {
          return '0 (Kontradiktion / immer 0)';
        }
        if (mintermIndices.length >= total) {
          return '1 (Tautologie / immer 1)';
        }

        const popcnt = (v) => {
          let x = v >>> 0;
          x = x - ((x >>> 1) & 0x55555555);
          x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
          return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24;
        };

        let groups = Array.from({ length: numVars + 1 }, () => []);
        const seenInit = new Set();
        for (let i = 0; i < mintermIndices.length; i++) {
          const m = mintermIndices[i] | 0;
          if (seenInit.has(m)) continue;
          seenInit.add(m);
          groups[popcnt(m)].push({ bits: m, dc: 0, used: false });
        }

        const primes = [];
        const primeSeen = new Set();
        const addPrime = (bits, dc) => {
          const key = (dc * 65536) + bits;
          if (!primeSeen.has(key)) {
            primeSeen.add(key);
            primes.push({ bits, dc });
          }
        };

        const MAX_LAYER_TERMS = 2048;
        while (true) {
          const nextGroups = Array.from({ length: numVars + 1 }, () => []);
          const layerSeen = new Set();
          let mergedCount = 0;
          let aborted = false;

          for (let g = 0; g < numVars && !aborted; g++) {
            const gA = groups[g];
            const gB = groups[g + 1];
            if (gA.length === 0 || gB.length === 0) continue;
            for (let i = 0; i < gA.length && !aborted; i++) {
              const a = gA[i];
              for (let j = 0; j < gB.length; j++) {
                const b = gB[j];
                if (a.dc !== b.dc) continue;
                const diff = a.bits ^ b.bits;
                if (diff !== 0 && (diff & (diff - 1)) === 0) {
                  a.used = true;
                  b.used = true;
                  const nb = a.bits & ~diff;
                  const nd = a.dc | diff;
                  const key = (nd * 65536) + nb;
                  if (!layerSeen.has(key)) {
                    layerSeen.add(key);
                    nextGroups[popcnt(nb)].push({ bits: nb, dc: nd, used: false });
                    mergedCount++;
                    if (mergedCount >= MAX_LAYER_TERMS) {
                      aborted = true;
                      break;
                    }
                  }
                }
              }
            }
          }

          for (let g = 0; g <= numVars; g++) {
            const grp = groups[g];
            for (let i = 0; i < grp.length; i++) {
              if (!grp[i].used) addPrime(grp[i].bits, grp[i].dc);
            }
          }

          if (mergedCount === 0 || aborted) {
            if (aborted) {
              for (let g = 0; g <= numVars; g++) {
                for (let i = 0; i < nextGroups[g].length; i++) {
                  addPrime(nextGroups[g][i].bits, nextGroups[g][i].dc);
                }
              }
            }
            break;
          }
          groups = nextGroups;
        }

        const uncovered = new Set(seenInit);
        const selected = [];
        const selectedIdx = new Set();

        // 1. Essential prime implicants
        for (const mt of Array.from(uncovered)) {
          if (!uncovered.has(mt)) continue;
          let lastPi = -1;
          let count = 0;
          for (let p = 0; p < primes.length; p++) {
            const pr = primes[p];
            if ((mt & ~pr.dc) === pr.bits) {
              lastPi = p;
              if (++count > 1) break;
            }
          }
          if (count === 1 && !selectedIdx.has(lastPi)) {
            selectedIdx.add(lastPi);
            const pr = primes[lastPi];
            selected.push(pr);
            for (const m2 of Array.from(uncovered)) {
              if ((m2 & ~pr.dc) === pr.bits) uncovered.delete(m2);
            }
          }
        }

        // 2. Greedy maximum-coverage selection for remaining cyclic core
        while (uncovered.size > 0) {
          let bestP = -1;
          let bestCov = 0;
          let bestDc = -1;
          for (let p = 0; p < primes.length; p++) {
            if (selectedIdx.has(p)) continue;
            const pr = primes[p];
            let cov = 0;
            for (const mt of uncovered) {
              if ((mt & ~pr.dc) === pr.bits) cov++;
            }
            if (cov === 0) continue;
            const dcCnt = popcnt(pr.dc);
            if (cov > bestCov || (cov === bestCov && dcCnt > bestDc)) {
              bestCov = cov;
              bestDc = dcCnt;
              bestP = p;
            }
          }
          if (bestP === -1) break;
          selectedIdx.add(bestP);
          const chosen = primes[bestP];
          selected.push(chosen);
          for (const mt of Array.from(uncovered)) {
            if ((mt & ~chosen.dc) === chosen.bits) uncovered.delete(mt);
          }
        }

        selected.sort((a, b) => (b.bits - a.bits) || (a.dc - b.dc));
        const multiTerm = selected.length > 1;
        const terms = selected.map(pr => {
          const lits = [];
          for (let i = 0; i < numVars; i++) {
            const bitPos = numVars - 1 - i;
            if ((pr.dc >>> bitPos) & 1) continue;
            const isOne = (pr.bits >>> bitPos) & 1;
            lits.push(isOne ? varNames[i] : `${varNames[i]}'`);
          }
          if (lits.length === 0) return '1';
          if (lits.length === 1) return lits[0];
          return multiTerm ? `(${lits.join(' · ')})` : lits.join(' · ');
        });
        return terms.join(' ∨ ');
      }

      static _tryEvaluateSWAR(circuit, cappedInputs, inputMeta, outputTargets) {
        const COMB_OK = {
          SWITCH: 1, BUTTON: 1, CLOCK: 1, CONST: 1, INPUT_PIN: 1,
          NOT: 1, BUFFER: 1, TRI_STATE: 1, MAJORITY: 1,
          AND: 1, OR: 1, NAND: 1, NOR: 1, XOR: 1, XNOR: 1,
          FULL_ADDER: 1, MUX: 1, DECODER: 1, BCD_DEC: 1,
          LED: 1, PROBE: 1, OUTPUT_PIN: 1, SEVEN_SEG: 1, HEX_DISPLAY: 1, CUSTOM_IC: 1
        };
        const SOURCE_ONLY = { SWITCH: 1, BUTTON: 1, CLOCK: 1, CONST: 1, INPUT_PIN: 1 };
        const comps = circuit.components;
        const nComps = comps.length;
        if (nComps === 0) return null;

        const compIdxById = new Map();
        for (let i = 0; i < nComps; i++) {
          const c = comps[i];
          if (!COMB_OK[c.type]) return null;
          if (c.type === 'CUSTOM_IC') {
            const icPlan = typeof c._getCompiledIC === 'function' ? c._getCompiledIC() : null;
            if (!icPlan || !icPlan.lut) return null;
          }
          compIdxById.set(c.id, i);
        }

        // Resolve driver (srcCompIdx, srcOutPin) for every component input pin & every wire
        const inPinSrcComp = comps.map(c => new Int32Array(c.inputs.length).fill(-1));
        const inPinSrcPin = comps.map(c => new Int32Array(c.inputs.length));
        const wireSrcComp = new Map();
        const wireSrcPin = new Map();
        const adj = Array.from({ length: nComps }, () => []);
        const indeg = new Int32Array(nComps);

        for (let wIdx = 0; wIdx < circuit.wires.length; wIdx++) {
          const w = circuit.wires[wIdx];
          const root = circuit.resolveWireRoot(w);
          if (!root.compId) continue;
          const sIdx = compIdxById.get(root.compId);
          if (sIdx === undefined) continue;
          const sComp = comps[sIdx];
          if (!sComp.outputs || !sComp.outputs[root.pin]) continue;
          wireSrcComp.set(w.id, sIdx);
          wireSrcPin.set(w.id, root.pin);
          if (w.toCompId) {
            const dIdx = compIdxById.get(w.toCompId);
            if (dIdx !== undefined && comps[dIdx].inputs && w.toPin >= 0 && w.toPin < comps[dIdx].inputs.length) {
              if (inPinSrcComp[dIdx][w.toPin] === -1) {
                inPinSrcComp[dIdx][w.toPin] = sIdx;
                inPinSrcPin[dIdx][w.toPin] = root.pin;
                if (!SOURCE_ONLY[comps[dIdx].type]) {
                  if (sIdx === dIdx) return null; // self-loop feedback
                  adj[sIdx].push(dIdx);
                  indeg[dIdx]++;
                }
              }
            }
          }
        }

        // Kahn topological sort to guarantee strict DAG acyclicity
        const topo = [];
        for (let i = 0; i < nComps; i++) {
          if (indeg[i] === 0) topo.push(i);
        }
        for (let q = 0; q < topo.length; q++) {
          const u = topo[q];
          const nexts = adj[u];
          for (let m = 0; m < nexts.length; m++) {
            const v = nexts[m];
            if (--indeg[v] === 0) topo.push(v);
          }
        }
        if (topo.length !== nComps) return null; // combinational cycle -> fall back to iterative solver

        const cappedIdxMap = new Map();
        for (let i = 0; i < cappedInputs.length; i++) {
          cappedIdxMap.set(cappedInputs[i].id, i);
        }

        const outWords = comps.map(c => new Uint32Array(Math.max(1, c.outputs.length)));
        const kVars = inputMeta.length;
        const numCombinations = 1 << kVars;
        const LANE_PATTERNS = [0xAAAAAAAA, 0xCCCCCCCC, 0xF0F0F0F0, 0xFF00FF00, 0xFFFF0000];
        const targetWords = new Uint32Array(outputTargets.length);
        const rows = new Array(numCombinations);

        const getEffInWord = (cIdx, pinIdx) => {
          const c = comps[cIdx];
          const sIdx = inPinSrcComp[cIdx][pinIdx];
          let w = sIdx >= 0 ? outWords[sIdx][inPinSrcPin[cIdx][pinIdx]] : 0;
          const inv = c.params && c.params.invertedInputs;
          if (inv && inv[pinIdx]) w = (~w) >>> 0;
          return w >>> 0;
        };

        for (let baseRow = 0; baseRow < numCombinations; baseRow += 32) {
          const batchLen = Math.min(32, numCombinations - baseRow);

          for (let q = 0; q < topo.length; q++) {
            const cIdx = topo[q];
            const c = comps[cIdx];
            const params = c.params || {};
            const cOuts = outWords[cIdx];

            switch (c.type) {
              case 'SWITCH':
              case 'BUTTON':
              case 'CLOCK':
              case 'INPUT_PIN': {
                const capPos = cappedIdxMap.get(c.id);
                let w = 0;
                if (capPos !== undefined) {
                  const shift = kVars - 1 - capPos;
                  w = shift < 5
                    ? (LANE_PATTERNS[shift] >>> 0)
                    : (((baseRow >>> shift) & 1) ? 0xFFFFFFFF : 0);
                  if (params.invertedOutput) w = (~w) >>> 0;
                } else {
                  w = (c.outputs[0] && c.outputs[0].value) ? 0xFFFFFFFF : 0;
                }
                cOuts[0] = w >>> 0;
                break;
              }
              case 'CONST': {
                cOuts[0] = params.value ? 0xFFFFFFFF : 0;
                break;
              }
              case 'NOT': {
                const w0 = getEffInWord(cIdx, 0);
                const isOutInv = params.invertedOutput !== undefined ? Boolean(params.invertedOutput) : true;
                cOuts[0] = (isOutInv ? ~w0 : w0) >>> 0;
                break;
              }
              case 'BUFFER': {
                const w0 = getEffInWord(cIdx, 0);
                cOuts[0] = (params.invertedOutput ? ~w0 : w0) >>> 0;
                break;
              }
              case 'TRI_STATE': {
                const base = (getEffInWord(cIdx, 0) & getEffInWord(cIdx, 1)) >>> 0;
                cOuts[0] = (params.invertedOutput ? ~base : base) >>> 0;
                break;
              }
              case 'AND':
              case 'NAND': {
                const inCount = c.inputs.length;
                let acc = 0xFFFFFFFF;
                for (let p = 0; p < inCount; p++) acc = (acc & getEffInWord(cIdx, p)) >>> 0;
                const isOutInv = c.type === 'NAND'
                  ? (params.invertedOutput !== undefined ? Boolean(params.invertedOutput) : true)
                  : Boolean(params.invertedOutput);
                cOuts[0] = (isOutInv ? ~acc : acc) >>> 0;
                break;
              }
              case 'OR':
              case 'NOR': {
                const inCount = c.inputs.length;
                let acc = 0;
                for (let p = 0; p < inCount; p++) acc = (acc | getEffInWord(cIdx, p)) >>> 0;
                const isOutInv = c.type === 'NOR'
                  ? (params.invertedOutput !== undefined ? Boolean(params.invertedOutput) : true)
                  : Boolean(params.invertedOutput);
                cOuts[0] = (isOutInv ? ~acc : acc) >>> 0;
                break;
              }
              case 'XOR':
              case 'XNOR': {
                const inCount = c.inputs.length;
                let base = 0;
                if (inCount === 2 || params.xorMode === 'parity') {
                  for (let p = 0; p < inCount; p++) base = (base ^ getEffInWord(cIdx, p)) >>> 0;
                } else {
                  let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
                  for (let p = 0; p < inCount; p++) {
                    const w = getEffInWord(cIdx, p);
                    const c0 = b0 & w; b0 ^= w;
                    const c1 = b1 & c0; b1 ^= c0;
                    const c2 = b2 & c1; b2 ^= c1;
                    b3 ^= c2;
                  }
                  base = (b0 & ~(b1 | b2 | b3)) >>> 0;
                }
                const isOutInv = c.type === 'XNOR'
                  ? (params.invertedOutput !== undefined ? Boolean(params.invertedOutput) : true)
                  : Boolean(params.invertedOutput);
                cOuts[0] = (isOutInv ? ~base : base) >>> 0;
                break;
              }
              case 'MAJORITY': {
                const inCount = c.inputs.length;
                const th = (inCount + 1) >> 1;
                let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
                for (let p = 0; p < inCount; p++) {
                  const w = getEffInWord(cIdx, p);
                  const c0 = b0 & w; b0 ^= w;
                  const c1 = b1 & c0; b1 ^= c0;
                  const c2 = b2 & c1; b2 ^= c1;
                  b3 ^= c2;
                }
                let base = 0;
                if (th <= 1) base = (b0 | b1 | b2 | b3) >>> 0;
                else if (th === 2) base = (b1 | b2 | b3) >>> 0;
                else if (th === 3) base = ((b1 & b0) | b2 | b3) >>> 0;
                else if (th === 4) base = (b2 | b3) >>> 0;
                else base = ((b2 & (b1 | b0)) | b3) >>> 0;
                cOuts[0] = (params.invertedOutput ? ~base : base) >>> 0;
                break;
              }
              case 'FULL_ADDER': {
                const a = getEffInWord(cIdx, 0);
                const b = getEffInWord(cIdx, 1);
                const cin = getEffInWord(cIdx, 2);
                const abXor = (a ^ b) >>> 0;
                let s = (abXor ^ cin) >>> 0;
                let co = ((a & b) | (cin & abXor)) >>> 0;
                if (params.invertedOutput) {
                  s = (~s) >>> 0;
                  co = (~co) >>> 0;
                }
                cOuts[0] = s;
                cOuts[1] = co;
                break;
              }
              case 'MUX': {
                const d0 = getEffInWord(cIdx, 0);
                const d1 = getEffInWord(cIdx, 1);
                const sel = getEffInWord(cIdx, 2);
                const base = ((~sel & d0) | (sel & d1)) >>> 0;
                cOuts[0] = (params.invertedOutput ? ~base : base) >>> 0;
                break;
              }
              case 'DECODER': {
                const a0 = getEffInWord(cIdx, 0);
                const a1 = getEffInWord(cIdx, 1);
                const invOut = Boolean(params.invertedOutput);
                const y0 = (~a1 & ~a0) >>> 0;
                const y1 = (~a1 & a0) >>> 0;
                const y2 = (a1 & ~a0) >>> 0;
                const y3 = (a1 & a0) >>> 0;
                cOuts[0] = (invOut ? ~y0 : y0) >>> 0;
                cOuts[1] = (invOut ? ~y1 : y1) >>> 0;
                cOuts[2] = (invOut ? ~y2 : y2) >>> 0;
                cOuts[3] = (invOut ? ~y3 : y3) >>> 0;
                break;
              }
              case 'BCD_DEC': {
                const d0 = getEffInWord(cIdx, 0);
                const d1 = getEffInWord(cIdx, 1);
                const d2 = getEffInWord(cIdx, 2);
                const d3 = getEffInWord(cIdx, 3);
                const maxDigit = params.hexMode ? 15 : 9;
                const segAcc = new Uint32Array(7);
                for (let m = 0; m <= maxDigit; m++) {
                  const term = (
                    ((m & 1) ? d0 : ~d0) &
                    ((m & 2) ? d1 : ~d1) &
                    ((m & 4) ? d2 : ~d2) &
                    ((m & 8) ? d3 : ~d3)
                  ) >>> 0;
                  if (term === 0) continue;
                  const segs = BCD_SEGMENT_TABLE[m];
                  if (segs) {
                    for (let s = 0; s < 7; s++) {
                      if (segs[s]) segAcc[s] = (segAcc[s] | term) >>> 0;
                    }
                  }
                }
                const invOut = Boolean(params.invertedOutput);
                for (let s = 0; s < 7; s++) {
                  cOuts[s] = (invOut ? ~segAcc[s] : segAcc[s]) >>> 0;
                }
                break;
              }
              case 'CUSTOM_IC': {
                const icPlan = c._getCompiledIC();
                const lut = icPlan.lut;
                const inLen = c.inputs.length;
                const outLen = c.outputs.length;
                const inW = new Uint32Array(inLen);
                for (let p = 0; p < inLen; p++) inW[p] = getEffInWord(cIdx, p);
                cOuts.fill(0);
                for (let lane = 0; lane < batchLen; lane++) {
                  let addr = 0;
                  for (let p = 0; p < inLen; p++) {
                    addr |= (((inW[p] >>> lane) & 1) << p);
                  }
                  const packed = lut[addr];
                  for (let o = 0; o < outLen; o++) {
                    if ((packed >>> o) & 1) cOuts[o] = (cOuts[o] | (1 << lane)) >>> 0;
                  }
                }
                if (params.invertedOutput) {
                  for (let o = 0; o < outLen; o++) cOuts[o] = (~cOuts[o]) >>> 0;
                }
                break;
              }
              default:
                break;
            }
          }

          for (let o = 0; o < outputTargets.length; o++) {
            const target = outputTargets[o];
            let w = 0;
            if (target.wireProbe) {
              const sIdx = wireSrcComp.get(target.wireProbe.wireId);
              if (sIdx !== undefined) {
                w = outWords[sIdx][wireSrcPin.get(target.wireProbe.wireId)] >>> 0;
              }
            } else {
              const tIdx = compIdxById.get(target.comp.id);
              if (tIdx !== undefined) {
                if (target.comp.type === 'LED' || target.comp.type === 'PROBE' || target.comp.type === 'OUTPUT_PIN') {
                  w = getEffInWord(tIdx, 0);
                } else {
                  w = outWords[tIdx][target.outPin] >>> 0;
                }
              }
            }
            targetWords[o] = w;
          }

          for (let lane = 0; lane < batchLen; lane++) {
            const r = baseRow + lane;
            const inputValues = Object.create(null);
            for (let i = 0; i < kVars; i++) {
              inputValues[inputMeta[i].name] = (r >> (kVars - 1 - i)) & 1;
            }
            const outputValues = Object.create(null);
            for (let o = 0; o < outputTargets.length; o++) {
              outputValues[outputTargets[o].name] = (targetWords[o] >>> lane) & 1;
            }
            rows[r] = {
              index: r,
              inputs: inputValues,
              outputs: outputValues,
              isCurrent: false
            };
          }
        }

        return rows;
      }

      static generate(circuit, engine, options = {}) {
        const { inputs, outputs, wireProbes = [] } = TruthTableGenerator.analyzeCircuit(circuit);

        if (inputs.length === 0) {
          return {
            error: 'Keine Eingänge gefunden. Füge mindestens einen Schalter hinzu.'
          };
        }

        if (outputs.length === 0 && wireProbes.length === 0) {
          return {
            error: 'Keine Ausgänge oder Signalindikatoren (LEDs, Messpunkte) gefunden. Bitte schließen Sie eine LED oder einen Messpunkt an Ihre Schaltung an.'
          };
        }

        const maxInputs = (options && Number.isInteger(options.maxInputs))
          ? Math.max(1, Math.min(12, options.maxInputs))
          : 8;
        const cappedInputs = inputs.slice(0, maxInputs);
        const warning = inputs.length > maxInputs
          ? `Die Schaltung besitzt ${inputs.length} Eingänge. Zur Vermeidung von Performanceproblemen werden die ersten ${maxInputs} Eingänge (${1 << maxInputs} Zeilen) analysiert.`
          : null;

        const usedInNames = new Set();
        const seenInCounts = new Map();
        const inputMeta = cappedInputs.map((comp, idx) => {
          const raw = (comp.params.label || comp.params.name || `IN_${idx + 1}`).trim() || `IN_${idx + 1}`;
          let name = raw;
          let count = seenInCounts.get(raw) || 1;
          while (usedInNames.has(name)) {
            count++;
            name = `${raw}_${count}`;
          }
          seenInCounts.set(raw, count);
          usedInNames.add(name);
          return {
            id: comp.id,
            name,
            type: comp.type,
            currentVal: comp.outputs[0]?.value || 0
          };
        });

        const usedOutNames = new Set();
        const seenOutCounts = new Map();
        const allocOutName = (rawFallback) => {
          let name = rawFallback;
          let count = seenOutCounts.get(rawFallback) || 1;
          while (usedOutNames.has(name)) {
            count++;
            name = `${rawFallback}_${count}`;
          }
          seenOutCounts.set(rawFallback, count);
          usedOutNames.add(name);
          return name;
        };

        const outputTargets = [];
        outputs.forEach((comp, idx) => {
          const baseRaw = (comp.params.label || comp.params.name || (comp.type === 'LED' ? `LED_${idx + 1}` : `OUT_${idx + 1}`)).trim() || `OUT_${idx + 1}`;
          if (comp.type === 'LED' || comp.type === 'PROBE' || !comp.outputs || comp.outputs.length <= 1) {
            outputTargets.push({
              id: comp.id,
              name: allocOutName(baseRaw),
              type: comp.type,
              comp,
              outPin: 0,
              wireProbe: null
            });
          } else {
            for (let p = 0; p < comp.outputs.length; p++) {
              const pinLabel = comp.outputs[p]?.name || `${p}`;
              outputTargets.push({
                id: `${comp.id}:${p}`,
                name: allocOutName(`${baseRaw}.${pinLabel}`),
                type: comp.type,
                comp,
                outPin: p,
                wireProbe: null
              });
            }
          }
        });
        wireProbes.forEach((pr, idx) => {
          const baseRaw = (pr.name || `CH${idx + 1}`).trim() || `CH${idx + 1}`;
          outputTargets.push({
            id: pr.id,
            name: allocOutName(baseRaw),
            type: 'PROBE',
            comp: null,
            outPin: 0,
            wireProbe: pr
          });
        });
        const outputMeta = outputTargets.map(t => ({ id: t.id, name: t.name, type: t.type }));

        let currentRowIndex = 0;
        for (let i = 0; i < inputMeta.length; i++) {
          if (inputMeta[i].currentVal === 1) {
            currentRowIndex |= (1 << (inputMeta.length - 1 - i));
          }
        }

        const numCombinations = 1 << inputMeta.length;
        let rows = TruthTableGenerator._tryEvaluateSWAR(circuit, cappedInputs, inputMeta, outputTargets);

        if (rows) {
          if (currentRowIndex >= 0 && currentRowIndex < rows.length) {
            rows[currentRowIndex].isCurrent = true;
          }
        } else {
          const snapshot = engine ? engine.createSnapshot() : null;
          const origSwStates = cappedInputs.map(c => ({
            id: c.id,
            value: c.state ? (c.state.value ? 1 : 0) : 0,
            pressed: c.state ? (c.state.pressed ? 1 : 0) : 0,
            outVal: c.outputs[0]?.value || 0
          }));

          rows = [];
          for (let r = 0; r < numCombinations; r++) {
            const inputValues = Object.create(null);
            for (let i = 0; i < inputMeta.length; i++) {
              const bit = (r >> (inputMeta.length - 1 - i)) & 1;
              inputValues[inputMeta[i].name] = bit;
              const comp = cappedInputs[i];
              if (comp) {
                if ((comp.type === 'SWITCH' || comp.type === 'INPUT_PIN') && comp.state) {
                  comp.state.value = bit;
                } else if (comp.type === 'BUTTON' && comp.state) {
                  comp.state.pressed = bit;
                }
                const effOut = comp.params && comp.params.invertedOutput ? (bit ^ 1) : bit;
                if (comp.outputs && comp.outputs[0]) {
                  comp.outputs[0].value = effOut;
                }
                if (comp.nextOutputs) {
                  comp.nextOutputs[0] = effOut;
                }
              }
            }

            circuit.syncImmediateWireLevels();

            const outputValues = Object.create(null);
            for (let o = 0; o < outputTargets.length; o++) {
              const target = outputTargets[o];
              let val = 0;
              if (target.wireProbe) {
                const w = circuit.getWire ? circuit.getWire(target.wireProbe.wireId) : circuit.wires.find(x => x.id === target.wireProbe.wireId);
                val = w && w.level ? 1 : 0;
              } else if (target.comp.type === 'LED' || target.comp.type === 'PROBE' || target.comp.type === 'OUTPUT_PIN') {
                val = target.comp.getEffectiveInputValue ? target.comp.getEffectiveInputValue(0) : (target.comp.inputs[0]?.value || 0);
              } else if (target.comp.outputs && target.comp.outputs[target.outPin]) {
                val = target.comp.outputs[target.outPin].value || 0;
              }
              outputValues[target.name] = val;
            }

            rows.push({
              index: r,
              inputs: inputValues,
              outputs: outputValues,
              isCurrent: (r === currentRowIndex)
            });
          }

          if (snapshot && engine) {
            engine.restoreSnapshot(snapshot);
          } else {
            for (const orig of origSwStates) {
              const c = circuit.getComponent(orig.id);
              if (c) {
                if ((c.type === 'SWITCH' || c.type === 'INPUT_PIN') && c.state) c.state.value = orig.value;
                else if (c.type === 'BUTTON' && c.state) c.state.pressed = orig.pressed;
                if (c.outputs && c.outputs[0]) c.outputs[0].value = orig.outVal;
                if (c.nextOutputs) c.nextOutputs[0] = orig.outVal;
              }
            }
          }
          circuit.syncImmediateWireLevels();
        }

        const dnfMap = Object.create(null);
        const knfMap = Object.create(null);
        const minMap = Object.create(null);
        const inVarNames = inputMeta.map(inp => inp.name);
        const buildFullNormalForms = numCombinations <= 512;

        for (const out of outputMeta) {
          const outName = out.name;
          const mintermIndices = [];
          const maxtermIndices = [];
          for (let r = 0; r < rows.length; r++) {
            if (rows[r].outputs[outName] === 1) mintermIndices.push(r);
            else maxtermIndices.push(r);
          }

          minMap[outName] = {
            indices: mintermIndices,
            formula: TruthTableGenerator.minimizeMinterms(inputMeta.length, mintermIndices, inVarNames)
          };

          if (mintermIndices.length === 0) {
            dnfMap[outName] = {
              indices: [],
              formula: '0 (Kontradiktion / immer 0)'
            };
          } else if (mintermIndices.length === numCombinations) {
            dnfMap[outName] = {
              indices: mintermIndices,
              formula: '1 (Tautologie / immer 1)'
            };
          } else if (buildFullNormalForms) {
            const parts = mintermIndices.map(mIdx => {
              const m = rows[mIdx];
              const literals = inputMeta.map(inp => {
                const bit = m.inputs[inp.name];
                return bit === 1 ? inp.name : `${inp.name}'`;
              });
              return `(${literals.join(' · ')})`;
            });
            dnfMap[outName] = {
              indices: mintermIndices,
              formula: parts.join(' ∨ ')
            };
          } else {
            dnfMap[outName] = {
              indices: mintermIndices,
              formula: `∑m(${mintermIndices.slice(0, 16).join(', ')}${mintermIndices.length > 16 ? ', …' : ''}) [${mintermIndices.length} Minterme]`
            };
          }

          if (maxtermIndices.length === 0) {
            knfMap[outName] = {
              indices: [],
              formula: '1 (Tautologie / immer 1)'
            };
          } else if (maxtermIndices.length === numCombinations) {
            knfMap[outName] = {
              indices: maxtermIndices,
              formula: '0 (Kontradiktion / immer 0)'
            };
          } else if (buildFullNormalForms) {
            const parts = maxtermIndices.map(mIdx => {
              const m = rows[mIdx];
              const literals = inputMeta.map(inp => {
                const bit = m.inputs[inp.name];
                return bit === 0 ? inp.name : `${inp.name}'`;
              });
              return `(${literals.join(' + ')})`;
            });
            knfMap[outName] = {
              indices: maxtermIndices,
              formula: parts.join(' · ')
            };
          } else {
            knfMap[outName] = {
              indices: maxtermIndices,
              formula: `∏M(${maxtermIndices.slice(0, 16).join(', ')}${maxtermIndices.length > 16 ? ', …' : ''}) [${maxtermIndices.length} Maxterme]`
            };
          }
        }

        return {
          inputs: inputMeta,
          outputs: outputMeta,
          rows,
          dnfMap,
          knfMap,
          minMap,
          currentRowIndex,
          totalInputs: inputs.length,
          maxInputs,
          warning
        };
      }

      static toCSV(tableData) {
        if (!tableData || !tableData.rows) return '';
        const csvCell = (raw) => {
          let s = String(raw ?? '').replace(/[\r\n]+/g, ' ');
          if (/^[=+\-@\t]/.test(s)) s = `'${s}`;
          return `"${s.replace(/"/g, '""')}"`;
        };
        const inHeaders = tableData.inputs.map(i => csvCell(i.name));
        const outHeaders = tableData.outputs.map(o => csvCell(o.name));
        const lines = [`"Nr",${inHeaders.join(',')},${outHeaders.join(',')}`];

        for (const row of tableData.rows) {
          const inVals = tableData.inputs.map(i => row.inputs[i.name]);
          const outVals = tableData.outputs.map(o => row.outputs[o.name]);
          lines.push(`${row.index},${inVals.join(',')},${outVals.join(',')}`);
        }
        return lines.join('\n');
      }

      static toMarkdown(tableData) {
        if (!tableData || !tableData.rows) return '';
        const escMd = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
        const inHeaders = tableData.inputs.map(i => escMd(i.name));
        const outHeaders = tableData.outputs.map(o => escMd(o.name));
        const headers = ['#', ...inHeaders, ...outHeaders];
        const sep = headers.map(() => '---');

        const lines = [
          `| ${headers.join(' | ')} |`,
          `| ${sep.join(' | ')} |`
        ];

        for (const row of tableData.rows) {
          const inVals = tableData.inputs.map(i => row.inputs[i.name]);
          const outVals = tableData.outputs.map(o => row.outputs[o.name]);
          const currentMarker = row.isCurrent ? ' *' : '';
          lines.push(`| ${row.index}${currentMarker} | ${[...inVals, ...outVals].join(' | ')} |`);
        }

        lines.push('');
        lines.push('### Normalformen:');
        for (const out of tableData.outputs) {
          const minF = tableData.minMap ? tableData.minMap[out.name] : null;
          const dnf = tableData.dnfMap[out.name];
          const knf = tableData.knfMap[out.name];
          if (minF) {
            lines.push(`- **${out.name} Minimalform (Quine-McCluskey):** ${minF.formula}`);
          }
          lines.push(`- **${out.name} DNF (Minterme):** ${dnf.formula}`);
          lines.push(`- **${out.name} KNF (Maxterme):** ${knf.formula}`);
        }

        return lines.join('\n');
      }
    }

    /**
     * Session state for an individual circuit tab
     */
    class TabSession {
      constructor(id, title, circuit = null, ringBuffer = null) {
        this.id = id;
        this.title = title || 'Schaltung';
        this.circuit = circuit || new Circuit();
        this.ringBuffer = ringBuffer || new RingBuffer(10000);
        this.undoStack = [];
        this.redoStack = [];
        this.lastSnapshot = null;
        this.scenarioKey = null;
        this.panX = 0;
        this.panY = 0;
        this.zoom = 1.0;
        this._initialCenterDone = false;
      }
    }

    /**
     * Main Application Controller & User Interaction Manager
     */
    class LogicSimApp {
      constructor() {
        this.ringBuffer = new RingBuffer(10000);
        this.circuit = new Circuit();
        this.clipboard = null;
        this.lastMouseWorldPos = null;

        this.tabs = [];
        this.tabCounter = 1;
        const initialTab = new TabSession('tab_1', 'Schaltung 1', this.circuit, this.ringBuffer);
        this.tabs.push(initialTab);
        this.activeTabId = 'tab_1';
        this.rightTabId = null;
        this.splitScreenMode = false;
        this.activePane = 'left'; // 'left' or 'right'

        this.gridCanvas = document.getElementById('grid-canvas');
        this.gridCanvasRight = document.getElementById('grid-canvas-right');
        this.analyzerCanvas = document.getElementById('analyzer-canvas');
        this.inspectorContainer = document.getElementById('inspector-content');
        this.contextMenuEl = document.getElementById('canvas-context-menu');

        this.engine = new SimulationEngine(this.circuit, this.ringBuffer, () => this.onSimulationUpdate());
        this.renderer = new CanvasRenderer(this.gridCanvas, this.circuit, this.engine);
        this.rendererRight = new CanvasRenderer(this.gridCanvasRight, null, this.engine);
        this.renderer.app = this;
        this.rendererRight.app = this;
        this.showWireBridges = true;
        this.renderer.showWireBridges = this.showWireBridges;
        this.rendererRight.showWireBridges = this.showWireBridges;
        this.collapseProbeLabels = false;
        this.renderer.collapseProbeLabels = false;
        this.rendererRight.collapseProbeLabels = false;
        this.pinMarkerStyle = 'square';
        this.renderer.pinMarkerStyle = 'square';
        this.rendererRight.pinMarkerStyle = 'square';
        this.allowDiagonalWires = true;
        this.renderer.allowDiagonalWires = this.allowDiagonalWires;
        this.rendererRight.allowDiagonalWires = this.allowDiagonalWires;
        this.globalGateDelay = 1;
        this.moduleGateDelays = {};
        this.showGateDelay = false;
        this.renderer.showGateDelay = this.showGateDelay;
        this.rendererRight.showGateDelay = this.showGateDelay;

        this.analyzer = new LogicAnalyzerRenderer(
          this.analyzerCanvas,
          this.circuit,
          this.ringBuffer,
          {
            onRemoveProbe: (probeId) => {
              this.circuit.removeProbe(probeId, this.ringBuffer);
              if (this.renderer.selectedProbeId === probeId) {
                this.selectItem(null, null);
              }
              this.refreshAll();
            },
            onMoveProbe: (probeId, targetIndex, opts = {}) => {
              if (opts.commit !== false) {
                if (this.renderer.selectedProbeId === probeId) {
                  this.inspector.render(null, null, probeId);
                }
                this.refreshAll();
              } else if (this.renderer.selectedProbeId === probeId) {
                this.inspector.render(null, null, probeId);
              }
            },
            onMoveProbeComplete: (probeId) => {
              if (this.renderer.selectedProbeId === probeId) {
                this.inspector.render(null, null, probeId);
              }
              this.refreshAll();
            },
            onSelectProbe: (probeId) => {
              this.selectItem(null, null, probeId);
              this.highlightInspector();
              const probe = this.circuit.getProbe(probeId);
              if (probe) {
                let pos = null;
                if (probe.compId) {
                  const comp = this.circuit.getComponent(probe.compId);
                  if (comp) pos = comp.getPinWorldPos(comp.type === 'INPUT_PIN', 0);
                } else {
                  const wire = this.circuit.getWire(probe.wireId);
                  if (wire) {
                    const pts = this.renderer.getWirePolyline(wire);
                    pos = this.renderer.getPointAlongPolyline(pts, probe.offsetRatio ?? 0.5);
                  }
                }
                if (pos) {
                  this.renderer.panX = this.gridCanvas.width / 2 - pos.x * this.renderer.zoom;
                  this.renderer.panY = this.gridCanvas.height / 2 - pos.y * this.renderer.zoom;
                  this.renderer.render();
                }
              }
            },
            onRenameProbe: (probeId, newName) => {
              this.renameProbe(probeId, newName);
            },
            onContextMenu: (clientX, clientY, probe) => {
              this.showProbeContextMenu(clientX, clientY, probe);
            },
            onStepForwardAtEnd: () => {
              if (this.engine.mode === 'sim' && !this.engine.running) {
                this.engine.stepTick();
                return true;
              }
              return false;
            },
            onPlayheadChange: (offset) => {
              if (offset !== null) {
                const targetTick = this.ringBuffer.getTickAtOffset(offset);
                const restored = typeof this.engine.scrubToTick === 'function' ? this.engine.scrubToTick(targetTick) : false;
                const probes = this.circuit.getProbes();
                for (const probe of probes) {
                  const val = this.ringBuffer.getValueAtOffset(probe.id, offset);
                  if (probe.compId) {
                    const comp = this.circuit.getComponent(probe.compId);
                    if (comp && comp.type === 'INPUT_PIN') {
                      if (comp.outputs[0]) comp.outputs[0].value = val ? 1 : 0;
                      if (comp.state) comp.state.value = val ? 1 : 0;
                    } else if (comp && comp.inputs[0]) {
                      comp.inputs[0].value = val ? 1 : 0;
                    }
                    continue;
                  }
                  const wire = this.circuit.getWire(probe.wireId);
                  if (wire) {
                    wire.level = val;
                  }
                }
                if (!restored) {
                  this.circuit.syncImmediateWireLevels();
                }
                this.renderer.render();
                this.updateHUDAndToolbar();
              }
            },
            onLoopStateChange: () => {
              this.updateHUDAndToolbar();
            }
          }
        );
        if (this.analyzer) {
          this.analyzer.setSimulationFrequency(this.engine.frequency || 10);
        }
        this.engine.onFrequencyChange = (newFreq, oldFreq) => {
          if (this.analyzer) {
            this.analyzer.setSimulationFrequency(newFreq);
          }
        };
        this.inspector = new InspectorUI(
          this.inspectorContainer,
          this.circuit,
          this.engine,
          this.ringBuffer,
          (clearSelection, newSelection) => {
            if (clearSelection === 'duplicate') {
              this.duplicateSelection();
              return;
            }
            if (clearSelection === 'delete') {
              this.deleteSelection();
              return;
            }
            if (clearSelection) {
              this.renderer.selectedCompIds.clear();
              this.renderer.selectedWireIds.clear();
              this.renderer.selectedProbeId = null;
              this.inspector.render(null, null);
            } else if (newSelection) {
              this.selectMulti(newSelection);
            }
            this._coalesceHistory = true;
            this.refreshAll();
          }
        );
        this.inspector.app = this;

        this.isPanning = false;
        this.spacePressed = false;
        this.panStartScreen = { x: 0, y: 0 };
        this.panOrigin = { x: 0, y: 0 };

        this.isSelectingBox = false;
        this.isDraggingGroup = false;
        this.groupDragStartWorld = { x: 0, y: 0 };
        this.groupStartPositions = null;
        this.groupWireStartWaypoints = null;

        this.draggingComp = null;
        this.draggingProbe = null;
        this.draggingWaypoint = null;
        this.draggingSegment = null;
        this.draggingTerminus = null;
        this.draggingJunction = null;
        this.dragOffsetWorld = { x: 0, y: 0 };
        this.activeButtonComp = null;
        this.compMouseDownPos = null;
        this.pendingPlacement = null;
        this.activeRailTool = 'select';
        this.placementHover = null;
        this.updatePlacementPreview = this.updatePlacementHover.bind(this);
        this.clearPlacementPreview = this.clearPlacementHover.bind(this);
        this.handlePlacementMouseMove = this.updatePlacementHover.bind(this);
        this.onPlacementMouseMove = this.updatePlacementHover.bind(this);
        this.placementMouseMove = this.updatePlacementHover.bind(this);
        this.placementGhost = null;
        this.shortcutOverrides = {};
        this.shortcutCaptureId = null;

        this.allowEditModeInteraction = true;
        this.uiScale = 1;
        this.paletteView = 'labels';     // 'labels' | 'preview' (drawn component thumbnails)
        this.libraryCategory = 'all';
        this.smartWires = false;         // manual wire routing by default; smart auto-routing is opt-in
        this.layoutSpacing = 'normal';   // 'compact' | 'normal' | 'wide'
        this.layoutInputs = 'auto';      // 'auto' (best of both) | 'left' | 'near'
        this.layoutAnimation = true;
        this._layoutAnim = null;
        this.lastLayoutReport = null;
        this.highSignalColor = '#00ff66';
        this.highSignalGlow = 'rgba(0, 255, 102, 0.7)';
        this.lowSignalColor = null;
        this.canvasTheme = 'tech_dots';
        this.appTheme = 'modern';
        this.symbolStandard = 'DIN_EN_60617';
        this.autoSaveCircuit = true;
        this.optimizePlanEnabled = false;

        this.loadSettings();

        const savedNorm = localStorage.getItem('logicsim_symbol_norm') || this.symbolStandard || 'DIN_EN_60617';
        this.setSymbolStandard(savedNorm);

        const savedTheme = localStorage.getItem('logicsim_theme') || this.appTheme || 'modern';
        this.setAppTheme(savedTheme, false);

        this.currentTruthTableData = null;

        this.renderComponentLibrary();
        hydrateTablerIcons(document);

        this.initMenubarEvents();
        this.initTabsEvents();
        this.initSplitScreenEvents();
        this.initToolbarEvents();
        this.initToolRailEvents();
        this.initPaletteEvents();
        this.initMoreGatesDialog();
        this.initQuickPalette();
        this.initCanvasEvents();
        this.initRightCanvasEvents();
        this.initPlacementEvents();
        this.initAnalyzerEvents();
        this.initKeyboardEvents();
        this.initContextMenuEvents();
        this.initCoordsEditor();
        this.initInspectorResizerEvents();
        this.initPanelDocking();
        this.initPointerFocusRelease();
        this.initModalEvents();
        this.initSettingsModalEvents();
        this.initShortcutSettingsEvents();
        this.renderShortcutSettings();
        this.refreshShortcutLabels();
        this.initExtendedUI();
        this.setShowWireBridges(this.showWireBridges);

        window.addEventListener('resize', () => {
          this.renderer.resize();
          if (this.splitScreenMode && this.rendererRight) {
            this.rendererRight.resize();
          }
          this.analyzer.resize();
          if (this.paletteView === 'preview') this.renderPalettePreviews();
        });

        const restored = this.loadTabsFromStorage() || this.loadCircuitFromStorage();
        if (!restored) {
          this.loadDemo('bcd_clock');
        }
        for (const t of this.tabs) { t.undoStack = []; t.redoStack = []; t.lastSnapshot = null; }
        this.commitHistory(this.getActiveTab());

        this.renderTabsBar();
        this.updateSplitSelectOptions();
        this.updateUndoRedoUI();
        this.updateAlignMenuState();

        // Properties (Eigenschaften) start expanded by default unless the user collapsed them before
        this.setInspectorCollapsed(Boolean(this.panelLayout && this.panelLayout.inspector && this.panelLayout.inspector.collapsed), { persist: false, silent: true });
        const initAnalyzer = document.getElementById('analyzer-panel');
        if (initAnalyzer && initAnalyzer.style && initAnalyzer.style.display === 'none') {
          initAnalyzer.style.display = 'flex';
        }
        this.setAnalyzerCollapsed(false);
        this.inspector.render(this.renderer.selectedCompId, this.renderer.selectedWireId);

        this.updateScenarioGuide();
        this.updateStatusBar();

        // saved language, otherwise the browser language (German stays the default)
        let lang = null;
        try { lang = localStorage.getItem('logicsim_language'); } catch (e) { lang = null; }
        if (lang !== 'de' && lang !== 'en') {
          const nav = (typeof window !== 'undefined' && window.navigator && window.navigator.language)
            ? String(window.navigator.language).toLowerCase()
            : 'de';
          lang = nav.startsWith('de') ? 'de' : 'en';
        }
        this.setLanguage(lang);

        let welcomed = true;
        try { welcomed = Boolean(localStorage.getItem('logicsim_welcomed')); } catch (e) { welcomed = true; }
        if (!restored && !welcomed && typeof requestAnimationFrame === 'function') {
          try { localStorage.setItem('logicsim_welcomed', '1'); } catch (e) { /* ignore */ }
          setTimeout(() => this.openScenarioGallery(0), 450);
        }

        setTimeout(() => {
          this.setAnalyzerCollapsed(false);
          this.renderer.resize();
          if (this.splitScreenMode && this.rendererRight) {
            this.rendererRight.resize();
          }
          this.analyzer.resize();
          if (this.circuit.components.length > 0) this.zoomToFit(60);
          this.updateStatusBar();
        }, 10);
      }


      getActiveTab() {
        return this.tabs.find(t => t.id === this.activeTabId) || this.tabs[0];
      }

      getRightTab() {
        if (!this.rightTabId) return null;
        return this.tabs.find(t => t.id === this.rightTabId) || null;
      }

      getPaneTab(pane = 'left') {
        return pane === 'right' ? (this.getRightTab() || this.getActiveTab()) : this.getActiveTab();
      }

      getPaneRenderer(pane = 'left') {
        return pane === 'right' ? this.rendererRight : this.renderer;
      }

      setActivePane(pane) {
        this.activePane = pane;
        const bLeft = document.getElementById('pane-badge-left');
        const bRight = document.getElementById('pane-badge-right');
        if (bLeft) bLeft.style.display = (pane === 'left' ? 'inline-block' : 'none');
        if (bRight) bRight.style.display = (pane === 'right' ? 'inline-block' : 'none');
        this.updateUndoRedoUI();
      }

      createNewTab(title = null, circuitData = null, activate = true) {
        this.tabCounter++;
        const id = 'tab_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
        const tabTitle = title || `Schaltung ${this.tabCounter}`;
        const newTab = new TabSession(id, tabTitle);
        newTab.circuit.globalGateDelay = Number.isFinite(this.globalGateDelay) ? this.globalGateDelay : 1;
        newTab.circuit.moduleGateDelays = { ...(this.moduleGateDelays || {}) };
        if (circuitData) {
          newTab.circuit.fromJSON(circuitData, newTab.ringBuffer);
        }
        this.tabs.push(newTab);
        if (activate) {
          this.switchTab(id);
        } else {
          this.renderTabsBar();
          this.updateSplitSelectOptions();
        }
        this.saveTabsToStorage();
        this.showToast(`➕ Neuer Tab "${tabTitle}" erstellt`);
        return newTab;
      }

      switchTab(tabId) {
        if (this.activeTabId === tabId && this.circuit === this.getActiveTab()?.circuit) return;
        const currentTab = this.getActiveTab();
        if (currentTab) {
          currentTab.panX = this.renderer.panX;
          currentTab.panY = this.renderer.panY;
          currentTab.zoom = this.renderer.zoom;
        }
        const nextTab = this.tabs.find(t => t.id === tabId);
        if (!nextTab) return;
        this.activeTabId = tabId;
        this.circuit = nextTab.circuit;
        this.ringBuffer = nextTab.ringBuffer;
        this.globalGateDelay = Number.isFinite(this.circuit.globalGateDelay) ? this.circuit.globalGateDelay : 1;
        this.moduleGateDelays = { ...(this.circuit.moduleGateDelays || {}) };
        this.engine.circuit = this.circuit;
        this.engine.ringBuffer = this.ringBuffer;
        this.renderer.circuit = this.circuit;
        const dpr = window.devicePixelRatio || 1;
        const cw = (this.gridCanvas ? this.gridCanvas.width / dpr : 1200);
        const ch = (this.gridCanvas ? this.gridCanvas.height / dpr : 800);
        this.renderer.panX = nextTab.panX || Math.round(cw / 2);
        this.renderer.panY = nextTab.panY || Math.round(ch / 2);
        this.renderer.zoom = nextTab.zoom ?? 1.0;
        this.renderer.selectedCompId = null;
        this.renderer.selectedWireId = null;
        this.renderer.selectedCompIds.clear();
        this.renderer.selectedWireIds.clear();
        this.renderer.selectedProbeId = null;
        this.renderer.activeWireDrag = null;
        this.analyzer.circuit = this.circuit;
        this.analyzer.ringBuffer = this.ringBuffer;
        this.inspector.circuit = this.circuit;
        this.inspector.ringBuffer = this.ringBuffer;
        this.inspector.render(null, null);
        this.setActivePane('left');

        const titleLeft = document.getElementById('pane-title-left');
        if (titleLeft) titleLeft.textContent = `${nextTab.title} (Links)`;

        this.renderTabsBar();
        this.updateSplitSelectOptions();
        if (typeof this.syncPaletteDelayUi === 'function') this.syncPaletteDelayUi();
        this.refreshAll();
        this.updateUndoRedoUI();
        if (typeof this.updateScenarioGuide === 'function' && this.visitedScenarios) this.updateScenarioGuide();
        this.saveTabsToStorage();
      }

      closeTab(tabId) {
        if (this.tabs.length <= 1) {
          this.clearCurrentCircuit();
          return;
        }
        const idx = this.tabs.findIndex(t => t.id === tabId);
        if (idx === -1) return;
        const closedTab = this.tabs[idx];
        this.tabs.splice(idx, 1);

        if (this.activeTabId === tabId) {
          const nextIdx = Math.max(0, idx - 1);
          this.switchTab(this.tabs[nextIdx].id);
        }
        if (this.rightTabId === tabId) {
          const other = this.tabs.find(t => t.id !== this.activeTabId);
          if (other) {
            this.setRightPaneTab(other.id);
          } else {
            this.toggleSplitScreen(false);
          }
        }
        this.renderTabsBar();
        this.updateSplitSelectOptions();
        this.saveTabsToStorage();
        this.showToast(`Tab "${closedTab.title}" geschlossen`);
      }

      renameTab(tabId, newTitle) {
        const tab = this.tabs.find(t => t.id === tabId);
        if (!tab) return;
        const trimmed = (newTitle || '').trim();
        if (trimmed) {
          tab.title = trimmed;
          this.renderTabsBar();
          this.updateSplitSelectOptions();
          if (this.activeTabId === tabId) {
            const titleLeft = document.getElementById('pane-title-left');
            if (titleLeft) titleLeft.textContent = `${tab.title} (Links)`;
          }
          if (this.rightTabId === tabId) {
            const titleRight = document.getElementById('pane-title-right');
            if (titleRight) titleRight.textContent = `${tab.title} (Rechts)`;
          }
          this.saveTabsToStorage();
        }
      }

      renderTabsBar() {
        const container = document.getElementById('tabs-container');
        if (!container) return;
        container.innerHTML = '';
        this.tabs.forEach(tab => {
          const tabEl = document.createElement('div');
          tabEl.className = 'tab-item' + (tab.id === this.activeTabId ? ' active' : '') + (this.splitScreenMode && tab.id === this.rightTabId ? ' split-active' : '');
          tabEl.title = 'Klicken zum Aktivieren, Doppelklick zum Umbenennen';

          const titleSpan = document.createElement('span');
          titleSpan.className = 'tab-item-title';
          titleSpan.textContent = tab.title;

          titleSpan.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            const currentText = tab.title;
            const input = document.createElement('input');
            input.type = 'text';
            input.value = currentText;
            input.className = 'tab-item-input';
            input.style.width = Math.max(60, currentText.length * 8 + 12) + 'px';
            titleSpan.replaceWith(input);
            input.focus();
            input.select();

            const commit = () => {
              this.renameTab(tab.id, input.value || currentText);
            };
            input.addEventListener('blur', commit);
            input.addEventListener('keydown', (ke) => {
              if (ke.key === 'Enter') {
                input.blur();
              } else if (ke.key === 'Escape') {
                input.value = currentText;
                input.blur();
              }
            });
          });

          const closeBtn = document.createElement('button');
          closeBtn.className = 'tab-close-btn';
          closeBtn.innerHTML = '✕';
          closeBtn.title = 'Tab schließen';
          closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.closeTab(tab.id);
          });

          tabEl.appendChild(titleSpan);
          tabEl.appendChild(closeBtn);

          tabEl.addEventListener('click', () => {
            this.switchTab(tab.id);
          });

          container.appendChild(tabEl);
        });
      }

      initTabsEvents() {
        const btnNew = document.getElementById('btn-new-tab');
        if (btnNew) {
          btnNew.addEventListener('click', () => {
            this.createNewTab();
          });
        }
      }

      toggleSplitScreen(forceState = null) {
        const nextState = forceState !== null ? forceState : !this.splitScreenMode;
        if (this.splitScreenMode === nextState) return;
        this.splitScreenMode = nextState;

        const splitter = document.getElementById('canvas-splitter');
        const paneRight = document.getElementById('canvas-pane-right');
        const paneLeft = document.getElementById('canvas-pane-left');
        const headerLeft = document.getElementById('pane-header-left');
        const btnToggle = document.getElementById('btn-toggle-split');
        const checkSingle = document.getElementById('check-view-single');
        const checkSplit = document.getElementById('check-view-split');

        if (this.splitScreenMode) {
          if (this.tabs.length < 2) {
            const t2 = this.createNewTab('Schaltung 2', null, false);
            this.rightTabId = t2.id;
          } else if (!this.rightTabId || this.rightTabId === this.activeTabId) {
            const other = this.tabs.find(t => t.id !== this.activeTabId);
            this.rightTabId = other ? other.id : this.tabs[0].id;
          }

          if (splitter) splitter.style.display = 'flex';
          if (paneRight) paneRight.style.display = 'flex';
          if (headerLeft) headerLeft.style.display = 'flex';
          if (paneLeft) paneLeft.style.width = '50%';

          const rTab = this.getRightTab();
          if (rTab) {
            this.rendererRight.circuit = rTab.circuit;
            this.rendererRight.panX = rTab.panX ?? 40;
            this.rendererRight.panY = rTab.panY ?? 40;
            this.rendererRight.zoom = rTab.zoom ?? 1.0;
            this.engine.secondaryCircuit = rTab.circuit;
          }

          if (btnToggle) btnToggle.classList.add('active');
          if (checkSingle) checkSingle.innerHTML = '&nbsp;';
          if (checkSplit) checkSplit.innerHTML = '✓';

          const titleLeft = document.getElementById('pane-title-left');
          if (titleLeft) titleLeft.textContent = `${this.getActiveTab().title} (Links)`;
          const titleRight = document.getElementById('pane-title-right');
          if (titleRight && rTab) titleRight.textContent = `${rTab.title} (Rechts)`;

          this.showToast('Split-Screen aktiv');
        } else {
          if (splitter) splitter.style.display = 'none';
          if (paneRight) paneRight.style.display = 'none';
          if (headerLeft) headerLeft.style.display = 'none';
          if (paneLeft) paneLeft.style.width = '100%';

          this.engine.secondaryCircuit = null;
          this.setActivePane('left');

          if (btnToggle) btnToggle.classList.remove('active');
          if (checkSingle) checkSingle.innerHTML = '✓';
          if (checkSplit) checkSplit.innerHTML = '&nbsp;';

          this.showToast('Einzelansicht aktiv');
        }

        document.body.classList.toggle('split-screen-active', Boolean(this.splitScreenMode));
        const btnInspectorExpand = document.getElementById('btn-inspector-expand');
        if (btnInspectorExpand) {
          btnInspectorExpand.style.top = this.splitScreenMode ? '68px' : '44px';
        }

        this.renderTabsBar();
        this.updateSplitSelectOptions();
        this.saveTabsToStorage();
        setTimeout(() => {
          this.renderer.resize();
          if (this.splitScreenMode) {
            this.rendererRight.resize();
          }
          this.fitPaneView('left');
          if (this.splitScreenMode) this.fitPaneView('right');
        }, 30);
      }

      setRightPaneTab(tabId) {
        this.rightTabId = tabId;
        const rTab = this.getRightTab();
        if (rTab) {
          this.rendererRight.circuit = rTab.circuit;
          this.rendererRight.panX = rTab.panX ?? 40;
          this.rendererRight.panY = rTab.panY ?? 40;
          this.rendererRight.zoom = rTab.zoom ?? 1.0;
          this.engine.secondaryCircuit = rTab.circuit;
          const titleRight = document.getElementById('pane-title-right');
          if (titleRight) titleRight.textContent = `${rTab.title} (Rechts)`;
          this.rendererRight.render();
        }
        this.renderTabsBar();
        this.updateSplitSelectOptions();
        this.saveTabsToStorage();
      }

      updateSplitSelectOptions() {
        const sel = document.getElementById('select-pane-right-tab');
        if (!sel) return;
        sel.innerHTML = '';
        this.tabs.forEach(t => {
          const opt = document.createElement('option');
          opt.value = t.id;
          opt.textContent = t.title + (t.id === this.activeTabId ? ' (aktiv)' : '');
          if (t.id === this.rightTabId) opt.selected = true;
          sel.appendChild(opt);
        });
      }

      initSplitScreenEvents() {
        const splitter = document.getElementById('canvas-splitter');
        const container = document.getElementById('canvas-workspace');
        const paneLeft = document.getElementById('canvas-pane-left');
        const btnToggleSplit = document.getElementById('btn-toggle-split');
        const btnCloseSplit = document.getElementById('btn-close-split');
        const selectPaneRight = document.getElementById('select-pane-right-tab');

        if (btnToggleSplit) {
          btnToggleSplit.addEventListener('click', () => {
            this.toggleSplitScreen();
          });
        }

        if (btnCloseSplit) {
          btnCloseSplit.addEventListener('click', () => {
            this.toggleSplitScreen(false);
          });
        }

        if (selectPaneRight) {
          selectPaneRight.addEventListener('change', (e) => {
            this.setRightPaneTab(e.target.value);
          });
        }

        let isDraggingSplitter = false;
        splitter?.addEventListener('mousedown', (e) => {
          isDraggingSplitter = true;
          splitter.classList.add('dragging');
          document.body.style.cursor = 'col-resize';
          document.body.style.userSelect = 'none';
        });

        window.addEventListener('mousemove', (e) => {
          if (!isDraggingSplitter) return;
          const rect = container.getBoundingClientRect();
          const pct = Math.min(80, Math.max(20, ((e.clientX - rect.left) / rect.width) * 100));
          paneLeft.style.width = pct + '%';
          this.renderer.resize();
          this.rendererRight.resize();
        });

        window.addEventListener('mouseup', () => {
          if (isDraggingSplitter) {
            isDraggingSplitter = false;
            splitter.classList.remove('dragging');
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
            this.renderer.resize();
            this.rendererRight.resize();
          }
        });

        document.getElementById('btn-zoom-in-right')?.addEventListener('click', () => {
          this.setZoomRight(this.rendererRight.zoom * 1.15);
        });
        document.getElementById('btn-zoom-out-right')?.addEventListener('click', () => {
          this.setZoomRight(this.rendererRight.zoom / 1.15);
        });
        document.getElementById('btn-zoom-reset-right')?.addEventListener('click', () => {
          const dpr = window.devicePixelRatio || 1;
          const cw = (this.gridCanvasRight ? this.gridCanvasRight.width / dpr : 600);
          const ch = (this.gridCanvasRight ? this.gridCanvasRight.height / dpr : 800);
          this.rendererRight.panX = Math.round(cw / 2);
          this.rendererRight.panY = Math.round(ch / 2);
          this.setZoomRight(1.0);
        });
      }

      setZoomRight(newZoom) {
        const clamped = Math.max(0.35, Math.min(2.5, newZoom));
        this.rendererRight.zoom = clamped;
        const btn = document.getElementById('btn-zoom-reset-right');
        if (btn) btn.textContent = `${Math.round(clamped * 100)}%`;
        this.rendererRight.render();
      }


      /**
       * Entity-level Structural Delta History (`O(|Δ|)` Undo/Redo):
       * Computes compact bidirectional diffs (`{ __delta: 1, inverse, forward }`) across
       * components, wires, probes, and circuit metadata so single-entity edits store ~240 B
       * instead of full-circuit JSON strings, while remaining backward-compatible with raw JSON snapshots.
       */
      static _captureHistState(circuit) {
        const comps = new Map();
        const compOrder = new Array(circuit.components.length);
        for (let i = 0; i < circuit.components.length; i++) {
          const c = circuit.components[i];
          const data = c.toJSON();
          comps.set(c.id, { raw: JSON.stringify(data), data });
          compOrder[i] = c.id;
        }
        const wires = new Map();
        const wireOrder = new Array(circuit.wires.length);
        for (let i = 0; i < circuit.wires.length; i++) {
          const w = circuit.wires[i];
          const data = w.toJSON();
          wires.set(w.id, { raw: JSON.stringify(data), data });
          wireOrder[i] = w.id;
        }
        const probes = new Map();
        const probeOrder = new Array(circuit.probes.length);
        for (let i = 0; i < circuit.probes.length; i++) {
          const p = circuit.probes[i];
          const data = p.toJSON();
          probes.set(p.id, { raw: JSON.stringify(data), data });
          probeOrder[i] = p.id;
        }
        const metaObj = {
          globalGateDelay: Number.isFinite(circuit.globalGateDelay) ? circuit.globalGateDelay : 1,
          moduleGateDelays: { ...(circuit.moduleGateDelays || {}) }
        };
        return {
          comps,
          compOrder,
          wires,
          wireOrder,
          probes,
          probeOrder,
          metaRaw: JSON.stringify(metaObj),
          metaObj
        };
      }

      static _sameOrder(a, b) {
        if (a.length !== b.length) return false;
        for (let i = 0; i < a.length; i++) {
          if (a[i] !== b[i]) return false;
        }
        return true;
      }

      static _computeHistDelta(prev, next) {
        const invUpsertComps = [];
        const invRemoveComps = [];
        const fwdUpsertComps = [];
        const fwdRemoveComps = [];

        for (const [id, pEntry] of prev.comps) {
          const nEntry = next.comps.get(id);
          if (!nEntry) {
            invUpsertComps.push(pEntry);
            fwdRemoveComps.push(id);
          } else if (pEntry.raw !== nEntry.raw) {
            invUpsertComps.push(pEntry);
            fwdUpsertComps.push(nEntry);
          }
        }
        for (const [id, nEntry] of next.comps) {
          if (!prev.comps.has(id)) {
            invRemoveComps.push(id);
            fwdUpsertComps.push(nEntry);
          }
        }

        const invUpsertWires = [];
        const invRemoveWires = [];
        const fwdUpsertWires = [];
        const fwdRemoveWires = [];

        for (const [id, pEntry] of prev.wires) {
          const nEntry = next.wires.get(id);
          if (!nEntry) {
            invUpsertWires.push(pEntry);
            fwdRemoveWires.push(id);
          } else if (pEntry.raw !== nEntry.raw) {
            invUpsertWires.push(pEntry);
            fwdUpsertWires.push(nEntry);
          }
        }
        for (const [id, nEntry] of next.wires) {
          if (!prev.wires.has(id)) {
            invRemoveWires.push(id);
            fwdUpsertWires.push(nEntry);
          }
        }

        const invUpsertProbes = [];
        const invRemoveProbes = [];
        const fwdUpsertProbes = [];
        const fwdRemoveProbes = [];

        for (const [id, pEntry] of prev.probes) {
          const nEntry = next.probes.get(id);
          if (!nEntry) {
            invUpsertProbes.push(pEntry);
            fwdRemoveProbes.push(id);
          } else if (pEntry.raw !== nEntry.raw) {
            invUpsertProbes.push(pEntry);
            fwdUpsertProbes.push(nEntry);
          }
        }
        for (const [id, nEntry] of next.probes) {
          if (!prev.probes.has(id)) {
            invRemoveProbes.push(id);
            fwdUpsertProbes.push(nEntry);
          }
        }

        const compOrderChanged = !LogicSimApp._sameOrder(prev.compOrder, next.compOrder);
        const wireOrderChanged = !LogicSimApp._sameOrder(prev.wireOrder, next.wireOrder);
        const probeOrderChanged = !LogicSimApp._sameOrder(prev.probeOrder, next.probeOrder);
        const metaChanged = prev.metaRaw !== next.metaRaw;

        const hasChanges = (
          invUpsertComps.length > 0 || invRemoveComps.length > 0 ||
          invUpsertWires.length > 0 || invRemoveWires.length > 0 ||
          invUpsertProbes.length > 0 || invRemoveProbes.length > 0 ||
          compOrderChanged || wireOrderChanged || probeOrderChanged || metaChanged
        );
        if (!hasChanges) return null;

        return {
          __delta: 1,
          inverse: {
            removeWires: invRemoveWires,
            removeProbes: invRemoveProbes,
            removeComps: invRemoveComps,
            upsertComps: invUpsertComps,
            upsertWires: invUpsertWires,
            upsertProbes: invUpsertProbes,
            compOrder: compOrderChanged ? prev.compOrder : null,
            wireOrder: wireOrderChanged ? prev.wireOrder : null,
            probeOrder: probeOrderChanged ? prev.probeOrder : null,
            metaObj: metaChanged ? prev.metaObj : null,
            metaRaw: metaChanged ? prev.metaRaw : null
          },
          forward: {
            removeWires: fwdRemoveWires,
            removeProbes: fwdRemoveProbes,
            removeComps: fwdRemoveComps,
            upsertComps: fwdUpsertComps,
            upsertWires: fwdUpsertWires,
            upsertProbes: fwdUpsertProbes,
            compOrder: compOrderChanged ? next.compOrder : null,
            wireOrder: wireOrderChanged ? next.wireOrder : null,
            probeOrder: probeOrderChanged ? next.probeOrder : null,
            metaObj: metaChanged ? next.metaObj : null,
            metaRaw: metaChanged ? next.metaRaw : null
          }
        };
      }

      _applyHistoryPatch(tab, patch) {
        const circuit = tab.circuit;
        const rb = tab.ringBuffer;

        if (patch.removeProbes.length > 0) {
          const rem = new Set(patch.removeProbes);
          for (const pid of rem) {
            circuit.probeMap.delete(pid);
            if (rb) rb.removeChannel(pid);
          }
          circuit.probes = circuit.probes.filter(p => !rem.has(p.id));
        }

        if (patch.removeWires.length > 0) {
          const rem = new Set(patch.removeWires);
          for (const wid of rem) circuit.wireMap.delete(wid);
          circuit.wires = circuit.wires.filter(w => !rem.has(w.id));
        }

        if (patch.removeComps.length > 0) {
          const rem = new Set(patch.removeComps);
          for (const cid of rem) circuit.compMap.delete(cid);
          circuit.components = circuit.components.filter(c => !rem.has(c.id));
        }

        for (let i = 0; i < patch.upsertComps.length; i++) {
          const cd = patch.upsertComps[i].data;
          const existing = circuit.compMap.get(cd.id);
          const cleanParams = sanitizeParams(cd.params || {});
          if (existing && existing.type === cd.type) {
            existing.x = Number.isFinite(cd.x) ? Math.max(-5000, Math.min(5000, cd.x)) : 0;
            existing.y = Number.isFinite(cd.y) ? Math.max(-5000, Math.min(5000, cd.y)) : 0;
            existing.params = cleanParams;
            existing._icPlan = null;
            existing._internalCircuit = false;
            existing.rebuildPins();
            existing.resetState();
            existing.compute();
            existing.commit(true);
          } else {
            if (existing) {
              const idx = circuit.components.indexOf(existing);
              const fresh = new Component(cd.id, cd.type, cd.x, cd.y, cleanParams);
              fresh.circuit = circuit;
              circuit.compMap.set(fresh.id, fresh);
              if (idx >= 0) circuit.components[idx] = fresh;
              else circuit.components.push(fresh);
            } else {
              const fresh = new Component(cd.id, cd.type, cd.x, cd.y, cleanParams);
              fresh.circuit = circuit;
              circuit.compMap.set(fresh.id, fresh);
              circuit.components.push(fresh);
            }
          }
          const m = /(\d+)$/.exec(cd.id);
          if (m) circuit.nextId = Math.max(circuit.nextId || 1, parseInt(m[1], 10) + 1);
        }

        if (patch.compOrder) {
          const ordered = [];
          for (let i = 0; i < patch.compOrder.length; i++) {
            const c = circuit.compMap.get(patch.compOrder[i]);
            if (c) ordered.push(c);
          }
          circuit.components = ordered;
        }

        for (let i = 0; i < patch.upsertWires.length; i++) {
          const wd = patch.upsertWires[i].data;
          let w = circuit.wireMap.get(wd.id);
          const cleanWps = Array.isArray(wd.waypoints)
            ? wd.waypoints.map(p => ({ x: p.x, y: p.y }))
            : [];
          if (w) {
            w.fromCompId = wd.fromCompId ?? null;
            w.fromPin = wd.fromPin ?? 0;
            w.toCompId = wd.toCompId ?? null;
            w.toPin = wd.toPin ?? 0;
            w.fromWireId = wd.fromWireId ?? null;
            w.fromPoint = wd.fromPoint ? { x: wd.fromPoint.x, y: wd.fromPoint.y } : null;
            w.toWireId = wd.toWireId ?? null;
            w.toPoint = wd.toPoint ? { x: wd.toPoint.x, y: wd.toPoint.y } : null;
            w.waypoints = cleanWps;
            w.channelOffset = wd.channelOffset || 0;
            w.style = wd.style === 'diagonal' ? 'diagonal' : 'orthogonal';
            w.autoRouted = Boolean(wd.autoRouted);
          } else {
            w = new Wire(wd.id, wd.fromCompId ?? null, wd.fromPin ?? 0, wd.toCompId ?? null, wd.toPin ?? 0, cleanWps, {
              channelOffset: wd.channelOffset || 0,
              style: wd.style || 'orthogonal',
              autoRouted: Boolean(wd.autoRouted),
              fromWireId: wd.fromWireId ?? null,
              fromPoint: wd.fromPoint ? { x: wd.fromPoint.x, y: wd.fromPoint.y } : null,
              toWireId: wd.toWireId ?? null,
              toPoint: wd.toPoint ? { x: wd.toPoint.x, y: wd.toPoint.y } : null
            });
            w._circuit = circuit;
            circuit.wireMap.set(w.id, w);
            circuit.wires.push(w);
          }
          const m = /(\d+)$/.exec(wd.id);
          if (m) circuit.nextId = Math.max(circuit.nextId || 1, parseInt(m[1], 10) + 1);
        }

        if (patch.wireOrder) {
          const orderedWires = [];
          for (let i = 0; i < patch.wireOrder.length; i++) {
            const w = circuit.wireMap.get(patch.wireOrder[i]);
            if (w) orderedWires.push(w);
          }
          circuit.wires = orderedWires;
        }

        // Refresh cached wire component pointers
        for (let i = 0; i < circuit.wires.length; i++) {
          const w = circuit.wires[i];
          w._circuit = circuit;
          w._fromComp = w.fromCompId ? (circuit.compMap.get(w.fromCompId) || null) : null;
          w._toComp = w.toCompId ? (circuit.compMap.get(w.toCompId) || null) : null;
        }

        for (let i = 0; i < patch.upsertProbes.length; i++) {
          const pd = patch.upsertProbes[i].data;
          const compId = pd.compId ? String(pd.compId) : '';
          let pr = circuit.probeMap.get(pd.id);
          if (pr) {
            pr.wireId = pd.wireId || '';
            pr.compId = compId;
            pr.name = String(pd.name || pr.name).slice(0, 24);
            pr.color = pd.color || pr.color;
            pr.offsetRatio = Number.isFinite(pd.offsetRatio) ? Math.max(0.05, Math.min(0.95, pd.offsetRatio)) : 0.5;
          } else {
            pr = new Probe(pd.id, pd.wireId, pd.name, pd.color, pd.offsetRatio, compId);
            circuit.probeMap.set(pr.id, pr);
            circuit.probes.push(pr);
          }
          if (rb) rb.ensureChannel(pr.id);
          const m = /(\d+)$/.exec(pd.id);
          if (m) circuit.nextId = Math.max(circuit.nextId || 1, parseInt(m[1], 10) + 1);
        }

        if (patch.probeOrder) {
          const orderedProbes = [];
          for (let i = 0; i < patch.probeOrder.length; i++) {
            const pr = circuit.probeMap.get(patch.probeOrder[i]);
            if (pr) orderedProbes.push(pr);
          }
          circuit.probes = orderedProbes;
        }

        if (patch.metaObj) {
          circuit.globalGateDelay = parseGateDelay(patch.metaObj.globalGateDelay, 1);
          circuit.moduleGateDelays = { ...(patch.metaObj.moduleGateDelays || {}) };
        }

        circuit._topoVersion = (circuit._topoVersion + 1) | 0;
        circuit._inputWireMapDirty = true;
        circuit._forkCountDirty = true;
        if (typeof circuit._rebuildRefIndex === 'function') circuit._rebuildRefIndex();
        circuit.syncImmediateWireLevels();
      }

      resolveHistoryTab(targetTab = null) {
        return targetTab || (this.activePane === 'right' ? (this.getRightTab() || this.getActiveTab()) : this.getActiveTab());
      }

      commitHistory(targetTab = null, coalesce = false) {
        const tab = this.resolveHistoryTab(targetTab);
        if (!tab || !tab.circuit) return false;
        const nextState = LogicSimApp._captureHistState(tab.circuit);
        if (!tab._histState || tab.lastSnapshot === null || tab.lastSnapshot === undefined) {
          tab._histState = nextState;
          tab._cachedJsonStr = null;
          tab.lastSnapshot = '__DELTA_TRACKED__';
          return false;
        }
        // Support tests/external code that manually assigned a JSON string to tab.lastSnapshot
        if (typeof tab.lastSnapshot === 'string' && tab.lastSnapshot.startsWith('{')) {
          try {
            const tmp = new Circuit();
            tmp.fromJSON(JSON.parse(tab.lastSnapshot));
            tab._histState = LogicSimApp._captureHistState(tmp);
          } catch (_) {}
        }
        const delta = LogicSimApp._computeHistDelta(tab._histState, nextState);
        if (!delta) return false;

        const now = Date.now();
        const merge = coalesce && tab.lastCommitCoalesced && (now - (tab.lastCommitTime || 0)) < 900 && tab.undoStack.length > 0;
        if (merge && tab._coalesceBaseState) {
          const mergedDelta = LogicSimApp._computeHistDelta(tab._coalesceBaseState, nextState);
          if (mergedDelta) {
            tab.undoStack[tab.undoStack.length - 1] = mergedDelta;
          } else {
            tab.undoStack.pop();
          }
        } else {
          if (coalesce) tab._coalesceBaseState = tab._histState;
          else tab._coalesceBaseState = null;
          tab.undoStack.push(delta);
          if (tab.undoStack.length > 100) tab.undoStack.shift();
        }
        tab.redoStack = [];
        tab._histState = nextState;
        tab._cachedJsonStr = null;
        tab.lastSnapshot = '__DELTA_TRACKED__';
        tab.lastCommitTime = now;
        tab.lastCommitCoalesced = Boolean(coalesce);
        this.updateUndoRedoUI();
        return true;
      }

      /** Call before a change: makes sure everything done so far is its own undo step. */
      checkpointHistory(targetTab = null) {
        this.commitHistory(targetTab);
        const tab = this.resolveHistoryTab(targetTab);
        if (tab) {
          tab.lastCommitCoalesced = false;
          tab._coalesceBaseState = null;
        }
      }

      pushHistory(targetTab = null) {
        this.checkpointHistory(targetTab);
      }

      restoreHistorySnapshot(tab, snapshot, direction = 'inverse') {
        if (this._layoutAnim) this.finishLayoutAnimation();
        if (snapshot && typeof snapshot === 'object' && snapshot.__delta === 1) {
          const patch = direction === 'forward' ? snapshot.forward : snapshot.inverse;
          this._applyHistoryPatch(tab, patch);
        } else if (typeof snapshot === 'string') {
          tab.circuit.fromJSON(JSON.parse(snapshot), tab.ringBuffer);
        }
        tab._histState = LogicSimApp._captureHistState(tab.circuit);
        tab._cachedJsonStr = null;
        tab.lastSnapshot = '__DELTA_TRACKED__';
        tab.lastCommitCoalesced = false;
        tab._coalesceBaseState = null;
        if (tab === this.getActiveTab()) {
          this.globalGateDelay = Number.isFinite(tab.circuit.globalGateDelay) ? tab.circuit.globalGateDelay : 1;
          this.moduleGateDelays = { ...(tab.circuit.moduleGateDelays || {}) };
          if (typeof this.syncPaletteDelayUi === 'function') this.syncPaletteDelayUi();
          this.selectItem(null, null);
        }
        if (this.splitScreenMode && this.rendererRight && this.rightTabId === tab.id) {
          this.rendererRight.selectedCompId = null;
          this.rendererRight.selectedWireId = null;
          this.rendererRight.selectedCompIds.clear();
          this.rendererRight.selectedWireIds.clear();
          this.rendererRight.selectedProbeId = null;
        }
        this.refreshAll();
        if (this.splitScreenMode && this.rendererRight) {
          this.rendererRight.render();
        }
        this.saveTabsToStorage();
        this.updateUndoRedoUI();
      }

      undo(targetTab = null) {
        const tab = this.resolveHistoryTab(targetTab);
        if (!tab) return;
        this.commitHistory(tab);
        if (tab.undoStack.length === 0) return;
        const entry = tab.undoStack.pop();
        if (entry && typeof entry === 'object' && entry.__delta === 1) {
          tab.redoStack.push(entry);
          this.restoreHistorySnapshot(tab, entry, 'inverse');
        } else {
          const curJson = JSON.stringify(tab.circuit.toJSON());
          tab.redoStack.push(curJson);
          this.restoreHistorySnapshot(tab, entry, 'inverse');
        }
        this.showToast('↶ Rückgängig ausgeführt');
      }

      redo(targetTab = null) {
        const tab = this.resolveHistoryTab(targetTab);
        if (!tab) return;
        if (this.commitHistory(tab)) return; // a fresh edit invalidated the redo stack
        if (tab.redoStack.length === 0) return;
        const entry = tab.redoStack.pop();
        const keepRedo = tab.redoStack.slice();
        if (entry && typeof entry === 'object' && entry.__delta === 1) {
          tab.undoStack.push(entry);
          this.restoreHistorySnapshot(tab, entry, 'forward');
        } else {
          const curJson = JSON.stringify(tab.circuit.toJSON());
          tab.undoStack.push(curJson);
          this.restoreHistorySnapshot(tab, entry, 'forward');
        }
        tab.redoStack = keepRedo;
        this.updateUndoRedoUI();
        this.showToast('↷ Wiederholen ausgeführt');
      }

      updateUndoRedoUI() {
        const tab = this.activePane === 'right' ? (this.getRightTab() || this.getActiveTab()) : this.getActiveTab();
        const canUndo = tab && tab.undoStack.length > 0;
        const canRedo = tab && tab.redoStack.length > 0;
        const btnUndo = document.getElementById('btn-quick-undo');
        const btnRedo = document.getElementById('btn-quick-redo');
        if (btnUndo) btnUndo.disabled = !canUndo;
        if (btnRedo) btnRedo.disabled = !canRedo;
      }

      deleteSelection(tab = null, rend = null) {
        const targetTab = tab || (this.activePane === 'right' ? (this.getRightTab() || this.getActiveTab()) : this.getActiveTab());
        const targetRend = rend || this.getPaneRenderer(this.activePane);
        if (!targetTab || !targetRend) return;

        this.pushHistory(targetTab);

        if (targetRend.selectedProbeId) {
          targetTab.circuit.removeProbe(targetRend.selectedProbeId, targetTab.ringBuffer);
          this.selectItem(null, null);
          this.refreshAll();
          return;
        }

        const hasComps = targetRend.selectedCompIds && targetRend.selectedCompIds.size > 0;
        const hasWires = targetRend.selectedWireIds && targetRend.selectedWireIds.size > 0;
        if (targetRend.selectedCompId || targetRend.selectedWireId || hasComps || hasWires) {
          if (targetRend.selectedCompId) {
            targetTab.circuit.removeComponent(targetRend.selectedCompId, targetTab.ringBuffer);
          }
          if (targetRend.selectedWireId) {
            targetTab.circuit.removeWire(targetRend.selectedWireId, targetTab.ringBuffer);
          }
          if (hasWires) {
            const wireIds = Array.from(targetRend.selectedWireIds);
            wireIds.forEach(id => targetTab.circuit.removeWire(id, targetTab.ringBuffer));
          }
          if (hasComps) {
            const compIds = Array.from(targetRend.selectedCompIds);
            compIds.forEach(id => targetTab.circuit.removeComponent(id, targetTab.ringBuffer));
          }
          this.selectItem(null, null);
          this.refreshAll();
        }
      }


      saveTabsToStorage() {
        if (!this.autoSaveCircuit) return;
        try {
          const live = this.getActiveTab();
          if (live && this.renderer) {
            live.panX = this.renderer.panX;
            live.panY = this.renderer.panY;
            live.zoom = this.renderer.zoom;
          }
          const tabData = this.tabs.map(t => ({
            id: t.id,
            title: t.title,
            circuit: t.circuit.toJSON(),
            panX: t.panX,
            panY: t.panY,
            zoom: t.zoom,
            scenarioKey: t.scenarioKey || null
          }));
          localStorage.setItem('logicsim_tabs', JSON.stringify({
            tabs: tabData,
            activeTabId: this.activeTabId,
            splitScreenMode: this.splitScreenMode,
            rightTabId: this.rightTabId
          }));
        } catch (e) {
          console.warn('Could not save tabs to storage:', e);
        }
      }

      loadTabsFromStorage() {
        if (!this.autoSaveCircuit) return false;
        try {
          const raw = localStorage.getItem('logicsim_tabs');
          if (!raw) return false;
          const data = JSON.parse(raw);
          if (!data || !Array.isArray(data.tabs) || data.tabs.length === 0) return false;

          this.tabs = [];
          data.tabs.slice(0, 50).forEach((td, idx) => {
            if (!td || typeof td !== 'object') return;
            const tabId = (typeof td.id === 'string' && td.id.length <= 64 && td.id !== '__proto__' && td.id !== 'constructor' && td.id !== 'prototype')
              ? td.id
              : `tab_${idx + 1}`;
            const tabTitle = String(td.title || `Schaltung ${idx + 1}`).replace(/[\u0000-\u001f]/g, '').slice(0, 80) || `Schaltung ${idx + 1}`;
            const tab = new TabSession(tabId, tabTitle);
            if (td.circuit) {
              tab.circuit.fromJSON(td.circuit, tab.ringBuffer);
            }
            tab.panX = Number.isFinite(Number(td.panX)) ? Math.max(-50000, Math.min(50000, Number(td.panX))) : 40;
            tab.panY = Number.isFinite(Number(td.panY)) ? Math.max(-50000, Math.min(50000, Number(td.panY))) : 40;
            tab.zoom = Number.isFinite(Number(td.zoom)) ? Math.max(0.1, Math.min(5.0, Number(td.zoom))) : 1.0;
            tab.scenarioKey = (typeof td.scenarioKey === 'string' && SCENARIO_MAP.has(td.scenarioKey)) ? td.scenarioKey : null;
            this.tabs.push(tab);
          });
          if (this.tabs.length === 0) return false;

          this.tabCounter = this.tabs.length;
          const targetActiveId = data.activeTabId && this.tabs.some(t => t.id === data.activeTabId) ? data.activeTabId : this.tabs[0].id;
          this.switchTab(targetActiveId);

          if (data.splitScreenMode && this.tabs.length >= 2) {
            this.rightTabId = data.rightTabId && this.tabs.some(t => t.id === data.rightTabId && t.id !== targetActiveId) ? data.rightTabId : this.tabs.find(t => t.id !== targetActiveId).id;
            this.toggleSplitScreen(true);
          }
          return true;
        } catch (e) {
          console.warn('Could not load tabs from storage:', e);
          return false;
        }
      }


      exportCircuitJSON() {
        const tab = this.getPaneTab(this.activePane);
        const jsonStr = JSON.stringify(tab.circuit.toJSON(), null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const safeTitle = (tab.title || 'schaltung').replace(/[^a-zA-Z0-9_-]/g, '_');
        a.download = `logicsim_${safeTitle}_${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.showToast(`💾 Schaltung "${tab.title}" als JSON gespeichert!`);
      }

      importCircuitJSON() {
        const fileInput = document.getElementById('file-import-input');
        if (fileInput) fileInput.click();
      }

      handleFileImport(file) {
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
          alert(I18N.phrase('Die Datei ist zu groß (maximal 5 MB erlaubt).'));
          return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const parsed = JSON.parse(ev.target.result);
            const tab = this.getPaneTab(this.activePane);
            this.pushHistory(tab);
            this.engine.pause();
            this.engine.tickCount = 0;
            tab.circuit.fromJSON(parsed, tab.ringBuffer);
            this.selectItem(null, null);
            this.refreshAll();
            if (this.splitScreenMode && this.rendererRight) {
              this.rendererRight.render();
            }
            this.saveTabsToStorage();
            this.showToast(`📂 Schaltung "${file.name}" erfolgreich geladen!`);
          } catch (err) {
            alert(I18N.phrase('Fehler beim Laden der JSON-Datei: ' + err.message));
          }
        };
        reader.readAsText(file);
      }

      clearCurrentCircuit() {
        const tab = this.getPaneTab(this.activePane);
        this.pushHistory(tab);
        this.engine.pause();
        this.engine.setMode('edit');
        this.engine.tickCount = 0;
        tab.circuit.clear(tab.ringBuffer);
        this.selectItem(null, null);
        this.refreshAll();
        if (this.splitScreenMode && this.rendererRight) {
          this.rendererRight.render();
        }
        this.saveTabsToStorage();
        this.showToast(`🗑️ Schaltung "${tab.title}" geleert`);
      }

      /** A freshly drawn wire: keep hand-placed corners, otherwise let the router find a clean path. */
      finishNewWire(wire, waypoints) {
        if (!wire) return;
        if (waypoints && waypoints.length > 0) {
          wire.autoRouted = false;
        } else if (this.smartWires) {
          this.routeWires([wire.id]);
          this.resolveForeignWireOverlaps([wire.id]);
          return;
        }
        const root = this.circuit.resolveWireRoot(wire);
        if (root.compId && wire.style !== 'diagonal') {
          const keys = new Set([`${root.compId}\u0000${root.pin}`]);
          this.circuit.normalizeForkWires((w) => this.renderer.getWirePolyline(w), keys);
          this.circuit.updateWireLevelsFromDrivers();
        }
        this.resolveForeignWireOverlaps([wire.id]);
      }

      finishActiveWireAtPoint(endPoint, targetWire = null, targetPin = null, options = {}) {
        const drag = this.renderer.activeWireDrag;
        if (!drag) return false;

        const snapX = Math.round(endPoint.x / GRID_SIZE) * GRID_SIZE;
        const snapY = Math.round(endPoint.y / GRID_SIZE) * GRID_SIZE;

        let fromCompId = null;
        let fromPin = 0;
        let toCompId = null;
        let toPin = 0;
        let fromWireId = drag.fromWireId || null;
        let fromPoint = drag.fromPoint || (drag.compId ? null : { x: drag.startX, y: drag.startY });
        let toWireId = targetWire ? targetWire.id : null;
        let toPoint = targetPin ? null : { x: snapX, y: snapY };
        let waypoints = drag.waypoints ? [...drag.waypoints] : [];

        if (targetPin) {
          if (drag.compId) {
            fromCompId = drag.isOutput ? drag.compId : targetPin.compId;
            fromPin = drag.isOutput ? drag.pinIndex : targetPin.pinIndex;
            toCompId = drag.isOutput ? targetPin.compId : drag.compId;
            toPin = drag.isOutput ? targetPin.pinIndex : drag.pinIndex;
            if (!drag.isOutput) waypoints.reverse();
          } else {
            if (targetPin.isOutput) {
              fromCompId = targetPin.compId;
              fromPin = targetPin.pinIndex;
              toWireId = drag.fromWireId || null;
              toPoint = drag.fromPoint || { x: drag.startX, y: drag.startY };
              fromWireId = null;
              fromPoint = null;
              waypoints.reverse();
            } else {
              toCompId = targetPin.compId;
              toPin = targetPin.pinIndex;
            }
          }
        } else if (targetWire) {
          if (drag.compId) {
            if (drag.isOutput) {
              fromCompId = drag.compId;
              fromPin = drag.pinIndex;
              toWireId = targetWire.id;
              toPoint = { x: snapX, y: snapY };
            } else {
              fromWireId = targetWire.id;
              fromPoint = { x: snapX, y: snapY };
              toCompId = drag.compId;
              toPin = drag.pinIndex;
              waypoints.reverse();
            }
          } else {
            fromWireId = drag.fromWireId || null;
            fromPoint = drag.fromPoint || { x: drag.startX, y: drag.startY };
            toWireId = targetWire.id;
            toPoint = { x: snapX, y: snapY };
          }
        } else {
          if (drag.compId) {
            if (drag.isOutput) {
              fromCompId = drag.compId;
              fromPin = drag.pinIndex;
              toPoint = { x: snapX, y: snapY };
            } else {
              fromPoint = { x: snapX, y: snapY };
              toCompId = drag.compId;
              toPin = drag.pinIndex;
              waypoints.reverse();
            }
          } else {
            fromWireId = drag.fromWireId || null;
            fromPoint = drag.fromPoint || { x: drag.startX, y: drag.startY };
            toPoint = { x: snapX, y: snapY };
          }
        }

        const style = (this.allowDiagonalWires === false) ? 'orthogonal' : (options.style || drag.style || null);
        const tab = this.getActiveTab();
        this.pushHistory(tab);
        const wire = this.circuit.addWire(fromCompId, fromPin, toCompId, toPin, null, waypoints, {
          fromWireId,
          toWireId,
          fromPoint,
          toPoint,
          style
        });

        if (wire) {
          this.finishNewWire(wire, waypoints);
          this.mergeOpenWireTermini(16);
          this.formatConnectorsInModules(null, this.circuit, this.renderer);
          this.triggerEditPropagation(this.circuit);
        }
        this.renderer.activeWireDrag = null;
        this.renderer.hoveredPin = null;
        if (this.gridCanvas) this.gridCanvas.style.cursor = 'default';
        this.refreshAll();
        return Boolean(wire);
      }

      resolveActiveWireDragPin(worldX, worldY, drag = this.renderer?.activeWireDrag, pinRadius = 20) {
        if (!drag || !this.renderer) return null;
        let wantInput = true;
        let wantOutput = true;
        if (drag.compId) {
          wantInput = Boolean(drag.isOutput);
          wantOutput = !drag.isOutput;
        } else if (drag.fromWireId) {
          const fw = this.circuit.getWire(drag.fromWireId);
          const root = fw ? this.circuit.resolveWireRoot(fw) : null;
          wantInput = true;
          wantOutput = !(root && root.compId);
        }
        return this.renderer.resolveWireEndpointPin(worldX, worldY, {
          wantInput,
          wantOutput,
          originCompId: drag.compId || null,
          originIsOutput: drag.compId ? Boolean(drag.isOutput) : null,
          originPinIndex: drag.compId ? drag.pinIndex : null,
          pinRadius,
          allowBodySnap: true
        });
      }

      resolveTerminusDragPin(worldX, worldY, dragTerm, pinRadius = 20) {
        if (!dragTerm || !dragTerm.wire || !this.renderer) return null;
        const wire = dragTerm.wire;
        const root = this.circuit.resolveWireRoot(wire);
        const otherCompId = dragTerm.isEnd ? (wire.fromCompId || root.compId || null) : (wire.toCompId || null);
        return this.renderer.resolveWireEndpointPin(worldX, worldY, {
          wantInput: Boolean(dragTerm.isEnd),
          wantOutput: Boolean(dragTerm.isStart),
          originCompId: otherCompId,
          forbidSameComp: Boolean(otherCompId),
          ignoreWireId: wire.id,
          pinRadius,
          allowBodySnap: true
        });
      }

      ensureWireWaypoints(wire, forceSync = false) {
        if (!wire) return;
        wire.autoRouted = false; // from now on the user shapes this wire by hand
        const pts = this.renderer.getWirePolyline(wire);
        if (forceSync || !wire.waypoints || wire.waypoints.length === 0 || wire.waypoints.length !== Math.max(0, pts.length - 2)) {
          if (pts.length > 2) {
            wire.waypoints = pts.slice(1, -1).map(p => ({
              x: Math.round(p.x / GRID_SIZE) * GRID_SIZE,
              y: Math.round(p.y / GRID_SIZE) * GRID_SIZE
            }));
          } else if (pts.length === 2 && wire.style !== 'diagonal' && !(Math.abs(pts[0].y - pts[1].y) < 0.5 && pts[1].x >= pts[0].x + 20)) {
            wire.waypoints = [{
              x: Math.round(pts[1].x / GRID_SIZE) * GRID_SIZE,
              y: Math.round(pts[1].y / GRID_SIZE) * GRID_SIZE
            }];
          } else {
            wire.waypoints = [];
          }
          wire.channelOffset = 0;
        }
      }

      cleanWireWaypoints(wire) {
        if (!wire || !wire.waypoints || wire.waypoints.length === 0) return;
        const pts = this.renderer.getWirePolyline(wire);
        if (pts.length <= 2) {
          if (pts.length === 2 && wire.style !== 'diagonal' && !(Math.abs(pts[0].y - pts[1].y) < 0.5 && pts[1].x >= pts[0].x + 20)) {
            wire.waypoints = [{
              x: Math.round(pts[1].x / GRID_SIZE) * GRID_SIZE,
              y: Math.round(pts[1].y / GRID_SIZE) * GRID_SIZE
            }];
          } else {
            wire.waypoints = [];
          }
          return;
        }
        const simple = this.renderer.simplifyCollinear(pts);
        if (simple.length <= 2) {
          if (simple.length === 2 && wire.style !== 'diagonal' && !(Math.abs(simple[0].y - simple[1].y) < 0.5 && simple[1].x >= simple[0].x + 20)) {
            wire.waypoints = [{
              x: Math.round(simple[1].x / GRID_SIZE) * GRID_SIZE,
              y: Math.round(simple[1].y / GRID_SIZE) * GRID_SIZE
            }];
          } else {
            wire.waypoints = [];
          }
        } else {
          wire.waypoints = simple.slice(1, -1).map(p => ({
            x: Math.round(p.x / GRID_SIZE) * GRID_SIZE,
            y: Math.round(p.y / GRID_SIZE) * GRID_SIZE
          }));
        }
      }

      createJunctionDragState(jx, jy, juncInfo = null, excludeWireIds = null) {
        const info = juncInfo || this.renderer.findJunctionAt(jx, jy, 4);
        const endWires = info ? info.endWires : [];
        const startWires = info ? info.startWires : [];
        const passWires = info ? info.passWires : [];
        const endpoints = [];
        const passItems = [];
        const allWires = [];
        const seenWires = new Set();

        const trackEndpoint = (w, isEnd) => {
          if (!w || (excludeWireIds && excludeWireIds.has(w.id))) return;
          if (!seenWires.has(w.id)) {
            seenWires.add(w.id);
            allWires.push(w);
          }
          this.ensureWireWaypoints(w, true);
          const pts = this.renderer.getWirePolyline(w);
          if (pts.length < 2) return;
          if (pts.length === 2) {
            const fixedEnd = isEnd ? pts[0] : pts[1];
            const origDir = Math.abs(fixedEnd.y - jy) < 0.5 ? 'H' : 'V';
            endpoints.push({ wire: w, isEnd, wasTwoPoint: true, fixedEnd: { x: fixedEnd.x, y: fixedEnd.y }, origDir });
          } else {
            const adjPt = isEnd ? pts[pts.length - 2] : pts[1];
            const wpIndex = isEnd ? w.waypoints.length - 1 : 0;
            const lockAxis = Math.abs(adjPt.y - jy) < 0.5 ? 'y' : 'x';
            endpoints.push({ wire: w, isEnd, wasTwoPoint: false, wpIndex, lockAxis });
          }
        };

        for (const w of endWires) trackEndpoint(w, true);
        for (const w of startWires) trackEndpoint(w, false);

        for (const pw of passWires) {
          const w = pw.wire;
          if (!w || (excludeWireIds && excludeWireIds.has(w.id))) continue;
          if (!seenWires.has(w.id)) {
            seenWires.add(w.id);
            allWires.push(w);
          }
          this.ensureWireWaypoints(w, true);
          const pts = this.renderer.getWirePolyline(w);
          let cornerIdx = -1;
          for (let k = 1; k < pts.length - 1; k++) {
            if (Math.hypot(pts[k].x - jx, pts[k].y - jy) <= 4) {
              cornerIdx = k;
              break;
            }
          }
          if (cornerIdx === -1) continue;
          const wpIdx = cornerIdx - 1;
          const prevPt = pts[cornerIdx - 1];
          const nextPt = pts[cornerIdx + 1];
          const prevLockAxis = wpIdx - 1 >= 0 ? (Math.abs(prevPt.y - jy) < 0.5 ? 'y' : 'x') : null;
          const nextLockAxis = wpIdx + 1 < w.waypoints.length ? (Math.abs(nextPt.y - jy) < 0.5 ? 'y' : 'x') : null;
          passItems.push({ wire: w, wpIndex: wpIdx, prevLockAxis, nextLockAxis });
        }

        return { origX: jx, origY: jy, x: jx, y: jy, endpoints, passItems, allWires };
      }

      applyJunctionDragPosition(state, nx, ny) {
        if (!state) return;
        state.x = nx;
        state.y = ny;
        for (const ep of state.endpoints) {
          const w = ep.wire;
          if (ep.isEnd) {
            if (w.toPoint) { w.toPoint.x = nx; w.toPoint.y = ny; }
            else if (w.toWireId) w.toPoint = { x: nx, y: ny };
          } else {
            if (w.fromPoint) { w.fromPoint.x = nx; w.fromPoint.y = ny; }
            else if (w.fromWireId) w.fromPoint = { x: nx, y: ny };
          }
          if (w.style === 'diagonal') continue;
          if (ep.wasTwoPoint) {
            if (ep.origDir === 'H') {
              if (Math.abs(ny - ep.fixedEnd.y) < 0.5) {
                w.waypoints = ep.isEnd
                  ? (nx >= ep.fixedEnd.x + 20 ? [] : [{ x: nx, y: ny }])
                  : (ep.fixedEnd.x >= nx + 20 ? [] : [{ x: ep.fixedEnd.x, y: ep.fixedEnd.y }]);
              } else {
                w.waypoints = [{ x: nx, y: ep.fixedEnd.y }];
              }
            } else {
              if (Math.abs(nx - ep.fixedEnd.x) < 0.5) {
                w.waypoints = ep.isEnd
                  ? [{ x: nx, y: ny }]
                  : [{ x: ep.fixedEnd.x, y: ep.fixedEnd.y }];
              } else {
                w.waypoints = [{ x: ep.fixedEnd.x, y: ny }];
              }
            }
          } else {
            const adj = w.waypoints && w.waypoints[ep.wpIndex];
            if (adj) {
              if (ep.lockAxis === 'x') adj.x = nx;
              else adj.y = ny;
            }
          }
        }
        for (const pw of state.passItems) {
          const w = pw.wire;
          const wp = w.waypoints && w.waypoints[pw.wpIndex];
          if (wp) { wp.x = nx; wp.y = ny; }
          if (pw.prevLockAxis && w.waypoints[pw.wpIndex - 1]) {
            w.waypoints[pw.wpIndex - 1][pw.prevLockAxis] = pw.prevLockAxis === 'x' ? nx : ny;
          }
          if (pw.nextLockAxis && w.waypoints[pw.wpIndex + 1]) {
            w.waypoints[pw.wpIndex + 1][pw.nextLockAxis] = pw.nextLockAxis === 'x' ? nx : ny;
          }
        }
      }

      straightenWire(wire) {
        if (!wire) return;
        wire.waypoints = [];
        wire.channelOffset = 0;
        wire.autoRouted = true;
        this.renderer.render();
        if (this.inspector) this.inspector.render(null, wire.id);
      }

      deconflictWireChannels() {
        if (!this.circuit || !this.circuit.wires) return;
        const wires = this.circuit.wires.filter(w => w.style !== 'diagonal' && (!w.waypoints || w.waypoints.length === 0));
        if (wires.length <= 1) return;

        const groups = new Map();
        for (const w of wires) {
          const pts = this.renderer.getWirePolyline(w);
          if (!pts || pts.length < 2) continue;
          const p1 = pts[0], p2 = pts[pts.length - 1];
          if (p1.y === p2.y) continue;
          if (p2.x < p1.x + 20) continue;

          const colKey = `${Math.round(p1.x / 40) * 40}->${Math.round(p2.x / 40) * 40}`;
          if (!groups.has(colKey)) groups.set(colKey, []);
          groups.get(colKey).push({ wire: w, p1, p2 });
        }

        for (const [key, list] of groups.entries()) {
          if (list.length <= 1) continue;
          list.sort((a, b) => (a.p1.y - b.p1.y) || (a.p2.y - b.p2.y));
          const count = list.length;
          const midIdx = (count - 1) / 2;
          for (let i = 0; i < count; i++) {
            list[i].wire.channelOffset = (i - Math.floor(count / 2)) * GRID_SIZE;
          }
        }
      }

      addWaypointToWire(wire, worldPos, renderer = this.renderer) {
        if (!wire) return;
        const rend = renderer || this.renderer;
        this.ensureWireWaypoints(wire);
        const snapX = Math.round(worldPos.x / GRID_SIZE) * GRID_SIZE;
        const snapY = Math.round(worldPos.y / GRID_SIZE) * GRID_SIZE;

        const pts = rend.getWirePolyline(wire);
        if (!pts || pts.length < 2) return;
        const p1 = pts[0];
        const p2 = pts[pts.length - 1];

        const fullList = [p1, ...(wire.waypoints || []), p2];
        let bestSeg = 0;
        let minDistSq = Infinity;
        for (let i = 0; i < fullList.length - 1; i++) {
          const dSq = rend.distToSegmentSq(worldPos.x, worldPos.y, fullList[i].x, fullList[i].y, fullList[i + 1].x, fullList[i + 1].y);
          if (dSq < minDistSq) {
            minDistSq = dSq;
            bestSeg = i;
          }
        }
        if (!wire.waypoints) wire.waypoints = [];
        wire.waypoints.splice(bestSeg, 0, { x: snapX, y: snapY });
      }

      removeWaypointFromWire(wire, index) {
        if (!wire || !wire.waypoints) return;
        if (index >= 0 && index < wire.waypoints.length) {
          wire.waypoints.splice(index, 1);
          if (wire.waypoints.length > 0) {
            const pts = this.renderer.getWirePolyline(wire);
            if (pts.length >= 2) {
              const raw = [pts[0], ...wire.waypoints, pts[pts.length - 1]];
              const simplified = this.renderer.simplifyCollinear(raw);
              wire.waypoints = simplified.slice(1, -1).map(p => ({
                x: Math.round(p.x / GRID_SIZE) * GRID_SIZE,
                y: Math.round(p.y / GRID_SIZE) * GRID_SIZE
              }));
            }
          }
          if (this.renderer.selectedWireId === wire.id && this.inspector) {
            this.inspector.render(null, wire.id);
          }
          this.renderer.render();
        }
      }

      copySelection() {
        const selectedCompIds = new Set(this.renderer.selectedCompIds || []);
        if (this.renderer.selectedCompId) selectedCompIds.add(this.renderer.selectedCompId);

        const selectedWireIds = new Set(this.renderer.selectedWireIds || []);
        if (this.renderer.selectedWireId) selectedWireIds.add(this.renderer.selectedWireId);

        if (selectedWireIds.size > 0 && selectedCompIds.size === 0) {
          for (const wid of selectedWireIds) {
            const w = this.circuit.getWire(wid);
            if (w) {
              const root = this.circuit.resolveWireRoot(w);
              if (root.compId) selectedCompIds.add(root.compId);
              if (w.toCompId) selectedCompIds.add(w.toCompId);
            }
          }
        }

        if (selectedCompIds.size === 0 && selectedWireIds.size === 0) return;

        const comps = [];
        for (const id of selectedCompIds) {
          const c = this.circuit.getComponent(id);
          if (c) comps.push(c.toJSON());
        }

        const addedWireIds = new Set();
        for (const w of this.circuit.wires) {
          const root = this.circuit.resolveWireRoot(w);
          const effectiveFrom = w.fromCompId || root.compId;
          if (w.toCompId && selectedCompIds.has(effectiveFrom) && selectedCompIds.has(w.toCompId)) {
            addedWireIds.add(w.id);
          } else if (selectedWireIds.has(w.id) && (!effectiveFrom || selectedCompIds.has(effectiveFrom)) && (!w.toCompId || selectedCompIds.has(w.toCompId))) {
            addedWireIds.add(w.id);
          }
        }

        // Walk upstream fromWireId ancestors so Steiner fork trunk wires are included cleanly
        let expanded = true;
        let guard = 0;
        while (expanded && guard++ < 32) {
          expanded = false;
          for (const wid of Array.from(addedWireIds)) {
            const w = this.circuit.getWire(wid);
            if (w && w.fromWireId && !addedWireIds.has(w.fromWireId)) {
              const pw = this.circuit.getWire(w.fromWireId);
              if (pw) {
                const pRoot = this.circuit.resolveWireRoot(pw);
                if (!pRoot.compId || selectedCompIds.has(pRoot.compId)) {
                  addedWireIds.add(pw.id);
                  expanded = true;
                }
              }
            }
            if (w && w.toWireId && !addedWireIds.has(w.toWireId)) {
              const tw = this.circuit.getWire(w.toWireId);
              if (tw && (!tw.toCompId || selectedCompIds.has(tw.toCompId))) {
                addedWireIds.add(tw.id);
                expanded = true;
              }
            }
          }
        }

        const wires = [];
        for (const w of this.circuit.wires) {
          if (!addedWireIds.has(w.id)) continue;
          const root = this.circuit.resolveWireRoot(w);
          const wJson = w.toJSON();
          if (root.compId) {
            wJson._rootCompId = root.compId;
            wJson._rootPin = root.pin || 0;
          }
          wires.push(wJson);
        }

        const probes = [];
        for (const p of (this.circuit.probes || [])) {
          if (addedWireIds.has(p.wireId) || (p.compId && selectedCompIds.has(p.compId))) {
            probes.push(p.toJSON());
          }
        }

        this.clipboard = {
          components: comps,
          wires,
          probes
        };
      }

      pasteClipboard() {
        if (!this.clipboard || !this.clipboard.components || this.clipboard.components.length === 0) {
          return;
        }
        this.checkpointHistory();

        let minX = Infinity;
        let minY = Infinity;
        for (const c of this.clipboard.components) {
          if (c.x < minX) minX = c.x;
          if (c.y < minY) minY = c.y;
        }

        let offsetX = 40;
        let offsetY = 40;
        if (this.lastMouseWorldPos) {
          offsetX = Math.round((this.lastMouseWorldPos.x - minX) / GRID_SIZE) * GRID_SIZE;
          offsetY = Math.round((this.lastMouseWorldPos.y - minY) / GRID_SIZE) * GRID_SIZE;
        }

        const idMap = new Map();
        const newCompIds = [];

        for (const cData of this.clipboard.components) {
          const targetX = cData.x + offsetX;
          const targetY = cData.y + offsetY;
          const newComp = this.circuit.addComponent(
            cData.type,
            targetX,
            targetY,
            JSON.parse(JSON.stringify(cData.params || {}))
          );
          if (newComp) {
            idMap.set(cData.id, newComp.id);
            newCompIds.push(newComp.id);
          }
        }

        const newWireIds = [];
        const wireIdMap = new Map();
        const deferredChildren = [];
        const createCopiedWire = (wData, fallbackToRoot = false) => {
          let newFromId = wData.fromCompId ? idMap.get(wData.fromCompId) : null;
          let newFromPin = wData.fromPin || 0;
          const newFromWireId = (!newFromId && wData.fromWireId) ? wireIdMap.get(wData.fromWireId) : null;
          const newToId = wData.toCompId ? idMap.get(wData.toCompId) : null;
          const newToWireId = (!newToId && wData.toWireId) ? wireIdMap.get(wData.toWireId) : null;
          const hasToPoint = Boolean(!wData.toCompId && !wData.toWireId && wData.toPoint);
          const hasFromPointOnly = Boolean(!wData.fromCompId && !wData.fromWireId && wData.fromPoint);

          if (!newToId && !newToWireId && !hasToPoint) {
            if (wData.toWireId && !fallbackToRoot) deferredChildren.push(wData);
            return;
          }
          if (!newFromId && !newFromWireId && !hasFromPointOnly) {
            if (!fallbackToRoot && wData.fromWireId) {
              deferredChildren.push(wData);
              return;
            }
            if (fallbackToRoot && wData._rootCompId && idMap.has(wData._rootCompId)) {
              newFromId = idMap.get(wData._rootCompId);
              newFromPin = wData._rootPin || 0;
            } else {
              return;
            }
          }
          const waypoints = (wData.waypoints || []).map(p => ({
            x: p.x + offsetX,
            y: p.y + offsetY
          }));
          if (fallbackToRoot && newFromId && !wData.fromCompId && wData.fromPoint) {
            waypoints.unshift({ x: wData.fromPoint.x + offsetX, y: wData.fromPoint.y + offsetY });
          }
          const extra = { style: wData.style };
          if (newFromWireId) extra.fromWireId = newFromWireId;
          if (newToWireId) extra.toWireId = newToWireId;
          if (wData.fromPoint && (!newFromId || newFromWireId)) {
            extra.fromPoint = { x: wData.fromPoint.x + offsetX, y: wData.fromPoint.y + offsetY };
          }
          if (wData.toPoint && !newToId) {
            extra.toPoint = { x: wData.toPoint.x + offsetX, y: wData.toPoint.y + offsetY };
          }
          const newWire = this.circuit.addWire(newFromId, newFromPin, newToId, wData.toPin, null, waypoints, extra);
          if (newWire) {
            newWire.channelOffset = wData.channelOffset || 0;
            if (wData.auto) newWire.autoRouted = true;
            wireIdMap.set(wData.id, newWire.id);
            newWireIds.push(newWire.id);
          }
        };
        for (const wData of this.clipboard.wires) createCopiedWire(wData, false);
        for (let pass = 0; pass < 16 && deferredChildren.length > 0; pass++) {
          const pending = deferredChildren.splice(0, deferredChildren.length);
          let progressed = false;
          for (const wData of pending) {
            const prevLen = newWireIds.length;
            createCopiedWire(wData, false);
            if (newWireIds.length > prevLen) {
              progressed = true;
            } else {
              deferredChildren.push(wData);
            }
          }
          if (!progressed) break;
        }
        if (deferredChildren.length > 0) {
          const remaining = deferredChildren.splice(0, deferredChildren.length);
          for (const wData of remaining) createCopiedWire(wData, true);
        }

        // Collapse any copied fork trunk that ended up with fewer than 2 children (partial selection)
        for (const wid of newWireIds.slice()) {
          const w = this.circuit.getWire(wid);
          if (w && !w.toCompId && !w.toWireId && w.toPoint) {
            const kids = this.circuit.wires.filter(ch => ch.fromWireId === w.id && !ch.fromCompId);
            if (kids.length === 0) {
              this.circuit.removeWire(w.id);
            }
          }
        }

        if (Array.isArray(this.clipboard.probes)) {
          for (const pData of this.clipboard.probes) {
            if (pData.compId) {
              const mappedCompId = idMap.get(pData.compId);
              const mappedComp = mappedCompId ? this.circuit.getComponent(mappedCompId) : null;
              const probe = mappedComp ? this.circuit.ensurePinProbe(mappedComp) : null;
              if (probe) {
                probe.name = String(pData.name || probe.name).slice(0, 50);
                probe.color = pData.color || probe.color;
                probe.offsetRatio = Number.isFinite(pData.offsetRatio) ? Math.max(0.05, Math.min(0.95, pData.offsetRatio)) : probe.offsetRatio;
              }
              continue;
            }
            const mappedWireId = wireIdMap.get(pData.wireId);
            if (mappedWireId) {
              this.circuit.addProbe(mappedWireId, {
                name: pData.name,
                color: pData.color,
                offsetRatio: pData.offsetRatio
              });
            }
          }
        }

        this.circuit.syncImmediateWireLevels();

        let totalSnapped = 0;
        for (const compId of newCompIds) {
          const comp = this.circuit.getComponent(compId);
          if (comp) {
            totalSnapped += this.snapOpenWiresToComponent(comp);
          }
        }
        if (newCompIds.length > 0) {
          this.formatConnectorsInModules(newCompIds, this.circuit, this.renderer);
        }
        if (totalSnapped > 0) {
          this.showToast(totalSnapped === 1 ? '1 offene Leitung eingerastet' : `${totalSnapped} offene Leitungen eingerastet`);
        }

        this.selectMulti(newCompIds, newWireIds);
        this.refreshAll();
      }

      selectAll() {
        const allCompIds = this.circuit.components.map(c => c.id);
        const allWireIds = this.circuit.wires.map(w => w.id);
        if (allCompIds.length > 0 || allWireIds.length > 0) {
          this.selectMulti(allCompIds, allWireIds);
        }
      }

      duplicateSelection() {
        this.copySelection();
        const prevMouse = this.lastMouseWorldPos;
        this.lastMouseWorldPos = null;
        this.pasteClipboard();
        this.lastMouseWorldPos = prevMouse;
      }

      setSymbolStandard(norm) {
        if (!SYMBOL_STANDARDS[norm]) norm = 'DIN_EN_60617';
        this.symbolStandard = norm;
        this.renderer.symbolStandard = norm;
        localStorage.setItem('logicsim_symbol_norm', norm);

        const sel = document.getElementById('select-symbol-norm');
        if (sel) sel.value = norm;

        const hudNorm = document.getElementById('hud-norm');
        if (hudNorm) {
          hudNorm.textContent = norm === 'DIN_40700' ? 'DIN 40700' : (norm === 'DIN_EN_60617' ? 'DIN EN (IEC)' : 'ANSI (US)');
        }

        const normCards = document.querySelectorAll('#settings-norm-cards .norm-card');
        normCards.forEach(c => {
          c.classList.toggle('active', c.getAttribute('data-norm') === norm);
        });

        this.updatePaletteIcons(norm);
        this.renderer.render();
        if (this.rendererRight) {
          this.rendererRight.symbolStandard = norm;
          this.rendererRight.render();
        }
        if (this.paletteView === 'preview') this.renderPalettePreviews();
      }

      updatePaletteIcons(norm) {
        const iconNOT = document.getElementById('pal-icon-NOT');
        const iconAND = document.getElementById('pal-icon-AND');
        const iconOR  = document.getElementById('pal-icon-OR');
        const iconNAND = document.getElementById('pal-icon-NAND');
        const iconNOR  = document.getElementById('pal-icon-NOR');
        const iconXOR  = document.getElementById('pal-icon-XOR');
        const iconXNOR = document.getElementById('pal-icon-XNOR');
        const iconBUF = document.getElementById('pal-icon-BUFFER');
        const iconTRI = document.getElementById('pal-icon-TRI_STATE');
        const iconMAJ = document.getElementById('pal-icon-MAJORITY');

        if (iconNOT) iconNOT.innerHTML = getGateSvgForNorm('NOT', norm);
        if (iconAND) iconAND.innerHTML = getGateSvgForNorm('AND', norm);
        if (iconOR)  iconOR.innerHTML  = getGateSvgForNorm('OR', norm);
        if (iconNAND) iconNAND.innerHTML = getGateSvgForNorm('NAND', norm);
        if (iconNOR)  iconNOR.innerHTML  = getGateSvgForNorm('NOR', norm);
        if (iconXOR)  iconXOR.innerHTML  = getGateSvgForNorm('XOR', norm);
        if (iconXNOR) iconXNOR.innerHTML = getGateSvgForNorm('XNOR', norm);
        if (iconBUF)  iconBUF.innerHTML  = getGateSvgForNorm('BUFFER', norm);
        if (iconTRI)  iconTRI.innerHTML  = getGateSvgForNorm('TRI_STATE', norm);
        if (iconMAJ)  iconMAJ.innerHTML  = getGateSvgForNorm('MAJORITY', norm);

        ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR'].forEach((type) => {
          const quick = document.getElementById(`quick-icon-${type}`);
          if (quick) quick.innerHTML = getGateSvgForNorm(type, 'DIN_EN_60617');
        });
      }

      refreshAll() {
        this.updateHUDAndToolbar();
        this.renderer.render();
        this.analyzer.render();
        if (this.engine.mode === 'edit' && !this._layoutAnim) {
          const coalesce = Boolean(this._coalesceHistory);
          this._coalesceHistory = false;
          this.commitHistory(this.getActiveTab(), coalesce);
          this.saveCircuitToStorage();
        }
      }

      onSimulationUpdate() {
        this.refreshAll();
        const activeEl = typeof document !== 'undefined' ? document.activeElement : null;
        const editingInspector = Boolean(activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'SELECT') && this.inspectorContainer && typeof this.inspectorContainer.contains === 'function' && this.inspectorContainer.contains(activeEl));
        if (!editingInspector) {
          if (this.renderer.selectedWireId) {
            this.inspector.render(null, this.renderer.selectedWireId);
          } else if (this.renderer.selectedProbeId) {
            this.inspector.render(null, null, this.renderer.selectedProbeId);
          }
        }
      }

      updateHUDAndToolbar() {
        const isSim = this.engine.mode === 'sim';

        const btnEdit = document.getElementById('btn-mode-edit');
        const btnSim = document.getElementById('btn-mode-sim');
        btnEdit.className = 'mode-btn' + (!isSim ? ' active-edit' : '');
        btnSim.className = 'mode-btn' + (isSim ? ' active-sim' : '');

        const toolRail = document.getElementById('tool-rail');
        if (isSim && this.pendingPlacement) this.cancelPlacement();
        const alignSplit = document.getElementById('align-split');
        if (alignSplit) alignSplit.classList.toggle('sim-locked', isSim);
        const btnAutoRoute = document.getElementById('btn-auto-route');
        if (btnAutoRoute) btnAutoRoute.disabled = isSim;
        const btnAlignMenu = document.getElementById('btn-align-menu');
        if (btnAlignMenu) btnAlignMenu.disabled = isSim;
        if (isSim && typeof this.closeAlignMenu === 'function') {
          this.closeAlignMenu();
        }

        const btnStart = document.getElementById('btn-sim-start');
        const btnStepBack = document.getElementById('btn-sim-step-back');
        const btnStep = document.getElementById('btn-sim-step');
        const btnReset = document.getElementById('btn-sim-reset');
        const freqBox = document.getElementById('freq-control-box');

        const btnAnaStart = document.getElementById('btn-analyzer-sim-start');
        const btnAnaStepBack = document.getElementById('btn-analyzer-sim-step-back');
        const btnAnaStep = document.getElementById('btn-analyzer-sim-step');

        btnStart.disabled = !isSim;
        if (btnAnaStart) btnAnaStart.disabled = !isSim;

        const hasHistory = this.engine.history.length > 0;
        const hasPlayheadBack = this.analyzer && this.analyzer.playheadOffset !== null && this.analyzer.playheadOffset > 0;
        const stepBackDisabled = !isSim || this.engine.running || (!hasPlayheadBack && !hasHistory);
        if (btnStepBack) btnStepBack.disabled = stepBackDisabled;
        if (btnAnaStepBack) btnAnaStepBack.disabled = stepBackDisabled;

        const stepDisabled = !isSim || this.engine.running;
        btnStep.disabled = stepDisabled;
        if (btnAnaStep) btnAnaStep.disabled = stepDisabled;

        btnReset.disabled = !isSim;
        freqBox.classList.toggle('disabled', !isSim);
        const anaFreqBox = document.getElementById('analyzer-freq-control-box');
        if (anaFreqBox) anaFreqBox.classList.toggle('disabled', !isSim);
        const anaSliderFreq = document.getElementById('analyzer-slider-freq');
        if (anaSliderFreq) anaSliderFreq.disabled = !isSim;

        const playIcon = document.getElementById('sim-play-icon');
        const playText = document.getElementById('sim-play-text');
        const anaPlayIcon = document.getElementById('analyzer-sim-play-icon');
        const anaPlayText = document.getElementById('analyzer-sim-play-text');

        let playSvg = ICONS.play;
        let playLabel = 'Start';
        let playClass = 'btn btn-primary';

        if (this.engine.running) {
          playSvg = ICONS.pause;
          playLabel = 'Pause';
          playClass = 'btn btn-warning';
        } else {
          playSvg = ICONS.play;
          playLabel = 'Start';
          playClass = 'btn btn-primary';
        }

        if (playIcon) playIcon.innerHTML = playSvg;
        if (playText) playText.textContent = playLabel;
        btnStart.className = playClass;

        if (anaPlayIcon) anaPlayIcon.innerHTML = playSvg;
        if (anaPlayText) anaPlayText.textContent = playLabel;
        if (btnAnaStart) btnAnaStart.className = playClass;

        const hudMode = document.getElementById('hud-mode');
        if (hudMode) {
          hudMode.textContent = isSim ? (this.engine.running ? 'SIMULATION LÄUFT' : 'SIMULATION PAUSIERT') : 'EDIT-MODUS';
        }

        const hudTick = document.getElementById('hud-tick');
        if (hudTick) hudTick.textContent = String(this.engine.tickCount);
        const hudComp = document.getElementById('hud-comp-count');
        if (hudComp) hudComp.textContent = String(this.circuit.components.length);
        const hudWire = document.getElementById('hud-wire-count');
        if (hudWire) hudWire.textContent = String(this.circuit.wires.length);
        this.updateStatusBar();
      }

      selectItem(compId, wireId, probeId = null) {
        this.renderer.selectedCompId = compId;
        this.renderer.selectedWireId = wireId;
        this.renderer.selectedProbeId = probeId;
        this.inspector.render(compId, wireId, probeId);
        this.renderer.render();
        this.updateStatusBar();
      }

      renameProbe(probeId, newName) {
        const probe = this.circuit.getProbe(probeId);
        if (!probe) return false;
        const cleaned = String(newName || '').trim().slice(0, 50) || 'PRB';
        if (probe.name !== cleaned) {
          this.checkpointHistory();
          probe.name = cleaned;
        }
        if (this.renderer.selectedProbeId === probe.id) {
          this.inspector.render(null, null, probe.id);
        }
        this.refreshAll();
        return true;
      }

      startCanvasProbeRename(probe, canvasEl, renderer) {
        if (!probe || !canvasEl || !renderer) return null;
        const rect = renderer.getProbeBadgeRect(probe);
        if (!rect) return null;
        const container = canvasEl.parentElement;
        const zoom = renderer.zoom || 1;
        const box = {
          x: rect.x * zoom + (renderer.panX || 0) - 4,
          y: (canvasEl.offsetTop || 0) + rect.y * zoom + (renderer.panY || 0) - 2,
          w: Math.max(72, rect.w * zoom + 20),
          h: Math.max(20, rect.h * zoom + 4),
          fontSize: '11px'
        };
        return openInlineProbeRenameInput(container, box, probe, (nextName) => {
          this.renameProbe(probe.id, nextName);
        });
      }

      selectMulti(compIds = [], wireIds = []) {
        this.renderer.selectedCompIds = new Set(compIds || []);
        this.renderer.selectedWireIds = new Set(wireIds || []);
        this.renderer._primaryWireId = null;
        this.renderer.selectedProbeId = null;

        const totalComps = this.renderer.selectedCompIds.size;
        const totalWires = this.renderer.selectedWireIds.size;

        if (totalComps === 1 && totalWires === 0) {
          const firstId = Array.from(this.renderer.selectedCompIds)[0];
          this.inspector.render(firstId, null);
        } else if (totalComps === 0 && totalWires === 1) {
          const firstWireId = Array.from(this.renderer.selectedWireIds)[0];
          this.inspector.render(null, firstWireId);
        } else if (totalComps > 0 || totalWires > 0) {
          this.inspector.renderMulti(this.renderer.selectedCompIds, this.renderer.selectedWireIds);
        } else {
          this.inspector.render(null, null);
        }
        this.renderer.render();
        this.updateStatusBar();
      }

      refreshInspector() {
        if (!this.inspector || !this.renderer) return;
        if (this.renderer.selectedProbeId) {
          this.inspector.render(null, null, this.renderer.selectedProbeId);
          return;
        }
        const totalComps = this.renderer.selectedCompIds ? this.renderer.selectedCompIds.size : 0;
        const totalWires = this.renderer.selectedWireIds ? this.renderer.selectedWireIds.size : 0;
        if (totalComps === 1 && totalWires === 0) {
          const firstId = Array.from(this.renderer.selectedCompIds)[0];
          this.inspector.render(firstId, null);
        } else if (totalComps === 0 && totalWires === 1) {
          const firstWireId = Array.from(this.renderer.selectedWireIds)[0];
          this.inspector.render(null, firstWireId);
        } else if (totalComps > 0 || totalWires > 0) {
          this.inspector.renderMulti(this.renderer.selectedCompIds, this.renderer.selectedWireIds);
        } else {
          this.inspector.render(null, null);
        }
      }

      stopEditPropagation() {
        if (this._editPropRafId) {
          if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this._editPropRafId);
          this._editPropRafId = null;
        }
        this._editPropCircuit = null;
      }

      triggerEditPropagation(circuit = this.circuit) {
        if (!circuit) return;
        if (this.engine && this.engine.mode === 'sim') {
          circuit.updateWireLevelsFromDrivers();
          if (typeof circuit.settleZeroDelayGates === 'function') circuit.settleZeroDelayGates(false);
          return;
        }
        circuit.updateWireLevelsFromDrivers();
        if (typeof circuit.settleZeroDelayGates === 'function') {
          circuit.settleZeroDelayGates(false);
        }
        this.stopEditPropagation();

        if (typeof requestAnimationFrame !== 'function') {
          circuit.syncImmediateWireLevels();
          return;
        }

        this._editPropCircuit = circuit;
        let lastTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        let accumulator = 0;
        let stepCount = 0;
        const maxSteps = 200;

        const tickLoop = (now) => {
          if (!this._editPropCircuit || this._editPropCircuit !== circuit || (this.engine && this.engine.mode !== 'edit')) {
            this.stopEditPropagation();
            return;
          }
          const tNow = typeof now === 'number' ? now : ((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now());
          const dt = Math.min(250, Math.max(0, tNow - lastTime));
          lastTime = tNow;
          accumulator += dt;

          const hz = (this.engine && this.engine.frequency) ? this.engine.frequency : 10;
          const interval = 1000 / Math.max(1, Math.min(60, hz));
          let ticksThisFrame = 0;
          let keepGoing = true;

          while (accumulator >= interval && ticksThisFrame < 5 && stepCount < maxSteps) {
            keepGoing = circuit.stepCombinational();
            accumulator -= interval;
            ticksThisFrame++;
            stepCount++;
            if (!keepGoing) break;
          }
          if (accumulator > interval * 2) accumulator = interval;

          if (ticksThisFrame > 0) {
            if (this.renderer) this.renderer.render();
            if (this.rendererRight) this.rendererRight.render();
          }

          if (!keepGoing || stepCount >= maxSteps) {
            this.stopEditPropagation();
            return;
          }
          this._editPropRafId = requestAnimationFrame(tickLoop);
        };

        this._editPropRafId = requestAnimationFrame(tickLoop);
      }

      updateSelectionFromBox(box, additive = false, forceInspector = false) {
        if (!box) return;
        const minX = Math.min(box.startX, box.currX);
        const maxX = Math.max(box.startX, box.currX);
        const minY = Math.min(box.startY, box.currY);
        const maxY = Math.max(box.startY, box.currY);
        const nextComps = new Set(additive && this.boxBaseCompIds ? this.boxBaseCompIds : []);
        const nextWires = new Set(additive && this.boxBaseWireIds ? this.boxBaseWireIds : []);
        if (maxX - minX > 4 || maxY - minY > 4) {
          for (const comp of this.circuit.components) {
            const cx2 = comp.x + comp.width;
            const cy2 = comp.y + comp.height;
            if (comp.x < maxX && cx2 > minX && comp.y < maxY && cy2 > minY) {
              nextComps.add(comp.id);
            }
          }
          for (const wire of this.circuit.wires) {
            const pts = this.renderer.getWirePolyline(wire);
            if (this.renderer.isWireIntersectingBox(pts, minX, minY, maxX, maxY)) {
              nextWires.add(wire.id);
            }
          }
        }
        const selKey = `${Array.from(nextComps).join(',')}|${Array.from(nextWires).join(',')}`;
        if (forceInspector || selKey !== this._lastBoxSelKey) {
          this._lastBoxSelKey = selKey;
          this.selectMulti(nextComps, nextWires);
        } else {
          this.renderer.render();
        }
      }

      showToast(message) {
        let toast = document.getElementById('sim-toast');
        if (!toast || !toast.style) {
          toast = document.createElement('div');
          toast.id = 'sim-toast';
          document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.style.opacity = '1';
        toast.style.display = 'block';
        clearTimeout(this._toastTimeout);
        if (typeof requestAnimationFrame !== 'function') return; // headless: nothing to fade out
        this._toastTimeout = setTimeout(() => {
          toast.style.opacity = '0';
          setTimeout(() => { toast.style.display = 'none'; }, 300);
        }, 3200);
      }

      startGroupDrag(world, e = null) {
        this.isDraggingGroup = true;
        this.groupDragMoved = false;
        this.groupDragStartClient = (e && Number.isFinite(e.clientX) && Number.isFinite(e.clientY)) ? { x: e.clientX, y: e.clientY } : null;
        this.groupDragStartWorld = { x: world.x, y: world.y };
        this.groupStartPositions = new Map();
        for (const cid of this.renderer.selectedCompIds) {
          const comp = this.circuit.getComponent(cid);
          if (comp) {
            this.groupStartPositions.set(cid, { x: comp.x, y: comp.y });
          }
        }
        this.groupWireStartWaypoints = new Map();
        this.groupWireStartFromPoints = new Map();
        this.groupWireStartToPoints = new Map();
        const areAllTrunkChildrenSelected = (trunkId, depth = 0) => {
          if (depth > 16) return false;
          const kids = this.circuit.wires.filter(cw => cw.fromWireId === trunkId && !cw.fromCompId);
          if (kids.length === 0) return false;
          return kids.every(cw => cw.toCompId ? this.renderer.selectedCompIds.has(cw.toCompId) : areAllTrunkChildrenSelected(cw.id, depth + 1));
        };
        for (const wire of this.circuit.wires) {
          const root = this.circuit.resolveWireRoot(wire);
          const fromSel = this.renderer.selectedCompIds.has(wire.fromCompId || root.compId);
          const toSel = wire.toCompId ? this.renderer.selectedCompIds.has(wire.toCompId) : (this.circuit.isForkTrunkWire(wire) && areAllTrunkChildrenSelected(wire.id));
          const wireSel = this.renderer.selectedWireIds.has(wire.id);
          if ((fromSel && toSel) || wireSel) {
            if (wire.waypoints && wire.waypoints.length > 0) {
              this.groupWireStartWaypoints.set(wire.id, wire.waypoints.map(p => ({ x: p.x, y: p.y })));
            }
            if (wire.fromPoint && !wire.fromCompId) {
              this.groupWireStartFromPoints.set(wire.id, { x: wire.fromPoint.x, y: wire.fromPoint.y });
            }
            if (wire.toPoint && !wire.toCompId) {
              this.groupWireStartToPoints.set(wire.id, { x: wire.toPoint.x, y: wire.toPoint.y });
            }
          }
        }
      }

      highlightInspector() {
        const inspector = document.getElementById('inspector');
        const btnExpand = document.getElementById('btn-inspector-expand');
        if (inspector) {
          if (inspector.classList.contains('collapsed')) {
            if (btnExpand && btnExpand.style) btnExpand.style.display = 'block';
            return;
          }
          inspector.classList.remove('highlight-pulse');
          void inspector.offsetWidth; // force DOM reflow to restart animation
          inspector.classList.add('highlight-pulse');
          inspector.scrollTop = 0;
          const firstInput = inspector.querySelector('input:not([type="range"]), select');
          if (firstInput && !firstInput.disabled && typeof firstInput.focus === 'function') {
            firstInput.focus();
          }
        }
      }

      loadDemo(demoKey) {
        if (SCENARIO_MAP.has(demoKey)) {
          this.loadScenario(demoKey, { silent: true });
          return;
        }
        const preset = DEMO_PRESETS[demoKey];
        if (!preset) return;
        this.engine.pause();
        this.engine.tickCount = 0;
        this.circuit.fromJSON(preset, this.ringBuffer);
        if (preset.globalGateDelay === undefined) {
          this.circuit.globalGateDelay = Number.isFinite(this.globalGateDelay) ? this.globalGateDelay : 1;
        }
        if (!preset.moduleGateDelays) {
          this.circuit.moduleGateDelays = { ...(this.moduleGateDelays || {}) };
        }
        this.selectItem(null, null);
        const hasCustomWaypoints = preset.wires && preset.wires.some(w => (w.waypoints && w.waypoints.length > 0) || w.channelOffset !== undefined);
        if (!hasCustomWaypoints) {
          this.autoRouteAllWires();
        }
        const dpr = window.devicePixelRatio || 1;
        const cw = (this.gridCanvas ? this.gridCanvas.width / dpr : 1200);
        const ch = (this.gridCanvas ? this.gridCanvas.height / dpr : 800);
        this.renderer.panX = Math.round(cw / 2);
        this.renderer.panY = Math.round(ch / 2);
        this.renderer.zoom = 1.0;
        const btnZoomReset = document.getElementById('btn-zoom-reset');
        if (btnZoomReset) btnZoomReset.textContent = '100%';
        this.refreshAll();
      }

      initToolRailEvents() {
        const click = (id) => {
          const el = document.getElementById(id);
          if (el && typeof el.click === 'function' && !el.disabled) el.click();
        };
        const actions = {
          'rail-select': () => this.activateRailTool('select'),
          'rail-place': () => {
            this.activateRailTool('place');
            focusPaletteSearch();
          },
          'rail-wire': () => this.activateRailTool('wire'),
          'rail-probe': () => this.activateRailTool('probe'),
          'rail-route': () => click('btn-auto-route'),
          'rail-delete': () => this.deleteSelection(),
          'rail-undo': () => this.undo(),
          'rail-redo': () => this.redo(),
          'rail-fit': () => this.runAlignAction('fit'),
          'rail-zoom-in': () => this.setZoom(this.renderer.zoom * 1.15),
          'rail-zoom-out': () => this.setZoom(this.renderer.zoom / 1.15),
          'rail-analyzer': () => {
            const p = document.getElementById('analyzer-panel');
            if (p && p.style && p.style.display === 'none') {
              p.style.display = 'flex';
              this.setAnalyzerCollapsed(false);
            } else {
              click('btn-analyzer-toggle');
            }
          },
          'rail-inspector': () => {
            const p = document.getElementById('inspector');
            if (p && p.classList && p.classList.contains('collapsed')) {
              click('btn-inspector-expand');
            } else {
              click('btn-inspector-toggle');
            }
          },
          'rail-shortcuts': () => click('btn-help'),
          'rail-settings': () => click('mbtn-settings')
        };
        Object.entries(actions).forEach(([id, action]) => {
          const btn = document.getElementById(id);
          if (btn) btn.addEventListener('click', action);
        });
      }

      activateRailTool(name) {
        const tool = ['select', 'place', 'wire', 'probe'].includes(name) ? name : 'select';
        if (tool === 'probe') {
          if (this.pendingPlacement) this.cancelPlacement();
          this.armPlacement('PROBE', 'probe');
          return;
        }
        if (this.pendingPlacement) this.cancelPlacement();
        this.setActiveRailTool(tool);
        if (tool === 'wire') {
          const hint = document.getElementById('status-hint');
          if (hint) hint.textContent = I18N.phrase('Von Pin zu Pin ziehen verdrahtet · Esc: Auswahl');
        } else if (typeof this.updateStatusHint === 'function') {
          this.updateStatusHint();
        }
      }

      setActiveRailTool(name) {
        const tool = ['select', 'place', 'wire', 'probe'].includes(name) ? name : 'select';
        this.activeRailTool = tool;
        if (typeof document.querySelectorAll !== 'function') return;
        document.querySelectorAll('#tool-rail .rail-btn').forEach(btn => {
          const active = btn.id === `rail-${tool}`;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        document.querySelectorAll('#sidebar-right .right-tool-btn').forEach(btn => {
          btn.classList.toggle('active', btn.getAttribute('data-action') === tool);
        });
      }

      renderComponentLibrary() {
        const template = document.getElementById('component-library-template');
        const mount = document.getElementById('component-library-content');
        if (!template || !mount || mount.childElementCount > 0) return;
        const source = template.content || (template.innerHTML ? template : null);
        if (!source) return;
        mount.appendChild(typeof source.cloneNode === 'function' ? source.cloneNode(true) : source);
        const delay = document.querySelector('#component-library-content .palette-delay-bar');
        const slot = document.getElementById('library-delay-slot');
        if (delay && slot) slot.appendChild(delay);
        this.refreshLibraryCategoryRail();
      }

      /**
       * Opens the delay menu below its trigger, or above it when the viewport has more room there
       * (e.g. in the component-library footer), and caps its height to the free space.
       */
      placePaletteDelayMenu(trigger, menu) {
        if (!trigger || !menu || !menu.style || typeof trigger.getBoundingClientRect !== 'function') return;
        const rect = trigger.getBoundingClientRect();
        const viewH = (typeof window !== 'undefined' && window.innerHeight)
          || (typeof document !== 'undefined' && document.documentElement && document.documentElement.clientHeight) || 0;
        if (!viewH || !rect) return;
        const margin = 8;
        const below = viewH - rect.bottom - margin;
        const above = rect.top - margin;
        const preferred = 260;
        const up = below < Math.min(preferred, menu.scrollHeight || preferred) && above > below;
        if (menu.classList) menu.classList.toggle('open-up', up);
        menu.style.maxHeight = `${Math.max(80, Math.min(preferred, up ? above : below))}px`;
      }

      refreshLibraryCategoryRail() {
        const rail = document.getElementById('library-category-rail');
        if (!rail || typeof document.createElement !== 'function') return;
        rail.innerHTML = '';
        const categories = Array.from(document.querySelectorAll('#component-library-content .palette-category'));
        const makeButton = (key, label, count) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'library-cat-btn' + (key === (this.libraryCategory || 'all') ? ' active' : '');
          if (btn.dataset) btn.dataset.libraryCategory = key;
          else if (typeof btn.setAttribute === 'function') btn.setAttribute('data-library-category', key);
          btn.textContent = label;
          if (Number.isFinite(count)) {
            const badge = document.createElement('span');
            badge.className = 'library-cat-count';
            badge.textContent = String(count);
            btn.appendChild(badge);
          }
          btn.addEventListener('click', () => this.setLibraryCategory(key));
          rail.appendChild(btn);
        };
        const total = categories.reduce((n, cat) => n + cat.querySelectorAll('.palette-item').length, 0);
        makeButton('all', I18N.t('palette.category.all'), total);
        categories.forEach(cat => {
          const key = cat.dataset && cat.dataset.category ? cat.dataset.category : '';
          if (!key || key === 'custom') return;
          const title = cat.querySelector('.category-title');
          const label = title ? (title.textContent || I18N.t(`palette.cat.${key}`)) : I18N.t(`palette.cat.${key}`);
          makeButton(key, label, cat.querySelectorAll('.palette-item').length);
        });
        const custom = document.getElementById('palette-category-modules');
        if (custom) makeButton('custom', I18N.t('palette.category.custom'), custom.querySelectorAll('.palette-item').length);
      }

      setLibraryCategory(key) {
        this.libraryCategory = key || 'all';
        const rail = document.getElementById('library-category-rail');
        if (rail && typeof rail.querySelectorAll === 'function') {
          rail.querySelectorAll('.library-cat-btn').forEach(btn => {
            let key;
            if (btn.dataset) key = btn.dataset.libraryCategory;
            else if (typeof btn.getAttribute === 'function') key = btn.getAttribute('data-library-category');
            btn.classList.toggle('active', key === this.libraryCategory);
          });
        }
        if (typeof this.applyLibraryFilters === 'function') this.applyLibraryFilters();
      }

      applyLibraryFilters() {
        const input = document.getElementById('palette-search-input');
        const clear = document.getElementById('palette-search-clear');
        const q = (input && typeof input.value === 'string' ? input.value : '').trim().toLowerCase();
        const active = this.libraryCategory || 'all';
        let any = false;
        let revealed = false;
        document.querySelectorAll('#component-library-content .palette-category').forEach(cat => {
          let visible = 0;
          cat.querySelectorAll('.palette-item').forEach(item => {
            const hay = `${item.textContent || ''} ${item.getAttribute('title') || ''} ${item.getAttribute('data-type') || ''}`.toLowerCase();
            const match = (!q || hay.includes(q)) && (active === 'all' || cat.dataset.category === active);
            item.classList.toggle('is-hidden', !match);
            if (match) visible++;
          });
          const categoryVisible = visible > 0;
          cat.classList.toggle('is-hidden', !categoryVisible);
          if (q && categoryVisible && cat.classList.contains('collapsed')) revealed = true;
          if (q && categoryVisible) cat.classList.remove('collapsed');
          if (categoryVisible) any = true;
        });
        const empty = document.getElementById('palette-empty');
        if (empty) empty.style.display = any ? 'none' : 'block';
        if (clear) clear.style.display = q ? 'block' : 'none';
        if (revealed && this.paletteView === 'preview') this.renderPalettePreviews();
      }

      initPlacementEvents() {
        [this.gridCanvas, this.gridCanvasRight].filter(Boolean).forEach(canvas => {
          canvas.addEventListener('mousemove', (e) => {
            this.updatePlacementGhost(e);
            this.updatePlacementHover(e, canvas);
          });
          canvas.addEventListener('mouseleave', () => {
            const ghost = document.getElementById('placement-ghost');
            if (ghost) ghost.hidden = true;
            this.clearPlacementHover(canvas);
          });
        });
      }

      initMoreGatesDialog() {
        document.querySelectorAll('[data-open-more-gates]').forEach((btn) => {
          btn.addEventListener('click', () => this.openMoreGatesDialog());
        });
        document.querySelectorAll('[data-close-more-gates]').forEach((btn) => {
          btn.addEventListener('click', () => this.closeMoreGatesDialog());
        });
      }

      openMoreGatesDialog() {
        const backdrop = document.getElementById('modal-backdrop');
        const modal = document.getElementById('more-gates-modal');
        if (backdrop) backdrop.style.display = 'flex';
        if (modal) {
          modal.style.display = 'flex';
          this.refreshLibraryCategoryRail();
          if (typeof this.applyLibraryFilters === 'function') this.applyLibraryFilters();
        }
        if (this.paletteView === 'preview' && typeof this.renderPalettePreviews === 'function') this.renderPalettePreviews();
      }

      closeMoreGatesDialog() {
        const modal = document.getElementById('more-gates-modal');
        if (modal) modal.style.display = 'none';
        const backdrop = document.getElementById('modal-backdrop');
        if (backdrop) backdrop.style.display = 'none';
        this.setQuickAddMode(false);
      }

      // ---------------- Schnellzugriff (anpassbare Bauteil-Seitenleiste) ----------------

      initQuickPalette() {
        this.quickPaletteTypes = this.loadQuickPalette();
        const add = document.getElementById('btn-quick-add');
        if (add) add.addEventListener('click', () => this.openQuickPaletteAdd());
        const reset = document.getElementById('btn-quick-reset');
        if (reset) reset.addEventListener('click', () => this.resetQuickPalette());
        this.decorateLibraryQuickToggles();
        this.renderQuickPalette();
      }

      loadQuickPalette() {
        try {
          const raw = localStorage.getItem(QUICK_PALETTE_KEY);
          if (raw) {
            const list = sanitizeQuickPaletteTypes(JSON.parse(raw));
            if (list) return list;
          }
        } catch (_) { /* storage unavailable or malformed */ }
        return QUICK_PALETTE_DEFAULT.slice();
      }

      saveQuickPalette() {
        try {
          localStorage.setItem(QUICK_PALETTE_KEY, JSON.stringify(this.quickPaletteTypes || []));
        } catch (_) { /* storage unavailable */ }
      }

      getQuickPaletteTypes() {
        if (!Array.isArray(this.quickPaletteTypes)) this.quickPaletteTypes = this.loadQuickPalette();
        return this.quickPaletteTypes;
      }

      setQuickPaletteTypes(list, options = {}) {
        this.quickPaletteTypes = sanitizeQuickPaletteTypes(list) || [];
        if (options.save !== false) this.saveQuickPalette();
        this.renderQuickPalette();
        this.syncLibraryQuickToggles();
        return this.quickPaletteTypes;
      }

      isQuickPaletteType(type) {
        return this.getQuickPaletteTypes().includes(type);
      }

      addQuickPaletteType(type, index) {
        const list = this.getQuickPaletteTypes().slice();
        if (!type || list.includes(type) || !this.isQuickPaletteTypeAvailable(type)) {
          if (Number.isInteger(index) && list.includes(type)) return this.moveQuickPaletteType(type, index);
          return false;
        }
        if (list.length >= QUICK_PALETTE_LIMIT) {
          this.showToast(I18N.t('palette.quickFull').replace('{n}', String(QUICK_PALETTE_LIMIT)));
          return false;
        }
        const at = Number.isInteger(index) ? Math.max(0, Math.min(list.length, index)) : list.length;
        list.splice(at, 0, type);
        this.setQuickPaletteTypes(list);
        this.showToast(`${this.getPlacementLabel(type)} ${I18N.t('palette.quickAdded')}`);
        return true;
      }

      removeQuickPaletteType(type) {
        const list = this.getQuickPaletteTypes();
        if (!list.includes(type)) return false;
        this.setQuickPaletteTypes(list.filter(t => t !== type));
        this.showToast(`${this.getPlacementLabel(type)} ${I18N.t('palette.quickRemoved')}`);
        return true;
      }

      toggleQuickPaletteType(type) {
        if (!this.isQuickPaletteType(type)) return this.addQuickPaletteType(type);
        this.removeQuickPaletteType(type);
        return false;
      }

      /** Moves an entry to the insertion slot `index` (slot = position before the drop, as shown by the drop line). */
      moveQuickPaletteType(type, index) {
        const list = this.getQuickPaletteTypes().slice();
        const from = list.indexOf(type);
        if (from < 0 || !Number.isInteger(index)) return false;
        let to = Math.max(0, Math.min(list.length, index));
        if (to > from) to--;
        if (to === from) return false;
        list.splice(from, 1);
        list.splice(to, 0, type);
        this.setQuickPaletteTypes(list);
        return true;
      }

      resetQuickPalette() {
        this.setQuickPaletteTypes(QUICK_PALETTE_DEFAULT.slice());
        this.showToast(I18N.t('palette.quickResetDone'));
      }

      openQuickPaletteAdd() {
        this.openMoreGatesDialog();
        this.setQuickAddMode(true);
      }

      setQuickAddMode(on) {
        this._quickAddMode = Boolean(on);
        const modal = document.getElementById('more-gates-modal');
        if (modal && modal.classList) modal.classList.toggle('quick-add-mode', this._quickAddMode);
        const btn = document.getElementById('btn-quick-add');
        if (btn && btn.classList) btn.classList.toggle('active', this._quickAddMode);
      }

      findLibraryItem(type) {
        if (typeof document.querySelectorAll !== 'function') return null;
        const items = document.querySelectorAll('#component-library-content .palette-item[data-type]');
        for (const item of items) {
          if (item.getAttribute('data-type') === type) return item;
        }
        return null;
      }

      isQuickPaletteTypeAvailable(type) {
        if (typeof type !== 'string' || !type) return false;
        if (type.startsWith('MODULE:')) return Boolean(this.findCustomModule(type.slice(7)));
        const mount = document.getElementById('component-library-content');
        const libraryReady = Boolean(mount && mount.childElementCount > 0);
        return libraryReady ? Boolean(this.findLibraryItem(type)) : /^[A-Z][A-Z0-9_]{0,39}$/.test(type);
      }

      getQuickPaletteIconHtml(type, libraryItem) {
        if (QUICK_PALETTE_IEC_TYPES.has(type)) {
          const svg = getGateSvgForNorm(type, 'DIN_EN_60617');
          if (svg) return svg;
        }
        const icon = libraryItem && typeof libraryItem.querySelector === 'function' ? libraryItem.querySelector('.palette-icon') : null;
        if (icon && icon.innerHTML) return icon.innerHTML;
        return tablerIcon(this.getPlacementIcon(type), 17);
      }

      /** Rebuilds the right quick palette from `quickPaletteTypes` (order = user order). */
      renderQuickPalette() {
        const list = document.getElementById('right-quick-list');
        if (!list || typeof document.createElement !== 'function') return;
        list.innerHTML = '';
        for (const type of this.getQuickPaletteTypes()) {
          if (!this.isQuickPaletteTypeAvailable(type)) continue;
          const lib = type.startsWith('MODULE:') ? null : this.findLibraryItem(type);
          const item = document.createElement('div');
          if (!item || !item.dataset || typeof item.setAttribute !== 'function' || typeof item.appendChild !== 'function') return;
          item.className = 'palette-item right-gate quick-item';
          item.draggable = true;
          item.dataset.type = type;
          const libName = lib && typeof lib.querySelector === 'function' ? lib.querySelector('.palette-name') : null;
          const nameKey = libName && typeof libName.getAttribute === 'function' ? libName.getAttribute('data-i18n') : null;
          const titleKey = lib ? lib.getAttribute('data-i18n-title') : null;
          if (titleKey) item.setAttribute('data-i18n-title', titleKey);
          item.title = (lib && lib.getAttribute('title')) || this.getPlacementLabel(type);

          const icon = document.createElement('div');
          icon.className = 'palette-icon';
          icon.id = `quick-icon-${type.replace(/[^A-Za-z0-9_-]/g, '_')}`;
          icon.innerHTML = this.getQuickPaletteIconHtml(type, lib);

          const name = document.createElement('div');
          name.className = 'palette-name';
          if (nameKey) name.setAttribute('data-i18n', nameKey);
          name.textContent = nameKey ? I18N.t(nameKey) : ((libName && libName.textContent) || this.getPlacementLabel(type));

          const remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'quick-item-remove';
          remove.setAttribute('data-i18n-title', 'palette.quickRemove');
          remove.title = I18N.t('palette.quickRemove');
          remove.setAttribute('aria-label', I18N.t('palette.quickRemove'));
          remove.innerHTML = tablerIcon('close', 11);
          remove.addEventListener('click', (e) => {
            if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
            this.removeQuickPaletteType(type);
          });

          item.appendChild(icon);
          item.appendChild(name);
          item.appendChild(remove);
          this.bindPaletteItemActions(item);
          list.appendChild(item);
        }
        if (typeof this.refreshPlacementUi === 'function' && this.pendingPlacement) this.refreshPlacementUi();
      }

      /** Adds a pin button to every library entry that toggles it in the quick palette. */
      decorateLibraryQuickToggles() {
        if (typeof document.querySelectorAll !== 'function' || typeof document.createElement !== 'function') return;
        document.querySelectorAll('#component-library-content .palette-item[data-type]').forEach(item => {
          if (typeof item.querySelector === 'function' && item.querySelector('.library-quick-toggle')) return;
          const type = item.getAttribute('data-type');
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'library-quick-toggle';
          btn.setAttribute('data-i18n-title', 'palette.quickToggle');
          btn.title = I18N.t('palette.quickToggle');
          btn.setAttribute('aria-label', I18N.t('palette.quickToggle'));
          btn.innerHTML = tablerIcon('pin', 13);
          btn.addEventListener('mousedown', (e) => { if (e && typeof e.stopPropagation === 'function') e.stopPropagation(); });
          btn.addEventListener('click', (e) => {
            if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
            this.toggleQuickPaletteType(type);
          });
          item.appendChild(btn);
        });
        this.syncLibraryQuickToggles();
      }

      syncLibraryQuickToggles() {
        if (typeof document.querySelectorAll !== 'function') return;
        const set = new Set(this.getQuickPaletteTypes());
        document.querySelectorAll('#component-library-content .palette-item[data-type]').forEach(item => {
          const on = set.has(item.getAttribute('data-type'));
          item.classList.toggle('is-quick', on);
          const btn = typeof item.querySelector === 'function' ? item.querySelector('.library-quick-toggle') : null;
          if (btn) btn.setAttribute('aria-pressed', String(on));
        });
      }

      /** Insertion slot under the pointer in the quick list, or -1 when the pointer is outside it. */
      getQuickPaletteDropIndex(clientX, clientY) {
        const list = document.getElementById('right-quick-list');
        if (!list || typeof list.getBoundingClientRect !== 'function') return -1;
        const sidebar = document.getElementById('sidebar-right');
        if (!sidebar || (sidebar.style && sidebar.style.display === 'none')) return -1;
        // the topmost element decides: a floating sidebar wins over the canvas, an open dialog wins over the sidebar
        if (typeof document.elementFromPoint !== 'function' || typeof sidebar.contains !== 'function') return -1;
        const top = document.elementFromPoint(clientX, clientY);
        if (!top || !sidebar.contains(top)) return -1;
        const r = list.getBoundingClientRect();
        if (!(r.width > 0)) return -1;
        const right = r.right !== undefined ? r.right : r.left + r.width;
        const bottom = r.bottom !== undefined ? r.bottom : r.top + r.height;
        if (clientX < r.left - 8 || clientX > right + 8 || clientY < r.top - 14 || clientY > bottom + 14) return -1;
        const items = Array.from(list.querySelectorAll('.quick-item'));
        for (let i = 0; i < items.length; i++) {
          const ir = items[i].getBoundingClientRect();
          if (clientY < ir.top + ir.height / 2) return i;
        }
        return items.length;
      }

      clearQuickPaletteDropHint() {
        const list = document.getElementById('right-quick-list');
        if (!list || typeof list.querySelectorAll !== 'function') return;
        list.classList.remove('quick-drop-active');
        list.classList.remove('quick-drop-end');
        list.querySelectorAll('.quick-drop-before').forEach(el => el.classList.remove('quick-drop-before'));
      }

      updateQuickPaletteDropHint(clientX, clientY) {
        const idx = this.getQuickPaletteDropIndex(clientX, clientY);
        this.clearQuickPaletteDropHint();
        if (idx < 0) return -1;
        const list = document.getElementById('right-quick-list');
        const items = Array.from(list.querySelectorAll('.quick-item'));
        list.classList.add('quick-drop-active');
        if (idx < items.length) items[idx].classList.add('quick-drop-before');
        else list.classList.add('quick-drop-end');
        return idx;
      }

      /** Handles a palette mouse-drag released over the quick list: reorder (from the list) or add (from the library). */
      dropOnQuickPalette(drag, clientX, clientY) {
        if (!drag || !drag.type) return false;
        const idx = this.getQuickPaletteDropIndex(clientX, clientY);
        this.clearQuickPaletteDropHint();
        if (idx < 0) return false;
        if (drag.fromQuick || this.isQuickPaletteType(drag.type)) this.moveQuickPaletteType(drag.type, idx);
        else this.addQuickPaletteType(drag.type, idx);
        return true;
      }

      armMoreGatesMode() {
        this.moreGatesMode = true;
        [this.gridCanvas, this.gridCanvasRight].filter(Boolean).forEach((c) => c.classList.add('more-gates-mode'));
      }

      getPlacementLabel(type) {
        if (!type) return '';
        if (type.startsWith('MODULE:')) {
          const id = type.slice(7);
          const mod = this.getCustomModules().find(m => m.id === id);
          return (mod && mod.name) ? mod.name : id;
        }
        return I18N.t(`comp.${type}`, type);
      }

      getPlacementIcon(type) {
        if (!type) return 'place';
        if (type === 'CLOCK') return 'clock';
        if (type === 'SWITCH' || type === 'BUTTON') return 'switch';
        if (type === 'INPUT_PIN' || type === 'OUTPUT_PIN') return 'pin';
        if (type === 'PROBE') return 'probe';
        if (type.startsWith('MODULE:')) return 'chip';
        if (type.includes('LED') || type.includes('DISPLAY')) return 'led';
        return 'place';
      }

      armPlacement(type, activeTool = 'place') {
        if (!type) return;
        this.pendingPlacement = { type };
        this.setActiveRailTool(activeTool);
        this.refreshPlacementUi();
      }

      cancelPlacement() {
        if (!this.pendingPlacement) return;
        this.pendingPlacement = null;
        this.clearPlacementHover();
        this.setActiveRailTool('select');
        this.refreshPlacementUi();
        if (typeof this.updateStatusHint === 'function') this.updateStatusHint();
      }

      refreshPlacementUi() {
        if (typeof document.querySelectorAll === 'function') {
          document.querySelectorAll('.palette-item').forEach(item => {
            item.classList.toggle('placement-active', !!this.pendingPlacement && item.dataset.type === this.pendingPlacement.type);
          });
        }
        [this.gridCanvas, this.gridCanvasRight].filter(Boolean).forEach(canvas => {
          canvas.classList.toggle('placement-active', !!this.pendingPlacement);
        });
        const ghost = document.getElementById('placement-ghost');
        if (!ghost) return;
        if (!this.pendingPlacement) {
          ghost.hidden = true;
          return;
        }
        ghost.hidden = false;
        const label = this.getPlacementLabel(this.pendingPlacement.type);
        const icon = this.getPlacementIcon(this.pendingPlacement.type);
        ghost.innerHTML = tablerIcon(icon, 16) + `<span>${escapeHtml(label)}</span>`;
        const hint = document.getElementById('status-hint');
        if (hint) {
          hint.textContent = `${I18N.t('placement.active')}: ${label} · ${I18N.t('placement.cancel')}`;
        }
      }

      updatePlacementGhost(e) {
        if (!this.pendingPlacement) return;
        const ghost = document.getElementById('placement-ghost');
        if (!ghost) return;
        ghost.hidden = false;
        const maxX = (window.innerWidth || 1920) - 180;
        const maxY = (window.innerHeight || 1080) - 60;
        ghost.style.left = `${Math.max(4, Math.min(maxX, (e.clientX || 0) + 16))}px`;
        ghost.style.top = `${Math.max(4, Math.min(maxY, (e.clientY || 0) + 16))}px`;
        if (typeof this.updatePlacementHover === 'function') this.updatePlacementHover(e);
      }

      _placementCanvasForEvent(e, canvas) {
        if (canvas) return canvas;
        if (e && e.target === this.gridCanvasRight) return this.gridCanvasRight;
        if (e && e.target && e.target.id === 'grid-canvas-right') return this.gridCanvasRight;
        if (e && typeof e.canvas !== 'undefined' && e.canvas) return e.canvas;
        return this.gridCanvas;
      }

      _placementRendererForCanvas(canvas) {
        return canvas === this.gridCanvasRight ? this.rendererRight : this.renderer;
      }

      _placementTabForRenderer(renderer) {
        return renderer === this.rendererRight ? (typeof this.getRightTab === 'function' ? this.getRightTab() : this.getActiveTab()) : (typeof this.getActiveTab === 'function' ? this.getActiveTab() : null);
      }

      _screenCoordsFromEvent(e, rect) {
        const r = rect || { left: 0, top: 0 };
        if (e && Number.isFinite(e.clientX)) return { x: e.clientX - r.left, y: e.clientY - r.top };
        if (e && Number.isFinite(e.x) && Number.isFinite(e.y) && !Number.isFinite(e.clientX)) {
          // allow {x,y} as screen coords
          return { x: e.x - (r.left || 0), y: e.y - (r.top || 0) };
        }
        if (e && Number.isFinite(e.screenX) && Number.isFinite(e.screenY)) return { x: e.screenX - r.left, y: e.screenY - r.top };
        if (e && Number.isFinite(e.offsetX) && Number.isFinite(e.offsetY)) return { x: e.offsetX, y: e.offsetY };
        return { x: 0, y: 0 };
      }

      updatePlacementHover(e, canvas, tab, renderer) {
        const targetCanvas = this._placementCanvasForEvent(e, canvas || (e && e.canvas));
        const targetRenderer = renderer || this._placementRendererForCanvas(targetCanvas);
        if (!this.pendingPlacement || !targetRenderer) {
          this.placementHover = null;
          if (targetRenderer) {
            targetRenderer.paletteDragGhost = null;
            targetRenderer._lastPaletteGhostKey = null;
            targetRenderer.placementPreview = null;
            targetRenderer.placementHover = null;
            try { targetRenderer.render(); } catch (_) {}
          }
          return this.placementHover;
        }
        const targetTab = tab || this._placementTabForRenderer(targetRenderer);
        const rect = (targetCanvas && typeof targetCanvas.getBoundingClientRect === 'function') ? targetCanvas.getBoundingClientRect() : { left: 0, top: 0, width: 1200, height: 800 };
        const coords = this._screenCoordsFromEvent(e, rect);
        let worldPos = null;
        try { worldPos = targetRenderer.screenToWorld(coords.x, coords.y); } catch (_) { worldPos = { x: coords.x, y: coords.y }; }
        if (!worldPos) worldPos = { x: coords.x, y: coords.y };

        let changed = false;
        try {
          changed = this.updatePaletteDragGhost(targetRenderer, targetTab, this.pendingPlacement.type, worldPos);
        } catch (_) { changed = false; }

        const ghost = targetRenderer.paletteDragGhost;
        let hx = null, hy = null;
        if (ghost && ghost.comp) { hx = ghost.comp.x; hy = ghost.comp.y; }
        else if (ghost && Array.isArray(ghost.comps) && ghost.comps.length) {
          try {
            const b = this.getComponentsBounds(ghost.comps);
            hx = b.minX;
            hy = b.minY;
          } catch (_) {
            hx = ghost.comps[0].x;
            hy = ghost.comps[0].y;
          }
        } else if (ghost && ghost.type === 'PROBE') { hx = ghost.x; hy = ghost.y; }
        else {
          hx = Math.round(worldPos.x / GRID_SIZE) * GRID_SIZE;
          hy = Math.round(worldPos.y / GRID_SIZE) * GRID_SIZE;
        }
        this.placementHover = { x: hx, y: hy };

        targetRenderer.placementPreview = ghost || null;
        targetRenderer.placementHover = this.placementHover;
        if (this.pendingPlacement) {
          try { targetRenderer.render(); } catch (_) {}
        }
        return this.placementHover;
      }

      clearPlacementHover(canvas, renderer) {
        const targetCanvas = canvas || this.gridCanvas;
        const targetRenderer = renderer || this._placementRendererForCanvas(targetCanvas);
        this.placementHover = null;
        if (targetRenderer) {
          targetRenderer.paletteDragGhost = null;
          targetRenderer._lastPaletteGhostKey = null;
          targetRenderer.placementPreview = null;
          targetRenderer.placementHover = null;
          try { targetRenderer.render(); } catch (_) {}
        }
        // also clear the other renderer to be safe
        [this.renderer, this.rendererRight].filter(Boolean).forEach((r) => {
          if (r !== targetRenderer) {
            r.paletteDragGhost = null;
            r._lastPaletteGhostKey = null;
            r.placementPreview = null;
            r.placementHover = null;
          }
        });
        return this.placementHover;
      }

      placePendingAt(screenX, screenY, canvas, renderer, getTab) {
        const pending = this.pendingPlacement;
        if (!pending) return;
        const tab = getTab && getTab();
        if (!tab) return;
        const placed = this.placePaletteItem(pending.type, screenX, screenY, tab, renderer, canvas);
        if (placed && this.pendingPlacement) this.cancelPlacement();
        if (placed) {
          const hint = document.getElementById('status-hint');
          if (hint) hint.textContent = `${this.getPlacementLabel(pending.type)} ${I18N.t('placement.placed')}`;
        }
      }

      initToolbarEvents() {
        document.getElementById('btn-mode-edit').addEventListener('click', () => {
          this.engine.setMode('edit');
          this.inspector.render(this.renderer.selectedCompId, this.renderer.selectedWireId);
        });

        document.getElementById('btn-mode-sim').addEventListener('click', () => {
          this.engine.setMode('sim');
          this.inspector.render(this.renderer.selectedCompId, this.renderer.selectedWireId);
        });

        const onToggleSimPlay = () => {
          if (this.analyzer?.isLoopPlaying) {
            this.analyzer.stopLoopAnimation();
          }
          if (!this.engine.running && this.analyzer?.playheadOffset !== null) {
            this.analyzer.playheadOffset = null;
            this.analyzer.updateLoopUi();
            this.analyzer.render();
          }
          this.engine.toggleRun();
        };

        document.getElementById('btn-sim-start').addEventListener('click', onToggleSimPlay);
        const btnAnaStart = document.getElementById('btn-analyzer-sim-start');
        if (btnAnaStart) btnAnaStart.addEventListener('click', onToggleSimPlay);

        const attachHoldRepeat = (btn, actionFn) => {
          if (!btn) return;
          let timeoutId = null;
          let intervalId = null;
          let handledByMouse = false;

          const stop = () => {
            if (timeoutId) { clearTimeout(timeoutId); timeoutId = null; }
            if (intervalId) { clearInterval(intervalId); intervalId = null; }
          };

          const start = (e) => {
            if (btn.disabled) return;
            if (e && e.type === 'mousedown' && e.button !== 0) return;
            stop();
            handledByMouse = true;
            actionFn();

            timeoutId = setTimeout(() => {
              intervalId = setInterval(() => {
                if (btn.disabled) {
                  stop();
                  return;
                }
                actionFn();
              }, 60);
            }, 350);
          };

          btn.addEventListener('mousedown', start);
          window.addEventListener('mouseup', () => {
            stop();
            if (typeof requestAnimationFrame === 'function') {
              requestAnimationFrame(() => { handledByMouse = false; });
            } else {
              handledByMouse = false;
            }
          });
          btn.addEventListener('mouseleave', stop);
          btn.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 1) start(e);
          }, { passive: true });
          window.addEventListener('touchend', () => {
            stop();
            if (typeof requestAnimationFrame === 'function') {
              requestAnimationFrame(() => { handledByMouse = false; });
            } else {
              handledByMouse = false;
            }
          });
          window.addEventListener('touchcancel', stop);

          btn.addEventListener('click', (e) => {
            if (btn.disabled) return;
            if (handledByMouse) {
              return;
            }
            actionFn();
          });
        };

        const onStepBack = () => {
          if (this.engine.mode === 'sim' && !this.engine.running) {
            if (this.analyzer && this.analyzer.playheadOffset !== null) {
              this.analyzer.stepPlayhead(-1);
            } else {
              this.engine.stepBackTick();
            }
          }
        };

        const onStepForward = () => {
          if (this.engine.mode === 'sim' && !this.engine.running) {
            if (this.analyzer && this.analyzer.playheadOffset !== null) {
              this.analyzer.stepPlayhead(1);
            } else {
              this.engine.stepTick();
            }
          }
        };

        const btnStepBack = document.getElementById('btn-sim-step-back');
        attachHoldRepeat(btnStepBack, onStepBack);
        const btnAnaStepBack = document.getElementById('btn-analyzer-sim-step-back');
        if (btnAnaStepBack) attachHoldRepeat(btnAnaStepBack, onStepBack);

        const btnStep = document.getElementById('btn-sim-step');
        attachHoldRepeat(btnStep, onStepForward);
        const btnAnaStep = document.getElementById('btn-analyzer-sim-step');
        if (btnAnaStep) attachHoldRepeat(btnAnaStep, onStepForward);

        document.getElementById('btn-sim-reset').addEventListener('click', () => {
          if (this.analyzer) {
            this.analyzer.playheadOffset = null;
            this.analyzer.updateLoopUi();
          }
          this.engine.reset();
        });

        const sliderFreq = document.getElementById('slider-freq');
        const labelFreq = document.getElementById('label-freq');
        const analyzerSliderFreq = document.getElementById('analyzer-slider-freq');
        const analyzerLabelFreq = document.getElementById('analyzer-label-freq');
        const analyzerSpeedBadge = document.getElementById('analyzer-speed-badge');

        const handleFreqChange = (raw, origin = null) => {
          const val = Math.max(1, Math.min(60, parseInt(raw, 10) || 10));
          const ms = Math.round(1000 / val);
          const fullText = `${val} Hz (${ms} ms)`;

          if (sliderFreq && origin !== 'top' && sliderFreq.value !== String(val)) sliderFreq.value = String(val);
          if (labelFreq && this._freqEditLabel !== labelFreq) labelFreq.textContent = fullText;

          if (analyzerSliderFreq && origin !== 'analyzer' && analyzerSliderFreq.value !== String(val)) analyzerSliderFreq.value = String(val);
          if (analyzerLabelFreq && this._freqEditLabel !== analyzerLabelFreq) analyzerLabelFreq.textContent = fullText;
          if (analyzerSpeedBadge) analyzerSpeedBadge.textContent = fullText;

          this.engine.setFrequency(val);
          const curGlobalDelay = Number.isFinite(this.globalGateDelay) ? this.globalGateDelay : 1;
          const delayFormatted = formatDelayWithHz(curGlobalDelay, val);
          const settingsDelayVal = document.getElementById('settings-global-delay-val');
          if (settingsDelayVal) settingsDelayVal.textContent = delayFormatted;
          if (typeof this.syncPaletteDelayUi === 'function') this.syncPaletteDelayUi();
          this.refreshInspector();
        };
        if (sliderFreq) {
          sliderFreq.addEventListener('input', (e) => handleFreqChange(e.target.value, 'top'));
          sliderFreq.addEventListener('change', (e) => handleFreqChange(e.target.value, 'top'));
          sliderFreq.addEventListener('wheel', (e) => {
            e.preventDefault();
            const step = e.deltaY < 0 ? 1 : -1;
            const current = parseInt(sliderFreq.value, 10) || 10;
            handleFreqChange(current + step, 'top');
          }, { passive: false });
        }
        if (analyzerSliderFreq) {
          analyzerSliderFreq.addEventListener('input', (e) => handleFreqChange(e.target.value, 'analyzer'));
          analyzerSliderFreq.addEventListener('change', (e) => handleFreqChange(e.target.value, 'analyzer'));
          analyzerSliderFreq.addEventListener('wheel', (e) => {
            e.preventDefault();
            const step = e.deltaY < 0 ? 1 : -1;
            const current = parseInt(analyzerSliderFreq.value, 10) || 10;
            handleFreqChange(current + step, 'analyzer');
          }, { passive: false });
        }
        handleFreqChange(this.engine.frequency || 10);
        this.applyFrequency = handleFreqChange;
        [labelFreq, analyzerLabelFreq].forEach((lbl) => {
          if (!lbl) return;
          lbl.addEventListener('click', () => this.beginFreqValueEdit(lbl));
          lbl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'F2') {
              e.preventDefault();
              this.beginFreqValueEdit(lbl);
            }
          });
        });

        const btnUndo = document.getElementById('btn-quick-undo');
        if (btnUndo) {
          btnUndo.addEventListener('click', () => this.undo());
        }

        const btnRedo = document.getElementById('btn-quick-redo');
        if (btnRedo) {
          btnRedo.addEventListener('click', () => this.redo());
        }

        const btnAutoRoute = document.getElementById('btn-auto-route');
        if (btnAutoRoute) {
          btnAutoRoute.addEventListener('click', () => this.autoAlign());
        }


        const hudNormBadge = document.getElementById('hud-norm-badge');
        if (hudNormBadge) {
          hudNormBadge.addEventListener('click', () => {
            const norms = ['DIN_40700', 'DIN_EN_60617', 'ANSI'];
            const curIdx = norms.indexOf(this.renderer.symbolStandard);
            const nextNorm = norms[(curIdx + 1) % norms.length];
            this.setSymbolStandard(nextNorm);
            this.saveSettings();
          });
        }

        const fileInput = document.getElementById('file-import-input');
        if (fileInput) {
          fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            this.handleFileImport(file);
            fileInput.value = '';
          });
        }

        document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
          this.setZoom(this.renderer.zoom * 1.15);
        });
        document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
          this.setZoom(this.renderer.zoom / 1.15);
        });
        document.getElementById('btn-zoom-reset')?.addEventListener('click', () => {
          const dpr = window.devicePixelRatio || 1;
          const cw = (this.gridCanvas ? this.gridCanvas.width / dpr : 1200);
          const ch = (this.gridCanvas ? this.gridCanvas.height / dpr : 800);
          this.renderer.panX = Math.round(cw / 2);
          this.renderer.panY = Math.round(ch / 2);
          this.setZoom(1.0);
        });
      }

      setZoom(newZoom, centerScreenX = null, centerScreenY = null) {
        const clamped = Math.max(0.2, Math.min(2.5, newZoom));
        const rect = this.gridCanvas.getBoundingClientRect();
        const sx = centerScreenX !== null ? centerScreenX : rect.width / 2;
        const sy = centerScreenY !== null ? centerScreenY : rect.height / 2;

        const worldBefore = this.renderer.screenToWorld(sx, sy);
        this.renderer.zoom = clamped;
        this.renderer.panX = sx - worldBefore.x * clamped;
        this.renderer.panY = sy - worldBefore.y * clamped;

        const btnZoomReset = document.getElementById('btn-zoom-reset');
        if (btnZoomReset) btnZoomReset.textContent = `${Math.round(clamped * 100)}%`;
        this.renderer.render();
        this.updateStatusBar();
      }

      ensurePaletteGhostOverlay() {
        if (typeof document === 'undefined') return null;
        if (this._paletteGhostOverlayEl) return this._paletteGhostOverlayEl;
        const el = document.createElement('canvas');
        el.id = 'palette-drag-ghost-overlay';
        el.style.position = 'fixed';
        el.style.left = '0px';
        el.style.top = '0px';
        el.style.willChange = 'transform';
        el.style.pointerEvents = 'none';
        el.style.zIndex = '99999';
        el.style.display = 'none';
        el.style.opacity = '0.78';
        if (document.body && typeof document.body.appendChild === 'function') {
          document.body.appendChild(el);
        }
        this._paletteGhostOverlayEl = el;
        return el;
      }

      renderPaletteOverlayGhost(type) {
        const el = this.ensurePaletteGhostOverlay();
        if (!el || !type || !this.renderer) return;
        const dpr = Math.min((typeof window !== 'undefined' ? window.devicePixelRatio : 1) || 1, 2);
        const zoom = Math.max(0.5, Math.min(1.5, this.renderer.zoom || 1));

        if (type === 'PROBE') {
          const cssW = 36;
          const cssH = 36;
          el.width = Math.round(cssW * dpr);
          el.height = Math.round(cssH * dpr);
          el.style.width = `${cssW}px`;
          el.style.height = `${cssH}px`;
          const ctx = el.getContext('2d');
          if (ctx) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, cssW, cssH);
            ctx.beginPath();
            ctx.arc(cssW / 2, cssH / 2, 7 * zoom, 0, Math.PI * 2);
            ctx.fillStyle = '#00b0ff';
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
          this._paletteOverlaySize = { w: cssW, h: cssH };
          return;
        }

        let comps = [];
        let links = [];
        if (type.startsWith('MODULE:')) {
          const mod = this.findCustomModule(type.slice(7));
          if (!mod) return;
          if (mod.kind === 'ic') {
            const ic = new Component('__overlay__', 'CUSTOM_IC', 0, 0, {
              label: mod.name,
              moduleId: mod.id,
              inputs: mod.inputs,
              outputs: mod.outputs,
              subcircuit: mod.subcircuit
            });
            ic.circuit = this.circuit;
            comps = [ic];
          } else {
            const parts = this.buildPaletteThumbParts(type);
            if (!parts) return;
            comps = parts.comps;
            links = parts.links;
            for (const c of comps) c.circuit = this.circuit;
          }
        } else {
          const actualType = (type === 'NEGATOR') ? 'NOT' : type;
          const c = new Component('__overlay__', actualType, 0, 0, this.getDefaultParamsForNewComponent(actualType));
          c.circuit = this.circuit;
          comps = [c];
        }

        const b = this.getComponentsBounds(comps);
        const pad = 22;
        const worldW = Math.max(40, (b.maxX - b.minX) + pad * 2);
        const worldH = Math.max(40, (b.maxY - b.minY) + pad * 2);
        const cssW = Math.ceil(worldW * zoom);
        const cssH = Math.ceil(worldH * zoom);
        el.width = Math.round(cssW * dpr);
        el.height = Math.round(cssH * dpr);
        el.style.width = `${cssW}px`;
        el.style.height = `${cssH}px`;

        const ctx = el.getContext('2d');
        if (ctx) {
          const ox = pad - b.minX;
          const oy = pad - b.minY;
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          if (typeof ctx.clearRect === 'function') ctx.clearRect(0, 0, el.width, el.height);
          ctx.setTransform(dpr * zoom, 0, 0, dpr * zoom, dpr * zoom * ox, dpr * zoom * oy);
          if (links.length > 0) {
            const pal = this.renderer.getThemePalette();
            ctx.save();
            ctx.strokeStyle = pal.wireLow || '#64748b';
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            for (const link of links) {
              const pts = this.renderer.computeWirePath(link.p1, link.p2, link.wp, 0);
              ctx.beginPath();
              pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
              ctx.stroke();
            }
            ctx.restore();
          }
          for (const c of comps) {
            this.renderer.drawSingleComponent(ctx, c);
          }
        }
        this._paletteOverlaySize = { w: cssW, h: cssH };
      }

      positionPaletteOverlayGhost(clientX, clientY) {
        const el = this._paletteGhostOverlayEl;
        if (!el || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return;
        const sz = this._paletteOverlaySize || { w: 80, h: 80 };
        const tx = Math.round(clientX - sz.w / 2);
        const ty = Math.round(clientY - sz.h / 2);
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        if (el.style.display !== 'block') el.style.display = 'block';
      }

      startPaletteDrag(e, type) {
        this._paletteDragType = type;
        this._paletteGhostCache = null;
        if (type && GATE_DELAY_TYPES[type] && typeof document !== 'undefined') {
          const sel = document.getElementById('palette-delay-type');
          if (sel) {
            sel.value = type;
            if (typeof this.syncPaletteDelayUi === 'function') this.syncPaletteDelayUi();
          }
        }
        this.renderPaletteOverlayGhost(type);
        if (e && Number.isFinite(e.clientX) && Number.isFinite(e.clientY) && (e.clientX !== 0 || e.clientY !== 0)) {
          this.positionPaletteOverlayGhost(e.clientX, e.clientY);
        }
        if (e && e.dataTransfer) {
          e.dataTransfer.setData('text/plain', type);
          e.dataTransfer.effectAllowed = 'copy';
          if (typeof e.dataTransfer.setDragImage === 'function') {
            if (!this._blankDragImg && typeof Image !== 'undefined') {
              const img = new Image();
              img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
              this._blankDragImg = img;
            }
            if (this._blankDragImg) {
              try { e.dataTransfer.setDragImage(this._blankDragImg, 0, 0); } catch (_) {}
            }
          }
        }
      }

      _getPaletteCanvasTargetAt(clientX, clientY) {
        const checkCanvas = (canvas, getTab, getRenderer) => {
          if (!canvas || typeof canvas.getBoundingClientRect !== 'function') return null;
          const r = canvas.getBoundingClientRect();
          const right = r.right !== undefined ? r.right : (r.left + r.width);
          const bottom = r.bottom !== undefined ? r.bottom : (r.top + r.height);
          if (r.width > 0 && r.height > 0 && clientX >= r.left && clientX <= right && clientY >= r.top && clientY <= bottom) {
            return { canvas, rect: r, tab: getTab(), renderer: getRenderer() };
          }
          return null;
        };
        const left = checkCanvas(this.gridCanvas, () => this.getActiveTab(), () => this.renderer);
        if (left) return left;
        if (this.splitScreenMode && this.gridCanvasRight) {
          return checkCanvas(this.gridCanvasRight, () => this.getRightTab(), () => this.rendererRight);
        }
        return null;
      }

      _schedulePaletteDragFrame(clientX, clientY) {
        this._pendingPaletteDragCoords = { clientX, clientY };
        if (this._paletteDragRafId) return;
        const runFrame = () => {
          this._paletteDragRafId = null;
          const coords = this._pendingPaletteDragCoords;
          const type = this._paletteDragType;
          if (!coords || !type) return;
          const target = this._getPaletteCanvasTargetAt(coords.clientX, coords.clientY);
          if (target && target.tab && target.renderer) {
            if (this._paletteGhostOverlayEl) this._paletteGhostOverlayEl.style.display = 'none';
            const otherRend = (target.renderer === this.renderer) ? this.rendererRight : this.renderer;
            if (otherRend && otherRend.paletteDragGhost) {
              otherRend.paletteDragGhost = null;
              otherRend._lastPaletteGhostKey = null;
              otherRend.render();
            }
            const worldPos = target.renderer.screenToWorld(coords.clientX - target.rect.left, coords.clientY - target.rect.top);
            if (this.updatePaletteDragGhost(target.renderer, target.tab, type, worldPos)) {
              target.renderer.render();
            }
          } else {
            if (this.renderer && this.renderer.paletteDragGhost) {
              this.renderer.paletteDragGhost = null;
              this.renderer._lastPaletteGhostKey = null;
              this.renderer.render();
            }
            if (this.rendererRight && this.rendererRight.paletteDragGhost) {
              this.rendererRight.paletteDragGhost = null;
              this.rendererRight._lastPaletteGhostKey = null;
              this.rendererRight.render();
            }
            if (this.updateQuickPaletteDropHint(coords.clientX, coords.clientY) >= 0) {
              if (this._paletteGhostOverlayEl) this._paletteGhostOverlayEl.style.display = 'none';
            } else {
              this.positionPaletteOverlayGhost(coords.clientX, coords.clientY);
            }
          }
        };
        if (typeof requestAnimationFrame === 'function') {
          this._paletteDragRafId = requestAnimationFrame(runFrame);
        } else {
          runFrame();
        }
      }

      bindPaletteItemDrag(item) {
        if (!item) return;
        item.addEventListener('mousedown', (e) => {
          if (e.target && typeof e.target.closest === 'function' && e.target.closest(PALETTE_ITEM_CONTROLS)) return;
          const type = item.dataset && item.dataset.type;
          if (type && GATE_DELAY_TYPES[type] && typeof document !== 'undefined') {
            const sel = document.getElementById('palette-delay-type');
            if (sel) {
              sel.value = type;
              if (typeof this.syncPaletteDelayUi === 'function') this.syncPaletteDelayUi();
            }
          }
          if (e.button !== 0) return;
          if (typeof e.preventDefault === 'function') e.preventDefault();
          if (type) {
            this._mousePaletteDrag = {
              type,
              startX: e.clientX,
              startY: e.clientY,
              clientX: e.clientX,
              clientY: e.clientY,
              started: false,
              fromQuick: Boolean(item.classList && item.classList.contains('quick-item'))
            };
          }
        });
        item.addEventListener('dragstart', (e) => {
          this.startPaletteDrag(e, item.dataset.type);
        });
        item.addEventListener('dragend', () => this.clearPaletteDragGhost());
      }

      clearPaletteDragGhost() {
        this.clearQuickPaletteDropHint();
        this._paletteDragType = null;
        this._paletteGhostCache = null;
        this._mousePaletteDrag = null;
        this._pendingPaletteDragCoords = null;
        if (this._paletteDragRafId && typeof cancelAnimationFrame === 'function') {
          cancelAnimationFrame(this._paletteDragRafId);
        }
        this._paletteDragRafId = null;
        if (this._paletteGhostOverlayEl) {
          this._paletteGhostOverlayEl.style.display = 'none';
        }
        const hadLeft = Boolean(this.renderer && this.renderer.paletteDragGhost);
        const hadRight = Boolean(this.rendererRight && this.rendererRight.paletteDragGhost);
        if (this.renderer) { this.renderer.paletteDragGhost = null; this.renderer._lastPaletteGhostKey = null; }
        if (this.rendererRight) { this.rendererRight.paletteDragGhost = null; this.rendererRight._lastPaletteGhostKey = null; }
        if (hadLeft && this.renderer) this.renderer.render();
        if (hadRight && this.rendererRight) this.rendererRight.render();
      }

      updatePaletteDragGhost(renderer, tab, type, worldPos) {
        if (!renderer || !tab || !type || !worldPos) return false;
        if (type === 'PROBE') {
          const hitWire = renderer.findWireAt(worldPos.x, worldPos.y, 25);
          const rx = Math.round(worldPos.x);
          const ry = Math.round(worldPos.y);
          const key = `PROBE:${rx},${ry}:${hitWire ? 1 : 0}`;
          const changed = renderer._lastPaletteGhostKey !== key;
          renderer._lastPaletteGhostKey = key;
          renderer.paletteDragGhost = {
            type: 'PROBE',
            x: worldPos.x,
            y: worldPos.y,
            snapHint: hitWire ? { x: worldPos.x, y: worldPos.y } : null
          };
          return changed;
        }
        if (type.startsWith('MODULE:')) {
          const mod = this.findCustomModule(type.slice(7));
          if (!mod) return false;
          if (mod.kind === 'ic') {
            const gx = Math.round(worldPos.x / GRID_SIZE) * GRID_SIZE;
            const gy = Math.round(worldPos.y / GRID_SIZE) * GRID_SIZE;
            if (!this._paletteGhostCache || this._paletteGhostCache.type !== type) {
              const comp = new Component('__ghost__', 'CUSTOM_IC', gx, gy, {
                label: mod.name,
                moduleId: mod.id,
                inputs: mod.inputs,
                outputs: mod.outputs,
                subcircuit: mod.subcircuit
              });
              comp.circuit = tab.circuit;
              this._paletteGhostCache = { type, comp };
            }
            const comp = this._paletteGhostCache.comp;
            comp.x = Math.round((gx - comp.width / 2) / GRID_SIZE) * GRID_SIZE;
            comp.y = Math.round((gy - comp.height / 2) / GRID_SIZE) * GRID_SIZE;
            const key = `${type}:${comp.x},${comp.y}`;
            const changed = renderer._lastPaletteGhostKey !== key;
            renderer._lastPaletteGhostKey = key;
            renderer.paletteDragGhost = { type, comp };
            return changed;
          }
          if (!this._paletteGhostCache || this._paletteGhostCache.type !== type) {
            const parts = this.buildPaletteThumbParts(type);
            if (!parts) return false;
            const b = this.getComponentsBounds(parts.comps);
            for (const c of parts.comps) {
              c._baseX = c.x;
              c._baseY = c.y;
              c.circuit = tab.circuit;
            }
            for (const link of parts.links) {
              link._baseP1 = { x: link.p1.x, y: link.p1.y };
              link._baseP2 = { x: link.p2.x, y: link.p2.y };
              link._baseWp = Array.isArray(link.wp) ? link.wp.map(p => ({ x: p.x, y: p.y })) : null;
            }
            this._paletteGhostCache = { type, parts, b };
          }
          const { parts, b } = this._paletteGhostCache;
          const ox = Math.round((worldPos.x - (b.minX + b.maxX) / 2) / GRID_SIZE) * GRID_SIZE;
          const oy = Math.round((worldPos.y - (b.minY + b.maxY) / 2) / GRID_SIZE) * GRID_SIZE;
          const key = `${type}:${ox},${oy}`;
          const changed = renderer._lastPaletteGhostKey !== key;
          if (changed) {
            renderer._lastPaletteGhostKey = key;
            for (const c of parts.comps) {
              c.x = c._baseX + ox;
              c.y = c._baseY + oy;
            }
            for (const link of parts.links) {
              link.p1 = { x: link._baseP1.x + ox, y: link._baseP1.y + oy };
              link.p2 = { x: link._baseP2.x + ox, y: link._baseP2.y + oy };
              if (link._baseWp) {
                link.wp = link._baseWp.map(p => ({ x: p.x + ox, y: p.y + oy }));
              }
            }
          }
          renderer.paletteDragGhost = { type, comps: parts.comps, links: parts.links };
          return changed;
        }
        const actualType = (type === 'NEGATOR') ? 'NOT' : type;
        if (!this._paletteGhostCache || this._paletteGhostCache.type !== actualType) {
          const comp = new Component('__ghost__', actualType, 0, 0, this.getDefaultParamsForNewComponent(actualType));
          comp.circuit = tab.circuit;
          this._paletteGhostCache = { type: actualType, comp };
        }
        const comp = this._paletteGhostCache.comp;
        comp.x = Math.round((worldPos.x - comp.width / 2) / GRID_SIZE) * GRID_SIZE;
        comp.y = Math.round((worldPos.y - comp.height / 2) / GRID_SIZE) * GRID_SIZE;
        let snapHint = null;
        if (actualType === 'NOT') {
          const pinHit = renderer.findPinAt(worldPos.x, worldPos.y, 24);
          if (pinHit) snapHint = { x: pinHit.x, y: pinHit.y };
        }
        const key = `${actualType}:${comp.x},${comp.y}:${snapHint ? `${snapHint.x},${snapHint.y}` : ''}`;
        const changed = renderer._lastPaletteGhostKey !== key;
        renderer._lastPaletteGhostKey = key;
        renderer.paletteDragGhost = { type: actualType, comp, snapHint };
        return changed;
      }

      initPaletteEvents() {
        if (!this._blankDragImg && typeof Image !== 'undefined') {
          const img = new Image();
          img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
          this._blankDragImg = img;
        }
        if (!this._paletteDragEndBound && typeof window !== 'undefined') {
          this._paletteDragEndBound = true;
          window.addEventListener('mousemove', (e) => {
            const md = this._mousePaletteDrag;
            if (!md) return;
            md.clientX = e.clientX;
            md.clientY = e.clientY;
            if (!md.started) {
              if (Math.hypot(e.clientX - md.startX, e.clientY - md.startY) < 5) return;
              md.started = true;
              this.startPaletteDrag({ clientX: e.clientX, clientY: e.clientY }, md.type);
            }
            this._schedulePaletteDragFrame(e.clientX, e.clientY);
          });
          window.addEventListener('mouseup', (e) => {
            const md = this._mousePaletteDrag;
            if (!md) return;
            this._mousePaletteDrag = null;
            if (!md.started) return;
            if (this.dropOnQuickPalette(md, e.clientX, e.clientY)) {
              this.clearPaletteDragGhost();
              return;
            }
            const target = this._getPaletteCanvasTargetAt(e.clientX, e.clientY);
            const dragType = md.type;
            this.clearPaletteDragGhost();
            if (target && target.tab && target.renderer) {
              this.dropPaletteTypeAt(target.canvas, () => target.tab, () => target.renderer, dragType, e.clientX, e.clientY);
            }
          });
          window.addEventListener('blur', () => {
            if (this._mousePaletteDrag || this._paletteDragType) this.clearPaletteDragGhost();
          });
          window.addEventListener('dragover', (e) => {
            if (!this._paletteDragType) return;
            const target = e.target;
            const onCanvas = target === this.gridCanvas || target === this.gridCanvasRight;
            if (onCanvas) {
              if (this._paletteGhostOverlayEl) this._paletteGhostOverlayEl.style.display = 'none';
            } else {
              if (typeof e.preventDefault === 'function') e.preventDefault();
              if (this.renderer && this.renderer.paletteDragGhost) {
                this.renderer.paletteDragGhost = null;
                this.renderer._lastPaletteGhostKey = null;
                this.renderer.render();
              }
              if (this.rendererRight && this.rendererRight.paletteDragGhost) {
                this.rendererRight.paletteDragGhost = null;
                this.rendererRight._lastPaletteGhostKey = null;
                this.rendererRight.render();
              }
              this.positionPaletteOverlayGhost(e.clientX, e.clientY);
            }
          });
          window.addEventListener('drop', (e) => {
            if (this._paletteDragType && e.target !== this.gridCanvas && e.target !== this.gridCanvasRight) {
              this.clearPaletteDragGhost();
            }
          });
          window.addEventListener('dragend', () => this.clearPaletteDragGhost());
        }
        const items = document.querySelectorAll('.palette-item');
        items.forEach((item) => this.bindPaletteItemActions(item));

        this.attachPaletteDrop(this.gridCanvas, () => this.getActiveTab(), () => this.renderer);
      }

      /** Click arms placement, double-click places at the view centre; bound once per palette entry. */
      bindPaletteItemActions(item) {
        if (!item || !item.dataset || item.dataset.paletteBound === '1') return;
        item.dataset.paletteBound = '1';
        this.bindPaletteItemDrag(item);
        const isControl = (e) => Boolean(e && e.target && typeof e.target.closest === 'function' && e.target.closest(PALETTE_ITEM_CONTROLS));
        item.addEventListener('click', (e) => {
          if (isControl(e)) return;
          const type = item.dataset.type;
          if (!type) return;
          const inLibrary = typeof item.closest === 'function' && Boolean(item.closest('#more-gates-modal'));
          if (inLibrary && this._quickAddMode) {
            this.addQuickPaletteType(type);
            return;
          }
          this.armPlacement(type);
          if (inLibrary) this.closeMoreGatesDialog();
        });

        item.addEventListener('dblclick', (e) => {
          if (isControl(e)) return;
          const type = item.dataset.type;
          if (!type) return;
          if (this._quickAddMode && typeof item.closest === 'function' && item.closest('#more-gates-modal')) return;
          this.cancelPlacement();
          if (typeof item.closest === 'function' && item.closest('#more-gates-modal')) this.closeMoreGatesDialog();
          if (type.startsWith('MODULE:')) {
            const rect = this.gridCanvas.getBoundingClientRect();
            const center = this.renderer.screenToWorld(rect.width / 2, rect.height / 2);
            const tab = this.getActiveTab();
            if (tab) this.pushHistory(tab);
            if (this.placeCustomModule(this.circuit, this.renderer, type.slice(7), center.x, center.y)) {
              this.renderer.render();
              this.refreshAll();
            }
            return;
          }
          if (type === 'PROBE') {
            let targetWire = null;
            if (this.renderer.selectedWireId) {
              targetWire = this.circuit.wires.find(w => w.id === this.renderer.selectedWireId);
            } else if (this.circuit.wires.length > 0) {
              targetWire = this.circuit.wires[0];
            }
            if (targetWire) {
              const probe = this.circuit.addProbe(targetWire.id, this.getDefaultParamsForNewComponent('PROBE'));
              if (probe) {
                this.selectItem(null, null, probe.id);
                this.highlightInspector();
                this.refreshAll();
              }
            } else {
              this.showToast('📍 Erstelle zuerst eine Leitung oder ziehe den Messpunkt auf eine Leitung.');
            }
            return;
          }
          if (type === 'NEGATOR') {
            if (this.renderer.selectedCompId) {
              const comp = this.circuit.getComponent(this.renderer.selectedCompId);
              if (comp) {
                comp.params.invertedOutput = !comp.params.invertedOutput;
                this.circuit.syncImmediateWireLevels();
                this.inspector.render(comp.id, null);
                this.refreshAll();
                this.showToast(`○ Ausgang von ${comp.params.label || comp.type} ${comp.params.invertedOutput ? 'negiert (○)' : 'normal'}`);
                return;
              }
            }
            const rect = this.gridCanvas.getBoundingClientRect();
            const centerWorld = this.renderer.screenToWorld(rect.width / 2 - 40, rect.height / 2 - 20);
            const comp = this.circuit.addComponent('NOT', centerWorld.x, centerWorld.y, this.getDefaultParamsForNewComponent('NOT'));
            this.selectItem(comp.id, null);
            this.highlightInspector();
            this.refreshAll();
            this.showToast('○ Invertierer platziert. Ziehe den Negator auf einen Pin zum Invertieren.');
            return;
          }
          const rect = this.gridCanvas.getBoundingClientRect();
          const centerWorld = this.renderer.screenToWorld(rect.width / 2 - 40, rect.height / 2 - 30);
          const customParams = this.getDefaultParamsForNewComponent(type);
          const comp = this.circuit.addComponent(type, centerWorld.x, centerWorld.y, customParams);
          this.selectItem(comp.id, null);
          this.highlightInspector();
          this.refreshAll();
        });
      }

      attachPaletteDrop(canvas, getTargetTab, getRenderer) {
        if (!canvas) return;
        canvas.addEventListener('dragover', (e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'copy';
          if (this._paletteGhostOverlayEl) this._paletteGhostOverlayEl.style.display = 'none';
          const tab = getTargetTab();
          const renderer = getRenderer();
          const type = this._paletteDragType || (e.dataTransfer && typeof e.dataTransfer.getData === 'function' ? e.dataTransfer.getData('text/plain') : '');
          if (tab && renderer && type) {
            const rect = canvas.getBoundingClientRect();
            const worldPos = renderer.screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
            if (this.updatePaletteDragGhost(renderer, tab, type, worldPos)) {
              renderer.render();
            }
          }
        });

        canvas.addEventListener('dragleave', () => {
          const renderer = getRenderer();
          if (renderer && renderer.paletteDragGhost) {
            renderer.paletteDragGhost = null;
            renderer._lastPaletteGhostKey = null;
            renderer.render();
          }
        });

        canvas.addEventListener('drop', (e) => {
          e.preventDefault();
          const type = (e.dataTransfer && typeof e.dataTransfer.getData === 'function' ? e.dataTransfer.getData('text/plain') : '') || this._paletteDragType;
          this.clearPaletteDragGhost();
          if (!type) return;
          this.dropPaletteTypeAt(canvas, getTargetTab, getRenderer, type, e.clientX, e.clientY);
        });
      }

      dropPaletteTypeAt(canvas, getTargetTab, getRenderer, type, clientX, clientY) {
          const tab = getTargetTab();
          const renderer = getRenderer();
          if (!tab || !renderer || !type) return;
          if (this.splitScreenMode) {
            this.setActivePane(renderer === this.rendererRight ? 'right' : 'left');
          }

          const rect = canvas.getBoundingClientRect();
          this.placePaletteItem(type, clientX - rect.left, clientY - rect.top, tab, renderer, canvas);
      }

      placePaletteItem(type, screenX, screenY, tab, renderer, canvas) {
          if (!tab || !renderer || !type) return;
          const worldPos = renderer.screenToWorld(screenX, screenY);

          const finalizeDrop = () => {
            if (tab !== this.getActiveTab()) {
              this.commitHistory(tab);
              this.saveTabsToStorage();
            }
            if (renderer !== this.renderer) {
              renderer.render();
            }
            this.refreshAll();
          };

          if (type === 'PROBE') {
            const hitWire = renderer.findWireAt(worldPos.x, worldPos.y, 25);
            let targetWire = hitWire;
            if (!targetWire) {
              let minDistSq = 50 * 50;
              for (const w of tab.circuit.wires) {
                const pts = renderer.getWirePolyline(w);
                for (let i = 0; i < pts.length - 1; i++) {
                  const dSq = renderer.distToSegmentSq(worldPos.x, worldPos.y, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y);
                  if (dSq < minDistSq) {
                    minDistSq = dSq;
                    targetWire = w;
                  }
                }
              }
            }
            if (targetWire) {
              const pts = renderer.getWirePolyline(targetWire);
              const ratio = renderer.getProjectedRatioOnPolyline(pts, worldPos);
              const probeIdx = tab.circuit.getProbes().length;
              const params = {
                name: `CH${probeIdx + 1}`,
                color: PROBE_PALETTE[probeIdx % PROBE_PALETTE.length],
                offsetRatio: ratio
              };
              const probe = tab.circuit.addProbe(targetWire.id, params);
              if (probe) {
                renderer.selectedProbeId = probe.id;
                finalizeDrop();
                return true;
              }
              return false;
            }
            this.showToast('📍 Ziehe den Messpunkt direkt auf eine Leitung.');
            return false;
          }

          if (type === 'NOT' || type === 'NEGATOR') {
            const pinHit = renderer.findPinAt(worldPos.x, worldPos.y, 24);
            if (pinHit) {
              const comp = tab.circuit.getComponent(pinHit.compId);
              if (comp) {
                if (pinHit.isOutput) {
                  comp.params.invertedOutput = !comp.params.invertedOutput;
                  comp.compute();
                  comp.commit(true);
                  this.showToast(`○ Ausgang ${pinHit.name || 'Y'} von ${comp.params.label || comp.type} ${comp.params.invertedOutput ? 'negiert (○)' : 'normal'}`);
                } else {
                  if (!Array.isArray(comp.params.invertedInputs)) {
                    comp.params.invertedInputs = new Array(comp.inputs.length).fill(false);
                  }
                  comp.params.invertedInputs[pinHit.pinIndex] = !comp.params.invertedInputs[pinHit.pinIndex];
                  this.showToast(`○ Eingang ${pinHit.name || ('X' + (pinHit.pinIndex + 1))} von ${comp.params.label || comp.type} ${comp.params.invertedInputs[pinHit.pinIndex] ? 'negiert (○)' : 'normal'}`);
                }
                tab.circuit.syncImmediateWireLevels();
                finalizeDrop();
                return true;
              }
            }

            const hitWire = renderer.findWireAt(worldPos.x, worldPos.y, 18);
            if (hitWire) {
              const notX = Math.round((worldPos.x - 20) / GRID_SIZE) * GRID_SIZE;
              const notY = Math.round((worldPos.y - 20) / GRID_SIZE) * GRID_SIZE;
              const res = tab.circuit.inlineGateIntoWire(hitWire, 'NOT', notX, notY, this.getDefaultParamsForNewComponent('NOT'));
              if (res && res.gate) {
                if (canvas === this.gridCanvas) {
                  this.selectItem(res.gate.id, null);
                  this.highlightInspector();
                }
                if (renderer === this.renderer) {
                  this.cleanWireWaypoints(res.wireIn);
                  this.cleanWireWaypoints(res.wireOut);
                }
                finalizeDrop();
                this.showToast('Invertierer (NOT-Gatter) in Leitung eingefügt');
                return true;
              }
            }

            const notX = Math.round((worldPos.x - 20) / GRID_SIZE) * GRID_SIZE;
            const notY = Math.round((worldPos.y - 20) / GRID_SIZE) * GRID_SIZE;
            const comp = tab.circuit.addComponent(
              'NOT',
              notX,
              notY,
              this.getDefaultParamsForNewComponent('NOT')
            );
            if (comp) {
              const snapped = this.snapOpenWiresToComponent(comp, 28, tab.circuit, renderer);
              this.formatConnectorsInModules([comp.id], tab.circuit, renderer);
              if (snapped > 0) {
                this.showToast(snapped === 1 ? '1 offene Leitung eingerastet' : `${snapped} offene Leitungen eingerastet`);
              } else {
                this.showToast('○ Invertierer (NOT-Gatter) platziert.');
              }
              if (canvas === this.gridCanvas) {
                this.selectItem(comp.id, null);
                this.highlightInspector();
              }
            }
            finalizeDrop();
            return true;
          }

          if (type.startsWith('MODULE:')) {
            const placed = this.placeCustomModule(tab.circuit, renderer, type.slice(7), worldPos.x, worldPos.y);
            if (placed) {
              finalizeDrop();
              return true;
            }
            return false;
          }

          const customParams = this.getDefaultParamsForNewComponent(type);
          const comp = tab.circuit.addComponent(
            type,
            worldPos.x,
            worldPos.y,
            customParams
          );
          if (comp) {
            comp.x = Math.max(-5000, Math.min(5000 - (comp.width || 80), Math.round((worldPos.x - comp.width / 2) / GRID_SIZE) * GRID_SIZE));
            comp.y = Math.max(-5000, Math.min(5000 - (comp.height || 40), Math.round((worldPos.y - comp.height / 2) / GRID_SIZE) * GRID_SIZE));
            const snapped = this.snapOpenWiresToComponent(comp, 28, tab.circuit, renderer);
            this.formatConnectorsInModules([comp.id], tab.circuit, renderer);
            if (snapped > 0) {
              this.showToast(snapped === 1 ? '1 offene Leitung eingerastet' : `${snapped} offene Leitungen eingerastet`);
            }
          }
          if (canvas === this.gridCanvas && comp) {
            this.selectItem(comp.id, null);
            this.highlightInspector();
          }
          finalizeDrop();
          return !!comp;
      }

      snapOpenWiresToComponent(comp, snapRadius = 28, targetCircuit = this.circuit, targetRenderer = null) {
        if (!comp || !targetCircuit) return 0;
        const rend = targetRenderer || (targetCircuit === this.circuit ? this.renderer : this.rendererRight);
        const count = targetCircuit.snapOpenWiresToComponent(comp, snapRadius);
        if (count > 0) {
          const snappedIds = Array.isArray(targetCircuit._lastSnappedWireIds) && targetCircuit._lastSnappedWireIds.length > 0
            ? targetCircuit._lastSnappedWireIds
            : targetCircuit.wires.filter(w => w.toCompId === comp.id || w.fromCompId === comp.id).map(w => w.id);
          if (this.smartWires && rend) {
            this.routeWires(snappedIds, { circuit: targetCircuit, renderer: rend, forceBranches: true });
            if (targetCircuit === this.circuit) this.deconflictWireChannels();
          } else if (targetCircuit === this.circuit) {
            for (const wid of snappedIds) {
              const w = targetCircuit.getWire(wid);
              if (w) this.cleanWireWaypoints(w);
            }
          }
        }
        return count;
      }

      mergeOpenWireTermini(snapRadius = 16) {
        if (!this.circuit) return 0;
        const count = this.circuit.mergeOpenWireTermini(snapRadius);
        if (count > 0) {
          for (const w of this.circuit.wires) {
            this.cleanWireWaypoints(w);
          }
          this.circuit.syncImmediateWireLevels();
          this.refreshAll();
        }
        return count;
      }

      getDefaultParamsForNewComponent(type) {
        if (type === 'PROBE') {
          const probeIdx = this.circuit.getProbes().length;
          return {
            name: `CH${probeIdx + 1}`,
            color: PROBE_PALETTE[probeIdx % PROBE_PALETTE.length]
          };
        }
        if (GATE_DELAY_TYPES[type]) {
          return { delay: null };
        }
        return {};
      }

      initCanvasEvents() {
        const canvas = this.gridCanvas;

        canvas.addEventListener('mousedown', (e) => {
          if (this.splitScreenMode && this.activePane !== 'left') {
            this.setActivePane('left');
          }
          this.hideContextMenu();
          if (this._layoutAnim) this.finishLayoutAnimation();

          const rect = canvas.getBoundingClientRect();
          const sx = e.clientX - rect.left;
          const sy = e.clientY - rect.top;
          const world = this.renderer.screenToWorld(sx, sy);

          if (e.button === 1 || (e.button === 0 && this.spacePressed)) {
            e.preventDefault();
            this.isPanning = true;
            this._spacePanned = true;
            this.panStartScreen = { x: e.clientX, y: e.clientY };
            this.panOrigin = { x: this.renderer.panX, y: this.renderer.panY };
            canvas.style.cursor = 'grabbing';
            return;
          }

          if (e.button !== 0) return; // Right-click handled by contextmenu listener

          if (this.moreGatesMode) {
            e.preventDefault();
            e.stopPropagation();
            this.moreGatesMode = false;
            [this.gridCanvas, this.gridCanvasRight].filter(Boolean).forEach((c) => c.classList.remove('more-gates-mode'));
            this.openMoreGatesDialog();
            return;
          }

          if (this.pendingPlacement && !this.spacePressed) {
            e.preventDefault();
            e.stopPropagation();
            this.placePendingAt(sx, sy, canvas, this.renderer, () => this.getActiveTab());
            return;
          }

          if (e.altKey) {
            const pinHit = this.renderer.findPinAt(world.x, world.y, 10);
            if (pinHit) {
              const comp = this.circuit.getComponent(pinHit.compId);
              if (comp && (this.renderer.isGate(comp.type) || (pinHit.isOutput ? comp.outputs.length > 0 : comp.inputs.length > 0))) {
                if (pinHit.isOutput) {
                  comp.params.invertedOutput = !comp.params.invertedOutput;
                } else {
                  if (!Array.isArray(comp.params.invertedInputs)) {
                    comp.params.invertedInputs = new Array(comp.inputs.length).fill(false);
                  }
                  comp.params.invertedInputs[pinHit.pinIndex] = !comp.params.invertedInputs[pinHit.pinIndex];
                }
                comp.compute();
                comp.commit(true);
                this.triggerEditPropagation(this.circuit);
                this.inspector.render(comp.id, null);
                this.refreshAll();
                return;
              }
            }
          }

          const hitProbe = this.renderer.findProbeAt(world.x, world.y);
          if (hitProbe) {
            const wasSelected = this.renderer.selectedProbeId === hitProbe.id;
            const inBadge = Boolean(this.renderer.findProbeBadgeAt(world.x, world.y));
            this._probeClickPending = { probeId: hitProbe.id, wasSelected, inBadge, clientX: e.clientX || 0, clientY: e.clientY || 0 };
            this.selectItem(null, null, hitProbe.id);
            this.highlightInspector();
            this.draggingProbe = hitProbe.compId ? null : hitProbe;
            return;
          }

          if (this.renderer.activeWireDrag) {
            const drag = this.renderer.activeWireDrag;
            const selfPin = drag.compId ? this.renderer.findPinAt(world.x, world.y, 12) : null;
            if (selfPin && selfPin.compId === drag.compId && Boolean(selfPin.isOutput) === Boolean(drag.isOutput) && selfPin.pinIndex === drag.pinIndex) {
              this.renderer.activeWireDrag = null;
              this.renderer.hoveredPin = null;
              canvas.style.cursor = 'default';
              this.renderer.render();
              return;
            }
            const hitPin = this.resolveActiveWireDragPin(world.x, world.y, drag, 20);
            if (hitPin) {
              this.finishActiveWireAtPoint({ x: hitPin.x, y: hitPin.y }, null, hitPin);
              return;
            }



            const snapX = Math.round(world.x / GRID_SIZE) * GRID_SIZE;
            const snapY = Math.round(world.y / GRID_SIZE) * GRID_SIZE;
            const wps = this.renderer.activeWireDrag.waypoints;
            const lastPt = wps && wps.length > 0 ? wps[wps.length - 1] : { x: this.renderer.activeWireDrag.startX, y: this.renderer.activeWireDrag.startY };
            if (Math.hypot(snapX - lastPt.x, snapY - lastPt.y) < 5) {
              this.finishActiveWireAtPoint({ x: snapX, y: snapY });
              return;
            }

            this.renderer.activeWireDrag.waypoints.push({ x: snapX, y: snapY });
            if (e.shiftKey && this.allowDiagonalWires !== false) {
              this.renderer.activeWireDrag.style = 'diagonal';
            }
            this.renderer.render();
            return;
          }

          const hitCompDirect = this.renderer.findComponentAt(world.x, world.y);
          // Only start wire drag from pin if clicked directly on pin radius (~8px)
          const rawPin = this.renderer.findPinAt(world.x, world.y, 8);
          // An input pin with an existing wire is occupied: clicking it must drag the gate safely rather than tearing off wires
          const isOccupiedInput = rawPin && !rawPin.isOutput && Boolean(this.circuit.getWireToInput(rawPin.compId, rawPin.pinIndex));
          // If clicked well inside the component body, prioritize dragging the component
          const isWellInsideBody = hitCompDirect && (
            world.x >= hitCompDirect.x + 8 && world.x <= hitCompDirect.x + hitCompDirect.width - 8 &&
            world.y >= hitCompDirect.y + 8 && world.y <= hitCompDirect.y + hitCompDirect.height - 8
          );
          const hitPin = (rawPin && !isOccupiedInput && !isWellInsideBody) ? rawPin : null;
          if (hitPin) {
            this.renderer.activeWireDrag = {
              compId: hitPin.compId,
              isOutput: hitPin.isOutput,
              pinIndex: hitPin.pinIndex,
              startX: hitPin.x,
              startY: hitPin.y,
              waypoints: [],
              currX: world.x,
              currY: world.y,
              style: (e.shiftKey && this.allowDiagonalWires !== false) ? 'diagonal' : null
            };
            this.isMouseDraggingWire = true;
            this.renderer.render();
            return;
          }

          {
            const hitJunction = (!e.shiftKey && !e.ctrlKey) ? this.renderer.findJunctionAt(world.x, world.y, 7) : null;
            if (hitJunction) {
              this.pushHistory(this.getActiveTab());
              const juncWireIds = Array.from(new Set([
                ...hitJunction.endWires.map(w => w.id),
                ...hitJunction.startWires.map(w => w.id),
                ...hitJunction.passWires.map(pw => pw.wire.id)
              ]));
              if (juncWireIds.length > 1) {
                this.selectMulti([], juncWireIds);
              } else if (juncWireIds.length === 1) {
                this.selectItem(null, juncWireIds[0]);
              }
              this.draggingJunction = this.createJunctionDragState(hitJunction.x, hitJunction.y, hitJunction);
              this.renderer.activeJunctionDrag = { x: hitJunction.x, y: hitJunction.y };
              canvas.style.cursor = 'grabbing';
              this.renderer.render();
              return;
            }

            const hitTerminus = this.renderer.findOpenTerminusAt(world.x, world.y, 12);
            if (hitTerminus) {
              this.selectItem(null, hitTerminus.wire.id);
              this.ensureWireWaypoints(hitTerminus.wire);
              this.pushHistory(this.getActiveTab());
              this.draggingTerminus = {
                wire: hitTerminus.wire,
                isEnd: hitTerminus.isEnd,
                isStart: hitTerminus.isStart,
                startX: hitTerminus.x,
                startY: hitTerminus.y
              };
              this.renderer.activeTerminusDrag = this.draggingTerminus;
              canvas.style.cursor = 'grabbing';
              this.renderer.render();
              return;
            }
          }

          if (!e.shiftKey && !e.ctrlKey && (this.renderer.selectedWireIds.size > 0 || this.renderer.selectedWireId)) {
            const isWireSelected = (wid) => this.renderer.selectedWireIds.has(wid) || this.renderer.selectedWireId === wid;
            const hasMultiCompSel = this.renderer.selectedCompIds && this.renderer.selectedCompIds.size > 0;
            if (!hasMultiCompSel) {
              const hitWp = this.renderer.findWaypointAt(world.x, world.y, 9);
              if (hitWp && isWireSelected(hitWp.wire.id)) {
                this.ensureWireWaypoints(hitWp.wire, true);
                this.draggingWaypoint = { wire: hitWp.wire, index: hitWp.waypointIndex, startX: hitWp.x, startY: hitWp.y };
                this.renderer.activeWaypointDrag = { wire: hitWp.wire, index: hitWp.waypointIndex };
                canvas.style.cursor = 'crosshair';
                this.renderer.render();
                return;
              }

              const hitMid = this.renderer.findMidpointHandleAt(world.x, world.y, 8);
              if (hitMid && isWireSelected(hitMid.wire.id)) {
                if (this.renderer.selectedWireIds.size > 1) {
                  const forkIds = this.renderer.getForkWireIdsAt(world.x, world.y, hitMid.wire);
                  const sameFork = forkIds.length === this.renderer.selectedWireIds.size && forkIds.every(id => this.renderer.selectedWireIds.has(id));
                  if (!sameFork) {
                    if (forkIds.length > 1) this.selectMulti([], forkIds);
                    else this.selectItem(null, hitMid.wire.id);
                    return;
                  }
                }
                this.ensureWireWaypoints(hitMid.wire, true);
                const mx = Math.round(hitMid.x / GRID_SIZE) * GRID_SIZE;
                const my = Math.round(hitMid.y / GRID_SIZE) * GRID_SIZE;
                hitMid.wire.waypoints.splice(hitMid.segmentIndex, 0, { x: mx, y: my });
                this.draggingWaypoint = { wire: hitMid.wire, index: hitMid.segmentIndex, startX: mx, startY: my };
                this.renderer.activeWaypointDrag = { wire: hitMid.wire, index: hitMid.segmentIndex };
                this.renderer.render();
                if (this.inspector) this.inspector.render(null, hitMid.wire.id);
                canvas.style.cursor = 'crosshair';
                return;
              }

              const hitSeg = this.renderer.findWireSegmentAt(world.x, world.y, 6);
              if (hitSeg && isWireSelected(hitSeg.wire.id)) {
                if (this.renderer.selectedWireIds.size > 1) {
                  const forkIds = this.renderer.getForkWireIdsAt(world.x, world.y, hitSeg.wire);
                  const sameFork = forkIds.length === this.renderer.selectedWireIds.size && forkIds.every(id => this.renderer.selectedWireIds.has(id));
                  if (!sameFork) {
                    if (forkIds.length > 1) this.selectMulti([], forkIds);
                    else this.selectItem(null, hitSeg.wire.id);
                  }
                }
                this.ensureWireWaypoints(hitSeg.wire, true);
                const segPts = this.renderer.getWirePolyline(hitSeg.wire);
                const segCount = Math.max(1, segPts.length - 1);
                const isFirstSeg = hitSeg.segmentIndex === 0;
                const isLastSeg = hitSeg.segmentIndex >= segCount - 1;
                const hasStartJunc = Boolean(isFirstSeg && hitSeg.wire.fromPoint && hitSeg.wire.fromWireId);
                const hasEndJunc = Boolean(isLastSeg && hitSeg.wire.toPoint);
                const exclude = new Set([hitSeg.wire.id]);
                this.draggingSegment = {
                  wire: hitSeg.wire,
                  segmentIndex: hitSeg.segmentIndex,
                  segCount,
                  wasTwoPoint: segPts.length <= 2,
                  isHorizontal: hitSeg.isHorizontal,
                  isVertical: hitSeg.isVertical,
                  pA: hitSeg.pA,
                  pB: hitSeg.pB,
                  p1: segPts[0],
                  p2: segPts[segPts.length - 1],
                  startJunctionDrag: hasStartJunc ? this.createJunctionDragState(segPts[0].x, segPts[0].y, null, exclude) : null,
                  endJunctionDrag: hasEndJunc ? this.createJunctionDragState(segPts[segPts.length - 1].x, segPts[segPts.length - 1].y, null, exclude) : null
                };
                canvas.style.cursor = hitSeg.isHorizontal ? 'row-resize' : 'col-resize';
                return;
              }
            }
          }

          const hitComp = this.renderer.findComponentAt(world.x, world.y);
          if (hitComp) {
            if (e.shiftKey || e.ctrlKey) {
              const currentSet = new Set(this.renderer.selectedCompIds);
              if (currentSet.has(hitComp.id)) {
                currentSet.delete(hitComp.id);
              } else {
                currentSet.add(hitComp.id);
              }
              this.selectMulti(currentSet, this.renderer.selectedWireIds);
              return;
            }

            const totalSel = this.renderer.selectedCompIds.size + this.renderer.selectedWireIds.size;
            if (this.renderer.selectedCompIds.has(hitComp.id) && totalSel > 1) {
              this.startGroupDrag(world, e);
              canvas.style.cursor = 'move';
              return;
            }

            this.selectItem(hitComp.id, null);
            this.draggingComp = hitComp;
            this.dragOffsetWorld = {
              x: world.x - hitComp.x,
              y: world.y - hitComp.y
            };
            this.compMouseDownPos = {
              compId: hitComp.id,
              origX: hitComp.x,
              origY: hitComp.y,
              startClientX: e.clientX,
              startClientY: e.clientY,
              hasMoved: false
            };
            if (this.allowEditModeInteraction && hitComp.type === 'BUTTON') {
              hitComp.state.pressed = 1;
              hitComp.outputs[0].value = 1;
              hitComp.nextOutputs[0] = 1;
              this.activeButtonComp = hitComp;
              this.triggerEditPropagation(this.circuit);
              this.refreshAll();
            }
            canvas.style.cursor = (this.allowEditModeInteraction && ['BUTTON', 'SWITCH', 'INPUT_PIN', 'OUTPUT_PIN'].includes(hitComp.type)) ? 'pointer' : 'move';
            return;
          }

          const hitWire = this.renderer.findWireAt(world.x, world.y);
          if (hitWire) {
            const forkWireIds = this.renderer.getForkWireIdsAt(world.x, world.y, hitWire);
            if (e.shiftKey || e.ctrlKey) {
              const currentWires = new Set(this.renderer.selectedWireIds);
              const allSelected = forkWireIds.every(id => currentWires.has(id));
              for (const id of forkWireIds) {
                if (allSelected) currentWires.delete(id);
                else currentWires.add(id);
              }
              this.selectMulti(this.renderer.selectedCompIds, currentWires);
              return;
            }

            const totalSel = this.renderer.selectedCompIds.size + this.renderer.selectedWireIds.size;
            if (this.renderer.selectedCompIds.size > 0 && this.renderer.selectedWireIds.has(hitWire.id) && totalSel > 1) {
              this.startGroupDrag(world, e);
              canvas.style.cursor = 'move';
              return;
            }

            if (forkWireIds.length > 1) {
              this.selectMulti([], forkWireIds);
            } else {
              this.selectItem(null, hitWire.id);
            }
            return;
          }

          if (!e.shiftKey && !e.ctrlKey) {
            this.selectItem(null, null);
          }
          this.boxBaseCompIds = (e.shiftKey || e.ctrlKey) ? new Set(this.renderer.selectedCompIds) : new Set();
          this.boxBaseWireIds = (e.shiftKey || e.ctrlKey) ? new Set(this.renderer.selectedWireIds) : new Set();
          this._lastBoxSelKey = `${Array.from(this.boxBaseCompIds).join(',')}|${Array.from(this.boxBaseWireIds).join(',')}`;
          this.isSelectingBox = true;
          this.renderer.selectionBox = {
            startX: world.x,
            startY: world.y,
            currX: world.x,
            currY: world.y
          };
          this.renderer.render();
        });

        window.addEventListener('mousemove', (e) => {
          const rect = canvas.getBoundingClientRect();
          const sx = e.clientX - rect.left;
          const sy = e.clientY - rect.top;
          const world = this.renderer.screenToWorld(sx, sy);
          this.lastMouseWorldPos = { x: world.x, y: world.y };
          this.lastDragClient = { x: e.clientX, y: e.clientY };
          if (e.target === canvas) this.updateStatusCoords(world);
          this.updateStatusHint();
          if (!e.__autoPan) this.startDragAutoPan();

          if (this.isPanning) {
            let nextPanX = this.panOrigin.x + (e.clientX - this.panStartScreen.x);
            let nextPanY = this.panOrigin.y + (e.clientY - this.panStartScreen.y);
            const z = this.renderer.zoom;
            const w = canvas.width / (window.devicePixelRatio || 1);
            const h = canvas.height / (window.devicePixelRatio || 1);
            const minPanX = 80 - 5000 * z;
            const maxPanX = w - 80 + 5000 * z;
            nextPanX = Math.max(minPanX, Math.min(maxPanX, nextPanX));
            const minPanY = 80 - 5000 * z;
            const maxPanY = h - 80 + 5000 * z;
            nextPanY = Math.max(minPanY, Math.min(maxPanY, nextPanY));
            this.renderer.panX = nextPanX;
            this.renderer.panY = nextPanY;
            this.renderer.render();
            return;
          }

          if (this.isSelectingBox && this.renderer.selectionBox) {
            this.renderer.selectionBox.currX = world.x;
            this.renderer.selectionBox.currY = world.y;
            this.updateSelectionFromBox(this.renderer.selectionBox, Boolean(e.shiftKey || e.ctrlKey), false);
            return;
          }

          if (this.isDraggingGroup && this.groupStartPositions) {
            if (!this.groupDragMoved && this.groupDragStartClient &&
                Number.isFinite(e.clientX) && Number.isFinite(e.clientY)) {
              const screenDist = Math.hypot(e.clientX - this.groupDragStartClient.x, e.clientY - this.groupDragStartClient.y);
              if (screenDist < 6) return;
            }
            const dx = world.x - this.groupDragStartWorld.x;
            const dy = world.y - this.groupDragStartWorld.y;
            const snapDx = Math.round(dx / GRID_SIZE) * GRID_SIZE;
            const snapDy = Math.round(dy / GRID_SIZE) * GRID_SIZE;
            if (!this.groupDragMoved) {
              if (snapDx === 0 && snapDy === 0) return;
              this.groupDragMoved = true;
              this.beginDragPreview(Array.from(this.renderer.selectedCompIds));
            }

            for (const [cid, pos] of this.groupStartPositions.entries()) {
              const comp = this.circuit.getComponent(cid);
              if (comp) {
                comp.x = Math.max(-5000, Math.min(5000 - (comp.width || 80), pos.x + snapDx));
                comp.y = Math.max(-5000, Math.min(5000 - (comp.height || 40), pos.y + snapDy));
              }
            }
            if (this.groupWireStartWaypoints) {
              for (const [wid, origWps] of this.groupWireStartWaypoints.entries()) {
                const wire = this.circuit.getWire(wid);
                if (wire && origWps) {
                  wire.waypoints = origWps.map(p => ({
                    x: p.x + snapDx,
                    y: p.y + snapDy
                  }));
                }
              }
            }
            if (this.groupWireStartFromPoints) {
              for (const [wid, origFp] of this.groupWireStartFromPoints.entries()) {
                const wire = this.circuit.getWire(wid);
                if (wire && origFp) {
                  wire.fromPoint = { x: origFp.x + snapDx, y: origFp.y + snapDy };
                }
              }
            }
            if (this.groupWireStartToPoints) {
              for (const [wid, origTp] of this.groupWireStartToPoints.entries()) {
                const wire = this.circuit.getWire(wid);
                if (wire && origTp) {
                  wire.toPoint = { x: origTp.x + snapDx, y: origTp.y + snapDy };
                }
              }
            }
            this.renderer.render();
            return;
          }

          if (this.renderer.activeWireDrag) {
            if (e.shiftKey && this.allowDiagonalWires !== false) {
              this.renderer.activeWireDrag.style = 'diagonal';
            }
            const snapPin = this.resolveActiveWireDragPin(world.x, world.y, this.renderer.activeWireDrag, 20);
            if (snapPin) {
              this.renderer.activeWireDrag.currX = snapPin.x;
              this.renderer.activeWireDrag.currY = snapPin.y;
              this.renderer.hoveredPin = snapPin;
            } else {
              this.renderer.activeWireDrag.currX = world.x;
              this.renderer.activeWireDrag.currY = world.y;
              this.renderer.hoveredPin = null;
            }
            this.renderer.render();
            return;
          }

          if (this.draggingJunction) {
            const nx = Math.max(-5000, Math.min(5000, Math.round(world.x / GRID_SIZE) * GRID_SIZE));
            const ny = Math.max(-5000, Math.min(5000, Math.round(world.y / GRID_SIZE) * GRID_SIZE));
            this.applyJunctionDragPosition(this.draggingJunction, nx, ny);
            if (this.renderer.activeJunctionDrag) {
              this.renderer.activeJunctionDrag.x = nx;
              this.renderer.activeJunctionDrag.y = ny;
            }
            this.renderer.render();
            canvas.style.cursor = 'grabbing';
            return;
          }

          if (this.draggingTerminus) {
            const dragTerm = this.draggingTerminus;
            const wire = dragTerm.wire;

            const hitPin = this.resolveTerminusDragPin(world.x, world.y, dragTerm, 20);
            let snapX = Math.round(world.x / GRID_SIZE) * GRID_SIZE;
            let snapY = Math.round(world.y / GRID_SIZE) * GRID_SIZE;

            if (hitPin) {
              snapX = hitPin.x;
              snapY = hitPin.y;
              this.renderer.hoveredPin = hitPin;
            } else {
              this.renderer.hoveredPin = null;
            }

            snapX = Math.max(-5000, Math.min(5000, snapX));
            snapY = Math.max(-5000, Math.min(5000, snapY));

            if (dragTerm.isEnd && wire.toPoint) {
              wire.toPoint.x = snapX;
              wire.toPoint.y = snapY;
            } else if (dragTerm.isStart && wire.fromPoint) {
              wire.fromPoint.x = snapX;
              wire.fromPoint.y = snapY;
            }

            this.renderer.render();
            canvas.style.cursor = 'grabbing';
            return;
          }

          if (this.draggingWaypoint) {
            const wpWire = this.draggingWaypoint.wire;
            const idx = this.draggingWaypoint.index;
            const nx = Math.round(world.x / GRID_SIZE) * GRID_SIZE;
            const ny = Math.round(world.y / GRID_SIZE) * GRID_SIZE;

            if (wpWire.waypoints && wpWire.waypoints[idx]) {
              wpWire.waypoints[idx].x = nx;
              wpWire.waypoints[idx].y = ny;
              this.renderer.render();
            }
            canvas.style.cursor = 'crosshair';
            return;
          }

          if (this.draggingSegment) {
            const dragSeg = this.draggingSegment;
            const { wire, isHorizontal, isVertical } = dragSeg;
            const p1 = dragSeg.p1 || (wire.waypoints && wire.waypoints[0]) || { x: 0, y: 0 };
            const p2 = dragSeg.p2 || (wire.waypoints && wire.waypoints[wire.waypoints.length - 1]) || { x: 0, y: 0 };
            const segCount = dragSeg.segCount || Math.max(1, (wire.waypoints ? wire.waypoints.length + 1 : 1));

            if (isHorizontal) {
              const ny = Math.max(-5000, Math.min(5000, Math.round(world.y / GRID_SIZE) * GRID_SIZE));
              if (dragSeg.startJunctionDrag && dragSeg.endJunctionDrag) {
                if (!wire.fromPoint) wire.fromPoint = { x: dragSeg.startJunctionDrag.origX, y: ny };
                else wire.fromPoint.y = ny;
                if (!wire.toPoint) wire.toPoint = { x: dragSeg.endJunctionDrag.origX, y: ny };
                else wire.toPoint.y = ny;
                if (wire.style !== 'diagonal') {
                  const p1x = dragSeg.startJunctionDrag.origX;
                  const p2x = dragSeg.endJunctionDrag.origX;
                  wire.waypoints = (p2x >= p1x + 20) ? [] : [{ x: p2x, y: ny }];
                }
                this.applyJunctionDragPosition(dragSeg.startJunctionDrag, dragSeg.startJunctionDrag.origX, ny);
                this.applyJunctionDragPosition(dragSeg.endJunctionDrag, dragSeg.endJunctionDrag.origX, ny);
              } else if (dragSeg.startJunctionDrag) {
                const jx = dragSeg.startJunctionDrag.origX;
                if (!wire.fromPoint) wire.fromPoint = { x: jx, y: ny };
                else wire.fromPoint.y = ny;
                this.applyJunctionDragPosition(dragSeg.startJunctionDrag, jx, ny);
                if (dragSeg.wasTwoPoint) {
                  if (Math.abs(ny - p2.y) < 0.5) {
                    wire.waypoints = (p2.x >= jx + 20) ? [] : [{ x: p2.x, y: p2.y }];
                  } else {
                    const s2 = jx < p2.x ? -1 : 1;
                    wire.waypoints = Math.abs(p2.x - jx) >= 40
                      ? [{ x: p2.x + s2 * 20, y: ny }, { x: p2.x + s2 * 20, y: p2.y }]
                      : [{ x: p2.x, y: ny }];
                  }
                } else if (wire.waypoints[0]) {
                  wire.waypoints[0].y = ny;
                }
              } else if (dragSeg.endJunctionDrag) {
                const jx = dragSeg.endJunctionDrag.origX;
                if (!wire.toPoint) wire.toPoint = { x: jx, y: ny };
                else wire.toPoint.y = ny;
                this.applyJunctionDragPosition(dragSeg.endJunctionDrag, jx, ny);
                if (dragSeg.wasTwoPoint) {
                  if (Math.abs(ny - p1.y) < 0.5) {
                    wire.waypoints = (jx >= p1.x + 20) ? [] : [{ x: jx, y: ny }];
                  } else {
                    const s1 = p1.x < jx ? 1 : -1;
                    wire.waypoints = Math.abs(jx - p1.x) >= 40
                      ? [{ x: p1.x + s1 * 20, y: p1.y }, { x: p1.x + s1 * 20, y: ny }]
                      : [{ x: p1.x, y: ny }];
                  }
                } else {
                  const lastWp = wire.waypoints[wire.waypoints.length - 1];
                  if (lastWp) lastWp.y = ny;
                }
              } else if (dragSeg.segmentIndex === 0) {
                if (!wire.waypoints || wire.waypoints.length === 0 || dragSeg.wasTwoPoint) {
                  const s1 = p1.x < p2.x ? 1 : -1;
                  const s2 = p1.x < p2.x ? -1 : 1;
                  wire.waypoints = [
                    { x: p1.x + s1 * 20, y: p1.y },
                    { x: p1.x + s1 * 20, y: ny },
                    { x: p2.x + s2 * 20, y: ny },
                    { x: p2.x + s2 * 20, y: p2.y }
                  ];
                  dragSeg.segmentIndex = 2;
                  dragSeg.wasTwoPoint = false;
                } else {
                  const s1 = p1.x < wire.waypoints[0].x ? 1 : -1;
                  wire.waypoints.unshift(
                    { x: p1.x + s1 * 20, y: p1.y },
                    { x: p1.x + s1 * 20, y: ny }
                  );
                  if (wire.waypoints[2]) wire.waypoints[2].y = ny;
                  dragSeg.segmentIndex = 2;
                }
              } else if (dragSeg.segmentIndex >= segCount - 1) {
                const prevN = wire.waypoints.length;
                const lastWp = wire.waypoints[prevN - 1];
                const s2 = lastWp.x < p2.x ? -1 : 1;
                lastWp.y = ny;
                wire.waypoints.push(
                  { x: p2.x + s2 * 20, y: ny },
                  { x: p2.x + s2 * 20, y: p2.y }
                );
                dragSeg.segmentIndex = prevN;
              } else {
                const wp1 = wire.waypoints[dragSeg.segmentIndex - 1];
                const wp2 = wire.waypoints[dragSeg.segmentIndex];
                if (wp1) wp1.y = ny;
                if (wp2) wp2.y = ny;
              }
            } else if (isVertical) {
              const nx = Math.max(-5000, Math.min(5000, Math.round(world.x / GRID_SIZE) * GRID_SIZE));
              if (dragSeg.startJunctionDrag && dragSeg.endJunctionDrag) {
                if (!wire.fromPoint) wire.fromPoint = { x: nx, y: dragSeg.startJunctionDrag.origY };
                else wire.fromPoint.x = nx;
                if (!wire.toPoint) wire.toPoint = { x: nx, y: dragSeg.endJunctionDrag.origY };
                else wire.toPoint.x = nx;
                if (wire.style !== 'diagonal') {
                  wire.waypoints = [{ x: nx, y: dragSeg.endJunctionDrag.origY }];
                }
                this.applyJunctionDragPosition(dragSeg.startJunctionDrag, nx, dragSeg.startJunctionDrag.origY);
                this.applyJunctionDragPosition(dragSeg.endJunctionDrag, nx, dragSeg.endJunctionDrag.origY);
              } else if (dragSeg.startJunctionDrag) {
                const jy = dragSeg.startJunctionDrag.origY;
                if (!wire.fromPoint) wire.fromPoint = { x: nx, y: jy };
                else wire.fromPoint.x = nx;
                this.applyJunctionDragPosition(dragSeg.startJunctionDrag, nx, jy);
                if (dragSeg.wasTwoPoint) {
                  if (Math.abs(nx - p2.x) < 0.5) {
                    wire.waypoints = [{ x: p2.x, y: p2.y }];
                  } else {
                    const s2 = jy < p2.y ? -1 : 1;
                    wire.waypoints = Math.abs(p2.y - jy) >= 40
                      ? [{ x: nx, y: p2.y + s2 * 20 }, { x: p2.x, y: p2.y + s2 * 20 }]
                      : [{ x: nx, y: p2.y }];
                  }
                } else if (wire.waypoints[0]) {
                  wire.waypoints[0].x = nx;
                }
              } else if (dragSeg.endJunctionDrag) {
                const jy = dragSeg.endJunctionDrag.origY;
                if (!wire.toPoint) wire.toPoint = { x: nx, y: jy };
                else wire.toPoint.x = nx;
                this.applyJunctionDragPosition(dragSeg.endJunctionDrag, nx, jy);
                if (dragSeg.wasTwoPoint) {
                  if (Math.abs(nx - p1.x) < 0.5) {
                    wire.waypoints = [{ x: nx, y: jy }];
                  } else {
                    const s1 = p1.y < jy ? 1 : -1;
                    wire.waypoints = Math.abs(jy - p1.y) >= 40
                      ? [{ x: p1.x, y: p1.y + s1 * 20 }, { x: nx, y: p1.y + s1 * 20 }]
                      : [{ x: nx, y: p1.y }];
                  }
                } else {
                  const lastWp = wire.waypoints[wire.waypoints.length - 1];
                  if (lastWp) lastWp.x = nx;
                }
              } else if (dragSeg.segmentIndex === 0) {
                if (!wire.waypoints || wire.waypoints.length === 0 || dragSeg.wasTwoPoint) {
                  const s1 = p1.y < p2.y ? 1 : -1;
                  const s2 = p1.y < p2.y ? -1 : 1;
                  wire.waypoints = [
                    { x: p1.x, y: p1.y + s1 * 20 },
                    { x: nx, y: p1.y + s1 * 20 },
                    { x: nx, y: p2.y + s2 * 20 },
                    { x: p2.x, y: p2.y + s2 * 20 }
                  ];
                  dragSeg.segmentIndex = 2;
                  dragSeg.wasTwoPoint = false;
                } else {
                  const s1 = p1.y < wire.waypoints[0].y ? 1 : -1;
                  wire.waypoints.unshift(
                    { x: p1.x, y: p1.y + s1 * 20 },
                    { x: nx, y: p1.y + s1 * 20 }
                  );
                  if (wire.waypoints[2]) wire.waypoints[2].x = nx;
                  dragSeg.segmentIndex = 2;
                }
              } else if (dragSeg.segmentIndex >= segCount - 1) {
                const prevN = wire.waypoints.length;
                const lastWp = wire.waypoints[prevN - 1];
                const s2 = lastWp.y < p2.y ? -1 : 1;
                lastWp.x = nx;
                wire.waypoints.push(
                  { x: nx, y: p2.y + s2 * 20 },
                  { x: p2.x, y: p2.y + s2 * 20 }
                );
                dragSeg.segmentIndex = prevN;
              } else {
                const wp1 = wire.waypoints[dragSeg.segmentIndex - 1];
                const wp2 = wire.waypoints[dragSeg.segmentIndex];
                if (wp1) wp1.x = nx;
                if (wp2) wp2.x = nx;
              }
            }
            this.renderer.render();
            canvas.style.cursor = isHorizontal ? 'row-resize' : 'col-resize';
            return;
          }

          if (this.draggingProbe && !this.draggingProbe.compId) {
            const wire = this.circuit.getWire(this.draggingProbe.wireId);
            if (wire) {
              const pts = this.renderer.getWirePolyline(wire);
              this.draggingProbe.offsetRatio = this.renderer.getProjectedRatioOnPolyline(pts, world);
              this.renderer.render();
            }
            return;
          }

          if (this.draggingComp) {
            if (this.compMouseDownPos && !this.compMouseDownPos.hasMoved) {
              const minDragPx = (this.allowEditModeInteraction && this.draggingComp.type === 'BUTTON') ? 16 : 6;
              if (Number.isFinite(e.clientX) && Number.isFinite(e.clientY) &&
                  Number.isFinite(this.compMouseDownPos.startClientX) && Number.isFinite(this.compMouseDownPos.startClientY)) {
                const screenDist = Math.hypot(e.clientX - this.compMouseDownPos.startClientX, e.clientY - this.compMouseDownPos.startClientY);
                if (screenDist < minDragPx) return;
              }
            }
            const rawX = world.x - this.dragOffsetWorld.x;
            const rawY = world.y - this.dragOffsetWorld.y;
            const nextX = Math.max(-5000, Math.min(5000 - (this.draggingComp.width || 80), Math.round(rawX / GRID_SIZE) * GRID_SIZE));
            const nextY = Math.max(-5000, Math.min(5000 - (this.draggingComp.height || 40), Math.round(rawY / GRID_SIZE) * GRID_SIZE));
            if (this.compMouseDownPos && !this.compMouseDownPos.hasMoved) {
              if (nextX === this.compMouseDownPos.origX && nextY === this.compMouseDownPos.origY) return;
              this.compMouseDownPos.hasMoved = true;
              if (this.activeButtonComp === this.draggingComp) {
                this.activeButtonComp.state.pressed = 0;
                this.activeButtonComp.outputs[0].value = 0;
                this.activeButtonComp.nextOutputs[0] = 0;
                this.activeButtonComp = null;
                this.circuit.syncImmediateWireLevels();
              }
              this.beginDragPreview([this.draggingComp.id]);
              canvas.style.cursor = 'move';
            }
            this.draggingComp.x = nextX;
            this.draggingComp.y = nextY;
            this.renderer.render();
            return;
          }

          if (e.target === canvas) {
            const probe = this.renderer.findProbeAt(world.x, world.y);
            const rawPin = !probe ? this.renderer.findPinAt(world.x, world.y, 8) : null;
            const isOccupiedInput = rawPin && !rawPin.isOutput && Boolean(this.circuit.getWireToInput(rawPin.compId, rawPin.pinIndex));
            const pin = (!this.renderer.activeWireDrag && isOccupiedInput) ? null : rawPin;
            const hitJunction = (!probe && !pin) ? this.renderer.findJunctionAt(world.x, world.y, 7) : null;
            const hitTerminus = (!probe && !pin && !hitJunction) ? this.renderer.findOpenTerminusAt(world.x, world.y, 12) : null;
            const hitWp = (!probe && !pin && !hitJunction && !hitTerminus) ? this.renderer.findWaypointAt(world.x, world.y, 9) : null;
            const hitMid = (!probe && !pin && !hitJunction && !hitTerminus && !hitWp) ? this.renderer.findMidpointHandleAt(world.x, world.y, 8) : null;
            const hitSeg = (!probe && !pin && !hitJunction && !hitTerminus && !hitWp && !hitMid) ? this.renderer.findWireSegmentAt(world.x, world.y, 6) : null;
            const wire = (!probe && !pin && !hitJunction && !hitTerminus && !hitWp && !hitMid && !hitSeg) ? this.renderer.findWireAt(world.x, world.y) : null;

            const prevProbe = this.renderer.hoveredProbeId;
            const prevPin = this.renderer.hoveredPin;
            const prevWire = this.renderer.hoveredWireId;
            const prevWp = this.renderer.hoveredWaypoint;
            const prevMid = this.renderer.hoveredMidpoint;
            const prevSeg = this.renderer.hoveredSegment;
            const prevTerm = this.renderer.hoveredTerminus;
            const prevJunc = this.renderer.hoveredJunction;

            this.renderer.hoveredProbeId = probe ? probe.id : null;
            this.renderer.hoveredPin = pin;
            this.renderer.hoveredWireId = wire ? wire.id : null;
            this.renderer.hoveredWaypoint = hitWp;
            this.renderer.hoveredMidpoint = hitMid;
            this.renderer.hoveredSegment = hitSeg;
            this.renderer.hoveredTerminus = hitTerminus;
            this.renderer.hoveredJunction = hitJunction;

            if (this.spacePressed) {
              canvas.style.cursor = 'grab';
            } else if (probe) {
              canvas.style.cursor = 'pointer';
            } else if (pin) {
              canvas.style.cursor = 'crosshair';
            } else if (hitJunction) {
              canvas.style.cursor = 'grab';
            } else if (hitTerminus) {
              canvas.style.cursor = 'grab';
            } else if (hitWp) {
              canvas.style.cursor = 'grab';
            } else if (hitMid) {
              canvas.style.cursor = 'pointer';
            } else if (hitSeg) {
              canvas.style.cursor = hitSeg.isHorizontal ? 'row-resize' : 'col-resize';
            } else if (wire) {
              canvas.style.cursor = 'pointer';
            } else {
              const comp = this.renderer.findComponentAt(world.x, world.y);
              if (comp && this.engine.mode === 'sim' && (comp.type === 'SWITCH' || comp.type === 'BUTTON')) {
                canvas.style.cursor = 'pointer';
              } else if (comp) {
                canvas.style.cursor = 'grab';
              } else {
                canvas.style.cursor = 'default';
              }
            }

            const juncChanged = Boolean(prevJunc) !== Boolean(hitJunction) ||
              (prevJunc && hitJunction && (prevJunc.x !== hitJunction.x || prevJunc.y !== hitJunction.y));
            if (
              prevProbe !== this.renderer.hoveredProbeId ||
              prevPin !== pin ||
              prevWire !== this.renderer.hoveredWireId ||
              prevWp !== hitWp ||
              prevMid !== hitMid ||
              prevSeg !== hitSeg ||
              prevTerm !== hitTerminus ||
              juncChanged
            ) {
              this.renderer.render();
            }
          }
        });

        window.addEventListener('mouseup', (e) => {
          const rect = canvas.getBoundingClientRect();
          const sx = e.clientX - rect.left;
          const sy = e.clientY - rect.top;
          const world = this.renderer.screenToWorld(sx, sy);

          if (this.isMouseDraggingWire && this.renderer.activeWireDrag) {
            const snapX = Math.round(world.x / GRID_SIZE) * GRID_SIZE;
            const snapY = Math.round(world.y / GRID_SIZE) * GRID_SIZE;
            const drag = this.renderer.activeWireDrag;
            const dragDist = Math.hypot(world.x - drag.startX, world.y - drag.startY);

            const hitPin = this.resolveActiveWireDragPin(world.x, world.y, drag, 20);

            if (hitPin) {
              this.finishActiveWireAtPoint({ x: hitPin.x, y: hitPin.y }, null, hitPin);
              this.mergeOpenWireTermini(16);
            } else if (dragDist >= 24) {
              this.finishActiveWireAtPoint({ x: snapX, y: snapY }, null, null);
              this.mergeOpenWireTermini(16);
            } else {
              drag.sticky = true;
              drag.currX = snapX;
              drag.currY = snapY;
              this.renderer.hoveredPin = null;
              this.renderer.render();
              canvas.style.cursor = 'crosshair';
            }
            this.isMouseDraggingWire = false;
          }

          if (this.draggingJunction) {
            const affected = this.draggingJunction.allWires || [];
            this.draggingJunction = null;
            this.renderer.activeJunctionDrag = null;
            for (const w of affected) {
              this.cleanWireWaypoints(w);
            }
            this.formatConnectorsInModules(null, this.circuit, this.renderer);
            this.circuit.syncImmediateWireLevels();
            this.refreshAll();
          }

          if (this.draggingTerminus) {
            const dragTerm = this.draggingTerminus;
            const wire = dragTerm.wire;
            this.draggingTerminus = null;
            this.renderer.activeTerminusDrag = null;
            this.renderer.hoveredPin = null;

            const hitPin = this.resolveTerminusDragPin(world.x, world.y, dragTerm, 20);
            let connectedToPin = false;
            if (hitPin && wire) {
              if (dragTerm.isEnd && !hitPin.isOutput) {
                wire.toCompId = hitPin.compId;
                wire.toPin = hitPin.pinIndex;
                wire._toComp = this.circuit.getComponent(hitPin.compId) || null;
                wire.toPoint = null;
                wire.toWireId = null;
                connectedToPin = true;
              } else if (dragTerm.isStart && hitPin.isOutput) {
                wire.fromCompId = hitPin.compId;
                wire.fromPin = hitPin.pinIndex;
                wire._fromComp = this.circuit.getComponent(hitPin.compId) || null;
                wire.fromPoint = null;
                wire.fromWireId = null;
                connectedToPin = true;
              }
            }

            if (wire) {
              if (connectedToPin && this.smartWires && (!wire.waypoints || wire.waypoints.length === 0)) {
                this.routeWires([wire.id]);
                this.deconflictWireChannels();
              } else {
                this.cleanWireWaypoints(wire);
              }
              this.resolveForeignWireOverlaps([wire.id]);
              this.circuit.syncImmediateWireLevels();
              if (this.inspector && this.renderer.selectedWireId === wire.id) {
                this.inspector.render(null, wire.id);
              }
            }
            this.mergeOpenWireTermini(16);
            this.formatConnectorsInModules(null, this.circuit, this.renderer);
            this.triggerEditPropagation(this.circuit);
            this.refreshAll();
          }

          if (this.draggingWaypoint) {
            const w = this.draggingWaypoint.wire;
            this.draggingWaypoint = null;
            this.renderer.activeWaypointDrag = null;
            if (w) {
              this.cleanWireWaypoints(w);
              if (this.inspector && this.renderer.selectedWireId === w.id) {
                this.inspector.render(null, w.id);
              }
            }
            this.formatConnectorsInModules(null, this.circuit, this.renderer);
            this.refreshAll();
          }

          if (this.draggingSegment) {
            const dragSeg = this.draggingSegment;
            const w = dragSeg.wire;
            this.draggingSegment = null;
            if (w) {
              this.cleanWireWaypoints(w);
              if (this.inspector && this.renderer.selectedWireId === w.id) {
                this.inspector.render(null, w.id);
              }
            }
            if (dragSeg.startJunctionDrag && dragSeg.startJunctionDrag.allWires) {
              for (const aw of dragSeg.startJunctionDrag.allWires) this.cleanWireWaypoints(aw);
            }
            if (dragSeg.endJunctionDrag && dragSeg.endJunctionDrag.allWires) {
              for (const aw of dragSeg.endJunctionDrag.allWires) this.cleanWireWaypoints(aw);
            }
            this.formatConnectorsInModules(null, this.circuit, this.renderer);
            this.refreshAll();
          }

          if (this.draggingProbe) {
            this.draggingProbe = null;
            this.refreshAll();
          }

          if (this._probeClickPending) {
            const info = this._probeClickPending;
            this._probeClickPending = null;
            const dist = Math.hypot((e.clientX || 0) - info.clientX, (e.clientY || 0) - info.clientY);
            if (dist < 4 && info.inBadge && info.wasSelected) {
              const p = this.circuit.getProbe(info.probeId);
              if (p) this.startCanvasProbeRename(p, canvas, this.renderer);
            }
          }

          if (this.isPanning) {
            this.isPanning = false;
            this.gridCanvas.style.cursor = this.spacePressed ? 'grab' : 'default';
          }

          if (this.activeButtonComp) {
            this.activeButtonComp.state.pressed = 0;
            this.activeButtonComp.outputs[0].value = 0;
            this.activeButtonComp.nextOutputs[0] = 0;
            this.activeButtonComp = null;
            if (this.engine.mode === 'sim') {
              this.circuit.updateWireLevelsFromDrivers();
              if (typeof this.circuit.settleZeroDelayGates === 'function') {
                this.circuit.settleZeroDelayGates(false);
              }
            } else {
              this.triggerEditPropagation(this.circuit);
            }
            this.refreshAll();
          }

          if (this.isSelectingBox) {
            this.isSelectingBox = false;
            const box = this.renderer.selectionBox;
            this.renderer.selectionBox = null;
            if (box) {
              this.updateSelectionFromBox(box, Boolean(e.shiftKey || e.ctrlKey), true);
            }
            this.boxBaseCompIds = null;
            this.boxBaseWireIds = null;
            this._lastBoxSelKey = '';
            this.renderer.render();
          }

          if (this.isDraggingGroup) {
            this.isDraggingGroup = false;
            this.groupDragMoved = false;
            this.groupDragStartClient = null;
            let groupMoved = false;
            const groupIds = [];
            if (this.groupStartPositions) {
              for (const [cid, pos] of this.groupStartPositions.entries()) {
                const comp = this.circuit.getComponent(cid);
                if (!comp) continue;
                groupIds.push(cid);
                if (comp.x !== pos.x || comp.y !== pos.y) groupMoved = true;
              }
            }
            this.groupStartPositions = null;
            this.groupWireStartWaypoints = null;
            this.groupWireStartFromPoints = null;
            this.groupWireStartToPoints = null;
            this.gridCanvas.style.cursor = 'default';
            this.endDragPreview(groupIds, groupMoved);
            if (groupMoved) this.refreshAll(); else this.renderer.render();
          }

          if (this.renderer.activeWireDrag) {
            const rect = canvas.getBoundingClientRect();
            const sx = e.clientX - rect.left;
            const sy = e.clientY - rect.top;
            const world = this.renderer.screenToWorld(sx, sy);
            const drag = this.renderer.activeWireDrag;
            const targetPin = this.resolveActiveWireDragPin(world.x, world.y, drag, 20);

            if (targetPin) {
              this.finishActiveWireAtPoint({ x: targetPin.x, y: targetPin.y }, null, targetPin);
              return;
            }
          }

          if (this.draggingComp) {
            const comp = this.draggingComp;
            if (this.allowEditModeInteraction && this.compMouseDownPos && this.compMouseDownPos.compId === comp.id) {
              const dx = Math.abs(comp.x - this.compMouseDownPos.origX);
              const dy = Math.abs(comp.y - this.compMouseDownPos.origY);
              if (dx < 4 && dy < 4) {
                if (comp.type === 'SWITCH' || comp.type === 'INPUT_PIN') {
                  comp.state.value = comp.state.value === 1 ? 0 : 1;
                  comp.outputs[0].value = comp.state.value;
                  comp.nextOutputs[0] = comp.state.value;
                  this.triggerEditPropagation(this.circuit);
                  this.inspector.render(comp.id, null);
                  this.refreshAll();
                }
              }
            }
            const compMoved = Boolean(this.compMouseDownPos) &&
              (comp.x !== this.compMouseDownPos.origX || comp.y !== this.compMouseDownPos.origY);
            this.draggingComp = null;
            this.compMouseDownPos = null;
            this.gridCanvas.style.cursor = 'default';
            this.endDragPreview([comp.id], compMoved);
            if (compMoved) {
              this.inspector.render(comp.id, null);
              this.refreshAll();
            } else {
              this.renderer.render();
            }
          }
        });

        canvas.addEventListener('dblclick', (e) => {
          if (this.splitScreenMode && this.activePane !== 'left') {
            this.setActivePane('left');
          }
          const rect = canvas.getBoundingClientRect();
          const sx = e.clientX - rect.left;
          const sy = e.clientY - rect.top;
          const world = this.renderer.screenToWorld(sx, sy);

          const hitProbe = this.renderer.findProbeAt(world.x, world.y);
          if (hitProbe) {
            this.selectItem(null, null, hitProbe.id);
            this.startCanvasProbeRename(hitProbe, canvas, this.renderer);
            return;
          }

          if (this.engine.mode !== 'edit') return;

          if (this.renderer.activeWireDrag) {
            const snapX = Math.round(world.x / GRID_SIZE) * GRID_SIZE;
            const snapY = Math.round(world.y / GRID_SIZE) * GRID_SIZE;
            this.finishActiveWireAtPoint({ x: snapX, y: snapY });
            return;
          }

          const hitWp = this.renderer.findWaypointAt(world.x, world.y, 10);
          if (hitWp) {
            this.ensureWireWaypoints(hitWp.wire, true);
            this.removeWaypointFromWire(hitWp.wire, hitWp.waypointIndex);
            this.selectItem(null, hitWp.wire.id);
            this.refreshAll();
            return;
          }

          const pinHit = this.renderer.findPinAt(world.x, world.y, 10);
          if (pinHit) {
            const comp = this.circuit.getComponent(pinHit.compId);
            if (comp && (this.renderer.isGate(comp.type) || (pinHit.isOutput ? comp.outputs.length > 0 : comp.inputs.length > 0))) {
              if (pinHit.isOutput) {
                comp.params.invertedOutput = !comp.params.invertedOutput;
                if (ONLY_GATE_TYPES[comp.type]) {
                  comp.compute();
                  comp.commit(true);
                } else if (comp.outputs[0]) {
                  comp.outputs[0].value = comp.outputs[0].value ? 0 : 1;
                  comp.nextOutputs[0] = comp.outputs[0].value;
                }
              } else {
                if (!Array.isArray(comp.params.invertedInputs)) {
                  comp.params.invertedInputs = new Array(comp.inputs.length).fill(false);
                }
                comp.params.invertedInputs[pinHit.pinIndex] = !comp.params.invertedInputs[pinHit.pinIndex];
              }
              this.circuit.syncImmediateWireLevels();
              this.inspector.render(comp.id, null);
              this.refreshAll();
              return;
            }
          }

          const hitWire = this.renderer.findWireAt(world.x, world.y, 8);
          if (hitWire) {
            this.addWaypointToWire(hitWire, world);
            this.selectItem(null, hitWire.id);
            this.refreshAll();
            return;
          }
        });

        canvas.addEventListener('wheel', (e) => {
          e.preventDefault();
          if (this.splitScreenMode && this.activePane !== 'left') {
            this.setActivePane('left');
          }
          this.hideContextMenu();
          const rect = canvas.getBoundingClientRect();
          const sx = e.clientX - rect.left;
          const sy = e.clientY - rect.top;
          const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
          this.setZoom(this.renderer.zoom * factor, sx, sy);
        }, { passive: false });
      }

      /**
       * Split-Screen: Secondary (Right) Canvas Interaction Manager
       */
      initRightCanvasEvents() {
        const canvas = this.gridCanvasRight;
        if (!canvas) return;

        let isPanningRight = false;
        let panStartScreenRight = { x: 0, y: 0 };
        let panOriginRight = { x: 0, y: 0 };
        let draggingCompRight = null;
        let dragOffsetWorldRight = { x: 0, y: 0 };
        let compMouseDownPosRight = null;
        let activeButtonCompRight = null;

        canvas.addEventListener('mousedown', (e) => {
          this.setActivePane('right');
          const rTab = this.getRightTab();
          if (!rTab) return;

          const rect = canvas.getBoundingClientRect();
          const sx = e.clientX - rect.left;
          const sy = e.clientY - rect.top;
          const world = this.rendererRight.screenToWorld(sx, sy);

          if (e.button === 1 || (e.button === 0 && this.spacePressed)) {
            e.preventDefault();
            isPanningRight = true;
            panStartScreenRight = { x: e.clientX, y: e.clientY };
            panOriginRight = { x: this.rendererRight.panX, y: this.rendererRight.panY };
            canvas.style.cursor = 'grabbing';
            return;
          }

          if (e.button !== 0) return;

          if (this.moreGatesMode) {
            e.preventDefault();
            e.stopPropagation();
            this.moreGatesMode = false;
            [this.gridCanvas, this.gridCanvasRight].filter(Boolean).forEach((c) => c.classList.remove('more-gates-mode'));
            this.openMoreGatesDialog();
            return;
          }

          if (this.pendingPlacement && !this.spacePressed) {
            e.preventDefault();
            e.stopPropagation();
            this.placePendingAt(sx, sy, canvas, this.rendererRight, () => this.getRightTab());
            return;
          }

          const hitComp = this.rendererRight.findComponentAt(world.x, world.y);
          if (hitComp) {
            this.rendererRight.selectedCompId = hitComp.id;
            this.rendererRight.selectedWireId = null;
            draggingCompRight = hitComp;
            dragOffsetWorldRight = { x: world.x - hitComp.x, y: world.y - hitComp.y };
            compMouseDownPosRight = {
              compId: hitComp.id,
              origX: hitComp.x,
              origY: hitComp.y,
              startClientX: e.clientX,
              startClientY: e.clientY,
              hasMoved: false
            };
            if (this.allowEditModeInteraction && hitComp.type === 'BUTTON') {
              hitComp.state.pressed = 1;
              hitComp.outputs[0].value = 1;
              hitComp.nextOutputs[0] = 1;
              activeButtonCompRight = hitComp;
              this.triggerEditPropagation(rTab.circuit);
            }
            canvas.style.cursor = (this.allowEditModeInteraction && ['BUTTON', 'SWITCH', 'INPUT_PIN', 'OUTPUT_PIN'].includes(hitComp.type)) ? 'pointer' : 'move';
            this.rendererRight.render();
            return;
          }

          const hitWire = this.rendererRight.findWireAt(world.x, world.y);
          if (hitWire) {
            const forkWireIds = this.rendererRight.getForkWireIdsAt(world.x, world.y, hitWire);
            if (forkWireIds.length > 1) {
              this.rendererRight.selectedWireIds = new Set(forkWireIds);
              this.rendererRight._primaryWireId = null;
            } else {
              this.rendererRight.selectedWireId = hitWire.id;
            }
            this.rendererRight.selectedCompId = null;
            this.rendererRight.render();
            return;
          }

          this.rendererRight.selectedCompId = null;
          this.rendererRight.selectedWireId = null;
          this.rendererRight.render();
        });

        window.addEventListener('mousemove', (e) => {
          if (!this.splitScreenMode) return;
          const rect = canvas.getBoundingClientRect();
          const sx = e.clientX - rect.left;
          const sy = e.clientY - rect.top;
          const world = this.rendererRight.screenToWorld(sx, sy);

          if (isPanningRight) {
            this.rendererRight.panX = panOriginRight.x + (e.clientX - panStartScreenRight.x);
            this.rendererRight.panY = panOriginRight.y + (e.clientY - panStartScreenRight.y);
            this.rendererRight.render();
            return;
          }

          if (draggingCompRight) {
            if (compMouseDownPosRight && !compMouseDownPosRight.hasMoved) {
              const minDragPx = (this.allowEditModeInteraction && draggingCompRight.type === 'BUTTON') ? 16 : 6;
              if (Number.isFinite(e.clientX) && Number.isFinite(e.clientY) &&
                  Number.isFinite(compMouseDownPosRight.startClientX) && Number.isFinite(compMouseDownPosRight.startClientY)) {
                const screenDist = Math.hypot(e.clientX - compMouseDownPosRight.startClientX, e.clientY - compMouseDownPosRight.startClientY);
                if (screenDist < minDragPx) return;
              }
            }
            const rawX = world.x - dragOffsetWorldRight.x;
            const rawY = world.y - dragOffsetWorldRight.y;
            const nextX = Math.max(-5000, Math.min(5000 - (draggingCompRight.width || 80), Math.round(rawX / GRID_SIZE) * GRID_SIZE));
            const nextY = Math.max(-5000, Math.min(5000 - (draggingCompRight.height || 40), Math.round(rawY / GRID_SIZE) * GRID_SIZE));
            if (compMouseDownPosRight && !compMouseDownPosRight.hasMoved) {
              if (nextX === compMouseDownPosRight.origX && nextY === compMouseDownPosRight.origY) return;
              const rTab = this.getRightTab();
              if (rTab) this.pushHistory(rTab);
              compMouseDownPosRight.hasMoved = true;
              if (activeButtonCompRight === draggingCompRight) {
                activeButtonCompRight.state.pressed = 0;
                activeButtonCompRight.outputs[0].value = 0;
                activeButtonCompRight.nextOutputs[0] = 0;
                if (rTab) rTab.circuit.syncImmediateWireLevels();
                activeButtonCompRight = null;
              }
              canvas.style.cursor = 'move';
            }
            draggingCompRight.x = nextX;
            draggingCompRight.y = nextY;
            this.rendererRight.render();
          }
        });

        window.addEventListener('mouseup', () => {
          if (isPanningRight) {
            isPanningRight = false;
            canvas.style.cursor = 'default';
          }
          if (activeButtonCompRight) {
            activeButtonCompRight.state.pressed = 0;
            activeButtonCompRight.outputs[0].value = 0;
            activeButtonCompRight.nextOutputs[0] = 0;
            const rTab = this.getRightTab();
            if (rTab) {
              if (this.engine.mode === 'sim') {
                rTab.circuit.updateWireLevelsFromDrivers();
                if (typeof rTab.circuit.settleZeroDelayGates === 'function') rTab.circuit.settleZeroDelayGates(false);
              } else {
                this.triggerEditPropagation(rTab.circuit);
              }
            }
            activeButtonCompRight = null;
            this.rendererRight.render();
          }
          if (draggingCompRight) {
            const rTab = this.getRightTab();
            const movedRight = Boolean(compMouseDownPosRight && (compMouseDownPosRight.origX !== draggingCompRight.x || compMouseDownPosRight.origY !== draggingCompRight.y));
            if (movedRight) {
              if (rTab) {
                this.commitHistory(rTab);
                this.saveTabsToStorage();
              }
            } else if (this.allowEditModeInteraction && (draggingCompRight.type === 'SWITCH' || draggingCompRight.type === 'INPUT_PIN')) {
              if (rTab) this.pushHistory(rTab);
              draggingCompRight.state.value = draggingCompRight.state.value === 1 ? 0 : 1;
              draggingCompRight.outputs[0].value = draggingCompRight.state.value;
              draggingCompRight.nextOutputs[0] = draggingCompRight.state.value;
              if (rTab) {
                this.triggerEditPropagation(rTab.circuit);
                this.commitHistory(rTab);
                this.saveTabsToStorage();
              }
            }
            draggingCompRight = null;
            compMouseDownPosRight = null;
            canvas.style.cursor = 'default';
            this.rendererRight.render();
          }
        });

        canvas.addEventListener('wheel', (e) => {
          e.preventDefault();
          const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
          this.setZoomRight(this.rendererRight.zoom * zoomFactor);
        }, { passive: false });

        canvas.addEventListener('dblclick', (e) => {
          const rTab = this.getRightTab();
          if (!rTab) return;
          const rect = canvas.getBoundingClientRect();
          const sx = e.clientX - rect.left;
          const sy = e.clientY - rect.top;
          const world = this.rendererRight.screenToWorld(sx, sy);
          const hitWire = this.rendererRight.findWireAt(world.x, world.y, 16);
          if (hitWire) {
            this.pushHistory(rTab);
            this.addWaypointToWire(hitWire, world, this.rendererRight);
            this.commitHistory(rTab);
            this.saveTabsToStorage();
            this.rendererRight.render();
          }
        });

        this.attachPaletteDrop(canvas, () => this.getRightTab(), () => this.rendererRight);
      }

      /**
       * Right-Click Interaction & Floating Context Menu
       */
      initContextMenuEvents() {
        const canvas = this.gridCanvas;

        canvas.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          if (this.splitScreenMode && this.activePane !== 'left') {
            this.setActivePane('left');
          }
          const rect = canvas.getBoundingClientRect();
          const sx = e.clientX - rect.left;
          const sy = e.clientY - rect.top;
          const world = this.renderer.screenToWorld(sx, sy);

          if (this.renderer.activeWireDrag) {
            const snapX = Math.round(world.x / GRID_SIZE) * GRID_SIZE;
            const snapY = Math.round(world.y / GRID_SIZE) * GRID_SIZE;
            this.finishActiveWireAtPoint({ x: snapX, y: snapY });
            return;
          }


          const hitProbe = this.renderer.findProbeAt(world.x, world.y);
          if (hitProbe) {
            this.selectItem(null, null, hitProbe.id);
            this.highlightInspector();
            this.showProbeContextMenu(e.clientX, e.clientY, hitProbe);
            return;
          }

          const hitTerminus = this.renderer.findOpenTerminusAt(world.x, world.y, 12);
          if (hitTerminus) {
            this.selectItem(null, hitTerminus.wire.id);
            this.highlightInspector();
            this.showContextMenu(e.clientX, e.clientY, null, hitTerminus.wire, world);
            return;
          }

          const hitWp = this.renderer.findWaypointAt(world.x, world.y, 10);
          if (hitWp) {
            this.selectItem(null, hitWp.wire.id);
            this.highlightInspector();
            this.showWaypointContextMenu(e.clientX, e.clientY, hitWp, world);
            return;
          }

          const hitComp = this.renderer.findComponentAt(world.x, world.y);
          const hitWire = !hitComp ? this.renderer.findWireAt(world.x, world.y) : null;

          const selComps = this.renderer.selectedCompIds || new Set();
          const selWires = this.renderer.selectedWireIds || new Set();
          const totalSel = selComps.size + selWires.size;

          if (hitComp) {
            if (selComps.has(hitComp.id) && totalSel > 1) {
              this.highlightInspector();
              this.showContextMenu(e.clientX, e.clientY, null, null, world, true);
            } else {
              this.selectItem(hitComp.id, null);
              this.highlightInspector();
              this.showContextMenu(e.clientX, e.clientY, hitComp, null, world);
            }
          } else if (hitWire) {
            if (selWires.has(hitWire.id) && totalSel > 1) {
              this.highlightInspector();
              this.showContextMenu(e.clientX, e.clientY, null, null, world, true);
            } else {
              this.selectItem(null, hitWire.id);
              this.highlightInspector();
              this.showContextMenu(e.clientX, e.clientY, null, hitWire, world);
            }
          } else {
            this.showContextMenu(e.clientX, e.clientY, null, null, world);
          }
        });

        window.addEventListener('mousedown', (e) => {
          if (this.contextMenuEl && !this.contextMenuEl.contains(e.target)) {
            this.hideContextMenu();
          }
        });

        window.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            this.hideContextMenu();
          }
        });
      }

      // Keeps the context menu fully inside the viewport. The menu is scaled with CSS zoom
      // (--ui-scale), so left/top/max-height are set in unzoomed px while the viewport maths
      // uses the zoomed (visual) size.
      positionContextMenu(clientX, clientY) {
        const menu = this.contextMenuEl;
        if (!menu) return;
        const margin = 12;
        const vw = window.innerWidth || 0;
        const vh = window.innerHeight || 0;
        let zoom = Number(this.uiScale) || 1;
        try {
          const z = parseFloat(window.getComputedStyle?.(menu)?.zoom);
          if (Number.isFinite(z) && z > 0) zoom = z;
        } catch (_) { /* mock DOM */ }
        menu.style.display = 'block';
        menu.style.left = '0px';
        menu.style.top = '0px';
        menu.style.maxHeight = vh > 0 ? `${Math.max(80, (vh - margin * 2) / zoom)}px` : '';
        menu.style.overflowY = 'auto';
        menu.scrollTop = 0;
        // Measure without the scale-in animation, otherwise the size is ~4 % too small.
        menu.style.animation = 'none';
        const rect = menu.getBoundingClientRect ? menu.getBoundingClientRect() : null;
        menu.style.animation = '';
        const mw = (rect && rect.width) || (menu.offsetWidth || 210) * zoom;
        const mh = (rect && rect.height) || (menu.offsetHeight || 160) * zoom;
        let px = clientX;
        let py = clientY;
        if (vw > 0 && px + mw > vw - margin) px = clientX - mw;
        if (vw > 0 && px + mw > vw - margin) px = vw - mw - margin;
        if (vh > 0 && py + mh > vh - margin) py = vh - mh - margin;
        px = Math.max(10, px);
        py = Math.max(10, py);
        menu.style.left = `${px / zoom}px`;
        menu.style.top = `${py / zoom}px`;
      }

      hideContextMenu() {
        if (this.contextMenuEl) {
          this.contextMenuEl.style.display = 'none';
          this.contextMenuEl.innerHTML = '';
        }
      }

      showWaypointContextMenu(clientX, clientY, hitWp, worldPos) {
        const menu = this.contextMenuEl;
        menu.innerHTML = '';

        const wpIdx = hitWp.waypointIndex !== undefined ? hitWp.waypointIndex : (hitWp.index || 0);
        const posX = hitWp.x !== undefined ? hitWp.x : (hitWp.point ? hitWp.point.x : (worldPos ? worldPos.x : 0));
        const posY = hitWp.y !== undefined ? hitWp.y : (hitWp.point ? hitWp.point.y : (worldPos ? worldPos.y : 0));

        const header = document.createElement('div');
        header.className = 'ctx-header';
        header.innerHTML = `
          <span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.waypoint} Eckpunkt #${wpIdx + 1}</span>
          <span style="font-size:9.5px;color:var(--text-muted);">${Math.round(posX)}, ${Math.round(posY)}</span>
        `;
        menu.appendChild(header);

        const delWpItem = document.createElement('div');
        delWpItem.className = 'ctx-item danger';
        delWpItem.innerHTML = `<span>${ICONS.trash}</span> <span>Diesen Eckpunkt löschen</span>`;
        delWpItem.addEventListener('click', () => {
          this.removeWaypointFromWire(hitWp.wire, wpIdx);
          this.commitHistory(this.getActiveTab());
          this.refreshAll();
          this.hideContextMenu();
        });
        menu.appendChild(delWpItem);

        const delWireItem = document.createElement('div');
        delWireItem.className = 'ctx-item danger';
        delWireItem.innerHTML = `<span>${ICONS.trash}</span> <span>Ganze Leitung löschen</span>`;
        delWireItem.addEventListener('click', () => {
          this.circuit.removeWire(hitWp.wire.id, this.ringBuffer);
          this.selectItem(null, null);
          this.commitHistory(this.getActiveTab());
          this.refreshAll();
          this.hideContextMenu();
          this.showToast('Leitung gelöscht');
        });
        menu.appendChild(delWireItem);

        const div = document.createElement('div');
        div.className = 'ctx-divider';
        menu.appendChild(div);

        const cleanBendsWire = document.createElement('div');
        cleanBendsWire.className = 'ctx-item';
        cleanBendsWire.innerHTML = `<span>${ICONS.autoRoute}</span> <span>Begradigen</span>`;
        cleanBendsWire.addEventListener('click', () => {
          this.cleanWireWaypoints(hitWp.wire);
          this.commitHistory(this.getActiveTab());
          this.refreshAll();
          this.hideContextMenu();
          this.showToast('Leitung begradigt');
        });
        menu.appendChild(cleanBendsWire);

        const resetWpsItem = document.createElement('div');
        resetWpsItem.className = 'ctx-item';
        resetWpsItem.innerHTML = `<span>${ICONS.autoRoute}</span> <span>Neu verlegen (Auto)</span>`;
        resetWpsItem.addEventListener('click', () => {
          hitWp.wire.waypoints = [];
          hitWp.wire.channelOffset = 0;
          this.commitHistory(this.getActiveTab());
          this.refreshAll();
          this.hideContextMenu();
        });
        menu.appendChild(resetWpsItem);

        const inspectItem = document.createElement('div');
        inspectItem.className = 'ctx-item';
        inspectItem.innerHTML = `<span>${ICONS.wrench}</span> <span>Im Inspector anzeigen</span>`;
        inspectItem.addEventListener('click', () => {
          this.selectItem(null, hitWp.wire.id);
          this.highlightInspector();
          this.hideContextMenu();
        });
        menu.appendChild(inspectItem);

        this.positionContextMenu(clientX, clientY);
      }

      showContextMenu(clientX, clientY, comp, wire, worldPos, isMulti = false) {
        const menu = this.contextMenuEl;
        menu.innerHTML = '';

        const selComps = this.renderer.selectedCompIds || new Set();
        const selWires = this.renderer.selectedWireIds || new Set();
        const totalSel = selComps.size + selWires.size;

        if (isMulti || (totalSel > 1 && ((comp && selComps.has(comp.id)) || (wire && selWires.has(wire.id))))) {
          const header = document.createElement('div');
          header.className = 'ctx-header';
          header.innerHTML = `
            <span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.copy} Mehrfachauswahl</span>
            <span style="font-size:9.5px;color:var(--text-muted);">${selComps.size} Bauteil(e), ${selWires.size} Leitung(en)</span>
          `;
          menu.appendChild(header);

          const openInspect = document.createElement('div');
          openInspect.className = 'ctx-item';
          openInspect.innerHTML = `<span>${ICONS.wrench}</span> <span>Im Inspector anzeigen</span>`;
          openInspect.addEventListener('click', () => {
            this.highlightInspector();
            this.hideContextMenu();
          });
          menu.appendChild(openInspect);

          if (selComps.size >= 2) {
            const addAction = (icon, text, fn) => {
              const item = document.createElement('div');
              item.className = 'ctx-item';
              item.innerHTML = `<span>${icon}</span> <span>${text}</span>`;
              item.addEventListener('click', () => { this.hideContextMenu(); fn(); });
              menu.appendChild(item);
            };
            const sep = document.createElement('div');
            sep.className = 'ctx-divider';
            menu.appendChild(sep);
            addAction(ICONS.autoLayout, 'Alles anordnen (A)', () => this.runAlignAction('all'));
          }

          if (selComps.size >= 1) {
            const saveModule = document.createElement('div');
            saveModule.className = 'ctx-item';
            saveModule.innerHTML = `<span>${ICONS.copy}</span> <span>Als eigenes Modul speichern…</span>`;
            saveModule.addEventListener('click', () => {
              this.hideContextMenu();
              this.saveSelectionAsModule();
            });
            menu.appendChild(saveModule);
          }

          const div = document.createElement('div');
          div.className = 'ctx-divider';
          menu.appendChild(div);

          const dupItem = document.createElement('div');
          dupItem.className = 'ctx-item';
          dupItem.innerHTML = `<span>${ICONS.copy}</span> <span>Auswahl duplizieren (Strg+D)</span>`;
          dupItem.addEventListener('click', () => {
            this.duplicateSelection();
            this.highlightInspector();
            this.refreshAll();
            this.hideContextMenu();
          });
          menu.appendChild(dupItem);

          const delItem = document.createElement('div');
          delItem.className = 'ctx-item danger ctx-danger-btn';
          delItem.innerHTML = `<span>${ICONS.trash}</span> <span>Auswahl löschen (Entf)</span>`;
          delItem.addEventListener('click', () => {
            const wireIds = Array.from(selWires);
            const compIds = Array.from(selComps);
            wireIds.forEach(wid => this.circuit.removeWire(wid, this.ringBuffer));
            compIds.forEach(cid => this.circuit.removeComponent(cid, this.ringBuffer));
            this.selectItem(null, null);
            this.refreshAll();
            this.hideContextMenu();
          });
          menu.appendChild(delItem);

        } else if (comp) {
          const header = document.createElement('div');
          header.className = 'ctx-header';
          header.innerHTML = `
            <span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.settings} ${escapeHtml(comp.params.label || comp.type)}</span>
            <span style="font-size:9.5px;color:var(--text-muted);">${escapeHtml(comp.type)}</span>
          `;
          menu.appendChild(header);

          const openInspect = document.createElement('div');
          openInspect.className = 'ctx-item';
          openInspect.innerHTML = `<span>${ICONS.wrench}</span> <span>Im Inspector anzeigen</span>`;
          openInspect.addEventListener('click', () => {
            this.highlightInspector();
            this.hideContextMenu();
          });
          menu.appendChild(openInspect);

          const canInvertOut = comp.outputs && comp.outputs.length > 0 && !['SWITCH', 'BUTTON', 'CLOCK', 'CONST', 'INPUT_PIN', 'OUTPUT_PIN'].includes(comp.type);
          const canInvertIn = comp.inputs && comp.inputs.length > 0 && !['PROBE', 'INPUT_PIN', 'OUTPUT_PIN'].includes(comp.type);

          if (canInvertOut) {
            const isOutInv = comp.params.invertedOutput !== undefined ? Boolean(comp.params.invertedOutput) : (comp.type === 'NOT' || comp.type === 'NAND' || comp.type === 'NOR' || comp.type === 'XNOR');
            const invOutItem = document.createElement('div');
            invOutItem.className = 'ctx-item';
            invOutItem.innerHTML = `<span>${isOutInv ? ICONS.check : ICONS.circle}</span> <span>Ausgang invertieren (○)</span>`;
            invOutItem.addEventListener('click', () => {
              comp.params.invertedOutput = !isOutInv;
              this.circuit.syncImmediateWireLevels();
              this.inspector.render(comp.id, null);
              this.refreshAll();
              this.hideContextMenu();
            });
            menu.appendChild(invOutItem);
          }

          if (canInvertIn) {
            const inInvLabel = document.createElement('div');
            inInvLabel.className = 'ctx-sub-label';
            inInvLabel.textContent = 'Eingänge invertieren (○):';
            menu.appendChild(inInvLabel);

            const inInvRow = document.createElement('div');
            inInvRow.className = 'ctx-sub-row';
            for (let i = 0; i < comp.inputs.length; i++) {
              const pin = comp.inputs[i];
              const isInv = Boolean(comp.params.invertedInputs && comp.params.invertedInputs[i]);
              const chip = document.createElement('span');
              chip.className = 'ctx-chip' + (isInv ? ' active' : '');
              const pinLabel = pin.name || `X${i + 1}`;
              chip.textContent = `○ ${pinLabel}`;
              chip.title = `Eingang ${pinLabel} ${isInv ? 'ent-negieren' : 'negieren'}`;
              chip.addEventListener('click', () => {
                if (!Array.isArray(comp.params.invertedInputs)) {
                  comp.params.invertedInputs = new Array(comp.inputs.length).fill(false);
                }
                comp.params.invertedInputs[i] = !isInv;
                this.circuit.syncImmediateWireLevels();
                this.inspector.render(comp.id, null);
                this.refreshAll();
                this.hideContextMenu();
              });
              inInvRow.appendChild(chip);
            }
            menu.appendChild(inInvRow);
          }

          if (this.renderer.isGate(comp.type) && comp.type !== 'NOT') {
            const subLabel = document.createElement('div');
            subLabel.className = 'ctx-sub-label';
            subLabel.textContent = 'Eingänge (n):';
            menu.appendChild(subLabel);

            const row = document.createElement('div');
            row.className = 'ctx-sub-row';
            [2, 3, 4, 8].forEach(cnt => {
              const chip = document.createElement('span');
              chip.className = 'ctx-chip' + (comp.params.numInputs === cnt ? ' active' : '');
              chip.textContent = `${cnt}`;
              chip.addEventListener('click', () => {
                this.circuit.updateGateInputCount(comp.id, cnt);
                this.inspector.render(comp.id, null);
                this.refreshAll();
                this.hideContextMenu();
              });
              row.appendChild(chip);
            });
            menu.appendChild(row);
          }

          if (comp.type === 'SWITCH' || comp.type === 'INPUT_PIN') {
            const toggleItem = document.createElement('div');
            toggleItem.className = 'ctx-item';
            const nextVal = comp.state.value === 1 ? 0 : 1;
            toggleItem.innerHTML = `<span>⚡</span> <span>Umschalten auf ${nextVal}</span>`;
            toggleItem.addEventListener('click', () => {
              comp.state.value = nextVal;
              comp.outputs[0].value = nextVal;
              comp.nextOutputs[0] = nextVal;
              if (this.engine.mode === 'sim') {
                this.circuit.updateWireLevelsFromDrivers();
              } else {
                this.circuit.syncImmediateWireLevels();
              }
              this.inspector.render(comp.id, null);
              this.refreshAll();
              this.hideContextMenu();
            });
            menu.appendChild(toggleItem);
          }

          if (comp.type === 'CLOCK') {
            const subLabel = document.createElement('div');
            subLabel.className = 'ctx-sub-label';
            subLabel.textContent = 'Halbperiode T½:';
            menu.appendChild(subLabel);

            const row = document.createElement('div');
            row.className = 'ctx-sub-row';
            const curHigh = Number.isFinite(comp.params.highTicks) ? comp.params.highTicks : comp.params.halfPeriod;
            const curLow = Number.isFinite(comp.params.lowTicks) ? comp.params.lowTicks : comp.params.halfPeriod;
            [1, 2, 5, 10, 20].forEach(hp => {
              const chip = document.createElement('span');
              chip.className = 'ctx-chip' + (curHigh === hp && curLow === hp ? ' active' : '');
              chip.textContent = `${hp}T`;
              chip.addEventListener('click', () => {
                comp.params.halfPeriod = hp;
                comp.params.highTicks = hp;
                comp.params.lowTicks = hp;
                this.inspector.render(comp.id, null);
                this.refreshAll();
                this.hideContextMenu();
              });
              row.appendChild(chip);
            });
            menu.appendChild(row);
          }

          if (comp.type === 'COUNTER') {
            const modeItem = document.createElement('div');
            modeItem.className = 'ctx-item';
            const nextMode = comp.params.mode === 'bcd' ? 'binary' : 'bcd';
            modeItem.innerHTML = `<span>${ICONS.refresh}</span> <span>Modus: ${nextMode === 'bcd' ? 'Zu BCD (mod 10)' : 'Zu Binär (mod 16)'}</span>`;
            modeItem.addEventListener('click', () => {
              comp.params.mode = nextMode;
              if (nextMode === 'bcd' && comp.state.count >= 10) comp.state.count = 0;
              this.inspector.render(comp.id, null);
              this.refreshAll();
              this.hideContextMenu();
            });
            menu.appendChild(modeItem);
          }

          if (comp.type === 'LED' || comp.type === 'SEVEN_SEG' || comp.type === 'HEX_DISPLAY') {
            const subLabel = document.createElement('div');
            subLabel.className = 'ctx-sub-label';
            subLabel.textContent = 'Leuchtfarbe:';
            menu.appendChild(subLabel);

            const row = document.createElement('div');
            row.className = 'ctx-sub-row';
            Object.keys(LED_COLORS).forEach(cKey => {
              const chip = document.createElement('span');
              chip.className = 'ctx-chip' + (comp.params.color === cKey ? ' active' : '');
              chip.textContent = LED_COLORS[cKey].label;
              chip.addEventListener('click', () => {
                comp.params.color = cKey;
                this.inspector.render(comp.id, null);
                this.refreshAll();
                this.hideContextMenu();
              });
              row.appendChild(chip);
            });
            menu.appendChild(row);
          }

          const div = document.createElement('div');
          div.className = 'ctx-divider';
          menu.appendChild(div);

          const dupItem = document.createElement('div');
          dupItem.className = 'ctx-item';
          dupItem.innerHTML = `<span>${ICONS.copy}</span> <span>Bauteil duplizieren</span>`;
          dupItem.addEventListener('click', () => {
            const newComp = this.circuit.addComponent(
              comp.type,
              comp.x + 40,
              comp.y + 40,
              { ...comp.params, label: comp.params.label ? `${comp.params.label}_2` : undefined }
            );
            if (newComp) {
              const sn = this.snapOpenWiresToComponent(newComp);
              if (sn > 0) this.showToast(sn === 1 ? '1 offene Leitung eingerastet' : `${sn} offene Leitungen eingerastet`);
            }
            this.selectItem(newComp ? newComp.id : null, null);
            this.highlightInspector();
            this.refreshAll();
            this.hideContextMenu();
          });
          menu.appendChild(dupItem);

          const delItem = document.createElement('div');
          delItem.className = 'ctx-item danger ctx-danger-btn';
          delItem.innerHTML = `<span>${ICONS.trash}</span> <span>Bauteil löschen</span>`;
          delItem.addEventListener('click', () => {
            this.circuit.removeComponent(comp.id, this.ringBuffer);
            this.selectItem(null, null);
            this.refreshAll();
            this.hideContextMenu();
          });
          menu.appendChild(delItem);

        } else if (wire) {
          const header = document.createElement('div');
          header.className = 'ctx-header';
          header.innerHTML = `
            <span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.wire} Leitung</span>
            <span style="font-size:9.5px;color:var(--text-muted);">${wire.level ? 'HIGH (1)' : 'LOW (0)'}</span>
          `;
          menu.appendChild(header);

          const addProbeItem = document.createElement('div');
          addProbeItem.className = 'ctx-item';
          addProbeItem.innerHTML = `<span>${ICONS.probe}</span> <span>Messpunkt setzen</span>`;
          addProbeItem.addEventListener('click', () => {
            this.checkpointHistory();
            const pts = this.renderer.getWirePolyline(wire);
            const ratio = worldPos ? this.renderer.getProjectedRatioOnPolyline(pts, worldPos) : 0.5;
            const probe = this.circuit.addProbe(wire.id, {
              ...this.getDefaultParamsForNewComponent('PROBE'),
              offsetRatio: ratio
            });
            if (probe) {
              this.selectItem(null, null, probe.id);
              this.highlightInspector();
              this.refreshAll();
            }
            this.hideContextMenu();
          });
          menu.appendChild(addProbeItem);

          const delWire = document.createElement('div');
          delWire.className = 'ctx-item danger';
          delWire.innerHTML = `<span>${ICONS.trash}</span> <span>Leitung löschen</span>`;
          delWire.addEventListener('click', () => {
            this.checkpointHistory();
            this.circuit.removeWire(wire.id, this.ringBuffer);
            this.selectItem(null, null);
            this.refreshAll();
            this.hideContextMenu();
          });
          menu.appendChild(delWire);

          const wireQuickDiv = document.createElement('div');
          wireQuickDiv.className = 'ctx-divider';
          menu.appendChild(wireQuickDiv);

          const openInspect = document.createElement('div');
          openInspect.className = 'ctx-item';
          openInspect.innerHTML = `<span>${ICONS.wrench}</span> <span>Im Inspector anzeigen</span>`;
          openInspect.addEventListener('click', () => {
            this.highlightInspector();
            this.hideContextMenu();
          });
          menu.appendChild(openInspect);

          const branchItem = document.createElement('div');
          branchItem.className = 'ctx-item';
          branchItem.innerHTML = `<span>${ICONS.wire}</span> <span>Hier abzweigen</span>`;
          branchItem.addEventListener('click', () => {
            const pts = this.renderer.getWirePolyline(wire);
            const proj = this.renderer.getClosestPointOnPolyline(pts, worldPos);
            const startX = proj ? Math.round(proj.x / GRID_SIZE) * GRID_SIZE : Math.round(worldPos.x / GRID_SIZE) * GRID_SIZE;
            const startY = proj ? Math.round(proj.y / GRID_SIZE) * GRID_SIZE : Math.round(worldPos.y / GRID_SIZE) * GRID_SIZE;
            this.renderer.activeWireDrag = {
              fromWireId: wire.id,
              fromPoint: { x: startX, y: startY },
              compId: null,
              isOutput: true,
              startX,
              startY,
              waypoints: [],
              currX: worldPos.x,
              currY: worldPos.y
            };
            this.hideContextMenu();
            this.renderer.render();
          });
          menu.appendChild(branchItem);

          const styleItem = document.createElement('div');
          styleItem.className = 'ctx-item';
          const isDiag = wire.style === 'diagonal';
          const diagAllowed = this.allowDiagonalWires !== false;
          if (!diagAllowed && !isDiag) {
            styleItem.style.opacity = '0.5';
            styleItem.style.cursor = 'not-allowed';
            styleItem.title = 'Schräge Leitungen sind in den Einstellungen deaktiviert';
            styleItem.innerHTML = `<span>${ICONS.autoRoute}</span> <span>Verlegungsart: Nur Rechtwinklig (Schräg deaktiviert)</span>`;
          } else {
            styleItem.innerHTML = `<span>${ICONS.autoRoute}</span> <span>Verlegungsart: ${isDiag ? 'Zu Rechtwinklig' : 'Zu Diagonal'}</span>`;
            styleItem.addEventListener('click', () => {
              this.checkpointHistory();
              wire.style = isDiag ? 'orthogonal' : 'diagonal';
              this.inspector.render(null, wire.id);
              this.refreshAll();
              this.hideContextMenu();
            });
          }
          menu.appendChild(styleItem);

          const addWpItem = document.createElement('div');
          addWpItem.className = 'ctx-item';
          addWpItem.innerHTML = `<span>${ICONS.plus}</span> <span>Eckpunkt hier hinzufügen</span>`;
          addWpItem.addEventListener('click', () => {
            this.checkpointHistory();
            this.addWaypointToWire(wire, worldPos);
            this.inspector.render(null, wire.id);
            this.refreshAll();
            this.hideContextMenu();
          });
          menu.appendChild(addWpItem);

          const cleanBendsWire = document.createElement('div');
          cleanBendsWire.className = 'ctx-item';
          cleanBendsWire.innerHTML = `<span>${ICONS.autoRoute}</span> <span>Begradigen</span>`;
          cleanBendsWire.addEventListener('click', () => {
            this.checkpointHistory();
            this.cleanWireWaypoints(wire);
            this.inspector.render(null, wire.id);
            this.refreshAll();
            this.hideContextMenu();
            this.showToast('Leitung begradigt');
          });
          menu.appendChild(cleanBendsWire);

          const autoRouteWire = document.createElement('div');
          autoRouteWire.className = 'ctx-item';
          autoRouteWire.innerHTML = `<span>${ICONS.autoRoute}</span> <span>Neu verlegen (Auto)</span>`;
          autoRouteWire.addEventListener('click', () => {
            this.checkpointHistory();
            wire.waypoints = [];
            wire.channelOffset = 0;
            this.inspector.render(null, wire.id);
            this.refreshAll();
            this.hideContextMenu();
          });
          menu.appendChild(autoRouteWire);

        } else {
          const header = document.createElement('div');
          header.className = 'ctx-header';
          header.innerHTML = `
            <span>Arbeitsfläche</span>
            <span style="font-size:9.5px;color:var(--text-muted);">${Math.round(worldPos.x)}, ${Math.round(worldPos.y)}</span>
          `;
          menu.appendChild(header);

          const subG = document.createElement('div');
          subG.className = 'ctx-sub-label';
          subG.textContent = 'Gatter einfügen:';
          menu.appendChild(subG);

          const gateRow = document.createElement('div');
          gateRow.className = 'ctx-sub-row';
          ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR'].forEach(gt => {
            const chip = document.createElement('span');
            chip.className = 'ctx-chip';
            chip.textContent = gt;
            chip.addEventListener('click', () => {
              const c = this.circuit.addComponent(gt, worldPos.x - 30, worldPos.y - 20, this.getDefaultParamsForNewComponent(gt));
              this.selectItem(c.id, null);
              this.highlightInspector();
              this.refreshAll();
              this.hideContextMenu();
            });
            gateRow.appendChild(chip);
          });
          menu.appendChild(gateRow);

          const subS = document.createElement('div');
          subS.className = 'ctx-sub-label';
          subS.textContent = 'Quellen & Anzeigen:';
          menu.appendChild(subS);

          const srcRow = document.createElement('div');
          srcRow.className = 'ctx-sub-row';
          [
            { t: 'SWITCH', l: 'Schalter' },
            { t: 'BUTTON', l: 'Taster' },
            { t: 'CLOCK',  l: 'Takt' },
            { t: 'INPUT_PIN', l: 'Eingangspin' },
            { t: 'OUTPUT_PIN', l: 'Ausgangspin' },
            { t: 'LED',    l: 'LED' },
            { t: 'PROBE',  l: 'Probe' }
          ].forEach(item => {
            const chip = document.createElement('span');
            chip.className = 'ctx-chip';
            chip.textContent = item.l;
            chip.addEventListener('click', () => {
              const c = this.circuit.addComponent(item.t, worldPos.x - 30, worldPos.y - 20, this.getDefaultParamsForNewComponent(item.t));
              this.selectItem(c.id, null);
              this.highlightInspector();
              this.refreshAll();
              this.hideContextMenu();
            });
            srcRow.appendChild(chip);
          });
          menu.appendChild(srcRow);

          if (this.engine.mode === 'edit') {
            const div2 = document.createElement('div');
            div2.className = 'ctx-divider';
            menu.appendChild(div2);

            const autoLayoutAll = document.createElement('div');
            autoLayoutAll.className = 'ctx-item';
            autoLayoutAll.innerHTML = `<span>${ICONS.autoLayout}</span> <span>Alles anordnen</span>`;
            autoLayoutAll.addEventListener('click', () => {
              this.hideContextMenu();
              this.autoAlign({ scope: 'all' });
            });
            menu.appendChild(autoLayoutAll);

            const autoRouteAll = document.createElement('div');
            autoRouteAll.className = 'ctx-item';
            autoRouteAll.innerHTML = `<span>${ICONS.autoRoute}</span> <span>Nur Leitungen neu verlegen</span>`;
            autoRouteAll.addEventListener('click', () => {
              this.hideContextMenu();
              this.checkpointHistory();
              this.autoRouteAllWires();
              this.refreshAll();
              this.showToast('Alle Leitungen neu verlegt');
            });
            menu.appendChild(autoRouteAll);
          }

          const divTt = document.createElement('div');
          divTt.className = 'ctx-divider';
          menu.appendChild(divTt);

          const ttItem = document.createElement('div');
          ttItem.className = 'ctx-item';
          ttItem.innerHTML = `<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="12" y1="3" x2="12" y2="21"/></svg></span> <span>Wahrheitstabelle anzeigen (Strg+T)</span>`;
          ttItem.addEventListener('click', () => {
            this.openTruthTableModal();
            this.hideContextMenu();
          });
          menu.appendChild(ttItem);

          const synthItem = document.createElement('div');
          synthItem.className = 'ctx-item';
          synthItem.innerHTML = `<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l7-16h5"/><path d="M9 12h6"/><circle cx="19" cy="18" r="2"/></svg></span> <span>Boolescher Term / Synthese (Strg+B)</span>`;
          synthItem.addEventListener('click', () => {
            this.openBoolSynthModal();
            this.hideContextMenu();
          });
          menu.appendChild(synthItem);

          const resetView = document.createElement('div');
          resetView.className = 'ctx-item';
          resetView.innerHTML = `<span>${ICONS.zoom}</span> <span>Ansicht zentrieren (100%)</span>`;
          resetView.addEventListener('click', () => {
            this.renderer.panX = 40;
            this.renderer.panY = 40;
            this.setZoom(1.0);
            this.hideContextMenu();
          });
          menu.appendChild(resetView);
        }

        this.positionContextMenu(clientX, clientY);
      }

      showProbeContextMenu(clientX, clientY, probe) {
        const menu = this.contextMenuEl;
        menu.innerHTML = '';

        const header = document.createElement('div');
        header.className = 'ctx-header';
        header.innerHTML = `
          <span style="display:inline-flex;align-items:center;gap:6px;">${ICONS.probe} Messpunkt: ${escapeHtml(probe.name)}</span>
          <span style="font-size:9.5px;color:var(--text-muted);">${escapeHtml(probe.id)}</span>
        `;
        menu.appendChild(header);

        const openInspect = document.createElement('div');
        openInspect.className = 'ctx-item';
        openInspect.innerHTML = `<span>${ICONS.wrench}</span> <span>Im Inspector anzeigen</span>`;
        openInspect.addEventListener('click', () => {
          this.selectItem(null, null, probe.id);
          this.highlightInspector();
          this.hideContextMenu();
        });
        menu.appendChild(openInspect);

        const centerCanvas = document.createElement('div');
        centerCanvas.className = 'ctx-item';
        centerCanvas.innerHTML = `<span>${ICONS.zoom}</span> <span>Auf Arbeitsfläche anzeigen</span>`;
        centerCanvas.addEventListener('click', () => {
          this.selectItem(null, null, probe.id);
          this.highlightInspector();
          let pos = null;
          if (probe.compId) {
            const comp = this.circuit.getComponent(probe.compId);
            if (comp) pos = comp.getPinWorldPos(comp.type === 'INPUT_PIN', 0);
          } else {
            const wire = this.circuit.getWire ? this.circuit.getWire(probe.wireId) : this.circuit.wires.find(w => w.id === probe.wireId);
            if (wire) {
              const pts = this.renderer.getWirePolyline(wire);
              pos = this.renderer.getPointAlongPolyline(pts, probe.offsetRatio ?? 0.5);
            }
          }
          if (pos) {
            this.renderer.panX = this.gridCanvas.width / 2 - pos.x * this.renderer.zoom;
            this.renderer.panY = this.gridCanvas.height / 2 - pos.y * this.renderer.zoom;
            this.renderer.render();
          }
          this.hideContextMenu();
        });
        menu.appendChild(centerCanvas);

        const probeList = this.circuit.getProbes();
        const probeIdx = probeList.findIndex(p => p.id === probe.id);

        const moveUpItem = document.createElement('div');
        moveUpItem.className = 'ctx-item' + (probeIdx <= 0 ? ' disabled' : '');
        moveUpItem.innerHTML = `<span style="width:13px;text-align:center;">&#9650;</span> <span>${escapeHtml(I18N.phrase('Nach oben verschieben'))}</span>`;
        moveUpItem.addEventListener('click', () => {
          if (probeIdx > 0 && this.circuit.moveProbeBy(probe.id, -1)) {
            if (this.renderer.selectedProbeId === probe.id) {
              this.inspector.render(null, null, probe.id);
            }
            this.refreshAll();
          }
          this.hideContextMenu();
        });
        menu.appendChild(moveUpItem);

        const moveDownItem = document.createElement('div');
        moveDownItem.className = 'ctx-item' + (probeIdx === -1 || probeIdx >= probeList.length - 1 ? ' disabled' : '');
        moveDownItem.innerHTML = `<span style="width:13px;text-align:center;">&#9660;</span> <span>${escapeHtml(I18N.phrase('Nach unten verschieben'))}</span>`;
        moveDownItem.addEventListener('click', () => {
          if (probeIdx !== -1 && probeIdx < probeList.length - 1 && this.circuit.moveProbeBy(probe.id, 1)) {
            if (this.renderer.selectedProbeId === probe.id) {
              this.inspector.render(null, null, probe.id);
            }
            this.refreshAll();
          }
          this.hideContextMenu();
        });
        menu.appendChild(moveDownItem);

        const subLabel = document.createElement('div');
        subLabel.className = 'ctx-sub-label';
        subLabel.textContent = 'Signalfarbe:';
        menu.appendChild(subLabel);

        const colorRow = document.createElement('div');
        colorRow.className = 'ctx-sub-row';
        for (const col of PROBE_PALETTE) {
          const chip = document.createElement('span');
          chip.className = 'ctx-chip' + (probe.color === col ? ' active' : '');
          chip.style.backgroundColor = col;
          chip.style.width = '18px';
          chip.style.height = '18px';
          chip.style.padding = '0';
          chip.style.borderRadius = '50%';
          chip.style.border = probe.color === col ? '2px solid white' : '1px solid rgba(255,255,255,0.3)';
          chip.addEventListener('click', () => {
            probe.color = col;
            this.inspector.render(null, null, probe.id);
            this.refreshAll();
            this.hideContextMenu();
          });
          colorRow.appendChild(chip);
        }
        menu.appendChild(colorRow);

        const div = document.createElement('div');
        div.className = 'ctx-divider';
        menu.appendChild(div);

        const delItem = document.createElement('div');
        delItem.className = 'ctx-item danger';
        delItem.innerHTML = `<span>${ICONS.trash}</span> <span>Messpunkt entfernen</span>`;
        delItem.addEventListener('click', () => {
          this.circuit.removeProbe(probe.id, this.ringBuffer);
          this.selectItem(null, null);
          this.refreshAll();
          this.hideContextMenu();
        });
        menu.appendChild(delItem);

        this.positionContextMenu(clientX, clientY);
      }

      initAnalyzerEvents() {
        const panel = document.getElementById('analyzer-panel');
        const toggleBtn = document.getElementById('btn-analyzer-toggle');
        const chevron = document.getElementById('analyzer-chevron');
        const resizer = document.getElementById('analyzer-resizer');

        toggleBtn.addEventListener('click', () => {
          const isCollapsed = panel.classList.toggle('collapsed');
          chevron.innerHTML = isCollapsed ? ICONS.chevronUp : ICONS.chevronDown;
          setTimeout(() => {
            this.renderer.resize();
            this.analyzer.resize();
          }, 20);
        });

        let isResizing = false;
        let startY = 0;
        let startH = 215;

        resizer.addEventListener('mousedown', (e) => {
          isResizing = true;
          startY = e.clientY;
          startH = panel.getBoundingClientRect().height;
          document.body.style.cursor = 'ns-resize';
          document.body.style.userSelect = 'none';
          e.preventDefault();
        });

        window.addEventListener('mousemove', (e) => {
          if (!isResizing) return;
          this.applyAnalyzerDragHeight(startH + (startY - e.clientY));
        });

        window.addEventListener('mouseup', () => {
          if (isResizing) {
            isResizing = false;
            document.body.style.cursor = 'default';
            document.body.style.userSelect = '';
          }
        });

        const zoomSlider = document.getElementById('slider-time-zoom');
        const zoomLabel = document.getElementById('label-time-zoom');
        const formatZoomLabel = (v) => `${v < 1 ? v.toFixed(2) : (Math.round(v * 100) / 100)} px/T`;
        zoomSlider.addEventListener('input', (e) => {
          const val = Math.max(0.1, Math.min(32, parseFloat(e.target.value) || 12));
          this.analyzer.pixelsPerTick = val;
          zoomLabel.textContent = formatZoomLabel(val);
          this.analyzer.render();
        });
        attachSliderHoldRepeat(zoomSlider, (val) => {
          const num = Math.max(0.1, Math.min(32, Number(val) || 12));
          this.analyzer.pixelsPerTick = num;
          zoomLabel.textContent = formatZoomLabel(num);
          this.analyzer.render();
        });

        const scrollSlider = document.getElementById('slider-time-scroll');
        scrollSlider.addEventListener('input', (e) => {
          this.analyzer.scrollRatio = parseInt(e.target.value, 10) / 100;
          this.analyzer.render();
        });
        attachSliderHoldRepeat(scrollSlider, (val) => {
          this.analyzer.scrollRatio = val / 100;
          this.analyzer.render();
        });

        document.getElementById('btn-analyzer-clear').addEventListener('click', () => {
          this.ringBuffer.clear();
          this.analyzer.render();
        });

        const btnSetIn = document.getElementById('btn-analyzer-set-in');
        if (btnSetIn) {
          btnSetIn.addEventListener('click', () => {
            this.analyzer.setInPoint();
          });
        }

        const btnSetOut = document.getElementById('btn-analyzer-set-out');
        if (btnSetOut) {
          btnSetOut.addEventListener('click', () => {
            this.analyzer.setOutPoint();
          });
        }

        const btnLoop = document.getElementById('btn-analyzer-loop');
        if (btnLoop) {
          btnLoop.addEventListener('click', () => {
            this.analyzer.toggleLoopAnimation();
          });
        }

        const btnClearRange = document.getElementById('btn-analyzer-clear-range');
        if (btnClearRange) {
          btnClearRange.addEventListener('click', () => {
            this.analyzer.clearLoopRange();
          });
        }
      }

      refreshShortcutLabels() {
        SHORTCUT_DEFINITIONS.forEach(def => {
          if (!def.menuId) return;
          const item = document.getElementById(def.menuId);
          if (!item || typeof item.querySelector !== 'function') return;
          const span = item.querySelector('.menu-shortcut');
          if (span) span.textContent = formatShortcut(this.getShortcutBinding(def.id), I18N.currentLang);
        });
        if (typeof document.querySelectorAll === 'function') {
          document.querySelectorAll('[data-shortcut-display]').forEach(el => {
            const id = typeof el.getAttribute === 'function' ? el.getAttribute('data-shortcut-display') : null;
            if (SHORTCUT_LOOKUP[id]) el.textContent = formatShortcut(this.getShortcutBinding(id), I18N.currentLang);
          });
        }
      }

      renderShortcutSettings() {
        const list = document.getElementById('shortcut-list');
        if (!list) return;
        list.innerHTML = SHORTCUT_DEFINITIONS.map(def => {
          const label = I18N.t(def.label, def.label);
          const binding = this.getShortcutBinding(def.id);
          const display = formatShortcut(binding, I18N.currentLang);
          return `<div class="shortcut-row"><span>${escapeHtml(label)}</span><button type="button" class="shortcut-key" data-shortcut-id="${def.id}" data-shortcut-binding="${escapeHtml(binding)}">${escapeHtml(display)}</button></div>`;
        }).join('');
      }

      initShortcutSettingsEvents() {
        const list = document.getElementById('shortcut-list');
        if (list && typeof list.addEventListener === 'function') {
          list.addEventListener('click', e => {
            const target = e.target;
            const button = target && typeof target.closest === 'function' ? target.closest('.shortcut-key') : null;
            if (!button || typeof button.getAttribute !== 'function') return;
            const id = button.getAttribute('data-shortcut-id');
            if (SHORTCUT_LOOKUP[id]) this.captureShortcut(id, button);
          });
        }
        const reset = document.getElementById('btn-shortcuts-reset');
        if (reset && typeof reset.addEventListener === 'function') {
          reset.addEventListener('click', () => this.resetShortcutOverrides());
        }
      }

      captureShortcut(id, button) {
        if (this._shortcutCaptureHandler && typeof window.removeEventListener === 'function') {
          window.removeEventListener('keydown', this._shortcutCaptureHandler, true);
        }
        this.shortcutCaptureId = id;
        if (button) {
          button.textContent = I18N.t('settings.shortcuts_capturing');
          if (button.classList) button.classList.add('capturing');
        }
        this._shortcutCaptureHandler = (e) => {
          e.preventDefault();
          if (typeof e.stopPropagation === 'function') e.stopPropagation();
          window.removeEventListener('keydown', this._shortcutCaptureHandler, true);
          this._shortcutCaptureHandler = null;
          this.shortcutCaptureId = null;
          const combo = normalizeShortcutEvent(e);
          if (combo !== 'escape' && isValidShortcutBinding(combo) && this.setShortcutOverride(id, combo)) return;
          if (combo !== 'escape' && combo) this.showToast(I18N.t('settings.shortcuts_conflict'));
          this.renderShortcutSettings();
        };
        window.addEventListener('keydown', this._shortcutCaptureHandler, true);
      }

      getShortcutBinding(id) {
        const def = SHORTCUT_LOOKUP[id];
        if (!def) return '';
        const override = this.shortcutOverrides && typeof this.shortcutOverrides === 'object' ? this.shortcutOverrides[id] : null;
        return isValidShortcutBinding(override) ? override : def.default;
      }

      isShortcutConflict(binding, exceptId) {
        return SHORTCUT_DEFINITIONS.some(def => def.id !== exceptId && this.getShortcutBinding(def.id) === binding);
      }

      setShortcutOverride(id, binding) {
        const def = SHORTCUT_LOOKUP[id];
        if (!def || !isValidShortcutBinding(binding)) return false;
        if (binding !== def.default && this.isShortcutConflict(binding, id)) return false;
        if (!this.shortcutOverrides || typeof this.shortcutOverrides !== 'object' || Array.isArray(this.shortcutOverrides)) {
          this.shortcutOverrides = Object.create(null);
        }
        if (binding === def.default) delete this.shortcutOverrides[id];
        else this.shortcutOverrides[id] = binding;
        this.saveSettings();
        this.refreshShortcutLabels();
        this.renderShortcutSettings();
        return true;
      }

      resetShortcutOverrides() {
        this.shortcutOverrides = Object.create(null);
        this.saveSettings();
        this.refreshShortcutLabels();
        this.renderShortcutSettings();
      }

      isSuppressedDefaultShortcut(e) {
        const combo = normalizeShortcutEvent(e);
        if (!combo || !this.shortcutOverrides || typeof this.shortcutOverrides !== 'object') return false;
        if (combo === 'ctrl+shift+z' && isValidShortcutBinding(this.shortcutOverrides['edit.redo'])) return true;
        return SHORTCUT_DEFINITIONS.some(def => {
          const override = this.shortcutOverrides[def.id];
          return isValidShortcutBinding(override) && def.default === combo;
        });
      }

      dispatchShortcut(e) {
        const combo = normalizeShortcutEvent(e);
        if (!combo || (typeof this.isModalOpen === 'function' && this.isModalOpen())) return false;
        const def = SHORTCUT_DEFINITIONS.find(item => this.getShortcutBinding(item.id) === combo);
        if (!def || typeof def.run !== 'function') return false;
        if (def.mode === 'edit' && this.engine.mode === 'sim') return false;
        e.preventDefault();
        def.run(this);
        return true;
      }

      /**
       * Parses a typed clock value ("25", "25 Hz", "40 ms", "12,5") into whole Hz,
       * clamped to the simulator range 1–60. Returns null for unusable input.
       */
      parseFreqInput(text) {
        const raw = String(text == null ? '' : text).trim().toLowerCase().replace(',', '.');
        const m = raw.match(/^(\d+(?:\.\d*)?|\.\d+)\s*(hz|ms)?$/);
        if (!m) return null;
        const num = parseFloat(m[1]);
        if (!Number.isFinite(num)) return null;
        let hz = num;
        if (m[2] === 'ms') {
          if (num <= 0) return null;
          hz = 1000 / num;
        }
        return Math.max(1, Math.min(60, Math.round(hz)));
      }

      /** Swaps a clock label (e.g. "11 Hz (91 ms)") for an inline input to type the value directly. */
      beginFreqValueEdit(labelEl) {
        if (!labelEl || this._freqEditLabel) return;
        const box = labelEl.closest ? labelEl.closest('.freq-control') : null;
        if (box && box.classList.contains('disabled')) return;
        const current = Math.max(1, Math.min(60, parseInt(this.engine && this.engine.frequency, 10) || 10));
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'freq-val-input';
        input.value = String(current);
        input.setAttribute('inputmode', 'numeric');
        input.setAttribute('maxlength', '8');
        input.setAttribute('aria-label', I18N.phrase('Takt in Hz (1–60)'));
        input.setAttribute('title', I18N.phrase('Wert 1–60 Hz eingeben (oder z. B. „40 ms“) · Enter übernimmt, Esc bricht ab'));

        this._freqEditLabel = labelEl;
        labelEl.classList.add('editing');
        labelEl.textContent = '';
        labelEl.appendChild(input);

        let done = false;
        const finish = (commit) => {
          if (done) return;
          done = true;
          const parsed = commit ? this.parseFreqInput(input.value) : null;
          this._freqEditLabel = null;
          labelEl.classList.remove('editing');
          try { labelEl.removeChild(input); } catch (_) { /* already detached */ }
          if (parsed !== null && typeof this.applyFrequency === 'function') {
            this.applyFrequency(parsed);
          } else if (typeof this.applyFrequency === 'function') {
            this.applyFrequency(current);
          }
          if (commit && parsed === null && String(input.value).trim() !== '') {
            this.showToast(I18N.phrase('Ungültiger Takt – erlaubt sind 1–60 Hz'));
          }
        };
        input.addEventListener('keydown', (e) => {
          e.stopPropagation();
          if (e.key === 'Enter') { e.preventDefault(); finish(true); if (labelEl.focus) labelEl.focus(); }
          else if (e.key === 'Escape') { e.preventDefault(); finish(false); if (labelEl.focus) labelEl.focus(); }
          else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            const base = this.parseFreqInput(input.value) || current;
            input.value = String(Math.max(1, Math.min(60, base + (e.key === 'ArrowUp' ? 1 : -1))));
          }
        });
        input.addEventListener('blur', () => finish(true));
        input.addEventListener('click', (e) => e.stopPropagation());
        if (typeof input.focus === 'function') input.focus();
        if (typeof input.select === 'function') input.select();
        return { input, finish };
      }

      /**
       * Maps a browser-zoom gesture (Ctrl/Cmd + '+', '-', '0') to a UI-scale action.
       * Returns 'in', 'out', 'reset' or null.
       */
      getBrowserZoomAction(e) {
        if (!e || !(e.ctrlKey || e.metaKey) || e.altKey) return null;
        const key = typeof e.key === 'string' ? e.key : '';
        const code = typeof e.code === 'string' ? e.code : '';
        if (key === '+' || key === '=' || code === 'NumpadAdd') return 'in';
        if (key === '-' || key === '_' || code === 'NumpadSubtract') return 'out';
        if (!e.shiftKey && (key === '0' || code === 'Digit0' || code === 'Numpad0')) return 'reset';
        return null;
      }

      /** Applies a browser-zoom action to the app's own UI scale setting instead of the page zoom. */
      applyBrowserZoomAction(action) {
        const before = this.uiScale;
        if (action === 'in') this.setUiScale(this.uiScale + 0.05);
        else if (action === 'out') this.setUiScale(this.uiScale - 0.05);
        else if (action === 'reset') this.setUiScale(1);
        else return false;
        if (this.uiScale !== before || action === 'reset') {
          this.showToast(`Oberflächengröße: ${Math.round(this.uiScale * 100)} %`);
        }
        return true;
      }

      /**
       * Browser zoom (Ctrl/Cmd +/-/0, Ctrl+wheel, trackpad pinch) drives the UI-scale setting so the
       * app chrome grows while the canvases stay crisp and keep their own zoom.
       */
      initBrowserZoomBridge() {
        if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
        window.addEventListener('keydown', (e) => {
          if (this._shortcutCaptureHandler) return; // a shortcut is being recorded
          const action = this.getBrowserZoomAction(e);
          if (!action) return;
          e.preventDefault();
          e.stopPropagation();
          this.applyBrowserZoomAction(action);
        }, true);

        this._browserZoomWheelAcc = 0;
        window.addEventListener('wheel', (e) => {
          // canvases and the analyzer handle Ctrl+wheel themselves (canvas zoom / time zoom)
          if (!e.ctrlKey || e.defaultPrevented) return;
          e.preventDefault();
          const dy = e.deltaMode === 1 ? e.deltaY * 16 : (e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY);
          this._browserZoomWheelAcc += dy;
          if (Math.abs(this._browserZoomWheelAcc) < 50) return;
          const action = this._browserZoomWheelAcc < 0 ? 'in' : 'out';
          this._browserZoomWheelAcc = 0;
          this.applyBrowserZoomAction(action);
        }, { passive: false });
      }

      initKeyboardEvents() {
        this.initBrowserZoomBridge();
        window.addEventListener('keydown', (e) => {
          const activeTag = document.activeElement ? document.activeElement.tagName : '';
          if (activeTag === 'INPUT' || activeTag === 'SELECT' || activeTag === 'TEXTAREA') {
            if (e.key === 'Escape') {
              this.closeAllModals();
            }
            return;
          }

          const isCtrl = e.ctrlKey || e.metaKey;

          if (this.isSuppressedDefaultShortcut(e)) return;
          if (this.dispatchShortcut(e)) return;

          if (isCtrl && e.key.toLowerCase() === 'z') {
            e.preventDefault();
            if (e.shiftKey) {
              this.redo();
            } else {
              this.undo();
            }
            return;
          } else if (isCtrl && e.key.toLowerCase() === 'y') {
            e.preventDefault();
            this.redo();
            return;
          } else if (isCtrl && e.key.toLowerCase() === 'n') {
            e.preventDefault();
            this.createNewTab();
            return;
          } else if (isCtrl && e.key.toLowerCase() === 'w') {
            e.preventDefault();
            this.closeTab(this.activeTabId);
            return;
          } else if (isCtrl && e.key.toLowerCase() === 's') {
            e.preventDefault();
            this.exportCircuitJSON();
            return;
          } else if (isCtrl && e.key.toLowerCase() === 'o') {
            e.preventDefault();
            this.importCircuitJSON();
            return;
          }

          if (isCtrl && e.key.toLowerCase() === 't') {
            e.preventDefault();
            this.openTruthTableModal();
            return;
          } else if (isCtrl && e.key.toLowerCase() === 'b') {
            e.preventDefault();
            this.openBoolSynthModal();
            return;
          }

          if (isCtrl && e.key.toLowerCase() === 'c') {
            e.preventDefault();
            this.copySelection();
            return;
          } else if (isCtrl && e.key.toLowerCase() === 'v') {
            e.preventDefault();
            this.pasteClipboard();
            return;
          } else if (isCtrl && e.key.toLowerCase() === 'a') {
            e.preventDefault();
            this.selectAll();
            return;
          } else if (isCtrl && e.key.toLowerCase() === 'd') {
            e.preventDefault();
            this.duplicateSelection();
            return;
          }

          if (this.isModalOpen()) {
            if (e.key === 'Escape') this.closeAllModals();
            return;
          }

          if (!isCtrl && !e.altKey) {
            const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
            const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
            if (k === 'a') {
              e.preventDefault();
              if (this.engine.mode === 'sim') return;
              this.runAlignAction('all');
              return;
            }
            if (k === 'l') {
              e.preventDefault();
              if (this.engine.mode === 'sim') return;
              this.runAlignAction('wires');
              return;
            }
            if (k === 'f') { e.preventDefault(); this.runAlignAction('fit'); return; }
            if (k === 'g') { e.preventDefault(); this.openScenarioGallery(); return; }
            if (k === '?') { e.preventDefault(); this.showModal('help-modal'); return; }
            if (k === '/') {
              const search = document.getElementById('palette-search-input');
              if (search && typeof search.focus === 'function') { e.preventDefault(); search.focus(); }
              return;
            }
            if (k === 'Tab') { e.preventDefault(); this.toggleMode(); return; }
            if (k === '+' || k === '=') { e.preventDefault(); this.setZoom(this.renderer.zoom * 1.15); return; }
            if (k === '-') { e.preventDefault(); this.setZoom(this.renderer.zoom / 1.15); return; }
            if (k === '0') { e.preventDefault(); this.renderer.panX = 40; this.renderer.panY = 40; this.setZoom(1.0); return; }
            if (k === '.' && this.engine.mode === 'sim' && !this.engine.running) {
              e.preventDefault();
              if (this.analyzer && this.analyzer.playheadOffset !== null) {
                this.analyzer.stepPlayhead(1);
              } else {
                this.engine.stepTick();
              }
              return;
            }
            if (k === ',' && this.engine.mode === 'sim' && !this.engine.running) {
              e.preventDefault();
              if (this.analyzer && this.analyzer.playheadOffset !== null) {
                this.analyzer.stepPlayhead(-1);
              } else {
                this.engine.stepBackTick();
              }
              return;
            }
            if (arrows[k]) {
              if (this.nudgeSelection(arrows[k][0], arrows[k][1])) e.preventDefault();
              return;
            }
          }

          if (e.key === 'Enter' && this.renderer.activeWireDrag) {
            e.preventDefault();
            const drag = this.renderer.activeWireDrag;
            const snapX = Math.round(drag.currX / GRID_SIZE) * GRID_SIZE;
            const snapY = Math.round(drag.currY / GRID_SIZE) * GRID_SIZE;
            this.finishActiveWireAtPoint({ x: snapX, y: snapY });
            return;
          }

          if (e.key === 'Escape' && this.pendingPlacement) {
            this.cancelPlacement();
            return;
          }
          if (e.key === 'Escape') {
            this.closeAllModals();
            if (this.renderer.activeWireDrag) {
              this.renderer.activeWireDrag = null;
              this.renderer.hoveredPin = null;
              if (this.gridCanvas) this.gridCanvas.style.cursor = 'default';
              this.renderer.render();
            }
            this.hideContextMenu();
          } else if (e.code === 'Space') {
            if (!this.spacePressed) {
              this.spacePressed = true;
              this._spaceDownAt = Date.now();
              this._spacePanned = false;
              this.gridCanvas.style.cursor = 'grab';
            }
            e.preventDefault();
          } else if (e.key === 'Delete' || e.key === 'Backspace') {
            if (true) {
              if (this.renderer.hoveredWaypoint) {
                const { wire, index, waypointIndex } = this.renderer.hoveredWaypoint;
                const wpIdx = waypointIndex !== undefined ? waypointIndex : (index || 0);
                this.removeWaypointFromWire(wire, wpIdx);
                this.renderer.hoveredWaypoint = null;
                this.refreshAll();
                return;
              }
              this.deleteSelection();
            }
          }
        });

        window.addEventListener('keyup', (e) => {
          if (e.code === 'Space') {
            const wasTap = this.spacePressed && !this._spacePanned && (Date.now() - (this._spaceDownAt || 0)) < 450;
            this.spacePressed = false;
            if (!this.isPanning) {
              this.gridCanvas.style.cursor = 'default';
            }
            if (wasTap && this.engine.mode === 'sim' && !this.isModalOpen()) {
              if (this.analyzer && this.analyzer.loopRange) {
                this.analyzer.toggleLoopAnimation();
                this.updateHUDAndToolbar();
              } else {
                this.engine.toggleRun();
              }
              this.updateScenarioGuide();
            }
          }
        });
      }

      initInspectorResizerEvents() {
        const inspector = document.getElementById('inspector');
        const resizer = document.getElementById('inspector-resizer');
        const btnToggle = document.getElementById('btn-inspector-toggle');
        const btnExpand = document.getElementById('btn-inspector-expand');

        if (!inspector || !resizer) return;

        const savedWidth = localStorage.getItem('logicsim_inspector_width');
        if (savedWidth) {
          const num = parseInt(savedWidth, 10);
          if (num >= 140 && num <= window.innerWidth * 0.55) {
            inspector.style.width = `${num}px`;
          }
        }

        let isResizing = false;
        let startX = 0;
        let startW = 265;
        let resizeDir = 1;

        resizer.addEventListener('mousedown', (e) => {
          if (inspector.classList.contains('collapsed')) return;
          isResizing = true;
          startX = e.clientX;
          startW = inspector.getBoundingClientRect().width;
          resizeDir = inspector.classList.contains('dock-right') ? -1 : 1;
          resizer.classList.add('resizing');
          document.body.style.cursor = 'ew-resize';
          document.body.style.userSelect = 'none';
          e.preventDefault();
        });

        window.addEventListener('mousemove', (e) => {
          if (!isResizing) return;
          const dx = (e.clientX - startX) * resizeDir;
          const maxW = Math.max(200, window.innerWidth * 0.55);
          const newW = Math.max(140, Math.min(maxW, startW + dx));
          inspector.style.width = `${Math.round(newW)}px`;
          this.renderer.resize();
        });

        window.addEventListener('mouseup', () => {
          if (isResizing) {
            isResizing = false;
            resizer.classList.remove('resizing');
            document.body.style.cursor = 'default';
            document.body.style.userSelect = '';
            localStorage.setItem('logicsim_inspector_width', inspector.style.width);
            this.renderer.resize();
          }
        });

        if (btnToggle) {
          btnToggle.addEventListener('click', () => this.setInspectorCollapsed(true));
        }

        if (btnExpand) {
          btnExpand.addEventListener('click', () => this.setInspectorCollapsed(false));
        }
      }

      initPointerFocusRelease() {
        // Mouse clicks on toolbar/palette buttons hand focus back so shortcuts and focus rings behave like a CAD tool
        if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;
        document.addEventListener('click', (e) => {
          if (!e || !e.detail || !e.target || typeof e.target.closest !== 'function') return;
          const btn = e.target.closest('#toolbar button, #tool-rail button, #sidebar-right button, #analyzer-header button');
          if (btn && typeof btn.blur === 'function') btn.blur();
        });
      }

      getDefaultPanelLayout() {
        return {
          inspector: { dock: 'left', x: 24, y: 24, collapsed: false },
          palette: { dock: 'right', x: 24, y: 24 }
        };
      }

      loadPanelLayout() {
        const layout = this.getDefaultPanelLayout();
        try {
          const raw = localStorage.getItem('logicsim_panel_layout');
          const parsed = raw ? JSON.parse(raw) : null;
          if (parsed && typeof parsed === 'object') {
            for (const key of Object.keys(layout)) {
              const src = parsed[key];
              if (!src || typeof src !== 'object') continue;
              if (PANEL_DOCK_SIDES.includes(src.dock)) layout[key].dock = src.dock;
              if (Number.isFinite(src.x)) layout[key].x = Math.round(src.x);
              if (Number.isFinite(src.y)) layout[key].y = Math.round(src.y);
              if (key === 'inspector' && typeof src.collapsed === 'boolean') layout[key].collapsed = src.collapsed;
            }
          }
        } catch (e) {
          // Malformed or unavailable storage: keep the default layout
        }
        return layout;
      }

      savePanelLayout() {
        try {
          localStorage.setItem('logicsim_panel_layout', JSON.stringify(this.panelLayout));
        } catch (e) {
          // Storage may be full or disabled
        }
      }

      getDockPanelElement(key) {
        return document.getElementById(key === 'palette' ? 'sidebar-right' : 'inspector');
      }

      clampFloatingPanel(key) {
        const st = this.panelLayout && this.panelLayout[key];
        const el = this.getDockPanelElement(key);
        const area = document.getElementById('main-area');
        if (!st || !el || !area || typeof area.getBoundingClientRect !== 'function') return;
        const a = area.getBoundingClientRect();
        const r = typeof el.getBoundingClientRect === 'function' ? el.getBoundingClientRect() : { width: 0 };
        const areaW = Number(a.width) || 0;
        const areaH = Number(a.height) || 0;
        const panelW = Math.min(Number(r.width) || 0, areaW);
        st.x = Math.max(0, Math.min(Math.max(0, areaW - panelW), Number.isFinite(st.x) ? st.x : 0));
        st.y = Math.max(0, Math.min(Math.max(0, areaH - 40), Number.isFinite(st.y) ? st.y : 0));
      }

      positionFloatingPanel(key) {
        const el = this.getDockPanelElement(key);
        const st = this.panelLayout && this.panelLayout[key];
        if (!el || !el.style || !st) return;
        if (st.dock === 'float') {
          this.clampFloatingPanel(key);
          el.style.left = `${st.x}px`;
          el.style.top = `${st.y}px`;
          const area = document.getElementById('main-area');
          const areaH = area && typeof area.getBoundingClientRect === 'function' ? (Number(area.getBoundingClientRect().height) || 0) : 0;
          el.style.maxHeight = areaH > 0 ? `${Math.max(120, Math.round(areaH - st.y - 8))}px` : '';
        } else {
          el.style.left = '';
          el.style.top = '';
          el.style.maxHeight = '';
        }
      }

      applyPanelLayout() {
        if (!this.panelLayout) this.panelLayout = this.getDefaultPanelLayout();
        for (const key of Object.keys(this.panelLayout)) {
          const el = this.getDockPanelElement(key);
          const st = this.panelLayout[key];
          if (!el || !el.classList || !st) continue;
          for (const side of PANEL_DOCK_SIDES) el.classList.remove(`dock-${side}`);
          el.classList.add(`dock-${st.dock}`);
          if (el.dataset) el.dataset.dock = st.dock;
          this.positionFloatingPanel(key);
        }
        this.setInspectorCollapsed(Boolean(this.panelLayout.inspector.collapsed), { persist: false, silent: true });
        this.refreshCanvasAfterPanelChange();
      }

      refreshCanvasAfterPanelChange() {
        if (this.renderer && typeof this.renderer.resize === 'function') this.renderer.resize();
        if (this.splitScreenMode && this.rendererRight && typeof this.rendererRight.resize === 'function') this.rendererRight.resize();
      }

      setPanelDock(key, dock, pos) {
        if (!this.panelLayout || !this.panelLayout[key] || !PANEL_DOCK_SIDES.includes(dock)) return false;
        const st = this.panelLayout[key];
        if (st.dock !== 'float') this.panelLastDock[key] = st.dock;
        st.dock = dock;
        if (pos && Number.isFinite(pos.x)) st.x = Math.round(pos.x);
        if (pos && Number.isFinite(pos.y)) st.y = Math.round(pos.y);
        this.applyPanelLayout();
        this.savePanelLayout();
        return true;
      }

      setInspectorCollapsed(collapsed, options = {}) {
        const { persist = true, silent = false } = options;
        const inspector = document.getElementById('inspector');
        const btnExpand = document.getElementById('btn-inspector-expand');
        if (!inspector || !inspector.classList) return;
        const on = Boolean(collapsed);
        inspector.classList.toggle('collapsed', on);
        if (this.panelLayout && this.panelLayout.inspector) this.panelLayout.inspector.collapsed = on;
        if (btnExpand && btnExpand.style) {
          const dockedRight = Boolean(this.panelLayout && this.panelLayout.inspector && this.panelLayout.inspector.dock === 'right');
          btnExpand.style.display = on ? 'block' : 'none';
          btnExpand.style.left = dockedRight ? 'auto' : '0';
          btnExpand.style.right = dockedRight ? '0' : 'auto';
          if (btnExpand.classList) btnExpand.classList.toggle('side-right', dockedRight);
        }
        if (persist) this.savePanelLayout();
        if (silent) return;
        this.refreshCanvasAfterPanelChange();
        if (!on && this.inspector && this.renderer && !this.renderer.selectedCompId && !this.renderer.selectedWireId) {
          this.inspector.render(null, null);
        }
        if (typeof this.updateScenarioGuide === 'function') this.updateScenarioGuide();
      }

      resetPanelLayout() {
        this.panelLayout = this.getDefaultPanelLayout();
        this.panelLastDock = { inspector: 'left', palette: 'right' };
        this.applyPanelLayout();
        this.savePanelLayout();
        if (typeof this.showToast === 'function') this.showToast(I18N.phrase('Panel-Layout zurückgesetzt'));
      }

      getDockZoneAt(clientX) {
        const area = document.getElementById('main-area');
        if (!area || typeof area.getBoundingClientRect !== 'function') return null;
        const a = area.getBoundingClientRect();
        const rail = document.getElementById('tool-rail');
        const railW = rail && typeof rail.getBoundingClientRect === 'function' ? (Number(rail.getBoundingClientRect().width) || 0) : 0;
        const left = Number(a.left) || 0;
        const right = left + (Number(a.width) || 0);
        if (clientX <= left + railW + PANEL_DOCK_ZONE_PX) return 'left';
        if (clientX >= right - PANEL_DOCK_ZONE_PX) return 'right';
        return null;
      }

      initPanelDocking() {
        this.panelLayout = this.loadPanelLayout();
        this.panelLastDock = {
          inspector: this.panelLayout.inspector.dock === 'float' ? 'left' : this.panelLayout.inspector.dock,
          palette: this.panelLayout.palette.dock === 'float' ? 'right' : this.panelLayout.palette.dock
        };
        this.applyPanelLayout();

        const area = document.getElementById('main-area');
        const overlay = document.getElementById('dock-overlay');
        const zones = overlay && typeof overlay.querySelectorAll === 'function' ? Array.from(overlay.querySelectorAll('[data-dock-zone]')) : [];
        const isControl = (target) => Boolean(target && typeof target.closest === 'function' && target.closest('button, input, select, textarea, kbd'));
        let drag = null;

        const highlightZone = (zone) => {
          zones.forEach(z => z.classList.toggle('active', Boolean(zone) && Boolean(z.dataset) && z.dataset.dockZone === zone));
        };

        const endDrag = () => {
          if (drag && drag.raf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(drag.raf);
          if (drag && drag.handle && typeof drag.handle.releasePointerCapture === 'function' && drag.pointerId !== undefined) {
            try { drag.handle.releasePointerCapture(drag.pointerId); } catch (err) { /* capture already released */ }
          }
          document.body.classList.remove('panel-dragging');
          if (overlay && overlay.classList) overlay.classList.remove('visible');
          highlightZone(null);
          if (drag && drag.el && drag.el.classList) drag.el.classList.remove('dragging');
          drag = null;
        };

        // Moves the floating panel so the exact point that was grabbed stays under the pointer
        const flushDrag = () => {
          if (!drag || !drag.active || !area) return;
          drag.raf = 0;
          const st = this.panelLayout[drag.key];
          const a = area.getBoundingClientRect();
          st.x = drag.lastX - a.left - drag.offsetX;
          st.y = drag.lastY - a.top - drag.offsetY;
          this.positionFloatingPanel(drag.key);
          highlightZone(this.getDockZoneAt(drag.lastX));
        };

        const activateDrag = () => {
          const st = this.panelLayout[drag.key];
          drag.active = true;
          if (st.dock !== 'float') {
            this.panelLastDock[drag.key] = st.dock;
            st.dock = 'float';
            this.applyPanelLayout();
          }
          drag.el.classList.add('dragging');
          document.body.classList.add('panel-dragging');
          if (overlay && overlay.classList) overlay.classList.add('visible');
        };

        const finishDrag = (clientX) => {
          if (!drag) return;
          const { key, active } = drag;
          endDrag();
          if (!active) return;
          const zone = this.getDockZoneAt(clientX);
          if (zone) {
            this.setPanelDock(key, zone);
          } else {
            this.applyPanelLayout();
            this.savePanelLayout();
          }
        };

        document.querySelectorAll('.dock-handle[data-dock-panel]').forEach(handle => {
          const key = handle.dataset ? handle.dataset.dockPanel : null;
          if (!key || !this.panelLayout[key]) return;
          handle.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 || isControl(e.target) || drag) return;
            const el = this.getDockPanelElement(key);
            if (!el) return;
            const r = el.getBoundingClientRect();
            drag = {
              key, el, handle, pointerId: e.pointerId, active: false, raf: 0,
              startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY,
              offsetX: e.clientX - r.left, offsetY: e.clientY - r.top
            };
            if (typeof handle.setPointerCapture === 'function' && e.pointerId !== undefined) {
              try { handle.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
            }
            e.preventDefault();
          });
          handle.addEventListener('pointermove', (e) => {
            if (!drag || drag.handle !== handle) return;
            drag.lastX = e.clientX;
            drag.lastY = e.clientY;
            if (!drag.active) {
              if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < PANEL_DRAG_THRESHOLD_PX) return;
              activateDrag();
              flushDrag();
              return;
            }
            if (!drag.raf) drag.raf = requestAnimationFrame(flushDrag);
          });
          handle.addEventListener('pointerup', (e) => {
            if (!drag || drag.handle !== handle) return;
            drag.lastX = e.clientX;
            drag.lastY = e.clientY;
            if (drag.active) flushDrag();
            finishDrag(e.clientX);
          });
          handle.addEventListener('pointercancel', () => {
            if (!drag || drag.handle !== handle) return;
            finishDrag(drag.lastX);
          });
          handle.addEventListener('dblclick', (e) => {
            if (isControl(e.target)) return;
            const st = this.panelLayout[key];
            if (st.dock === 'float') {
              this.setPanelDock(key, this.panelLastDock[key] || (key === 'palette' ? 'right' : 'left'));
            } else {
              this.setPanelDock(key, 'float', { x: 80, y: 40 });
            }
          });
        });

        window.addEventListener('keydown', (e) => {
          if (drag && drag.active && e.key === 'Escape') {
            const key = drag.key;
            endDrag();
            this.setPanelDock(key, this.panelLastDock[key] || 'left');
          }
        });

        window.addEventListener('resize', () => {
          for (const key of Object.keys(this.panelLayout)) {
            if (this.panelLayout[key].dock === 'float') this.positionFloatingPanel(key);
          }
        });
      }


      getLayoutOptions() {
        switch (this.layoutSpacing) {
          case 'compact': return { rowGap: 0, labelPad: 20, minChannel: 60, subGap: 40 };
          case 'wide': return { rowGap: 40, minChannel: 120 };
          default: return { rowGap: 20, minChannel: 80 };
        }
      }

      /**
       * Routes wires with the obstacle-aware maze router and stores the result as
       * waypoints. `targetIds` = null re-routes every wire of the active circuit.
       * By default every wire of a target's net is routed with it; `expandNet: false` keeps
       * the other wires of the net as they are (they act as existing trunk).
       */
      routeWires(targetIds = null, options = {}) {
        const circuit = options.circuit || this.circuit;
        const renderer = options.renderer || (circuit === this.circuit ? this.renderer : this.rendererRight) || this.renderer;
        const outcome = { routed: 0, fallback: 0 };
        if (!circuit || !circuit.wires || circuit.wires.length === 0) return outcome;
        const useDiagonal = Boolean(options.allowDiagonal) && this.allowDiagonalWires !== false;
        const forceBranches = Boolean(options.forceBranches);
        const expandNet = options.expandNet !== false;
        let ids = targetIds ? new Set(targetIds) : null;

        if (ids) {
          const seedRootKeys = new Set();
          const seedFloatRoots = new Set();
          for (const w of circuit.wires) {
            if (!expandNet || !ids.has(w.id)) continue;
            const root = circuit.resolveWireRoot(w);
            if (root.compId) seedRootKeys.add(`${root.compId}\u0000${root.pin}`);
            else if (root.rootWire) seedFloatRoots.add(root.rootWire.id);
          }
          if (seedRootKeys.size > 0 || seedFloatRoots.size > 0) {
            for (const w of circuit.wires) {
              const root = circuit.resolveWireRoot(w);
              if (root.compId && seedRootKeys.has(`${root.compId}\u0000${root.pin}`)) {
                ids.add(w.id);
              } else if (!root.compId && root.rootWire && seedFloatRoots.has(root.rootWire.id)) {
                ids.add(w.id);
              }
            }
          }
          let added = true;
          while (added) {
            added = false;
            for (const w of circuit.wires) {
              if (!w.fromCompId && w.fromWireId && ids.has(w.fromWireId) && !ids.has(w.id)) {
                const isAuto = forceBranches || w.autoRouted || !w.waypoints || w.waypoints.length === 0;
                if (isAuto) {
                  ids.add(w.id);
                  added = true;
                }
              }
            }
          }
        }

        const oldTrunkIds = new Set();
        const netLeafMap = new Map();
        const netKeyByWireId = new Map();
        for (const w of circuit.wires) {
          if (ids && !ids.has(w.id)) continue;
          const root = circuit.resolveWireRoot(w);
          const key = root.compId
            ? `${root.compId}\u0000${root.pin}`
            : (root.rootWire ? `~float\u0000${root.rootWire.id}` : '');
          if (key) netKeyByWireId.set(w.id, key);
          if (circuit.isForkTrunkWire && circuit.isForkTrunkWire(w)) {
            oldTrunkIds.add(w.id);
          } else if (key && !netLeafMap.has(key)) {
            netLeafMap.set(key, w);
          }
        }
        if (oldTrunkIds.size > 0) {
          for (const pr of (circuit.probes || [])) {
            if (pr.compId) continue;
            if (oldTrunkIds.has(pr.wireId)) {
              const key = netKeyByWireId.get(pr.wireId);
              const leaf = key ? netLeafMap.get(key) : null;
              if (leaf) pr.wireId = leaf.id;
            }
          }
        }

        const affectedRootKeys = ids ? new Set() : null;
        for (const w of circuit.wires) {
          if (ids && !ids.has(w.id)) continue;
          if (oldTrunkIds.has(w.id)) continue;
          const root = circuit.resolveWireRoot(w);
          if (root.compId) {
            if (affectedRootKeys) affectedRootKeys.add(`${root.compId}\u0000${root.pin}`);
            if (!w.fromCompId && w.fromWireId && (w.toCompId || w.toPoint)) {
              w.fromCompId = root.compId;
              w.fromPin = root.pin;
              w._fromComp = circuit.getComponent(root.compId) || null;
              w.fromWireId = null;
              w.fromPoint = null;
            }
          } else if (root.rootWire && root.rootWire.fromPoint && !w.fromCompId && w.fromWireId && oldTrunkIds.has(root.rootWire.id)) {
            w.fromPoint = { x: root.rootWire.fromPoint.x, y: root.rootWire.fromPoint.y };
            w.fromWireId = null;
          }
          w.waypoints = [];
          w.channelOffset = 0;
          w.style = 'orthogonal';
          w.autoRouted = true;
          w._preview = false;
        }
        if (oldTrunkIds.size > 0) {
          circuit.wires = circuit.wires.filter(w => !oldTrunkIds.has(w.id));
          for (const tid of oldTrunkIds) {
            circuit.wireMap.delete(tid);
            if (ids) ids.delete(tid);
          }
        }
        let routes = null;
        try {
          routes = new WireRouter(circuit).route(ids, (w) => renderer.getWirePolyline(w));
        } catch (err) {
          console.warn('Wire router failed, using direct routes:', err);
        }
        if (routes) {
          for (const [id, corners] of routes) {
            const w = circuit.getWire(id);
            if (!w) continue;
            if (corners) {
              w.waypoints = corners.map(p => ({ x: p.x, y: p.y }));
              outcome.routed++;
            } else {
              outcome.fallback++;
            }
          }
        }
        if (useDiagonal) {
          const segIntersectsRect = (p1, p2, rx1, ry1, rx2, ry2) => {
            let t0 = 0, t1 = 1;
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const checks = [[-dx, p1.x - rx1], [dx, rx2 - p1.x], [-dy, p1.y - ry1], [dy, ry2 - p1.y]];
            for (let k = 0; k < 4; k++) {
              const p = checks[k][0], q = checks[k][1];
              if (Math.abs(p) < 1e-9) {
                if (q < 0) return false;
              } else {
                const r = q / p;
                if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
                else { if (r < t0) return false; if (r < t1) t1 = r; }
              }
            }
            return t0 <= t1;
          };
          const comps = circuit.components || [];
          const pathClear = (pts, skipA, skipB) => {
            for (let s = 0; s < pts.length - 1; s++) {
              const a = pts[s], b = pts[s + 1];
              for (let i = 0; i < comps.length; i++) {
                const c = comps[i];
                const pad = (c.id === skipA || c.id === skipB) ? -2 : 4;
                if (segIntersectsRect(a, b, c.x - pad, c.y - pad, c.x + c.width + pad, c.y + c.height + pad)) {
                  return false;
                }
              }
            }
            return true;
          };
          for (const w of circuit.wires) {
            if (ids && !ids.has(w.id)) continue;
            const fc = circuit.getComponent(w.fromCompId);
            const tc = circuit.getComponent(w.toCompId);
            if (!fc || !tc) continue;
            const p1 = fc.getPinWorldPos(true, w.fromPin);
            const p2 = tc.getPinWorldPos(false, w.toPin);
            if (!p1 || !p2 || p1.y === p2.y) continue;

            const isBackward = p1.x >= p2.x;
            // The half-step jogs at pins between grid rows (2 corners each) are not detours.
            const stubCorners = (p1.y % GRID_SIZE !== 0 ? 2 : 0) + (p2.y % GRID_SIZE !== 0 ? 2 : 0);
            const orthoCorners = Math.max(0, ((w.waypoints && w.waypoints.length) ? w.waypoints.length : 0) - stubCorners);
            const orthoFailed = routes && routes.get(w.id) === null;

            // Use diagonal only when optimal: feedback/cross-coupled wires (e.g. RS flip-flops)
            // or complex orthogonal detours (>= 3 bends / failed orthogonal route).
            if (!isBackward && !orthoFailed && orthoCorners < 3) continue;

            if (pathClear([p1, p2], fc.id, tc.id)) {
              w.style = 'diagonal';
              w.waypoints = [];
              w.channelOffset = 0;
              continue;
            }

            // RS flip-flop / stacked feedback cross: route cleanly through vertical gap between fc and tc
            if (isBackward) {
              const fcBottom = fc.y + fc.height;
              const tcBottom = tc.y + tc.height;
              let gapPts = null;
              if (fcBottom < tc.y) {
                gapPts = [{ x: p1.x, y: fcBottom }, { x: p2.x, y: tc.y }];
              } else if (tcBottom < fc.y) {
                gapPts = [{ x: p1.x, y: fc.y }, { x: p2.x, y: tcBottom }];
              }
              if (gapPts && pathClear([p1, gapPts[0], gapPts[1], p2], fc.id, tc.id)) {
                w.style = 'diagonal';
                w.waypoints = gapPts;
                w.channelOffset = 0;
              }
            }
          }
        }
        if (ids) {
          const detachedIds = [];
          for (const w of circuit.wires) {
            if (!w.fromCompId && w.fromWireId && ids.has(w.fromWireId) && !ids.has(w.id)) {
              const parent = circuit.getWire(w.fromWireId);
              const parentPts = parent ? renderer.getWirePolyline(parent) : [];
              const anchor = w.fromPoint || (parentPts[0] || null);
              const dSq = (anchor && parentPts.length >= 2) ? circuit._projectPointOnPoints(parentPts, anchor).distSq : Infinity;
              if (dSq > 16 && w.toCompId) {
                const root = circuit.resolveWireRoot(w);
                if (root.compId) {
                  w.fromCompId = root.compId;
                  w.fromPin = root.pin;
                  w._fromComp = circuit.getComponent(root.compId) || null;
                  w.fromWireId = null;
                  w.fromPoint = null;
                  detachedIds.push(w.id);
                }
              }
            }
          }
          if (detachedIds.length > 0) {
            return this.routeWires(detachedIds, options);
          }
        }
        circuit.normalizeForkWires((w) => renderer.getWirePolyline(w), affectedRootKeys);
        circuit.updateWireLevelsFromDrivers();
        return outcome;
      }

      /** Menu action "Leitungen neu verlegen": tidy all wires, keep the components where they are. */
      autoRouteAllWires() {
        const outcome = this.routeWires(null, { allowDiagonal: this.allowDiagonalWires !== false });
        this.deconflictWireChannels();
        this.renderer.render();
        if (this.renderer.selectedWireId && this.inspector) {
          this.inspector.render(null, this.renderer.selectedWireId);
        }
        return outcome;
      }

      /** A wire the user has not shaped by hand (no own corners, or corners set by the router). */
      isWireReroutable(w, circuit = this.circuit) {
        if (!w || w._preview || w.style === 'diagonal') return false;
        if (circuit && circuit.isForkTrunkWire && circuit.isForkTrunkWire(w)) return false;
        return Boolean(w.autoRouted) || !w.waypoints || w.waypoints.length === 0;
      }

      /**
       * Pairs of wires from different nets that run on top of each other or touch in a
       * corner/end point: on screen both read as one connection. A clean perpendicular
       * crossing of two segment interiors is allowed. Returns Array<[wireA, wireB]>.
       */
      findForeignWireOverlaps(circuit = this.circuit, renderer = this.renderer) {
        const pairs = [];
        if (!circuit || !renderer || !circuit.wires || circuit.wires.length < 2) return pairs;
        const hLines = new Map();
        const vLines = new Map();
        const ends = [];
        const netOf = new Map();
        for (const w of circuit.wires) {
          const pts = renderer.getWirePolyline(w);
          if (!pts || pts.length < 2) continue;
          const root = circuit.resolveWireRoot(w);
          const net = root.compId ? `${root.compId}\u0000${root.pin}` : `~${root.rootWire ? root.rootWire.id : w.id}`;
          netOf.set(w.id, net);
          for (let i = 0; i + 1 < pts.length; i++) {
            const p = pts[i], q = pts[i + 1];
            if (p.x === q.x && p.y === q.y) continue;
            if (p.y === q.y) {
              const seg = { wire: w, net, lo: Math.min(p.x, q.x), hi: Math.max(p.x, q.x) };
              if (!hLines.has(p.y)) hLines.set(p.y, []);
              hLines.get(p.y).push(seg);
            } else if (p.x === q.x) {
              const seg = { wire: w, net, lo: Math.min(p.y, q.y), hi: Math.max(p.y, q.y) };
              if (!vLines.has(p.x)) vLines.set(p.x, []);
              vLines.get(p.x).push(seg);
            }
          }
          for (const p of pts) ends.push({ wire: w, net, x: p.x, y: p.y });
        }
        const seen = new Set();
        const linked = (a, b) => a.toWireId === b.id || b.toWireId === a.id || a.fromWireId === b.id || b.fromWireId === a.id;
        const add = (a, b) => {
          if (a === b) return;
          const key = a.id < b.id ? `${a.id}\u0000${b.id}` : `${b.id}\u0000${a.id}`;
          if (seen.has(key) || linked(a, b)) return;
          seen.add(key);
          pairs.push([a, b]);
        };
        for (const lines of [hLines, vLines]) {
          for (const segs of lines.values()) {
            if (segs.length < 2) continue;
            segs.sort((s, t) => s.lo - t.lo);
            for (let i = 0; i < segs.length; i++) {
              const s = segs[i];
              for (let j = i + 1; j < segs.length && segs[j].lo < s.hi; j++) {
                if (segs[j].net !== s.net) add(s.wire, segs[j].wire);
              }
            }
          }
        }
        for (const e of ends) {
          const hs = hLines.get(e.y);
          if (hs) for (const s of hs) if (s.net !== e.net && e.x >= s.lo && e.x <= s.hi) add(e.wire, s.wire);
          const vs = vLines.get(e.x);
          if (vs) for (const s of vs) if (s.net !== e.net && e.y >= s.lo && e.y <= s.hi) add(e.wire, s.wire);
        }
        return pairs;
      }

      /**
       * Keeps foreign nets apart: wires that overlap or touch a wire of another net are re-routed
       * through the maze router (which never lets two nets share a grid edge). Hand-shaped wires stay
       * as drawn; when both wires of a pair can move, the ones in `preferIds` (just drawn/moved) go first.
       * Returns the number of re-routed wires.
       */
      resolveForeignWireOverlaps(preferIds = null, options = {}) {
        const circuit = options.circuit || this.circuit;
        const renderer = options.renderer || (circuit === this.circuit ? this.renderer : this.rendererRight) || this.renderer;
        if (!circuit || !renderer || !circuit.wires || circuit.wires.length < 2) return 0;
        const prefer = new Set(preferIds || []);
        const tried = new Set();
        let rerouted = 0;
        for (let pass = 0; pass < 3; pass++) {
          const pairs = this.findForeignWireOverlaps(circuit, renderer);
          if (pairs.length === 0) break;
          const targets = new Set();
          for (const pair of pairs) {
            const movable = pair.filter(w => !tried.has(w.id) && this.isWireReroutable(w, circuit));
            const preferred = movable.filter(w => prefer.has(w.id));
            for (const w of (preferred.length > 0 ? preferred : movable)) targets.add(w.id);
          }
          if (targets.size === 0) break;
          for (const id of targets) tried.add(id);
          this.routeWires(Array.from(targets), { circuit, renderer, expandNet: false });
          rerouted += targets.size;
        }
        return rerouted;
      }

      /**
       * Automatically formats any connector points (junctions, waypoints, corners, open endpoints)
       * or wire segments that lie inside component bodies:
       *  1. Snaps open wire endpoints inside/near open modules into their free pins.
       *  2. Evicts remaining open endpoints trapped inside fully-occupied modules to clean grid points outside.
       *  3. Re-routes any wires (including manual/forked wires) whose connector points or segments collide with modules.
       */
      formatConnectorsInModules(scopeCompIds = null, targetCircuit = this.circuit, targetRenderer = this.renderer) {
        const circuit = targetCircuit || this.circuit;
        const renderer = targetRenderer || (circuit === this.circuit ? this.renderer : this.rendererRight) || this.renderer;
        if (!circuit || !renderer || !circuit.components || circuit.components.length === 0 || !circuit.wires || circuit.wires.length === 0) {
          return 0;
        }
        const comps = circuit.components;
        let formattedCount = 0;

        // 1. Snap open endpoints that lie inside or at open modules
        const snapSet = new Set(scopeCompIds || []);
        for (const w of circuit.wires) {
          const openEnd = w.toPoint && !w.toCompId && !w.toWireId && !circuit.isForkTrunkWire(w);
          const openStart = w.fromPoint && !w.fromCompId && !w.fromWireId;
          if (!openEnd && !openStart) continue;
          for (const c of comps) {
            if (snapSet.has(c.id)) continue;
            if (
              (openEnd && w.toPoint.x >= c.x - 20 && w.toPoint.x <= c.x + c.width + 12 && w.toPoint.y >= c.y - 12 && w.toPoint.y <= c.y + c.height + 12) ||
              (openStart && w.fromPoint.x >= c.x - 12 && w.fromPoint.x <= c.x + c.width + 20 && w.fromPoint.y >= c.y - 12 && w.fromPoint.y <= c.y + c.height + 12)
            ) {
              snapSet.add(c.id);
            }
          }
        }
        const newlySnappedIds = [];
        for (const cid of snapSet) {
          const comp = circuit.getComponent(cid);
          if (!comp) continue;
          const cnt = circuit.snapOpenWiresToComponent(comp, 28);
          if (cnt > 0) {
            formattedCount += cnt;
            if (Array.isArray(circuit._lastSnappedWireIds)) {
              for (const wid of circuit._lastSnappedWireIds) newlySnappedIds.push(wid);
            }
          }
        }

        // 2. Evict remaining open endpoints trapped inside fully-occupied modules
        const findContainingComp = (px, py) => {
          for (let i = comps.length - 1; i >= 0; i--) {
            const c = comps[i];
            if (px >= c.x && px <= c.x + c.width && py >= c.y && py <= c.y + c.height) return c;
          }
          return null;
        };
        const evictOpenPt = (pt, preferLeft) => {
          const hit = findContainingComp(pt.x, pt.y);
          if (!hit) return false;
          const G = GRID_SIZE;
          const gy = Math.max(-5000, Math.min(5000, Math.round(pt.y / G) * G));
          const gx = Math.max(-5000, Math.min(5000, Math.round(pt.x / G) * G));
          for (let step = 1; step <= 8; step++) {
            const leftX = Math.max(-5000, hit.x - step * G);
            const rightX = Math.min(5000, hit.x + hit.width + step * G);
            const topY = Math.max(-5000, hit.y - step * G);
            const botY = Math.min(5000, hit.y + hit.height + step * G);
            const cands = preferLeft
              ? [{ x: leftX, y: gy }, { x: gx, y: topY }, { x: gx, y: botY }, { x: rightX, y: gy }]
              : [{ x: rightX, y: gy }, { x: gx, y: topY }, { x: gx, y: botY }, { x: leftX, y: gy }];
            for (const cand of cands) {
              if (!findContainingComp(cand.x, cand.y)) {
                pt.x = cand.x;
                pt.y = cand.y;
                return true;
              }
            }
          }
          return false;
        };

        const collidingSet = new Set(newlySnappedIds);
        for (const w of circuit.wires) {
          if (w.toPoint && !w.toCompId && !w.toWireId && !circuit.isForkTrunkWire(w)) {
            if (evictOpenPt(w.toPoint, true)) {
              collidingSet.add(w.id);
              formattedCount++;
            }
          }
          if (w.fromPoint && !w.fromCompId && !w.fromWireId) {
            if (evictOpenPt(w.fromPoint, false)) {
              collidingSet.add(w.id);
              formattedCount++;
            }
          }
        }

        // 3. Detect any wires whose connector points (junctions, waypoints, corners) or segments lie inside modules
        for (const w of circuit.wires) {
          if (collidingSet.has(w.id)) continue;
          const pts = renderer.getWirePolyline(w);
          if (!pts || pts.length < 2) continue;
          for (let i = 0; i < comps.length; i++) {
            if (renderer.wireHasConnectorOrSegmentInModule(w, pts, comps[i])) {
              collidingSet.add(w.id);
              break;
            }
          }
        }

        if (collidingSet.size > 0) {
          this.routeWires(Array.from(collidingSet), {
            circuit,
            renderer,
            forceBranches: true
          });
          if (circuit === this.circuit) {
            this.deconflictWireChannels();
          }
          formattedCount += collidingSet.size;
        }
        return formattedCount;
      }

      /** Re-routes the automatically routed wires touching the given components (after a move) and formats any connector points inside modules. */
      rerouteWiresAround(compIds) {
        const circuit = this.circuit;
        if (!circuit) return 0;
        const moved = new Set(compIds || []);
        const comps = circuit.components || [];
        const targets = new Set();
        const touched = [];

        for (const w of circuit.wires) {
          if (moved.size > 0) {
            const root = circuit.resolveWireRoot(w);
            if (moved.has(w.fromCompId) || moved.has(root.compId) || moved.has(w.toCompId)) touched.push(w.id);
          }
          const pts = this.renderer.getWirePolyline(w);
          let inModule = false;
          if (pts && pts.length >= 2) {
            for (let i = 0; i < comps.length; i++) {
              if (this.renderer.wireHasConnectorOrSegmentInModule(w, pts, comps[i])) {
                inModule = true;
                break;
              }
            }
          }
          if (inModule) {
            targets.add(w.id);
            continue;
          }
          if (!this.smartWires || moved.size === 0) continue;
          const isAuto = w.autoRouted || !w.waypoints || w.waypoints.length === 0;
          if (!isAuto) continue;
          const root = circuit.resolveWireRoot(w);
          if (moved.has(w.fromCompId) || moved.has(root.compId) || moved.has(w.toCompId)) {
            targets.add(w.id);
          }
        }
        if (targets.size > 0) {
          this.routeWires(Array.from(targets), { forceBranches: true });
          this.deconflictWireChannels();
        }
        return targets.size + this.resolveForeignWireOverlaps(touched);
      }

      /**
       * Keeps the current shape of the given wires (used after a component moved): nothing is re-routed,
       * only redundant corner points are removed (collinear or duplicate points of the drawn path).
       */
      tidyWireCorners(wireIds) {
        let changed = 0;
        for (const id of wireIds) {
          const w = this.circuit.getWire(id);
          if (!w || !w.waypoints || w.waypoints.length === 0) continue;
          const pts = this.renderer.getWirePolyline(w);
          if (pts.length < 2) continue;
          const corners = pts.slice(1, -1).map(p => ({ x: p.x, y: p.y }));
          if (corners.length !== w.waypoints.length) changed++;
          w.waypoints = corners;
        }
        return changed;
      }

      getCircuitBounds(circuit = this.circuit, renderer = this.renderer) {
        if (!circuit || !circuit.components || circuit.components.length === 0) return null;
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        for (const c of circuit.components) {
          if (c.x < minX) minX = c.x;
          if (c.y - 20 < minY) minY = c.y - 20;
          if (c.x + c.width > maxX) maxX = c.x + c.width;
          if (c.y + c.height > maxY) maxY = c.y + c.height;
        }
        for (const w of circuit.wires) {
          const pts = renderer.getWirePolyline(w);
          for (const p of pts) {
            if (p.x < minX) minX = p.x;
            if (p.y < minY) minY = p.y;
            if (p.x > maxX) maxX = p.x;
            if (p.y > maxY) maxY = p.y;
          }
        }
        return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY };
      }

      /** Visible size of a canvas (a pane header above it can push its lower part out of view). */
      visibleCanvasSize(canvas) {
        const rect = canvas && canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : null;
        let w = rect && rect.width > 0 ? rect.width : 1200;
        let h = rect && rect.height > 0 ? rect.height : 800;
        const parent = canvas && canvas.parentElement && canvas.parentElement.getBoundingClientRect ? canvas.parentElement.getBoundingClientRect() : null;
        if (rect && parent && Number.isFinite(parent.bottom) && Number.isFinite(rect.top)) {
          const visible = parent.bottom - rect.top;
          if (visible > 80 && visible < h) h = visible;
        }
        return { w, h };
      }

      getViewportSize() {
        return this.visibleCanvasSize(this.gridCanvas);
      }

      /** Pan/zoom values that show the whole circuit centred in the viewport. */
      computeFitView(padding = 60, maxZoom = 1.25) {
        const b = this.getCircuitBounds();
        if (!b) return { zoom: 1, panX: 40, panY: 40 };
        const { w, h } = this.getViewportSize();
        const inset = 0;
        const pad = Math.min(padding, Math.max(24, Math.round((w - inset) * 0.07)));
        const availW = Math.max(120, w - inset - pad * 2);
        const availH = Math.max(120, h - pad * 2);
        const fit = Math.min(availW / Math.max(1, b.width), availH / Math.max(1, b.height));
        const zoom = Math.max(0.2, Math.min(maxZoom, Math.floor(fit * 50) / 50));
        return {
          zoom,
          panX: Math.round(inset + (w - inset - b.width * zoom) / 2 - b.minX * zoom),
          panY: Math.round((h - b.height * zoom) / 2 - b.minY * zoom)
        };
      }

      applyView(view) {
        this.renderer.zoom = view.zoom;
        this.renderer.panX = view.panX;
        this.renderer.panY = view.panY;
        const btnZoom = document.getElementById('btn-zoom-reset');
        if (btnZoom) btnZoom.textContent = `${Math.round(view.zoom * 100)}%`;
      }

      /** Fits one pane of the split view ('left' | 'right') to its circuit. */
      fitPaneView(pane) {
        if (pane !== 'right') {
          if (this.circuit.components.length > 0) this.zoomToFit(50);
          return;
        }
        const renderer = this.rendererRight;
        const tab = this.getRightTab();
        const canvas = this.gridCanvasRight;
        if (!renderer || !tab || !canvas || !canvas.getBoundingClientRect) return;
        const b = this.getCircuitBounds(tab.circuit, renderer);
        const size = this.visibleCanvasSize(canvas);
        if (!b) return;
        const pad = Math.min(50, Math.max(24, Math.round(size.w * 0.07)));
        const fit = Math.min((size.w - pad * 2) / Math.max(1, b.width), (size.h - pad * 2) / Math.max(1, b.height));
        const zoom = Math.max(0.2, Math.min(1.25, Math.floor(fit * 50) / 50));
        renderer.zoom = zoom;
        renderer.panX = Math.round((size.w - b.width * zoom) / 2 - b.minX * zoom);
        renderer.panY = Math.round((size.h - b.height * zoom) / 2 - b.minY * zoom);
        const btn = document.getElementById('btn-zoom-reset-right');
        if (btn) btn.textContent = `${Math.round(zoom * 100)}%`;
        renderer.render();
      }

      zoomToFit(padding = 60) {
        this.applyView(this.computeFitView(padding));
        this.renderer.render();
      }

      centerCircuitOnCanvas(padding = 60) {
        this.applyView(this.computeFitView(padding, 1.0));
      }

      /**
       * Arranges the circuit (or only options.scope) left-to-right and re-routes the wires.
       * Synchronous; returns a report with objective quality figures.
       *
       * Two placement strategies are computed and compared on the finished drawing
       * (crossings, bends, wire length): inputs in the left column, or inputs next to
       * the part they feed. The cleaner result wins; a tie keeps the inputs on the left.
       */
      autoLayoutCircuit(options = {}) {
        const circuit = this.circuit;
        if (!circuit || !circuit.components || circuit.components.length === 0) return null;
        let scopeIds = null;
        if (options.scope) {
          scopeIds = Array.from(options.scope).filter(id => circuit.getComponent(id));
          if (scopeIds.length < 2) scopeIds = null;
        }
        let targets = null;
        if (scopeIds) {
          const s = new Set(scopeIds);
          targets = circuit.wires.filter(w => {
            const root = circuit.resolveWireRoot(w);
            return s.has(w.fromCompId) || s.has(root.compId) || s.has(w.toCompId);
          }).map(w => w.id);
        }
        const tab = this.getActiveTab();
        const memoKey = JSON.stringify([this.layoutSpacing, this.layoutInputs, this.allowDiagonalWires !== false, scopeIds ? scopeIds.slice().sort() : null]);
        if (tab && tab.layoutMemo && tab.layoutMemo.circuit === circuit && tab.layoutMemo.key === memoKey
            && tab.layoutMemo.signature === this.layoutSignature()) {
          this.lastLayoutReport = tab.layoutMemo.report;
          if (!options.keepView) this.applyView(this.computeFitView(60));
          if (!options.silent) this.refreshAll();
          return this.lastLayoutReport;
        }

        const movable = scopeIds ? scopeIds.length : circuit.components.length;
        let strategies;
        if (this.layoutInputs === 'left' || this.layoutInputs === 'near') strategies = [this.layoutInputs];
        else strategies = movable <= 150 ? ['smart', 'near'] : ['smart'];

        const capture = () => ({
          pos: circuit.components.map(c => ({ c, x: c.x, y: c.y })),
          wires: circuit.wires.map(w => ({
            w,
            fromCompId: w.fromCompId,
            fromPin: w.fromPin,
            fromWireId: w.fromWireId,
            fromPoint: w.fromPoint ? { x: w.fromPoint.x, y: w.fromPoint.y } : null,
            toCompId: w.toCompId,
            toPin: w.toPin,
            toWireId: w.toWireId,
            toPoint: w.toPoint ? { x: w.toPoint.x, y: w.toPoint.y } : null,
            waypoints: (w.waypoints || []).map(p => ({ x: p.x, y: p.y })),
            autoRouted: w.autoRouted,
            style: w.style,
            channelOffset: w.channelOffset
          })),
          probes: (circuit.probes || []).map(p => ({ p, wireId: p.wireId, offsetRatio: p.offsetRatio }))
        });
        const restore = (state) => {
          for (const p of state.pos) { p.c.x = p.x; p.c.y = p.y; }
          circuit.wires = state.wires.map(e => e.w);
          for (const e of state.wires) {
            e.w.fromCompId = e.fromCompId;
            e.w.fromPin = e.fromPin;
            e.w.fromWireId = e.fromWireId;
            e.w.fromPoint = e.fromPoint ? { x: e.fromPoint.x, y: e.fromPoint.y } : null;
            e.w.toCompId = e.toCompId;
            e.w.toPin = e.toPin;
            e.w.toWireId = e.toWireId;
            e.w.toPoint = e.toPoint ? { x: e.toPoint.x, y: e.toPoint.y } : null;
            e.w.waypoints = e.waypoints.map(p => ({ x: p.x, y: p.y }));
            e.w.autoRouted = e.autoRouted;
            e.w.style = e.style;
            e.w.channelOffset = e.channelOffset;
            e.w._preview = false;
          }
          for (const pr of (state.probes || [])) {
            pr.p.wireId = pr.wireId;
            pr.p.offsetRatio = pr.offsetRatio;
          }
          circuit.syncWirePointers();
          circuit.updateWireLevelsFromDrivers();
        };
        const startState = capture();

        let best = null;
        const startedAt = Date.now();
        for (let i = 0; i < strategies.length; i++) {
          if (i > 0 && Date.now() - startedAt > 450) break;
          if (i > 0) restore(startState);
          const layout = AutoLayoutEngine.compute(circuit, Object.assign({ scope: scopeIds, inputAlign: strategies[i] }, this.getLayoutOptions()));
          for (const [id, p] of layout.positions) {
            const c = circuit.getComponent(id);
            if (c) { c.x = p.x; c.y = p.y; }
          }
          const routing = this.routeWires(targets, { allowDiagonal: this.allowDiagonalWires !== false });
          const metrics = LayoutMetrics.evaluate(circuit, (w) => this.renderer.getWirePolyline(w));
          const score = metrics.overlaps * 1e6 + metrics.wireThroughComponent * 1e5 + (metrics.sharedSegments + metrics.touches + routing.fallback) * 1e4
            + metrics.crossings * 12 + metrics.bends + metrics.length / 400 + i * 3; // later strategies must be clearly better
          if (!best || score < best.score) best = { score, layout, routing, metrics, strategy: strategies[i], state: capture(), last: true };
          else best.last = false;
        }
        if (!best.last) restore(best.state);

        if (!options.keepView) this.applyView(this.computeFitView(60));
        this.lastLayoutReport = { metrics: best.metrics, info: best.layout.info, routing: best.routing, scoped: Boolean(scopeIds), strategy: best.strategy };
        if (tab) {
          tab.layoutMemo = {
            circuit, key: memoKey, signature: this.layoutSignature(), report: this.lastLayoutReport,
            snapshot: JSON.stringify(circuit.toJSON())
          };
        }
        if (!options.silent) this.refreshAll();
        return this.lastLayoutReport;
      }

      /** Fingerprint of the drawing (positions + wire shapes): detects any change since the last Auto-Align. */
      layoutSignature() {
        const c = this.circuit;
        return c.components.map(k => `${k.id}:${k.type}:${k.x},${k.y}:${k.width}x${k.height}`).join('|') + '#'
          + c.wires.map(w => `${w.id}:${w.fromCompId}.${w.fromPin}|${w.fromWireId || ''}${w.fromPoint ? `@${w.fromPoint.x},${w.fromPoint.y}` : ''}>${w.toCompId}.${w.toPin}:${w.style || 'orthogonal'}:${w.autoRouted ? 'a' : 'm'}${(w.waypoints || []).map(p => `${p.x},${p.y}`).join(';')}`).join('|');
      }

      describeLayoutReport(report) {
        if (!report) return 'Keine Bauteile zum Anordnen vorhanden.';
        const m = report.metrics;
        const parts = [`${report.scoped ? 'Auswahl' : 'Schaltung'} angeordnet`];
        if (report.info.layers > 0) parts.push(`${report.info.layers} Spalten`);
        parts.push(`${m.straightWires}/${m.wires} Leitungen gerade`);
        parts.push(m.crossings === 0 ? 'keine Kreuzungen' : `${m.crossings} Kreuzung${m.crossings === 1 ? '' : 'en'}`);
        return '✨ ' + parts.join(' · ');
      }

      /**
       * The Auto-Align button: arranges everything (or the selection when two or more
       * components are selected), animates the change and fits the view.
       */
      autoAlign(options = {}) {
        if (this.engine.mode !== 'edit') {
          this.showToast('Anordnen geht nur im Edit-Modus (Tab).');
          return null;
        }
        const circuit = this.circuit;
        if (!circuit || circuit.components.length === 0) {
          this.showToast('Die Arbeitsfläche ist leer – es gibt nichts anzuordnen.');
          return null;
        }
        if (this._layoutAnim) this.finishLayoutAnimation();

        const scope = null;

        this.checkpointHistory();
        if ((options && options.optimizePlan) || (options?.optimizePlan !== false && this.optimizePlanEnabled)) {
          if (typeof circuit.optimizePlan === 'function') {
            circuit.optimizePlan({ untanglePins: true });
          }
        }
        const before = new Map();
        for (const c of circuit.components) before.set(c.id, { x: c.x, y: c.y });
        const viewBefore = { zoom: this.renderer.zoom, panX: this.renderer.panX, panY: this.renderer.panY };

        const report = this.autoLayoutCircuit({ scope, keepView: true, silent: true });
        const viewAfter = scope ? viewBefore : this.computeFitView(60);
        const message = this.describeLayoutReport(report);

        const canAnimate = options.animate !== false && this.layoutAnimation !== false &&
          typeof requestAnimationFrame === 'function' && typeof performance !== 'undefined' && circuit.components.length <= 400;
        if (!canAnimate) {
          this.applyView(viewAfter);
          this.refreshAll();
          this.showToast(message);
          return report;
        }

        const moves = [];
        for (const c of circuit.components) {
          const from = before.get(c.id);
          if (from && (from.x !== c.x || from.y !== c.y)) moves.push({ comp: c, fx: from.x, fy: from.y, tx: c.x, ty: c.y });
        }
        const movedIds = new Set(moves.map(mv => mv.comp.id));
        const previewWires = circuit.wires.filter(w => {
          const root = circuit.resolveWireRoot(w);
          return movedIds.has(w.fromCompId) || movedIds.has(root.compId) || movedIds.has(w.toCompId);
        });
        for (const w of previewWires) w._preview = true;
        for (const mv of moves) { mv.comp.x = mv.fx; mv.comp.y = mv.fy; }

        const anim = { moves, previewWires, viewBefore, viewAfter, start: performance.now(), duration: 380, message, raf: 0 };
        this._layoutAnim = anim;
        const tick = (now) => {
          if (this._layoutAnim !== anim) return;
          const t = Math.min(1, (now - anim.start) / anim.duration);
          const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          for (const mv of moves) {
            mv.comp.x = mv.fx + (mv.tx - mv.fx) * e;
            mv.comp.y = mv.fy + (mv.ty - mv.fy) * e;
          }
          this.renderer.zoom = viewBefore.zoom + (viewAfter.zoom - viewBefore.zoom) * e;
          this.renderer.panX = viewBefore.panX + (viewAfter.panX - viewBefore.panX) * e;
          this.renderer.panY = viewBefore.panY + (viewAfter.panY - viewBefore.panY) * e;
          this.renderer.render();
          if (t < 1) anim.raf = requestAnimationFrame(tick);
          else this.finishLayoutAnimation();
        };
        anim.raf = requestAnimationFrame(tick);
        return report;
      }

      finishLayoutAnimation() {
        const anim = this._layoutAnim;
        if (!anim) return;
        this._layoutAnim = null;
        if (anim.raf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(anim.raf);
        for (const mv of anim.moves) { mv.comp.x = mv.tx; mv.comp.y = mv.ty; }
        for (const w of anim.previewWires) w._preview = false;
        this.applyView(anim.viewAfter);
        this.refreshAll();
        if (this.inspector && this.renderer.selectedCompId) this.inspector.render(this.renderer.selectedCompId, null);
        this.showToast(anim.message);
      }

      /** Aligns the selected components on a common edge or centre line. */
      alignSelection(mode) {
        const comps = Array.from(this.renderer.selectedCompIds || []).map(id => this.circuit.getComponent(id)).filter(Boolean);
        if (comps.length < 2) {
          this.showToast('Wähle mindestens zwei Bauteile aus.');
          return false;
        }
        this.checkpointHistory();
        const snap = (v) => Math.round(v / GRID_SIZE) * GRID_SIZE;
        const minX = Math.min(...comps.map(c => c.x));
        const maxX = Math.max(...comps.map(c => c.x + c.width));
        const minY = Math.min(...comps.map(c => c.y));
        const maxY = Math.max(...comps.map(c => c.y + c.height));
        for (const c of comps) {
          if (mode === 'left') c.x = minX;
          else if (mode === 'right') c.x = snap(maxX - c.width);
          else if (mode === 'hcenter') c.x = snap((minX + maxX) / 2 - c.width / 2);
          else if (mode === 'top') c.y = minY;
          else if (mode === 'bottom') c.y = snap(maxY - c.height);
          else if (mode === 'vcenter') c.y = snap((minY + maxY) / 2 - c.height / 2);
        }
        this.rerouteWiresAround(comps.map(c => c.id));
        this.refreshAll();
        const names = { left: 'linksbündig', right: 'rechtsbündig', hcenter: 'horizontal zentriert', top: 'oben bündig', bottom: 'unten bündig', vcenter: 'vertikal zentriert' };
        this.showToast(`${comps.length} Bauteile ${names[mode] || ''} ausgerichtet`);
        return true;
      }

      initExtendedUI() {
        this.scenarioFilterLevel = 0;
        this.guideHidden = true;
        this.guideCollapsed = false;
        this.visitedScenarios = new Set();
        this._scenarioPreviewCache = new Map();
        this._thumbQueue = [];
        this._statusHintText = '';
        try {
          const seen = JSON.parse(localStorage.getItem('logicsim_scenarios_seen') || '[]');
          if (Array.isArray(seen)) seen.forEach(k => { if (typeof k === 'string' && SCENARIO_MAP.has(k)) this.visitedScenarios.add(k); });
        } catch (e) { /* storage unavailable */ }

        this.guideCardEl = null;
        this.guideHomeEl = null;

        this.initAlignMenuEvents();
        this.initScenarioEvents();
        this.initHelpEvents();
        this.initPaletteSearchEvents();
        this.initPaletteViewToggle();
        this.renderCustomModulePalette();
      }


      showModal(modalId) {
        const backdrop = document.getElementById('modal-backdrop');
        const target = document.getElementById(modalId);
        if (!backdrop || !target) return false;
        ['truth-table-modal', 'bool-synth-modal', 'settings-modal', 'scenario-modal', 'help-modal'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.style.display = 'none';
        });
        target.style.display = 'flex';
        backdrop.style.display = 'flex';
        return true;
      }

      isModalOpen() {
        const backdrop = document.getElementById('modal-backdrop');
        return Boolean(backdrop && backdrop.style && backdrop.style.display && backdrop.style.display !== 'none');
      }


      initAlignMenuEvents() {
        const split = document.getElementById('align-split');
        const caret = document.getElementById('btn-align-menu');
        const pop = document.getElementById('align-popover');
        if (!caret || !pop) return;

        const close = () => {
          pop.style.display = 'none';
          if (typeof caret.setAttribute === 'function') caret.setAttribute('aria-expanded', 'false');
        };
        const open = () => {
          if (this.engine.mode === 'sim') return;
          this.updateAlignMenuState();
          pop.style.display = 'flex';
          if (typeof caret.setAttribute === 'function') caret.setAttribute('aria-expanded', 'true');
        };
        this.closeAlignMenu = close;

        caret.addEventListener('click', (e) => {
          if (e && e.stopPropagation) e.stopPropagation();
          if (this.engine.mode === 'sim') return;
          if (pop.style.display !== 'flex') open(); else close();
        });
        window.addEventListener('mousedown', (e) => {
          if (pop.style.display !== 'none' && split && typeof split.contains === 'function' && !split.contains(e.target)) close();
        });

        pop.querySelectorAll('[data-align-action]').forEach(btn => {
          btn.addEventListener('click', () => {
            close();
            this.runAlignAction(btn.getAttribute('data-align-action'));
          });
        });
        pop.querySelectorAll('[data-align]').forEach(btn => {
          btn.addEventListener('click', () => {
            this.alignSelection(btn.getAttribute('data-align'));
            this.updateAlignMenuState();
          });
        });
        pop.querySelectorAll('[data-spacing]').forEach(btn => {
          btn.addEventListener('click', () => {
            this.layoutSpacing = btn.getAttribute('data-spacing');
            this.updateAlignMenuState();
            this.saveSettings();
            if (this.engine.mode !== 'sim' && this.circuit.components.length > 0) {
              this.autoLayoutCircuit();
            }
          });
        });
        pop.querySelectorAll('[data-inputs]').forEach(btn => {
          btn.addEventListener('click', () => {
            this.layoutInputs = btn.getAttribute('data-inputs');
            this.updateAlignMenuState();
            this.saveSettings();
            if (this.engine.mode !== 'sim' && this.circuit.components.length > 0) {
              this.autoLayoutCircuit();
            }
          });
        });
        const chkAnim = document.getElementById('chk-layout-animation');
        if (chkAnim) chkAnim.addEventListener('change', () => { this.layoutAnimation = Boolean(chkAnim.checked); this.saveSettings(); });
        const chkSmart = document.getElementById('chk-smart-wires');
        if (chkSmart) chkSmart.addEventListener('change', () => { this.smartWires = Boolean(chkSmart.checked); this.saveSettings(); });
        const chkBridges = document.getElementById('chk-wire-bridges');
        if (chkBridges) {
          chkBridges.checked = Boolean(this.showWireBridges);
          chkBridges.addEventListener('change', () => {
            this.setShowWireBridges(chkBridges.checked);
            this.saveSettings();
          });
        }
        const chkOptPlan = document.getElementById('chk-optimize-plan');
        if (chkOptPlan) {
          chkOptPlan.checked = Boolean(this.optimizePlanEnabled);
          chkOptPlan.addEventListener('change', () => {
            this.setOptimizePlanEnabled(chkOptPlan.checked);
            this.saveSettings();
          });
        }

        document.getElementById('menu-item-reroute')?.addEventListener('click', () => {
          if (this.engine.mode === 'sim') return;
          this.runAlignAction('wires');
        });
        document.getElementById('menu-item-zoom-fit')?.addEventListener('click', () => this.runAlignAction('fit'));
        document.getElementById('btn-zoom-fit')?.addEventListener('click', () => this.runAlignAction('fit'));
      }

      runAlignAction(action) {
        if (this.engine.mode !== 'edit' && action !== 'fit') {
          this.showToast('Anordnen geht nur im Edit-Modus (Tab).');
          return;
        }
        const btn = document.getElementById('btn-auto-route');
        if (btn && btn.classList && action !== 'fit') {
          btn.classList.remove('is-busy');
          if (typeof btn.offsetWidth === 'number') void btn.offsetWidth;
          btn.classList.add('is-busy');
        }
        if (action === 'all' || action === 'selection') {
          this.autoAlign({ scope: 'all' });
        } else if (action === 'wires') {
          if (this.circuit.wires.length === 0) { this.showToast('Es gibt noch keine Leitungen.'); return; }
          this.checkpointHistory();
          this.autoRouteAllWires();
          const m = LayoutMetrics.evaluate(this.circuit, (w) => this.renderer.getWirePolyline(w));
          this.lastLayoutReport = { metrics: m, info: { layers: 0 }, routing: { fallback: 0 }, scoped: false, wiresOnly: true };
          this.refreshAll();
          this.showToast(`Leitungen neu verlegt · ${m.straightWires}/${m.wires} gerade · ${m.crossings === 0 ? 'keine Kreuzungen' : m.crossings + ' Kreuzungen'}`);
        } else if (action === 'optimize') {
          this.optimizeCircuitPlan();
        } else if (action === 'fit') {
          if (this.circuit.components.length === 0) return;
          this.zoomToFit(60);
          this.updateStatusBar();
        } else {
          this.autoAlign();
        }
      }

      updateAlignMenuState() {
        const count = this.renderer.selectedCompIds ? this.renderer.selectedCompIds.size : 0;
        const label = document.getElementById('align-selection-count');
        if (label) label.textContent = count === 1 ? '1 Bauteil gewählt' : `${count} Bauteile gewählt`;
        document.querySelectorAll('#align-popover [data-align]').forEach(b => { b.disabled = count < 2; });
        document.querySelectorAll('#seg-layout-spacing [data-spacing]').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-spacing') === this.layoutSpacing);
        });
        document.querySelectorAll('#seg-layout-inputs [data-inputs]').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-inputs') === this.layoutInputs);
        });
        const chkAnim = document.getElementById('chk-layout-animation');
        if (chkAnim) chkAnim.checked = this.layoutAnimation !== false;
        const chkSmart = document.getElementById('chk-smart-wires');
        if (chkSmart) chkSmart.checked = this.smartWires !== false;
        const chkBridges = document.getElementById('chk-wire-bridges');
        if (chkBridges) chkBridges.checked = this.showWireBridges === true;
        const chkOptPlan = document.getElementById('chk-optimize-plan');
        if (chkOptPlan) chkOptPlan.checked = Boolean(this.optimizePlanEnabled);
        const rep = document.getElementById('align-report');
        if (rep) {
          const memo = this.getActiveTab() ? this.getActiveTab().layoutMemo : null;
          const r = memo && memo.circuit === this.circuit ? memo.report : null;
          if (!r) {
            rep.textContent = 'Noch nicht angeordnet.';
          } else {
            const m = r.metrics;
            rep.innerHTML = `Letztes Ergebnis: <strong>${m.straightWires} von ${m.wires}</strong> Leitungen gerade, `
              + `<strong>${m.crossings}</strong> Kreuzung${m.crossings === 1 ? '' : 'en'}, `
              + `<strong>${m.overlaps + m.wireThroughComponent}</strong> Überlappungen.`;
          }
        }
      }


      initScenarioEvents() {
        document.getElementById('btn-scenarios')?.addEventListener('click', () => this.openScenarioGallery());
        document.getElementById('menu-item-gallery')?.addEventListener('click', () => this.openScenarioGallery());
        document.getElementById('empty-hint-gallery')?.addEventListener('click', () => this.openScenarioGallery());
        document.getElementById('btn-close-scenarios')?.addEventListener('click', () => this.closeAllModals());
        document.getElementById('menu-item-welcome')?.addEventListener('click', () => this.loadScenario(SCENARIOS[0].key));
        if (typeof document.querySelectorAll === 'function') {
          document.querySelectorAll('[data-lang-btn], #settings-lang-seg button').forEach(btn => {
            btn.addEventListener('click', () => this.setLanguage(btn.getAttribute('data-lang-btn') || btn.getAttribute('data-lang')));
          });
        }
        document.getElementById('menu-item-guide-toggle')?.addEventListener('click', () => {
          this.guideHidden = !this.guideHidden;
          this.updateScenarioGuide();
          if (!this.guideHidden && !this.getActiveTab().scenarioKey) this.showToast('Der Guide erscheint, sobald ein Szenario geladen ist.');
        });
        document.getElementById('btn-scenario-empty')?.addEventListener('click', () => {
          this.closeAllModals();
          if (this.circuit.components.length > 0) this.createNewTab();
        });
        const search = document.getElementById('scenario-search-input');
        if (search) search.addEventListener('input', () => this.renderScenarioGallery());

        const levelMenu = document.getElementById('menu-scenario-levels');
        if (levelMenu) {
          for (const lvl of SCENARIO_LEVELS) {
            const item = document.createElement('button');
            item.className = 'app-menu-item';
            item.innerHTML = `<span class="norm-check" style="color:${lvl.color};">●</span><span>Stufe ${lvl.id}: ${escapeHtml(lvl.title)}</span>`
              + `<span class="menu-shortcut">${SCENARIOS.filter(s => s.level === lvl.id).length}</span>`;
            item.addEventListener('click', () => {
              document.querySelectorAll('.menubar-dropdown').forEach(dd => { dd.style.display = 'none'; });
              this.openScenarioGallery(lvl.id);
            });
            levelMenu.appendChild(item);
          }
        }

        document.getElementById('guide-close')?.addEventListener('click', () => { this.guideHidden = true; this.updateScenarioGuide(); });
        document.getElementById('guide-collapse')?.addEventListener('click', () => {
          this.guideCollapsed = !this.guideCollapsed;
          try { localStorage.setItem('logicsim_guide_collapsed', this.guideCollapsed ? '1' : '0'); } catch (e) { /* ignore */ }
          this.updateScenarioGuide();
        });
        document.getElementById('guide-prev')?.addEventListener('click', () => this.stepScenario(-1));
        document.getElementById('guide-next')?.addEventListener('click', () => this.stepScenario(1));
        document.getElementById('guide-primary')?.addEventListener('click', () => {
          const sc = SCENARIO_MAP.get(this.getActiveTab().scenarioKey);
          if (sc && sc.sequential) {
            if (this.engine.mode !== 'sim') {
              this.engine.setMode('sim');
              this.inspector.render(this.renderer.selectedCompId, this.renderer.selectedWireId);
              this.engine.start();
            } else {
              this.engine.toggleRun();
            }
            this.updateScenarioGuide();
          } else {
            this.openTruthTableModal();
          }
        });
        document.getElementById('guide-truth')?.addEventListener('click', () => {
          const key = this.getActiveTab().scenarioKey;
          if (key) this.loadScenario(key, { silent: true });
        });
      }

      openScenarioGallery(level = null) {
        this.scenarioFilterLevel = (typeof level === 'number' && level > 0) ? level : 0;
        const search = document.getElementById('scenario-search-input');
        if (search) search.value = '';
        this.renderScenarioGallery();
        this.showModal('scenario-modal');
        const grid = document.getElementById('scenario-grid');
        const current = grid && typeof grid.querySelector === 'function' ? grid.querySelector('.scenario-card.is-current') : null;
        if (current && typeof current.scrollIntoView === 'function') current.scrollIntoView({ block: 'center' });
        else if (grid) grid.scrollTop = 0;
      }

      renderScenarioGallery() {
        const grid = document.getElementById('scenario-grid');
        const chips = document.getElementById('scenario-level-chips');
        if (!grid || !chips) return;
        const searchEl = document.getElementById('scenario-search-input');
        const query = (searchEl && typeof searchEl.value === 'string' ? searchEl.value : '').trim().toLowerCase();
        const currentKey = this.getActiveTab() ? this.getActiveTab().scenarioKey : null;

        chips.innerHTML = '';
        const addChip = (id, text, color) => {
          const chip = document.createElement('button');
          chip.className = 'level-chip' + (this.scenarioFilterLevel === id ? ' active' : '');
          chip.innerHTML = (color ? `<span class="level-dot" style="background:${color};"></span>` : '') + `<span>${escapeHtml(text)}</span>`;
          chip.addEventListener('click', () => { this.scenarioFilterLevel = id; this.renderScenarioGallery(); });
          chips.appendChild(chip);
        };
        addChip(0, `Alle (${SCENARIOS.length})`, null);
        for (const lvl of SCENARIO_LEVELS) addChip(lvl.id, `${lvl.id} · ${lvl.title}`, lvl.color);

        grid.innerHTML = '';
        this._thumbQueue = [];
        let shown = 0;
        for (const lvl of SCENARIO_LEVELS) {
          if (this.scenarioFilterLevel && this.scenarioFilterLevel !== lvl.id) continue;
          const list = SCENARIOS.filter(sc => sc.level === lvl.id && (!query
            || sc.title.toLowerCase().includes(query) || sc.summary.toLowerCase().includes(query)
            || (sc.tags || []).some(t => t.toLowerCase().includes(query))));
          if (list.length === 0) continue;

          const block = document.createElement('div');
          block.className = 'scenario-level-block';
          const head = document.createElement('div');
          head.className = 'scenario-level-head';
          head.innerHTML = `<span class="lvl-badge" style="background:${lvl.color};">STUFE ${lvl.id}</span>`
            + `<h4>${escapeHtml(lvl.title)}</h4><span class="lvl-hint">${escapeHtml(lvl.hint)}</span>`;
          block.appendChild(head);
          const cards = document.createElement('div');
          cards.className = 'scenario-cards';

          for (const sc of list) {
            shown++;
            const card = document.createElement('button');
            card.className = 'scenario-card' + (sc.key === currentKey ? ' is-current' : '');
            card.title = `${sc.title} laden`;
            const thumb = document.createElement('canvas');
            thumb.className = 'scenario-thumb';
            card.appendChild(thumb);
            const body = document.createElement('div');
            body.className = 'scenario-card-body';
            const tags = (sc.tags || []).slice(0, 3).map(t => `<span class="scenario-tag">${escapeHtml(t)}</span>`).join('');
            body.innerHTML = `<div class="scenario-card-title">${escapeHtml(sc.title)}</div>`
              + `<div class="scenario-card-summary">${escapeHtml(sc.summary)}</div>`
              + `<div class="scenario-card-meta">${tags}${sc.sequential ? '<span class="scenario-tag stat">mit Takt</span>' : ''}</div>`;
            card.appendChild(body);
            if (this.visitedScenarios.has(sc.key)) {
              const done = document.createElement('span');
              done.className = 'scenario-done';
              done.title = 'Bereits geöffnet';
              done.textContent = '✓';
              card.appendChild(done);
            }
            card.addEventListener('click', () => {
              const chk = document.getElementById('chk-scenario-new-tab');
              this.closeAllModals();
              this.loadScenario(sc.key, { newTab: Boolean(chk && chk.checked) });
            });
            cards.appendChild(card);
            this._thumbQueue.push({ canvas: thumb, key: sc.key });
          }
          block.appendChild(cards);
          grid.appendChild(block);
        }
        if (shown === 0) {
          const none = document.createElement('div');
          none.className = 'scenario-none';
          none.textContent = 'Kein Szenario passt zur Suche.';
          grid.appendChild(none);
        }

        const bar = document.getElementById('scenario-progress-bar');
        const txt = document.getElementById('scenario-progress-text');
        if (bar) bar.style.width = `${Math.round((this.visitedScenarios.size / SCENARIOS.length) * 100)}%`;
        if (txt) txt.textContent = `${this.visitedScenarios.size} von ${SCENARIOS.length} erkundet`;
        this.pumpThumbnailQueue();
      }

      /** Draws the queued gallery previews a few per frame so the dialog opens instantly. */
      pumpThumbnailQueue() {
        if (!this._thumbQueue || this._thumbQueue.length === 0) return;
        const batch = this._thumbQueue.splice(0, 3);
        for (const job of batch) {
          try { this.drawScenarioThumbnail(job.canvas, job.key); } catch (e) { /* preview is optional */ }
        }
        if (this._thumbQueue.length > 0) {
          if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => this.pumpThumbnailQueue());
          else this.pumpThumbnailQueue();
        }
      }

      /** Laid-out geometry of a scenario (cached): used for the gallery previews. */
      getScenarioPreview(key) {
        if (this._scenarioPreviewCache.has(key)) return this._scenarioPreviewCache.get(key);
        const json = buildScenarioCircuit(key);
        if (!json) return null;
        const c = new Circuit();
        c.fromJSON(json);
        const layout = AutoLayoutEngine.compute(c, {});
        for (const [id, p] of layout.positions) { const comp = c.getComponent(id); if (comp) { comp.x = p.x; comp.y = p.y; } }
        const routes = new WireRouter(c).route(null, null);
        const preview = { boxes: [], lines: [], minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
        const grow = (x, y) => {
          if (x < preview.minX) preview.minX = x; if (x > preview.maxX) preview.maxX = x;
          if (y < preview.minY) preview.minY = y; if (y > preview.maxY) preview.maxY = y;
        };
        for (const comp of c.components) {
          const kind = comp.inputs.length === 0 ? 'in' : (comp.outputs.length === 0 ? 'out' : (LAYOUT_SEQUENTIAL_TYPES[comp.type] ? 'seq' : 'gate'));
          preview.boxes.push({ x: comp.x, y: comp.y, w: comp.width, h: comp.height, kind });
          grow(comp.x, comp.y); grow(comp.x + comp.width, comp.y + comp.height);
        }
        for (const w of c.wires) {
          const root = c.resolveWireRoot(w);
          const fc = c.getComponent(w.fromCompId || root.compId);
          const tc = c.getComponent(w.toCompId);
          if (!fc || !tc) continue;
          const a = fc.getPinWorldPos(true, w.fromCompId ? w.fromPin : root.pin);
          const b = tc.getPinWorldPos(false, w.toPin);
          const corners = routes.get(w.id);
          const pts = corners ? [a, ...corners, b] : this.renderer.computeWirePath(a, b, null, 0);
          preview.lines.push(pts);
          for (const p of pts) grow(p.x, p.y);
        }
        preview.components = c.components.length;
        preview.wires = c.wires.length;
        this._scenarioPreviewCache.set(key, preview);
        return preview;
      }

      drawScenarioThumbnail(canvas, key) {
        const pv = this.getScenarioPreview(key);
        if (!pv || !canvas || !canvas.getContext) return;
        const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
        const cssW = canvas.clientWidth || 228, cssH = canvas.clientHeight || 112;
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
        const ctx = canvas.getContext('2d');
        const pal = this.renderer.getThemePalette();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = pal.bg;
        ctx.fillRect(0, 0, cssW, cssH);
        const pad = 12;
        const bw = Math.max(1, pv.maxX - pv.minX), bh = Math.max(1, pv.maxY - pv.minY);
        const scale = Math.min((cssW - pad * 2) / bw, (cssH - pad * 2) / bh, 0.42);
        const ox = (cssW - bw * scale) / 2 - pv.minX * scale;
        const oy = (cssH - bh * scale) / 2 - pv.minY * scale;
        ctx.lineWidth = 1;
        ctx.strokeStyle = this.highSignalColor || '#00e676';
        ctx.globalAlpha = 0.6;
        for (const pts of pv.lines) {
          ctx.beginPath();
          pts.forEach((p, i) => { if (i === 0) ctx.moveTo(ox + p.x * scale, oy + p.y * scale); else ctx.lineTo(ox + p.x * scale, oy + p.y * scale); });
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        const colors = { in: '#00b0ff', out: '#ffb300', seq: '#b388ff', gate: pal.gateStroke };
        for (const b of pv.boxes) {
          ctx.fillStyle = pal.gateFill;
          ctx.strokeStyle = colors[b.kind] || pal.gateStroke;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.rect(ox + b.x * scale, oy + b.y * scale, Math.max(3, b.w * scale), Math.max(3, b.h * scale));
          ctx.fill();
          ctx.stroke();
        }
      }

      /** Loads a scenario into the active tab (or a new one), arranges it and shows the guide. */
      loadScenario(key, options = {}) {
        const sc = SCENARIO_MAP.get(key);
        const json = sc ? buildScenarioCircuit(key) : null;
        if (!sc || !json) return false;
        if (this._layoutAnim) this.finishLayoutAnimation();
        if (options.newTab) this.createNewTab(sc.title);

        this.engine.pause();
        if (this.engine.mode !== 'edit') this.engine.setMode('edit');
        this.engine.tickCount = 0;
        this.renderer.activeWireDrag = null;
        this.checkpointHistory();
        this.circuit.fromJSON(json, this.ringBuffer);
        if (json.globalGateDelay === undefined) {
          this.circuit.globalGateDelay = Number.isFinite(this.globalGateDelay) ? this.globalGateDelay : 1;
        }
        if (!json.moduleGateDelays) {
          this.circuit.moduleGateDelays = { ...(this.moduleGateDelays || {}) };
        }
        this.selectItem(null, null);

        const tab = this.getActiveTab();
        if (tab) {
          tab.scenarioKey = key;
          if (!options.newTab && /^Schaltung \d+$/.test(tab.title || '') || SCENARIOS.some(s => s.title === tab.title)) {
            tab.title = sc.title;
            this.renderTabsBar();
            this.updateSplitSelectOptions();
          }
        }
        this.guideHidden = true;
        this.autoLayoutCircuit({ silent: true });
        this.visitedScenarios.add(key);
        try { localStorage.setItem('logicsim_scenarios_seen', JSON.stringify(Array.from(this.visitedScenarios))); } catch (e) { /* ignore */ }

        this.inspector.render(null, null);
        this.refreshAll();
        this.updateScenarioGuide();
        this.saveTabsToStorage();
        if (!options.silent) this.showToast(`Szenario geladen: ${sc.title}`);
        return true;
      }

      /** Drag-resize of the timing diagram: dragging up from collapsed expands it, dragging below the threshold collapses it. */
      applyAnalyzerDragHeight(targetHeight) {
        const panel = document.getElementById('analyzer-panel');
        if (!panel || !panel.style || !Number.isFinite(targetHeight)) return;
        if (targetHeight < ANALYZER_COLLAPSE_DRAG_PX) {
          this.setAnalyzerCollapsed(true);
          return;
        }
        const maxH = Math.max(ANALYZER_MIN_HEIGHT_PX, window.innerHeight * 0.6);
        panel.style.height = `${Math.round(Math.max(ANALYZER_MIN_HEIGHT_PX, Math.min(maxH, targetHeight)))}px`;
        if (panel.classList.contains('collapsed')) {
          this.setAnalyzerCollapsed(false);
        } else {
          this.renderer.resize();
          this.analyzer.resize();
        }
      }

      setAnalyzerCollapsed(collapsed) {
        const panel = document.getElementById('analyzer-panel');
        if (!panel || !panel.classList) return;
        if (Boolean(panel.classList.contains('collapsed')) === Boolean(collapsed)) return;
        panel.classList.toggle('collapsed', Boolean(collapsed));
        const chevron = document.getElementById('analyzer-chevron');
        if (chevron) chevron.innerHTML = collapsed ? ICONS.chevronUp : ICONS.chevronDown;
        this.renderer.resize();
        this.analyzer.resize();
      }

      stepScenario(delta) {
        const key = this.getActiveTab() ? this.getActiveTab().scenarioKey : null;
        const idx = SCENARIOS.findIndex(s => s.key === key);
        const next = SCENARIOS[(idx + delta + SCENARIOS.length) % SCENARIOS.length];
        if (next) this.loadScenario(next.key);
      }

      updateScenarioGuide() {
        const card = this.guideCardEl || document.getElementById('scenario-guide');
        if (card && card.style) card.style.display = 'none';
      }


      initHelpEvents() {
        const open = () => this.showModal('help-modal');
        document.getElementById('btn-help')?.addEventListener('click', open);
        document.getElementById('menu-item-help')?.addEventListener('click', open);
        document.getElementById('btn-close-help')?.addEventListener('click', () => this.closeAllModals());
        document.getElementById('btn-close-help-footer')?.addEventListener('click', () => this.closeAllModals());
      }


      /** Wires the Beschriftung / Vorschau switch of the component palette. */
      initPaletteViewToggle() {
        document.querySelectorAll('[data-palette-view]').forEach(btn => {
          btn.addEventListener('click', () => this.setPaletteView(btn.getAttribute('data-palette-view')));
        });
        this.setPaletteView(this.paletteView, { save: false });
      }

      setPaletteView(view, options = {}) {
        this.paletteView = view === 'preview' ? 'preview' : 'labels';
        const modal = document.getElementById('more-gates-modal');
        if (modal) modal.classList.toggle('palette-preview', this.paletteView === 'preview');
        document.querySelectorAll('[data-palette-view]').forEach(btn => {
          const on = btn.getAttribute('data-palette-view') === this.paletteView;
          btn.classList.toggle('active', on);
          btn.setAttribute('aria-pressed', String(on));
        });
        if (this.paletteView === 'preview') this.renderPalettePreviews();
        if (options.save !== false) this.saveSettings();
      }

      /** Draws every palette entry as a small picture of the real component (same drawing code as the canvas). */
      renderPalettePreviews() {
        if (!this.renderer || typeof document === 'undefined') return;
        const dpr = Math.min((typeof window !== 'undefined' ? window.devicePixelRatio : 1) || 1, 3);
        document.querySelectorAll('#component-library-content .palette-item[data-type]').forEach(item => {
          let canvas = item.querySelector('canvas.palette-preview-canvas');
          if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.className = 'palette-preview-canvas';
            canvas.setAttribute('aria-hidden', 'true');
            item.insertBefore(canvas, item.firstChild);
          }
          this.drawPaletteThumbnail(canvas, item.getAttribute('data-type'), dpr);
        });
      }

      drawPaletteThumbnail(canvas, type, dpr) {
        const isSingleCol = typeof canvas.closest === 'function' && Boolean(canvas.closest('.palette-grid.single-col'));
        const cssW = Math.max(60, canvas.clientWidth || (isSingleCol ? 190 : 94));
        const cssH = canvas.clientHeight || (isSingleCol ? 96 : 76);
        const renderDpr = Math.max(2, Math.min((dpr || 1) * 1.5, 4));
        canvas.width = Math.round(cssW * renderDpr);
        canvas.height = Math.round(cssH * renderDpr);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const parts = this.buildPaletteThumbParts(type);
        if (!parts || parts.comps.length === 0) return;
        const b = this.getComponentsBounds(parts.comps);
        const singleComp = parts.comps.length === 1;
        // Multiple components (groups) keep top labels visible; single entries rely on .palette-name below
        const top = singleComp ? (b.minY - 4) : (b.minY - 14);
        const bw = Math.max(1, b.maxX - b.minX);
        const bh = Math.max(1, b.maxY - top);
        const pad = 5;
        const scale = Math.min((cssW - pad * 2) / bw, (cssH - pad * 2) / bh, 1.85);
        const ox = cssW / 2 - (b.minX + bw / 2) * scale;
        const oy = cssH / 2 - (top + bh / 2) * scale;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        if (typeof ctx.clearRect === 'function') ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(renderDpr * scale, 0, 0, renderDpr * scale, renderDpr * ox, renderDpr * oy);
        this.renderer._hideTopLabelInPreview = singleComp;
        try {
          // wires of a module first, so the gates sit on top of them
          if (parts.links.length > 0) {
            const pal = this.renderer.getThemePalette();
            ctx.save();
            ctx.strokeStyle = pal.textLabel || pal.wireLow;
            ctx.lineWidth = Math.max(1.8, 2.0 / Math.max(0.45, scale));
            ctx.lineJoin = 'round';
            for (const link of parts.links) {
              const pts = this.renderer.computeWirePath(link.p1, link.p2, link.wp, 0);
              ctx.beginPath();
              pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
              ctx.stroke();
            }
            ctx.restore();
          }
          for (const comp of parts.comps) this.renderer.drawSingleComponent(ctx, comp);
        } catch (err) {
          console.warn('Palette preview failed for', type, err);
        } finally {
          this.renderer._hideTopLabelInPreview = false;
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      }

      /** Components (and wires for a module) of a palette entry, laid out in their own coordinate frame. */
      buildPaletteThumbParts(type) {
        try {
          if (type.startsWith('MODULE:')) {
            const mod = this.findCustomModule(type.slice(7));
            if (!mod) return null;
            const comps = mod.components.map((c, i) => new Component(`palette_m${i}`, c.type, c.dx, c.dy, c.params));
            const links = [];
            for (const w of mod.wires) {
              const a = comps[w.from], b = comps[w.to];
              if (!a || !b) continue;
              links.push({
                p1: a.getPinWorldPos(true, w.fp),
                p2: b.getPinWorldPos(false, w.tp),
                wp: (w.wp || []).map(p => ({ x: p.dx, y: p.dy }))
              });
            }
            return { comps, links };
          }
          return { comps: [new Component(`palette_${type}`, type, 0, 0)], links: [] };
        } catch (err) {
          return null;
        }
      }

      /** Bounding box of component bodies and their pins. */
      getComponentsBounds(comps) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        for (const c of comps) {
          minX = Math.min(minX, c.x); minY = Math.min(minY, c.y);
          maxX = Math.max(maxX, c.x + c.width); maxY = Math.max(maxY, c.y + c.height);
          for (const p of [...c.inputs, ...c.outputs]) {
            minX = Math.min(minX, c.x + p.relX); maxX = Math.max(maxX, c.x + p.relX);
            minY = Math.min(minY, c.y + p.relY); maxY = Math.max(maxY, c.y + p.relY);
          }
        }
        if (!Number.isFinite(minX)) return { minX: 0, minY: 0, maxX: 1, maxY: 1 };
        return { minX, minY, maxX, maxY };
      }

      // ---------------- Eigene Module ----------------

      /** Validated list of the user's own modules (stored in this browser). */
      getCustomModules() {
        if (this._customModules) return this._customModules;
        let list = [];
        try {
          const raw = localStorage.getItem(CUSTOM_MODULES_KEY);
          const parsed = raw ? JSON.parse(raw) : [];
          if (Array.isArray(parsed)) list = parsed.map(m => sanitizeCustomModule(m)).filter(Boolean).slice(0, CUSTOM_MODULE_LIMIT);
        } catch (err) {
          list = [];
        }
        this._customModules = list;
        return list;
      }

      storeCustomModules(list) {
        this._customModules = list;
        try {
          localStorage.setItem(CUSTOM_MODULES_KEY, JSON.stringify(list));
          return true;
        } catch (err) {
          this.showToast('Modul konnte nicht gespeichert werden (Browser-Speicher voll?).');
          return false;
        }
      }

      findCustomModule(id) {
        return this.getCustomModules().find(m => m.id === id) || null;
      }

      /** Menu action: takes the selected components (and the wires between them) and stores them as a module. */
      saveSelectionAsModule(nameArg = null, compressArg = null) {
        const circuit = this.circuit;
        const comps = Array.from(this.renderer.selectedCompIds || [])
          .map(id => circuit.getComponent(id))
          .filter(c => c && c.type !== 'PROBE');
        if (comps.length === 0) {
          this.showToast('Markiere zuerst die Bauteile, aus denen das Modul entstehen soll.');
          return null;
        }
        const list = this.getCustomModules();
        if (list.length >= CUSTOM_MODULE_LIMIT) {
          this.showToast(`Es können höchstens ${CUSTOM_MODULE_LIMIT} eigene Module gespeichert werden.`);
          return null;
        }
        const suggested = `Modul ${list.length + 1}`;
        let name = nameArg;
        let isCompress = compressArg;

        if (name === null) {
          const answer = window.prompt('Name des neuen Moduls:', suggested);
          if (answer === null) return null;
          name = answer.trim() || suggested;
        }
        if (isCompress === null) {
          const hasInputs = comps.some(c => c.type === 'SWITCH' || c.type === 'BUTTON' || c.type === 'CLOCK');
          const hasOutputs = comps.some(c => c.type === 'LED' || c.type === 'HEX_DISPLAY' || c.type === 'SEVEN_SEG');
          if (hasInputs || hasOutputs) {
            isCompress = window.confirm(
              'Möchtest du das Modul in ein einzelnes Bauteil (Black-Box IC) komprimieren?\n\n' +
              '[OK] = Komprimiertes IC-Bauteil (Schalter/Taster werden zu Pins, LEDs zu Ausgängen)\n' +
              '[Abbrechen] = Schaltungs-Gruppe (Makro, Bauteile 1:1 platzieren)'
            );
          } else {
            isCompress = false;
          }
        }

        let modData = null;

        if (isCompress) {
          const inputComps = comps
            .filter(c => c.type === 'SWITCH' || c.type === 'BUTTON' || c.type === 'CLOCK')
            .sort((a, b) => (a.y - b.y) || (a.x - b.x));
          const outputComps = comps
            .filter(c => c.type === 'LED' || c.type === 'HEX_DISPLAY' || c.type === 'SEVEN_SEG')
            .sort((a, b) => (a.y - b.y) || (a.x - b.x));
          const internalComps = comps.filter(c => !inputComps.includes(c) && !outputComps.includes(c));

          const gates = internalComps.length > 0 ? internalComps : comps;
          const minX = Math.min(...gates.map(c => c.x));
          const minY = Math.min(...gates.map(c => c.y));
          const gateIndex = new Map(gates.map((c, i) => [c.id, i]));

          const inputs = [];
          for (const inC of inputComps) {
            const outgoing = circuit.wires.filter(w => {
              const root = circuit.resolveWireRoot(w);
              return (w.fromCompId === inC.id || root.compId === inC.id) && gateIndex.has(w.toCompId);
            });
            const label = inC.params.label || inC.type || 'IN';
            const targets = outgoing.map(w => ({
              targetCompIdx: gateIndex.get(w.toCompId),
              targetPin: w.toPin
            }));
            inputs.push({
              name: label,
              targets: targets.length > 0 ? targets : [{ targetCompIdx: 0, targetPin: 0 }]
            });
          }
          if (inputs.length === 0) inputs.push({ name: 'IN', targets: [{ targetCompIdx: 0, targetPin: 0 }] });

          const outputs = [];
          for (const outC of outputComps) {
            const label = outC.params.label || outC.type || 'OUT';
            const pinCount = Array.isArray(outC.inputs) && outC.inputs.length > 0 ? outC.inputs.length : 1;
            for (let p = 0; p < pinCount; p++) {
              const incoming = circuit.wires.find(w => {
                const root = circuit.resolveWireRoot(w);
                return w.toCompId === outC.id && w.toPin === p && gateIndex.has(w.fromCompId || root.compId);
              });
              if (incoming) {
                const root = circuit.resolveWireRoot(incoming);
                const pinLabel = pinCount > 1 ? `${label}.${outC.inputs[p]?.name || p}` : label;
                outputs.push({
                  name: pinLabel,
                  sourceCompIdx: gateIndex.get(incoming.fromCompId || root.compId),
                  sourcePin: incoming.fromCompId ? incoming.fromPin : root.pin
                });
              }
            }
          }
          if (outputs.length === 0) outputs.push({ name: 'OUT', sourceCompIdx: Math.max(0, gates.length - 1), sourcePin: 0 });

          const subWires = circuit.wires
            .map(w => {
              const root = circuit.resolveWireRoot(w);
              const fromId = w.fromCompId || root.compId;
              const fp = w.fromCompId ? w.fromPin : root.pin;
              return { w, fromId, fp };
            })
            .filter(item => gateIndex.has(item.fromId) && gateIndex.has(item.w.toCompId))
            .map(item => ({
              from: gateIndex.get(item.fromId),
              fp: item.fp,
              to: gateIndex.get(item.w.toCompId),
              tp: item.w.toPin,
              wp: (item.w.waypoints || []).map(p => ({ dx: p.x - minX, dy: p.y - minY }))
            }));

          modData = {
            id: `mod_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
            name,
            kind: 'ic',
            inputs,
            outputs,
            subcircuit: {
              components: gates.map(c => ({
                type: c.type,
                dx: c.x - minX,
                dy: c.y - minY,
                params: JSON.parse(JSON.stringify(c.params || {}))
              })),
              wires: subWires
            }
          };
        } else {
          const minX = Math.min(...comps.map(c => c.x));
          const minY = Math.min(...comps.map(c => c.y));
          const index = new Map(comps.map((c, i) => [c.id, i]));
          const buildMacroWaypoints = (w) => {
            if (w.fromCompId || !w.fromWireId || !this.renderer) {
              return (w.waypoints || []).map(p => ({ dx: p.x - minX, dy: p.y - minY }));
            }
            const chain = [];
            const seen = new Set();
            let cur = w;
            while (cur && !seen.has(cur.id)) {
              seen.add(cur.id);
              chain.unshift(cur);
              if (cur.fromCompId || !cur.fromWireId) break;
              cur = circuit.getWire(cur.fromWireId);
            }
            const fullPts = [];
            for (let ci = 0; ci < chain.length; ci++) {
              const segWire = chain[ci];
              const pts = this.renderer.getWirePolyline(segWire);
              const nextBranch = chain[ci + 1];
              if (nextBranch && nextBranch.fromPoint && pts.length >= 2) {
                let cutIdx = pts.length - 2;
                const jx = nextBranch.fromPoint.x, jy = nextBranch.fromPoint.y;
                for (let s = 0; s + 1 < pts.length; s++) {
                  const ax = pts[s].x, ay = pts[s].y, bx = pts[s + 1].x, by = pts[s + 1].y;
                  if (jx >= Math.min(ax, bx) - 1 && jx <= Math.max(ax, bx) + 1 && jy >= Math.min(ay, by) - 1 && jy <= Math.max(ay, by) + 1) {
                    cutIdx = s;
                    break;
                  }
                }
                for (let k = (ci === 0 ? 0 : 1); k <= cutIdx; k++) fullPts.push(pts[k]);
                fullPts.push({ x: jx, y: jy });
              } else {
                for (let k = (ci === 0 ? 0 : 1); k < pts.length; k++) fullPts.push(pts[k]);
              }
            }
            return fullPts.slice(1, -1).map(p => ({ dx: p.x - minX, dy: p.y - minY }));
          };
          modData = {
            id: `mod_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
            name,
            kind: 'macro',
            components: comps.map(c => ({
              type: c.type,
              dx: c.x - minX,
              dy: c.y - minY,
              params: JSON.parse(JSON.stringify(c.params || {}))
            })),
            wires: circuit.wires
              .map(w => {
                const root = circuit.resolveWireRoot(w);
                const fromId = w.fromCompId || root.compId;
                const fp = w.fromCompId ? w.fromPin : root.pin;
                return { w, fromId, fp };
              })
              .filter(item => index.has(item.fromId) && index.has(item.w.toCompId))
              .map(item => ({
                from: index.get(item.fromId),
                fp: item.fp,
                to: index.get(item.w.toCompId),
                tp: item.w.toPin,
                wp: buildMacroWaypoints(item.w)
              }))
          };
        }

        const mod = sanitizeCustomModule(modData);
        if (!mod) {
          this.showToast('Dieses Modul konnte nicht gespeichert werden.');
          return null;
        }
        if (!this.storeCustomModules([...list, mod])) return null;
        this.renderCustomModulePalette();
        const typeDesc = mod.kind === 'ic' ? 'Komprimiertes IC-Bauteil' : 'Schaltungs-Gruppe';
        this.showToast(`📦 Modul „${mod.name}“ (${typeDesc}) gespeichert – zu finden unter „Eigene Module“ in der Palette.`);
        return mod;
      }

      /** Puts a module on the given circuit, centred on the world position. Selects the new parts. */
      placeCustomModule(circuit, renderer, moduleId, worldX, worldY) {
        const mod = this.findCustomModule(moduleId);
        if (!mod || !circuit || !renderer) {
          this.showToast('Das Modul ist nicht mehr vorhanden.');
          return false;
        }
        if (mod.kind === 'ic') {
          const gx = Math.round(worldX / GRID_SIZE) * GRID_SIZE;
          const gy = Math.round(worldY / GRID_SIZE) * GRID_SIZE;
          const ic = circuit.addComponent('CUSTOM_IC', gx, gy, {
            label: mod.name,
            moduleId: mod.id,
            inputs: mod.inputs,
            outputs: mod.outputs,
            subcircuit: mod.subcircuit
          });
          if (ic) {
            ic.x = Math.round((gx - ic.width / 2) / GRID_SIZE) * GRID_SIZE;
            ic.y = Math.round((gy - ic.height / 2) / GRID_SIZE) * GRID_SIZE;
            this.snapOpenWiresToComponent(ic, 28, circuit, renderer);
            this.formatConnectorsInModules([ic.id], circuit, renderer);
          }
          renderer.selectedCompIds.clear();
          renderer.selectedCompIds.add(ic.id);
          renderer.selectedWireId = null;
          if (this.renderer === renderer) this.inspector?.render(null, null);
          return true;
        }
        const parts = this.buildPaletteThumbParts(`MODULE:${mod.id}`);
        if (!parts) return false;
        const b = this.getComponentsBounds(parts.comps);
        const ox = Math.round((worldX - (b.minX + b.maxX) / 2) / GRID_SIZE) * GRID_SIZE;
        const oy = Math.round((worldY - (b.minY + b.maxY) / 2) / GRID_SIZE) * GRID_SIZE;
        const created = mod.components.map(c => circuit.addComponent(c.type, ox + c.dx, oy + c.dy, c.params || {}));
        for (const w of mod.wires) {
          const a = created[w.from], b2 = created[w.to];
          if (!a || !b2) continue;
          const waypoints = (w.wp || []).map(p => ({ x: ox + p.dx, y: oy + p.dy }));
          circuit.addWire(a.id, w.fp, b2.id, w.tp, null, waypoints);
        }
        if (typeof circuit.normalizeForkWires === 'function') circuit.normalizeForkWires();
        const createdIds = created.filter(Boolean).map(c => c.id);
        for (const c of created) {
          if (c) this.snapOpenWiresToComponent(c, 28, circuit, renderer);
        }
        if (createdIds.length > 0) {
          this.formatConnectorsInModules(createdIds, circuit, renderer);
        }
        renderer.selectedCompIds.clear();
        for (const c of created) renderer.selectedCompIds.add(c.id);
        renderer.selectedWireId = null;
        if (this.renderer === renderer) this.inspector?.render(null, null);
        return true;
      }

      /** Palette category "Eigene Module": one entry per saved module (drag or double-click to place). */
      renderCustomModulePalette() {
        const mount = document.getElementById('component-library-content');
        if (!mount) return;
        let cat = document.getElementById('palette-category-modules');
        if (!cat) {
          cat = document.createElement('div');
          cat.className = 'palette-category';
          cat.id = 'palette-category-modules';
          cat.dataset.category = 'custom';
          const title = document.createElement('div');
          title.className = 'category-title';
          title.textContent = 'Eigene Module';
          title.addEventListener('click', () => {
            cat.classList.toggle('collapsed');
            if (!cat.classList.contains('collapsed') && this.paletteView === 'preview') this.renderPalettePreviews();
          });
          const grid = document.createElement('div');
          grid.className = 'palette-grid single-col';
          grid.id = 'palette-modules-grid';
          cat.appendChild(title);
          cat.appendChild(grid);
          mount.appendChild(cat);
        }
        const grid = document.getElementById('palette-modules-grid');
        grid.innerHTML = '';
        const list = this.getCustomModules();
        if (list.length === 0) {
          const hint = document.createElement('div');
          hint.className = 'palette-module-hint';
          hint.textContent = 'Noch keine eigenen Module. Markiere mehrere Bauteile und wähle im Kontextmenü „Als eigenes Modul speichern…“.';
          grid.appendChild(hint);
        }
        for (const mod of list) {
          const item = document.createElement('div');
          item.className = 'palette-item';
          item.draggable = true;
          item.dataset.type = `MODULE:${mod.id}`;
          item.title = `Modul „${mod.name}“ (${mod.kind === 'ic' ? 'Komprimierter IC' : 'Schaltungs-Gruppe'}): ziehen oder doppelklicken`;

          const iconDiv = document.createElement('div');
          iconDiv.className = 'palette-icon';
          iconDiv.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4M6.5 10v4"/></svg>`;

          const nameDiv = document.createElement('div');
          nameDiv.className = 'palette-name';
          nameDiv.textContent = `${mod.name}${mod.kind === 'ic' ? ' [IC]' : ''}`;

          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'palette-module-del';
          delBtn.title = 'Modul löschen';
          delBtn.setAttribute('aria-label', 'Modul löschen');
          delBtn.innerHTML = '&times;';

          item.appendChild(iconDiv);
          item.appendChild(nameDiv);
          item.appendChild(delBtn);

          this.bindPaletteItemActions(item);
          delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!window.confirm(`Modul „${mod.name}“ wirklich löschen?`)) return;
            this.storeCustomModules(this.getCustomModules().filter(m => m.id !== mod.id));
            if (this.isQuickPaletteType(`MODULE:${mod.id}`)) {
              this.quickPaletteTypes = this.getQuickPaletteTypes().filter(t => t !== `MODULE:${mod.id}`);
              this.saveQuickPalette();
            }
            this.renderCustomModulePalette();
            this.showToast(`Modul „${mod.name}“ gelöscht.`);
          });
          grid.appendChild(item);
        }
        this.refreshLibraryCategoryRail();
        this.decorateLibraryQuickToggles();
        this.renderQuickPalette();
        if (this.paletteView === 'preview') this.renderPalettePreviews();
        if (typeof this.applyLibraryFilters === 'function') this.applyLibraryFilters();
      }

      initPaletteSearchEvents() {
        const input = document.getElementById('palette-search-input');
        const clear = document.getElementById('palette-search-clear');
        const apply = () => this.applyLibraryFilters();
        if (input) {
          input.addEventListener('input', apply);
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') { input.value = ''; apply(); if (typeof input.blur === 'function') input.blur(); }
          });
        }
        if (clear) clear.addEventListener('click', () => { if (input) { input.value = ''; apply(); if (typeof input.focus === 'function') input.focus(); } });
        document.querySelectorAll('#component-library-content .palette-category .category-title').forEach(title => {
          title.addEventListener('click', () => {
            const cat = title.parentElement;
            if (!cat) return;
            cat.classList.toggle('collapsed');
            if (!cat.classList.contains('collapsed') && this.paletteView === 'preview') this.renderPalettePreviews();
          });
        });
      }


      updateStatusBar() {
        const isSim = this.engine.mode === 'sim';
        const pill = document.getElementById('status-mode-pill');
        if (pill) {
          pill.classList.toggle('sim', isSim);
          pill.classList.toggle('running', isSim && this.engine.running);
        }
        const zoom = document.getElementById('status-zoom');
        if (zoom) zoom.textContent = `${Math.round(this.renderer.zoom * 100)} %`;
        const sel = document.getElementById('status-selection');
        if (sel) {
          const nc = this.renderer.selectedCompIds ? this.renderer.selectedCompIds.size : 0;
          const nw = this.renderer.selectedWireIds ? this.renderer.selectedWireIds.size : 0;
          if (nc + nw > 0) {
            sel.style.display = 'inline';
            sel.textContent = `Auswahl: ${nc} Bauteil${nc === 1 ? '' : 'e'}${nw ? `, ${nw} Leitung${nw === 1 ? '' : 'en'}` : ''}`;
          } else {
            sel.style.display = 'none';
          }
        }
        const q = document.getElementById('status-quality');
        if (q) {
          const tab = this.getActiveTab();
          const memo = tab ? tab.layoutMemo : null;
          const r = memo && memo.circuit === this.circuit && memo.snapshot === tab.lastSnapshot ? memo.report : null;
          if (r && this.circuit.components.length > 0) {
            q.style.display = 'inline';
            q.textContent = `✓ angeordnet: ${r.metrics.straightWires}/${r.metrics.wires} gerade, ${r.metrics.crossings} Kreuzungen`;
          } else {
            q.style.display = 'none';
          }
        }
        this.updateStatusHint();
      }

      isActivelyDraggingComponent() {
        if (this.engine.mode !== 'edit' || this.activeButtonComp) return false;
        const groupActive = Boolean(this.isDraggingGroup && this.groupDragMoved);
        const compActive = Boolean(this.draggingComp && (!this.compMouseDownPos || this.compMouseDownPos.hasMoved));
        return groupActive || compActive;
      }

      startDragAutoPan() {
        if (this._autoPanActive) return;
        if (!this.isActivelyDraggingComponent()) return;
        if (typeof requestAnimationFrame !== 'function' || typeof MouseEvent === 'undefined') return;
        this._autoPanActive = true;
        const step = () => {
          const dragging = this.isActivelyDraggingComponent();
          const canvas = this.renderer && this.renderer.canvas;
          if (!dragging || !canvas || !this.lastDragClient) { this._autoPanActive = false; return; }
          const rect = canvas.getBoundingClientRect();
          const EDGE = 48, MAX = 18;
          const p = this.lastDragClient;
          const speed = (d) => d < EDGE ? Math.min(MAX, Math.ceil((EDGE - Math.max(0, d)) / EDGE * MAX)) : 0;
          let vx = 0, vy = 0;
          vx += speed(p.x - rect.left); vx -= speed(rect.right - p.x);
          vy += speed(p.y - rect.top); vy -= speed(rect.bottom - p.y);
          if (vx !== 0 || vy !== 0) {
            const z = this.renderer.zoom;
            const w = rect.width, h = rect.height;
            this.renderer.panX = Math.max(80 - 5000 * z, Math.min(w - 80 + 5000 * z, this.renderer.panX + vx));
            this.renderer.panY = Math.max(80 - 5000 * z, Math.min(h - 80 + 5000 * z, this.renderer.panY + vy));
            const ev = new MouseEvent('mousemove', { clientX: p.x, clientY: p.y, bubbles: true });
            ev.__autoPan = true;
            window.dispatchEvent(ev);
          }
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }

      updateStatusHint() {
        let text;
        if (this.pendingPlacement) {
          const label = this.getPlacementLabel(this.pendingPlacement.type);
          text = `${I18N.t('placement.active')}: ${label} · ${I18N.t('placement.cancel')}`;
        } else if (this.renderer.activeWireDrag) {
          text = 'Leitung ziehen: Pin, Leitung oder freie Stelle klicken · Enter: fertig · Esc: abbrechen · Umschalt: diagonal';
        } else if (this.engine.mode === 'sim') {
          text = 'Simulation: Schalter klicken, Taster halten · Leertaste: Start/Pause · Tab: zurück zu Edit';
        } else if (this.renderer.selectedCompIds && this.renderer.selectedCompIds.size >= 2) {
          text = 'Auswahl: Pfeiltasten verschieben · Entf löscht · A ordnet alles an';
        } else if (this.circuit.components.length === 0) {
          text = 'Bauteile aus der Palette ziehen · G öffnet die Szenarien';
        } else {
          text = 'Rechtsklick auf Leitung: abzweigen · A: anordnen · F: einpassen · ?: Kürzel';
        }
        if (text === this._statusHintText) return;
        this._statusHintText = text;
        const el = document.getElementById('status-hint');
        if (el) el.textContent = text;
      }

      updateStatusCoords(world) {
        const el = document.getElementById('status-coords');
        if (!el || !world) return;
        const x = Math.max(-5000, Math.min(5000, Math.round(world.x / GRID_SIZE) * GRID_SIZE));
        const y = Math.max(-5000, Math.min(5000, Math.round(world.y / GRID_SIZE) * GRID_SIZE));
        const text = `X: ${x} px, Y: ${y} px`;
        if (text !== this._statusCoordText) { this._statusCoordText = text; el.textContent = text; }
      }

      initCoordsEditor() {
        const el = document.getElementById('status-coords');
        const popover = document.getElementById('coords-jump-popover');
        const inputX = document.getElementById('coords-input-x');
        const inputY = document.getElementById('coords-input-y');
        const btnJump = document.getElementById('coords-jump-btn');
        const btnCancel = document.getElementById('coords-cancel-btn');

        if (!el || !popover) return;

        const openCoordsEditor = () => {
          let curX = 0;
          let curY = 0;
          if (this.lastMouseWorldPos) {
            curX = Math.max(-5000, Math.min(5000, Math.round(this.lastMouseWorldPos.x / GRID_SIZE) * GRID_SIZE));
            curY = Math.max(-5000, Math.min(5000, Math.round(this.lastMouseWorldPos.y / GRID_SIZE) * GRID_SIZE));
          } else {
            const dpr = window.devicePixelRatio || 1;
            const center = this.renderer.screenToWorld((this.gridCanvas.width / dpr) / 2, (this.gridCanvas.height / dpr) / 2);
            curX = Math.max(-5000, Math.min(5000, Math.round(center.x / GRID_SIZE) * GRID_SIZE));
            curY = Math.max(-5000, Math.min(5000, Math.round(center.y / GRID_SIZE) * GRID_SIZE));
          }
          if (inputX) inputX.value = curX;
          if (inputY) inputY.value = curY;
          popover.style.display = 'flex';
          if (inputX) {
            inputX.focus();
            inputX.select();
          }
        };

        const closeCoordsEditor = () => {
          popover.style.display = 'none';
        };

        const applyCoordsJump = () => {
          const rawX = Number(inputX ? inputX.value : 0);
          const rawY = Number(inputY ? inputY.value : 0);
          const targetX = Math.max(-5000, Math.min(5000, Math.round((Number.isFinite(rawX) ? rawX : 0) / GRID_SIZE) * GRID_SIZE));
          const targetY = Math.max(-5000, Math.min(5000, Math.round((Number.isFinite(rawY) ? rawY : 0) / GRID_SIZE) * GRID_SIZE));

          let movedComp = null;
          if (this.renderer.selectedCompId) {
            const comp = this.circuit.getComponent(this.renderer.selectedCompId);
            if (comp) {
              const clampedX = Math.max(-5000, Math.min(5000 - (comp.width || 80), targetX));
              const clampedY = Math.max(-5000, Math.min(5000 - (comp.height || 40), targetY));
              const dx = clampedX - comp.x;
              const dy = clampedY - comp.y;
              if (dx !== 0 || dy !== 0) {
                this.checkpointHistory();
                comp.x = clampedX;
                comp.y = clampedY;
                for (const w of this.circuit.wires) {
                  if ((w.fromCompId === comp.id || w.toCompId === comp.id) && w.waypoints && w.waypoints.length > 0) {
                    w.waypoints = w.waypoints.map(p => ({
                      x: Math.max(-5000, Math.min(5000, p.x + dx)),
                      y: Math.max(-5000, Math.min(5000, p.y + dy))
                    }));
                  }
                }
                this.rerouteWiresAround([comp.id]);
                movedComp = comp;
              }
              if (this.inspector) this.inspector.render(comp.id, null);
            }
          }

          const dpr = window.devicePixelRatio || 1;
          const cw = this.gridCanvas.width / dpr;
          const ch = this.gridCanvas.height / dpr;
          this.renderer.panX = Math.round(cw / 2 - targetX * this.renderer.zoom);
          this.renderer.panY = Math.round(ch / 2 - targetY * this.renderer.zoom);
          if (movedComp) {
            this.refreshAll();
          } else {
            this.renderer.render();
          }

          this.updateStatusCoords({ x: targetX, y: targetY });
          this.showToast(`Viewport auf X: ${targetX} px, Y: ${targetY} px zentriert`);
          closeCoordsEditor();
        };

        el.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          openCoordsEditor();
        });

        if (btnJump) btnJump.addEventListener('click', applyCoordsJump);
        if (btnCancel) btnCancel.addEventListener('click', closeCoordsEditor);

        const handleKey = (e) => {
          if (popover.style.display === 'none') return;
          if (e.key === 'Enter') {
            e.preventDefault();
            applyCoordsJump();
          } else if (e.key === 'Escape') {
            closeCoordsEditor();
          }
        };
        if (inputX) inputX.addEventListener('keydown', handleKey);
        if (inputY) inputY.addEventListener('keydown', handleKey);

        window.addEventListener('mousedown', (e) => {
          if (popover.style.display !== 'none' && !popover.contains(e.target) && e.target !== el) {
            closeCoordsEditor();
          }
        });
      }


      /** Moves the selected components by whole grid steps (arrow keys). */
      nudgeSelection(dx, dy) {
        if (this.engine.mode !== 'edit') return false;
        const ids = Array.from(this.renderer.selectedCompIds || []);
        if (ids.length === 0) return false;
        let stepX = dx * GRID_SIZE;
        let stepY = dy * GRID_SIZE;
        for (const id of ids) {
          const c = this.circuit.getComponent(id);
          if (!c) continue;
          const minDx = -5000 - c.x;
          const maxDx = (5000 - (c.width || 80)) - c.x;
          const minDy = -5000 - c.y;
          const maxDy = (5000 - (c.height || 40)) - c.y;
          stepX = Math.max(minDx, Math.min(maxDx, stepX));
          stepY = Math.max(minDy, Math.min(maxDy, stepY));
        }
        if (stepX === 0 && stepY === 0) return false;
        for (const id of ids) {
          const c = this.circuit.getComponent(id);
          if (c) { c.x += stepX; c.y += stepY; }
        }
        const moved = new Set(ids);
        const allTargetsMoved = (trunkId, seen = new Set()) => {
          if (seen.has(trunkId)) return true;
          seen.add(trunkId);
          let hasChild = false;
          for (const ch of this.circuit.wires) {
            if (ch.fromWireId !== trunkId) continue;
            hasChild = true;
            if (ch.toCompId) {
              if (!moved.has(ch.toCompId)) return false;
            } else if (this.circuit.isForkTrunkWire(ch)) {
              if (!allTargetsMoved(ch.id, seen)) return false;
            } else {
              return false;
            }
          }
          return hasChild;
        };
        for (const w of this.circuit.wires) {
          const root = this.circuit.resolveWireRoot(w);
          const fromId = w.fromCompId || root.compId;
          const targetInside = w.toCompId
            ? moved.has(w.toCompId)
            : (this.circuit.isForkTrunkWire(w) && allTargetsMoved(w.id));
          if (moved.has(fromId) && targetInside) {
            if (w.waypoints && w.waypoints.length > 0) {
              w.waypoints = w.waypoints.map(p => ({
                x: Math.max(-5000, Math.min(5000, p.x + stepX)),
                y: Math.max(-5000, Math.min(5000, p.y + stepY))
              }));
            }
            if (!w.fromCompId && w.fromPoint) {
              w.fromPoint = {
                x: Math.max(-5000, Math.min(5000, w.fromPoint.x + stepX)),
                y: Math.max(-5000, Math.min(5000, w.fromPoint.y + stepY))
              };
            }
            if (!w.toCompId && w.toPoint) {
              w.toPoint = {
                x: Math.max(-5000, Math.min(5000, w.toPoint.x + stepX)),
                y: Math.max(-5000, Math.min(5000, w.toPoint.y + stepY))
              };
            }
          }
        }
        for (const id of ids) {
          const comp = this.circuit.getComponent(id);
          if (comp) this.snapOpenWiresToComponent(comp);
        }
        this.rerouteWiresAround(ids);
        this.formatConnectorsInModules(ids, this.circuit, this.renderer);
        this._coalesceHistory = true;
        this.refreshAll();
        if (ids.length === 1) this.inspector.render(ids[0], null);
        return true;
      }

      toggleMode() {
        this.renderer.activeWireDrag = null;
        this.engine.setMode(this.engine.mode === 'edit' ? 'sim' : 'edit');
        this.inspector.render(this.renderer.selectedCompId, this.renderer.selectedWireId);
        this.updateScenarioGuide();
      }

      /** Marks automatically routed wires at the given components as "being dragged" (simple live preview). */
      beginDragPreview(compIds) {
        this._previewWires = [];
        if (!this.smartWires) return;
        const ids = new Set(compIds);
        const anyTargetMoved = (trunkId, seen = new Set()) => {
          if (seen.has(trunkId)) return false;
          seen.add(trunkId);
          let all = true, any = false, hasChild = false;
          for (const ch of this.circuit.wires) {
            if (ch.fromWireId !== trunkId) continue;
            hasChild = true;
            if (ch.toCompId) {
              const m = ids.has(ch.toCompId);
              if (m) any = true; else all = false;
            } else if (this.circuit.isForkTrunkWire(ch)) {
              const sub = anyTargetMoved(ch.id, seen);
              if (sub && sub.any) any = true;
              if (!sub || !sub.all) all = false;
            } else {
              all = false;
            }
          }
          return { any, all: hasChild && all };
        };
        for (const w of this.circuit.wires) {
          const root = this.circuit.resolveWireRoot(w);
          const fromId = w.fromCompId || root.compId;
          let inside = false;
          let touches = false;
          if (w.toCompId) {
            inside = ids.has(fromId) && ids.has(w.toCompId);
            touches = ids.has(fromId) || ids.has(w.toCompId);
          } else if (this.circuit.isForkTrunkWire(w)) {
            const sub = anyTargetMoved(w.id);
            inside = ids.has(fromId) && Boolean(sub && sub.all);
            touches = ids.has(fromId) || Boolean(sub && sub.any);
          } else {
            touches = ids.has(fromId);
          }
          if (inside || !touches) continue;
          if (w.autoRouted && w.waypoints && w.waypoints.length > 0) {
            w._preview = true;
            this._previewWires.push(w);
          }
        }
      }

      endDragPreview(compIds, moved) {
        for (const w of (this._previewWires || [])) w._preview = false;
        this._previewWires = [];
        if (moved) {
          if (Array.isArray(compIds)) {
            for (const id of compIds) {
              const comp = this.circuit.getComponent(id);
              if (comp) this.snapOpenWiresToComponent(comp);
            }
          }
          this.rerouteWiresAround(compIds);
          this.formatConnectorsInModules(compIds, this.circuit, this.renderer);
        }
      }

      initModalEvents() {
        const modalBackdrop = document.getElementById('modal-backdrop');
        const btnCloseTt = document.getElementById('btn-close-tt');
        const btnCloseTtFooter = document.getElementById('btn-close-tt-footer');
        const btnCloseSynth = document.getElementById('btn-close-synth');
        const btnCloseSynthFooter = document.getElementById('btn-close-synth-footer');

        [btnCloseTt, btnCloseTtFooter, btnCloseSynth, btnCloseSynthFooter].forEach(btn => {
          if (btn) btn.addEventListener('click', () => this.closeAllModals());
        });

        if (modalBackdrop) {
          modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) {
              this.closeAllModals();
            }
          });
        }

        const btnCopyCsv = document.getElementById('btn-copy-tt-csv');
        if (btnCopyCsv) {
          btnCopyCsv.addEventListener('click', () => {
            if (!this.currentTruthTableData) return;
            const csv = TruthTableGenerator.toCSV(this.currentTruthTableData);
            if (navigator.clipboard) {
              navigator.clipboard.writeText(csv);
              this.showToast('Wahrheitstabelle als CSV in die Zwischenablage kopiert!');
            }
          });
        }

        const btnCopyMd = document.getElementById('btn-copy-tt-md');
        if (btnCopyMd) {
          btnCopyMd.addEventListener('click', () => {
            if (!this.currentTruthTableData) return;
            const md = TruthTableGenerator.toMarkdown(this.currentTruthTableData);
            if (navigator.clipboard) {
              navigator.clipboard.writeText(md);
              this.showToast('Wahrheitstabelle als Markdown in die Zwischenablage kopiert!');
            }
          });
        }

        const exampleChips = document.querySelectorAll('#synth-examples-row .synth-op-chip');
        const synthInput = document.getElementById('synth-input');
        exampleChips.forEach(chip => {
          chip.addEventListener('click', () => {
            const ex = chip.getAttribute('data-example');
            if (ex && synthInput) {
              synthInput.value = ex;
              this.updateSynthLivePreview();
            }
          });
        });

        const opChips = document.querySelectorAll('.synth-chips-row .synth-op-chip[data-insert]');
        opChips.forEach(chip => {
          chip.addEventListener('click', () => {
            const ins = chip.getAttribute('data-insert');
            if (!synthInput || !ins) return;

            const start = synthInput.selectionStart || synthInput.value.length;
            const end = synthInput.selectionEnd || synthInput.value.length;
            const val = synthInput.value;
            synthInput.value = val.substring(0, start) + ins + val.substring(end);
            synthInput.selectionStart = synthInput.selectionEnd = start + ins.length;
            synthInput.focus();
            this.updateSynthLivePreview();
          });
        });

        if (synthInput) {
          synthInput.addEventListener('input', () => {
            this.updateSynthLivePreview();
          });
        }

        const btnRunSynth = document.getElementById('btn-run-synth');
        if (btnRunSynth) {
          btnRunSynth.addEventListener('click', () => {
            this.runBooleanSynthesis();
          });
        }
      }

      openTruthTableModal(options = {}) {
        const modalBackdrop = document.getElementById('modal-backdrop');
        const ttModal = document.getElementById('truth-table-modal');
        const synthModal = document.getElementById('bool-synth-modal');
        const modalBody = document.getElementById('tt-modal-body');
        if (!modalBackdrop || !ttModal || !modalBody) return;

        if (synthModal) synthModal.style.display = 'none';
        ttModal.style.display = 'flex';
        modalBackdrop.style.display = 'flex';

        const data = TruthTableGenerator.generate(this.circuit, this.engine, options);
        this.currentTruthTableData = data;

        if (data.error) {
          modalBody.innerHTML = `
            <div style="padding: 30px; text-align: center; color: var(--text-dim); display: flex; flex-direction: column; align-items: center; gap: 12px;">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent-red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <div style="font-size: 14px; font-weight: 600; color: #f87171;">Keine Auswertung möglich</div>
              <div style="font-size: 12.5px; max-width: 440px; line-height: 1.5;">${escapeHtml(data.error)}</div>
            </div>
          `;
          return;
        }

        let html = '';
        if (data.warning) {
          const canExpand = data.totalInputs > data.inputs.length && data.inputs.length < 12;
          const nextMax = canExpand ? Math.min(12, data.totalInputs) : 0;
          const expandBtn = canExpand
            ? `<button id="btn-tt-expand-inputs" class="btn btn-sm" data-max-inputs="${nextMax}" style="margin-left: 10px; padding: 2px 8px; font-size: 10.5px;">Erweitern auf ${nextMax} Eingänge (${1 << nextMax} Zeilen)</button>`
            : '';
          html += `
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; margin-bottom: 12px; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 6px; font-size: 11.5px; color: #fbbf24;">
              <span>⚠ ${escapeHtml(data.warning)}</span>${expandBtn}
            </div>
          `;
        }

        html += `
          <div class="truth-table-container">
            <table class="tt-table" id="tt-table-view">
              <thead>
                <tr>
                  <th style="width: 40px;">#</th>
                  ${data.inputs.map(inp => `<th title="${escapeHtml(inp.type)}">${escapeHtml(inp.name)}</th>`).join('')}
                  <th class="tt-th-sep"></th>
                  ${data.outputs.map(out => `<th title="${escapeHtml(out.type)}">${escapeHtml(out.name)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
        `;

        data.rows.forEach(row => {
          const isCurr = row.isCurrent;
          html += `<tr class="tt-row ${isCurr ? 'current-row' : ''}" data-row-idx="${row.index}">`;
          html += `<td style="color: var(--text-dim); font-size: 10px; font-family: monospace;">${row.index}</td>`;
          data.inputs.forEach(inp => {
            const val = row.inputs[inp.name];
            html += `<td><span class="${val === 1 ? 'tt-val-1' : 'tt-val-0'}">${val}</span></td>`;
          });
          html += `<td class="tt-td-sep"></td>`;
          data.outputs.forEach((out, oIdx) => {
            const val = row.outputs[out.name];
            const badge = (isCurr && oIdx === data.outputs.length - 1)
              ? `<span class="tt-badge-current">● AKTUELLER ZUSTAND</span>`
              : '';
            html += `<td><span class="${val === 1 ? 'tt-val-1' : 'tt-val-0'}">${val}</span>${badge}</td>`;
          });
          html += `</tr>`;
        });

        html += `
              </tbody>
            </table>
          </div>
        `;

        html += `
          <div class="tt-formula-box">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-dim); margin-bottom: 8px;">
              Normalformen:
            </div>
        `;

        data.outputs.forEach(out => {
          const minF = data.minMap ? data.minMap[out.name] : null;
          const dnf = data.dnfMap[out.name];
          const knf = data.knfMap[out.name];
          html += `
            <div style="margin-bottom: 10px;">
              <div style="font-size: 12px; font-weight: 600; color: var(--accent-cyan); margin-bottom: 3px;">
                Ausgang: ${escapeHtml(out.name)}
              </div>
              ${minF ? `
              <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface); padding: 5px 8px; border-radius: 4px; margin-bottom: 4px; border: 1px solid var(--border-bright); font-size: 11.5px;">
                <div>
                  <span style="color: var(--text-main); font-weight: 700;">Minimalform (Quine-McCluskey):</span>
                  <span class="tt-formula-text" style="color: var(--accent-cyan); font-weight: 600; margin-left: 6px;">${escapeHtml(minF.formula)}</span>
                </div>
                <button class="btn btn-sm btn-copy-sub" data-copy="${escapeHtml(minF.formula)}" title="Minimalform kopieren" style="padding: 2px 6px; font-size: 10px;">Kopieren</button>
              </div>` : ''}
              <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface); padding: 5px 8px; border-radius: 4px; margin-bottom: 4px; border: 1px solid var(--border-dim); font-size: 11.5px;">
                <div>
                  <span style="color: var(--text-muted); font-weight: 600;">DNF (Minterme):</span>
                  <span class="tt-formula-text" style="color: var(--accent-green); margin-left: 6px;">${escapeHtml(dnf.formula)}</span>
                </div>
                <button class="btn btn-sm btn-copy-sub" data-copy="${escapeHtml(dnf.formula)}" title="DNF kopieren" style="padding: 2px 6px; font-size: 10px;">Kopieren</button>
              </div>
              <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface); padding: 5px 8px; border-radius: 4px; border: 1px solid var(--border-dim); font-size: 11.5px;">
                <div>
                  <span style="color: var(--text-muted); font-weight: 600;">KNF (Maxterme):</span>
                  <span class="tt-formula-text" style="color: var(--accent-blue); margin-left: 6px;">${escapeHtml(knf.formula)}</span>
                </div>
                <button class="btn btn-sm btn-copy-sub" data-copy="${escapeHtml(knf.formula)}" title="KNF kopieren" style="padding: 2px 6px; font-size: 10px;">Kopieren</button>
              </div>
            </div>
          `;
        });

        html += `</div>`;
        modalBody.innerHTML = html;

        const btnExpand = modalBody.querySelector('#btn-tt-expand-inputs');
        if (btnExpand) {
          btnExpand.addEventListener('click', () => {
            const nextMax = parseInt(btnExpand.getAttribute('data-max-inputs'), 10) || 12;
            this.openTruthTableModal({ maxInputs: nextMax });
          });
        }

        const rows = modalBody.querySelectorAll('.tt-row');
        rows.forEach(rEl => {
          rEl.addEventListener('click', () => {
            const rIdx = parseInt(rEl.getAttribute('data-row-idx'), 10);
            const rowData = data.rows[rIdx];
            if (rowData) {
              this.applyInputCombination(rowData.inputs, rIdx);
            }
          });
        });

        modalBody.querySelectorAll('.btn-copy-sub').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const text = btn.getAttribute('data-copy');
            if (navigator.clipboard) {
              navigator.clipboard.writeText(text);
              this.showToast('Formel in Zwischenablage kopiert!');
            }
          });
        });
      }

      applyInputCombination(inputsMap, rowIdx = null) {
        if (!this.circuit || !inputsMap) return;

        const applyToComp = (comp, rawVal) => {
          if (!comp || rawVal === undefined) return;
          const bit = rawVal ? 1 : 0;
          const outBit = (comp.params && comp.params.invertedOutput) ? (bit ^ 1) : bit;
          if (comp.type === 'SWITCH' || comp.type === 'INPUT_PIN') {
            if (comp.state) comp.state.value = bit;
            if (comp.outputs && comp.outputs[0]) comp.outputs[0].value = outBit;
            if (comp.nextOutputs) comp.nextOutputs[0] = outBit;
          } else if (comp.type === 'BUTTON') {
            if (comp.state) comp.state.pressed = bit;
            if (comp.outputs && comp.outputs[0]) comp.outputs[0].value = outBit;
            if (comp.nextOutputs) comp.nextOutputs[0] = outBit;
          } else if (comp.type === 'CLOCK') {
            if (comp.state) comp.state.tickState = bit;
            if (comp.outputs && comp.outputs[0]) comp.outputs[0].value = outBit;
            if (comp.nextOutputs) comp.nextOutputs[0] = outBit;
          }
        };

        if (this.currentTruthTableData && Array.isArray(this.currentTruthTableData.inputs) && this.currentTruthTableData.inputs.length > 0) {
          for (const inp of this.currentTruthTableData.inputs) {
            if (inputsMap[inp.name] !== undefined) {
              applyToComp(this.circuit.getComponent(inp.id), inputsMap[inp.name]);
            }
          }
        } else {
          for (const comp of this.circuit.components) {
            const name = comp.params.label || comp.params.name || comp.id;
            if (inputsMap[name] !== undefined) {
              applyToComp(comp, inputsMap[name]);
            }
          }
        }

        this.circuit.syncImmediateWireLevels();
        if (this.engine && this.engine.mode === 'edit') {
          this.triggerEditPropagation(this.circuit);
        }
        this.refreshAll();

        if (Number.isInteger(rowIdx) && rowIdx >= 0) {
          const modalBody = document.getElementById('tt-modal-body');
          if (modalBody) {
            modalBody.querySelectorAll('.tt-row').forEach(r => {
              r.classList.remove('current-row');
              const badge = r.querySelector('.tt-badge-current');
              if (badge) badge.remove();
            });
            const targetRow = modalBody.querySelector(`.tt-row[data-row-idx="${rowIdx}"]`);
            if (targetRow) {
              targetRow.classList.add('current-row');
              const lastTd = targetRow.querySelector('td:last-child');
              if (lastTd) {
                const b = document.createElement('span');
                b.className = 'tt-badge-current';
                b.textContent = '● AKTUELLER ZUSTAND';
                lastTd.appendChild(b);
              }
            }
          }
        }

        const summary = Object.entries(inputsMap).map(([k, v]) => `${k}=${v}`).join(', ');
        this.showToast(`Eingänge live geschaltet: ${summary}`);
      }

      optimizeCircuitPlan(options = {}) {
        if (this.engine.mode !== 'edit') {
          this.showToast('Anordnen geht nur im Edit-Modus (Tab).');
          return null;
        }
        if (!this.circuit || this.circuit.components.length === 0) {
          this.showToast('Die Arbeitsfläche ist leer – es gibt nichts anzuordnen.');
          return null;
        }
        if (this._layoutAnim) this.finishLayoutAnimation();
        this.checkpointHistory();
        const stats = this.circuit.optimizePlan({ untanglePins: true });
        if (stats.totalChanges > 0) {
          this.autoLayoutCircuit({ keepView: true, silent: true });
          // Run a final pin-untangle pass after new Y coordinates are assigned
          const postUntangle = this.circuit.optimizePlan({ untanglePins: true });
          if (postUntangle.swappedPins > 0) {
            stats.swappedPins += postUntangle.swappedPins;
            stats.totalChanges += postUntangle.swappedPins;
            this.autoRouteAllWires();
          }
          this.selectItem(null, null);
          this.refreshAll();
          if (!options.silent) {
            this.showToast(`⚡ Schaltplan optimiert: ${stats.removedGates} Gatter eingespart, ${stats.absorbedInverters} Inverter absorbiert, ${stats.swappedPins} Pins entwirrt`);
          }
        } else if (!options.silent) {
          this.showToast('✓ Schaltplan ist bereits optimal');
        }
        return stats;
      }

      openBoolSynthModal() {
        const modalBackdrop = document.getElementById('modal-backdrop');
        const ttModal = document.getElementById('truth-table-modal');
        const synthModal = document.getElementById('bool-synth-modal');
        if (!modalBackdrop || !synthModal) return;

        if (ttModal) ttModal.style.display = 'none';
        synthModal.style.display = 'flex';
        modalBackdrop.style.display = 'flex';

        const chkSynthOpt = document.getElementById('chk-synth-optimize');
        if (chkSynthOpt) chkSynthOpt.checked = Boolean(this.optimizePlanEnabled);

        const textarea = document.getElementById('synth-input');
        if (textarea) {
          textarea.focus();
          this.updateSynthLivePreview();
        }
      }

      updateSynthLivePreview() {
        const input = document.getElementById('synth-input');
        const statusBadge = document.getElementById('synth-status-badge');
        const mathPreview = document.getElementById('synth-math-preview');
        const miniTtWrap = document.getElementById('synth-mini-tt-wrap');
        const btnRun = document.getElementById('btn-run-synth');
        if (!input || !statusBadge || !mathPreview || !miniTtWrap) return;

        const text = input.value.trim();
        if (!text) {
          statusBadge.textContent = 'Bitte Term eingeben';
          statusBadge.style.color = 'var(--text-dim)';
          mathPreview.textContent = '—';
          miniTtWrap.innerHTML = '';
          if (btnRun) btnRun.disabled = true;
          return;
        }

        try {
          const equations = BooleanParser.parse(text);
          statusBadge.textContent = `Gültige Formel (${equations.length} Gleichung${equations.length > 1 ? 'en' : ''})`;
          statusBadge.style.color = '#34d399';
          if (btnRun) btnRun.disabled = false;

          mathPreview.innerHTML = equations.map(eq => {
            const math = BooleanParser.formatMath(eq.ast);
            return `<div style="margin: 2px 0;"><span style="color:var(--accent-cyan); font-weight:700;">${escapeHtml(eq.target)}</span> = <span style="color:var(--text-main);">${math}</span></div>`;
          }).join('');

          const varSet = new Set();
          equations.forEach(eq => {
            BooleanParser.getVariables(eq.ast).forEach(v => varSet.add(v));
          });
          const vars = Array.from(varSet).sort();

          if (vars.length === 0 || vars.length > 5) {
            miniTtWrap.innerHTML = vars.length > 5
              ? `<div style="padding:10px; font-size:11px; color:var(--text-muted); text-align:center;">${vars.length} Variablen erkannt (${1 << vars.length} Zeilen). Die Vorschau-Tabelle wird ab 6 Variablen ausgeblendet.</div>`
              : `<div style="padding:10px; font-size:11px; color:var(--text-muted); text-align:center;">Keine Variablen gefunden.</div>`;
            return;
          }

          const numRows = 1 << vars.length;
          let ttHtml = `
            <table class="tt-table" style="font-size:11px;">
              <thead>
                <tr>
                  <th style="width:25px; padding:3px 6px;">#</th>
                  ${vars.map(v => `<th style="padding:3px 6px;">${escapeHtml(v)}</th>`).join('')}
                  <th class="tt-th-sep"></th>
                  ${equations.map(eq => `<th style="padding:3px 6px; color:var(--accent-cyan);">${escapeHtml(eq.target)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
          `;

          for (let r = 0; r < numRows; r++) {
            const varMap = {};
            for (let i = 0; i < vars.length; i++) {
              varMap[vars[i]] = (r >> (vars.length - 1 - i)) & 1;
            }

            ttHtml += `<tr>`;
            ttHtml += `<td style="color:var(--text-dim); padding:2px 6px; font-size:10px;">${r}</td>`;
            vars.forEach(v => {
              const b = varMap[v];
              ttHtml += `<td style="padding:2px 6px;"><span class="${b === 1 ? 'tt-val-1' : 'tt-val-0'}">${b}</span></td>`;
            });
            ttHtml += `<td class="tt-td-sep"></td>`;
            equations.forEach(eq => {
              const res = BooleanParser.evaluateAST(eq.ast, varMap);
              ttHtml += `<td style="padding:2px 6px;"><span class="${res === 1 ? 'tt-val-1' : 'tt-val-0'}">${res}</span></td>`;
            });
            ttHtml += `</tr>`;
          }

          ttHtml += `</tbody></table>`;
          miniTtWrap.innerHTML = ttHtml;

        } catch (err) {
          statusBadge.textContent = 'Syntaxfehler';
          statusBadge.style.color = '#f87171';
          mathPreview.innerHTML = `<span style="color:#f87171; font-size:12px;">⚠ ${escapeHtml(err.message)}</span>`;
          miniTtWrap.innerHTML = '';
          if (btnRun) btnRun.disabled = true;
        }
      }

      runBooleanSynthesis() {
        const input = document.getElementById('synth-input');
        if (!input) return;
        const text = input.value.trim();
        if (!text) return;

        try {
          const equations = BooleanParser.parse(text);
          if (equations.length === 0) return;

          const placementRadio = document.querySelector('input[name="synth-placement"]:checked');
          const placement = placementRadio ? placementRadio.value : 'append';
          const chkSynthOpt = document.getElementById('chk-synth-optimize');
          const useOptPlan = chkSynthOpt ? Boolean(chkSynthOpt.checked) : Boolean(this.optimizePlanEnabled);

          if (this.engine.mode === 'sim') {
            this.engine.setMode('edit');
          }

          this.checkpointHistory();
          BooleanParser.synthesizeToCircuit(this.circuit, equations, { mode: placement, optimizePlan: useOptPlan });
          this.autoLayoutCircuit({ silent: true });
          if (useOptPlan && typeof this.circuit.optimizePlan === 'function') {
            const post = this.circuit.optimizePlan({ untanglePins: true });
            if (post.swappedPins > 0) this.autoRouteAllWires();
          }
          this.circuit.syncImmediateWireLevels();
          this.refreshAll();
          this.closeAllModals();

          this.showToast(`✓ Schaltung erzeugt: ${equations.length} Ausgang/Ausgänge`);
        } catch (err) {
          alert(I18N.phrase('Synthese-Fehler: ' + err.message));
        }
      }

      closeAllModals() {
        const modalBackdrop = document.getElementById('modal-backdrop');
        const ttModal = document.getElementById('truth-table-modal');
        const synthModal = document.getElementById('bool-synth-modal');
        const settingsModal = document.getElementById('settings-modal');
        if (ttModal) ttModal.style.display = 'none';
        if (synthModal) synthModal.style.display = 'none';
        if (settingsModal) settingsModal.style.display = 'none';
        ['scenario-modal', 'help-modal', 'more-gates-modal'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.style.display = 'none';
        });
        if (modalBackdrop) modalBackdrop.style.display = 'none';
        if (typeof this.closeAlignMenu === 'function') this.closeAlignMenu();
      }

      openSettingsModal() {
        const modalBackdrop = document.getElementById('modal-backdrop');
        const settingsModal = document.getElementById('settings-modal');
        const ttModal = document.getElementById('truth-table-modal');
        const synthModal = document.getElementById('bool-synth-modal');
        if (!modalBackdrop || !settingsModal) return;

        if (ttModal) ttModal.style.display = 'none';
        if (synthModal) synthModal.style.display = 'none';
        ['scenario-modal', 'help-modal'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.style.display = 'none';
        });

        const chkInteractive = document.getElementById('settings-edit-interactive');
        if (chkInteractive) chkInteractive.checked = Boolean(this.allowEditModeInteraction);
        const chkAutoSave = document.getElementById('settings-auto-save');
        if (chkAutoSave) chkAutoSave.checked = Boolean(this.autoSaveCircuit);
        const chkWireBridges = document.getElementById('settings-wire-bridges');
        if (chkWireBridges) chkWireBridges.checked = Boolean(this.showWireBridges);
        const chkCollapseProbes = document.getElementById('settings-collapse-probe-labels');
        if (chkCollapseProbes) chkCollapseProbes.checked = Boolean(this.collapseProbeLabels);
        this.syncPinMarkerStyleControls();
        const chkAllowDiagonal = document.getElementById('settings-allow-diagonal-wires');
        if (chkAllowDiagonal) chkAllowDiagonal.checked = Boolean(this.allowDiagonalWires !== false);
        const chkOptimizePlan = document.getElementById('settings-optimize-plan');
        if (chkOptimizePlan) chkOptimizePlan.checked = Boolean(this.optimizePlanEnabled);
        const chkGateDelay = document.getElementById('settings-show-gate-delay');
        if (chkGateDelay) chkGateDelay.checked = Boolean(this.showGateDelay);
        const curGlobalDelay = Number.isFinite(this.globalGateDelay) ? this.globalGateDelay : 1;
        const sliderGlobalDelay = document.getElementById('settings-global-delay-slider');
        if (sliderGlobalDelay) sliderGlobalDelay.value = String(curGlobalDelay);
        const valGlobalDelay = document.getElementById('settings-global-delay-val');
        if (valGlobalDelay) valGlobalDelay.textContent = formatDelayWithHz(curGlobalDelay, this.engine ? this.engine.frequency : 10);

        this.updateSettingsColorUi();
        settingsModal.style.display = 'flex';
        modalBackdrop.style.display = 'flex';
      }

      initMenubarEvents() {
        const menuItems = document.querySelectorAll('.menubar-item[data-menu]');
        let openMenuKey = null;

        const closeAllMenus = () => {
          document.querySelectorAll('.menubar-dropdown').forEach(dd => dd.style.display = 'none');
          menuItems.forEach(mi => mi.classList.remove('active'));
          openMenuKey = null;
        };

        const openMenu = (key) => {
          closeAllMenus();
          const target = document.querySelector(`.menubar-item[data-menu="${key}"]`);
          const dd = document.getElementById(`mdropdown-${key}`);
          if (target && dd) {
            target.classList.add('active');
            dd.style.display = 'flex';
            openMenuKey = key;
          }
        };

        menuItems.forEach(mi => {
          const key = mi.getAttribute('data-menu');
          const btn = mi.querySelector('.menubar-btn');
          if (!btn) return;

          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (openMenuKey === key) {
              closeAllMenus();
            } else {
              openMenu(key);
            }
          });

          mi.addEventListener('mouseenter', () => {
            if (openMenuKey && openMenuKey !== key) {
              openMenu(key);
            }
          });
        });

        window.addEventListener('click', (e) => {
          if (!e.target.closest('.menubar-item')) {
            closeAllMenus();
          }
        });

        window.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && openMenuKey) {
            closeAllMenus();
          }
        });

        document.getElementById('menu-item-new')?.addEventListener('click', () => {
          closeAllMenus();
          this.createNewTab();
        });
        document.getElementById('menu-item-open')?.addEventListener('click', () => {
          closeAllMenus();
          this.importCircuitJSON();
        });
        document.getElementById('menu-item-save')?.addEventListener('click', () => {
          closeAllMenus();
          this.exportCircuitJSON();
        });
        document.getElementById('menu-item-export-png')?.addEventListener('click', () => {
          closeAllMenus();
          this.exportCanvasAsPNG();
        });
        document.getElementById('menu-item-export-pdf')?.addEventListener('click', () => {
          closeAllMenus();
          this.exportCanvasAsPDF();
        });
        document.getElementById('menu-item-clear')?.addEventListener('click', () => {
          closeAllMenus();
          if (confirm(I18N.phrase('Möchtest du die Schaltung wirklich leeren?'))) {
            this.clearCurrentCircuit();
          }
        });

        document.getElementById('menu-item-undo')?.addEventListener('click', () => {
          closeAllMenus();
          this.undo();
        });
        document.getElementById('menu-item-redo')?.addEventListener('click', () => {
          closeAllMenus();
          this.redo();
        });
        document.getElementById('menu-item-select-all')?.addEventListener('click', () => {
          closeAllMenus();
          this.selectAll();
        });
        document.getElementById('menu-item-copy')?.addEventListener('click', () => {
          closeAllMenus();
          this.copySelection();
        });
        document.getElementById('menu-item-paste')?.addEventListener('click', () => {
          closeAllMenus();
          this.pasteClipboard();
        });
        document.getElementById('menu-item-duplicate')?.addEventListener('click', () => {
          closeAllMenus();
          this.duplicateSelection();
        });
        document.getElementById('menu-item-delete')?.addEventListener('click', () => {
          closeAllMenus();
          this.deleteSelection();
        });
        document.getElementById('menu-item-layout')?.addEventListener('click', () => {
          closeAllMenus();
          if (this.engine.mode === 'sim') return;
          this.autoAlign();
        });

        document.getElementById('menu-item-single-view')?.addEventListener('click', () => {
          closeAllMenus();
          this.toggleSplitScreen(false);
        });
        document.getElementById('menu-item-split-screen')?.addEventListener('click', () => {
          closeAllMenus();
          this.toggleSplitScreen(true);
        });
        document.getElementById('menu-item-zoom-in')?.addEventListener('click', () => {
          closeAllMenus();
          this.setZoom(this.renderer.zoom * 1.15);
        });
        document.getElementById('menu-item-zoom-out')?.addEventListener('click', () => {
          closeAllMenus();
          this.setZoom(this.renderer.zoom / 1.15);
        });
        document.getElementById('menu-item-zoom-reset')?.addEventListener('click', () => {
          closeAllMenus();
          this.renderer.panX = 40;
          this.renderer.panY = 40;
          this.setZoom(1.0);
        });
        document.getElementById('menu-item-toggle-analyzer')?.addEventListener('click', () => {
          closeAllMenus();
          const p = document.getElementById('analyzer-panel');
          if (p) {
            if (p.style && p.style.display === 'none') {
              p.style.display = 'flex';
              this.setAnalyzerCollapsed(false);
            } else {
              this.setAnalyzerCollapsed(!p.classList.contains('collapsed'));
            }
          }
        });
        document.getElementById('menu-item-toggle-inspector')?.addEventListener('click', () => {
          closeAllMenus();
          const p = document.getElementById('inspector');
          if (p) this.setInspectorCollapsed(!p.classList.contains('collapsed'));
        });
        document.getElementById('menu-item-reset-panels')?.addEventListener('click', () => {
          closeAllMenus();
          this.resetPanelLayout();
        });
        document.getElementById('menu-item-toggle-bridges')?.addEventListener('click', () => {
          closeAllMenus();
          this.setShowWireBridges(!this.showWireBridges);
          this.saveSettings();
          this.showToast(`Leitungsbrücken ${this.showWireBridges ? 'aktiviert' : 'deaktiviert'}`);
        });
        document.getElementById('menu-item-toggle-diagonal')?.addEventListener('click', () => {
          closeAllMenus();
          this.setAllowDiagonalWires(!this.allowDiagonalWires);
          this.saveSettings();
          this.showToast(`Schräge Leitungen ${this.allowDiagonalWires ? 'erlaubt' : 'deaktiviert'}`);
        });
        document.getElementById('menu-item-toggle-gate-delay')?.addEventListener('click', () => {
          closeAllMenus();
          this.setShowGateDelay(!this.showGateDelay);
          this.saveSettings();
          this.showToast(`Gatterverzögerungs-Anzeige ${this.showGateDelay ? 'aktiviert' : 'deaktiviert'}`);
        });

        document.querySelectorAll('#mdropdown-view [data-theme-btn]').forEach(btn => {
          btn.addEventListener('click', () => {
            closeAllMenus();
            const t = btn.getAttribute('data-theme-btn');
            if (t) {
              this.setAppTheme(t);
            }
          });
        });

        document.getElementById('menu-item-truth-table')?.addEventListener('click', () => {
          closeAllMenus();
          this.openTruthTableModal();
        });
        document.getElementById('menu-item-bool-synth')?.addEventListener('click', () => {
          closeAllMenus();
          this.openBoolSynthModal();
        });
        document.getElementById('menu-item-optimize-plan')?.addEventListener('click', () => {
          closeAllMenus();
          this.optimizeCircuitPlan();
        });

        document.getElementById('menu-norm-din40700')?.addEventListener('click', () => {
          closeAllMenus();
          this.setSymbolStandard('DIN_40700');
          this.saveSettings();
        });
        document.getElementById('menu-norm-din60617')?.addEventListener('click', () => {
          closeAllMenus();
          this.setSymbolStandard('DIN_EN_60617');
          this.saveSettings();
        });
        document.getElementById('menu-norm-ansi')?.addEventListener('click', () => {
          closeAllMenus();
          this.setSymbolStandard('ANSI');
          this.saveSettings();
        });

        document.querySelectorAll('#mdropdown-demos [data-demo]').forEach(btn => {
          btn.addEventListener('click', () => {
            closeAllMenus();
            const demoKey = btn.getAttribute('data-demo');
            if (demoKey) this.loadDemo(demoKey);
          });
        });

        document.getElementById('mbtn-settings')?.addEventListener('click', () => {
          closeAllMenus();
          this.openSettingsModal();
        });
      }

      initSettingsModalEvents() {
        const btnOpen = document.getElementById('btn-open-settings');
        if (btnOpen) {
          btnOpen.addEventListener('click', () => this.openSettingsModal());
        }

        const btnClose = document.getElementById('btn-close-settings');
        const btnCloseFooter = document.getElementById('btn-close-settings-footer');
        [btnClose, btnCloseFooter].forEach(b => {
          if (b) b.addEventListener('click', () => this.closeAllModals());
        });

        const presetsWrap = document.getElementById('settings-signal-presets');
        if (presetsWrap && presetsWrap.children && presetsWrap.children.length === 0) {
          SIGNAL_COLOR_PRESETS.forEach(p => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'signal-preset-btn';
            btn.setAttribute('data-id', p.id);
            btn.setAttribute('data-high', p.high);
            btn.setAttribute('data-low', p.low);
            btn.title = `${p.name} (HIGH: ${p.high}, LOW: ${p.low})`;
            btn.innerHTML = `
              <span class="signal-preset-dots">
                <span class="signal-preset-dot high" style="background:${p.high}; box-shadow:0 0 6px ${p.high};"></span>
                <span class="signal-preset-wire" style="background:linear-gradient(to right, ${p.high}, ${p.low});"></span>
                <span class="signal-preset-dot low" style="background:${p.low};"></span>
              </span>
              <span class="signal-preset-name">${escapeHtml(p.name)}</span>
            `;
            btn.addEventListener('click', () => {
              this.setSignalColors(p.high, p.low);
              this.saveSettings();
            });
            presetsWrap.appendChild(btn);
          });
        }

        const btnResetSignal = document.getElementById('btn-reset-signal-colors');
        if (btnResetSignal) {
          btnResetSignal.addEventListener('click', () => {
            this.setSignalColors('#00ff66', null);
            this.saveSettings();
          });
        }

        const colorHigh = document.getElementById('settings-color-high');
        const hexHigh = document.getElementById('settings-hex-high');
        let highColorRaf = null;
        if (colorHigh) {
          colorHigh.addEventListener('input', (e) => {
            const val = e.target.value;
            if (hexHigh && document.activeElement !== hexHigh) hexHigh.value = val;
            if (highColorRaf) cancelAnimationFrame(highColorRaf);
            highColorRaf = requestAnimationFrame(() => {
              this.setHighSignalColor(val);
            });
          });
          colorHigh.addEventListener('change', () => {
            if (highColorRaf) cancelAnimationFrame(highColorRaf);
            this.setHighSignalColor(colorHigh.value);
            this.saveSettings();
          });
        }
        if (hexHigh) {
          hexHigh.addEventListener('input', (e) => {
            let val = e.target.value.trim();
            if (!val.startsWith('#')) val = '#' + val;
            if (/^#[0-9a-fA-F]{6}$/.test(val)) {
              if (colorHigh) colorHigh.value = val;
              if (highColorRaf) cancelAnimationFrame(highColorRaf);
              highColorRaf = requestAnimationFrame(() => {
                this.setHighSignalColor(val);
              });
            }
          });
          hexHigh.addEventListener('change', () => {
            let val = hexHigh.value.trim();
            if (!val.startsWith('#')) val = '#' + val;
            if (/^#[0-9a-fA-F]{6}$/.test(val)) {
              this.setHighSignalColor(val);
              this.saveSettings();
            } else {
              hexHigh.value = this.highSignalColor;
            }
          });
        }

        const colorLow = document.getElementById('settings-color-low');
        const hexLow = document.getElementById('settings-hex-low');
        let lowColorRaf = null;
        if (colorLow) {
          colorLow.addEventListener('input', (e) => {
            const val = e.target.value;
            if (hexLow && document.activeElement !== hexLow) hexLow.value = val;
            if (lowColorRaf) cancelAnimationFrame(lowColorRaf);
            lowColorRaf = requestAnimationFrame(() => {
              this.setLowSignalColor(val);
            });
          });
          colorLow.addEventListener('change', () => {
            if (lowColorRaf) cancelAnimationFrame(lowColorRaf);
            this.setLowSignalColor(colorLow.value);
            this.saveSettings();
          });
        }
        if (hexLow) {
          hexLow.addEventListener('input', (e) => {
            let val = hexLow.value.trim();
            if (!val.startsWith('#')) val = '#' + val;
            if (/^#[0-9a-fA-F]{6}$/.test(val)) {
              if (colorLow) colorLow.value = val;
              this.setLowSignalColor(val);
            }
          });
          hexLow.addEventListener('change', () => {
            let val = hexLow.value.trim();
            if (!val.startsWith('#')) val = '#' + val;
            if (/^#[0-9a-fA-F]{6}$/.test(val)) {
              this.setLowSignalColor(val);
              this.saveSettings();
            } else {
              hexLow.value = this.lowSignalColor || (this.renderer ? this.renderer.getThemePalette().wireLow : '#38465c');
            }
          });
        }

        const normCards = document.querySelectorAll('#settings-norm-cards .norm-card');
        normCards.forEach(card => {
          card.addEventListener('click', () => {
            const norm = card.getAttribute('data-norm');
            if (norm) {
              this.setSymbolStandard(norm);
              this.saveSettings();
            }
          });
        });

        const chkInteractive = document.getElementById('settings-edit-interactive');
        if (chkInteractive) {
          chkInteractive.checked = this.allowEditModeInteraction;
          chkInteractive.addEventListener('change', (e) => {
            this.allowEditModeInteraction = e.target.checked;
            this.saveSettings();
            this.showToast(`Schalter im Edit-Modus ${this.allowEditModeInteraction ? 'klickbar' : 'nur verschiebbar'}`);
          });
        }

        const chkAutoSave = document.getElementById('settings-auto-save');
        if (chkAutoSave) {
          chkAutoSave.checked = this.autoSaveCircuit;
          chkAutoSave.addEventListener('change', (e) => {
            this.autoSaveCircuit = e.target.checked;
            this.saveSettings();
          });
        }

        const chkWireBridges = document.getElementById('settings-wire-bridges');
        if (chkWireBridges) {
          chkWireBridges.checked = this.showWireBridges;
          chkWireBridges.addEventListener('change', (e) => {
            this.setShowWireBridges(e.target.checked);
            this.saveSettings();
          });
        }

        const chkCollapseProbes = document.getElementById('settings-collapse-probe-labels');
        if (chkCollapseProbes) {
          chkCollapseProbes.checked = Boolean(this.collapseProbeLabels);
          chkCollapseProbes.addEventListener('change', (e) => {
            this.setCollapseProbeLabels(e.target.checked);
            this.saveSettings();
          });
        }

        PIN_MARKER_STYLES.forEach(style => {
          const btn = document.getElementById(`settings-pin-style-${style}`);
          if (!btn) return;
          btn.addEventListener('click', () => {
            this.setPinMarkerStyle(style);
            this.saveSettings();
          });
        });
        this.syncPinMarkerStyleControls();

        const chkAllowDiagonal = document.getElementById('settings-allow-diagonal-wires');
        if (chkAllowDiagonal) {
          chkAllowDiagonal.checked = this.allowDiagonalWires !== false;
          chkAllowDiagonal.addEventListener('change', (e) => {
            this.setAllowDiagonalWires(e.target.checked);
            this.saveSettings();
          });
        }

        const chkOptimizePlan = document.getElementById('settings-optimize-plan');
        if (chkOptimizePlan) {
          chkOptimizePlan.checked = Boolean(this.optimizePlanEnabled);
          chkOptimizePlan.addEventListener('change', (e) => {
            this.setOptimizePlanEnabled(e.target.checked);
            this.saveSettings();
            this.showToast(`Schaltplan-Optimierung ${this.optimizePlanEnabled ? 'aktiviert' : 'deaktiviert'}`);
          });
        }

        const chkGateDelay = document.getElementById('settings-show-gate-delay');
        if (chkGateDelay) {
          chkGateDelay.checked = this.showGateDelay;
          chkGateDelay.addEventListener('change', (e) => {
            this.setShowGateDelay(e.target.checked);
            this.saveSettings();
          });
        }

        const delaySlider = document.getElementById('settings-global-delay-slider');
        const delayVal = document.getElementById('settings-global-delay-val');
        const paletteDelaySlider = document.getElementById('palette-global-delay-slider');
        const paletteDelayType = document.getElementById('palette-delay-type');
        const updateGlobalDelayFromSlider = (val) => {
          const intVal = parseGateDelay(val, 1);
          this.setGlobalGateDelay(intVal, true);
          this.saveSettings();
        };
        const updatePaletteDelayFromSlider = (val) => {
          const intVal = parseGateDelay(val, 1);
          const selectedType = paletteDelayType ? paletteDelayType.value : '__GLOBAL__';
          if (selectedType && selectedType !== '__GLOBAL__' && GATE_DELAY_TYPES[selectedType]) {
            this.setModuleGateDelay(selectedType, intVal, true);
          } else {
            this.setGlobalGateDelay(intVal, true);
          }
          this.saveSettings();
        };
        if (delaySlider && delayVal) {
          delaySlider.addEventListener('input', (e) => updateGlobalDelayFromSlider(e.target.value));
          if (typeof attachSliderHoldRepeat === 'function') {
            attachSliderHoldRepeat(delaySlider, (val) => updateGlobalDelayFromSlider(val));
          }
        }
        if (paletteDelayType) {
          paletteDelayType.addEventListener('change', () => this.syncPaletteDelayUi());
        }
        const paletteDelayTrigger = document.getElementById('palette-delay-trigger');
        const paletteDelayMenu = document.getElementById('palette-delay-menu');
        const paletteDelayDropdown = document.getElementById('palette-delay-dropdown');
        if (paletteDelayTrigger && paletteDelayMenu) {
          paletteDelayTrigger.addEventListener('click', (e) => {
            if (typeof e.stopPropagation === 'function') e.stopPropagation();
            const isOpen = paletteDelayMenu.style.display !== 'none';
            paletteDelayMenu.style.display = isOpen ? 'none' : 'block';
            if (!isOpen) this.placePaletteDelayMenu(paletteDelayTrigger, paletteDelayMenu);
            if (typeof paletteDelayTrigger.setAttribute === 'function') {
              paletteDelayTrigger.setAttribute('aria-expanded', String(!isOpen));
            }
          });
          if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
            document.addEventListener('click', (e) => {
              if (!paletteDelayDropdown || (typeof paletteDelayDropdown.contains === 'function' && !paletteDelayDropdown.contains(e.target))) {
                paletteDelayMenu.style.display = 'none';
                if (typeof paletteDelayTrigger.setAttribute === 'function') {
                  paletteDelayTrigger.setAttribute('aria-expanded', 'false');
                }
              }
            });
          }
        }
        if (paletteDelaySlider) {
          paletteDelaySlider.addEventListener('input', (e) => updatePaletteDelayFromSlider(e.target.value));
          if (typeof attachSliderHoldRepeat === 'function') {
            attachSliderHoldRepeat(paletteDelaySlider, (val) => updatePaletteDelayFromSlider(val));
          }
        }

        const themeCards = document.querySelectorAll('#settings-theme-cards .theme-card');
        themeCards.forEach(card => {
          card.addEventListener('click', () => {
            const theme = card.getAttribute('data-theme');
            if (theme) {
              this.setAppTheme(theme);
            }
          });
        });

        const selectTheme = document.getElementById('settings-canvas-theme');
        if (selectTheme) {
          selectTheme.addEventListener('change', (e) => {
            this.setCanvasTheme(e.target.value);
          });
        }

        // 3b. UI scale
        const uiScaleInput = document.getElementById('settings-ui-scale');
        if (uiScaleInput) {
          uiScaleInput.value = String(Math.round(this.uiScale * 100));
          uiScaleInput.addEventListener('input', (e) => this.setUiScale(Number(e.target.value) / 100));
        }
        document.getElementById('btn-ui-scale-down')?.addEventListener('click', () => this.setUiScale(this.uiScale - 0.05));
        document.getElementById('btn-ui-scale-up')?.addEventListener('click', () => this.setUiScale(this.uiScale + 0.05));

        // 6. Reset Settings
        const btnReset = document.getElementById('btn-reset-settings');
        if (btnReset) {
          btnReset.addEventListener('click', () => {
            this.moduleGateDelays = {};
            if (this.circuit) this.circuit.moduleGateDelays = {};
            if (Array.isArray(this.tabs)) {
              for (const t of this.tabs) {
                if (t && t.circuit) t.circuit.moduleGateDelays = {};
              }
            }
            this.setSignalColors('#00ff66', null);
            this.setSymbolStandard('DIN_EN_60617');
            this.setAppTheme('modern', false);
            this.setShowWireBridges(true);
            this.setCollapseProbeLabels(false);
            this.setPinMarkerStyle('square');
            this.setAllowDiagonalWires(true);
            this.setOptimizePlanEnabled(false);
            this.setShowGateDelay(false);
            this.setGlobalGateDelay(1, true);
            this.setUiScale(1, { save: false });
            this.allowEditModeInteraction = true;
            this.autoSaveCircuit = true;
            if (chkInteractive) chkInteractive.checked = true;
            if (chkAutoSave) chkAutoSave.checked = true;
            if (chkWireBridges) chkWireBridges.checked = true;
            if (chkCollapseProbes) chkCollapseProbes.checked = false;
            const chkAllowDiagonal = document.getElementById('settings-allow-diagonal-wires');
            if (chkAllowDiagonal) chkAllowDiagonal.checked = true;
            if (chkGateDelay) chkGateDelay.checked = false;
            if (delaySlider) delaySlider.value = '1';
            if (delayVal) delayVal.textContent = formatDelayWithHz(1, this.engine ? this.engine.frequency : 10);
            this.syncPaletteDelayUi();
            this.saveSettings();
            this.showToast('Einstellungen auf Standard zurückgesetzt.');
          });
        }
      }

      setSignalColors(highColor, lowColor) {
        this.setHighSignalColor(highColor, false);
        this.setLowSignalColor(lowColor, false);
        this.updateSettingsColorUi();
        if (this.renderer) this.renderer.render();
        if (this.rendererRight) this.rendererRight.render();
        if (this.analyzer) this.analyzer.render();
      }

      /**
       * Scales the application chrome (menus, toolbar, palette, inspector, dialogs) in 5 % steps
       * between 80 % and 160 %. The drawing canvases are not scaled, they just get re-measured.
       */
      setUiScale(value, options = {}) {
        const num = Number(value);
        const clamped = Number.isFinite(num) ? Math.max(0.8, Math.min(1.6, num)) : 1;
        this.uiScale = Math.round(clamped * 20) / 20;
        if (typeof document !== 'undefined' && document.documentElement && document.documentElement.style) {
          document.documentElement.style.setProperty('--ui-scale', String(this.uiScale));
          const pct = Math.round(this.uiScale * 100);
          const slider = document.getElementById('settings-ui-scale');
          if (slider) slider.value = String(pct);
          const label = document.getElementById('settings-ui-scale-value');
          if (label) label.textContent = `${pct} %`;
        }
        // the canvases take their size from their containers: let them re-measure after the layout change
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
          window.dispatchEvent(new Event('resize'));
        }
        if (options.save !== false) this.saveSettings();
      }

      setHighSignalColor(color, doRender = true) {
        if (!color || typeof color !== 'string' || !/^#[0-9a-fA-F]{3,8}$/.test(color.trim())) {
          color = '#00ff66';
        }
        color = color.trim();
        this.highSignalColor = color;
        if (this.renderer) this.renderer.highSignalColor = color;
        if (this.rendererRight) this.rendererRight.highSignalColor = color;

        let glow = 'rgba(0, 255, 102, 0.7)';
        if (color.startsWith('#')) {
          let c = color.replace('#', '');
          if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
          if (c.length >= 6) {
            const num = parseInt(c.slice(0, 6), 16);
            const r = (num >> 16) & 255;
            const g = (num >> 8) & 255;
            const b = num & 255;
            glow = `rgba(${r}, ${g}, ${b}, 0.65)`;
          }
        }
        this.highSignalGlow = glow;
        if (this.renderer) this.renderer.highSignalGlow = glow;
        if (this.rendererRight) this.rendererRight.highSignalGlow = glow;

        if (typeof document !== 'undefined' && document.documentElement && document.documentElement.style && document.documentElement.style.setProperty) {
          document.documentElement.style.setProperty('--wire-high', color);
        }

        if (doRender) {
          this.updateSettingsColorUi();
          if (this.renderer) this.renderer.render();
          if (this.rendererRight) this.rendererRight.render();
          if (this.analyzer) this.analyzer.render();
          if (this.paletteView === 'preview') this.renderPalettePreviews();
        }
      }

      setLowSignalColor(color, doRender = true) {
        if (color && typeof color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(color.trim())) {
          this.lowSignalColor = color.trim();
        } else {
          this.lowSignalColor = null;
        }
        if (this.renderer) this.renderer.lowSignalColor = this.lowSignalColor;
        if (this.rendererRight) this.rendererRight.lowSignalColor = this.lowSignalColor;

        if (typeof document !== 'undefined' && document.documentElement && document.documentElement.style && document.documentElement.style.setProperty) {
          const effectiveLow = this.lowSignalColor || (this.renderer ? this.renderer.getThemePalette().wireLow : '#38465c');
          document.documentElement.style.setProperty('--wire-low', effectiveLow);
        }

        if (doRender) {
          this.updateSettingsColorUi();
          if (this.renderer) this.renderer.render();
          if (this.rendererRight) this.rendererRight.render();
          if (this.analyzer) this.analyzer.render();
          if (this.paletteView === 'preview') this.renderPalettePreviews();
        }
      }

      updateSettingsColorUi() {
        if (typeof document === 'undefined') return;
        const currentHigh = (this.highSignalColor || '#00ff66').toLowerCase();
        const effectiveLow = (this.lowSignalColor || (this.renderer ? this.renderer.getThemePalette().wireLow : '#38465c')).toLowerCase();

        // 1. Live Wire Preview Bar
        const preview = document.getElementById('signal-live-preview');
        if (preview && preview.style && typeof preview.style.setProperty === 'function') {
          preview.style.setProperty('--preview-high', currentHigh);
          preview.style.setProperty('--preview-high-glow', this.highSignalGlow || 'rgba(0, 255, 102, 0.7)');
          preview.style.setProperty('--preview-low', effectiveLow);
        }

        // 2. Preset buttons active state
        const presetBtns = document.querySelectorAll('#settings-signal-presets .signal-preset-btn');
        presetBtns.forEach(btn => {
          const h = (btn.getAttribute('data-high') || '').toLowerCase();
          const l = (btn.getAttribute('data-low') || '').toLowerCase();
          const isMatch = (h === currentHigh) && (!this.lowSignalColor || l === effectiveLow);
          btn.classList.toggle('active', isMatch);
        });

        // 3. Custom Pickers & Hex inputs
        const colorHigh = document.getElementById('settings-color-high');
        const hexHigh = document.getElementById('settings-hex-high');
        const colorLow = document.getElementById('settings-color-low');
        const hexLow = document.getElementById('settings-hex-low');

        if (colorHigh && currentHigh.startsWith('#') && currentHigh.length === 7) {
          colorHigh.value = currentHigh;
        }
        if (hexHigh && document.activeElement !== hexHigh) {
          hexHigh.value = currentHigh;
        }
        if (colorLow && effectiveLow.startsWith('#') && effectiveLow.length === 7) {
          colorLow.value = effectiveLow;
        }
        if (hexLow && document.activeElement !== hexLow) {
          hexLow.value = effectiveLow;
        }
      }

      
      /** Scenario circuits keep their untouched labels in step with the language. */
      relabelScenarioTabs() {
        if (!Array.isArray(this.tabs)) return;
        const active = I18N.currentLang;
        let changed = false;
        try {
          for (const tab of this.tabs) {
            if (!tab || !tab.scenarioKey || !tab.circuit) continue;
            const variants = ['de', 'en'].map(l => { I18N.currentLang = l; return buildScenarioCircuit(tab.scenarioKey); });
            I18N.currentLang = active;
            if (!variants[0] || !variants[1]) continue;
            const target = variants[active === 'en' ? 1 : 0];
            const known = (list, key, id) => variants.map(v => { const o = (v[list] || []).find(x => x.id === id); return o ? (key === 'label' ? o.params && o.params.label : o.name) : undefined; });
            const pick = (list, key, id) => { const o = (target[list] || []).find(x => x.id === id); return o ? (key === 'label' ? o.params && o.params.label : o.name) : undefined; };
            for (const c of tab.circuit.components || []) {
              const want = pick('components', 'label', c.id);
              if (want && c.params && c.params.label !== want && known('components', 'label', c.id).includes(c.params.label)) { c.params.label = want; changed = true; }
            }
            for (const pr of tab.circuit.probes || []) {
              const want = pick('probes', 'name', pr.id);
              if (want && pr.name !== want && known('probes', 'name', pr.id).includes(pr.name)) { pr.name = want; changed = true; }
            }
          }
        } catch (e) { /* labels stay as they are */ }
        I18N.currentLang = active;
        if (changed && typeof this.saveTabsToStorage === 'function') this.saveTabsToStorage();
        try { if (this.renderer && this.circuit && typeof this.refreshAll === 'function') this.refreshAll(); } catch (e) { /* not ready yet */ }
      }

      setLanguage(lang) {
        if (lang !== 'de' && lang !== 'en') lang = 'de';
        I18N.currentLang = lang;
        this.language = lang;

        if (typeof document !== 'undefined') {
          if (document.documentElement) document.documentElement.setAttribute('lang', lang);

          document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const txt = I18N.t(key);
            if (txt) el.textContent = txt;
          });

          document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            const txt = I18N.t(key);
            if (txt) el.title = txt;
          });

          document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const txt = I18N.t(key);
            if (txt) el.placeholder = txt;
          });

          const chkDe = document.getElementById('check-lang-de');
          if (chkDe) chkDe.innerHTML = (lang === 'de') ? '✓' : '&nbsp;';
          const chkEn = document.getElementById('check-lang-en');
          if (chkEn) chkEn.innerHTML = (lang === 'en') ? '✓' : '&nbsp;';

          const langBtns = document.querySelectorAll('#settings-lang-seg button');
          langBtns.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
          });
          if (typeof this.syncPaletteDelayUi === 'function') this.syncPaletteDelayUi();

          document.title = I18N.t('app.title');
          I18N.dom.refresh();

          this.refreshShortcutLabels();
          this.renderShortcutSettings();
          this.updateStatusBar();
        }
        this.relabelScenarioTabs();

        try {
          localStorage.setItem('logicsim_language', lang);
        } catch (_) {}
      }

      setAppTheme(theme, save = true) {
        const themeKeys = ['modern', 'pitch_black', 'java_swing', 'blueprint', 'light_cad'];
        if (!themeKeys.includes(theme)) theme = 'modern';
        this.appTheme = theme;
        if (typeof document !== 'undefined' && document.documentElement && document.documentElement.setAttribute) {
          document.documentElement.setAttribute('data-theme', theme);
        }

        themeKeys.forEach(t => {
          const chk = document.getElementById(`check-theme-${t}`);
          if (chk) chk.innerHTML = (t === theme) ? '✓' : '&nbsp;';

          const card = document.querySelector(`#settings-theme-cards .theme-card[data-theme="${t}"]`);
          if (card) card.classList.toggle('active', t === theme);
        });

        if (this.renderer) {
          this.renderer.appTheme = theme;
          this.renderer.render();
        }
        if (this.rendererRight) {
          this.rendererRight.appTheme = theme;
          this.rendererRight.render();
        }
        if (this.analyzer) {
          this.analyzer.appTheme = theme;
          this.analyzer.render();
        }
        if (this.paletteView === 'preview') this.renderPalettePreviews();

        if (save) this.saveSettings();
      }

      setCanvasTheme(theme) {
        if (!theme) theme = 'tech_dots';
        this.canvasTheme = theme;
        if (theme === 'deep_black') this.setAppTheme('pitch_black');
        else if (theme === 'blueprint') this.setAppTheme('blueprint');
        else this.setAppTheme('modern');
      }

      setCollapseProbeLabels(enabled) {
        this.collapseProbeLabels = Boolean(enabled);
        if (this.renderer) this.renderer.collapseProbeLabels = this.collapseProbeLabels;
        if (this.rendererRight) this.rendererRight.collapseProbeLabels = this.collapseProbeLabels;
        if (typeof document !== 'undefined') {
          const chk = document.getElementById('settings-collapse-probe-labels');
          if (chk) chk.checked = this.collapseProbeLabels;
        }
        if (this.renderer) this.renderer.render();
        if (this.rendererRight) this.rendererRight.render();
      }

      setPinMarkerStyle(style) {
        this.pinMarkerStyle = PIN_MARKER_STYLES.includes(style) ? style : 'square';
        if (this.renderer) this.renderer.pinMarkerStyle = this.pinMarkerStyle;
        if (this.rendererRight) this.rendererRight.pinMarkerStyle = this.pinMarkerStyle;
        this.syncPinMarkerStyleControls();
        if (this.renderer) this.renderer.render();
        if (this.rendererRight) this.rendererRight.render();
      }

      syncPinMarkerStyleControls() {
        if (typeof document === 'undefined') return;
        PIN_MARKER_STYLES.forEach(style => {
          const btn = document.getElementById(`settings-pin-style-${style}`);
          if (!btn || !btn.classList) return;
          const active = style === (this.pinMarkerStyle || 'square');
          btn.classList.toggle('active', active);
          if (btn.setAttribute) btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }

      setShowWireBridges(enabled) {
        this.showWireBridges = Boolean(enabled);
        if (this.renderer) this.renderer.showWireBridges = this.showWireBridges;
        if (this.rendererRight) this.rendererRight.showWireBridges = this.showWireBridges;

        if (typeof document !== 'undefined') {
          const chkSettings = document.getElementById('settings-wire-bridges');
          if (chkSettings) chkSettings.checked = this.showWireBridges;
          const chkAlign = document.getElementById('chk-wire-bridges');
          if (chkAlign) chkAlign.checked = this.showWireBridges;
          const checkView = document.getElementById('check-view-bridges');
          if (checkView) checkView.innerHTML = this.showWireBridges ? '✓' : '&nbsp;';
        }

        if (this.renderer) this.renderer.render();
        if (this.rendererRight) this.rendererRight.render();
      }

      setAllowDiagonalWires(allowed) {
        this.allowDiagonalWires = Boolean(allowed);
        if (this.renderer) this.renderer.allowDiagonalWires = this.allowDiagonalWires;
        if (this.rendererRight) this.rendererRight.allowDiagonalWires = this.allowDiagonalWires;

        if (typeof document !== 'undefined') {
          const chkSettings = document.getElementById('settings-allow-diagonal-wires');
          if (chkSettings) chkSettings.checked = this.allowDiagonalWires;
          const checkView = document.getElementById('check-view-diagonal');
          if (checkView) checkView.innerHTML = this.allowDiagonalWires ? '✓' : '&nbsp;';
        }

        if (this.renderer) this.renderer.render();
        if (this.rendererRight) this.rendererRight.render();
      }

      setOptimizePlanEnabled(enabled) {
        this.optimizePlanEnabled = Boolean(enabled);
        if (typeof document !== 'undefined') {
          const chkSettings = document.getElementById('settings-optimize-plan');
          if (chkSettings) chkSettings.checked = this.optimizePlanEnabled;
          const chkAlign = document.getElementById('chk-optimize-plan');
          if (chkAlign) chkAlign.checked = this.optimizePlanEnabled;
          const chkSynth = document.getElementById('chk-synth-optimize');
          if (chkSynth) chkSynth.checked = this.optimizePlanEnabled;
        }
      }

      setShowGateDelay(enabled) {
        this.showGateDelay = Boolean(enabled);
        if (this.renderer) this.renderer.showGateDelay = this.showGateDelay;
        if (this.rendererRight) this.rendererRight.showGateDelay = this.showGateDelay;

        if (typeof document !== 'undefined') {
          const chkSettings = document.getElementById('settings-show-gate-delay');
          if (chkSettings) chkSettings.checked = this.showGateDelay;
          const checkView = document.getElementById('check-view-gate-delay');
          if (checkView) checkView.innerHTML = this.showGateDelay ? '✓' : '&nbsp;';
        }

        if (this.renderer) this.renderer.render();
        if (this.rendererRight) this.rendererRight.render();
      }

      setGlobalGateDelay(delay, updateExisting = false) {
        const d = parseGateDelay(delay, 1);
        this.globalGateDelay = d;
        if (this.circuit) {
          this.circuit.globalGateDelay = d;
          if (updateExisting && Array.isArray(this.circuit.components)) {
            for (const comp of this.circuit.components) {
              if (GATE_DELAY_TYPES[comp.type] && (comp.params.delay === null || comp.params.delay === undefined)) {
                comp.state.delayTimer = 0;
                comp.state.pendingOutput = null;
                comp.state.pendingOutputs = null;
                comp.state.delayLine = null;
              }
            }
          }
        }
        if (this.tabs) {
          for (const tab of this.tabs) {
            if (tab.circuit) tab.circuit.globalGateDelay = d;
          }
        }
        if (typeof document !== 'undefined') {
          const formatted = formatDelayWithHz(d, this.engine ? this.engine.frequency : 10);
          const slider = document.getElementById('settings-global-delay-slider');
          if (slider) slider.value = String(d);
          const valEl = document.getElementById('settings-global-delay-val');
          if (valEl) valEl.textContent = formatted;
          this.syncPaletteDelayUi();
        }
        if (this.renderer) this.renderer.render();
        if (this.rendererRight) this.rendererRight.render();
      }

      setModuleGateDelay(type, delay, updateExisting = true) {
        if (!GATE_DELAY_TYPES[type]) return;
        const d = parseGateDelay(delay, 1);
        if (!this.moduleGateDelays) this.moduleGateDelays = {};
        this.moduleGateDelays[type] = d;
        if (this.circuit) {
          if (!this.circuit.moduleGateDelays) this.circuit.moduleGateDelays = {};
          this.circuit.moduleGateDelays[type] = d;
          if (updateExisting && Array.isArray(this.circuit.components)) {
            for (const comp of this.circuit.components) {
              if (comp.type === type && (comp.params.delay === null || comp.params.delay === undefined)) {
                comp.state.delayTimer = 0;
                comp.state.pendingOutput = null;
                comp.state.pendingOutputs = null;
                comp.state.delayLine = null;
              }
            }
          }
        }
        if (this.tabs) {
          for (const tab of this.tabs) {
            if (tab.circuit) {
              if (!tab.circuit.moduleGateDelays) tab.circuit.moduleGateDelays = {};
              tab.circuit.moduleGateDelays[type] = d;
            }
          }
        }
        this.syncPaletteDelayUi();
        if (this.renderer) this.renderer.render();
        if (this.rendererRight) this.rendererRight.render();
      }

      syncPaletteDelayUi() {
        if (typeof document === 'undefined') return;
        const paletteTypeEl = document.getElementById('palette-delay-type');
        const paletteSlider = document.getElementById('palette-global-delay-slider');
        const paletteValEl = document.getElementById('palette-global-delay-val');
        const paletteMenu = document.getElementById('palette-delay-menu');
        const triggerLabel = document.getElementById('palette-delay-trigger-label');
        const triggerVal = document.getElementById('palette-delay-trigger-val');
        const triggerBtn = document.getElementById('palette-delay-trigger');
        const hz = Math.max(1, Math.min(60, parseInt(this.engine ? this.engine.frequency : 10, 10) || 10));
        const globalDelay = Number.isFinite(this.globalGateDelay) ? this.globalGateDelay : 1;
        const formatMsOnly = (ticks) => `${Math.round((Math.max(0, ticks) * 1000) / hz)} ms`;
        const getModDelay = (type) => {
          if (this.circuit && this.circuit.moduleGateDelays && Number.isFinite(this.circuit.moduleGateDelays[type])) {
            return this.circuit.moduleGateDelays[type];
          }
          if (this.moduleGateDelays && Number.isFinite(this.moduleGateDelays[type])) {
            return this.moduleGateDelays[type];
          }
          return null;
        };

        const selectedType = (paletteTypeEl && paletteTypeEl.value) ? paletteTypeEl.value : '__GLOBAL__';
        if (paletteMenu) paletteMenu.innerHTML = '';

        let activeLabel = I18N.phrase('Alle (Global)');
        let activeMs = formatMsOnly(globalDelay);
        let activeIsCustom = false;

        if (paletteTypeEl) {
          const opts = paletteTypeEl.options || paletteTypeEl.children || [];
          for (let i = 0; i < opts.length; i++) {
            const opt = opts[i];
            if (!opt || !opt.value) continue;
            const base = (typeof opt.getAttribute === 'function' ? opt.getAttribute('data-base-label') : opt['data-base-label'])
              || (opt.textContent ? opt.textContent.split(' — ')[0] : opt.value);
            const trBase = I18N.phrase(base);
            const isGlobal = opt.value === '__GLOBAL__';
            const md = isGlobal ? null : getModDelay(opt.value);
            const eff = md !== null ? md : globalDelay;
            const msText = formatMsOnly(eff);
            const isCustom = !isGlobal && md !== null;
            opt.textContent = `${trBase} (${msText})`;

            if (opt.value === selectedType) {
              activeLabel = trBase;
              activeMs = msText;
              activeIsCustom = isCustom;
            }

            if (paletteMenu) {
              const row = document.createElement('div');
              row.className = 'palette-delay-opt' + (opt.value === selectedType ? ' active' : '');
              if (typeof row.setAttribute === 'function') {
                row.setAttribute('role', 'option');
                row.setAttribute('data-value', opt.value);
              }
              const leftSpan = document.createElement('span');
              leftSpan.textContent = trBase;
              const rightSpan = document.createElement('span');
              rightSpan.className = 'palette-delay-opt-val' + (isCustom ? ' is-custom' : '');
              rightSpan.textContent = msText;
              row.appendChild(leftSpan);
              row.appendChild(rightSpan);
              row.addEventListener('click', (e) => {
                if (typeof e.stopPropagation === 'function') e.stopPropagation();
                paletteTypeEl.value = opt.value;
                paletteMenu.style.display = 'none';
                if (triggerBtn && typeof triggerBtn.setAttribute === 'function') {
                  triggerBtn.setAttribute('aria-expanded', 'false');
                }
                this.syncPaletteDelayUi();
              });
              paletteMenu.appendChild(row);
            }
          }
        }

        if (triggerLabel) triggerLabel.textContent = activeLabel;
        if (triggerVal) {
          triggerVal.textContent = activeMs;
          if (triggerVal.classList) triggerVal.classList.toggle('is-custom', activeIsCustom);
        }

        let effective = globalDelay;
        if (selectedType !== '__GLOBAL__' && GATE_DELAY_TYPES[selectedType]) {
          const modDelay = getModDelay(selectedType);
          if (modDelay !== null) effective = modDelay;
        }
        if (paletteSlider) paletteSlider.value = String(effective);
        if (paletteValEl) paletteValEl.textContent = I18N.phrase(formatDelayWithHz(effective, hz));
      }

      loadSettings() {
        try {
          const raw = localStorage.getItem('logicsim_user_settings');
          if (raw) {
            const s = JSON.parse(raw);
            if (s.highSignalColor) this.setHighSignalColor(s.highSignalColor, false);
            if (s.lowSignalColor !== undefined) {
              const sanitizedLow = (s.lowSignalColor === '#143823' || s.lowSignalColor === '#0e2a3e' || s.lowSignalColor === '#3d280e' || s.lowSignalColor === '#3f1015') ? null : s.lowSignalColor;
              this.setLowSignalColor(sanitizedLow, false);
            }
            if (s.allowEditModeInteraction !== undefined) this.allowEditModeInteraction = Boolean(s.allowEditModeInteraction);
            if (s.autoSaveCircuit !== undefined) this.autoSaveCircuit = Boolean(s.autoSaveCircuit);
            if (s.smartWires !== undefined) this.smartWires = Boolean(s.smartWires);
            if (s.showWireBridges !== undefined) this.setShowWireBridges(Boolean(s.showWireBridges));
            if (s.collapseProbeLabels !== undefined) this.setCollapseProbeLabels(Boolean(s.collapseProbeLabels));
            if (s.pinMarkerStyle !== undefined) this.setPinMarkerStyle(s.pinMarkerStyle);
            if (s.allowDiagonalWires !== undefined) this.setAllowDiagonalWires(Boolean(s.allowDiagonalWires));
            if (s.optimizePlanEnabled !== undefined) this.setOptimizePlanEnabled(Boolean(s.optimizePlanEnabled));
            if (s.globalGateDelay !== undefined) this.setGlobalGateDelay(s.globalGateDelay, false);
            if (s.moduleGateDelays && typeof s.moduleGateDelays === 'object') {
              for (const [k, v] of Object.entries(s.moduleGateDelays)) {
                if (GATE_DELAY_TYPES[k] && Number.isFinite(Number(v))) {
                  this.setModuleGateDelay(k, v, false);
                }
              }
            }
            if (s.showGateDelay !== undefined) this.setShowGateDelay(Boolean(s.showGateDelay));
            if (s.layoutAnimation !== undefined) this.layoutAnimation = Boolean(s.layoutAnimation);
            if (['compact', 'normal', 'wide'].includes(s.layoutSpacing)) this.layoutSpacing = s.layoutSpacing;
            if (['auto', 'left', 'near'].includes(s.layoutInputs)) this.layoutInputs = s.layoutInputs;
            if (s.symbolStandard) this.setSymbolStandard(s.symbolStandard);
            if (typeof s.uiScale === 'number') this.setUiScale(s.uiScale, { save: false });
            if (['labels', 'preview'].includes(s.paletteView)) this.paletteView = s.paletteView;
            if (s.appTheme) this.setAppTheme(s.appTheme, false);
            else if (s.canvasTheme) {
              if (s.canvasTheme === 'deep_black') this.setAppTheme('pitch_black', false);
              else if (s.canvasTheme === 'blueprint') this.setAppTheme('blueprint', false);
              else this.setAppTheme('modern', false);
            }
            if (s.shortcuts !== undefined) this.shortcutOverrides = sanitizeShortcutOverrides(s.shortcuts);
          }
          const storedBridges = localStorage.getItem('logicsim_wire_bridges');
          if (storedBridges !== null) {
            this.setShowWireBridges(storedBridges === 'true');
          } else if (!raw) {
            this.setShowWireBridges(true);
          }
          const storedDiagonal = localStorage.getItem('logicsim_allow_diagonal_wires');
          if (storedDiagonal !== null) {
            this.setAllowDiagonalWires(storedDiagonal === 'true');
          } else if (!raw) {
            this.setAllowDiagonalWires(true);
          }
          const storedOptimizePlan = localStorage.getItem('logicsim_optimize_plan');
          if (storedOptimizePlan !== null) {
            this.setOptimizePlanEnabled(storedOptimizePlan === 'true');
          } else if (!raw) {
            this.setOptimizePlanEnabled(false);
          }
          const storedDelay = localStorage.getItem('logicsim_global_delay');
          if (storedDelay !== null) {
            this.setGlobalGateDelay(parseInt(storedDelay, 10), false);
          } else if (!raw) {
            this.setGlobalGateDelay(1, false);
          }
          const storedShowGateDelay = localStorage.getItem('logicsim_show_gate_delay');
          if (storedShowGateDelay !== null) {
            this.setShowGateDelay(storedShowGateDelay === 'true');
          } else if (!raw) {
            this.setShowGateDelay(false);
          }
          const storedTheme = localStorage.getItem('logicsim_theme');
          if (storedTheme) this.setAppTheme(storedTheme, false);
        } catch (e) {
          console.warn('Could not load settings:', e);
        }
      }

      saveSettings() {
        try {
          const s = {
            highSignalColor: this.highSignalColor,
            lowSignalColor: this.lowSignalColor,
            allowEditModeInteraction: this.allowEditModeInteraction,
            autoSaveCircuit: this.autoSaveCircuit,
            smartWires: this.smartWires,
            showWireBridges: this.showWireBridges,
            collapseProbeLabels: Boolean(this.collapseProbeLabels),
            pinMarkerStyle: PIN_MARKER_STYLES.includes(this.pinMarkerStyle) ? this.pinMarkerStyle : 'square',
            allowDiagonalWires: this.allowDiagonalWires !== false,
            optimizePlanEnabled: Boolean(this.optimizePlanEnabled),
            globalGateDelay: this.globalGateDelay,
            moduleGateDelays: { ...(this.moduleGateDelays || {}) },
            showGateDelay: this.showGateDelay,
            layoutAnimation: this.layoutAnimation,
            layoutSpacing: this.layoutSpacing,
            layoutInputs: this.layoutInputs,
            canvasTheme: this.canvasTheme,
            appTheme: this.appTheme,
            symbolStandard: this.symbolStandard,
            uiScale: this.uiScale,
            paletteView: this.paletteView,
            shortcuts: this.shortcutOverrides || {}
          };
          localStorage.setItem('logicsim_user_settings', JSON.stringify(s));
          localStorage.setItem('logicsim_wire_bridges', String(this.showWireBridges));
          localStorage.setItem('logicsim_allow_diagonal_wires', String(this.allowDiagonalWires !== false));
          localStorage.setItem('logicsim_optimize_plan', String(Boolean(this.optimizePlanEnabled)));
          localStorage.setItem('logicsim_global_delay', String(this.globalGateDelay));
          localStorage.setItem('logicsim_show_gate_delay', String(this.showGateDelay));
          localStorage.setItem('logicsim_theme', this.appTheme);
        } catch (e) {
          console.warn('Could not save settings:', e);
        }
      }

      loadCircuitFromStorage() {
        if (!this.autoSaveCircuit) return false;
        try {
          const raw = localStorage.getItem('logicsim_autosave');
          if (raw) {
            const json = JSON.parse(raw);
            if (json && Array.isArray(json.components) && json.components.length > 0) {
              this.circuit.fromJSON(json, this.ringBuffer);
              this.selectItem(null, null);
              this.refreshAll();
              return true;
            }
          }
        } catch (e) {}
        return false;
      }

      saveCircuitToStorage() {
        if (!this.autoSaveCircuit) return;
        try {
          const activeTab = this.getActiveTab();
          let payload;
          if (activeTab && activeTab.circuit === this.circuit) {
            if (typeof activeTab.lastSnapshot === 'string' && activeTab.lastSnapshot.startsWith('{')) {
              payload = activeTab.lastSnapshot;
            } else {
              if (!activeTab._cachedJsonStr) {
                activeTab._cachedJsonStr = JSON.stringify(this.circuit.toJSON());
              }
              payload = activeTab._cachedJsonStr;
            }
          } else {
            payload = JSON.stringify(this.circuit.toJSON());
          }
          localStorage.setItem('logicsim_autosave', payload);
        } catch (e) {}
      }

      renderCircuitExportCanvas() {
        try {
          const targetRenderer = (this.splitScreenMode && this.activePane === 'right' && this.rendererRight && this.rendererRight.circuit)
            ? this.rendererRight
            : this.renderer;
          const targetCircuit = targetRenderer ? targetRenderer.circuit : this.circuit;
          const comps = targetCircuit ? targetCircuit.components : [];
          if (comps.length === 0) {
            this.showToast('Die Schaltung ist leer.');
            return null;
          }

          let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
          comps.forEach(c => {
            const stub = ONLY_GATE_TYPES[c.type] ? GATE_PIN_STUB : 0;
            minX = Math.min(minX, c.x - stub);
            minY = Math.min(minY, c.y - 22);
            maxX = Math.max(maxX, c.x + c.width + stub);
            maxY = Math.max(maxY, c.y + c.height + (this.showGateDelay ? 16 : 0));
          });
          targetCircuit.wires.forEach(w => {
            const pts = targetRenderer.getWirePolyline(w);
            pts.forEach(p => {
              minX = Math.min(minX, p.x);
              minY = Math.min(minY, p.y);
              maxX = Math.max(maxX, p.x);
              maxY = Math.max(maxY, p.y);
            });
          });
          if (typeof targetCircuit.getProbes === 'function') {
            for (const p of targetCircuit.getProbes()) {
              const rect = targetRenderer.getProbeBadgeRect(p);
              if (rect) {
                minX = Math.min(minX, rect.x);
                minY = Math.min(minY, rect.y);
                maxX = Math.max(maxX, rect.x + rect.w);
                maxY = Math.max(maxY, rect.y + rect.h);
              }
            }
          }

          const pad = 50;
          const boxW = Math.max(200, (maxX - minX) + pad * 2);
          const boxH = Math.max(150, (maxY - minY) + pad * 2);

          const offCanvas = document.createElement('canvas');
          const dpr = 2; // High-DPI export
          offCanvas.width = boxW * dpr;
          offCanvas.height = boxH * dpr;
          const offCtx = offCanvas.getContext('2d');
          if (!offCtx) {
            this.showToast('PNG-Export wird in dieser Umgebung nicht unterstützt.');
            return;
          }
          offCtx.scale(dpr, dpr);

          const pal = targetRenderer.getThemePalette();
          offCtx.fillStyle = pal.bg;
          offCtx.fillRect(0, 0, boxW, boxH);

          const origCtx = targetRenderer.ctx;
          const origPanX = targetRenderer.panX;
          const origPanY = targetRenderer.panY;
          const origZoom = targetRenderer.zoom;

          targetRenderer.ctx = offCtx;
          targetRenderer.panX = pad - minX;
          targetRenderer.panY = pad - minY;
          targetRenderer.zoom = 1.0;

          try {
            if (typeof offCtx.save === 'function') offCtx.save();
            if (typeof offCtx.translate === 'function') offCtx.translate(targetRenderer.panX, targetRenderer.panY);
            if (typeof offCtx.scale === 'function') offCtx.scale(targetRenderer.zoom, targetRenderer.zoom);
            targetRenderer.drawDotGrid(offCtx, boxW, boxH);
            targetRenderer.drawWires(offCtx);
            targetRenderer.drawComponents(offCtx, boxW, boxH);
            targetRenderer.drawProbes(offCtx);
            if (typeof offCtx.restore === 'function') offCtx.restore();
          } finally {
            targetRenderer.ctx = origCtx;
            targetRenderer.panX = origPanX;
            targetRenderer.panY = origPanY;
            targetRenderer.zoom = origZoom;
            targetRenderer.render();
          }

          return offCanvas;
        } catch (err) {
          console.error('Export canvas error:', err);
          this.showToast('Fehler beim Export: ' + err.message);
          return null;
        }
      }

      exportCanvasAsPNG() {
        const canvas = this.renderCircuitExportCanvas();
        if (!canvas) return;
        try {
          const dataUrl = typeof canvas.toDataURL === 'function' ? canvas.toDataURL('image/png') : '';
          const a = document.createElement('a');
          a.href = dataUrl;
          a.download = `logicsim_schaltung_${Date.now()}.png`;
          if (document.body && typeof document.body.appendChild === 'function') document.body.appendChild(a);
          if (typeof a.click === 'function') a.click();
          if (document.body && typeof document.body.removeChild === 'function') document.body.removeChild(a);
          this.showToast('📸 Als PNG exportiert');
        } catch (err) {
          console.error('PNG export error:', err);
          this.showToast('Fehler beim PNG-Export: ' + err.message);
        }
      }

      exportCanvasAsPDF() {
        const canvas = this.renderCircuitExportCanvas();
        if (!canvas) return;
        try {
          const jpeg = canvas.toDataURL('image/jpeg', 0.92);
          const pdf = buildPdfFromJpegDataUrl(jpeg, canvas.width, canvas.height);
          const bytes = new Uint8Array(pdf.length);
          for (let i = 0; i < pdf.length; i += 1) bytes[i] = pdf.charCodeAt(i) & 0xff;
          const blob = new Blob([bytes], { type: 'application/pdf' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `logicsim_schaltung_${Date.now()}.pdf`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          this.showToast('📄 Als PDF exportiert');
        } catch (err) {
          console.error('PDF export error:', err);
          this.showToast('Fehler beim PDF-Export: ' + err.message);
        }
      }
    }

    window.addEventListener('DOMContentLoaded', () => {
      window.logicSimApp = new LogicSimApp();
    });
