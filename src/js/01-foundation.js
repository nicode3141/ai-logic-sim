    /**
     * ============================================================================
     * LOGICSIM PRO — SINGLE-FILE DIGITAL LOGIC SIMULATOR
     * ============================================================================
     * Features:
     * 1. Discrete, cycle-synchronous Two-Phase Unit-Delay Simulation (O(|V| + |E|))
     * 2. Historical German Gate Symbols (DIN 40700) + Switcher to DIN EN 60617 (IEC) & ANSI (US)
     * 3. Auto-Align: layered placement engine + obstacle-aware orthogonal wire router,
     *    alignment / distribution tools, wires that re-route themselves when parts move
     * 4. Scenario library: 37 verified circuits in five levels with gallery and guide
     * 5. 256-Tick RingBuffer Logic Analyzer with Cursor Inspection
     * 6. Truth tables, Boolean synthesis, tabs, split screen, snapshot based undo / redo
     * 7. Standalone single-file HTML, zero external frameworks or CDNs
     * ============================================================================
     */

    
    const I18N = {
      currentLang: 'de',
      dicts: {
        de: {
          'app.title': 'LogicSim Pro — Logiksimulator',
          'menu.file': 'Datei',
          'menu.file.new': 'Neu',
          'menu.file.open': 'Öffnen…',
          'menu.file.save': 'Speichern…',
          'menu.file.export_png': 'Als PNG exportieren',
          'menu.file.export_pdf': 'Als PDF exportieren',
          'menu.file.clear': 'Arbeitsfläche leeren',
          'menu.edit': 'Bearbeiten',
          'menu.edit.undo': 'Rückgängig',
          'menu.edit.redo': 'Wiederholen',
          'menu.edit.select_all': 'Alles auswählen',
          'menu.edit.copy': 'Kopieren',
          'menu.edit.paste': 'Einfügen',
          'menu.edit.duplicate': 'Duplizieren',
          'menu.edit.delete': 'Löschen',
          'menu.edit.layout': 'Auto-Anordnen',
          'menu.edit.reroute': 'Leitungen neu verlegen',
          'menu.view': 'Ansicht',
          'menu.view.single': 'Einzelansicht',
          'menu.view.split': 'Split-Screen',
          'menu.view.zoom_in': 'Hineinzoomen',
          'menu.view.zoom_out': 'Herauszoomen',
          'menu.view.zoom_reset': 'Zoom 100 %',
          'menu.view.zoom_fit': 'Schaltung einpassen',
          'menu.view.analyzer': 'Impulsdiagramm',
          'menu.view.inspector': 'Inspector',
          'menu.view.resetPanels': 'Panel-Layout zurücksetzen',
          'panel.dragHint': 'Ziehen zum Verschieben · Doppelklick: andocken',
          'panel.dockLeft': 'Links andocken',
          'panel.dockRight': 'Rechts andocken',
          'menu.view.bridges': 'Leitungsbrücken',
          'menu.view.diagonal': 'Schräge Leitungen',
          'menu.view.theme': 'Theme',
          'menu.view.language': 'Sprache',
          'menu.analysis': 'Analyse',
          'menu.analysis.truth_table': 'Wahrheitstabelle…',
          'menu.analysis.bool_synth': 'Schaltalgebra & Synthese…',
          'menu.analysis.optimize_plan': 'Schaltplan optimieren',
          'menu.norm': 'Norm',
          'menu.norm.din40700': 'DIN 40700 (klassisch)',
          'menu.norm.din60617': 'DIN EN 60617 (IEC)',
          'menu.norm.ansi': 'ANSI / IEEE (US)',
          'menu.demos': 'Szenarien',
          'menu.demos.gallery': 'Galerie öffnen…',
          'menu.demos.guide': 'Guide ein/aus',
          'menu.help': 'Hilfe',
          'menu.help.shortcuts': 'Tastenkürzel…',
          'menu.help.welcome': 'Erste Schritte',
          'menu.settings': 'Einstellungen',

          'toolbar.mode.edit': 'Edit',
          'toolbar.mode.sim': 'Simulation',
          'toolbar.auto_route': 'Auto-Anordnen',
          'toolbar.sim.step_back': '-1',
          'toolbar.sim.start': 'Start',
          'toolbar.sim.pause': 'Pause',
          'toolbar.sim.step': '+1',
          'toolbar.sim.reset': 'Reset',
          'toolbar.sim.clock': 'Takt:',
          'toolbar.scenarios': 'Szenarien',
          'toolbar.undo': 'Rückgängig',
          'toolbar.redo': 'Wiederholen',
          'toolbar.split': 'Split',

          'rail.select': 'Auswahl',
          'rail.place': 'Bauteil platzieren',
          'rail.wire': 'Leitung zeichnen',
          'rail.probe': 'Messpunkt setzen',
          'rail.route': 'Autoroute',
          'rail.delete': 'Löschen',
          'rail.undo': 'Rückgängig',
          'rail.redo': 'Wiederholen',
          'rail.fit': 'Einpassen',
          'rail.zoomIn': 'Hineinzoomen',
          'rail.zoomOut': 'Herauszoomen',
          'rail.analyzer': 'Impulsdiagramm',
          'rail.inspector': 'Eigenschaften',
          'rail.shortcuts': 'Tastenkürzel',
          'rail.settings': 'Einstellungen',
          'placement.active': 'Platzieren',
          'placement.cancel': 'Esc: abbrechen',
          'placement.placed': 'platziert',
          'palette.title': 'Bauteil-Palette',
          'palette.short': 'Bauteile',
          'palette.library': 'Bauteilbibliothek',
          'palette.placeHint': 'Klick = platzieren',
          'panel.properties': 'Eigenschaften',
          'palette.search': 'Suchen…  ( / )',
          'palette.empty': 'Kein Bauteil gefunden.',
          'palette.cat.sources': 'Eingänge',
          'palette.pins': 'Pins',
          'palette.cat.gates': 'Gatter',
          'palette.cat.displays': 'Anzeigen & Decoder',
          'palette.cat.combinational': 'Bausteine',
          'palette.cat.sequential': 'Zähler & Register',
          'palette.cat.memory': 'Flipflops',
          'palette.cat.analysis': 'Analyse',
          'palette.tools': 'Werkzeuge',
          'palette.all': 'Alle Bauteile',
          'palette.hint': 'Kategorie wählen oder suchen · Klick platziert das Bauteil',
          'palette.dragHint': 'Ziehen oder klicken · Esc zum Abbrechen',
          'palette.close': 'Schließen',
          'palette.category.all': 'Alle',
          'palette.category.custom': 'Eigene Module',
          'palette.quick': 'Schnellzugriff',
          'palette.quickAdd': 'Bauteil zum Schnellzugriff hinzufügen',
          'palette.quickReset': 'Schnellzugriff auf Standard zurücksetzen',
          'palette.quickHint': 'Ziehen zum Umsortieren · × entfernt · + fügt hinzu',
          'palette.quickRemove': 'Aus Schnellzugriff entfernen',
          'palette.quickToggle': 'Im Schnellzugriff anheften / lösen',
          'palette.quickAddHint': 'Klick fügt das Bauteil zum Schnellzugriff hinzu · Stecknadel entfernt es wieder',
          'palette.quickAdded': 'zum Schnellzugriff hinzugefügt',
          'palette.quickRemoved': 'aus dem Schnellzugriff entfernt',
          'palette.quickResetDone': 'Schnellzugriff auf Standard zurückgesetzt',
          'palette.quickFull': 'Der Schnellzugriff ist voll (max. {n} Bauteile).',

          'comp.SWITCH': 'Schalter',
          'comp.BUTTON': 'Taster',
          'comp.CLOCK': 'Taktgeber',
          'comp.CONST': 'Konstante',
          'comp.INPUT_PIN': 'Eingangspin',
          'comp.OUTPUT_PIN': 'Ausgangspin',
          'comp.NEGATOR': 'Negation',
          'comp.NOT': 'NOT',
          'comp.AND': 'AND',
          'comp.OR': 'OR',
          'comp.NAND': 'NAND',
          'comp.NOR': 'NOR',
          'comp.XOR': 'XOR',
          'comp.XNOR': 'XNOR',
          'comp.BUFFER': 'Puffer',
          'comp.TRI_STATE': 'Tri-State',
          'comp.MAJORITY': 'Mehrheit',
          'comp.LED': 'LED',
          'comp.SEVEN_SEG': '7-Segment',
          'comp.HALF_ADDER': 'Halbaddierer',
          'comp.FULL_ADDER': 'Volladdierer',
          'comp.COMPARATOR': 'Komparator',
          'comp.MUX_2TO1': 'Multiplexer 2:1',
          'comp.DEMUX_1TO2': 'Demux 1:2',
          'comp.SR_LATCH': 'SR-Latch',
          'comp.D_FF': 'D-Flip-Flop',
          'comp.JK_FF': 'JK-Flip-Flop',
          'comp.T_FF': 'T-Flip-Flop',
          'comp.D_LATCH': 'D-Latch',
          'comp.COUNTER_4BIT': '4-Bit Zähler',
          'comp.SHIFT_REG': 'Schieberegister',
          'comp.PROBE': 'Messpunkt',

          'inspector.title': 'Inspector',
          'inspector.empty': 'Wähle ein Bauteil oder eine Leitung auf der Arbeitsfläche aus.',
          'inspector.label': 'Bezeichnung',
          'inspector.inputs': 'Eingänge',
          'inspector.color': 'Farbe',
          'inspector.delay': 'Gatter-Laufzeit (Ticks)',
          'inspector.delete': 'Löschen',

          'status.ready': 'Bereit',
          'status.edit_mode': 'EDIT',
          'status.sim_mode': 'SIM',
          'status.tick': 'Tick',
          'status.components': 'Bauteile',
          'status.wires': 'Leitungen',
          'status.hint_default': 'Von Pin zu Pin ziehen verdrahtet · A: anordnen',

          'settings.title': 'Einstellungen',
          'settings.subtitle': 'Farben, Symbole, Bedienung, Sprache',
          'settings.signal_colors_title': 'Signalfarben (HIGH & LOW):',
          'settings.signal_colors_desc': 'Wähle ein abgestimmtes Signal-Paar oder passe HIGH (1) und LOW (0) flüssig individuell an:',
          'settings.reset_colors': 'Standard',
          'settings.presets_label': 'Presets (HIGH / LOW):',
          'settings.custom_colors_title': 'Individuelle Farbwahl:',
          'settings.fluid_hint': 'Live & flüssig in Echtzeit',
          'settings.language_title': 'Sprache:',
          'settings.language_desc': 'Sprache der Oberfläche:',
          'settings.shortcuts_title': 'Tastenkürzel:',
          'settings.shortcuts_hint': 'Klicken und neue Taste drücken…',
          'settings.shortcuts_reset': 'Standard wiederherstellen',
          'settings.shortcuts_capturing': 'Taste drücken…',
          'settings.shortcuts_conflict': 'Kürzel ist bereits belegt',
          'shortcut.view_mode': 'Edit / Simulation umschalten',
          'shortcut.palette_search': 'Bauteilsuche fokussieren',
          'settings.close': 'Schließen'
        },
        en: {
          'app.title': 'LogicSim Pro — Logic Simulator',
          'menu.file': 'File',
          'menu.file.new': 'New',
          'menu.file.open': 'Open…',
          'menu.file.save': 'Save…',
          'menu.file.export_png': 'Export PNG',
          'menu.file.export_pdf': 'Export PDF',
          'menu.file.clear': 'Clear Canvas',
          'menu.edit': 'Edit',
          'menu.edit.undo': 'Undo',
          'menu.edit.redo': 'Redo',
          'menu.edit.select_all': 'Select All',
          'menu.edit.copy': 'Copy',
          'menu.edit.paste': 'Paste',
          'menu.edit.duplicate': 'Duplicate',
          'menu.edit.delete': 'Delete',
          'menu.edit.layout': 'Auto-Align',
          'menu.edit.reroute': 'Reroute Wires',
          'menu.view': 'View',
          'menu.view.single': 'Single View',
          'menu.view.split': 'Split Screen',
          'menu.view.zoom_in': 'Zoom In',
          'menu.view.zoom_out': 'Zoom Out',
          'menu.view.zoom_reset': 'Zoom 100%',
          'menu.view.zoom_fit': 'Zoom to Fit',
          'menu.view.analyzer': 'Timing Diagram',
          'menu.view.inspector': 'Inspector',
          'menu.view.resetPanels': 'Reset panel layout',
          'panel.dragHint': 'Drag to move · double-click: dock',
          'panel.dockLeft': 'Dock left',
          'panel.dockRight': 'Dock right',
          'menu.view.bridges': 'Wire Bridges',
          'menu.view.diagonal': 'Diagonal Wires',
          'menu.view.theme': 'Theme',
          'menu.view.language': 'Language',
          'menu.analysis': 'Analysis',
          'menu.analysis.truth_table': 'Truth Table…',
          'menu.analysis.bool_synth': 'Boolean Synthesis…',
          'menu.analysis.optimize_plan': 'Optimize Schematic',
          'menu.norm': 'Symbols',
          'menu.norm.din40700': 'DIN 40700 (classic)',
          'menu.norm.din60617': 'DIN EN 60617 (IEC)',
          'menu.norm.ansi': 'ANSI / IEEE (US)',
          'menu.demos': 'Scenarios',
          'menu.demos.gallery': 'Open Gallery…',
          'menu.demos.guide': 'Toggle Guide',
          'menu.help': 'Help',
          'menu.help.shortcuts': 'Shortcuts…',
          'menu.help.welcome': 'Getting Started',
          'menu.settings': 'Settings',

          'toolbar.mode.edit': 'Edit',
          'toolbar.mode.sim': 'Simulation',
          'toolbar.auto_route': 'Auto-Align',
          'toolbar.sim.step_back': '-1',
          'toolbar.sim.start': 'Start',
          'toolbar.sim.pause': 'Pause',
          'toolbar.sim.step': '+1',
          'toolbar.sim.reset': 'Reset',
          'toolbar.sim.clock': 'Clock:',
          'toolbar.scenarios': 'Scenarios',
          'toolbar.undo': 'Undo',
          'toolbar.redo': 'Redo',
          'toolbar.split': 'Split',

          'rail.select': 'Select',
          'rail.place': 'Place component',
          'rail.wire': 'Draw wire',
          'rail.probe': 'Place probe',
          'rail.route': 'Autoroute',
          'rail.delete': 'Delete',
          'rail.undo': 'Undo',
          'rail.redo': 'Redo',
          'rail.fit': 'Fit view',
          'rail.zoomIn': 'Zoom in',
          'rail.zoomOut': 'Zoom out',
          'rail.analyzer': 'Logic analyzer',
          'rail.inspector': 'Properties',
          'rail.shortcuts': 'Keyboard shortcuts',
          'rail.settings': 'Settings',
          'placement.active': 'Placing',
          'placement.cancel': 'Esc: cancel',
          'placement.placed': 'placed',
          'palette.title': 'Component Palette',
          'palette.short': 'Parts',
          'palette.library': 'Component Library',
          'palette.placeHint': 'Click = place',
          'panel.properties': 'Properties',
          'palette.search': 'Search…  ( / )',
          'palette.empty': 'No part found.',
          'palette.cat.sources': 'Inputs',
          'palette.pins': 'Pins',
          'palette.cat.gates': 'Gates',
          'palette.cat.displays': 'Displays & Decoders',
          'palette.cat.combinational': 'Modules',
          'palette.cat.sequential': 'Counters & Registers',
          'palette.cat.memory': 'Flip-Flops',
          'palette.cat.analysis': 'Analysis',
          'palette.tools': 'Tools',
          'palette.all': 'All components',
          'palette.hint': 'Pick a category or search · click places the component',
          'palette.dragHint': 'Drag or click · Esc to cancel',
          'palette.close': 'Close',
          'palette.category.all': 'All',
          'palette.category.custom': 'Custom modules',
          'palette.quick': 'Quick access',
          'palette.quickAdd': 'Add component to quick access',
          'palette.quickReset': 'Reset quick access to default',
          'palette.quickHint': 'Drag to reorder · × removes · + adds',
          'palette.quickRemove': 'Remove from quick access',
          'palette.quickToggle': 'Pin to / unpin from quick access',
          'palette.quickAddHint': 'Click adds the component to quick access · the pin removes it again',
          'palette.quickAdded': 'added to quick access',
          'palette.quickRemoved': 'removed from quick access',
          'palette.quickResetDone': 'Quick access reset to default',
          'palette.quickFull': 'Quick access is full (max. {n} components).',

          'comp.SWITCH': 'Switch',
          'comp.BUTTON': 'Button',
          'comp.CLOCK': 'Clock',
          'comp.CONST': 'Constant',
          'comp.INPUT_PIN': 'Input Pin',
          'comp.OUTPUT_PIN': 'Output Pin',
          'comp.NEGATOR': 'Negation',
          'comp.NOT': 'NOT',
          'comp.AND': 'AND',
          'comp.OR': 'OR',
          'comp.NAND': 'NAND',
          'comp.NOR': 'NOR',
          'comp.XOR': 'XOR',
          'comp.XNOR': 'XNOR',
          'comp.BUFFER': 'Buffer',
          'comp.TRI_STATE': 'Tri-State',
          'comp.MAJORITY': 'Majority',
          'comp.LED': 'LED',
          'comp.SEVEN_SEG': '7-Segment',
          'comp.HALF_ADDER': 'Half Adder',
          'comp.FULL_ADDER': 'Full Adder',
          'comp.COMPARATOR': 'Comparator',
          'comp.MUX_2TO1': 'Multiplexer 2:1',
          'comp.DEMUX_1TO2': 'Demux 1:2',
          'comp.SR_LATCH': 'SR Latch',
          'comp.D_FF': 'D Flip-Flop',
          'comp.JK_FF': 'JK Flip-Flop',
          'comp.T_FF': 'T Flip-Flop',
          'comp.D_LATCH': 'D Latch',
          'comp.COUNTER_4BIT': '4-Bit Counter',
          'comp.SHIFT_REG': 'Shift Register',
          'comp.PROBE': 'Probe',

          'inspector.title': 'Inspector',
          'inspector.empty': 'Select a component or wire on the canvas.',
          'inspector.label': 'Label',
          'inspector.inputs': 'Inputs',
          'inspector.color': 'Color',
          'inspector.delay': 'Gate Delay (Ticks)',
          'inspector.delete': 'Delete',

          'status.ready': 'Ready',
          'status.edit_mode': 'EDIT',
          'status.sim_mode': 'SIM',
          'status.tick': 'Tick',
          'status.components': 'Components',
          'status.wires': 'Wires',
          'status.hint_default': 'Drag from pin to pin to wire · A: align',

          'settings.title': 'Settings',
          'settings.subtitle': 'Colors, symbols, controls, language',
          'settings.signal_colors_title': 'Signal Colors (HIGH & LOW):',
          'settings.signal_colors_desc': 'Choose a tuned signal pair or customize HIGH (1) and LOW (0) smoothly:',
          'settings.reset_colors': 'Default',
          'settings.presets_label': 'Presets (HIGH / LOW):',
          'settings.custom_colors_title': 'Custom Color Picker:',
          'settings.fluid_hint': 'Live & fluid in real-time',
          'settings.language_title': 'Language:',
          'settings.language_desc': 'Interface language:',
          'settings.shortcuts_title': 'Keyboard shortcuts:',
          'settings.shortcuts_hint': 'Click a shortcut, then press a new key…',
          'settings.shortcuts_reset': 'Restore defaults',
          'settings.shortcuts_capturing': 'Press key…',
          'settings.shortcuts_conflict': 'Shortcut is already assigned',
          'shortcut.view_mode': 'Toggle edit / simulation',
          'shortcut.palette_search': 'Focus component search',
          'settings.close': 'Close'
        }
      },
      t(key, fallback) {
        const lang = this.currentLang || 'de';
        const dict = this.dicts[lang] || this.dicts.de;
        return dict[key] !== undefined ? dict[key] : (fallback !== undefined ? fallback : key);
      }
    };

    /* German → English phrase dictionary (German is the source language of the UI). */
    const I18N_PHRASES_EN = {
      // --- menus, toolbar ---
      'Arbeitsfläche leeren': 'Clear canvas', 'Design / Theme': 'Theme', 'Deutsch (DE)': 'German (DE)',
      'Direkt zu einer Stufe': 'Jump to a level', 'Betriebsmodus': 'Mode',
      'Bearbeiten: platzieren & verdrahten': 'Edit: place & wire', 'Simulieren: schalten & takten': 'Simulate: switch & clock',
      'Auto-Anordnen (A): Bauteile ordnen, Leitungen neu verlegen': 'Auto-Align (A): arrange parts, reroute wires',
      'Auto-Anordnen': 'Auto-Align', 'Anordnen: Werkzeuge & Optionen': 'Align: tools & options',
      'Alles anordnen': 'Align all', 'Bauteile, Leitungen und Ansicht': 'Parts, wires and view',
      'Nur Leitungen neu verlegen': 'Reroute wires only', 'Bauteile bleiben stehen': 'Parts stay in place',
      'Ansicht einpassen': 'Zoom to fit', 'Schaltung zentrieren': 'Center the circuit',
      'Optionen': 'Options', 'Abstand': 'Spacing', 'Kompakt': 'Compact', 'Weit': 'Wide',
      'Auto wählt die Variante mit weniger Kreuzungen und Knicken': 'Auto picks the variant with fewer crossings and bends',
      'Eingänge': 'Inputs', 'Links': 'Left', 'Am Bauteil': 'Near part', 'Anordnen animieren': 'Animate',
      'Leitungen beim Verschieben neu verlegen': 'Reroute wires while moving', 'Brücken an Kreuzungen': 'Bridges at crossings',
      'Letztes Ergebnis:': 'Last result:', 'Leitungen gerade,': 'wires straight,', 'Kreuzungen,': 'crossings,', 'Überlappungen.': 'overlaps.',
      '1 Tick zurück (halten: Rücklauf)': '1 tick back (hold: rewind)', 'Start / Pause (Leertaste)': 'Start / Pause (Space)',
      '1 Tick vor (halten: Vorlauf)': '1 tick forward (hold: run)', 'Simulation zurücksetzen': 'Reset simulation',
      'Szenarien (G)': 'Scenarios (G)', 'Rückgängig': 'Undo', 'Wiederholen': 'Redo',
      'Split-Screen: zwei Schaltungen nebeneinander': 'Split screen: two circuits side by side',
      'Hilfe & Tastenkürzel (?)': 'Help & shortcuts (?)', 'Suche leeren': 'Clear search',
      // --- palette ---
      'Schalter: 0/1 umschalten': 'Switch: toggles 0/1', 'Taster: 1 solange gedrückt': 'Button: 1 while pressed',
      'Taktgeber: einstellbare Halbperiode': 'Clock: adjustable half period', 'Konstante: fest 1 oder 0': 'Constant: fixed 1 or 0',
      'Negation ○: auf einen Gatter-Pin ziehen': 'Negation ○: drop on a gate pin', 'NOT: invertiert das Signal': 'NOT: inverts the signal',
      'AND: 1, wenn alle Eingänge 1 sind': 'AND: 1 if all inputs are 1', 'OR: 1, wenn mindestens ein Eingang 1 ist': 'OR: 1 if any input is 1',
      'NAND: invertiertes AND': 'NAND: inverted AND', 'NOR: invertiertes OR': 'NOR: inverted OR',
      'XOR: 1 bei ungerader Anzahl Einsen': 'XOR: 1 for an odd number of ones', 'XNOR: 1 bei gerader Anzahl Einsen': 'XNOR: 1 for an even number of ones',
      'Puffer: gibt das Signal unverändert weiter': 'Buffer: passes the signal unchanged', 'Puffer': 'Buffer',
      'Tri-State: leitet nur bei EN = 1': 'Tri-state: passes only while EN = 1',
      'Mehrheit: 1, wenn mindestens 2 von 3 Eingängen 1 sind': 'Majority: 1 if at least 2 of 3 inputs are 1',
      'LED: zeigt ein Signal an': 'LED: shows a signal', '7-Segment-Anzeige: Segmente a–g, DP': '7-segment display: segments a–g, DP',
      'Decoder: BCD (D0–D3) nach 7-Segment (a–g)': 'Decoder: BCD (D0–D3) to 7-segment (a–g)', 'BCD → 7-Segment': 'BCD → 7-Segment',
      'Hex-Anzeige: 4 Bit als Ziffer 0–F': 'Hex display: 4 bits as digit 0–F', 'Hex-Anzeige': 'Hex Display',
      'Volladdierer: A + B + Cin = S, Cout': 'Full adder: A + B + Cin = S, Cout', 'Multiplexer 2:1: S wählt D0 oder D1': 'Multiplexer 2:1: S selects D0 or D1',
      'Decoder 2-zu-4: genau ein Ausgang ist 1': 'Decoder 2:4: exactly one output is 1', 'Decoder 2:4': 'Decoder 2:4',
      '4-Bit-Zähler: binär (0–15) oder BCD (0–9)': '4-bit counter: binary (0–15) or BCD (0–9)', '4-Bit-Zähler': '4-Bit Counter',
      '4-Bit-Schieberegister: seriell rein, parallel raus': '4-bit shift register: serial in, parallel out',
      'Schieberegister': 'Shift Register', '4-Bit-Schieberegister': '4-Bit Shift Register',
      'SR-Flipflop: setzen / rücksetzen': 'SR flip-flop: set / reset', 'D-Flipflop: übernimmt D bei Taktflanke': 'D flip-flop: stores D on the clock edge',
      'JK-Flipflop: setzen, rücksetzen, kippen': 'JK flip-flop: set, reset, toggle', 'T-Flipflop: kippt bei T = 1': 'T flip-flop: toggles while T = 1',
      'D-Latch: folgt D, solange EN = 1': 'D latch: follows D while EN = 1',
      'Messpunkt: Leitung im Impulsdiagramm aufzeichnen': 'Probe: record a wire in the timing diagram',
      // --- workspace, tabs ---
      'Klicken zum Aktivieren, Doppelklick zum Umbenennen': 'Click to activate, double-click to rename', 'Tab schließen': 'Close tab', 'Neuer Tab': 'New tab',
      'Fokus': 'Focus', 'Die Arbeitsfläche ist leer': 'The canvas is empty',
      'Ziehe Bauteile aus der Palette hierher oder starte mit einem Szenario.': 'Drag parts here from the palette or start with a scenario.',
      'Szenarien ansehen': 'Browse scenarios', 'Ganze Schaltung einpassen': 'Zoom to fit', 'Herauszoomen': 'Zoom out', 'Hineinzoomen': 'Zoom in',
      'Ansicht zentrieren (100%)': 'Zoom 100%', 'Rechte Schaltung': 'Right circuit', 'Tab für die rechte Ansicht': 'Tab for the right view',
      'Split-Screen schließen': 'Close split screen', 'Inspector wieder einblenden': 'Show inspector', 'Eigenschaften': 'Properties',
      'Breite ziehen': 'Drag to resize', 'Höhe ziehen': 'Drag to resize', 'Inspector einklappen': 'Collapse inspector',
      // --- guide ---
      'Guide ein-/ausklappen': 'Collapse / expand guide', 'Guide schließen': 'Close guide', 'Ausprobieren': 'Try it',
      '▶ Simulation starten': '▶ Start simulation', 'Wahrheitstabelle der Schaltung anzeigen': 'Show the truth table', '↺ Neu laden': '↺ Reload',
      'Vorheriges Szenario': 'Previous scenario', '‹ Zurück': '‹ Back', 'Nächstes Szenario': 'Next scenario', 'Weiter ›': 'Next ›',
      'Wahrheitstabelle': 'Truth Table',
      // --- analyzer ---
      'Impulsdiagramm ein-/ausklappen': 'Collapse / expand timing diagram', 'Impulsdiagramm': 'Timing Diagram',
      'Loop-Anfang am Cursor setzen (I)': 'Set loop start at cursor (I)', 'Loop-Ende am Cursor setzen (O)': 'Set loop end at cursor (O)',
      'Bereich in Schleife abspielen (L)': 'Play range in a loop (L)', 'Loop-Bereich aufheben': 'Clear loop range',
      'Zeit-Zoom:': 'Zoom:', 'Aufzeichnung löschen': 'Clear recording', 'Leeren': 'Clear',
      'KANAL': 'CHANNEL', '5000, 5000 px (Feldgrenze)': '5000, 5000 px (limit)',
      'Nach oben verschieben': 'Move up', 'Nach unten verschieben': 'Move down',
      '▲ Nach oben': '▲ Move up', '▼ Nach unten': '▼ Move down',
      'Kanal-Reihenfolge:': 'Channel order:',
      // --- status bar ---
      'Doppelklick: zu Koordinate springen': 'Double-click: jump to coordinate', 'EDIT-MODUS': 'EDIT', 'Simulationsschritt': 'Simulation step',
      'Bauteile / Leitungen': 'Parts / wires', 'Bauteile ·': 'parts ·', 'Bauteile': 'parts', 'Leitungen': 'wires',
      'Ergebnis der letzten Auto-Anordnung': 'Result of the last auto-align',
      'Rechtsklick auf Leitung: abzweigen · A: anordnen · F: einpassen · ?: Kürzel': 'Right-click a wire: branch · A: align · F: fit · ?: shortcuts',
      'Simulation: Schalter klicken, Taster halten · Leertaste: Start/Pause · Tab: zurück zu Edit': 'Simulation: click switches, hold buttons · Space: start/pause · Tab: back to edit',
      'Auswahl: Pfeiltasten verschieben · Entf löscht · A ordnet alles an': 'Selection: arrows move · Del deletes · A aligns all',
      'Bauteile aus der Palette ziehen · G öffnet die Szenarien': 'Drag parts from the palette · G opens the scenarios',
      'Leitung ziehen: Pin, Leitung oder freie Stelle klicken · Enter: fertig · Esc: abbrechen · Umschalt: diagonal': 'Wiring: click a pin, a wire or empty space · Enter: finish · Esc: cancel · Shift: diagonal',
      'Von Pin zu Pin ziehen verdrahtet · A: anordnen': 'Drag from pin to pin to wire · A: align',
      'Von Pin zu Pin ziehen verdrahtet · Esc: Auswahl': 'Drag from pin to pin to wire · Esc: selection',
      'SIMULATION PAUSIERT': 'PAUSED', 'SIMULATION LÄUFT': 'RUNNING', 'SIM-MODUS': 'SIM',
      '📍 Zu Koordinate springen': '📍 Jump to coordinate', '-5000 bis +5000 px': '-5000 to +5000 px', 'Zentrieren': 'Center', 'Abbrechen': 'Cancel',
      // --- truth table ---
      'Alle Eingangskombinationen der Schaltung': 'All input combinations of the circuit', 'Schließen': 'Close',
      'Tipp: Klick auf eine Zeile setzt die Schalter entsprechend.': 'Tip: click a row to set the switches accordingly.',
      'Als CSV kopieren': 'Copy as CSV', 'CSV kopieren': 'Copy CSV', 'Als Markdown kopieren': 'Copy as Markdown', 'Markdown kopieren': 'Copy Markdown',
      '● AKTUELLER ZUSTAND': '● CURRENT STATE', 'Normalformen:': 'Normal forms:', 'Minimalform (Quine-McCluskey):': 'Minimal form (Quine-McCluskey):', 'Minimalform kopieren': 'Copy minimal form', 'DNF (Minterme):': 'DNF (minterms):', 'KNF (Maxterme):': 'CNF (maxterms):',
      '0 (Kontradiktion / immer 0)': '0 (always 0)', '1 (Tautologie / immer 1)': '1 (always 1)', 'DNF kopieren': 'Copy DNF', 'KNF kopieren': 'Copy CNF', 'Kopieren': 'Copy',
      'Keine Auswertung möglich': 'Nothing to evaluate', 'Keine Eingänge gefunden. Füge mindestens einen Schalter hinzu.': 'No inputs found. Add at least one switch.',
      // --- Boolean synthesis ---
      'Schaltalgebra & Synthese': 'Boolean Synthesis', 'Term eingeben, Schaltung erzeugen': 'Enter a term, get a circuit', 'Beispiele:': 'Examples:',
      'Einfaches Glied': 'Simple term', '1-Bit Halbaddierer': '1-bit half adder', 'Halbaddierer': 'Half Adder', '1-Bit Volladdierer': '1-bit full adder',
      'Volladdierer': 'Full Adder', '2-zu-1 Multiplexer': '2-to-1 multiplexer', 'NAND-Logik': 'NAND logic', 'Ingenieur-Notation (Prime)': 'Prime notation',
      'Formel(n):': 'Formula(s):', 'Mehrere Ausgänge mit ; oder Zeilenumbruch trennen': 'Separate several outputs with ; or a line break',
      'z. B. Y = (A AND B) OR NOT C   oder   S = A ^ B ^ Cin; Cout = (A & B) | (Cin & (A ^ B))': 'e.g. Y = (A AND B) OR NOT C   or   S = A ^ B ^ Cin; Cout = (A & B) | (Cin & (A ^ B))',
      'Operatoren einfügen:': 'Insert operator:', '→ Implikation (->)': '→ Implication (->)', '↔ Äquivalenz (<->)': '↔ Equivalence (<->)',
      "' (Negationsstrich)": "' (prime)", '( ) Klammern': '( ) Parentheses', 'Syntax:': 'Syntax:', 'Negation / Invertierung': 'Negation',
      'Konjunktion (AND)': 'Conjunction (AND)', 'Disjunktion (OR)': 'Disjunction (OR)', 'Antivalenz (XOR)': 'Exclusive or (XOR)',
      'Implikation (¬A ∨ B)': 'Implication (¬A ∨ B)', 'Äquivalenz (XNOR)': 'Equivalence (XNOR)', 'Invertierte Verknüpfungen': 'Inverted operators',
      'Klammer-Priorität': 'Grouping', 'Vorschau:': 'Preview:', 'Gültige Formel': 'Valid formula', 'Platzierung:': 'Placement:',
      'Zur aktuellen Schaltung hinzufügen': 'Add to the current circuit', 'Neue Schaltung (ersetzt die aktuelle)': 'New circuit (replaces the current one)',
      'Erzeugt Schalter, Gatter und LEDs – fertig verdrahtet.': 'Creates switches, gates and LEDs – fully wired.', 'Schaltung erzeugen': 'Build circuit',
      // --- settings ---
      'Einstellungen': 'Settings', 'Farben, Symbole, Bedienung': 'Colors, symbols, controls',
      'Signalfarben (HIGH & LOW):': 'Signal Colors (HIGH & LOW):',
      'Wähle ein abgestimmtes Signal-Paar oder passe HIGH (1) und LOW (0) flüssig individuell an:': 'Choose a tuned signal pair or customize HIGH (1) and LOW (0) smoothly:',
      'Presets (HIGH / LOW):': 'Presets (HIGH / LOW):',
      'Individuelle Farbwahl:': 'Custom Color Picker:',
      'Live & flüssig in Echtzeit': 'Live & fluid in real-time',
      'HIGH (Pegel 1)': 'HIGH (Level 1)',
      'LOW (Pegel 0)': 'LOW (Level 0)',
      'Signalfarbe:': 'Signal color:',
      'Farbe für Signale mit Pegel 1:': 'Color of signals at level 1:', 'Neon-Grün (Standard)': 'Neon green (default)', 'Neon-Grün': 'Neon green',
      'Cyber Grün': 'Cyber Green', 'Cyber Cyan': 'Cyber Cyan', 'Amber Gold': 'Amber Gold', 'Alarm Rot': 'Alert Red',
      'Synthwave': 'Synthwave', 'Blueprint': 'Blueprint', 'Monokai Weiß': 'Pure White', 'Klassisch TTL': 'Classic TTL',
      'Bernstein': 'Amber', 'Rot': 'Red', 'Violett': 'Violet', 'Eigene Farbe wählen': 'Pick a custom color', 'Individuell': 'Custom',
      'Symbol-Norm:': 'Symbol standard:', 'Symbolsatz für alle Gatter:': 'Symbol set for all gates:', 'Historisch DE': 'German classic',
      'Klassische deutsche Symbole.': 'Classic German symbols.', 'IEC Standard': 'IEC standard', 'Rechtecke mit &, ≥1, =1.': 'Rectangles with &, ≥1, =1.',
      'US Standard': 'US standard', 'Geschwungene US-Symbole.': 'Curved US shapes.', 'Bedienung:': 'Controls:',
      'Schalter im Edit-Modus klickbar': 'Switches clickable in edit mode', 'Ein Klick schaltet um – ohne Wechsel in den Sim-Modus.': 'One click toggles – no need to enter sim mode.',
      'Schaltung automatisch im Browser sichern': 'Auto-save the circuit in the browser', 'Die Schaltung bleibt nach dem Neuladen erhalten.': 'The circuit survives a reload.',
      'Leitungsbrücken an Kreuzungen': 'Wire bridges at crossings', 'Messpunkt-Namen einklappen': 'Collapse probe names', 'Anschluss-Markierung an Gattern': 'Pin markers on gates', 'Darstellung der Ein-/Ausgänge: Quadrat, Punkt oder ausgeblendet (beim Überfahren sichtbar).': 'How inputs/outputs are drawn: square, dot or hidden (shown on hover).', 'Quadrat': 'Square', 'Punkt': 'Dot', 'Keine': 'None', 'Lange Messpunkt-Namen auf der Schaltfläche kürzen (…). Aus: vollständiger Name.': 'Shorten long probe names on the canvas (…). Off: full name.', 'Kreuzende Leitungen als Bogen zeichnen. Aus: gerade Kreuzungen.': 'Draw crossing wires as arcs. Off: plain crossings.',
      'Design:': 'Theme:', 'Aussehen der Oberfläche:': 'Look of the interface:', 'Dunkles Schiefergrau, dezenter Kontrast.': 'Dark slate, subtle contrast.',
      'Reines Schwarz, ohne Glow.': 'Pure black, no glow.', 'Retro-Look der 90er, weißes Papier.': '90s retro look, white paper.',
      'Marineblau mit Reißbrett-Raster.': 'Navy blue with a drafting grid.', 'Hell, klare Konturen.': 'Light, crisp outlines.',
      'Änderungen gelten sofort.': 'Changes apply instantly.', 'Auf Standard zurücksetzen': 'Reset to defaults', 'Fertig': 'Done',
      'Interaktion & Bedienung:': 'Interaction & Controls:',
      'Erscheinungsbild & Workbench-Design:': 'Appearance & Workbench Theme:',
      'Wähle dein bevorzugtes CAD-Erscheinungsbild von modernem OLED-Dunkel bis retro Java Swing:': 'Choose your preferred CAD appearance from modern OLED dark to retro Java Swing:',
      'Schnittiges CAD Slate mit dezentem Kontrast.': 'Sleek CAD slate with subtle contrast.',
      'Reines OLED #000000, 2px Kanten, kein Glow.': 'Pure OLED #000000, 2px borders, no glow.',
      'Retro 90s Workbench, 3D-Relief, 0px Kanten, weißes Papier.': 'Retro 90s workbench, 3D relief, 0px radius, white canvas.',
      'Technisches Marineblau mit feinem Reißbrett-Raster.': 'Technical navy blue with drafting grid.',
      'Helles Labor-Design mit klaren Konturen.': 'Bright lab theme with crisp outlines.',
      'Leitungs- & Signalfarben (HIGH-Zustand 1):': 'Wire & Signal Colors (HIGH state 1):',
      'Wähle die Leuchtfarbe für aktive Signale, Leitungen und Glüheffekte:': 'Choose the glow color for active signals, wires and glow effects:',
      'Schaltsymbol-Norm:': 'Gate Symbol Standard:',
      'Darstellung aller Logikgatter nach historischem oder internationalem Standard:': 'Rendering of all logic gates according to historic or international standards:',
      'Klassisch deutsche Symbole mit Halbkreis, Pfeilspitzen und Dreiecken.': 'Classic German symbols with semicircles, arrows and triangles.',
      'Internationale Rechteck-Gatter mit Kennzeichnungen (&, ≥1, =1, 1). Bündige Anschlüsse.': 'International rectangular gates with qualifiers (&, ≥1, =1, 1). Flush connections.',
      'Amerikanische Kurven-Symbole (D-Shape für AND, Curved Shield für OR/XOR).': 'American curved symbols (D-shape for AND, curved shield for OR/XOR).',
      'Schalter & Taster im Edit-Modus direkt schaltbar': 'Toggle switches & buttons directly in Edit mode',
      'Ein Klick (ohne Ziehen) auf Schalter schaltet ihren Zustand sofort um, ohne erst in den Sim-Modus zu wechseln.': 'Clicking a switch toggles its state immediately without needing to switch to Sim mode.',
      'Schaltung automatisch im Browser sichern (localStorage)': 'Auto-save circuit in browser (localStorage)',
      'Behält deine Schaltung beim Schließen oder Neuladen des Browsers automatisch bei.': 'Automatically keeps your circuit when closing or reloading the browser.',
      'Leitungsbrücken bei Kreuzungen (Bögen)': 'Wire crossing bridges (arcs)',
      'Zeigt bei überkreuzenden Leitungen Halbkreis-Bögen an. Deaktiviert für glatte, gerade Kreuzungen ohne Wölbungen (DigitalSimulator / Logisim Stil).': 'Renders semicircular bridge arcs for crossing wires. Disabled for flat perpendicular crossings (DigitalSimulator / Logisim style).',
      'Alle Änderungen werden sofort angewendet und gespeichert.': 'All changes are applied and saved immediately.',
      'Eckpunkte & Routing': 'Waypoints & Routing',
      'Knicke säubern / Begradigen': 'Straighten / clean bends',
      'Wegpunkte zurücksetzen (Auto)': 'Reset waypoints (auto)',
      'Diesen Eckpunkt löschen': 'Delete this waypoint',
      'Ganze Leitung löschen': 'Delete entire wire',
      'Neu verlegen (Auto)': 'Reroute (auto)',
      'Begradigen': 'Straighten',
      'Leitung gelöscht': 'Wire deleted',
      'Leitung begradigt': 'Wire straightened',
      'Überflüssige Knicke entfernen (Begradigen)': 'Remove redundant bends (straighten)',
      'Messpunkt (Probe) an dieser Leitung anbringen': 'Attach probe to this wire',
      'Neue Verbindung ab hier starten': 'Start new connection from here',
      'Wegpunkte zurücksetzen (Auto-Route)': 'Reset waypoints (auto-route)',
      'Schaltung & Gatter sauber anordnen': 'Cleanly auto-layout circuit & gates',
      'Verzögerung (Gatterlaufzeit)': 'Gate delay (ticks)',
      'Startwert (Initial State)': 'Initial value (initial state)',
      'Halbperiode T½ (Ticks)': 'Half-period T½ (ticks)',
      'Eingangsanzahl n (2–8)': 'Number of inputs n (2–8)',
      'XOR-Modus für >2 Eingänge': 'XOR mode for >2 inputs',
      'Ausgang (Y) invertieren (Negation ○)': 'Invert output (Y) (negation ○)',
      'Eingänge invertieren (○):': 'Invert inputs (○):',
      'Zählmodus (Modulus)': 'Count mode (modulus)',
      'Takt-Flankensteuerung': 'Clock edge trigger',
      'Initialer Zustand (Q beim Reset)': 'Initial state (Q on reset)',
      'Kurvenfarbe': 'Waveform color',
      'Hinweis: Im Simulationsmodus sind Bauteilparameter und Topologie gesperrt.': 'Note: In simulation mode, component parameters and topology are locked.',
      'Erzeugt Schalter (Eingänge), DIN-Gatter und LEDs (Ausgänge) mit automatischer Verdrahtung.': 'Creates switches (inputs), DIN gates and LEDs (outputs) with auto-wiring.',
      'In Gatter umwandeln & platzieren': 'Synthesize into gates & place',
      'Wahrheitstabelle (Truth Table)': 'Truth Table',
      'Automatische kombinatorische Analyse der Schaltung': 'Automated combinational circuit analysis',
      'Boolesche Schaltalgebra & Gatter-Synthese': 'Boolean Algebra & Gate Synthesis',
      'Booleschen Term eingeben und automatisch in Gatter-Schaltung umwandeln': 'Enter a Boolean expression and automatically synthesize into logic gates',
      // --- gallery ---
      'Szenarien – von leicht bis komplex': 'Scenarios – from easy to complex', 'Fertige Schaltungen zum Ausprobieren und Weiterbauen': 'Ready-made circuits to try and extend',
      'Szenario suchen…': 'Search scenarios…', 'In neuem Tab öffnen': 'Open in a new tab', 'Leere Arbeitsfläche': 'Empty canvas', 'Bereits geöffnet': 'Open',
      'Einstieg': 'Starter', 'Grundlagen': 'Basics', 'Aufbau': 'Building', 'Fortgeschritten': 'Advanced', 'Meister': 'Master',
      'Ein Schalter, ein Gatter, eine Lampe': 'One switch, one gate, one lamp', 'Mehrere Gatter arbeiten zusammen': 'Several gates work together',
      'Rechnen, Auswählen und erstes Speichern': 'Arithmetic, selection and first memory', 'Takt, Zähler und Schieberegister': 'Clock, counters and shift registers',
      'Rechenwerke und Automaten': 'Arithmetic units and state machines', 'mit Takt': 'clocked',
      // --- help ---
      'Tastenkürzel': 'Shortcuts', 'Alles Wichtige auf einen Blick': 'Everything at a glance', 'Bauen': 'Build', 'Bauteil platzieren': 'Place a part',
      'aus der Palette ziehen oder doppelklicken': 'drag from the palette or double-click', 'Leitung ziehen': 'Draw a wire',
      'von Pin zu Pin ziehen, Klicks setzen Knicke': 'drag from pin to pin, clicks add bends', 'Eingang/Ausgang negieren': 'Negate input/output',
      'Doppelklick auf einen Gatter-Pin': 'double-click a gate pin', 'Messpunkt setzen': 'Add probe', '„Messpunkt“ auf eine Leitung ziehen': 'drag “Probe” onto a wire',
      'Mehrfachauswahl': 'Multi-select', 'Rahmen ziehen oder': 'drag a box or', '+Klick': '+click', 'Kontextmenü': 'Context menu',
      'Rechtsklick auf Bauteil, Leitung oder Fläche': 'right-click a part, a wire or the canvas', 'Anordnen': 'Align',
      'Leitungen neu verlegen': 'Reroute wires', 'Auswahl verschieben': 'Move selection', '(ein Rasterschritt)': '(one grid step)',
      'Anordnen-Optionen': 'Layout options', 'Pfeil neben „Auto-Anordnen“': 'arrow next to “Auto-Align”', 'Ansicht': 'View', 'Zoomen': 'Zoom',
      'Mausrad,': 'mouse wheel,', 'Verschieben': 'Pan', 'halten + ziehen, oder mittlere Maustaste': 'hold + drag, or middle mouse button',
      'Alles einpassen': 'Fit all', 'Szenarien': 'Scenarios', '(im Simulationsmodus)': '(in simulation mode)', 'Einzelschritt': 'Single step',
      'vor,': 'forward,', 'zurück': 'back', 'Bearbeiten': 'Edit', 'Rückgängig / Wiederholen': 'Undo / redo',
      'Kopieren / Einfügen / Duplizieren': 'Copy / paste / duplicate', 'Löschen': 'Delete', 'Wahrheitstabelle / Schaltalgebra': 'Truth table / Boolean synthesis',
      'Tipp: Schalter lassen sich auch im Edit-Modus anklicken.': 'Tip: switches can also be clicked in edit mode.', 'Verstanden': 'Got it',
      // --- keys ---
      'Strg': 'Ctrl', 'Umschalt': 'Shift', 'Entf': 'Del', 'Leertaste': 'Space',
      // --- inspector ---
      'Wähle ein Bauteil oder eine Leitung aus.': 'Select a part or a wire.', 'Bauteil:': 'Part:', 'Referenz': 'Reference', 'Beschriftung': 'Label', 'Startwert': 'Initial value',
      '0 (aus)': '0 (off)', '1 (ein)': '1 (on)', '🗑 Bauteil löschen': '🗑 Delete part', 'Halbperiode (Ticks)': 'Half period (ticks)', 'Halbperiode T½:': 'Half period T½:', 'HIGH-Phase (Ticks)': 'HIGH phase (ticks)', 'LOW-Phase (Ticks)': 'LOW phase (ticks)',
      'Festwert': 'Value', '1 (immer an)': '1 (always on)', '0 (immer aus)': '0 (always off)', 'Verzögerung': 'Delay', 'Verzögerung (Auswahl)': 'Delay (selection)', 'Globale Verzögerung': 'Global delay', 'Alle (Global)': 'All (Global)', 'Puffer (BUFFER)': 'Buffer (BUFFER)', 'Sofort (0 ms)': 'Instant (0 ms)',
      'Ausgang invertieren (○)': 'Invert output (○)', 'Eingänge invertieren (○):': 'Invert inputs (○):', 'Eingänge (2–8)': 'Inputs (2–8)', 'Eingänge (n):': 'Inputs (n):',
      'XOR bei mehr als 2 Eingängen': 'XOR with more than 2 inputs', 'Exklusiv: genau ein Eingang 1': 'Exclusive: exactly one input is 1',
      'Parität: ungerade Anzahl 1': 'Parity: odd number of ones', 'Leuchtfarbe': 'Color', 'Leuchtfarbe:': 'Color:',
      'Grün (#00e676)': 'Green (#00e676)', 'Rot (#ff5252)': 'Red (#ff5252)', 'Gelb (#ffd600)': 'Yellow (#ffd600)', 'Blau (#00b0ff)': 'Blue (#00b0ff)',
      'Grün': 'Green', 'Gelb': 'Yellow', 'Blau': 'Blue', 'Werte 10–15 als A–F': 'Show 10–15 as A–F', 'An (A–F)': 'On (A–F)', 'Aus (dunkel)': 'Off (blank)',
      'Zählmodus': 'Count mode', 'Binär (0–15)': 'Binary (0–15)', 'Taktflanke': 'Clock edge', 'Steigend (↑)': 'Rising (↑)', 'Fallend (↓)': 'Falling (↓)',
      'Pegelgesteuert': 'Level-sensitive', 'Startzustand Q': 'Initial state Q', '0 (rückgesetzt)': '0 (reset)', '1 (gesetzt)': '1 (set)',
      'Typ:': 'Type:', 'Leitung': 'Wire', 'Quelle:': 'From:', 'Ziel:': 'To:', 'Pegel:': 'Level:', 'Verlauf': 'Routing', 'Verlegungsart:': 'Style:',
      'Rechtwinklig': 'Orthogonal', 'Begradigen': 'Straighten', 'Neu verlegen (Auto)': 'Reroute (auto)', 'Tipp:': 'Tip:',
      'Griffe ziehen verschiebt die Leitung. Der': 'Drag the handles to move the wire. The',
      '-Griff oder ein Doppelklick aufs Segment setzt einen Knick. Doppelklick auf einen Griff löscht ihn.': ' handle or a double-click on a segment adds a bend. Double-click a handle to remove it.',
      'Leitung löschen': 'Delete wire', 'Eckpunkt löschen': 'Delete bend', 'Leitung:': 'Wire:', 'Signalpegel:': 'Level:', 'Kanalname': 'Channel name',
      '🗑 Messpunkt entfernen': '🗑 Remove probe', 'Mehrfachauswahl:': 'Selection:',
      'Strg+C/V: kopieren/einfügen · Strg+D: duplizieren · Entf: löschen': 'Ctrl+C/V: copy/paste · Ctrl+D: duplicate · Del: delete',
      // --- part names ---
      'Schalter': 'Switch', 'Taster': 'Button', 'Taktgeber': 'Clock', 'Konstante': 'Constant', 'Eingangspin': 'Input pin', 'Ausgangspin': 'Output pin',
      'NOT-Gatter': 'NOT gate', 'AND-Gatter': 'AND gate',
      'OR-Gatter': 'OR gate', 'NAND-Gatter': 'NAND gate', 'NOR-Gatter': 'NOR gate', 'XOR-Gatter': 'XOR gate', 'XNOR-Gatter': 'XNOR gate',
      'Tri-State-Puffer': 'Tri-state buffer', 'Mehrheitsgatter': 'Majority gate', '7-Segment-Anzeige': '7-segment display',
      'BCD-zu-7-Segment-Decoder': 'BCD to 7-segment decoder', 'SR-Flipflop': 'SR flip-flop', 'D-Flipflop': 'D flip-flop', 'JK-Flipflop': 'JK flip-flop',
      'T-Flipflop': 'T flip-flop', 'D-Latch': 'D latch', 'Volladdierer': 'Full adder', 'Multiplexer 2:1': '2:1 Multiplexer', 'Decoder 2:4': '2:4 Decoder', '4-Bit-Zähler': '4-bit counter', '4-Bit-Schieberegister': '4-bit shift register', 'Eigenes IC': 'Custom IC', 'Messpunkt': 'Probe',
      // --- context menus ---
      'Im Inspector anzeigen': 'Show in inspector', 'Bauteil duplizieren': 'Duplicate part', 'Bauteil löschen': 'Delete part',
      'Links bündig ausrichten': 'Align left', 'Rechts bündig ausrichten': 'Align right', 'Oben bündig ausrichten': 'Align top', 'Unten bündig ausrichten': 'Align bottom',
      'Auswahl duplizieren': 'Duplicate selection', 'Auswahl löschen': 'Delete selection', '📋 Auswahl duplizieren': '📋 Duplicate selection',
      'Hier abzweigen': 'Branch from here', 'Eckpunkt hier hinzufügen': 'Add bend here', 'Arbeitsfläche': 'Canvas',
      'Gatter einfügen:': 'Insert gate:', 'Quellen & Anzeigen:': 'Inputs & displays:', 'Symbol-Norm umschalten:': 'Symbol standard:',
      'Wahrheitstabelle anzeigen': 'Show truth table', 'Boolescher Term / Synthese': 'Boolean synthesis', 'Auf Arbeitsfläche anzeigen': 'Show on canvas',
      'Messpunkt entfernen': 'Remove probe',
      // --- messages ---
      '↶ Rückgängig ausgeführt': '↶ Undone', '↷ Wiederholen ausgeführt': '↷ Redone', 'Wähle mindestens zwei Bauteile aus.': 'Select at least two parts.',
      'Split-Screen aktiv': 'Split screen on',
      'Panel-Layout zurückgesetzt': 'Panel layout reset', 'Einzelansicht aktiv': 'Single view on', '📸 Als PNG exportiert': '📸 Exported as PNG', 'Anordnen geht nur im Edit-Modus (Tab).': 'Aligning only works in edit mode (Tab).',
      'Die Arbeitsfläche ist leer – es gibt nichts anzuordnen.': 'The canvas is empty – nothing to align.', 'Es gibt noch keine Leitungen.': 'There are no wires yet.',
      'Keine Bauteile zum Anordnen vorhanden.': 'No parts to align.', 'Die Datei ist zu groß (maximal 5 MB erlaubt).': 'The file is too large (5 MB max).',
      '📍 Erstelle zuerst eine Leitung oder ziehe den Messpunkt auf eine Leitung.': '📍 Draw a wire first or drop the probe on a wire.',
      '○ Invertierer platziert. Ziehe den Negator auf einen Pin zum Invertieren.': '○ NOT gate placed. Drop the negation on a pin to invert it.',
      '📍 Ziehe den Messpunkt direkt auf eine Leitung.': '📍 Drop the probe directly on a wire.', '○ Invertierer (NOT-Gatter) platziert.': '○ NOT gate placed.',
      'Leitung begradigt': 'Wire straightened', 'Alle Leitungen neu verlegt': 'All wires rerouted',
      'Der Guide erscheint, sobald ein Szenario geladen ist.': 'The guide appears once a scenario is loaded.',
      'Wahrheitstabelle als CSV in die Zwischenablage kopiert!': 'Truth table copied as CSV', 'Wahrheitstabelle als Markdown in die Zwischenablage kopiert!': 'Truth table copied as Markdown',
      'Formel in Zwischenablage kopiert!': 'Formula copied', 'Möchtest du die Schaltung wirklich leeren?': 'Really clear the circuit?',
      'Einstellungen auf Standard zurückgesetzt.': 'Settings reset to defaults.', 'Die Schaltung ist leer.': 'The circuit is empty.',
      'Ungültiges JSON-Schaltungsformat.': 'Invalid circuit file.',
      'Schaltung überschreitet das Sicherheitslimit (max. 5000 Bauteile, 10000 Leitungen).': 'Circuit exceeds the limit (5000 parts, 10000 wires).',
      'Ausdruck zu lang (maximal 20.000 Zeichen erlaubt).': 'Expression too long (20,000 characters max).',
      'Maximale Verschachtelungstiefe überschritten (max. 100 Ebenen).': 'Nesting too deep (100 levels max).',
      'Maximale Auswertungstiefe überschritten (max. 150 Ebenen).': 'Evaluation too deep (150 levels max).',
      'keine Kreuzungen': 'no crossings', 'linksbündig': 'left', 'rechtsbündig': 'right', 'horizontal zentriert': 'centered horizontally',
      'oben bündig': 'top', 'unten bündig': 'bottom', 'vertikal zentriert': 'centered vertically',
      'Pin-Beschriftungen': 'Pin labels'
    };
    Object.assign(I18N_PHRASES_EN, {
      // --- scenarios: titles ---
      'Schalter & Lampe': 'Switch & Lamp', 'Der Inverter (NICHT)': 'The Inverter (NOT)', 'UND: Zwei-Hand-Sicherung': 'AND: Two-Hand Safety',
      'ODER: Die Türklingel': 'OR: The Doorbell', 'XOR: Wechselschaltung im Treppenhaus': 'XOR: Staircase Light', 'Alle Grundgatter im Vergleich': 'All Basic Gates Compared',
      '2:1-Multiplexer (Datenselektor)': '2:1 Multiplexer', 'Mehrheitsentscheid (2 aus 3)': 'Majority Vote (2 of 3)', '2-zu-4-Decoder aus Gattern': '2-to-4 Decoder from Gates',
      '1-Bit-Vergleicher': '1-Bit Comparator', 'Die De-Morgan-Regel': "De Morgan's Law", 'NAND als Universalgatter': 'NAND as Universal Gate',
      'XOR aus vier NAND-Gattern': 'XOR from Four NAND Gates', '1-Bit-Volladdierer': '1-Bit Full Adder', 'Paritätsbit (Fehlererkennung)': 'Parity Bit (Error Detection)',
      '7-Segment-Anzeige von Hand': '7-Segment Display by Hand', '4:1-Multiplexer aus Bausteinen': '4:1 Multiplexer from Modules', 'RS-Speicher (NOR-Latch)': 'SR Latch (NOR)',
      'D-Latch aus NAND-Gattern': 'D Latch from NAND Gates', 'Stromstoßschalter (Taster-Toggle)': 'Push-Button Toggle', 'Frequenzteiler (f/2 und f/4)': 'Frequency Divider (f/2 and f/4)',
      'Schieberegister aus D-Flipflops': 'Shift Register from D Flip-Flops', '4-Bit-Binärzähler': '4-Bit Binary Counter', 'Asynchroner Zähler (JK-Flipflops)': 'Ripple Counter (JK Flip-Flops)',
      'Synchroner 3-Bit-Zähler': 'Synchronous 3-Bit Counter', 'Johnson-Zähler (Lauflicht)': 'Johnson Counter', 'Lauflicht mit Zähler und Decoder': 'Chaser Light with Counter and Decoder',
      'Digitale Ziffer 0–9': 'Digital Digit 0–9', 'Pseudo-Zufall mit Schieberegister (LFSR)': 'Pseudo-Random with Shift Register (LFSR)', 'Ampelsteuerung': 'Traffic Light',
      '4-Bit-Addierer mit Anzeige': '4-Bit Adder with Display', 'Addierer / Subtrahierer (Zweierkomplement)': "Adder / Subtractor (Two's Complement)",
      '4-Bit-Addierer auf Gatterebene': '4-Bit Adder at Gate Level', 'Stoppuhr 00–99': 'Stopwatch 00–99', 'Automat: Erkennung der Folge 1-0-1': 'State Machine: Detecting 1-0-1',
      'Fußgängerampel mit Anforderungstaster': 'Pedestrian Crossing with Request Button',
      'RISC-V-Assembler: R-Typ-ALU (Gatterebene)': 'RISC-V Assembler: R-Type ALU (Gate Level)',
      // --- scenarios: summaries ---
      'Die kleinste Schaltung überhaupt: Ein Schalter gibt 1 oder 0 aus, die Lampe zeigt das Signal an.': 'The smallest circuit of all: a switch outputs 1 or 0, the lamp shows the signal.',
      'Ein NOT-Gatter dreht das Signal um: aus 1 wird 0, aus 0 wird 1.': 'A NOT gate flips the signal: 1 becomes 0, 0 becomes 1.',
      'Eine Presse darf nur laufen, wenn beide Hände am Schalter sind. Das AND-Gatter gibt nur dann 1 aus, wenn alle Eingänge 1 sind.': 'A press may only run with both hands on the switches. The AND gate outputs 1 only if all inputs are 1.',
      'Es klingelt, wenn an der Haustür ODER an der Wohnungstür gedrückt wird. Das OR-Gatter gibt 1 aus, sobald mindestens ein Eingang 1 ist.': 'The bell rings when the front door OR the flat door button is pressed. The OR gate outputs 1 as soon as any input is 1.',
      'Das Licht lässt sich von oben und von unten schalten. XOR gibt 1 aus, wenn die Eingänge verschieden sind.': 'The light can be switched from upstairs and downstairs. XOR outputs 1 when the inputs differ.',
      'Zwei Eingänge, sechs Gatter: So siehst du auf einen Blick, wie sich AND, OR, NAND, NOR, XOR und XNOR unterscheiden.': 'Two inputs, six gates: see at a glance how AND, OR, NAND, NOR, XOR and XNOR differ.',
      'Addiert zwei Bits: XOR liefert die Summe, AND den Übertrag. 1 + 1 ergibt binär 10.': 'Adds two bits: XOR gives the sum, AND the carry. 1 + 1 is binary 10.',
      'Der Select-Eingang entscheidet, welcher der beiden Dateneingänge zum Ausgang durchgeschaltet wird.': 'The select input decides which of the two data inputs reaches the output.',
      'Drei Sensoren stimmen ab. Der Ausgang folgt der Mehrheit – einmal aus Gattern gebaut, einmal als fertiges Mehrheitsgatter.': 'Three sensors vote. The output follows the majority – built from gates and as a ready-made majority gate.',
      'Zwei Adressbits wählen genau eine von vier Leitungen aus – das Grundprinzip jeder Speicheradressierung.': 'Two address bits select exactly one of four lines – the principle behind memory addressing.',
      'Vergleicht zwei Bits und meldet größer, gleich oder kleiner. Genau eine der drei Lampen leuchtet.': 'Compares two bits and reports greater, equal or less. Exactly one of the three lamps is lit.',
      'NICHT (A UND B) ist dasselbe wie (NICHT A) ODER (NICHT B). Beide Wege liefern immer das gleiche Ergebnis.': 'NOT (A AND B) equals (NOT A) OR (NOT B). Both paths always give the same result.',
      'Aus NAND-Gattern allein lassen sich NOT, AND und OR nachbauen – deshalb heißt NAND „universell“.': 'NOT, AND and OR can all be built from NAND gates alone – that is why NAND is called “universal”.',
      'Ein Klassiker der Digitaltechnik: Vier NAND-Gatter ergeben zusammen ein XOR. Die Kontrolllampe zeigt ein echtes XOR-Gatter zum Vergleich.': 'A classic: four NAND gates form an XOR. The check lamp shows a real XOR gate for comparison.',
      'Addiert drei Bits (A, B und den Übertrag von rechts). Aus zwei Halbaddierern und einem OR aufgebaut.': 'Adds three bits (A, B and the carry-in). Built from two half adders and an OR.',
      'Drei XOR-Gatter zählen, ob eine ungerade Anzahl Einsen anliegt. So erkennt man einzelne Übertragungsfehler.': 'Three XOR gates check for an odd number of ones. This detects single transmission errors.',
      'Vier Schalter bilden eine Binärzahl. Der Decoder übersetzt sie in die sieben Segmente a–g.': 'Four switches form a binary number. The decoder turns it into the seven segments a–g.',
      'Drei 2:1-Multiplexer wählen einen von vier Kanälen aus. S0 entscheidet in der ersten Stufe, S1 in der zweiten.': 'Three 2:1 multiplexers select one of four channels. S0 decides in the first stage, S1 in the second.',
      'Zwei über Kreuz verbundene NOR-Gatter merken sich ein Bit: Set schaltet ein, Reset schaltet aus.': 'Two cross-coupled NOR gates remember one bit: Set turns it on, Reset turns it off.',
      'Solange Enable 1 ist, folgt der Ausgang den Daten. Bei Enable 0 bleibt der letzte Wert gespeichert.': 'While Enable is 1 the output follows the data. With Enable 0 the last value is kept.',
      'Jeder Tastendruck schaltet das Licht um: Ein T-Flipflop wechselt bei jeder steigenden Flanke seinen Zustand.': 'Every press toggles the light: a T flip-flop changes state on each rising edge.',
      'Jedes T-Flipflop halbiert die Frequenz. Im Impulsdiagramm unten siehst du die drei Rechtecksignale übereinander.': 'Each T flip-flop halves the frequency. The timing diagram below shows the three square waves.',
      'Mit jedem Takt wandert das Datenbit eine Stufe weiter – aus seriellen Daten werden parallele.': 'With every clock the data bit moves one stage on – serial data becomes parallel.',
      'Der Zählerbaustein zählt mit jeder Taktflanke von 0 bis 15. Enable hält ihn an, Reset setzt ihn auf 0.': 'The counter counts from 0 to 15 on each clock edge. Enable halts it, Reset sets it to 0.',
      'Jedes Flipflop taktet das nächste: ein „Ripple Counter“. Die Bits kippen nacheinander wie umfallende Dominosteine.': 'Each flip-flop clocks the next one. The bits toggle one after another like falling dominoes.',
      'Alle Flipflops hängen am selben Takt. Ein Bit kippt genau dann, wenn alle niedrigeren Bits 1 sind.': 'All flip-flops share one clock. A bit toggles exactly when all lower bits are 1.',
      'Ein Schieberegister, dessen invertierter Ausgang zurück an den Anfang führt. Es füllt sich mit Einsen und leert sich wieder.': 'A shift register whose inverted output feeds its input. It fills with ones and empties again.',
      'Der Zähler liefert eine Adresse, der Decoder schaltet genau die passende Lampe ein – so entsteht ein Lauflicht.': 'The counter provides an address, the decoder lights the matching lamp – a chaser light.',
      'Takt → BCD-Zähler → Decoder → 7-Segment-Anzeige: die Grundschaltung jeder Digitaluhr.': 'Clock → BCD counter → decoder → 7-segment display: the core of every digital clock.',
      'Ein XOR führt zwei Ausgänge des Schieberegisters zurück an den Eingang. Es entsteht eine scheinbar zufällige Bitfolge.': 'An XOR feeds two shift register outputs back to the input. The result is a seemingly random bit sequence.',
      'Zwei Zählerbits bestimmen die Phase: Rot → Rot+Gelb → Grün → Gelb. Drei kleine Gatter erzeugen daraus die Lampensignale.': 'Two counter bits set the phase: red → red+yellow → green → yellow. Three small gates derive the lamp signals.',
      'Vier Volladdierer in Reihe addieren zwei 4-Bit-Zahlen. Die Hex-Anzeigen zeigen A, B und die Summe.': 'Four full adders in a row add two 4-bit numbers. The hex displays show A, B and the sum.',
      'Ein Schalter macht aus dem Addierer einen Subtrahierer: XOR-Gatter invertieren B, und der Übertragseingang addiert die fehlende 1.': 'One switch turns the adder into a subtractor: XOR gates invert B and the carry-in adds the missing 1.',
      'Derselbe Addierer, aber komplett aus 20 Einzelgattern. Ideal, um „Auto-Anordnen“ und das Wandern des Übertrags zu beobachten.': 'The same adder, built from 20 single gates. Ideal for watching “Auto-Align” and the carry rippling through.',
      'Zwei kaskadierte BCD-Zähler: Der Übertrag der Einer gibt die Zehner frei. Jede Stelle hat ihren eigenen Decoder und ihre eigene Anzeige.': 'Two cascaded BCD counters: the carry of the ones enables the tens. Each digit has its own decoder and display.',
      'Ein endlicher Automat mit zwei D-Flipflops merkt sich, wie weit die Bitfolge 1-0-1 schon erkannt ist, und meldet einen Treffer.': 'A state machine with two D flip-flops tracks how much of the sequence 1-0-1 has been seen and signals a match.',
      'Ein RS-Speicher merkt sich den Tastendruck und gibt den Zähler frei. Der Zähler steuert die Phasen und löscht am Ende den Speicher wieder.': 'An SR latch remembers the request and enables the counter. The counter runs the phases and finally clears the latch.',
      'Ein vereinfachter RISC-V-R-Typ-Befehl wird über Opcode- und Funktionsbits gesteuert: Der Decoder wählt ADD, SUB, XOR oder AND, ein gatterbasiertes Rechenwerk berechnet das Ergebnis und Beschriftungs-Pins bilden die CPU-Schnittstelle.': 'A simplified RISC-V R-type instruction is controlled by opcode and function bits: the decoder selects ADD, SUB, XOR or AND, a gate-level ALU computes the result and labeled pins form the CPU interface.',
      // --- scenarios: try it ---
      'Klicke auf den Schalter – die Leitung leuchtet grün, sobald sie eine 1 führt.': 'Click the switch – the wire glows green as soon as it carries a 1.',
      'Ziehe weitere Bauteile aus der Palette links auf die Fläche.': 'Drag more parts from the palette onto the canvas.',
      'Schalte A um und vergleiche die beiden Lampen – sie sind immer gegensätzlich.': 'Toggle A and compare the two lamps – they are always opposite.',
      'Schalte erst eine, dann beide Hände ein.': 'Switch on one hand first, then both.',
      'Öffne „Analyse → Wahrheitstabelle“ (Strg+T) für alle vier Kombinationen.': 'Open “Analysis → Truth Table” (Ctrl+T) for all four combinations.',
      'Halte einen Taster gedrückt – Taster liefern nur während des Klicks eine 1.': 'Hold a button – buttons output 1 only while pressed.',
      'Schalte das Licht unten ein und oben wieder aus.': 'Switch the light on downstairs and off again upstairs.',
      'Probiere alle vier Kombinationen von A und B durch.': 'Try all four combinations of A and B.',
      'Wechsle unter „Norm“ zwischen DIN-, IEC- und ANSI-Symbolen.': 'Switch between DIN, IEC and ANSI symbols under “Symbols”.',
      'Schalte A und B ein: Summe 0, Übertrag 1.': 'Switch on A and B: sum 0, carry 1.',
      'Stelle D0 = 1, D1 = 0 ein und schalte Select um.': 'Set D0 = 1, D1 = 0 and toggle Select.',
      'Schalte zwei beliebige Sensoren ein – beide Lampen müssen gleich reagieren.': 'Switch on any two sensors – both lamps must react alike.',
      'Zähle mit A1 A0 von 00 bis 11 und beobachte, wie die 1 von Y0 nach Y3 wandert.': 'Count A1 A0 from 00 to 11 and watch the 1 move from Y0 to Y3.',
      'Prüfe alle vier Kombinationen – es leuchtet immer genau eine Lampe.': 'Check all four combinations – exactly one lamp is lit each time.',
      'Die Lampe „Gleich?“ bleibt bei jeder Kombination an – das ist der Beweis.': 'The “Equal?” lamp stays on for every combination – that is the proof.',
      'Vergleiche die drei Lampen mit dem, was du von NOT, AND und OR erwartest.': 'Compare the three lamps with what you expect from NOT, AND and OR.',
      'Beide Lampen müssen sich immer gleich verhalten.': 'Both lamps must always behave alike.',
      'Schalte alle drei Eingänge ein: 1 + 1 + 1 = 11 (Summe 1, Übertrag 1).': 'Switch on all three inputs: 1 + 1 + 1 = 11 (sum 1, carry 1).',
      'Kippe ein einzelnes Datenbit – das Paritätsbit wechselt sofort.': 'Flip a single data bit – the parity bit changes at once.',
      'Stelle 1001 ein – die Anzeige zeigt eine 9.': 'Set 1001 – the display shows a 9.',
      'Werte über 9 erscheinen als A, b, C, d, E, F.': 'Values above 9 appear as A, b, C, d, E, F.',
      'Stelle S1 S0 = 10 ein: Jetzt bestimmt allein Kanal 2 den Ausgang.': 'Set S1 S0 = 10: now channel 2 alone drives the output.',
      'Drücke kurz Set – die Lampe bleibt an, auch wenn du loslässt.': 'Tap Set – the lamp stays on even after you let go.',
      'Drücke Reset zum Löschen.': 'Press Reset to clear.',
      'Enable ein, D umschalten: Q folgt.': 'Enable on, toggle D: Q follows.',
      'Enable aus, D umschalten: Q bleibt stehen.': 'Enable off, toggle D: Q holds.',
      'Starte die Simulation und klicke mehrmals auf den Taster.': 'Start the simulation and click the button several times.',
      'Starte die Simulation und beobachte das Impulsdiagramm.': 'Start the simulation and watch the timing diagram.',
      'Starte die Simulation und schalte den Dateneingang zwischendurch um.': 'Start the simulation and toggle the data input now and then.',
      'Schalte Enable aus – der Zähler bleibt stehen.': 'Switch Enable off – the counter stops.',
      'Starte die Simulation und vergleiche Q0, Q1, Q2 im Impulsdiagramm.': 'Start the simulation and compare Q0, Q1, Q2 in the timing diagram.',
      'Starte die Simulation – die Hex-Anzeige zählt 0 bis 7.': 'Start the simulation – the hex display counts 0 to 7.',
      'Starte die Simulation: erst laufen die Lampen an, dann wieder aus.': 'Start the simulation: the lamps light up one by one, then go out again.',
      'Ändere im Inspector die Halbperiode des Taktgebers.': 'Change the half period of the clock in the inspector.',
      'Starte die Simulation.': 'Start the simulation.', 'Halte Reset gedrückt, um auf 0 zurückzuspringen.': 'Hold Reset to jump back to 0.',
      'Schalte „Seed“ aus, sobald die erste 1 im Register ist.': 'Switch “Seed” off once the first 1 is in the register.',
      'Starte die Simulation und beobachte die vier Phasen.': 'Start the simulation and watch the four phases.',
      'Stelle A = 7 und B = 5 ein: Die Summe zeigt C (= 12).': 'Set A = 7 and B = 5: the sum shows C (= 12).',
      'Bei mehr als 15 leuchtet der Übertrag.': 'Above 15 the carry lights up.',
      'Stelle A = 9, B = 3 ein und schalte „Subtrahieren“ ein: Ergebnis 6.': 'Set A = 9, B = 3 and switch “Subtract” on: result 6.',
      'Schalte A0 und B0 ein und verfolge den Übertrag durch die Stufen.': 'Switch on A0 and B0 and follow the carry through the stages.',
      'Starte die Simulation, „Start/Stopp“ hält die Uhr an.': 'Start the simulation; “Start/Stop” halts the clock.',
      'Der Reset-Taster setzt beide Stellen auf 0.': 'The Reset button sets both digits to 0.',
      'Starte die Simulation und schalte X im Rhythmus 1 – 0 – 1.': 'Start the simulation and toggle X in the rhythm 1 – 0 – 1.',
      'Verfolge Q0 und Q1 im Impulsdiagramm.': 'Follow Q0 and Q1 in the timing diagram.',
      'Starte die Simulation – die Autos haben Grün.': 'Start the simulation – the cars have green.',
      'Drücke kurz den Anforderungstaster und beobachte den kompletten Ablauf.': 'Tap the request button and watch the whole sequence.',
      'Stelle die Funktionsbits auf 00 (ADD), 01 (SUB), 10 (XOR) oder 11 (AND) und beobachte die Hex-Anzeige.': 'Set the function bits to 00 (ADD), 01 (SUB), 10 (XOR) or 11 (AND) and watch the hex display.',
      'Schalte „Opcode gültig“ aus: Die Ergebnis-Pins fallen auf 0 und die Zero-Flamme leuchtet.': 'Switch “Opcode valid” off: the result pins drop to 0 and the zero flag lights up.',
      // --- scenarios: tags ---
      'Eingang': 'Input', 'Ausgang': 'Output', 'Überblick': 'Overview', 'Arithmetik': 'Arithmetic', 'Auswahl': 'Selection', 'Abstimmung': 'Voting',
      'Fehlertoleranz': 'Fault tolerance', 'Adressierung': 'Addressing', 'Vergleich': 'Comparison', 'Schaltalgebra': 'Boolean algebra',
      'Datenübertragung': 'Data transfer', 'Anzeige': 'Display', 'Bausteine': 'Modules', 'Speicher': 'Memory', 'Rückkopplung': 'Feedback',
      'Flipflop': 'Flip-flop', 'Flanke': 'Edge', 'Takt': 'Clock', 'Schieben': 'Shifting', 'Zähler': 'Counter', 'Synchron': 'Synchronous',
      'Steuerung': 'Control', 'Zweierkomplement': "Two's complement", 'Groß': 'Large', 'Automat': 'State machine',
      'RISC-V': 'RISC-V', 'Assembler': 'Assembler', 'Gatterebene': 'Gate level',
      'Fokus': 'Focus', 'Noch nicht angeordnet.': 'Not aligned yet.', 'Vorschau': 'Preview', 'Palettenansicht': 'Palette view',
      'Bauteile mit Beschriftung anzeigen': 'Show parts with labels', 'Bauteile als gezeichnete Vorschau anzeigen': 'Show parts as drawn previews',
      'Verzögerung global oder modulspezifisch einstellen': 'Set delay globally or per module type', 'Modultyp für Verzögerung': 'Module type for delay',
      'NOT (Invertierer): Auf Pin zum Invertieren (○), auf Leitung zum Einfügen oder frei platzieren': 'NOT (inverter): drop on a pin to invert (○), on a wire to insert, or place freely',
      'Szenario': 'Scenario', 'Simulation starten': 'Start simulation', 'Aktuelle Simulations-Geschwindigkeit': 'Current simulation speed',
      'HIGH Signalfarbe flüssig wählen': 'Pick HIGH signal color smoothly', 'LOW Signalfarbe flüssig wählen': 'Pick LOW signal color smoothly',
      'Hexadezimalcode': 'Hexadecimal color code', 'Schräge Leitungen erlauben': 'Allow diagonal wires',
      'Diagonale Leitungsführung mit Umschalt-Taste erlauben. Aus: strikt rechtwinklig.': 'Allow diagonal wire routing while holding Shift. Off: strictly orthogonal.',
      'Schaltplan optimieren': 'Optimize schematic',
      'Redundante Gatter & Inverter vereinfachen': 'Simplify redundant gates & inverters',
      'Beim Anordnen Schaltung optimieren': 'Optimize circuit when aligning',
      'Schaltplan optimieren (Teilausdrücke teilen & Negationsblasen ○ nutzen)': 'Optimize schematic (share subexpressions & use pin bubbles ○)',
      'Schaltplan automatisch optimieren': 'Automatically optimize schematic plan',
      'Fasst beim Anordnen und bei der Synthese identische Gatter zusammen, vereinfacht Doppelnegationen und nutzt Negationsblasen (○).': 'Merges identical gates, removes double negations and absorbs inverters into pin bubbles (○) during alignment and synthesis.',
      '✓ Schaltplan ist bereits optimal': '✓ Schematic is already optimal',
      'Oberflächengröße (Schrift & Bedienelemente):': 'UI Scale (Font & Controls):',
      'Menüs, Werkzeugleiste, Palette und Eigenschaften größer oder kleiner darstellen. Die Zeichenfläche bleibt unverändert.': 'Scale menus, toolbar, palette and inspector larger or smaller. The canvas remains unchanged.',
      'Kleiner': 'Smaller', 'Größer': 'Larger', 'Oberflächengröße in Prozent': 'UI scale in percent',
      'Klicken, um den Takt direkt einzugeben (1–60 Hz)': 'Click to type the clock rate directly (1–60 Hz)',
      'Takt in Hz (1–60)': 'Clock rate in Hz (1–60)',
      'Wert 1–60 Hz eingeben (oder z. B. „40 ms“) · Enter übernimmt, Esc bricht ab': 'Enter 1–60 Hz (or e.g. “40 ms”) · Enter applies, Esc cancels',
      'Ungültiger Takt – erlaubt sind 1–60 Hz': 'Invalid clock rate – allowed range is 1–60 Hz'
    });

    /** Labels drawn on the canvas (scenario circuits): exact names first, then word by word. */
    const I18N_LABELS_EN = {
      'Lampe': 'Lamp', 'NICHT A': 'NOT A', 'Hand links': 'Left hand', 'Hand rechts': 'Right hand', 'UND': 'AND', 'ODER': 'OR', 'Presse läuft': 'Press runs',
      'Haustür': 'Front door', 'Wohnungstür': 'Flat door', 'Klingel': 'Bell', 'Schalter unten': 'Switch down', 'Schalter oben': 'Switch up', 'Treppenlicht': 'Stair light',
      'Gleich?': 'Equal?', 'Dauer-1': 'Const 1', 'Licht': 'Light', 'Zählerstand': 'Count', 'Digitalziffer': 'Digit', 'Ziffer': 'Digit', 'System-Takt': 'System clock',
      'Phasenzähler': 'Phase counter', 'Subtrahieren': 'Subtract', 'Ergebnis': 'Result', 'Start/Stopp': 'Start/Stop', 'Einer': 'Ones', 'Zehner': 'Tens',
      'Anforderung': 'Request', 'Treffer': 'Match', 'Setzen': 'Set', 'Rücksetzen': 'Reset', '4-Bit Binärzähler': '4-bit counter', 'Fuß Grün': 'Ped green',
      'Dauer-0': 'Const 0', 'Opcode gültig': 'Opcode valid', 'Funktionsbit 0': 'Function bit 0', 'Funktionsbit 1': 'Function bit 1',
      'R-Typ Funktionsdecoder': 'R-type function decoder', 'Funktion gültig': 'Function valid', 'R-Typ gültig': 'R-type valid',
      'Addierer Bit 0': 'Adder bit 0', 'Addierer Bit 1': 'Adder bit 1', 'Addierer Bit 2': 'Adder bit 2', 'Addierer Bit 3': 'Adder bit 3',
      'XOR Bit 0': 'XOR bit 0', 'XOR Bit 1': 'XOR bit 1', 'XOR Bit 2': 'XOR bit 2', 'XOR Bit 3': 'XOR bit 3',
      'AND Bit 0': 'AND bit 0', 'AND Bit 1': 'AND bit 1', 'AND Bit 2': 'AND bit 2', 'AND Bit 3': 'AND bit 3',
      'ALU Auswahl 0': 'ALU select 0', 'ALU Auswahl 1': 'ALU select 1', 'ALU Auswahl 2': 'ALU select 2', 'ALU Auswahl 3': 'ALU select 3',
      'Funktion 0': 'Function 0', 'Funktion 1': 'Function 1', 'Funktion 2': 'Function 2', 'Funktion 3': 'Function 3',
      'Freigabe Bit 0': 'Enable bit 0', 'Freigabe Bit 1': 'Enable bit 1', 'Freigabe Bit 2': 'Enable bit 2', 'Freigabe Bit 3': 'Enable bit 3',
      'Zero Flag': 'Zero flag', 'Zero': 'Zero', 'Carry': 'Carry', 'Negativ': 'Negative', 'Opcode': 'Opcode'
    };
    const I18N_LABEL_WORDS_EN = [
      [/Volladdierer/g, 'Full adder'], [/Fußgänger/g, 'Pedestrian'], [/Übertrag/g, 'Carry'], [/Summe/g, 'Sum'], [/Eingang/g, 'Input'], [/Ausgang/g, 'Output'],
      [/Daten-In/g, 'Data in'], [/Daten/g, 'Data'], [/Kanal/g, 'Channel'], [/Stufe/g, 'Stage'], [/Taktgeber/g, 'Clock'], [/Takt/g, 'Clock'],
      [/Zähler/g, 'Counter'], [/Schalter/g, 'Switch'], [/Taster/g, 'Button'], [/Lampe/g, 'Lamp'], [/Mehrheit/g, 'Majority'], [/Gatter/g, 'gates'],
      [/Baustein/g, 'module'], [/Speicher/g, 'Latch'], [/Parität \(ungerade\)/g, 'Parity (odd)'], [/Wert/g, 'value'], [/Kontrolle/g, 'Check'],
      [/Vergleich/g, 'Compare'], [/Zustand/g, 'State'], [/Zahl/g, 'Number'], [/\bNICHT\b/g, 'NOT'], [/\bUND\b/g, 'AND'], [/\bODER\b/g, 'OR'],
      [/\baus\b/g, 'from'], [/\bals\b/g, 'as'], [/Rot/g, 'Red'], [/Gelb/g, 'Yellow'], [/Grün/g, 'Green'], [/T-Flipflop/g, 'T flip-flop']
    ];

    const I18N_KEYS_EN = (s) => s.replace(/Strg/g, 'Ctrl').replace(/Umschalt/g, 'Shift').replace(/Entf\b/g, 'Del').replace(/Leertaste/g, 'Space').replace(/Pfeiltasten/g, 'Arrows');
    const I18N_PLURAL = (n, one, many) => `${n} ${Number(n) === 1 ? one : many}`;
    const I18N_PATTERNS_EN = [
      [/^(.+) laden$/, (m, tr) => `Load ${tr(m[1])}`],
      [/^Szenario geladen: (.+)$/, (m, tr) => `Scenario loaded: ${tr(m[1])}`],
      [/^(.+) \((Links|Rechts|aktiv)\)$/, (m, tr) => `${tr(m[1])} (${{ Links: 'left', Rechts: 'right', aktiv: 'active' }[m[2]]})`],
      [/^Schaltung (\d+)$/, (m) => `Circuit ${m[1]}`],
      [/^\((\d+) Kan(?:al|äle) \| (.+) Ticks\)$/, (m) => `(${I18N_PLURAL(m[1], 'channel', 'channels')} | ${m[2]} ticks)`],
      [/^\((\d+) Kan(?:al|äle)\)$/, (m) => `(${I18N_PLURAL(m[1], 'channel', 'channels')})`],
      [/^✓ angeordnet: (\d+)\/(\d+) gerade, (\d+) Kreuzung(?:en)?$/, (m) => `✓ aligned: ${m[1]}/${m[2]} straight, ${I18N_PLURAL(m[3], 'crossing', 'crossings')}`],
      [/^Stufe (\d)( · |: )(.+)$/, (m, tr) => `Level ${m[1]}${m[2]}${tr(m[3])}`],
      [/^Stufe (\d+)$/, (m) => `Level ${m[1]}`],
      [/^STUFE (\d)$/, (m) => `LEVEL ${m[1]}`],
      [/^(\d) · (.+)$/, (m, tr) => `${m[1]} · ${tr(m[2])}`],
      [/^(\d+) von (\d+) erkundet$/, (m) => `${m[1]} of ${m[2]} explored`],
      [/^(\d+) von (\d+)$/, (m) => `${m[1]} of ${m[2]}`],
      [/^Alle \((\d+)\)$/, (m) => `All (${m[1]})`],
      [/^Ausgang: (.+)$/, (m) => `Output: ${m[1]}`],
      [/^Auswahl: (.+)$/, (m, tr) => `Selection: ${tr(m[1])}`],
      [/^(\d+) Bauteil(?:e|\(e\))?, (\d+) Leitung(?:en|\(en\))?$/, (m) => `${I18N_PLURAL(m[1], 'part', 'parts')}, ${I18N_PLURAL(m[2], 'wire', 'wires')}`],
      [/^(\d+) Bauteile?$/, (m) => I18N_PLURAL(m[1], 'part', 'parts')],
      [/^(🗑️ )?Auswahl löschen \((\d+) Elemente?\)$/, (m) => `${m[1] || ''}Delete selection (${I18N_PLURAL(m[2], 'item', 'items')})`],
      [/^✨ (Schaltung|Auswahl) angeordnet(?: · (\d+) Spalten?)? · (\d+)\/(\d+) Leitungen gerade · (?:keine Kreuzungen|(\d+) Kreuzung(?:en)?)$/,
        (m) => `✨ Aligned${m[2] ? ` · ${I18N_PLURAL(m[2], 'column', 'columns')}` : ''} · ${m[3]}/${m[4]} wires straight · ${m[5] ? I18N_PLURAL(m[5], 'crossing', 'crossings') : 'no crossings'}`],
      [/^Leitungen neu verlegt · (\d+)\/(\d+) gerade · (?:keine Kreuzungen|(\d+) Kreuzung(?:en)?)$/,
        (m) => `Wires rerouted · ${m[1]}/${m[2]} straight · ${m[3] ? I18N_PLURAL(m[3], 'crossing', 'crossings') : 'no crossings'}`],
      [/^➕ Neuer Tab "(.*)" erstellt$/, (m, tr) => `➕ New tab "${tr(m[1])}"`],
      [/^Tab "(.*)" geschlossen$/, (m, tr) => `Tab "${tr(m[1])}" closed`],
      [/^Oberflächengröße: (\d+) %$/, (m) => `UI scale: ${m[1]} %`],
      [/^🗑️ Schaltung "(.*)" geleert$/, (m, tr) => `🗑️ "${tr(m[1])}" cleared`],
      [/^💾 Schaltung "(.*)" als JSON gespeichert!$/, (m, tr) => `💾 "${tr(m[1])}" saved as JSON`],
      [/^📂 Schaltung "(.*)" erfolgreich geladen!$/, (m) => `📂 "${m[1]}" loaded`],
      [/^✓ Schaltung erzeugt: (\d+) Ausgang\/Ausgänge$/, (m) => `✓ Circuit built: ${I18N_PLURAL(m[1], 'output', 'outputs')}`],
      [/^(\d+) Bauteile (.*) ausgerichtet$/, (m, tr) => `${m[1]} parts aligned ${tr(m[2])}`],
      [/^○ (Ausgang|Eingang) (.*?) ?von (.*) (negiert \(○\)|normal)$/, (m) => `○ ${m[1] === 'Ausgang' ? 'Output' : 'Input'} ${m[2] ? m[2] + ' ' : ''}of ${m[3]} ${m[4] === 'normal' ? 'normal' : 'negated (○)'}`],
      [/^Viewport auf (X: .*) zentriert$/, (m) => `Centered on ${m[1]}`],
      [/^Eingänge live geschaltet: (.*)$/, (m) => `Inputs set: ${m[1]}`],
      [/^Leitungsbrücken (aktiviert|deaktiviert)$/, (m) => `Wire bridges ${m[1] === 'aktiviert' ? 'on' : 'off'}`],
      [/^Schräge Leitungen (erlaubt|deaktiviert)$/, (m) => `Diagonal wires ${m[1] === 'erlaubt' ? 'on' : 'off'}`],
      [/^Gatterverzögerungs-Anzeige (aktiviert|deaktiviert)$/, (m) => `Gate delay display ${m[1] === 'aktiviert' ? 'on' : 'off'}`],
      [/^Schaltplan-Optimierung (aktiviert|deaktiviert)$/, (m) => `Schematic optimization ${m[1] === 'aktiviert' ? 'on' : 'off'}`],
      [/^⚡ Schaltplan optimiert: (\d+) Gatter eingespart, (\d+) Inverter absorbiert, (\d+) Pins entwirrt$/, (m) => `⚡ Schematic optimized: ${I18N_PLURAL(m[1], 'gate', 'gates')} saved, ${I18N_PLURAL(m[2], 'inverter', 'inverters')} absorbed, ${I18N_PLURAL(m[3], 'pin', 'pins')} untangled`],
      [/^Schalter im Edit-Modus (klickbar|nur verschiebbar)$/, (m) => `Switches in edit mode: ${m[1] === 'klickbar' ? 'clickable' : 'move only'}`],
      [/^Fehler beim Laden der JSON-Datei: (.*)$/, (m, tr) => `Could not load the JSON file: ${tr(m[1])}`],
      [/^Synthese-Fehler: (.*)$/, (m, tr) => `Synthesis error: ${tr(m[1])}`],
      [/^Fehler beim PNG-Export: (.*)$/, (m) => `PNG export failed: ${m[1]}`],
      [/^Unerwartetes Zeichen '(.*)', '(.*)' erwartet\.$/, (m) => `Unexpected '${m[1]}', expected '${m[2]}'.`],
      [/^Syntaxfehler bei '(.*)': Variable oder Ausdruck erwartet\.$/, (m) => `Syntax error at '${m[1]}': variable or expression expected.`],
      [/^Messpunkt: (.*)$/, (m) => `Probe: ${m[1]}`],
      [/^Umschalten auf ([01])$/, (m) => `Set to ${m[1]}`],
      [/^(○ )?Eingang (\S+) negieren$/, (m) => `${m[1] || ''}Negate input ${m[2]}`],
      [/^Modus: Zu (.*)$/, (m, tr) => `Mode: switch to ${tr(m[1])}`],
      [/^Verlegungsart: Zu (.*)$/, (m, tr) => `Style: switch to ${tr(m[1]).toLowerCase()}`],
      [/^(\d+) manuell$/, (m) => `${m[1]} manual`],
      [/^Gültige Formel \((\d+) Gleichung(?:en)?\)$/, (m) => `Valid formula (${I18N_PLURAL(m[1], 'equation', 'equations')})`],
      [/^Die Schaltung besitzt (\d+) Eingänge\. Zur Vermeidung von Performanceproblemen werden die ersten (\d+) Eingänge \((\d+) Zeilen\) analysiert\.$/, (m) => `The circuit has ${m[1]} inputs. To avoid performance issues, the first ${m[2]} inputs (${m[3]} rows) are analyzed.`],
      [/^Erweitern auf (\d+) Eingänge \((\d+) Zeilen\)$/, (m) => `Expand to ${m[1]} inputs (${m[2]} rows)`],
      [/^(\d+) Kanäle$/, (m) => I18N_PLURAL(m[1], 'channel', 'channels')],
      [/^Eingang (\d+) \((.+)\)$/, (m) => `Input ${m[1]} (${m[2]})`],
      [/^Ausgang (\d+) \((.+)\)$/, (m) => `Output ${m[1]} (${m[2]})`],
      // "Text (Strg+Z)" → translated text + translated key names
      [/^(.+) \(((?:Strg|Umschalt|Alt|Entf|Leertaste|Delete|Tab|[A-Z?]|F\d)(?:\+[^()]+)?)\)$/, (m, tr) => `${tr(m[1])} (${I18N_KEYS_EN(m[2])})`],
      [/^(?:Strg|Umschalt|Entf|Leertaste)(?:\+.+)?$/, (m) => I18N_KEYS_EN(m[0])],
      // language-neutral texts: identifiers, numbers with units, coordinates, formulas
      [/^[A-Z0-9_\->→:·'\/+ .,()&|!^=<>≥½○⊕∧∨¬↔≡*~-]+$/, (m) => m[0]],
      [/^[+-]?[\d.,]+ ?(?:Hz(?: \(\d+ ms\))?|ms|px|px\/T|Ticks?|Pins?|T|%)$/, (m) => m[0]],
      [/^(\d+) Ticks? \((\d+ ms)\)$/, (m) => `${m[1]} ${m[1] === '1' ? 'tick' : 'ticks'} (${m[2]})`],
      [/^(?:Playhead: t = \d+ \| )?Zeitrahmen: (\d+\.\.\d+) \((\d+) Ticks?\)(?: \| Klammern: t = (\d+\.\.\d+) \((.+)\))?$/, (m) => {
        const playPrefix = m[0].startsWith('Playhead:') ? m[0].split(' | ')[0] + ' | ' : '';
        const loopSuffix = m[3] ? ` | Loop: t = ${m[3]} (${m[4]})` : '';
        return `${playPrefix}Window: ${m[1]} (${m[2]} ${m[2] === '1' ? 'tick' : 'ticks'})${loopSuffix}`;
      }],
      [/^Global verwenden \((.+)\)$/, (m, tr) => `Use global (${tr(m[1])})`],
      [/^[XY][:=] ?-?\d+.*$/, (m) => m[0]],
      [/[∧∨¬⊕]|^\(.*·.*\)$/, (m) => m.input],
      // comma separated list of known names
      [/^([^,]+)(?:, [^,]+)+$/, (m, tr) => m[0].split(', ').map(tr).join(', ')]
    ];

    /**
     * Phrase layer of the translation engine. German is the source language of the UI;
     * every text that has no `data-i18n` key (dynamic panels, menus, messages, scenario
     * texts) is translated here by its German wording or by a pattern.
     */
    I18N.missing = new Set();
    I18N.phrase = function (text) {
      if (this.currentLang !== 'en' || typeof text !== 'string') return text;
      const core = text.trim();
      if (!core || !/[A-Za-zÄÖÜäöü]/.test(core)) return text;
      let out = Object.prototype.hasOwnProperty.call(I18N_PHRASES_EN, core) ? I18N_PHRASES_EN[core] : undefined;
      if (out === undefined) {
        for (let i = 0; i < I18N_PATTERNS_EN.length; i++) {
          const m = core.match(I18N_PATTERNS_EN[i][0]);
          if (m) { out = I18N_PATTERNS_EN[i][1](m, (x) => I18N.phrase(x)); break; }
        }
      }
      if (out === undefined) {
        if (this.missing.size < 500) this.missing.add(core);
        return text;
      }
      return text.replace(core, () => out);
    };

    /** Translates a label that is drawn on the canvas (scenario circuits). */
    I18N.label = function (text) {
      if (this.currentLang !== 'en' || typeof text !== 'string' || !text) return text;
      if (Object.prototype.hasOwnProperty.call(I18N_LABELS_EN, text)) return I18N_LABELS_EN[text];
      if (Object.prototype.hasOwnProperty.call(I18N_PHRASES_EN, text)) return I18N_PHRASES_EN[text];
      let out = text;
      for (const [re, en] of I18N_LABEL_WORDS_EN) out = out.replace(re, en);
      return out;
    };

    /** Keeps the whole document (also content created later) in the active language. */
    I18N.dom = {
      originals: new WeakMap(),   // text node -> German source
      attrOriginals: new WeakMap(),
      observer: null,
      busy: false,
      ATTRS: ['title', 'placeholder', 'aria-label'],
      skip(el) {
        if (!el || el.nodeType !== 1) return false;
        const tag = el.tagName;
        return tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CANVAS'
          || el.hasAttribute('data-i18n') || el.hasAttribute('data-no-i18n');
      },
      textNode(node) {
        const parent = node.parentElement;
        if (!parent || this.skip(parent) || (parent.closest && parent.closest('[data-no-i18n]'))) return;
        const known = this.originals.get(node);
        // the app wrote a new (German) text into this node
        if (!known || (node.nodeValue !== known.shown && node.nodeValue !== known.source)) {
          this.originals.set(node, { source: node.nodeValue, shown: node.nodeValue });
        }
        const rec = this.originals.get(node);
        const want = I18N.phrase(rec.source);
        if (node.nodeValue !== want) node.nodeValue = want;
        rec.shown = want;
      },
      attrs(el) {
        if (this.skip(el) && !el.hasAttribute('data-i18n')) return;
        let rec = this.attrOriginals.get(el);
        for (const name of this.ATTRS) {
          if (!el.hasAttribute(name)) continue;
          if (name === 'title' && el.hasAttribute('data-i18n-title')) continue;
          if (name === 'placeholder' && el.hasAttribute('data-i18n-placeholder')) continue;
          const cur = el.getAttribute(name);
          if (!rec) { rec = {}; this.attrOriginals.set(el, rec); }
          if (!rec[name] || (cur !== rec[name].shown && cur !== rec[name].source)) rec[name] = { source: cur, shown: cur };
          const want = I18N.phrase(rec[name].source);
          if (cur !== want) el.setAttribute(name, want);
          rec[name].shown = want;
        }
      },
      walk(root) {
        if (!root) return;
        if (root.nodeType === 3) { this.textNode(root); return; }
        if (root.nodeType !== 1 || root.tagName === 'SCRIPT' || root.tagName === 'STYLE') return;
        this.attrs(root);
        const walker = document.createTreeWalker(root, 5 /* elements + text */);
        let n = walker.nextNode();
        while (n) {
          if (n.nodeType === 3) this.textNode(n); else this.attrs(n);
          n = walker.nextNode();
        }
      },
      refresh() {
        if (typeof document === 'undefined' || !document.body || typeof document.createTreeWalker !== 'function') return;
        this.busy = true;
        try { this.walk(document.body); } finally { this.busy = false; }
        if (!this.observer && typeof MutationObserver !== 'undefined') {
          this.observer = new MutationObserver((list) => {
            if (this.busy) return;
            this.busy = true;
            try {
              for (const mu of list) {
                if (mu.type === 'characterData') this.textNode(mu.target);
                else if (mu.type === 'attributes') this.attrs(mu.target);
                else mu.addedNodes.forEach(node => this.walk(node));
              }
            } finally { this.busy = false; }
          });
          this.observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: this.ATTRS });
        }
      }
    };

    const SIGNAL_COLOR_PRESETS = [
      { id: 'cyber_green',   name: 'Cyber Grün',    nameEn: 'Cyber Green',   high: '#00ff66', low: '#38465c', highGlow: 'rgba(0, 255, 102, 0.7)' },
      { id: 'electric_cyan', name: 'Cyber Cyan',    nameEn: 'Cyber Cyan',    high: '#00e5ff', low: '#38465c', highGlow: 'rgba(0, 229, 255, 0.7)' },
      { id: 'amber_gold',    name: 'Bernstein',     nameEn: 'Amber Gold',    high: '#ffb300', low: '#38465c', highGlow: 'rgba(255, 179, 0, 0.7)' },
      { id: 'alert_red',     name: 'Alarm Rot',     nameEn: 'Alert Red',     high: '#ff1744', low: '#38465c', highGlow: 'rgba(255, 23, 68, 0.7)' },
      { id: 'synth_purple',  name: 'Synthwave',     nameEn: 'Synthwave',     high: '#e040fb', low: '#38465c', highGlow: 'rgba(224, 64, 251, 0.7)' },
      { id: 'blueprint_sky', name: 'Blueprint',     nameEn: 'Blueprint',     high: '#38bdf8', low: '#1e3a5f', highGlow: 'rgba(56, 189, 248, 0.7)' },
      { id: 'pure_white',    name: 'Monokai Weiß',  nameEn: 'Pure White',    high: '#ffffff', low: '#38465c', highGlow: 'rgba(255, 255, 255, 0.7)' },
      { id: 'classic_ttl',   name: 'Klassisch TTL',  nameEn: 'Classic TTL',   high: '#00e676', low: '#475569', highGlow: 'rgba(0, 230, 118, 0.65)' }
    ];

    const GRID_SIZE = 20;
    const PANEL_DOCK_SIDES = ['left', 'right', 'float'];
    const PANEL_DOCK_ZONE_PX = 110;
    const PANEL_DRAG_THRESHOLD_PX = 4;
    const ANALYZER_MIN_HEIGHT_PX = 95;
    const ANALYZER_COLLAPSE_DRAG_PX = 70;

    const SYMBOL_STANDARDS = {
      DIN_40700: 'DIN 40700 (Deutsch)',
      DIN_EN_60617: 'DIN EN 60617 (IEC)',
      ANSI: 'ANSI / IEEE 91 (US)'
    };

    const GATE_RENDER_METRICS = {
      bubbleRadius: 3.6,
      bubbleDiameter: 7.2,
      pinBoxSize: 6
    };

    const PIN_MARKER_STYLES = ['square', 'dot', 'none'];

    const GATE_PIN_STUB = 0;

    // ---- Eigene Module: stored per browser in localStorage ----
    const CUSTOM_MODULES_KEY = 'logicsim_custom_modules';
    const CUSTOM_MODULE_LIMIT = 60;
    const CUSTOM_MODULE_MAX_PARTS = 300;

    // ---- Schnellzugriff: user-defined order of the right quick palette ----
    const QUICK_PALETTE_KEY = 'logicsim_quick_palette';
    const QUICK_PALETTE_LIMIT = 24;
    const QUICK_PALETTE_DEFAULT = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'INPUT_PIN', 'OUTPUT_PIN'];
    const PALETTE_ITEM_CONTROLS = '.palette-module-del, .quick-item-remove, .library-quick-toggle';
    const QUICK_PALETTE_IEC_TYPES = new Set(['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR', 'BUFFER', 'TRI_STATE', 'MAJORITY']);

    /** Keeps only well-formed, unique palette type names (also for data read back from localStorage). */
    function sanitizeQuickPaletteTypes(list) {
      if (!Array.isArray(list)) return null;
      const out = [];
      for (const entry of list) {
        if (typeof entry !== 'string') continue;
        if (!/^[A-Z][A-Z0-9_]{0,39}$/.test(entry) && !/^MODULE:[A-Za-z0-9_-]{1,80}$/.test(entry)) continue;
        if (out.includes(entry)) continue;
        out.push(entry);
        if (out.length >= QUICK_PALETTE_LIMIT) break;
      }
      return out;
    }
    const CUSTOM_MODULE_TYPES = [
      'SWITCH', 'BUTTON', 'CLOCK', 'CONST', 'NOT', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR', 'BUFFER',
      'TRI_STATE', 'MAJORITY', 'LED', 'SEVEN_SEG', 'BCD_DEC', 'HEX_DISPLAY', 'FULL_ADDER', 'MUX', 'DECODER',
      'COUNTER', 'SHIFT_REG', 'SR_FF', 'D_FF', 'JK_FF', 'T_FF', 'D_LATCH', 'CUSTOM_IC'
    ];

    /** Accepts only well-formed module data (also used for data read back from localStorage). */
    function sanitizeCustomModule(m) {
      if (!m || typeof m !== 'object') return null;
      if (typeof m.id !== 'string' || !/^mod_[a-z0-9]{4,30}$/i.test(m.id)) return null;
      const name = String(m.name || 'Modul').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 40) || 'Modul';
      const num = (v) => (Number.isFinite(Number(v)) ? Math.max(-100000, Math.min(100000, Number(v))) : NaN);
      const snapCoord = (v) => {
        const parsed = num(v);
        return Number.isFinite(parsed) ? Math.round(parsed / GRID_SIZE) * GRID_SIZE : 0;
      };
      const kind = m.kind === 'ic' ? 'ic' : 'macro';

      if (kind === 'ic') {
        const sub = (m.subcircuit && typeof m.subcircuit === 'object') ? m.subcircuit : {};
        const rawSubComps = Array.isArray(sub.components) ? sub.components.slice(0, CUSTOM_MODULE_MAX_PARTS) : [];
        const subComps = [];
        for (const c of rawSubComps) {
          if (!c || typeof c !== 'object') continue;
          subComps.push({
            type: CUSTOM_MODULE_TYPES.includes(c.type) ? c.type : 'BUFFER',
            dx: snapCoord(c.dx ?? 0),
            dy: snapCoord(c.dy ?? 0),
            params: sanitizeParams(c.params)
          });
        }
        const rawInputs = Array.isArray(m.inputs) ? m.inputs.slice(0, 64) : [];
        const inputs = rawInputs.length > 0 ? rawInputs.map((p, i) => ({
          name: String(p?.name || `IN${i}`).replace(/[\u0000-\u001f]/g, '').slice(0, 16),
          targets: (Array.isArray(p?.targets) ? p.targets.slice(0, 64) : [{
            targetCompIdx: p?.targetCompIdx ?? 0,
            targetPin: p?.targetPin ?? 0
          }]).map(t => ({
            targetCompIdx: Math.max(0, Math.trunc(Number(t?.targetCompIdx) || 0)),
            targetPin: Math.max(0, Math.trunc(Number(t?.targetPin) || 0))
          }))
        })) : [{ name: 'IN', targets: [{ targetCompIdx: 0, targetPin: 0 }] }];
        const rawOutputs = Array.isArray(m.outputs) ? m.outputs.slice(0, 64) : [];
        const outputs = rawOutputs.length > 0 ? rawOutputs.map((p, i) => ({
          name: String(p?.name || `OUT${i}`).replace(/[\u0000-\u001f]/g, '').slice(0, 16),
          sourceCompIdx: Math.max(0, Math.trunc(Number(p?.sourceCompIdx) || 0)),
          sourcePin: Math.max(0, Math.trunc(Number(p?.sourcePin) || 0))
        })) : [{ name: 'OUT', sourceCompIdx: 0, sourcePin: 0 }];
        const rawSubWires = Array.isArray(sub.wires) ? sub.wires.slice(0, CUSTOM_MODULE_MAX_PARTS * 4) : [];
        const subWires = [];
        for (const w of rawSubWires) {
          if (!w || typeof w !== 'object') continue;
          const from = Number(w.from ?? 0), fp = Number(w.fp ?? 0), to = Number(w.to ?? 0), tp = Number(w.tp ?? 0);
          if (![from, fp, to, tp].every(Number.isInteger)) continue;
          if (from < 0 || to < 0 || fp < 0 || tp < 0 || (subComps.length > 0 && (from >= subComps.length || to >= subComps.length))) continue;
          subWires.push({
            from,
            fp,
            to,
            tp,
            wp: (Array.isArray(w.wp) ? w.wp.slice(0, 64) : [])
              .filter(p => p && typeof p === 'object' && Number.isFinite(num(p.dx)) && Number.isFinite(num(p.dy)))
              .map(p => ({ dx: snapCoord(p.dx), dy: snapCoord(p.dy) }))
          });
        }
        return {
          id: m.id,
          name,
          kind: 'ic',
          inputs,
          outputs,
          subcircuit: { components: subComps, wires: subWires },
          components: [{ type: 'CUSTOM_IC', dx: 0, dy: 0, params: { label: name, inputs, outputs, subcircuit: { components: subComps, wires: subWires } } }],
          wires: []
        };
      }

      if (!Array.isArray(m.components) || m.components.length === 0 || m.components.length > CUSTOM_MODULE_MAX_PARTS) return null;
      const components = [];
      for (const c of m.components) {
        if (!c || typeof c !== 'object' || !CUSTOM_MODULE_TYPES.includes(c.type)) return null;
        const dx = num(c.dx), dy = num(c.dy);
        if (!Number.isFinite(dx) || !Number.isFinite(dy)) return null;
        const params = sanitizeParams(c.params);
        components.push({ type: c.type, dx: Math.round(dx / GRID_SIZE) * GRID_SIZE, dy: Math.round(dy / GRID_SIZE) * GRID_SIZE, params });
      }
      const wires = [];
      const wireList = Array.isArray(m.wires) ? m.wires : [];
      for (const w of wireList.slice(0, CUSTOM_MODULE_MAX_PARTS * 4)) {
        if (!w || typeof w !== 'object') continue;
        const from = Number(w.from), to = Number(w.to), fp = Number(w.fp), tp = Number(w.tp);
        if (![from, to, fp, tp].every(Number.isInteger)) continue;
        if (from < 0 || to < 0 || from >= components.length || to >= components.length || fp < 0 || tp < 0) continue;
        const wp = (Array.isArray(w.wp) ? w.wp : [])
          .map(p => ({ dx: num(p && p.dx), dy: num(p && p.dy) }))
          .filter(p => Number.isFinite(p.dx) && Number.isFinite(p.dy))
          .map(p => ({ dx: Math.round(p.dx / GRID_SIZE) * GRID_SIZE, dy: Math.round(p.dy / GRID_SIZE) * GRID_SIZE }));
        wires.push({ from, fp, to, tp, wp });
      }
      return { id: m.id, name, kind: 'macro', components, wires };
    }

    const GATE_IEC_SYMBOLS = {
      NOT: '1',
      BUFFER: '1',
      TRI_STATE: '1',
      MAJORITY: '≥2',
      AND: '&',
      OR: '≥1',
      NAND: '&',
      NOR: '≥1',
      XOR: '=1',
      XNOR: '=1'
    };

    const ONLY_GATE_TYPES = { NOT: 1, BUFFER: 1, TRI_STATE: 1, MAJORITY: 1, AND: 1, OR: 1, NAND: 1, NOR: 1, XOR: 1, XNOR: 1 };
    const GATE_DELAY_TYPES = {
      NOT: 1, BUFFER: 1, TRI_STATE: 1, MAJORITY: 1, AND: 1, OR: 1, NAND: 1, NOR: 1, XOR: 1, XNOR: 1,
      FULL_ADDER: 1, MUX: 1, DECODER: 1, BCD_DEC: 1, COMPARATOR: 1,
      SR_FF: 1, D_FF: 1, JK_FF: 1, T_FF: 1, D_LATCH: 1, COUNTER: 1, SHIFT_REG: 1, CUSTOM_IC: 1
    };
    const GATE_DELAY_MIN = 0;

    const REFERENCE_PREFIXES = {
      SWITCH: 'SW', BUTTON: 'BTN', CLOCK: 'CLK', CONST: 'PWR', INPUT_PIN: 'IN', OUTPUT_PIN: 'OUT', PROBE: 'TP',
      LED: 'D', LED_MATRIX: 'D', SEVEN_SEGMENT: 'DS', DISPLAY: 'DS',
      CUSTOM_IC: 'U',       FULL_ADDER: 'U', HALF_ADDER: 'U', MUX: 'U', DEMUX: 'U', COMPARATOR: 'U',
      COUNTER: 'U', SHIFT_REG: 'U', D_FF: 'U', JK_FF: 'U', T_FF: 'U', RS_FF: 'U',
      NOT: 'U', BUFFER: 'U', TRI_STATE: 'U', MAJORITY: 'U', AND: 'U', OR: 'U',
      NAND: 'U', NOR: 'U', XOR: 'U', XNOR: 'U'
    };

    function referencePrefixForType(type) {
      return REFERENCE_PREFIXES[type] || 'U';
    }
    const GATE_DELAY_MAX = 20;

    function parseGateDelay(val, fallback = 1) {
      if (val === null || val === undefined || val === '') return fallback;
      const n = parseInt(val, 10);
      return Number.isFinite(n) ? Math.max(GATE_DELAY_MIN, Math.min(GATE_DELAY_MAX, n)) : fallback;
    }

    function formatTicksWithHz(ticks, hz = 10) {
      const t = Math.max(0, parseInt(ticks, 10) || 0);
      if (t === 0) return 'Sofort (0 ms)';
      const f = Math.max(1, Math.min(60, parseInt(hz, 10) || 10));
      const ms = Math.round((t * 1000) / f);
      return `${t} ${t === 1 ? 'Tick' : 'Ticks'} (${ms} ms)`;
    }

    function formatDelayWithHz(ticks, hz = 10) {
      return formatTicksWithHz(parseGateDelay(ticks, 1), hz);
    }

    const LED_COLORS = {
      green:  { on: '#00ff66', glow: 'rgba(0, 255, 102, 0.75)', off: '#0d1a12', border: '#00cc44', label: 'Grün' },
      red:    { on: '#ff1744', glow: 'rgba(255, 23, 68, 0.75)',  off: '#1f090c', border: '#d50000', label: 'Rot' },
      yellow: { on: '#ffee00', glow: 'rgba(255, 238, 0, 0.75)',  off: '#1f1904', border: '#ffc400', label: 'Gelb' },
      blue:   { on: '#00b4ff', glow: 'rgba(0, 180, 255, 0.75)',  off: '#061424', border: '#0091ea', label: 'Blau' }
    };

    const PROBE_PALETTE = [
      '#00e676', // Neon Green
      '#00b0ff', // Cyan Blue
      '#ffb300', // Amber Gold
      '#ff4081', // Pink Magenta
      '#b388ff', // Lavender Purple
      '#ff6e40', // Coral Orange
      '#64ffda', // Teal Mint
      '#ffff00'  // Bright Yellow
    ];

    const ICONS = {
      play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
      pause: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
      stepBack: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="19 20 9 12 19 4 19 20"/><rect x="5" y="4" width="3" height="16" rx="0.8"/></svg>',
      stepForward: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 4 15 12 5 20 5 4"/><rect x="16" y="4" width="3" height="16" rx="0.8"/></svg>',
      reset: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
      autoLayout: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9"/><line x1="12" y1="12" x2="12" y2="15"/></svg>',
      autoRoute: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 9v12"/><path d="M18 15a9 9 0 0 0-9-9H6"/></svg>',
      export: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
      import: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
      trash: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
      plus: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
      chevronDown: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
      chevronUp: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
      chevronRight: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
      settings: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
      probe: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a5 5 0 0 0-5 5c0 4 5 13 5 13s5-9 5-13a5 5 0 0 0-5-5z"/><circle cx="12" cy="7" r="2" fill="currentColor"/></svg>',
      copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
      zoom: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
      wrench: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
      wire: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h5l3-6 4 12 3-6h5"/></svg>',
      waypoint: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5" fill="currentColor"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/></svg>',
      check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
      circle: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"/></svg>',
      refresh: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>'
    };

    const TABLER_ICONS = {
      pointer: '<path d="M4 3l7 17l2.5 -7.5l7.5 -2.5z" />',
      grip: '<circle cx="9" cy="5" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="9" cy="19" r="1" /><circle cx="15" cy="5" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="15" cy="19" r="1" />',
      hand: '<path d="M8 13v-7a1.5 1.5 0 0 1 3 0v5" /><path d="M11 11v-5a1.5 1.5 0 0 1 3 0v5" /><path d="M14 11v-3a1.5 1.5 0 0 1 3 0v7" /><path d="M8 12v-2a1.5 1.5 0 0 0 -3 0v7c0 3 2 5 5 5h3c3 0 5-2 5-5v-4a1.5 1.5 0 0 0 -3 0" />',
      wire: '<path d="M3 18h5l3-12h4l3 12h3" /><circle cx="3" cy="18" r="2" /><circle cx="21" cy="18" r="2" />',
      place: '<rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" rx="1" /><path d="M12 1v3M12 20v3M1 12h3M20 12h3" />',
      library: '<rect x="3" y="4" width="7" height="16" rx="1" /><rect x="14" y="4" width="7" height="16" rx="1" /><path d="M6 8h1M17 8h1" />',
      properties: '<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M20 18h0" /><circle cx="16" cy="6" r="2" /><circle cx="8" cy="12" r="2" /><circle cx="18" cy="18" r="2" />',
      route: '<circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M6 8.5v5a4 4 0 0 0 4 4h5.5" />',
      grid: '<rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" />',
      search: '<path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6-6" />',
      zoomIn: '<path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6-6M10 7v6M7 10h6" />',
      zoomOut: '<path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6-6M7 10h6" />',
      fit: '<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4" />',
      undo: '<path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-2" />',
      redo: '<path d="M15 14l5-5-5-5" /><path d="M20 9H10a6 6 0 0 0 0 12h2" />',
      save: '<path d="M6 4h10l4 4v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" /><path d="M8 4v5h7V4M8 20v-6h8v6" />',
      open: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
      export: '<path d="M12 15V3M8 7l4-4 4 4" /><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />',
      print: '<path d="M6 9V4h12v5" /><path d="M6 18H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1" /><path d="M6 14h12v6H6zM18 12h.01" />',
      settings: '<circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.04 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.96 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.04H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.96a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.04-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15.04 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.04A1.7 1.7 0 0 0 20.96 10H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 15z" />',
      keyboard: '<rect x="2" y="5" width="20" height="14" rx="2" /><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M8 16h8" />',
      help: '<circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-.8.6-1.5 1.1-1.5 2.5" /><path d="M12 17h.01" />',
      play: '<path d="M7 4l12 8-12 8z" />',
      pause: '<path d="M8 5v14M16 5v14" />',
      stepBack: '<path d="M18 5v14l-10-7zM6 5v14" />',
      stepForward: '<path d="M6 5v14l10-7zM18 5v14" />',
      reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" />',
      probe: '<path d="M12 3a5 5 0 0 0-5 5c0 4 5 12 5 12s5-8 5-12a5 5 0 0 0-5-5z" /><circle cx="12" cy="8" r="1.5" />',
      label: '<path d="M4 5h9l7 7-7 7H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" /><path d="M8 9h.01" />',
      trash: '<path d="M4 7h16M10 11v6M14 11v6" /><path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3" />',
      copy: '<rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />',
      check: '<path d="M5 12l4 4L19 6" />',
      close: '<path d="M6 6l12 12M18 6L6 18" />',
      plus: '<path d="M12 5v14M5 12h14" />',
      minus: '<path d="M5 12h14" />',
      layers: '<path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5M3 17l9 5 9-5" />',
      chip: '<rect x="6" y="6" width="12" height="12" rx="2" /><rect x="10" y="10" width="4" height="4" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />',
      clock: '<circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />',
      switch: '<path d="M3 12h4M17 8h4M17 16h4" /><circle cx="9" cy="12" r="2" /><circle cx="15" cy="8" r="2" /><circle cx="15" cy="16" r="2" /><path d="M10.8 11l3-2.5M10.8 13l3 2.5" />',
      led: '<path d="M9 15h6v4H9zM12 15V9" /><path d="M8 9a4 4 0 1 1 8 0c0 2-4 6-4 6S8 11 8 9z" />',
      truthTable: '<rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M3 14h18M9 4v16M15 4v16" />',
      panelLeft: '<rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" />',
      panelRight: '<rect x="3" y="4" width="18" height="16" rx="2" /><path d="M15 4v16" />',
      analyzer: '<path d="M3 20h18M5 16v-5M10 16V6M15 16v-8M20 16v-4" />',
      chevronDown: '<path d="M6 9l6 6 6-6" />',
      chevronRight: '<path d="M9 6l6 6-6 6" />',
      bridge: '<path d="M3 17h18M6 17v-4a6 6 0 0 1 12 0v4" /><path d="M9 17v-4a3 3 0 0 1 6 0v4" />',
      magic: '<path d="M4 20l10-10M14 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3zM19 12l.7 2.3L22 15l-2.3.7L19 18l-.7-2.3L16 15l2.3-.7z" />',
      pin: '<path d="M12 17v5" /><path d="M9 3h6l-1 6 3 3v2H7v-2l3-3-1-6z" />',
      text: '<path d="M5 6V4h14v2M12 4v16M9 20h6" />'
    };

    function tablerIcon(name, size, className) {
      const px = Number(size);
      const dimension = Number.isFinite(px) ? Math.max(10, Math.min(32, Math.round(px))) : 16;
      const path = TABLER_ICONS[name] || TABLER_ICONS.pointer;
      const cls = className ? ` class="${escapeHtml(className)}"` : '';
      return `<svg${cls} width="${dimension}" height="${dimension}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
    }

    function hydrateTablerIcons(root) {
      const scope = root && typeof root.querySelectorAll === 'function' ? root : document;
      if (!scope || typeof scope.querySelectorAll !== 'function') return;
      scope.querySelectorAll('[data-tabler-icon]').forEach(node => {
        if (node.dataset && node.dataset.tablerHydrated === '1') return;
        const size = node.dataset ? parseInt(node.dataset.tablerSize || '16', 10) : 16;
        node.innerHTML = tablerIcon(node.dataset ? node.dataset.tablerIcon : '', size);
        if (node.dataset) node.dataset.tablerHydrated = '1';
      });
    }

    function focusPaletteSearch() {
      if (typeof window !== 'undefined' && window.logicSimApp && typeof window.logicSimApp.openMoreGatesDialog === 'function') {
        window.logicSimApp.openMoreGatesDialog();
      }
      const search = document.getElementById('palette-search-input');
      if (search && typeof search.focus === 'function') search.focus();
    }

    const SHORTCUT_DEFINITIONS = [
      { id: 'file.new', default: 'ctrl+n', label: 'menu.file.new', menuId: 'menu-item-new', run: app => app.createNewTab() },
      { id: 'file.open', default: 'ctrl+o', label: 'menu.file.open', menuId: 'menu-item-open', run: app => app.importCircuitJSON() },
      { id: 'file.save', default: 'ctrl+s', label: 'menu.file.save', menuId: 'menu-item-save', run: app => app.exportCircuitJSON() },
      { id: 'edit.undo', default: 'ctrl+z', label: 'menu.edit.undo', menuId: 'menu-item-undo', run: app => app.undo() },
      { id: 'edit.redo', default: 'ctrl+y', label: 'menu.edit.redo', menuId: 'menu-item-redo', run: app => app.redo() },
      { id: 'edit.select_all', default: 'ctrl+a', label: 'menu.edit.select_all', menuId: 'menu-item-select-all', run: app => app.selectAll() },
      { id: 'edit.copy', default: 'ctrl+c', label: 'menu.edit.copy', menuId: 'menu-item-copy', run: app => app.copySelection() },
      { id: 'edit.paste', default: 'ctrl+v', label: 'menu.edit.paste', menuId: 'menu-item-paste', run: app => app.pasteClipboard() },
      { id: 'edit.duplicate', default: 'ctrl+d', label: 'menu.edit.duplicate', menuId: 'menu-item-duplicate', run: app => app.duplicateSelection() },
      { id: 'edit.delete', default: 'delete', label: 'menu.edit.delete', menuId: 'menu-item-delete', mode: 'edit', run: app => app.deleteSelection() },
      { id: 'edit.layout', default: 'a', label: 'menu.edit.layout', menuId: 'menu-item-layout', mode: 'edit', run: app => app.runAlignAction('all') },
      { id: 'edit.reroute', default: 'l', label: 'menu.edit.reroute', menuId: 'menu-item-reroute', mode: 'edit', run: app => app.runAlignAction('wires') },
      { id: 'view.zoom_in', default: '+', label: 'menu.view.zoom_in', menuId: 'menu-item-zoom-in', run: app => app.setZoom(app.renderer.zoom * 1.15) },
      { id: 'view.zoom_out', default: '-', label: 'menu.view.zoom_out', menuId: 'menu-item-zoom-out', run: app => app.setZoom(app.renderer.zoom / 1.15) },
      { id: 'view.zoom_reset', default: '0', label: 'menu.view.zoom_reset', menuId: 'menu-item-zoom-reset', run: app => { app.renderer.panX = 40; app.renderer.panY = 40; app.setZoom(1.0); } },
      { id: 'view.zoom_fit', default: 'f', label: 'menu.view.zoom_fit', menuId: 'menu-item-zoom-fit', run: app => app.runAlignAction('fit') },
      { id: 'view.mode', default: 'tab', label: 'shortcut.view_mode', run: app => app.toggleMode() },
      { id: 'analysis.truth_table', default: 'ctrl+t', label: 'menu.analysis.truth_table', menuId: 'menu-item-truth-table', run: app => app.openTruthTableModal() },
      { id: 'analysis.bool_synth', default: 'ctrl+b', label: 'menu.analysis.bool_synth', menuId: 'menu-item-bool-synth', run: app => app.openBoolSynthModal() },
      { id: 'demos.gallery', default: 'g', label: 'menu.demos.gallery', menuId: 'menu-item-gallery', run: app => app.openScenarioGallery() },
      { id: 'help.shortcuts', default: '?', label: 'menu.help.shortcuts', menuId: 'menu-item-help', run: app => app.showModal('help-modal') },
      { id: 'palette.search', default: '/', label: 'shortcut.palette_search', run: focusPaletteSearch }
    ];

    const SHORTCUT_LOOKUP = Object.create(null);
    SHORTCUT_DEFINITIONS.forEach(def => { SHORTCUT_LOOKUP[def.id] = def; });

    const SHORTCUT_LABELS_DE = {
      ctrl: 'Strg', meta: 'Cmd', alt: 'Alt', shift: 'Umschalt',
      space: 'Leer', escape: 'Esc', delete: 'Entf', backspace: 'Rücktaste', tab: 'Tab',
      enter: 'Eingabe', arrowleft: '←', arrowright: '→', arrowup: '↑', arrowdown: '↓', '+': '+'
    };

    const SHORTCUT_LABELS_EN = {
      ctrl: 'Ctrl', meta: 'Cmd', alt: 'Alt', shift: 'Shift',
      space: 'Space', escape: 'Esc', delete: 'Del', backspace: 'Backspace', tab: 'Tab',
      enter: 'Enter', arrowleft: '←', arrowright: '→', arrowup: '↑', arrowdown: '↓', '+': '+'
    };

    function isValidShortcutBinding(value) {
      return typeof value === 'string' && value.length > 0 && value.length <= 48 && /^[a-z0-9+\-./?]+$/.test(value);
    }

    function normalizeShortcutEvent(e) {
      if (!e || e.key === undefined || e.key === null) return '';
      let key = String(e.key);
      if (key === ' ') key = 'space';
      else key = key.toLowerCase();
      if (!key || key === 'dead' || key === 'process' || key === 'unidentified') return '';
      const parts = [];
      if (e.ctrlKey || e.metaKey) parts.push('ctrl');
      if (e.altKey) parts.push('alt');
      const punctuation = key.length === 1 && !/[a-z0-9]/.test(key);
      if (e.shiftKey && !punctuation) parts.push('shift');
      parts.push(key);
      return parts.join('+');
    }

    function formatShortcut(binding, lang) {
      const labels = lang === 'en' ? SHORTCUT_LABELS_EN : SHORTCUT_LABELS_DE;
      return String(binding || '').split('+').map(part => labels[part] || (part.length === 1 ? part.toUpperCase() : part)).join('+');
    }

    function sanitizeShortcutOverrides(raw) {
      const clean = Object.create(null);
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return clean;
      const used = new Set(SHORTCUT_DEFINITIONS.map(def => def.default));
      SHORTCUT_DEFINITIONS.forEach(def => {
        const value = raw[def.id];
        if (!isValidShortcutBinding(value) || value === def.default || used.has(value)) return;
        clean[def.id] = value;
        used.add(value);
      });
      return clean;
    }

    function buildPdfFromJpegDataUrl(dataUrl, width, height) {
      const base64 = String(dataUrl || '').split(',')[1] || '';
      const pageW = 842;
      const pageH = 595;
      const margin = 28;
      const scale = Math.min((pageW - margin * 2) / width, (pageH - margin * 2) / height);
      const imgW = width * scale;
      const imgH = height * scale;
      const x = (pageW - imgW) / 2;
      const y = (pageH - imgH) / 2;
      const content = `q\n${imgW.toFixed(2)} 0 0 ${imgH.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm\n/Im0 Do\nQ\n`;
      const objects = [
        null,
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`,
        `<< /Length ${content.length} >>\nstream\n${content}endstream`,
        `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${base64.length} >>\nstream\n${base64}\nendstream`
      ];
      let pdf = '%PDF-1.4\n';
      const offsets = [0];
      for (let i = 1; i < objects.length; i += 1) {
        offsets[i] = pdf.length;
        pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
      }
      const xref = pdf.length;
      pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
      for (let i = 1; i < objects.length; i += 1) {
        pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
      }
      pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
      return pdf;
    }

    /**
     * Security & Sanitization Helpers
     */
    function escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function sanitizeParams(rawParams, depth = 0, seen = null) {
      if (!rawParams || typeof rawParams !== 'object' || Array.isArray(rawParams) || depth > 16) return {};
      const visited = seen || new WeakSet();
      if (visited.has(rawParams)) return {};
      visited.add(rawParams);
      const sanitizeValue = (val, d) => {
        if (val === null || typeof val !== 'object') return val;
        if (d > 16) return null;
        if (visited.has(val)) return null;
        if (Array.isArray(val)) {
          visited.add(val);
          const limit = Math.min(val.length, 1000);
          const arr = new Array(limit);
          for (let i = 0; i < limit; i++) arr[i] = sanitizeValue(val[i], d + 1);
          return arr;
        }
        return sanitizeParams(val, d + 1, visited);
      };
      const clean = {};
      const keys = Object.keys(rawParams);
      const keyLimit = Math.min(keys.length, 256);
      for (let i = 0; i < keyLimit; i++) {
        const key = keys[i];
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
        clean[key] = sanitizeValue(rawParams[key], depth + 1);
      }
      return clean;
    }

    /**
     * Attaches smooth press-and-hold & continuous dragging to range sliders (<input type="range">).
     * - Pressing & holding down on the track smoothly steps towards cursor position.
     * - Dragging with pointer capture follows cursor reliably even when mouse leaves element bounds.
     * - Prevents event propagation so parent canvas/window drag handlers never interfere.
     */
    function attachSliderHoldRepeat(slider, onUpdate) {
      if (!slider || slider._holdRepeatAttached) return;
      slider._holdRepeatAttached = true;

      let holdTimeout = null;
      let holdInterval = null;
      let isPointerDown = false;
      let activePointerId = null;
      let targetVal = null;
      let winListenersBound = false;

      const onWinMouseMove = (e) => {
        if (isPointerDown && activePointerId === null) {
          onPointerMove(e);
        }
      };
      const onWinMouseUp = (e) => {
        if (isPointerDown && activePointerId === null) {
          stopHold(e);
        }
      };

      const unbindWinListeners = () => {
        if (winListenersBound && typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
          window.removeEventListener('mousemove', onWinMouseMove);
          window.removeEventListener('mouseup', onWinMouseUp);
          winListenersBound = false;
        }
      };

      const clearHold = () => {
        if (holdTimeout) { clearTimeout(holdTimeout); holdTimeout = null; }
        if (holdInterval) { clearInterval(holdInterval); holdInterval = null; }
        isPointerDown = false;
        activePointerId = null;
        targetVal = null;
        unbindWinListeners();
      };

      const computeRatioFromEvent = (e) => {
        const rect = slider.getBoundingClientRect();
        if (rect.width <= 0) return 0.5;
        const clientX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
        return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      };

      const ratioToSliderVal = (ratio) => {
        const min = parseFloat(slider.min !== '' ? slider.min : '0') || 0;
        const max = parseFloat(slider.max !== '' ? slider.max : '100') || 100;
        const step = parseFloat(slider.step !== '' ? slider.step : '1') || 1;
        const raw = min + ratio * (max - min);
        const snapped = Math.round((raw - min) / step) * step + min;
        return Math.max(min, Math.min(max, snapped));
      };

      const sliderValToRatio = (val) => {
        const min = parseFloat(slider.min !== '' ? slider.min : '0') || 0;
        const max = parseFloat(slider.max !== '' ? slider.max : '100') || 100;
        if (max === min) return 0.5;
        return Math.max(0, Math.min(1, (val - min) / (max - min)));
      };

      const fireSliderEvents = () => {
        if (typeof slider.dispatchEvent === 'function') {
          slider.dispatchEvent(typeof Event === 'function' ? new Event('input', { bubbles: true }) : { type: 'input', target: slider });
          slider.dispatchEvent(typeof Event === 'function' ? new Event('change', { bubbles: true }) : { type: 'change', target: slider });
        }
      };

      const stepSliderTowards = (target) => {
        const curr = parseFloat(slider.value);
        const min = parseFloat(slider.min !== '' ? slider.min : '0') || 0;
        const max = parseFloat(slider.max !== '' ? slider.max : '100') || 100;
        const step = parseFloat(slider.step !== '' ? slider.step : '1') || 1;

        if (Math.abs(curr - target) < step * 0.5) return false;

        let next;
        if (curr < target) {
          next = Math.min(target, curr + step);
        } else {
          next = Math.max(target, curr - step);
        }
        next = Math.max(min, Math.min(max, next));
        if (next !== curr) {
          slider.value = next;
          fireSliderEvents();
          if (typeof onUpdate === 'function') onUpdate(next);
          return true;
        }
        return false;
      };

      const startHold = (e) => {
        if (slider.disabled) return;
        if (e.type === 'mousedown' && isPointerDown) return;
        if (e.type === 'mousedown' && e.button !== 0) return;
        if (e.type === 'pointerdown' && e.button !== 0) return;

        if (typeof e.stopPropagation === 'function') e.stopPropagation();

        isPointerDown = true;
        activePointerId = e.pointerId !== undefined ? e.pointerId : null;
        if (activePointerId !== null && typeof slider.setPointerCapture === 'function') {
          try { slider.setPointerCapture(activePointerId); } catch (_) {}
        } else if (activePointerId === null && !winListenersBound && typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
          window.addEventListener('mousemove', onWinMouseMove);
          window.addEventListener('mouseup', onWinMouseUp);
          winListenersBound = true;
        }

        const ratio = computeRatioFromEvent(e);
        targetVal = ratioToSliderVal(ratio);
        const currVal = parseFloat(slider.value);
        const currRatio = sliderValToRatio(currVal);

        const isNearThumb = Math.abs(ratio - currRatio) < 0.09;

        if (!isNearThumb) {
          stepSliderTowards(targetVal);

          clearTimeout(holdTimeout);
          clearInterval(holdInterval);
          holdTimeout = setTimeout(() => {
            if (!isPointerDown) return;
            holdInterval = setInterval(() => {
              if (!isPointerDown || slider.isConnected === false) {
                clearHold();
                return;
              }
              if (targetVal === null || !stepSliderTowards(targetVal)) {
                clearInterval(holdInterval);
                holdInterval = null;
              }
            }, 40);
          }, 200);
        }
      };

      const onPointerMove = (e) => {
        if (!isPointerDown) return;
        if (holdTimeout) { clearTimeout(holdTimeout); holdTimeout = null; }
        if (holdInterval) { clearInterval(holdInterval); holdInterval = null; }
        if (typeof e.stopPropagation === 'function') e.stopPropagation();
        const ratio = computeRatioFromEvent(e);
        targetVal = ratioToSliderVal(ratio);
        if (parseFloat(slider.value) !== targetVal) {
          slider.value = targetVal;
          fireSliderEvents();
          if (typeof onUpdate === 'function') onUpdate(targetVal);
        }
      };

      const stopHold = (e) => {
        if (!isPointerDown) return;
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        if (activePointerId !== null && typeof slider.releasePointerCapture === 'function') {
          try {
            if (slider.hasPointerCapture(activePointerId)) {
              slider.releasePointerCapture(activePointerId);
            }
          } catch (_) {}
        }
        clearHold();
      };

      slider.addEventListener('pointerdown', startHold);
      slider.addEventListener('pointermove', onPointerMove);
      slider.addEventListener('pointerup', stopHold);
      slider.addEventListener('pointercancel', stopHold);
      slider.addEventListener('lostpointercapture', stopHold);
      slider.addEventListener('mousedown', startHold);
    }


    function getGateSvgForNorm(type, norm) {
      if (norm === 'DIN_EN_60617') {
        switch (type) {
          case 'NOT':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="12" height="18"/><text x="10" y="15" font-size="10" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">1</text><circle cx="19" cy="12" r="2.2" stroke-width="1.8"/></svg>';
          case 'AND':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18"/><text x="12" y="15" font-size="11" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">&amp;</text></svg>';
          case 'OR':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18"/><text x="12" y="15" font-size="9" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">&#8805;1</text></svg>';
          case 'NAND':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="13" height="18"/><text x="9.5" y="15" font-size="10" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">&amp;</text><circle cx="19" cy="12" r="2.2" stroke-width="1.8"/></svg>';
          case 'NOR':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="13" height="18"/><text x="9.5" y="15" font-size="8.5" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">&#8805;1</text><circle cx="19" cy="12" r="2.2" stroke-width="1.8"/></svg>';
          case 'XOR':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18"/><text x="12" y="15" font-size="9.5" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">=1</text></svg>';
          case 'XNOR':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="13" height="18"/><text x="9.5" y="15" font-size="9" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">=1</text><circle cx="19" cy="12" r="2.2" stroke-width="1.8"/></svg>';
          case 'BUFFER':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18"/><text x="12" y="15" font-size="10" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">1</text></svg>';
          case 'TRI_STATE':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18"/><text x="12" y="15" font-size="10" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">1</text><line x1="12" y1="23" x2="12" y2="19"/></svg>';
          case 'MAJORITY':
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18"/><text x="12" y="15" font-size="9" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none" font-weight="bold">&#8805;2</text></svg>';
        }
      }
      switch (type) {
        case 'NOT':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 5 15 12 5 19 5 5"/><circle cx="18" cy="12" r="2.2"/></svg>';
        case 'AND':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5h6a7 7 0 0 1 7 7 7 7 0 0 1-7 7H5z"/></svg>';
        case 'OR':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5c3 3 3 11 0 14 7 0 12-2 16-7-4-5-9-7-16-7z"/></svg>';
        case 'NAND':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h5a6.5 6.5 0 0 1 6.5 6.5A6.5 6.5 0 0 1 9 18H4z"/><circle cx="18" cy="11.5" r="2"/></svg>';
        case 'NOR':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5c2.5 2.5 2.5 10 0 13 6 0 10.5-2 14-6.5C14.5 7 10 5 4 5z"/><circle cx="19.5" cy="11.5" r="2"/></svg>';
        case 'XOR':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 5c2.5 3 2.5 11 0 14"/><path d="M6 5c2.5 3 2.5 11 0 14 6.5 0 11-2 15-7-4-5-8.5-7-15-7z"/></svg>';
        case 'XNOR':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 5c2.5 3 2.5 11 0 14"/><path d="M5 5c2.5 3 2.5 11 0 14 5.5 0 9.5-2 13-7-3.5-5-7.5-7-13-7z"/><circle cx="19.5" cy="12" r="2"/></svg>';
        case 'BUFFER':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 5 18 12 6 19 6 5"/></svg>';
        case 'TRI_STATE':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 5 18 12 6 19 6 5"/><line x1="12" y1="21" x2="12" y2="15.5"/></svg>';
        case 'MAJORITY':
          return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h7a8 8 0 0 1 8 8 8 8 0 0 1-8 8H4z"/><text x="7" y="15" font-size="8" fill="currentColor" stroke="none" font-weight="bold">≥2</text></svg>';
        default:
          return '';
      }
    }

    /**
     * 7-Segment Truth Table for values 0..15
     */
    const BCD_SEGMENT_TABLE = [
      [1, 1, 1, 1, 1, 1, 0], // 0
      [0, 1, 1, 0, 0, 0, 0], // 1
      [1, 1, 0, 1, 1, 0, 1], // 2
      [1, 1, 1, 1, 0, 0, 1], // 3
      [0, 1, 1, 0, 0, 1, 1], // 4
      [1, 0, 1, 1, 0, 1, 1], // 5
      [1, 0, 1, 1, 1, 1, 1], // 6
      [1, 1, 1, 0, 0, 0, 0], // 7
      [1, 1, 1, 1, 1, 1, 1], // 8
      [1, 1, 1, 1, 0, 1, 1], // 9
      [1, 1, 1, 0, 1, 1, 1], // 10 -> A
      [0, 0, 1, 1, 1, 1, 1], // 11 -> b
      [1, 0, 0, 1, 1, 1, 0], // 12 -> C
      [0, 1, 1, 1, 1, 0, 1], // 13 -> d
      [1, 0, 0, 1, 1, 1, 1], // 14 -> E
      [1, 0, 0, 0, 1, 1, 1]  // 15 -> F
    ];

    const HEX_CHARS = ['0','1','2','3','4','5','6','7','8','9','A','b','C','d','E','F'];

    /**
     * O(1) Bit-Packed RingBuffer with 2-Bit Monoid Mipmap Pyramid (Capacity N = 10000 Ticks)
     * Summary monoid values: 1 = pure LOW (0), 2 = pure HIGH (1), 3 = both/transition (glitch-preserving).
     */
    class RingBuffer {
      constructor(capacity = 10000) {
        this.capacity = capacity;
        this.wordCount = Math.max(1, (capacity + 31) >>> 5);
        this.mipCount = Math.max(1, (this.wordCount + 7) >>> 3);
        this._tailMask = (capacity & 31) === 0 ? -1 : ((1 << (capacity & 31)) - 1);
        this.ticks = new Uint32Array(capacity);
        this.channels = new Map(); // probeId -> { words: Uint32Array, mip: Uint8Array }
        this.head = 0;
        this.count = 0;
      }

      _createChannel() {
        const mip = new Uint8Array(this.mipCount);
        mip.fill(1);
        return {
          words: new Uint32Array(this.wordCount),
          mip
        };
      }

      _updateMipBlock(ch, mIdx) {
        const base = mIdx << 3;
        const end = Math.min(this.wordCount, base + 8);
        const lastWord = this.wordCount - 1;
        const tailMask = this._tailMask;
        const words = ch.words;
        let orAll = 0;
        let andAll = -1;
        for (let i = base; i < end; i++) {
          const w = words[i] | 0;
          if (i === lastWord && tailMask !== -1) {
            orAll |= (w & tailMask);
            andAll &= (w | ~tailMask);
          } else {
            orAll |= w;
            andAll &= w;
          }
        }
        ch.mip[mIdx] = orAll === 0 ? 1 : (andAll === -1 ? 2 : 3);
      }

      ensureChannel(probeId) {
        if (!this.channels.has(probeId)) {
          this.channels.set(probeId, this._createChannel());
        }
      }

      removeChannel(probeId) {
        this.channels.delete(probeId);
      }

      record(tickNumber, probeSamples) {
        const writeIdx = this.head;
        this.ticks[writeIdx] = tickNumber;

        if (probeSamples.size > 0 || this.channels.size > 0) {
          const wIdx = writeIdx >>> 5;
          const bitMask = 1 << (writeIdx & 31);
          const clearMask = ~bitMask;
          const mIdx = wIdx >>> 3;

          for (const ch of this.channels.values()) {
            ch.words[wIdx] &= clearMask;
          }
          for (const [probeId, val] of probeSamples) {
            let ch = this.channels.get(probeId);
            if (!ch) {
              ch = this._createChannel();
              this.channels.set(probeId, ch);
            }
            if (val) {
              ch.words[wIdx] |= bitMask;
            }
          }
          for (const ch of this.channels.values()) {
            this._updateMipBlock(ch, mIdx);
          }
        }

        const nextHead = writeIdx + 1;
        this.head = nextHead < this.capacity ? nextHead : 0;
        if (this.count < this.capacity) {
          this.count++;
        }
      }

      getOldestIndex() {
        return (this.head - this.count + this.capacity) % this.capacity;
      }

      getTickAtOffset(offset) {
        const off = Math.trunc(offset);
        if (!(off >= 0 && off < this.count)) return 0;
        const idx = (this.getOldestIndex() + off) % this.capacity;
        return this.ticks[idx];
      }

      getValueAtOffset(probeId, offset) {
        const off = Math.trunc(offset);
        if (!(off >= 0 && off < this.count)) return 0;
        const ch = this.channels.get(probeId);
        if (!ch) return 0;
        const idx = (this.getOldestIndex() + off) % this.capacity;
        return (ch.words[idx >>> 5] >>> (idx & 31)) & 1;
      }

      _scanPhysicalSpan(ch, a, b) {
        const words = ch.words;
        const mip = ch.mip;
        let wA = a >>> 5;
        const wB = b >>> 5;
        const loBit = a & 31;
        const hiBit = b & 31;
        if (wA === wB) {
          const len = hiBit - loBit + 1;
          const mask = len === 32 ? -1 : (((1 << len) - 1) << loBit);
          const masked = words[wA] & mask;
          return masked === 0 ? 1 : (masked === mask ? 2 : 3);
        }
        let summary = 0;
        if (loBit !== 0) {
          const mask = -1 << loBit;
          const masked = words[wA] & mask;
          summary |= masked === 0 ? 1 : (masked === mask ? 2 : 3);
          if (summary === 3) return 3;
          wA++;
        }
        const fullEnd = hiBit === 31 ? wB + 1 : wB;
        while (wA < fullEnd) {
          if ((wA & 7) === 0 && wA + 8 <= fullEnd) {
            summary |= mip[wA >>> 3];
            if (summary === 3) return 3;
            wA += 8;
          } else {
            const w = words[wA] | 0;
            summary |= w === 0 ? 1 : (w === -1 ? 2 : 3);
            if (summary === 3) return 3;
            wA++;
          }
        }
        if (hiBit !== 31) {
          const mask = (1 << (hiBit + 1)) - 1;
          const masked = words[wB] & mask;
          summary |= masked === 0 ? 1 : (masked === mask ? 2 : 3);
        }
        return summary;
      }

      getRangeSummary(probeId, startOffset, endOffset) {
        const s = Math.max(0, Math.trunc(startOffset));
        const e = Math.min(this.count, Math.trunc(endOffset));
        if (!(s < e)) return 0;
        const ch = this.channels.get(probeId);
        if (!ch) return 1;
        const oldest = this.getOldestIndex();
        const physStart = (oldest + s) % this.capacity;
        const spanLen = e - s;
        if (physStart + spanLen <= this.capacity) {
          return this._scanPhysicalSpan(ch, physStart, physStart + spanLen - 1);
        }
        const s1 = this._scanPhysicalSpan(ch, physStart, this.capacity - 1);
        if (s1 === 3) return 3;
        const rem = physStart + spanLen - this.capacity;
        return s1 | this._scanPhysicalSpan(ch, 0, rem - 1);
      }

      clear() {
        this.head = 0;
        this.count = 0;
        for (const ch of this.channels.values()) {
          ch.words.fill(0);
          ch.mip.fill(1);
        }
      }

      rewind() {
        if (this.count <= 0) return;
        this.head = (this.head - 1 + this.capacity) % this.capacity;
        this.count--;
      }
    }

    /**
     * Wire Connection between pins, wires, or points
     */
    class Wire {
      constructor(id, fromCompId, fromPin, toCompId, toPin, waypoints = [], extra = {}) {
        this.id = String(id || 'wire_unknown');
        this._circuit = null;
        this._fromCompId = String(fromCompId || '');
        this._fromPin = Number.isFinite(Number(fromPin)) ? Number(fromPin) : 0;
        this._toCompId = String(toCompId || '');
        this._toPin = Number.isFinite(Number(toPin)) ? Number(toPin) : 0;
        this.level = 0;
        this.waypoints = Array.isArray(waypoints)
          ? waypoints
              .slice(0, 500)
              .filter(p => p && typeof p === 'object' && Number.isFinite(Number(p.x)) && Number.isFinite(Number(p.y)))
              .map(p => ({
                x: Math.round(Math.max(-100000, Math.min(100000, Number(p.x))) / GRID_SIZE) * GRID_SIZE,
                y: Math.round(Math.max(-100000, Math.min(100000, Number(p.y))) / GRID_SIZE) * GRID_SIZE
              }))
          : [];
        this.channelOffset = 0;
        this.autoRouted = false;
        this._preview = false;
        this._fromComp = null;
        this._toComp = null;
        this._fromWire = null;
        this._polyCache = null;

        this._fromWireId = (extra && extra.fromWireId && String(extra.fromWireId) !== this.id) ? String(extra.fromWireId) : null;
        this._toWireId = (extra && extra.toWireId && String(extra.toWireId) !== this.id) ? String(extra.toWireId) : null;
        this.fromPoint = (extra && extra.fromPoint && typeof extra.fromPoint === 'object' && Number.isFinite(Number(extra.fromPoint.x)) && Number.isFinite(Number(extra.fromPoint.y)))
          ? {
              x: Math.round(Math.max(-100000, Math.min(100000, Number(extra.fromPoint.x)))),
              y: Math.round(Math.max(-100000, Math.min(100000, Number(extra.fromPoint.y))))
            }
          : null;
        this.toPoint = (extra && extra.toPoint && typeof extra.toPoint === 'object' && Number.isFinite(Number(extra.toPoint.x)) && Number.isFinite(Number(extra.toPoint.y)))
          ? {
              x: Math.round(Math.max(-100000, Math.min(100000, Number(extra.toPoint.x)))),
              y: Math.round(Math.max(-100000, Math.min(100000, Number(extra.toPoint.y))))
            }
          : null;
        this.style = (extra && extra.style === 'diagonal') ? 'diagonal' : 'orthogonal';
        Wire._linkEpoch = (Wire._linkEpoch + 1) | 0;
      }

      get fromCompId() { return this._fromCompId; }
      set fromCompId(v) {
        const s = String(v || '');
        if (this._fromCompId !== s) {
          this._fromCompId = s;
          Wire._linkEpoch = (Wire._linkEpoch + 1) | 0;
          if (this._circuit) this._circuit._topoVersion++;
        }
      }

      get fromPin() { return this._fromPin; }
      set fromPin(v) {
        const n = Number.isFinite(Number(v)) ? Number(v) : 0;
        if (this._fromPin !== n) {
          this._fromPin = n;
          Wire._linkEpoch = (Wire._linkEpoch + 1) | 0;
          if (this._circuit) this._circuit._topoVersion++;
        }
      }

      get toCompId() { return this._toCompId; }
      set toCompId(v) {
        const s = String(v || '');
        if (this._toCompId !== s) {
          this._toCompId = s;
          Wire._linkEpoch = (Wire._linkEpoch + 1) | 0;
          if (this._circuit) this._circuit._topoVersion++;
        }
      }

      get toPin() { return this._toPin; }
      set toPin(v) {
        const n = Number.isFinite(Number(v)) ? Number(v) : 0;
        if (this._toPin !== n) {
          this._toPin = n;
          Wire._linkEpoch = (Wire._linkEpoch + 1) | 0;
          if (this._circuit) this._circuit._topoVersion++;
        }
      }

      get fromWireId() { return this._fromWireId; }
      set fromWireId(v) {
        const s = (v && String(v) !== this.id) ? String(v) : null;
        if (this._fromWireId !== s) {
          this._fromWireId = s;
          Wire._linkEpoch = (Wire._linkEpoch + 1) | 0;
          if (this._circuit) this._circuit._topoVersion++;
        }
      }

      get toWireId() { return this._toWireId; }
      set toWireId(v) {
        const s = (v && String(v) !== this.id) ? String(v) : null;
        if (this._toWireId !== s) {
          this._toWireId = s;
          Wire._linkEpoch = (Wire._linkEpoch + 1) | 0;
          if (this._circuit) this._circuit._topoVersion++;
        }
      }

      toJSON() {
        const json = {
          id: this.id,
          fromCompId: this.fromCompId,
          fromPin: this.fromPin,
          toCompId: this.toCompId,
          toPin: this.toPin,
          waypoints: this.waypoints
        };
        if (this.autoRouted && this.waypoints.length > 0) json.auto = true;
        if (this.channelOffset) json.channelOffset = this.channelOffset;
        if (this.fromWireId) json.fromWireId = this.fromWireId;
        if (this.toWireId) json.toWireId = this.toWireId;
        if (this.fromPoint) json.fromPoint = this.fromPoint;
        if (this.toPoint) json.toPoint = this.toPoint;
        if (this.style && this.style !== 'orthogonal') json.style = this.style;
        return json;
      }
    }
    Wire._linkEpoch = 1;

    /**
     * Logic Probe (Test Probe / Signal Clip attached to a Wire)
     */
    class Probe {
      constructor(id, wireId, name = 'PRB', color = '#00b0ff', offsetRatio = 0.5, compId = '') {
        this.id = String(id || 'prb_unknown');
        this.wireId = String(wireId || '');
        this.compId = String(compId || '');
        this.name = String(name || 'PRB').slice(0, 50);
        this.color = (typeof color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(color)) ? color : '#00b0ff';
        const numRatio = Number(offsetRatio);
        this.offsetRatio = Number.isFinite(numRatio) ? Math.max(0.05, Math.min(0.95, numRatio)) : 0.5;
      }

      toJSON() {
        const json = {
          id: this.id,
          wireId: this.wireId,
          name: this.name,
          color: this.color,
          offsetRatio: this.offsetRatio
        };
        if (this.compId) json.compId = this.compId;
        return json;
      }
    }

    /**
     * Digital Logic Component
     */
    class Component {
      constructor(id, type, x, y, customParams = {}) {
        this.id = String(id || 'comp_unknown');
        this.type = String(type || 'BUFFER');
        const numX = Number(x);
        const numY = Number(y);
        const safeX = (Number.isFinite(numX) && !Number.isNaN(numX)) ? Math.max(-5000, Math.min(5000, numX)) : 0;
        const safeY = (Number.isFinite(numY) && !Number.isNaN(numY)) ? Math.max(-5000, Math.min(5000, numY)) : 0;
        this.x = Math.round(safeX / GRID_SIZE) * GRID_SIZE;
        this.y = Math.round(safeY / GRID_SIZE) * GRID_SIZE;
        this.width = 80;
        this.height = 80;

        this.inputs = [];
        this.outputs = [];
        this.nextOutputs = [];

        this.params = {};
        this.state = {};

        const cleanParams = sanitizeParams(customParams);
        this._isDelayType = Boolean(GATE_DELAY_TYPES[this.type]);
        this.initDefaults(cleanParams);
        if (this.params && typeof this.params.label === 'string' && this.params.label.length > 120) {
          this.params.label = this.params.label.replace(/[\u0000-\u001f]/g, '').slice(0, 120);
        }
        if (this._isDelayType) {
          if (cleanParams.delay !== undefined && cleanParams.delay !== null) {
            const d = parseInt(cleanParams.delay, 10);
            this.params.delay = Number.isFinite(d) ? Math.max(GATE_DELAY_MIN, Math.min(GATE_DELAY_MAX, d)) : null;
          } else {
            this.params.delay = null;
          }
        }
        this.rebuildPins();
        this.resetState();
      }

      getEffectiveDelay() {
        if (!this._isDelayType) return 1;
        const d = this.params.delay;
        if (d !== undefined && d !== null && Number.isFinite(d)) {
          return d < GATE_DELAY_MIN ? GATE_DELAY_MIN : (d > GATE_DELAY_MAX ? GATE_DELAY_MAX : d);
        }
        const circ = this.circuit;
        if (circ) {
          const modDelays = circ.moduleGateDelays;
          if (modDelays) {
            const md = modDelays[this.type];
            if (md !== undefined && Number.isFinite(md)) {
              return md < GATE_DELAY_MIN ? GATE_DELAY_MIN : (md > GATE_DELAY_MAX ? GATE_DELAY_MAX : md);
            }
          }
          const gd = circ.globalGateDelay;
          if (Number.isFinite(gd)) {
            return gd < GATE_DELAY_MIN ? GATE_DELAY_MIN : (gd > GATE_DELAY_MAX ? GATE_DELAY_MAX : gd);
          }
        }
        return 1;
      }

      initDefaults(customParams) {
        switch (this.type) {
          case 'SWITCH':
            this.params = {
              label: customParams.label ?? 'SW',
              initialValue: customParams.initialValue ? 1 : 0
            };
            break;
          case 'BUTTON':
            this.params = {
              label: customParams.label ?? 'BTN'
            };
            break;
          case 'INPUT_PIN':
            this.params = {
              label: customParams.label ?? 'IN',
              initialValue: customParams.initialValue ? 1 : 0
            };
            break;
          case 'OUTPUT_PIN':
            this.params = {
              label: customParams.label ?? 'OUT'
            };
            break;
          case 'CLOCK': {
            const rawHalf = parseInt(customParams.halfPeriod ?? 5, 10);
            const hp = Number.isFinite(rawHalf) ? Math.max(1, Math.min(50, rawHalf)) : 5;
            const rawHigh = parseInt(customParams.highTicks ?? hp, 10);
            const rawLow = parseInt(customParams.lowTicks ?? hp, 10);
            this.params = {
              label: customParams.label ?? 'CLK',
              halfPeriod: hp,
              highTicks: Number.isFinite(rawHigh) ? Math.max(1, Math.min(50, rawHigh)) : hp,
              lowTicks: Number.isFinite(rawLow) ? Math.max(1, Math.min(50, rawLow)) : hp
            };
            break;
          }
          case 'NOT':
            this.params = {
              label: customParams.label ?? 'NOT',
              invertedOutput: customParams.invertedOutput !== undefined ? Boolean(customParams.invertedOutput) : true,
              invertedInputs: Array.isArray(customParams.invertedInputs) ? [...customParams.invertedInputs] : [false]
            };
            break;
          case 'BUFFER':
            this.params = {
              label: customParams.label ?? 'BUF',
              invertedOutput: customParams.invertedOutput !== undefined ? Boolean(customParams.invertedOutput) : false,
              invertedInputs: Array.isArray(customParams.invertedInputs) ? [...customParams.invertedInputs] : [false]
            };
            break;
          case 'TRI_STATE':
            this.params = {
              label: customParams.label ?? 'TRI',
              invertedOutput: customParams.invertedOutput !== undefined ? Boolean(customParams.invertedOutput) : false,
              invertedInputs: Array.isArray(customParams.invertedInputs) ? [...customParams.invertedInputs] : [false, false]
            };
            break;
          case 'MAJORITY':
            this.params = {
              label: customParams.label ?? 'MAJ',
              numInputs: 3,
              invertedOutput: customParams.invertedOutput !== undefined ? Boolean(customParams.invertedOutput) : false,
              invertedInputs: Array.isArray(customParams.invertedInputs) ? [...customParams.invertedInputs] : [false, false, false]
            };
            break;
          case 'AND':
          case 'OR':
          case 'NAND':
          case 'NOR':
          case 'XOR':
          case 'XNOR': {
            const rawN = parseInt(customParams.numInputs ?? 2, 10);
            const n = Number.isFinite(rawN) ? Math.max(2, Math.min(8, rawN)) : 2;
            const isDefaultInvertedOut = this.type === 'NAND' || this.type === 'NOR' || this.type === 'XNOR';
            this.params = {
              label: customParams.label ?? this.type,
              numInputs: n,
              invertedOutput: customParams.invertedOutput !== undefined ? Boolean(customParams.invertedOutput) : isDefaultInvertedOut,
              invertedInputs: Array.isArray(customParams.invertedInputs) ? Array.from({ length: n }, (_, i) => Boolean(customParams.invertedInputs[i])) : new Array(n).fill(false),
              xorMode: customParams.xorMode === 'parity' ? 'parity' : 'exact_one'
            };
            break;
          }
          case 'LED':
            this.params = {
              label: customParams.label ?? 'LED',
              color: LED_COLORS[customParams.color] ? customParams.color : 'green'
            };
            break;
          case 'SEVEN_SEG':
            this.params = {
              label: customParams.label ?? '7-SEG',
              color: LED_COLORS[customParams.color] ? customParams.color : 'red'
            };
            break;
          case 'BCD_DEC':
            this.params = {
              label: customParams.label ?? 'BCD->7SEG',
              hexMode: customParams.hexMode !== undefined ? Boolean(customParams.hexMode) : true
            };
            break;
          case 'COUNTER':
            this.params = {
              label: customParams.label ?? 'CNT-4',
              mode: customParams.mode === 'bcd' ? 'bcd' : 'binary'
            };
            break;
          case 'SHIFT_REG':
            this.params = {
              label: customParams.label ?? 'SIPO-4'
            };
            break;
          case 'SR_FF':
            this.params = {
              label: customParams.label ?? 'SR-FF',
              trigger: customParams.trigger ?? 'rising',
              initialValue: customParams.initialValue ? 1 : 0
            };
            break;
          case 'D_FF':
            this.params = {
              label: customParams.label ?? 'D-FF',
              trigger: customParams.trigger ?? 'rising',
              initialValue: customParams.initialValue ? 1 : 0
            };
            break;
          case 'JK_FF':
            this.params = {
              label: customParams.label ?? 'JK-FF',
              trigger: customParams.trigger ?? 'rising',
              initialValue: customParams.initialValue ? 1 : 0
            };
            break;
          case 'T_FF':
            this.params = {
              label: customParams.label ?? 'T-FF',
              trigger: customParams.trigger ?? 'rising',
              initialValue: customParams.initialValue ? 1 : 0
            };
            break;
          case 'D_LATCH':
            this.params = {
              label: customParams.label ?? 'D-Latch',
              initialValue: customParams.initialValue ? 1 : 0
            };
            break;
          case 'CONST':
            this.params = {
              label: customParams.label ?? '',
              value: customParams.value === 0 || customParams.value === '0' || customParams.value === false ? 0 : 1
            };
            break;
          case 'HEX_DISPLAY':
            this.params = {
              label: customParams.label ?? 'HEX',
              color: LED_COLORS[customParams.color] ? customParams.color : 'green'
            };
            break;
          case 'FULL_ADDER':
            this.params = { label: customParams.label ?? 'FA' };
            break;
          case 'COMPARATOR':
            this.params = { label: customParams.label ?? 'CMP' };
            break;
          case 'MUX':
            this.params = { label: customParams.label ?? 'MUX 2:1' };
            break;
          case 'DECODER':
            this.params = { label: customParams.label ?? 'Decoder 2→4' };
            break;
          case 'PROBE':
            this.params = {
              name: String(customParams.name ?? 'PRB').replace(/[\u0000-\u001f]/g, '').slice(0, 50) || 'PRB',
              color: (typeof customParams.color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(customParams.color)) ? customParams.color : PROBE_PALETTE[0]
            };
            break;
          case 'CUSTOM_IC':
            this.params = {
              label: customParams.label ?? 'IC',
              moduleId: typeof customParams.moduleId === 'string' ? customParams.moduleId.slice(0, 64) : null,
              inputs: Array.isArray(customParams.inputs) ? customParams.inputs.slice(0, 64) : ['IN'],
              outputs: Array.isArray(customParams.outputs) ? customParams.outputs.slice(0, 64) : ['OUT'],
              subcircuit: (customParams.subcircuit && typeof customParams.subcircuit === 'object') ? customParams.subcircuit : null
            };
            break;
        }

        if (Array.isArray(customParams.invertedInputs)) {
          if (Array.isArray(this.params.invertedInputs)) {
            const expectedLen = this.params.invertedInputs.length;
            this.params.invertedInputs = Array.from({ length: expectedLen }, (_, i) => Boolean(customParams.invertedInputs[i]));
          } else {
            this.params.invertedInputs = customParams.invertedInputs.slice(0, 64).map(Boolean);
          }
        }
        if (customParams.invertedOutput !== undefined) {
          this.params.invertedOutput = Boolean(customParams.invertedOutput);
        }
        if (Array.isArray(customParams.inputLabels)) {
          this.params.inputLabels = customParams.inputLabels.slice(0, 64).map(v => (v == null ? '' : String(v).replace(/[\u0000-\u001f]/g, '').slice(0, 32)));
        }
        if (Array.isArray(customParams.outputLabels)) {
          this.params.outputLabels = customParams.outputLabels.slice(0, 64).map(v => (v == null ? '' : String(v).replace(/[\u0000-\u001f]/g, '').slice(0, 32)));
        }
      }

      rebuildPins() {
        let inNames = [];
        let outNames = [];
        let inOffsets = [];
        let outOffsets = [];

        switch (this.type) {
          case 'SWITCH':
          case 'BUTTON':
          case 'CLOCK':
          case 'INPUT_PIN':
            this.width = 80;
            this.height = 40;
            inNames = [];
            outNames = [this.type === 'CLOCK' ? 'CLK' : (this.type === 'INPUT_PIN' ? 'Q' : 'OUT')];
            outOffsets = [20];
            break;

          case 'OUTPUT_PIN':
            this.width = 80;
            this.height = 40;
            inNames = ['IN'];
            inOffsets = [20];
            outNames = [];
            break;

          case 'LED':
            this.width = 40;
            this.height = 40;
            inNames = ['IN'];
            inOffsets = [20];
            outNames = [];
            break;

          case 'NOT':
            this.width = 40;
            this.height = 40;
            inNames = ['X1'];
            inOffsets = [20];
            outNames = ['Y'];
            outOffsets = [20];
            break;

          case 'BUFFER':
            this.width = 40;
            this.height = 40;
            inNames = ['X1'];
            inOffsets = [20];
            outNames = ['Y'];
            outOffsets = [20];
            break;

          case 'TRI_STATE':
            this.width = 40;
            this.height = 60;
            inNames = ['IN', 'EN'];
            inOffsets = [20, 40];
            outNames = ['Y'];
            outOffsets = [30];
            break;

          case 'MAJORITY':
            this.width = 40;
            this.height = 80;
            inNames = ['X1', 'X2', 'X3'];
            inOffsets = [20, 40, 60];
            outNames = ['Y'];
            outOffsets = [40];
            break;

          case 'AND':
          case 'OR':
          case 'NAND':
          case 'NOR':
          case 'XOR':
          case 'XNOR': {
            const rawN = parseInt(this.params.numInputs ?? 2, 10);
            const n = Number.isFinite(rawN) ? Math.max(2, Math.min(8, rawN)) : 2;
            this.width = 2 * GRID_SIZE;
            this.height = (n + 1) * GRID_SIZE;
            for (let i = 1; i <= n; i++) {
              inNames.push(`X${i}`);
            }
            outNames = ['Y'];
            inOffsets = Array.from({ length: n }, (_, i) => (i + 1) * GRID_SIZE);
            outOffsets = [this.height / 2];
            break;
          }

          case 'COUNTER':
            this.width = 120;
            this.height = 120;
            inNames = ['CLK', 'EN', 'RST'];
            inOffsets = [20, 60, 100];
            outNames = ['Q0', 'Q1', 'Q2', 'Q3', 'CO'];
            outOffsets = [20, 40, 60, 80, 100];
            break;

          case 'SHIFT_REG':
            this.width = 120;
            this.height = 120;
            inNames = ['DIN', 'CLK', 'RST'];
            inOffsets = [20, 60, 100];
            outNames = ['Q0', 'Q1', 'Q2', 'Q3'];
            outOffsets = [20, 40, 80, 100];
            break;

          case 'SR_FF':
            this.width = 80;
            this.height = 80;
            inNames = ['S', 'CLK', 'R'];
            inOffsets = [20, 40, 60];
            outNames = ['Q', '!Q'];
            outOffsets = [20, 60];
            break;

          case 'D_FF':
            this.width = 80;
            this.height = 80;
            inNames = ['D', 'CLK'];
            inOffsets = [20, 60];
            outNames = ['Q', '!Q'];
            outOffsets = [20, 60];
            break;

          case 'JK_FF':
            this.width = 80;
            this.height = 80;
            inNames = ['J', 'CLK', 'K'];
            inOffsets = [20, 40, 60];
            outNames = ['Q', '!Q'];
            outOffsets = [20, 60];
            break;

          case 'T_FF':
            this.width = 80;
            this.height = 80;
            inNames = ['T', 'CLK'];
            inOffsets = [20, 60];
            outNames = ['Q', '!Q'];
            outOffsets = [20, 60];
            break;

          case 'D_LATCH':
            this.width = 80;
            this.height = 80;
            inNames = ['D', 'EN'];
            inOffsets = [20, 60];
            outNames = ['Q', '!Q'];
            outOffsets = [20, 60];
            break;

          case 'BCD_DEC':
            this.width = 120;
            this.height = 160;
            inNames = ['D0', 'D1', 'D2', 'D3'];
            inOffsets = [40, 60, 80, 100];
            outNames = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
            outOffsets = [20, 40, 60, 80, 100, 120, 140];
            break;

          case 'SEVEN_SEG':
            this.width = 100;
            this.height = 180;
            inNames = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'DP'];
            inOffsets = [20, 40, 60, 80, 100, 120, 140, 160];
            outNames = [];
            break;

          case 'CONST':
            this.width = 60;
            this.height = 40;
            inNames = [];
            outNames = ['OUT'];
            outOffsets = [20];
            break;

          case 'HEX_DISPLAY':
            this.width = 80;
            this.height = 100;
            inNames = ['D0', 'D1', 'D2', 'D3'];
            inOffsets = [20, 40, 60, 80];
            outNames = [];
            break;

          case 'FULL_ADDER':
            this.width = 80;
            this.height = 80;
            inNames = ['A', 'B', 'Cin'];
            inOffsets = [20, 40, 60];
            outNames = ['S', 'Cout'];
            outOffsets = [20, 60];
            break;

          case 'COMPARATOR':
            this.width = 80;
            this.height = 180;
            inNames = ['A0', 'A1', 'A2', 'A3', 'B0', 'B1', 'B2', 'B3'];
            inOffsets = [20, 40, 60, 80, 100, 120, 140, 160];
            outNames = ['A>B', 'A=B', 'A<B'];
            outOffsets = [40, 90, 140];
            break;

          case 'MUX':
            this.width = 80;
            this.height = 80;
            inNames = ['D0', 'D1', 'S'];
            inOffsets = [20, 40, 60];
            outNames = ['Y'];
            outOffsets = [40];
            break;

          case 'DECODER':
            this.width = 80;
            this.height = 100;
            inNames = ['A0', 'A1'];
            inOffsets = [40, 60];
            outNames = ['Y0', 'Y1', 'Y2', 'Y3'];
            outOffsets = [20, 40, 60, 80];
            break;

          case 'PROBE':
            this.width = 80;
            this.height = 40;
            inNames = ['IN'];
            inOffsets = [20];
            outNames = [];
            break;

          case 'CUSTOM_IC': {
            const ins = Array.isArray(this.params?.inputs) && this.params.inputs.length > 0 ? this.params.inputs : ['IN'];
            const outs = Array.isArray(this.params?.outputs) && this.params.outputs.length > 0 ? this.params.outputs : ['OUT'];
            inNames = ins.map((name, i) => (typeof name === 'string' ? name : (name?.name || `IN${i}`)));
            outNames = outs.map((name, i) => (typeof name === 'string' ? name : (name?.name || `OUT${i}`)));
            const maxCount = Math.max(inNames.length, outNames.length, 1);
            this.height = Math.max(40, maxCount * 20 + 20);
            inOffsets = inNames.map((_, i) => 20 + i * 20);
            outOffsets = outNames.map((_, i) => 20 + i * 20);
            break;
          }
        }

        const defaultInNames = [...inNames];
        const defaultOutNames = [...outNames];

        if (Array.isArray(this.params?.inputLabels)) {
          inNames = inNames.map((defName, i) => {
            const custom = this.params.inputLabels[i];
            return (typeof custom === 'string' && custom.trim() !== '') ? custom.trim() : defName;
          });
        }
        if (Array.isArray(this.params?.outputLabels)) {
          outNames = outNames.map((defName, i) => {
            const custom = this.params.outputLabels[i];
            return (typeof custom === 'string' && custom.trim() !== '') ? custom.trim() : defName;
          });
        }

        if (this.type === 'CUSTOM_IC') {
          const maxInLen = Math.max(0, ...inNames.map(s => String(s).length));
          const maxOutLen = Math.max(0, ...outNames.map(s => String(s).length));
          const centerLen = String(this.params?.label || 'IC').length;
          const rawW = (maxInLen + maxOutLen) * 6 + centerLen * 7 + 44;
          this.width = Math.max(80, Math.min(260, Math.ceil(rawW / GRID_SIZE) * GRID_SIZE));
        }

        const prevInVals = this.inputs.map(p => p.value);
        const prevOutVals = this.outputs.map(p => p.value);

        this.inputs = inNames.map((name, idx) => ({
          name,
          defaultName: defaultInNames[idx],
          index: idx,
          relX: ONLY_GATE_TYPES[this.type] ? -GATE_PIN_STUB : 0,
          relY: inOffsets[idx] !== undefined ? inOffsets[idx] : this.computePinRelY(idx, inNames.length),
          value: prevInVals[idx] ?? 0
        }));

        this.outputs = outNames.map((name, idx) => ({
          name,
          defaultName: defaultOutNames[idx],
          index: idx,
          relX: this.width + (ONLY_GATE_TYPES[this.type] ? GATE_PIN_STUB : 0),
          relY: outOffsets[idx] !== undefined ? outOffsets[idx] : this.computePinRelY(idx, outNames.length),
          value: prevOutVals[idx] ?? 0
        }));

        this.nextOutputs = this.outputs.map(p => p.value);
        if (this.circuit) this.circuit._topoVersion++;
      }

      computePinRelY(index, total) {
        if (total === 1) return Math.round((this.height / 2) / GRID_SIZE) * GRID_SIZE;
        const step = Math.floor(this.height / (total + 1) / GRID_SIZE) * GRID_SIZE;
        return (index + 1) * Math.max(GRID_SIZE, step);
      }

      getPinWorldPos(isOutput, pinIndex) {
        const list = isOutput ? this.outputs : this.inputs;
        const pin = list[pinIndex];
        if (!pin) return { x: this.x, y: this.y };
        return {
          x: this.x + pin.relX,
          y: this.y + pin.relY
        };
      }

      resetState() {
        for (const p of this.inputs) p.value = 0;
        for (const p of this.outputs) p.value = 0;
        this.nextOutputs.fill(0);
        this.state = {};
        this.state.delayTimer = 0;
        this.state.pendingOutput = null;
        this.state.pendingOutputs = null;

        switch (this.type) {
          case 'SWITCH':
          case 'INPUT_PIN':
            this.state = { value: this.params.initialValue ? 1 : 0 };
            this.outputs[0].value = this.state.value;
            this.nextOutputs[0] = this.state.value;
            break;
          case 'BUTTON':
            this.state = { pressed: 0 };
            this.outputs[0].value = 0;
            this.nextOutputs[0] = 0;
            break;
          case 'CLOCK': {
            const initOut = this.params.invertedOutput ? 1 : 0;
            this.state = { counter: 0, value: 0 };
            this.outputs[0].value = initOut;
            this.nextOutputs[0] = initOut;
            break;
          }
          case 'CONST':
            this.state = {};
            this.outputs[0].value = this.params.value ? 1 : 0;
            this.nextOutputs[0] = this.outputs[0].value;
            break;
          case 'DECODER':
          case 'MUX':
          case 'FULL_ADDER':
            this.state = {};
            this.compute();
            this.commit(true);
            break;
          case 'BCD_DEC':
            this.state = { currentVal: 0, committedVal: 0 };
            this.compute([0, 0, 0, 0]);
            this.commit(true);
            break;
          case 'COUNTER':
            this.state = { count: 0, prevClk: 0, committedCount: 0 };
            if (this.params.invertedOutput) {
              for (let i = 0; i < this.outputs.length; i++) {
                this.outputs[i].value = 1;
                this.nextOutputs[i] = 1;
              }
            }
            break;
          case 'SHIFT_REG':
            this.state = { bits: [0, 0, 0, 0], prevClk: 0, committedBits: [0, 0, 0, 0] };
            if (this.params.invertedOutput) {
              for (let i = 0; i < this.outputs.length; i++) {
                this.outputs[i].value = 1;
                this.nextOutputs[i] = 1;
              }
            }
            break;
          case 'SR_FF':
          case 'D_FF':
          case 'JK_FF':
          case 'T_FF': {
            const initQ = this.params.initialValue ? 1 : 0;
            const outQ = this.params.invertedOutput ? (initQ ? 0 : 1) : initQ;
            this.state = { q: initQ, committedQ: initQ, lastClk: 0 };
            this.outputs[0].value = outQ;
            this.outputs[1].value = initQ === 1 ? 0 : 1;
            this.nextOutputs[0] = outQ;
            this.nextOutputs[1] = initQ === 1 ? 0 : 1;
            break;
          }
          case 'D_LATCH': {
            const initQ = this.params.initialValue ? 1 : 0;
            const outQ = this.params.invertedOutput ? (initQ ? 0 : 1) : initQ;
            this.state = { q: initQ, committedQ: initQ };
            this.outputs[0].value = outQ;
            this.outputs[1].value = initQ === 1 ? 0 : 1;
            this.nextOutputs[0] = outQ;
            this.nextOutputs[1] = initQ === 1 ? 0 : 1;
            break;
          }
          case 'CUSTOM_IC': {
            this.state = {};
            if (Array.isArray(this._internalComps)) {
              for (const ic of this._internalComps) ic.resetState();
              const outs = Array.isArray(this.params.outputs) ? this.params.outputs : [];
              for (let o = 0; o < this.outputs.length; o++) {
                const outDef = outs[o];
                const src = outDef ? this._internalComps[outDef.sourceCompIdx] : null;
                const raw = (src && src.outputs[outDef.sourcePin]) ? (src.outputs[outDef.sourcePin].value ? 1 : 0) : 0;
                const val = this.params.invertedOutput ? (raw ^ 1) : raw;
                this.outputs[o].value = val;
                this.nextOutputs[o] = val;
              }
            } else if (this.params.invertedOutput) {
              for (let i = 0; i < this.outputs.length; i++) {
                this.outputs[i].value = 1;
                this.nextOutputs[i] = 1;
              }
            }
            break;
          }
          default:
            this.state = {};
            break;
        }
      }

      getEffectiveInputValue(idx) {
        const inputs = this.inputs;
        if (!inputs) return 0;
        const pin = inputs[idx];
        if (!pin) return 0;
        const raw = pin.value ? 1 : 0;
        const inv = this.params && this.params.invertedInputs;
        return (inv && inv[idx]) ? (raw ^ 1) : raw;
      }

      /**
       * PHASE 1 (Read & Compute)
       */
      step(inputValues) {
        return this.compute(inputValues);
      }

      compute(inputValues) {
        if (inputValues) {
          const len = Math.min(this.inputs.length, inputValues.length);
          for (let i = 0; i < len; i++) {
            this.inputs[i].value = inputValues[i] ? 1 : 0;
          }
        }

        const params = this.params;
        const inputs = this.inputs;
        const inv = params && params.invertedInputs;

        switch (this.type) {
          case 'SWITCH':
          case 'INPUT_PIN': {
            this.nextOutputs[0] = this.state.value ? 1 : 0;
            break;
          }
          case 'BUTTON': {
            this.nextOutputs[0] = this.state.pressed ? 1 : 0;
            break;
          }
          case 'CLOCK': {
            let nextCnt = this.state.counter + 1;
            let nextVal = this.state.value;
            const fallbackHp = Number.isFinite(params.halfPeriod) ? Math.max(1, Math.min(50, params.halfPeriod)) : 5;
            const highT = Number.isFinite(params.highTicks) ? Math.max(1, Math.min(50, params.highTicks)) : fallbackHp;
            const lowT = Number.isFinite(params.lowTicks) ? Math.max(1, Math.min(50, params.lowTicks)) : fallbackHp;
            const limit = nextVal === 1 ? highT : lowT;
            if (nextCnt >= limit) {
              nextCnt = 0;
              nextVal = nextVal === 1 ? 0 : 1;
            }
            this.state.nextCounter = nextCnt;
            this.state.nextValue = nextVal;
            this.nextOutputs[0] = params.invertedOutput ? (nextVal ^ 1) : nextVal;
            break;
          }
          case 'NOT': {
            const p0 = inputs[0];
            let in0 = (p0 && p0.value) ? 1 : 0;
            if (inv && inv[0]) in0 ^= 1;
            const isOutInv = params.invertedOutput !== undefined ? Boolean(params.invertedOutput) : true;
            this.nextOutputs[0] = isOutInv ? (in0 ^ 1) : in0;
            break;
          }
          case 'BUFFER': {
            const p0 = inputs[0];
            let in0 = (p0 && p0.value) ? 1 : 0;
            if (inv && inv[0]) in0 ^= 1;
            this.nextOutputs[0] = params.invertedOutput ? (in0 ^ 1) : in0;
            break;
          }
          case 'TRI_STATE': {
            const effIn = this.getEffectiveInputValue(0);
            const effEn = this.getEffectiveInputValue(1);
            const base = effEn === 1 ? effIn : 0;
            this.nextOutputs[0] = params.invertedOutput ? (base ^ 1) : base;
            break;
          }
          case 'MAJORITY': {
            const inCount = inputs.length;
            let x = 0;
            for (let i = 0; i < inCount; i++) {
              let v = inputs[i].value ? 1 : 0;
              if (inv && inv[i]) v ^= 1;
              x |= (v << i);
            }
            const base = POPCNT8[x & 0xff] >= ((inCount + 1) >> 1) ? 1 : 0;
            this.nextOutputs[0] = params.invertedOutput ? (base ^ 1) : base;
            break;
          }
          case 'AND': {
            const inCount = inputs.length;
            let all = 1;
            for (let i = 0; i < inCount; i++) {
              let v = inputs[i].value ? 1 : 0;
              if (inv && inv[i]) v ^= 1;
              if (v !== 1) { all = 0; break; }
            }
            this.nextOutputs[0] = params.invertedOutput ? (all ^ 1) : all;
            break;
          }
          case 'OR': {
            const inCount = inputs.length;
            let any = 0;
            for (let i = 0; i < inCount; i++) {
              let v = inputs[i].value ? 1 : 0;
              if (inv && inv[i]) v ^= 1;
              if (v === 1) { any = 1; break; }
            }
            this.nextOutputs[0] = params.invertedOutput ? (any ^ 1) : any;
            break;
          }
          case 'NAND': {
            const inCount = inputs.length;
            let all = 1;
            for (let i = 0; i < inCount; i++) {
              let v = inputs[i].value ? 1 : 0;
              if (inv && inv[i]) v ^= 1;
              if (v !== 1) { all = 0; break; }
            }
            const isOutInv = params.invertedOutput !== undefined ? Boolean(params.invertedOutput) : true;
            this.nextOutputs[0] = isOutInv ? (all ^ 1) : all;
            break;
          }
          case 'NOR': {
            const inCount = inputs.length;
            let any = 0;
            for (let i = 0; i < inCount; i++) {
              let v = inputs[i].value ? 1 : 0;
              if (inv && inv[i]) v ^= 1;
              if (v === 1) { any = 1; break; }
            }
            const isOutInv = params.invertedOutput !== undefined ? Boolean(params.invertedOutput) : true;
            this.nextOutputs[0] = isOutInv ? (any ^ 1) : any;
            break;
          }
          case 'XOR': {
            const inCount = inputs.length;
            let base = 0;
            if (inCount === 2) {
              let v0 = inputs[0].value ? 1 : 0;
              let v1 = inputs[1].value ? 1 : 0;
              if (inv) { if (inv[0]) v0 ^= 1; if (inv[1]) v1 ^= 1; }
              base = v0 ^ v1;
            } else {
              let x = 0;
              for (let i = 0; i < inCount; i++) {
                let v = inputs[i].value ? 1 : 0;
                if (inv && inv[i]) v ^= 1;
                x |= (v << i);
              }
              base = params.xorMode === 'parity'
                ? (POPCNT8[x & 0xff] & 1)
                : ((x !== 0 && (x & (x - 1)) === 0) ? 1 : 0);
            }
            this.nextOutputs[0] = params.invertedOutput ? (base ^ 1) : base;
            break;
          }
          case 'XNOR': {
            const inCount = inputs.length;
            let base = 0;
            if (inCount === 2) {
              let v0 = inputs[0].value ? 1 : 0;
              let v1 = inputs[1].value ? 1 : 0;
              if (inv) { if (inv[0]) v0 ^= 1; if (inv[1]) v1 ^= 1; }
              base = v0 ^ v1;
            } else {
              let x = 0;
              for (let i = 0; i < inCount; i++) {
                let v = inputs[i].value ? 1 : 0;
                if (inv && inv[i]) v ^= 1;
                x |= (v << i);
              }
              base = params.xorMode === 'parity'
                ? (POPCNT8[x & 0xff] & 1)
                : ((x !== 0 && (x & (x - 1)) === 0) ? 1 : 0);
            }
            const isOutInv = params.invertedOutput !== undefined ? Boolean(params.invertedOutput) : true;
            this.nextOutputs[0] = isOutInv ? (base ^ 1) : base;
            break;
          }
          case 'CONST': {
            this.nextOutputs[0] = this.params.value ? 1 : 0;
            break;
          }
          case 'FULL_ADDER': {
            const sum = this.getEffectiveInputValue(0) + this.getEffectiveInputValue(1) + this.getEffectiveInputValue(2);
            let s = sum & 1;
            let c = sum >> 1;
            if (this.params.invertedOutput) {
              s = s ? 0 : 1;
              c = c ? 0 : 1;
            }
            this.nextOutputs[0] = s;
            this.nextOutputs[1] = c;
            break;
          }
          case 'COMPARATOR': {
            let a = 0; let b = 0;
            for (let i = 0; i < 4; i++) { a |= (this.getEffectiveInputValue(i) ? 1 : 0) << i; b |= (this.getEffectiveInputValue(4 + i) ? 1 : 0) << i; }
            this.nextOutputs[0] = a > b ? 1 : 0;
            this.nextOutputs[1] = a === b ? 1 : 0;
            this.nextOutputs[2] = a < b ? 1 : 0;
            break;
          }
          case 'MUX': {
            const in0 = this.getEffectiveInputValue(0);
            const in1 = this.getEffectiveInputValue(1);
            const sel = this.getEffectiveInputValue(2);
            const out = (sel ? in1 : in0) ? 1 : 0;
            this.nextOutputs[0] = this.params.invertedOutput ? (out ? 0 : 1) : out;
            break;
          }
          case 'DECODER': {
            const addr = this.getEffectiveInputValue(0) + (this.getEffectiveInputValue(1) * 2);
            for (let i = 0; i < 4; i++) {
              const val = i === addr ? 1 : 0;
              this.nextOutputs[i] = this.params.invertedOutput ? (val ? 0 : 1) : val;
            }
            break;
          }
          case 'BCD_DEC': {
            const d0 = this.getEffectiveInputValue(0);
            const d1 = this.getEffectiveInputValue(1);
            const d2 = this.getEffectiveInputValue(2);
            const d3 = this.getEffectiveInputValue(3);
            const val = d3 * 8 + d2 * 4 + d1 * 2 + d0 * 1;
            this.state.nextVal = val;

            if (val <= 9 || this.params.hexMode) {
              const segs = BCD_SEGMENT_TABLE[val];
              for (let i = 0; i < 7; i++) {
                const s = segs ? segs[i] : 0;
                this.nextOutputs[i] = this.params.invertedOutput ? (s ? 0 : 1) : s;
              }
            } else {
              for (let i = 0; i < 7; i++) {
                this.nextOutputs[i] = this.params.invertedOutput ? 1 : 0;
              }
            }
            break;
          }
          case 'COUNTER': {
            const clk = this.getEffectiveInputValue(0);
            const en  = this.getEffectiveInputValue(1);
            const rst = this.getEffectiveInputValue(2);
            const modulus = this.params.mode === 'bcd' ? 10 : 16;

            let nextCount = this.state.count;
            if (rst === 1) {
              nextCount = 0;
            } else if (en === 1 && this.state.prevClk === 0 && clk === 1) {
              nextCount = (nextCount + 1) % modulus;
            }

            this.state.nextCount = nextCount;
            this.state.nextPrevClk = clk;

            this.nextOutputs[0] = (nextCount >> 0) & 1;
            this.nextOutputs[1] = (nextCount >> 1) & 1;
            this.nextOutputs[2] = (nextCount >> 2) & 1;
            this.nextOutputs[3] = (nextCount >> 3) & 1;
            this.nextOutputs[4] = (rst === 0 && en === 1 && nextCount === modulus - 1) ? 1 : 0;
            if (this.params.invertedOutput) {
              for (let i = 0; i < 5; i++) this.nextOutputs[i] = this.nextOutputs[i] ? 0 : 1;
            }
            break;
          }
          case 'SHIFT_REG': {
            const din = this.getEffectiveInputValue(0);
            const clk = this.getEffectiveInputValue(1);
            const rst = this.getEffectiveInputValue(2);

            let nextBits = this.state.bits;
            if (rst === 1) {
              nextBits = [0, 0, 0, 0];
            } else if (this.state.prevClk === 0 && clk === 1) {
              nextBits = [
                din,
                this.state.bits[0],
                this.state.bits[1],
                this.state.bits[2]
              ];
            }

            this.state.nextBits = nextBits;
            this.state.nextPrevClk = clk;

            for (let i = 0; i < 4; i++) {
              this.nextOutputs[i] = nextBits[i];
            }
            if (this.params.invertedOutput) {
              for (let i = 0; i < 4; i++) this.nextOutputs[i] = this.nextOutputs[i] ? 0 : 1;
            }
            break;
          }
          case 'SR_FF': {
            const s   = this.getEffectiveInputValue(0);
            const clk = this.getEffectiveInputValue(1);
            const r   = this.getEffectiveInputValue(2);
            const trig = this.params.trigger || 'rising';
            const isEdge = trig === 'rising' ? (clk === 1 && this.state.lastClk === 0) : (trig === 'falling' ? (clk === 0 && this.state.lastClk === 1) : true);
            this.state.nextLastClk = clk;
            let nextQ = this.state.q ?? 0;
            if (isEdge) {
              if (s === 1 && r === 0) {
                nextQ = 1;
              } else if (s === 0 && r === 1) {
                nextQ = 0;
              } else if (s === 1 && r === 1) {
                nextQ = 0;
              }
            }
            this.state.nextQ = nextQ;
            this.nextOutputs[0] = this.params.invertedOutput ? (nextQ ? 0 : 1) : nextQ;
            this.nextOutputs[1] = (s === 1 && r === 1 && isEdge) ? 0 : (nextQ === 1 ? 0 : 1);
            break;
          }
          case 'D_FF': {
            const d   = this.getEffectiveInputValue(0);
            const clk = this.getEffectiveInputValue(1);
            const trig = this.params.trigger || 'rising';
            const isEdge = trig === 'rising' ? (clk === 1 && this.state.lastClk === 0) : (clk === 0 && this.state.lastClk === 1);
            this.state.nextLastClk = clk;
            const nextQ = isEdge ? d : (this.state.q ?? 0);
            this.state.nextQ = nextQ;
            this.nextOutputs[0] = this.params.invertedOutput ? (nextQ ? 0 : 1) : nextQ;
            this.nextOutputs[1] = nextQ === 1 ? 0 : 1;
            break;
          }
          case 'JK_FF': {
            const j   = this.getEffectiveInputValue(0);
            const clk = this.getEffectiveInputValue(1);
            const k   = this.getEffectiveInputValue(2);
            const trig = this.params.trigger || 'rising';
            const isEdge = trig === 'rising' ? (clk === 1 && this.state.lastClk === 0) : (clk === 0 && this.state.lastClk === 1);
            this.state.nextLastClk = clk;
            let nextQ = this.state.q ?? 0;
            if (isEdge) {
              if (j === 1 && k === 0) {
                nextQ = 1;
              } else if (j === 0 && k === 1) {
                nextQ = 0;
              } else if (j === 1 && k === 1) {
                nextQ = nextQ === 1 ? 0 : 1; // Master-Slave Toggle
              }
            }
            this.state.nextQ = nextQ;
            this.nextOutputs[0] = this.params.invertedOutput ? (nextQ ? 0 : 1) : nextQ;
            this.nextOutputs[1] = nextQ === 1 ? 0 : 1;
            break;
          }
          case 'T_FF': {
            const t   = this.getEffectiveInputValue(0);
            const clk = this.getEffectiveInputValue(1);
            const trig = this.params.trigger || 'rising';
            const isEdge = trig === 'rising' ? (clk === 1 && this.state.lastClk === 0) : (clk === 0 && this.state.lastClk === 1);
            this.state.nextLastClk = clk;
            let nextQ = this.state.q ?? 0;
            if (isEdge && t === 1) {
              nextQ = nextQ === 1 ? 0 : 1; // Frequency Divider / Toggle
            }
            this.state.nextQ = nextQ;
            this.nextOutputs[0] = this.params.invertedOutput ? (nextQ ? 0 : 1) : nextQ;
            this.nextOutputs[1] = nextQ === 1 ? 0 : 1;
            break;
          }
          case 'D_LATCH': {
            const d  = this.getEffectiveInputValue(0);
            const en = this.getEffectiveInputValue(1);
            const nextQ = en === 1 ? d : (this.state.q ?? 0);
            this.state.nextQ = nextQ;
            this.nextOutputs[0] = this.params.invertedOutput ? (nextQ ? 0 : 1) : nextQ;
            this.nextOutputs[1] = nextQ === 1 ? 0 : 1;
            break;
          }
          case 'CUSTOM_IC': {
            if (this.params && this.params.subcircuit && typeof this.params.subcircuit === 'object') {
              const depth = Component._icDepth || 0;
              if (depth >= 4) {
                for (let j = 0; j < this.nextOutputs.length; j++) this.nextOutputs[j] = 0;
                break;
              }
              Component._icDepth = depth + 1;
              try {
                const seqTypes = { CLOCK: 1, COUNTER: 1, SHIFT_REG: 1, SR_FF: 1, D_FF: 1, JK_FF: 1, T_FF: 1, D_LATCH: 1 };
                if (!this._internalCircuit) {
                  const sub = this.params.subcircuit;
                  const rawComps = Array.isArray(sub.components) ? sub.components.slice(0, CUSTOM_MODULE_MAX_PARTS) : [];
                  this._internalComps = [];
                  for (let i = 0; i < rawComps.length; i++) {
                    const c = rawComps[i];
                    if (!c || typeof c !== 'object') {
                      this._internalComps.push(new Component(`ic_sub_${i}`, 'BUFFER', 0, 0, {}));
                      continue;
                    }
                    const subType = (c.type === 'CUSTOM_IC' && depth + 1 >= 4) ? 'BUFFER' : c.type;
                    this._internalComps.push(new Component(`ic_sub_${i}`, subType, c.dx || 0, c.dy || 0, sanitizeParams(c.params)));
                  }
                  const rawWires = Array.isArray(sub.wires) ? sub.wires.slice(0, CUSTOM_MODULE_MAX_PARTS * 4) : [];
                  this._internalWires = rawWires.filter(w => w && typeof w === 'object');

                  const nSub = this._internalComps.length;
                  const outWireLinks = Array.from({ length: nSub }, () => []);
                  const allWireLinks = [];
                  const combInDeg = new Int32Array(nSub);
                  const combAdj = Array.from({ length: nSub }, () => []);
                  let hasSeqOrCustom = false;
                  const seqIndices = [];
                  const combIndices = [];
                  for (let ci = 0; ci < nSub; ci++) {
                    const ct = this._internalComps[ci].type;
                    if (seqTypes[ct]) {
                      hasSeqOrCustom = true;
                      seqIndices.push(ci);
                    } else {
                      if (ct === 'CUSTOM_IC') hasSeqOrCustom = true;
                      combIndices.push(ci);
                    }
                  }
                  for (let wi = 0; wi < this._internalWires.length; wi++) {
                    const w = this._internalWires[wi];
                    const fromIdx = w.from, toIdx = w.to;
                    const fromC = this._internalComps[fromIdx];
                    const toC = this._internalComps[toIdx];
                    if (fromC && toC && fromC.outputs[w.fp] && toC.inputs[w.tp]) {
                      const link = { srcPin: fromC.outputs[w.fp], dstPin: toC.inputs[w.tp] };
                      allWireLinks.push(link);
                      outWireLinks[fromIdx].push(link);
                      if (!seqTypes[fromC.type] && !seqTypes[toC.type]) {
                        combAdj[fromIdx].push(toIdx);
                        combInDeg[toIdx]++;
                      }
                    }
                  }
                  const topoComb = [];
                  for (let k = 0; k < combIndices.length; k++) {
                    const ci = combIndices[k];
                    if (combInDeg[ci] === 0) topoComb.push(ci);
                  }
                  for (let q = 0; q < topoComb.length; q++) {
                    const u = topoComb[q];
                    const nexts = combAdj[u];
                    for (let m = 0; m < nexts.length; m++) {
                      const v = nexts[m];
                      if (--combInDeg[v] === 0) topoComb.push(v);
                    }
                  }
                  const isAcyclicComb = topoComb.length === combIndices.length;
                  const inPortCount = Math.min(Array.isArray(this.params.inputs) ? this.params.inputs.length : 0, this.inputs.length);
                  const outPortCount = Math.min(Array.isArray(this.params.outputs) ? this.params.outputs.length : 0, this.nextOutputs.length);
                  const canUseLut = !hasSeqOrCustom && isAcyclicComb && inPortCount <= 10 && outPortCount <= 16;

                  this._icPlan = {
                    allWireLinks,
                    outWireLinks,
                    seqIndices,
                    topoComb,
                    isAcyclicComb,
                    lut: canUseLut ? new Int32Array(1 << inPortCount).fill(-1) : null
                  };
                  this._internalCircuit = true;
                }

                const ins = Array.isArray(this.params.inputs) ? this.params.inputs : [];
                const outs = Array.isArray(this.params.outputs) ? this.params.outputs : [];
                const invOut = Boolean(this.params.invertedOutput);
                const inLimit = Math.min(ins.length, this.inputs.length);
                const outLimit = Math.min(outs.length, this.nextOutputs.length);
                const plan = this._icPlan;

                if (plan && plan.lut) {
                  let inMask = 0;
                  for (let i = 0; i < inLimit; i++) {
                    if (this.getEffectiveInputValue(i)) inMask |= (1 << i);
                  }
                  let packed = plan.lut[inMask];
                  if (packed === -1) {
                    for (let i = 0; i < inLimit; i++) {
                      const port = ins[i];
                      const inVal = (inMask >>> i) & 1;
                      if (!port || typeof port !== 'object') continue;
                      const targets = Array.isArray(port.targets) ? port.targets.slice(0, 64) : (port.targetCompIdx !== undefined ? [port] : []);
                      for (let ti = 0; ti < targets.length; ti++) {
                        const t = targets[ti];
                        if (!t || typeof t !== 'object') continue;
                        const comp = this._internalComps[t.targetCompIdx];
                        if (comp && comp.inputs && comp.inputs[t.targetPin] !== undefined) {
                          comp.inputs[t.targetPin].value = inVal;
                        }
                      }
                    }
                    const links = plan.allWireLinks;
                    for (let wi = 0; wi < links.length; wi++) links[wi].dstPin.value = links[wi].srcPin.value;
                    const topo = plan.topoComb;
                    for (let k = 0; k < topo.length; k++) {
                      const ci = topo[k];
                      const c = this._internalComps[ci];
                      c.compute();
                      c.commit(true);
                      const outLinks = plan.outWireLinks[ci];
                      for (let wl = 0; wl < outLinks.length; wl++) outLinks[wl].dstPin.value = outLinks[wl].srcPin.value;
                    }
                    packed = 0;
                    for (let j = 0; j < outLimit; j++) {
                      const port = outs[j];
                      if (port && typeof port === 'object' && port.sourceCompIdx !== undefined && this._internalComps[port.sourceCompIdx]) {
                        const oc = this._internalComps[port.sourceCompIdx];
                        if (oc.outputs[port.sourcePin]?.value) packed |= (1 << j);
                      }
                    }
                    plan.lut[inMask] = packed;
                  }
                  for (let j = 0; j < outLimit; j++) {
                    const bit = (packed >>> j) & 1;
                    this.nextOutputs[j] = invOut ? (bit ^ 1) : bit;
                  }
                } else {
                  for (let i = 0; i < inLimit; i++) {
                    const port = ins[i];
                    const inVal = this.getEffectiveInputValue(i);
                    if (!port || typeof port !== 'object') continue;
                    const targets = Array.isArray(port.targets) ? port.targets.slice(0, 64) : (port.targetCompIdx !== undefined ? [port] : []);
                    for (let ti = 0; ti < targets.length; ti++) {
                      const t = targets[ti];
                      if (!t || typeof t !== 'object') continue;
                      const comp = this._internalComps[t.targetCompIdx];
                      if (comp && comp.inputs && comp.inputs[t.targetPin] !== undefined) {
                        comp.inputs[t.targetPin].value = inVal;
                      }
                    }
                  }
                  const links = plan.allWireLinks;
                  for (let wi = 0; wi < links.length; wi++) links[wi].dstPin.value = links[wi].srcPin.value;

                  if (plan.isAcyclicComb) {
                    const topo = plan.topoComb;
                    const seqs = plan.seqIndices;
                    // Settle input-driven combinational logic before clocking sequential elements, or evaluate seqs + topo in 2 clean waves
                    if (seqs.length > 0) {
                      for (let s = 0; s < seqs.length; s++) this._internalComps[seqs[s]].compute();
                      for (let k = 0; k < topo.length; k++) this._internalComps[topo[k]].compute();
                      for (let s = 0; s < seqs.length; s++) {
                        const ci = seqs[s];
                        this._internalComps[ci].commit(true);
                        const outLinks = plan.outWireLinks[ci];
                        for (let wl = 0; wl < outLinks.length; wl++) outLinks[wl].dstPin.value = outLinks[wl].srcPin.value;
                      }
                    }
                    for (let k = 0; k < topo.length; k++) {
                      const ci = topo[k];
                      const c = this._internalComps[ci];
                      c.compute();
                      c.commit(true);
                      const outLinks = plan.outWireLinks[ci];
                      for (let wl = 0; wl < outLinks.length; wl++) outLinks[wl].dstPin.value = outLinks[wl].srcPin.value;
                    }
                  } else {
                    const maxPasses = Math.max(4, Math.min(32, this._internalComps.length + 2));
                    for (let iter = 0; iter < maxPasses; iter++) {
                      let anyChanged = false;
                      for (let ci = 0; ci < this._internalComps.length; ci++) {
                        const c = this._internalComps[ci];
                        if (iter > 0 && seqTypes[c.type]) continue;
                        c.compute();
                      }
                      for (let ci = 0; ci < this._internalComps.length; ci++) {
                        const c = this._internalComps[ci];
                        if (iter > 0 && seqTypes[c.type]) continue;
                        for (let o = 0; o < c.outputs.length; o++) {
                          if (c.nextOutputs[o] !== c.outputs[o].value) {
                            anyChanged = true;
                            break;
                          }
                        }
                        c.commit(true);
                      }
                      for (let wi = 0; wi < links.length; wi++) links[wi].dstPin.value = links[wi].srcPin.value;
                      if (iter > 0 && !anyChanged) break;
                    }
                  }

                  for (let j = 0; j < outLimit; j++) {
                    const port = outs[j];
                    let outVal = 0;
                    if (port && typeof port === 'object' && port.sourceCompIdx !== undefined && this._internalComps[port.sourceCompIdx]) {
                      const oc = this._internalComps[port.sourceCompIdx];
                      outVal = oc.outputs[port.sourcePin]?.value ? 1 : 0;
                    }
                    this.nextOutputs[j] = invOut ? (outVal ? 0 : 1) : outVal;
                  }
                }
              } finally {
                Component._icDepth = depth;
              }
              break;
            }
            const rawIn = this.getEffectiveInputValue(0);
            this.nextOutputs[0] = this.params.invertedOutput ? (rawIn ? 0 : 1) : rawIn;
            break;
          }
        }
      }

      _getCompiledIC() {
        if (this.type !== 'CUSTOM_IC' || !this.params || !this.params.subcircuit) return null;
        const savedIn = this.inputs.map(p => p.value);
        const savedNext = this.nextOutputs.slice();
        const inv = this.params.invertedInputs;
        try {
          if (!this._internalCircuit || !this._icPlan) {
            this.compute();
          }
          const plan = this._icPlan;
          if (plan && plan.lut) {
            const total = plan.lut.length;
            const inCount = this.inputs.length;
            for (let mask = 0; mask < total; mask++) {
              if (plan.lut[mask] !== -1) continue;
              for (let p = 0; p < inCount; p++) {
                const want = (mask >>> p) & 1;
                this.inputs[p].value = (inv && inv[p]) ? (want ^ 1) : want;
              }
              this.compute();
            }
          }
          return plan || null;
        } finally {
          for (let p = 0; p < savedIn.length; p++) this.inputs[p].value = savedIn[p];
          for (let o = 0; o < savedNext.length; o++) this.nextOutputs[o] = savedNext[o];
        }
      }

      /**
       * PHASE 2 (Commit)
       */
      /**
       * PHASE 2 (Commit). `immediate` is used when the circuit is settled outside the
       * clocked simulation (edit mode, truth tables): gate delays are skipped there.
       */
      commit(immediate = false) {
        let committedNow = false;
        const nOut = this.outputs.length;
        const state = this.state;
        if (!this._isDelayType || immediate) {
          state.delayTimer = 0;
          state.pendingOutput = null;
          state.pendingOutputs = null;
          state.delayLine = null;
          if (nOut === 1) {
            this.outputs[0].value = this.nextOutputs[0];
          } else {
            for (let i = 0; i < nOut; i++) {
              this.outputs[i].value = this.nextOutputs[i];
            }
          }
          committedNow = true;
        } else {
          const delay = this.getEffectiveDelay();
          if (delay <= 1) {
            state.delayTimer = 0;
            state.pendingOutput = null;
            state.pendingOutputs = null;
            state.delayLine = null;
            if (nOut === 1) {
              this.outputs[0].value = this.nextOutputs[0];
            } else {
              for (let i = 0; i < nOut; i++) {
                this.outputs[i].value = this.nextOutputs[i];
              }
            }
            committedNow = true;
          } else {
            let hasDiff = false;
            for (let i = 0; i < nOut; i++) {
              if (this.nextOutputs[i] !== this.outputs[i].value) {
                hasDiff = true;
                break;
              }
            }
            if (!hasDiff) {
              state.delayTimer = 0;
              state.pendingOutput = null;
              state.pendingOutputs = null;
              committedNow = true;
            } else {
              const prevPending = state.pendingOutputs;
              let matchesPending = Array.isArray(prevPending) && prevPending.length === nOut;
              if (matchesPending) {
                for (let i = 0; i < nOut; i++) {
                  if (prevPending[i] !== this.nextOutputs[i]) {
                    matchesPending = false;
                    break;
                  }
                }
              }
              if (!matchesPending) {
                state.pendingOutputs = this.nextOutputs.slice(0, nOut);
                state.pendingOutput = nOut > 0 ? this.nextOutputs[0] : null;
                state.delayTimer = delay - 1;
              } else if (state.delayTimer > 1) {
                state.delayTimer--;
              } else {
                for (let i = 0; i < nOut; i++) {
                  this.outputs[i].value = this.nextOutputs[i];
                }
                state.pendingOutput = null;
                state.pendingOutputs = null;
                state.delayTimer = 0;
                committedNow = true;
              }
            }
          }
        }

        if (this.type === 'CLOCK' && this.state.nextCounter !== undefined) {
          this.state.counter = this.state.nextCounter;
          this.state.value = this.state.nextValue;
        } else if (this.type === 'BCD_DEC' && this.state.nextVal !== undefined) {
          if (committedNow) this.state.committedVal = this.state.nextVal;
          else if (this.state.committedVal === undefined) this.state.committedVal = this.state.currentVal ?? 0;
          this.state.currentVal = this.state.nextVal;
        } else if (this.type === 'COUNTER' && this.state.nextCount !== undefined) {
          if (committedNow) this.state.committedCount = this.state.nextCount;
          else if (this.state.committedCount === undefined) this.state.committedCount = this.state.count ?? 0;
          this.state.count = this.state.nextCount;
          this.state.prevClk = this.state.nextPrevClk;
        } else if (this.type === 'SHIFT_REG' && this.state.nextBits !== undefined) {
          if (committedNow) this.state.committedBits = [...this.state.nextBits];
          else if (!this.state.committedBits) this.state.committedBits = [...(this.state.bits || [0, 0, 0, 0])];
          this.state.bits = this.state.nextBits;
          this.state.prevClk = this.state.nextPrevClk;
        }

        if (this.state.nextQ !== undefined) {
          if (committedNow) this.state.committedQ = this.state.nextQ;
          else if (this.state.committedQ === undefined) this.state.committedQ = this.state.q ?? 0;
          this.state.q = this.state.nextQ;
        }
        if (this.state.nextLastClk !== undefined) {
          this.state.lastClk = this.state.nextLastClk;
        }
      }

      toJSON() {
        const clonedParams = { ...this.params };
        if (Array.isArray(this.params.invertedInputs)) clonedParams.invertedInputs = [...this.params.invertedInputs];
        if (Array.isArray(this.params.inputLabels)) clonedParams.inputLabels = [...this.params.inputLabels];
        if (Array.isArray(this.params.outputLabels)) clonedParams.outputLabels = [...this.params.outputLabels];
        return {
          id: this.id,
          type: this.type,
          x: this.x,
          y: this.y,
          params: clonedParams
        };
      }
    }

    const POPCNT8 = (() => {
      const tbl = new Uint8Array(256);
      for (let i = 1; i < 256; i++) tbl[i] = tbl[i >> 1] + (i & 1);
      return tbl;
    })();

    /**
     * Circuit Graph & Topology Manager
     */
    class Circuit {
      constructor() {
        this.components = [];
        this.compMap = new Map();
        this.wires = [];
        this.wireMap = new Map();
        this.probes = [];
        this.probeMap = new Map();
        this.globalGateDelay = 1;
        this.moduleGateDelays = {};
        this.nextId = 1;
        this._probeCompCount = 0;
        this._topoVersion = 0;
        this._inputWireMap = new Map();
        this._forkChildCounts = new Map();
        this._wireIndexEpoch = -1;
        this._wireIndexLen = -1;
        this._refMap = new Map();
        this._refNext = new Map();
        this._refSyncedLen = -1;
      }

      _ensureWireIndex() {
        if (this._wireIndexEpoch === Wire._linkEpoch && this._wireIndexLen === this.wires.length) return;
        const inMap = this._inputWireMap;
        const forkCounts = this._forkChildCounts;
        inMap.clear();
        forkCounts.clear();
        const wires = this.wires;
        for (let i = 0; i < wires.length; i++) {
          const w = wires[i];
          if (!w) continue;
          w._circuit = this;
          if (w._toCompId) {
            inMap.set(`${w._toCompId}\u0000${w._toPin}`, w);
          }
          if (w._fromWireId) {
            forkCounts.set(w._fromWireId, (forkCounts.get(w._fromWireId) || 0) + 1);
          }
        }
        this._wireIndexEpoch = Wire._linkEpoch;
        this._wireIndexLen = wires.length;
      }

      _ensureRefIndex() {
        if (this._refSyncedLen === this.components.length) return;
        this._refMap.clear();
        this._refNext.clear();
        for (let i = 0; i < this.components.length; i++) {
          const c = this.components[i];
          const r = c && c.params && c.params.ref;
          if (r) this._refMap.set(r, c.id);
        }
        this._refSyncedLen = this.components.length;
      }

      _isRefTaken(ref, exceptId = null) {
        this._ensureRefIndex();
        const ownerId = this._refMap.get(ref);
        if (ownerId && ownerId !== exceptId) {
          const owner = this.compMap.get(ownerId);
          if (owner && owner.params && owner.params.ref === ref) return true;
          this._refMap.delete(ref);
        }
        for (let i = 0; i < this.components.length; i++) {
          const comp = this.components[i];
          if (comp.id !== exceptId && comp.params && comp.params.ref === ref) {
            this._refMap.set(ref, comp.id);
            return true;
          }
        }
        return false;
      }

      generateId(prefix = 'c') {
        let id = `${prefix}_${this.nextId++}`;
        while (this.compMap.has(id) || this.wireMap.has(id) || this.probeMap.has(id)) {
          id = `${prefix}_${this.nextId++}`;
        }
        return id;
      }

      _bumpNextIdFrom(id) {
        if (!id) return;
        const m = String(id).match(/(\d+)$/);
        if (m) {
          const n = parseInt(m[1], 10);
          if (Number.isFinite(n) && n >= this.nextId) this.nextId = n + 1;
        }
      }

      generateReference(type, exceptId = null) {
        const prefix = referencePrefixForType(type);
        this._ensureRefIndex();
        let index = this._refNext.get(prefix) || 1;
        while (this._isRefTaken(`${prefix}${index}`, exceptId)) index += 1;
        this._refNext.set(prefix, index + 1);
        return `${prefix}${index}`;
      }

      normalizeReference(type, rawRef, exceptId = null) {
        const prefix = referencePrefixForType(type);
        const value = String(rawRef || '').trim().toUpperCase();
        if (new RegExp(`^${prefix}\\d{1,4}$`).test(value)) {
          if (!this._isRefTaken(value, exceptId)) return value;
        }
        return this.generateReference(type, exceptId);
      }

      addComponent(type, x, y, customParams = {}, forcedId = null, options = {}) {
        const cleanForced = (forcedId && forcedId !== '__proto__' && forcedId !== 'constructor' && forcedId !== 'prototype' && !this.compMap.has(String(forcedId)))
          ? String(forcedId)
          : null;
        if (cleanForced) this._bumpNextIdFrom(cleanForced);
        const id = cleanForced || this.generateId('comp');
        const comp = new Component(id, type, x, y, customParams);
        comp.circuit = this;
        this._ensureRefIndex();
        comp.params.ref = this.normalizeReference(comp.type, customParams && customParams.ref, comp.id);
        this.components.push(comp);
        this.compMap.set(comp.id, comp);
        this._refMap.set(comp.params.ref, comp.id);
        this._refSyncedLen = this.components.length;
        if (comp.type === 'PROBE') this._probeCompCount++;
        this._topoVersion++;
        if (options.autoProbe !== false) this.ensurePinProbe(comp);
        return comp;
      }

      getComponent(id) {
        return this.compMap.get(id) || null;
      }

      getWire(id) {
        return this.wireMap.get(id) || null;
      }

      /** Follows upstream fromWireId links (cycle-safe) and returns { compId, pin, rootWire }. */
      resolveWireRoot(wire) {
        if (!wire) return { compId: '', pin: 0, rootWire: null };
        let curr = wire;
        const visited = new Set();
        while (curr && !curr.fromCompId && curr.fromWireId && !visited.has(curr.id)) {
          visited.add(curr.id);
          const parent = this.getWire(curr.fromWireId) || this.wires.find(sw => sw.id === curr.fromWireId);
          if (!parent) break;
          curr = parent;
        }
        return {
          compId: curr ? (curr.fromCompId || '') : '',
          pin: curr ? (curr.fromPin || 0) : 0,
          rootWire: curr || null
        };
      }

      _simplifyOrthoPts(pts) {
        if (!pts || pts.length <= 2) return (pts || []).map(p => ({ x: p.x, y: p.y }));
        const res = [{ x: pts[0].x, y: pts[0].y }];
        for (let i = 1; i < pts.length - 1; i++) {
          const prev = res[res.length - 1];
          const curr = pts[i];
          const next = pts[i + 1];
          if (Math.abs(curr.x - prev.x) < 0.5 && Math.abs(curr.y - prev.y) < 0.5) continue;
          const cross = (curr.y - prev.y) * (next.x - curr.x) - (curr.x - prev.x) * (next.y - curr.y);
          if (Math.abs(cross) > 0.001) res.push({ x: curr.x, y: curr.y });
        }
        const last = pts[pts.length - 1];
        const prev = res[res.length - 1];
        if (Math.abs(last.x - prev.x) >= 0.5 || Math.abs(last.y - prev.y) >= 0.5) {
          res.push({ x: last.x, y: last.y });
        }
        return res;
      }

      _projectPointOnPoints(pts, pt) {
        if (!pts || pts.length < 2 || !pt) return { distSq: Infinity, distAlong: 0, point: pt };
        let bestDistSq = Infinity;
        let bestDistAlong = 0;
        let bestPoint = pts[0];
        let acc = 0;
        for (let i = 0; i + 1 < pts.length; i++) {
          const a = pts[i], b = pts[i + 1];
          const dx = b.x - a.x, dy = b.y - a.y;
          const lenSq = dx * dx + dy * dy;
          const len = Math.sqrt(lenSq);
          const t = lenSq > 0 ? Math.max(0, Math.min(1, ((pt.x - a.x) * dx + (pt.y - a.y) * dy) / lenSq)) : 0;
          const px = a.x + t * dx, py = a.y + t * dy;
          const dSq = (pt.x - px) * (pt.x - px) + (pt.y - py) * (pt.y - py);
          if (dSq < bestDistSq) {
            bestDistSq = dSq;
            bestDistAlong = acc + t * len;
            bestPoint = { x: Math.round(px), y: Math.round(py) };
          }
          acc += len;
        }
        return { distSq: bestDistSq, distAlong: bestDistAlong, point: bestPoint };
      }

      _extractPrefixPoints(pts, targetPt) {
        if (!pts || pts.length === 0) return [];
        const proj = this._projectPointOnPoints(pts, targetPt);
        const out = [{ x: pts[0].x, y: pts[0].y }];
        let acc = 0;
        for (let i = 0; i + 1 < pts.length; i++) {
          const a = pts[i], b = pts[i + 1];
          const seg = Math.hypot(b.x - a.x, b.y - a.y);
          if (acc + seg >= proj.distAlong - 0.5) {
            out.push({ x: proj.point.x, y: proj.point.y });
            break;
          }
          out.push({ x: b.x, y: b.y });
          acc += seg;
        }
        return this._simplifyOrthoPts(out);
      }

      _getFallbackWirePolyline(wire, depth = 0) {
        if (!wire || depth > 32) return [];
        let p1 = null, p2 = null;
        if (wire.fromCompId) {
          const fc = this.getComponent(wire.fromCompId);
          if (fc) p1 = fc.getPinWorldPos(true, wire.fromPin);
        }
        if (!p1 && wire.fromPoint) p1 = { x: wire.fromPoint.x, y: wire.fromPoint.y };
        else if (!p1 && wire.fromWireId) {
          const fw = this.getWire(wire.fromWireId);
          const fPts = fw ? this._getFallbackWirePolyline(fw, depth + 1) : [];
          p1 = fPts[0] ? { x: fPts[0].x, y: fPts[0].y } : { x: 0, y: 0 };
        }
        if (wire.toCompId) {
          const tc = this.getComponent(wire.toCompId);
          if (tc) p2 = tc.getPinWorldPos(false, wire.toPin);
        }
        if (!p2 && wire.toPoint) p2 = { x: wire.toPoint.x, y: wire.toPoint.y };
        else if (!p2 && wire.toWireId) {
          const tw = this.getWire(wire.toWireId);
          const tPts = tw ? this._getFallbackWirePolyline(tw, depth + 1) : [];
          p2 = tPts[tPts.length - 1] ? { x: tPts[tPts.length - 1].x, y: tPts[tPts.length - 1].y } : { x: 0, y: 0 };
        }
        if (!p1 || !p2) return [];
        const pts = [p1];
        if (wire.waypoints && wire.waypoints.length > 0) {
          for (const wp of [...wire.waypoints, p2]) {
            const last = pts[pts.length - 1];
            if (wire.style !== 'diagonal' && last.x !== wp.x && last.y !== wp.y) {
              pts.push({ x: wp.x, y: last.y });
            }
            pts.push({ x: wp.x, y: wp.y });
          }
        } else {
          if (wire.style !== 'diagonal' && p1.x !== p2.x && p1.y !== p2.y) {
            const midX = Math.round(((p1.x + p2.x) / 2) / GRID_SIZE) * GRID_SIZE;
            pts.push({ x: midX, y: p1.y }, { x: midX, y: p2.y });
          }
          pts.push(p2);
        }
        return this._simplifyOrthoPts(pts);
      }

      /** Returns true when `wire` is an intermediate Steiner fork trunk ending at `toPoint` with downstream `fromWireId` children. */
      isForkTrunkWire(wire) {
        if (!wire || wire.toCompId || wire.toWireId || !wire.toPoint || !Array.isArray(this.wires)) return false;
        this._ensureWireIndex();
        return (this._forkChildCounts.get(wire.id) || 0) > 0;
      }

      /** Splits overlapping shared-source wire prefixes into stored Steiner trunk + fork branch trees (fromWireId + fromPoint). */
      normalizeForkWires(getPolylineFn = null, targetRootKeys = null) {
        if (!Array.isArray(this.wires) || this.wires.length < 2) return 0;
        const getPts = (w) => this._simplifyOrthoPts(
          typeof getPolylineFn === 'function' ? getPolylineFn(w) : this._getFallbackWirePolyline(w)
        );
        const ptEq = (a, b) => a && b && Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) < 0.5;
        const segDir = (a, b, idx) => {
          const dx = b.x - a.x, dy = b.y - a.y;
          if (Math.abs(dy) < 0.5 && Math.abs(dx) >= 0.5) return dx > 0 ? 'R' : 'L';
          if (Math.abs(dx) < 0.5 && Math.abs(dy) >= 0.5) return dy > 0 ? 'D' : 'U';
          return `DIAG:${idx}:${Math.round(dx)}:${Math.round(dy)}`;
        };
        const polyLength = (pts) => {
          let len = 0;
          for (let i = 0; i + 1 < pts.length; i++) len += Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
          return len;
        };
        const pointAtRatio = (pts, ratio) => {
          const total = polyLength(pts);
          if (total <= 0 || pts.length === 0) return pts[0] ? { x: pts[0].x, y: pts[0].y } : { x: 0, y: 0 };
          const target = Math.max(0, Math.min(1, ratio)) * total;
          let acc = 0;
          for (let i = 0; i + 1 < pts.length; i++) {
            const seg = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
            if (acc + seg >= target || i === pts.length - 2) {
              const t = seg > 0 ? Math.max(0, Math.min(1, (target - acc) / seg)) : 0;
              return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * t, y: pts[i].y + (pts[i + 1].y - pts[i].y) * t };
            }
            acc += seg;
          }
          return { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y };
        };
        const ratioAtPoint = (pts, pt) => {
          const total = polyLength(pts);
          if (total <= 0) return 0.5;
          const proj = this._projectPointOnPoints(pts, pt);
          return Math.max(0.05, Math.min(0.95, proj.distAlong / total));
        };

        const netGroups = new Map();
        const wirePtsRaw = new Map();
        for (let i = 0; i < this.wires.length; i++) {
          const w = this.wires[i];
          if (w.style === 'diagonal' || w.toWireId) continue;
          const root = this.resolveWireRoot(w);
          if (!root.compId) continue;
          const key = `${root.compId}\u0000${root.pin}`;
          if (targetRootKeys && !targetRootKeys.has(key)) continue;
          const pts = getPts(w);
          if (!pts || pts.length < 2) continue;
          wirePtsRaw.set(w.id, pts);
          let arr = netGroups.get(key);
          if (!arr) { arr = []; netGroups.set(key, arr); }
          arr.push({ wire: w, origIndex: i, rootCompId: root.compId, rootPin: root.pin });
        }

        let changedCount = 0;
        for (const group of netGroups.values()) {
          if (group.length < 2) continue;
          const fc = this.getComponent(group[0].rootCompId);
          if (!fc) continue;
          const rootPos = fc.getPinWorldPos(true, group[0].rootPin);

          const groupIdSet = new Set(group.map(g => g.wire.id));
          let hasOutsideRef = false;
          for (const ow of this.wires) {
            if (!groupIdSet.has(ow.id) && ow.fromWireId && groupIdSet.has(ow.fromWireId)) {
              hasOutsideRef = true;
              break;
            }
          }
          if (hasOutsideRef) continue;

          const oldTrunks = [];
          const leafEntries = [];
          for (const g of group) {
            if (this.isForkTrunkWire(g.wire)) oldTrunks.push(g);
            else leafEntries.push(g);
          }
          if (leafEntries.length === 0) continue;
          if (leafEntries.length === 1 && oldTrunks.length === 0) continue;

          const fullCache = new Map();
          const buildFull = (w, depth = 0) => {
            if (fullCache.has(w.id)) return fullCache.get(w.id);
            const ownPts = wirePtsRaw.get(w.id);
            if (!ownPts) return null;
            if (!w.fromWireId || w.fromCompId || depth > 32) {
              fullCache.set(w.id, ownPts);
              return ownPts;
            }
            const parent = this.getWire(w.fromWireId);
            const parentFull = parent ? buildFull(parent, depth + 1) : null;
            if (!parentFull) return null;
            const forkPt = ownPts[0];
            if (this._projectPointOnPoints(parentFull, forkPt).distSq > 16) return null;
            const prefix = this._extractPrefixPoints(parentFull, forkPt);
            const combined = this._simplifyOrthoPts([...prefix, ...ownPts.slice(1)]);
            fullCache.set(w.id, combined);
            return combined;
          };

          const oldProbePositions = [];
          for (const p of (this.probes || [])) {
            if (p.compId || !groupIdSet.has(p.wireId)) continue;
            const oldPts = wirePtsRaw.get(p.wireId);
            if (oldPts) oldProbePositions.push({ probe: p, pt: pointAtRatio(oldPts, p.offsetRatio) });
          }

          const items = [];
          for (const g of leafEntries) {
            const fullPts = buildFull(g.wire);
            if (!fullPts || fullPts.length < 2 || !ptEq(fullPts[0], rootPos)) continue;
            const cum = [0];
            for (let k = 0; k + 1 < fullPts.length; k++) {
              cum.push(cum[k] + Math.hypot(fullPts[k + 1].x - fullPts[k].x, fullPts[k + 1].y - fullPts[k].y));
            }
            items.push({ wire: g.wire, pts: fullPts, cum, total: cum[cum.length - 1], origIndex: g.origIndex });
          }
          if (items.length === 0) continue;
          if (items.length < leafEntries.length) continue;
          if (items.length === 1 && oldTrunks.length === 0) continue;

          const oldTrunkIds = new Set(oldTrunks.map(g => g.wire.id));
          if (oldTrunkIds.size > 0) {
            this.wires = this.wires.filter(w => !oldTrunkIds.has(w.id));
            for (const tid of oldTrunkIds) this.wireMap.delete(tid);
            changedCount += oldTrunkIds.size;
          }

          const infoAtDist = (it, d) => {
            const pts = it.pts, cum = it.cum;
            if (d >= it.total - 0.5) return { ended: true, pt: pts[pts.length - 1], dir: null, segRemaining: 0 };
            for (let i = 0; i + 1 < pts.length; i++) {
              if (d < cum[i + 1] - 0.5) {
                const segLen = cum[i + 1] - cum[i];
                const rem = cum[i + 1] - d;
                const t = segLen > 0 ? Math.max(0, (d - cum[i]) / segLen) : 0;
                const pt = {
                  x: Math.round(pts[i].x + (pts[i + 1].x - pts[i].x) * t),
                  y: Math.round(pts[i].y + (pts[i + 1].y - pts[i].y) * t)
                };
                return { ended: false, pt, dir: segDir(pts[i], pts[i + 1], i), segRemaining: rem };
              }
            }
            return { ended: true, pt: pts[pts.length - 1], dir: null, segRemaining: 0 };
          };

          const suffixFromDist = (it, d, startPt) => {
            const pts = it.pts, cum = it.cum;
            const out = [{ x: startPt.x, y: startPt.y }];
            for (let i = 0; i < pts.length; i++) {
              if (cum[i] > d + 0.5) out.push({ x: pts[i].x, y: pts[i].y });
            }
            return this._simplifyOrthoPts(out);
          };

          const applyGeometry = (it, distAlong, startPt, parentWire) => {
            const w = it.wire;
            const prevFromComp = w.fromCompId;
            const prevFromWire = w.fromWireId;
            const prevFp = w.fromPoint ? `${w.fromPoint.x},${w.fromPoint.y}` : '';
            const suffix = suffixFromDist(it, distAlong, startPt);
            if (suffix.length < 2) return;

            if (!parentWire) {
              w.fromCompId = group[0].rootCompId;
              w.fromPin = group[0].rootPin;
              w._fromComp = fc;
              w.fromWireId = null;
              w.fromPoint = null;
            } else {
              w.fromCompId = '';
              w.fromPin = 0;
              w._fromComp = null;
              w.fromWireId = parentWire.id;
              w.fromPoint = { x: Math.round(startPt.x), y: Math.round(startPt.y) };
            }

            let corners = suffix.slice(1, -1).map(p => ({ x: p.x, y: p.y }));
            if (corners.length === 0 && suffix.length === 2) {
              const pA = suffix[0], pB = suffix[1];
              const isForwardStraight = Math.abs(pA.y - pB.y) < 0.5 && pB.x >= pA.x + 20;
              if (!isForwardStraight) corners = [{ x: pB.x, y: pB.y }];
            }
            // A wire still on its automatic default path stays automatic once its corners are stored.
            if (!w.autoRouted && w.style !== 'diagonal' && (!w.waypoints || w.waypoints.length === 0)) w.autoRouted = true;
            w.waypoints = corners;

            const newFp = w.fromPoint ? `${w.fromPoint.x},${w.fromPoint.y}` : '';
            if (w.fromCompId !== prevFromComp || w.fromWireId !== prevFromWire || newFp !== prevFp) {
              changedCount++;
            }
          };

          const newTrunks = [];
          if (items.length === 1) {
            applyGeometry(items[0], 0, rootPos, null);
          } else {
            const decompose = (subItems, originDist, originPt, parentWire, depth = 0) => {
              if (!subItems || subItems.length === 0 || depth > 80) return;
              if (subItems.length === 1) {
                applyGeometry(subItems[0], originDist, originPt, parentWire);
                return;
              }
              const dirBuckets = new Map();
              for (const it of subItems) {
                const inf = infoAtDist(it, originDist);
                if (inf.ended || inf.segRemaining <= 0.5) {
                  applyGeometry(it, originDist, originPt, parentWire);
                  continue;
                }
                let bucket = dirBuckets.get(inf.dir);
                if (!bucket) { bucket = []; dirBuckets.set(inf.dir, bucket); }
                bucket.push({ item: it, segRem: inf.segRemaining });
              }

              for (const [dir, entries] of dirBuckets.entries()) {
                const bucketItems = entries.map(e => e.item);
                if (bucketItems.length === 1) {
                  applyGeometry(bucketItems[0], originDist, originPt, parentWire);
                  continue;
                }
                if (dir.startsWith('DIAG:')) {
                  for (const it of bucketItems) {
                    applyGeometry(it, originDist, originPt, parentWire);
                  }
                  continue;
                }
                const dMin = Math.min(...entries.map(e => e.segRem));
                if (!(dMin > 0.5)) {
                  for (const it of bucketItems) {
                    applyGeometry(it, originDist, originPt, parentWire);
                  }
                  continue;
                }

                let forkDist = originDist + dMin;
                let guard = 0;
                while (guard++ < 200) {
                  const nextInfos = bucketItems.map(it => infoAtDist(it, forkDist));
                  if (nextInfos.some(inf => inf.ended || !(inf.segRemaining > 0.5))) break;
                  const d0 = nextInfos[0].dir;
                  if (!d0 || d0.startsWith('DIAG:')) break;
                  if (nextInfos.every(inf => inf.dir === d0)) {
                    const stepMin = Math.min(...nextInfos.map(inf => inf.segRemaining));
                    if (!(stepMin > 0.5)) break;
                    forkDist += stepMin;
                  } else {
                    break;
                  }
                }

                const jInfo = infoAtDist(bucketItems[0], forkDist);
                const J = { x: Math.round(jInfo.pt.x), y: Math.round(jInfo.pt.y) };

                const endedAtFork = [];
                const contAtFork = [];
                for (const it of bucketItems) {
                  const inf = infoAtDist(it, forkDist);
                  if (inf.ended || !(inf.segRemaining > 0.5)) endedAtFork.push(it);
                  else contAtFork.push(it);
                }

                if (endedAtFork.length > 0) {
                  const stem = endedAtFork[0];
                  applyGeometry(stem, originDist, originPt, parentWire);
                  if (contAtFork.length > 0) {
                    decompose(contAtFork, forkDist, J, stem.wire, depth + 1);
                  }
                  continue;
                }

                const refItem = bucketItems[0];
                const trunkPts = [{ x: Math.round(originPt.x), y: Math.round(originPt.y) }];
                for (let k = 0; k < refItem.pts.length; k++) {
                  if (refItem.cum[k] > originDist + 0.5 && refItem.cum[k] < forkDist - 0.5) {
                    trunkPts.push({ x: Math.round(refItem.pts[k].x), y: Math.round(refItem.pts[k].y) });
                  }
                }
                trunkPts.push(J);
                const cleanTrunkPts = this._simplifyOrthoPts(trunkPts);
                let trunkCorners = cleanTrunkPts.slice(1, -1).map(p => ({ x: p.x, y: p.y }));
                if (trunkCorners.length === 0 && cleanTrunkPts.length === 2) {
                  const pA = cleanTrunkPts[0], pB = cleanTrunkPts[1];
                  const isForwardStraight = Math.abs(pA.y - pB.y) < 0.5 && pB.x >= pA.x + 20;
                  if (!isForwardStraight) trunkCorners = [{ x: pB.x, y: pB.y }];
                }

                const trunkWire = this.addWire(
                  parentWire ? null : group[0].rootCompId,
                  parentWire ? 0 : group[0].rootPin,
                  null,
                  0,
                  null,
                  [],
                  {
                    fromWireId: parentWire ? parentWire.id : null,
                    fromPoint: parentWire ? { x: Math.round(originPt.x), y: Math.round(originPt.y) } : null,
                    toPoint: J
                  }
                );
                if (!trunkWire) {
                  for (const it of bucketItems) applyGeometry(it, originDist, originPt, parentWire);
                  continue;
                }
                trunkWire.waypoints = trunkCorners;
                trunkWire.autoRouted = true;
                newTrunks.push(trunkWire);
                changedCount++;

                decompose(bucketItems, forkDist, J, trunkWire, depth + 1);
              }
            };

            decompose(items, 0, rootPos, null, 0);
          }

          if (oldProbePositions.length > 0) {
            const candidateWires = [...newTrunks, ...items.map(it => it.wire)];
            const postPtsMap = new Map();
            for (const nw of candidateWires) {
              const p = getPts(nw);
              if (p && p.length >= 2) postPtsMap.set(nw.id, p);
            }
            for (const { probe, pt } of oldProbePositions) {
              let bestWire = null;
              let bestDistSq = Infinity;
              const curPts = postPtsMap.get(probe.wireId);
              if (curPts && this._projectPointOnPoints(curPts, pt).distSq <= 4) {
                bestWire = this.getWire(probe.wireId);
              }
              if (!bestWire) {
                for (const nw of candidateWires) {
                  const pts = postPtsMap.get(nw.id);
                  if (!pts) continue;
                  const proj = this._projectPointOnPoints(pts, pt);
                  if (proj.distSq < bestDistSq) {
                    bestDistSq = proj.distSq;
                    bestWire = nw;
                  }
                }
              }
              if (bestWire && postPtsMap.has(bestWire.id)) {
                probe.wireId = bestWire.id;
                probe.offsetRatio = ratioAtPoint(postPtsMap.get(bestWire.id), pt);
              }
            }
          }
        }
        return changedCount;
      }

      getProbe(id) {
        return this.probeMap.get(id) || null;
      }

      syncWirePointers() {
        this.wireMap.clear();
        for (let i = 0; i < this.wires.length; i++) {
          const w = this.wires[i];
          w._circuit = this;
          w._fromComp = this.compMap.get(w.fromCompId) || null;
          w._toComp = this.compMap.get(w.toCompId) || null;
          this.wireMap.set(w.id, w);
        }
        for (let i = 0; i < this.wires.length; i++) {
          const w = this.wires[i];
          w._fromWire = w.fromWireId ? (this.wireMap.get(w.fromWireId) || null) : null;
        }
        this.probeMap.clear();
        for (let i = 0; i < this.probes.length; i++) {
          const p = this.probes[i];
          this.probeMap.set(p.id, p);
        }
        this._wireIndexEpoch = -1;
        this._ensureWireIndex();
      }

      removeComponent(compId, ringBuffer = null) {
        const idx = this.components.findIndex(c => c.id === compId);
        if (idx === -1) return;
        const comp = this.components[idx];
        if (comp.type === 'PROBE') {
          this._probeCompCount = Math.max(0, (this._probeCompCount || 0) - 1);
          if (ringBuffer) ringBuffer.removeChannel(comp.id);
        }
        const attachedProbes = this.probes.filter(p => p && p.compId === compId);
        for (const probe of attachedProbes) this.removeProbe(probe.id, ringBuffer);
        if (comp.params && comp.params.ref) {
          this._refMap.delete(comp.params.ref);
          this._refNext.delete(referencePrefixForType(comp.type));
        }
        this.components.splice(idx, 1);
        this.compMap.delete(compId);
        this._refSyncedLen = this.components.length;
        this._topoVersion++;
        const removedWires = this.wires.filter(
          w => w.fromCompId === compId || w.toCompId === compId || this.resolveWireRoot(w).compId === compId
        );
        for (const w of removedWires) {
          this.removeWire(w.id, ringBuffer);
        }
        this.syncWirePointers();
      }

      addWire(fromCompId, fromPin, toCompId, toPin, forcedId = null, waypoints = [], extra = {}) {
        const fromComp = fromCompId ? this.getComponent(fromCompId) : null;
        const toComp = toCompId ? this.getComponent(toCompId) : null;

        if (fromCompId && !fromComp) return null;
        if (fromComp && (fromPin < 0 || fromPin >= fromComp.outputs.length)) return null;

        if (toCompId && !toComp) return null;
        if (toComp && (toPin < 0 || toPin >= toComp.inputs.length)) return null;

        const hasStart = Boolean(fromComp || extra.fromWireId || extra.fromPoint);
        const hasEnd = Boolean(toComp || extra.toWireId || extra.toPoint);
        if (!hasStart && !hasEnd) return null;

        if (toCompId && toComp) {
          const existingWire = this.getWireToInput(toCompId, toPin);
          if (existingWire) {
            this.removeWire(existingWire.id);
          }
        }

        this._ensureWireIndex();
        const cleanForced = (forcedId && forcedId !== '__proto__' && forcedId !== 'constructor' && forcedId !== 'prototype' && !this.wireMap.has(String(forcedId)))
          ? String(forcedId)
          : null;
        if (cleanForced) this._bumpNextIdFrom(cleanForced);
        const id = cleanForced || this.generateId('wire');
        const wire = new Wire(id, fromCompId || '', fromPin || 0, toCompId || '', toPin || 0, waypoints, extra);
        wire._circuit = this;
        wire._fromComp = fromComp;
        wire._toComp = toComp;

        let lvl = 0;
        if (fromComp && fromComp.outputs[fromPin]) {
          lvl = fromComp.outputs[fromPin].value || 0;
        } else if (extra && extra.fromWireId) {
          const parentW = this.wireMap ? this.wireMap.get(extra.fromWireId) : this.getWire(extra.fromWireId);
          wire._fromWire = parentW || null;
          if (parentW) lvl = parentW.level || 0;
        }
        wire.level = lvl;

        this.wires.push(wire);
        this.wireMap.set(wire.id, wire);
        if (wire._toCompId) {
          this._inputWireMap.set(`${wire._toCompId}\u0000${wire._toPin}`, wire);
        }
        if (wire._fromWireId) {
          this._forkChildCounts.set(wire._fromWireId, (this._forkChildCounts.get(wire._fromWireId) || 0) + 1);
        }
        this._wireIndexEpoch = Wire._linkEpoch;
        this._wireIndexLen = this.wires.length;
        this._topoVersion++;
        if (toComp && toComp.inputs[toPin]) {
          toComp.inputs[toPin].value = wire.level;
        }
        return wire;
      }

      removeWire(wireId, ringBuffer = null) {
        const attachedProbes = this.probes.filter(p => !p.compId && p.wireId === wireId);
        for (const p of attachedProbes) {
          this.removeProbe(p.id, ringBuffer);
        }

        const wire = this.wireMap.get(wireId) || this.wires.find(w => w.id === wireId);
        if (wire) {
          const parentId = (!wire.fromCompId && wire.fromWireId) ? wire.fromWireId : null;

          // Promote downstream fromWireId branches when deleting an intermediate trunk whose driver still exists
          const directChildren = this.wires.filter(w => w.fromWireId === wireId && !w.fromCompId);
          const driverAlive = wire.fromCompId ? Boolean(this.compMap.get(wire.fromCompId)) : Boolean(wire.fromWireId || wire.fromPoint);
          if (directChildren.length > 0 && driverAlive) {
            const pPts = this._getFallbackWirePolyline(wire);
            if (pPts && pPts.length >= 2) {
              const ranked = directChildren.map(ch => {
                const cPts = this._getFallbackWirePolyline(ch);
                const anchor = ch.fromPoint || (cPts[0] ? cPts[0] : pPts[0]);
                const proj = this._projectPointOnPoints(pPts, anchor);
                return { ch, cPts, anchor, proj };
              }).sort((a, b) => b.proj.distAlong - a.proj.distAlong);

              const primary = ranked[0];
              if (primary.proj.distSq <= 16) {
                const prefixPts = this._extractPrefixPoints(pPts, primary.proj.point);
                primary.ch.fromCompId = wire.fromCompId;
                primary.ch.fromPin = wire.fromPin;
                primary.ch._fromComp = wire.fromCompId ? (this.compMap.get(wire.fromCompId) || null) : null;
                primary.ch.fromWireId = wire.fromWireId;
                primary.ch.fromPoint = (wire.fromWireId || !wire.fromCompId) && wire.fromPoint ? { ...wire.fromPoint } : null;

                const combined = this._simplifyOrthoPts([
                  ...prefixPts,
                  ...primary.cPts.slice(1)
                ]);
                let corners = combined.length >= 2 ? combined.slice(1, -1).map(p => ({ x: p.x, y: p.y })) : [];
                if (corners.length === 0 && combined.length === 2) {
                  const pA = combined[0], pB = combined[1];
                  if (!(Math.abs(pA.y - pB.y) < 0.5 && pB.x >= pA.x + 20)) corners = [{ x: pB.x, y: pB.y }];
                }
                primary.ch.waypoints = corners;

                for (let k = 1; k < ranked.length; k++) {
                  const sib = ranked[k];
                  sib.ch.fromWireId = primary.ch.id;
                  if (!sib.ch.fromPoint) sib.ch.fromPoint = { x: sib.proj.point.x, y: sib.proj.point.y };
                }
              }
            }
          }

          const toComp = wire._toComp || this.getComponent(wire.toCompId);
          if (toComp && toComp.inputs[wire.toPin]) {
            toComp.inputs[wire.toPin].value = 0;
          }
          for (const other of this.wires) {
            if (other.toWireId === wireId) other.toWireId = null;
            if (other.fromWireId === wireId && other.fromPoint) other.fromWireId = null;
          }
          this.wireMap.delete(wireId);
          const idx = this.wires.findIndex(w => w.id === wireId);
          if (idx !== -1) {
            this.wires.splice(idx, 1);
          }

          if (parentId) {
            const parent = this.wireMap.get(parentId) || this.wires.find(w => w.id === parentId);
            if (parent && !parent.toCompId && !parent.toWireId && parent.toPoint) {
              const remainingChildren = this.wires.filter(w => w.fromWireId === parent.id && !w.fromCompId);
              if (remainingChildren.length === 0) {
                this.removeWire(parent.id, ringBuffer);
              } else if (remainingChildren.length === 1) {
                const onlyChild = remainingChildren[0];
                const parentPts = this._getFallbackWirePolyline(parent);
                const childPts = this._getFallbackWirePolyline(onlyChild);
                const polyLen = (pts) => {
                  let len = 0;
                  for (let k = 0; k + 1 < pts.length; k++) len += Math.hypot(pts[k + 1].x - pts[k].x, pts[k + 1].y - pts[k].y);
                  return len;
                };
                const ptAtRatio = (pts, ratio) => {
                  const total = polyLen(pts);
                  if (total <= 0 || pts.length === 0) return pts[0] ? { x: pts[0].x, y: pts[0].y } : { x: 0, y: 0 };
                  const target = Math.max(0, Math.min(1, ratio)) * total;
                  let acc = 0;
                  for (let k = 0; k + 1 < pts.length; k++) {
                    const seg = Math.hypot(pts[k + 1].x - pts[k].x, pts[k + 1].y - pts[k].y);
                    if (acc + seg >= target || k === pts.length - 2) {
                      const t = seg > 0 ? Math.max(0, Math.min(1, (target - acc) / seg)) : 0;
                      return { x: pts[k].x + (pts[k + 1].x - pts[k].x) * t, y: pts[k].y + (pts[k + 1].y - pts[k].y) * t };
                    }
                    acc += seg;
                  }
                  return { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y };
                };
                const probeSnap = [];
                for (const pr of (this.probes || [])) {
                  if (pr.compId) continue;
                  if (pr.wireId === parent.id && parentPts.length >= 2) {
                    probeSnap.push({ probe: pr, pt: ptAtRatio(parentPts, pr.offsetRatio) });
                  } else if (pr.wireId === onlyChild.id && childPts.length >= 2) {
                    probeSnap.push({ probe: pr, pt: ptAtRatio(childPts, pr.offsetRatio) });
                  }
                }

                const origAnchor = (onlyChild.fromPoint ? { ...onlyChild.fromPoint } : null) ||
                  (childPts[0] ? { ...childPts[0] } : parent.toPoint);

                onlyChild.fromCompId = parent.fromCompId || '';
                onlyChild.fromPin = parent.fromPin || 0;
                onlyChild._fromComp = parent.fromCompId ? (this.compMap.get(parent.fromCompId) || null) : null;
                onlyChild.fromWireId = parent.fromWireId || null;
                onlyChild.fromPoint = (!onlyChild.fromCompId && parent.fromPoint) ? { ...parent.fromPoint } : null;

                if (parentPts.length >= 2 && childPts.length >= 2) {
                  const prefixPts = this._extractPrefixPoints(parentPts, origAnchor);
                  const combined = this._simplifyOrthoPts([...prefixPts, ...childPts.slice(1)]);
                  let corners = combined.length >= 2 ? combined.slice(1, -1).map(p => ({ x: p.x, y: p.y })) : [];
                  if (corners.length === 0 && combined.length === 2) {
                    const pA = combined[0], pB = combined[1];
                    if (!(Math.abs(pA.y - pB.y) < 0.5 && pB.x >= pA.x + 20)) corners = [{ x: pB.x, y: pB.y }];
                  }
                  onlyChild.waypoints = corners;
                }

                const mergedPts = this._getFallbackWirePolyline(onlyChild);
                const mergedLen = polyLen(mergedPts);
                for (const { probe, pt } of probeSnap) {
                  probe.wireId = onlyChild.id;
                  if (mergedLen > 0 && mergedPts.length >= 2) {
                    const proj = this._projectPointOnPoints(mergedPts, pt);
                    probe.offsetRatio = Math.max(0.05, Math.min(0.95, proj.distAlong / mergedLen));
                  }
                }

                this.wireMap.delete(parent.id);
                const pIdx = this.wires.findIndex(w => w.id === parent.id);
                if (pIdx !== -1) this.wires.splice(pIdx, 1);
              }
            }
          }
        }
      }

      addProbe(wireId, params = {}) {
        const rawCompId = params && params.compId ? String(params.compId) : '';
        const forbidden = (value) => value === '__proto__' || value === 'constructor' || value === 'prototype';
        let targetWire = null;
        let targetComp = null;
        if (rawCompId) {
          if (forbidden(rawCompId)) return null;
          targetComp = this.compMap.get(rawCompId) || null;
          if (!targetComp || (targetComp.type !== 'INPUT_PIN' && targetComp.type !== 'OUTPUT_PIN')) return null;
          const existing = this.probes.find(p => p && p.compId === rawCompId);
          if (existing) return existing;
          wireId = '';
        } else {
          targetWire = this.wireMap.get(wireId) || this.wires.find(w => w.id === wireId) || null;
          if (!targetWire) return null;
          wireId = targetWire.id;
        }
        const cleanForced = (params.id && !forbidden(String(params.id)) && !this.probeMap.has(String(params.id)))
          ? String(params.id)
          : null;
        if (cleanForced) this._bumpNextIdFrom(cleanForced);
        const id = cleanForced || this.generateId('prb');
        const count = this.probes.length;
        const color = params.color || PROBE_PALETTE[count % PROBE_PALETTE.length];
        const name = params.name || `CH${count + 1}`;
        const offsetRatio = params.offsetRatio !== undefined ? params.offsetRatio : 0.5;
        const probe = new Probe(id, wireId, name, color, offsetRatio, rawCompId);
        this.probes.push(probe);
        this.probeMap.set(probe.id, probe);
        return probe;
      }

      ensurePinProbe(comp, params = {}) {
        if (!comp || (comp.type !== 'INPUT_PIN' && comp.type !== 'OUTPUT_PIN')) return null;
        const existing = this.probes.find(p => p && p.compId === comp.id);
        if (existing) return existing;
        const count = this.probes.length;
        const name = params.name || String(comp.params && (comp.params.label || comp.params.ref) || '').slice(0, 24) || `CH${count + 1}`;
        const color = params.color || PROBE_PALETTE[count % PROBE_PALETTE.length];
        return this.addProbe(null, { compId: comp.id, name, color, offsetRatio: 0.5 });
      }

      removeProbe(probeId, ringBuffer = null) {
        this.probeMap.delete(probeId);
        const idx = this.probes.findIndex(p => p.id === probeId);
        if (idx !== -1) {
          this.probes.splice(idx, 1);
        }
        if (ringBuffer) {
          ringBuffer.removeChannel(probeId);
        }
      }

      moveProbe(probeId, targetIndex) {
        const currentIndex = this.probes.findIndex(p => p.id === probeId);
        if (currentIndex === -1) return false;
        const clamped = Math.max(0, Math.min(this.probes.length - 1, Math.trunc(targetIndex)));
        if (clamped === currentIndex) return false;
        const [probe] = this.probes.splice(currentIndex, 1);
        this.probes.splice(clamped, 0, probe);
        return true;
      }

      moveProbeBy(probeId, delta) {
        const currentIndex = this.probes.findIndex(p => p.id === probeId);
        if (currentIndex === -1) return false;
        return this.moveProbe(probeId, currentIndex + delta);
      }

      getWireToInput(toCompId, toPin) {
        if (!toCompId) return null;
        this._ensureWireIndex();
        return this._inputWireMap.get(`${toCompId}\u0000${toPin}`) || null;
      }

      updateGateInputCount(compId, newCount) {
        const comp = this.getComponent(compId);
        if (!comp) return;
        const rawN = parseInt(newCount, 10);
        const n = Number.isFinite(rawN) ? Math.max(2, Math.min(8, rawN)) : 2;
        comp.params.numInputs = n;
        if (Array.isArray(comp.params.invertedInputs)) {
          const old = comp.params.invertedInputs;
          comp.params.invertedInputs = Array.from({ length: n }, (_, i) => Boolean(old[i]));
        } else {
          comp.params.invertedInputs = new Array(n).fill(false);
        }
        comp.rebuildPins();
        this._topoVersion++;

        const removed = this.wires.filter(w => w.toCompId === compId && w.toPin >= n).map(w => w.id);
        removed.forEach(id => this.removeWire(id));
      }

      snapOpenWiresToComponent(comp, snapRadius = 28) {
        if (!comp || !this.wires) return 0;
        let snappedCount = 0;
        const snappedWireIds = [];

        // 1. Input pins: match open toPoint ends to unoccupied input pins by best alignment
        const inCandidates = [];
        for (let i = 0; i < comp.inputs.length; i++) {
          if (this.getWireToInput(comp.id, i)) continue;
          const pinPos = comp.getPinWorldPos(false, i);
          const minX = Math.min(comp.x, pinPos.x);
          const maxX = comp.x + comp.width;
          for (const w of this.wires) {
            if (!w.toPoint || w.toCompId || w.toWireId || this.isForkTrunkWire(w)) continue;
            const root = this.resolveWireRoot(w);
            if (w.fromCompId === comp.id || root.compId === comp.id) continue;
            const inBody = w.toPoint.x >= minX && w.toPoint.x <= maxX &&
              w.toPoint.y >= comp.y && w.toPoint.y <= comp.y + comp.height;
            const clampedX = Math.max(minX, Math.min(maxX, w.toPoint.x));
            const d = Math.hypot(w.toPoint.x - clampedX, w.toPoint.y - pinPos.y);
            if (inBody || (w.toPoint.x <= maxX + 12 && d <= snapRadius)) {
              const cost = Math.abs(w.toPoint.y - pinPos.y) * 4 + Math.hypot(w.toPoint.x - pinPos.x, w.toPoint.y - pinPos.y);
              inCandidates.push({ w, pinIndex: i, cost });
            }
          }
        }
        if (inCandidates.length > 0) {
          inCandidates.sort((a, b) => a.cost - b.cost);
          const usedWires = new Set();
          const usedPins = new Set();
          for (const cand of inCandidates) {
            if (usedWires.has(cand.w.id) || usedPins.has(cand.pinIndex)) continue;
            usedWires.add(cand.w.id);
            usedPins.add(cand.pinIndex);
            cand.w.toCompId = comp.id;
            cand.w.toPin = cand.pinIndex;
            cand.w.toPoint = null;
            cand.w.toWireId = null;
            cand.w._toComp = comp;
            cand.w.waypoints = [];
            cand.w.autoRouted = true;
            snappedWireIds.push(cand.w.id);
            snappedCount++;
          }
        }

        // 2. Output pins: match open fromPoint starts to output pins by best alignment
        const outCandidates = [];
        for (let i = 0; i < comp.outputs.length; i++) {
          const pinPos = comp.getPinWorldPos(true, i);
          const minX = comp.x;
          const maxX = Math.max(comp.x + comp.width, pinPos.x);
          const hasExistingOut = this.wires.some(ow => ow.fromCompId === comp.id && ow.fromPin === i);
          for (const w of this.wires) {
            if (!w.fromPoint || w.fromCompId || w.fromWireId || w.toCompId === comp.id) continue;
            const inBody = w.fromPoint.x >= minX && w.fromPoint.x <= maxX &&
              w.fromPoint.y >= comp.y && w.fromPoint.y <= comp.y + comp.height;
            const clampedX = Math.max(minX, Math.min(maxX, w.fromPoint.x));
            const d = Math.hypot(w.fromPoint.x - clampedX, w.fromPoint.y - pinPos.y);
            if (inBody || (w.fromPoint.x >= minX - 12 && d <= snapRadius)) {
              const cost = Math.abs(w.fromPoint.y - pinPos.y) * 4 +
                Math.hypot(w.fromPoint.x - pinPos.x, w.fromPoint.y - pinPos.y) +
                (hasExistingOut ? 2 : 0);
              outCandidates.push({ w, pinIndex: i, cost });
            }
          }
        }
        if (outCandidates.length > 0) {
          outCandidates.sort((a, b) => a.cost - b.cost);
          const usedStartWires = new Set();
          for (const cand of outCandidates) {
            if (usedStartWires.has(cand.w.id)) continue;
            usedStartWires.add(cand.w.id);
            cand.w.fromCompId = comp.id;
            cand.w.fromPin = cand.pinIndex;
            cand.w.fromPoint = null;
            cand.w.fromWireId = null;
            cand.w._fromComp = comp;
            cand.w.waypoints = [];
            cand.w.autoRouted = true;
            snappedWireIds.push(cand.w.id);
            snappedCount++;
          }
        }

        this._lastSnappedWireIds = snappedWireIds;
        if (snappedCount > 0) {
          this.syncImmediateWireLevels();
        }
        snappedCount += this.mergeOpenWireTermini(snapRadius);
        return snappedCount;
      }

      mergeOpenWireTermini(snapRadius = 16) {
        if (!this.wires || this.wires.length < 2) return 0;
        let mergesCount = 0;
        let changed = true;
        let passes = 0;

        while (changed && passes < 10) {
          changed = false;
          passes++;

          const openList = [];
          const cellSize = Math.max(16, snapRadius);
          const cellBuckets = new Map();
          const addPtBucket = (pt, entry) => {
            const cx = Math.floor(pt.x / cellSize);
            const cy = Math.floor(pt.y / cellSize);
            const key = (cx * 131072) + cy;
            let b = cellBuckets.get(key);
            if (!b) { b = []; cellBuckets.set(key, b); }
            b.push(entry);
          };

          for (let idx = 0; idx < this.wires.length; idx++) {
            const w = this.wires[idx];
            if (!w) continue;
            const openEnd = Boolean(w.toPoint && !w.toCompId && !w.toWireId && !this.isForkTrunkWire(w));
            const openStart = Boolean(w.fromPoint && !w.fromCompId && !w.fromWireId);
            if (!openEnd && !openStart) continue;
            const entry = { w, idx, openEnd, openStart };
            openList.push(entry);
            if (openEnd) addPtBucket(w.toPoint, entry);
            if (openStart) addPtBucket(w.fromPoint, entry);
          }
          if (openList.length < 2) break;

          for (let aIdx = 0; aIdx < openList.length; aIdx++) {
            const e1 = openList[aIdx];
            const w1 = e1.w;
            const candMap = new Map();
            const collectNear = (pt) => {
              const cx = Math.floor(pt.x / cellSize);
              const cy = Math.floor(pt.y / cellSize);
              for (let dx = -1; dx <= 1; dx++) {
                for (let dy = -1; dy <= 1; dy++) {
                  const bucket = cellBuckets.get((cx + dx) * 131072 + (cy + dy));
                  if (!bucket) continue;
                  for (let k = 0; k < bucket.length; k++) {
                    const e2 = bucket[k];
                    if (e2.idx > e1.idx) candMap.set(e2.w.id, e2);
                  }
                }
              }
            };
            if (e1.openEnd) collectNear(w1.toPoint);
            if (e1.openStart) collectNear(w1.fromPoint);
            if (candMap.size === 0) continue;
            const cands = Array.from(candMap.values()).sort((p, q) => p.idx - q.idx);

            for (let cIdx = 0; cIdx < cands.length; cIdx++) {
              const e2 = cands[cIdx];
              const w2 = e2.w;
              if (!w2 || w1.id === w2.id) continue;

              const w1OpenEnd = e1.openEnd;
              const w1OpenStart = e1.openStart;
              const w2OpenEnd = e2.openEnd;
              const w2OpenStart = e2.openStart;

              // 1. w1 has open end, w2 has open start meeting at same point
              if (w1OpenEnd && w2OpenStart && Math.hypot(w1.toPoint.x - w2.fromPoint.x, w1.toPoint.y - w2.fromPoint.y) <= snapRadius) {
                const P = { x: Math.round(w1.toPoint.x / GRID_SIZE) * GRID_SIZE, y: Math.round(w1.toPoint.y / GRID_SIZE) * GRID_SIZE };
                w1.toCompId = w2.toCompId;
                w1.toPin = w2.toPin;
                w1.toWireId = w2.toWireId;
                w1.toPoint = w2.toPoint ? { ...w2.toPoint } : null;
                w1._toComp = w2._toComp || (w1.toCompId ? this.getComponent(w1.toCompId) : null);
                if (w2.style === 'diagonal') w1.style = 'diagonal';

                const wps1 = w1.waypoints || [];
                const wps2 = w2.waypoints || [];
                const combined = [];
                for (const pt of [...wps1, P, ...wps2]) {
                  if (combined.length === 0 || Math.hypot(pt.x - combined[combined.length - 1].x, pt.y - combined[combined.length - 1].y) > 2) {
                    combined.push({ x: pt.x, y: pt.y });
                  }
                }
                w1.waypoints = combined;

                for (const other of this.wires) {
                  if (other.fromWireId === w2.id) {
                    if (!other.fromPoint) other.fromPoint = { x: P.x, y: P.y };
                    other.fromWireId = w1.id;
                  }
                  if (other.toWireId === w2.id) other.toWireId = w1.id;
                }
                if (this.probes) {
                  for (const pr of this.probes) {
                    if (pr.wireId === w2.id) pr.wireId = w1.id;
                  }
                }

                if (w1._toComp && w1._toComp.inputs[w1.toPin]) {
                  w1._toComp.inputs[w1.toPin].value = w1.level || 0;
                }

                this.removeWire(w2.id);
                mergesCount++;
                changed = true;
                break;
              }

              // 2. w1 has open start, w2 has open end meeting at same point
              if (w1OpenStart && w2OpenEnd && Math.hypot(w1.fromPoint.x - w2.toPoint.x, w1.fromPoint.y - w2.toPoint.y) <= snapRadius) {
                const P = { x: Math.round(w2.toPoint.x / GRID_SIZE) * GRID_SIZE, y: Math.round(w2.toPoint.y / GRID_SIZE) * GRID_SIZE };
                w1.fromCompId = w2.fromCompId;
                w1.fromPin = w2.fromPin;
                w1.fromWireId = w2.fromWireId;
                w1.fromPoint = w2.fromPoint ? { ...w2.fromPoint } : null;
                w1._fromComp = w2._fromComp || (w1.fromCompId ? this.getComponent(w1.fromCompId) : null);
                if (w2.style === 'diagonal') w1.style = 'diagonal';

                const wps1 = w1.waypoints || [];
                const wps2 = w2.waypoints || [];
                const combined = [];
                for (const pt of [...wps2, P, ...wps1]) {
                  if (combined.length === 0 || Math.hypot(pt.x - combined[combined.length - 1].x, pt.y - combined[combined.length - 1].y) > 2) {
                    combined.push({ x: pt.x, y: pt.y });
                  }
                }
                w1.waypoints = combined;

                for (const other of this.wires) {
                  if (other.fromWireId === w2.id) {
                    if (!other.fromPoint) other.fromPoint = { x: P.x, y: P.y };
                    other.fromWireId = w1.id;
                  }
                  if (other.toWireId === w2.id) other.toWireId = w1.id;
                }
                if (this.probes) {
                  for (const pr of this.probes) {
                    if (pr.wireId === w2.id) pr.wireId = w1.id;
                  }
                }

                if (w1._fromComp && w1._fromComp.outputs[w1.fromPin]) {
                  w1.level = w1._fromComp.outputs[w1.fromPin].value || 0;
                }
                if (w1._toComp && w1._toComp.inputs[w1.toPin]) {
                  w1._toComp.inputs[w1.toPin].value = w1.level || 0;
                }

                this.removeWire(w2.id);
                mergesCount++;
                changed = true;
                break;
              }

              // 3. Both have open start meeting at same point (both are inputs from point P)
              if (w1OpenStart && w2OpenStart && Math.hypot(w1.fromPoint.x - w2.fromPoint.x, w1.fromPoint.y - w2.fromPoint.y) <= snapRadius) {
                w2.fromWireId = w1.id;
                w2.fromPoint = null;
                mergesCount++;
                changed = true;
                break;
              }

              // 4. Both have open end meeting at same point
              if (w1OpenEnd && w2OpenEnd && Math.hypot(w1.toPoint.x - w2.toPoint.x, w1.toPoint.y - w2.toPoint.y) <= snapRadius) {
                const w1HasDriver = Boolean(w1.fromCompId || w1.fromWireId);
                const w2HasDriver = Boolean(w2.fromCompId || w2.fromWireId);
                if (w1HasDriver && !w2HasDriver) {
                  if (w2.fromPoint && !w2.toCompId) {
                    const P = { x: Math.round(w1.toPoint.x / GRID_SIZE) * GRID_SIZE, y: Math.round(w1.toPoint.y / GRID_SIZE) * GRID_SIZE };
                    w1.toPoint = { ...w2.fromPoint };
                    const revWps = (w2.waypoints || []).slice().reverse();
                    w1.waypoints = [...(w1.waypoints || []), P, ...revWps];
                    for (const other of this.wires) {
                      if (other.fromWireId === w2.id) other.fromWireId = w1.id;
                      if (other.toWireId === w2.id) other.toWireId = w1.id;
                    }
                    if (this.probes) {
                      for (const pr of this.probes) { if (pr.wireId === w2.id) pr.wireId = w1.id; }
                    }
                    this.removeWire(w2.id);
                  } else {
                    w2.fromWireId = w1.id;
                    w2.fromPoint = null;
                  }
                  mergesCount++;
                  changed = true;
                  break;
                } else if (!w1HasDriver && w2HasDriver) {
                  if (w1.fromPoint && !w1.toCompId) {
                    const P = { x: Math.round(w2.toPoint.x / GRID_SIZE) * GRID_SIZE, y: Math.round(w2.toPoint.y / GRID_SIZE) * GRID_SIZE };
                    w2.toPoint = { ...w1.fromPoint };
                    const revWps = (w1.waypoints || []).slice().reverse();
                    w2.waypoints = [...(w2.waypoints || []), P, ...revWps];
                    for (const other of this.wires) {
                      if (other.fromWireId === w1.id) other.fromWireId = w2.id;
                      if (other.toWireId === w1.id) other.toWireId = w2.id;
                    }
                    if (this.probes) {
                      for (const pr of this.probes) { if (pr.wireId === w1.id) pr.wireId = w2.id; }
                    }
                    this.removeWire(w1.id);
                  } else {
                    w1.fromWireId = w2.id;
                    w1.fromPoint = null;
                  }
                  mergesCount++;
                  changed = true;
                  break;
                }
              }
            }
            if (changed) break;
          }
        }

        if (mergesCount > 0) {
          this.syncImmediateWireLevels();
        }
        return mergesCount;
      }

      inlineGateIntoWire(wire, gateType = 'NOT', x, y, customParams = {}) {
        if (!wire || !this.wireMap.has(wire.id)) return null;
        const gate = this.addComponent(gateType, x, y, customParams);
        if (!gate) return null;

        const origPts = this._getFallbackWirePolyline(wire);
        let origLen = 0;
        for (let k = 0; k + 1 < origPts.length; k++) {
          origLen += Math.hypot(origPts[k + 1].x - origPts[k].x, origPts[k + 1].y - origPts[k].y);
        }
        const splitCenter = { x: gate.x + gate.width / 2, y: gate.y + gate.height / 2 };
        const splitProj = origPts.length >= 2 ? this._projectPointOnPoints(origPts, splitCenter) : { distAlong: origLen / 2 };
        const wasForkTrunk = !wire.toCompId && !wire.toWireId && Boolean(wire.toPoint);

        const origToCompId = wire.toCompId;
        const origToPin = wire.toPin;
        const origToWireId = wire.toWireId;
        const origToPoint = wire.toPoint ? { ...wire.toPoint } : null;

        wire.toCompId = gate.id;
        wire.toPin = 0;
        wire.toPoint = null;
        wire.toWireId = null;
        wire._toComp = gate;
        wire.waypoints = [];

        const newWire = this.addWire(
          gate.id,
          0,
          origToCompId,
          origToPin,
          null,
          [],
          { toWireId: origToWireId, toPoint: origToPoint }
        );

        if (newWire) {
          for (const cw of this.wires) {
            if (cw.id === wire.id || cw.id === newWire.id || cw.fromWireId !== wire.id) continue;
            if (wasForkTrunk) {
              cw.fromWireId = newWire.id;
            } else if (cw.fromPoint && origPts.length >= 2) {
              const cwProj = this._projectPointOnPoints(origPts, cw.fromPoint);
              if (cwProj.distAlong >= splitProj.distAlong - 1) {
                cw.fromWireId = newWire.id;
              }
            }
          }
          if (this.probes && origLen > 0) {
            for (const pr of this.probes) {
              if (pr.compId) continue;
              if (pr.wireId === wire.id && (pr.offsetRatio * origLen) > splitProj.distAlong) {
                pr.wireId = newWire.id;
                const remLen = Math.max(1, origLen - splitProj.distAlong);
                pr.offsetRatio = Math.max(0.05, Math.min(0.95, ((pr.offsetRatio * origLen) - splitProj.distAlong) / remLen));
              }
            }
          }
        }

        this.snapOpenWiresToComponent(gate);
        this.syncImmediateWireLevels();
        return { gate, wireIn: wire, wireOut: newWire };
      }

      getProbes() {
        return this.probes;
      }

      clear(ringBuffer = null) {
        this.components = [];
        this.compMap.clear();
        this.wires = [];
        this.wireMap.clear();
        this.probes = [];
        this.probeMap.clear();
        this._inputWireMap.clear();
        this._forkChildCounts.clear();
        this._wireIndexEpoch = Wire._linkEpoch;
        this._wireIndexLen = 0;
        this._refMap.clear();
        this._refNext.clear();
        this._refSyncedLen = 0;
        this._probeCompCount = 0;
        this._topoVersion++;
        this.globalGateDelay = Number.isFinite(this.globalGateDelay) ? this.globalGateDelay : 1;
        this.moduleGateDelays = this.moduleGateDelays || {};
        this.nextId = 1;
        if (ringBuffer) ringBuffer.clear();
      }

      syncImmediateWireLevels() {
        const wires = this.wires;
        const comps = this.components;
        const compMap = this.compMap;
        const isComb = { AND: 1, OR: 1, NAND: 1, NOR: 1, XOR: 1, XNOR: 1, NOT: 1, BUFFER: 1, TRI_STATE: 1, MAJORITY: 1, BCD_DEC: 1, FULL_ADDER: 1, MUX: 1, DECODER: 1, COMPARATOR: 1, CONST: 1 };
        const seqTypes = { CLOCK: 1, COUNTER: 1, SHIFT_REG: 1, SR_FF: 1, D_FF: 1, JK_FF: 1, T_FF: 1, D_LATCH: 1 };
        const isCombComp = (c) => Boolean(isComb[c.type]) || (c.type === 'CUSTOM_IC' && (!c.params?.subcircuit?.components || !c.params.subcircuit.components.some(sc => sc && seqTypes[sc.type])));

        const incoming = new Map();
        for (let i = 0; i < wires.length; i++) {
          const w = wires[i];
          const dst = compMap.get(w.toCompId);
          if (!dst) continue;
          let list = incoming.get(dst);
          if (!list) { list = []; incoming.set(dst, list); }
          list.push(w);
        }

        const syncAllWireLevels = () => {
          let hasWireLinks = false;
          for (let i = 0; i < wires.length; i++) {
            const w = wires[i];
            if (w.fromCompId) {
              const src = compMap.get(w.fromCompId);
              w.level = (src && src.outputs[w.fromPin] && src.outputs[w.fromPin].value) ? 1 : 0;
            } else {
              w.level = 0;
            }
            if (w.fromWireId || w.toWireId) hasWireLinks = true;
          }
          if (!hasWireLinks) return;
          const maxWireHops = Math.min(64, wires.length + 2);
          for (let pass = 0; pass < maxWireHops; pass++) {
            let wireChanged = false;
            for (let i = 0; i < wires.length; i++) {
              const w = wires[i];
              if (!w.fromCompId && w.fromWireId) {
                const srcWire = this.wireMap.get(w.fromWireId);
                if (srcWire && srcWire.level === 1 && w.level !== 1) {
                  w.level = 1;
                  wireChanged = true;
                }
              }
              if (w.toWireId && w.level === 1) {
                const dstWire = this.wireMap.get(w.toWireId);
                if (dstWire && !dstWire.fromCompId && dstWire.level !== 1) {
                  dstWire.level = 1;
                  wireChanged = true;
                }
              }
            }
            if (!wireChanged) break;
          }
        };

        const refreshInputs = (comp) => {
          const inp = comp.inputs;
          for (let p = 0; p < inp.length; p++) inp[p].value = 0;
          const list = incoming.get(comp);
          if (!list) return;
          for (let i = 0; i < list.length; i++) {
            const w = list[i];
            if (w.level === 1 && inp[w.toPin]) {
              inp[w.toPin].value = 1;
            }
          }
        };

        const maxPasses = Math.max(4, Math.min(64, comps.length + 2));
        for (let pass = 0; pass < maxPasses; pass++) {
          let changed = false;
          syncAllWireLevels();
          for (let i = 0; i < comps.length; i++) {
            const comp = comps[i];
            refreshInputs(comp);
            if (isCombComp(comp)) {
              comp.compute();
              for (let o = 0; o < comp.outputs.length; o++) {
                if (comp.nextOutputs[o] !== comp.outputs[o].value) {
                  changed = true;
                  break;
                }
              }
              comp.commit(true);
            }
          }
          if (!changed) break;
        }

        syncAllWireLevels();
        for (let i = 0; i < comps.length; i++) refreshInputs(comps[i]);
      }

      toJSON() {
        return {
          version: 1,
          globalGateDelay: Number.isFinite(this.globalGateDelay) ? this.globalGateDelay : 1,
          moduleGateDelays: { ...(this.moduleGateDelays || {}) },
          components: this.components.map(c => c.toJSON()),
          wires: this.wires.map(w => w.toJSON()),
          probes: this.probes.map(p => p.toJSON())
        };
      }

      fromJSON(data, ringBuffer = null) {
        if (!data || !Array.isArray(data.components) || !Array.isArray(data.wires)) {
          throw new Error('Ungültiges JSON-Schaltungsformat.');
        }
        if (data.components.length > 5000 || data.wires.length > 10000 || (Array.isArray(data.probes) && data.probes.length > 500)) {
          throw new Error('Schaltung überschreitet das Sicherheitslimit (max. 5000 Bauteile, 10000 Leitungen, 500 Messpunkte).');
        }
        this.clear(ringBuffer);
        if (data && data.globalGateDelay !== undefined && Number.isFinite(Number(data.globalGateDelay))) {
          this.globalGateDelay = parseGateDelay(data.globalGateDelay, 1);
        } else {
          this.globalGateDelay = 1;
        }
        this.moduleGateDelays = {};
        if (data && data.moduleGateDelays && typeof data.moduleGateDelays === 'object') {
          for (const [k, v] of Object.entries(data.moduleGateDelays)) {
            if (GATE_DELAY_TYPES[k] && Number.isFinite(Number(v))) {
              this.moduleGateDelays[k] = parseGateDelay(v, 1);
            }
          }
        }

        let maxNum = 1;
        const extractNum = (str) => {
          const m = String(str).match(/(\d+)$/);
          return m ? parseInt(m[1], 10) : 0;
        };
        const isForbiddenId = (id) => id === '__proto__' || id === 'constructor' || id === 'prototype';

        for (const cData of data.components) {
          if (!cData || typeof cData !== 'object') continue;
          if (isForbiddenId(cData.id)) continue;
          maxNum = Math.max(maxNum, extractNum(cData.id) + 1);
          if (cData.type === 'PROBE') continue; // Handled as wire tap
          const safeX = Number.isFinite(Number(cData.x)) ? Number(cData.x) : 0;
          const safeY = Number.isFinite(Number(cData.y)) ? Number(cData.y) : 0;
          this.addComponent(cData.type, safeX, safeY, sanitizeParams(cData.params), cData.id, { autoProbe: false });
        }

        for (const wData of data.wires) {
          if (!wData || typeof wData !== 'object') continue;
          if (isForbiddenId(wData.id)) continue;
          maxNum = Math.max(maxNum, extractNum(wData.id) + 1);
          const hasStart = Boolean(this.getComponent(wData.fromCompId) || wData.fromWireId || wData.fromPoint);
          const hasEnd = Boolean(this.getComponent(wData.toCompId) || wData.toWireId || wData.toPoint);
          if (!hasStart && !hasEnd) {
            continue;
          }
          const fromPin = parseInt(wData.fromPin, 10) || 0;
          const toPin = parseInt(wData.toPin, 10) || 0;
          const loadedWire = this.addWire(
            wData.fromCompId || null,
            fromPin,
            wData.toCompId || null,
            toPin,
            wData.id,
            Array.isArray(wData.waypoints) ? wData.waypoints : [],
            {
              fromWireId: wData.fromWireId,
              toWireId: wData.toWireId,
              fromPoint: wData.fromPoint,
              toPoint: wData.toPoint,
              style: wData.style
            }
          );
          if (loadedWire) {
            if (wData.auto === true) loadedWire.autoRouted = true;
            if (Number.isFinite(Number(wData.channelOffset))) loadedWire.channelOffset = Number(wData.channelOffset);
          }
        }

        for (let i = this.wires.length - 1; i >= 0; i--) {
          const w = this.wires[i];
          if (w.fromWireId && !this.wireMap.has(w.fromWireId)) w.fromWireId = null;
          if (w.toWireId && !this.wireMap.has(w.toWireId)) w.toWireId = null;
          const okStart = Boolean(this.compMap.has(w.fromCompId) || w.fromWireId || w.fromPoint);
          const okEnd = Boolean(this.compMap.has(w.toCompId) || w.toWireId || w.toPoint);
          if (!okStart && !okEnd) {
            this.wireMap.delete(w.id);
            this.wires.splice(i, 1);
          }
        }

        if (data.probes && Array.isArray(data.probes)) {
          for (const pData of data.probes) {
            if (!pData || typeof pData !== 'object') continue;
            if (isForbiddenId(pData.id)) continue;
            maxNum = Math.max(maxNum, extractNum(pData.id) + 1);
            this.addProbe(pData.wireId, {
              id: pData.id,
              name: pData.name,
              color: pData.color,
              offsetRatio: pData.offsetRatio,
              compId: pData.compId
            });
          }
        }

        for (const comp of this.components) {
          if (comp.type === 'INPUT_PIN' || comp.type === 'OUTPUT_PIN') this.ensurePinProbe(comp);
        }

        this.nextId = Math.max(this.nextId, maxNum + 1);
        this.syncWirePointers();
        this.syncImmediateWireLevels();
      }

      /**
       * Algebraic & topological schematic plan optimizer (`WISH-077`):
       *  1. Eliminates neutral buffers and double-negation (`NOT -> NOT`) chains
       *  2. Fuses `AND/OR/XOR + NOT` into `NAND/NOR/XNOR` (and vice versa) when fan-out is 1
       *  3. Absorbs standalone `NOT` gates into downstream gate input bubbles (`○`)
       *  4. Simplifies constant/idempotent/complementary gate inputs (`A & A -> A`, `A & !A -> 0`)
       *  5. Merges duplicate combinational subexpressions via DAG Hash-Consing (CSE)
       *  6. Untangles commutative gate input pins monotonically by driver Y (Rearrangement Inequality)
       */
      optimizePlan(options = {}) {
        const stats = {
          removedGates: 0,
          removedWires: 0,
          mergedGates: 0,
          absorbedInverters: 0,
          swappedPins: 0,
          totalChanges: 0
        };
        if (!this.components || this.components.length === 0) return stats;

        const PURE_COMB_GATES = {
          NOT: 1, BUFFER: 1, AND: 1, OR: 1, NAND: 1, NOR: 1, XOR: 1, XNOR: 1, MAJORITY: 1
        };
        const COMMUTATIVE_GATES = {
          AND: 1, OR: 1, NAND: 1, NOR: 1, XOR: 1, XNOR: 1, MAJORITY: 1
        };
        const FLIP_TYPE = {
          AND: 'NAND', NAND: 'AND',
          OR: 'NOR', NOR: 'OR',
          XOR: 'XNOR', XNOR: 'XOR'
        };
        const DEFAULT_INV_OUT = { NOT: true, NAND: true, NOR: true, XNOR: true };

        const getEffOutInv = (comp) => {
          if (comp.params && comp.params.invertedOutput !== undefined) {
            return Boolean(comp.params.invertedOutput);
          }
          return Boolean(DEFAULT_INV_OUT[comp.type]);
        };

        const hasProbeOnWire = (wireId) => {
          for (let i = 0; i < this.probes.length; i++) {
            if (!this.probes[i].compId && this.probes[i].wireId === wireId) return true;
          }
          return false;
        };

        const migrateProbes = (oldWireId, newWireId) => {
          for (let i = this.probes.length - 1; i >= 0; i--) {
            const pr = this.probes[i];
            if (!pr.compId && pr.wireId === oldWireId) {
              if (newWireId) {
                pr.wireId = newWireId;
              } else {
                this.probeMap.delete(pr.id);
                this.probes.splice(i, 1);
              }
            }
          }
        };

        const removeWireById = (wid, fallbackProbeWireId = null) => {
          if (!this.wireMap.has(wid)) return;
          migrateProbes(wid, fallbackProbeWireId);
          this.wireMap.delete(wid);
          const idx = this.wires.findIndex(w => w.id === wid);
          if (idx >= 0) this.wires.splice(idx, 1);
          stats.removedWires++;
          this._inputWireMapDirty = true;
          this._forkCountDirty = true;
        };

        const pruneOrphanForkTrunks = () => {
          let pruned = true;
          while (pruned) {
            pruned = false;
            this._forkCountDirty = true;
            for (let i = this.wires.length - 1; i >= 0; i--) {
              const w = this.wires[i];
              if (!w.toCompId && w.autoRouted && !this.isForkTrunkWire(w)) {
                let altWireId = null;
                const root = this.resolveWireRoot(w);
                if (root.compId) {
                  const other = this.wires.find(ow => ow.id !== w.id && this.resolveWireRoot(ow).compId === root.compId && this.resolveWireRoot(ow).pin === root.pin);
                  if (other) altWireId = other.id;
                }
                removeWireById(w.id, altWireId);
                pruned = true;
              }
            }
          }
        };

        const getOutgoingSinks = (compId, outPin = 0) => {
          const leafCompWires = [];
          const trunkWires = [];
          const floatingWires = [];
          for (let i = 0; i < this.wires.length; i++) {
            const w = this.wires[i];
            const root = this.resolveWireRoot(w);
            if (root.compId !== compId || root.pin !== outPin) continue;
            if (w.toCompId) leafCompWires.push(w);
            else if (this.isForkTrunkWire(w)) trunkWires.push(w);
            else floatingWires.push(w);
          }
          return { leafCompWires, trunkWires, floatingWires };
        };

        const redirectDriverTo = (oldCompId, oldOutPin, newCompId, newOutPin, invertAtSinks = false) => {
          if (oldCompId === newCompId && oldOutPin === newOutPin && !invertAtSinks) return true;
          const { leafCompWires, trunkWires, floatingWires } = getOutgoingSinks(oldCompId, oldOutPin);
          for (let i = 0; i < leafCompWires.length; i++) {
            if (leafCompWires[i].toCompId === newCompId) return false;
          }
          if (invertAtSinks) {
            if (floatingWires.length > 0 || leafCompWires.length === 0) return false;
            for (let i = 0; i < trunkWires.length; i++) {
              if (hasProbeOnWire(trunkWires[i].id)) return false;
            }
            for (let i = 0; i < leafCompWires.length; i++) {
              const lw = leafCompWires[i];
              if (hasProbeOnWire(lw.id)) return false;
              const dst = this.getComponent(lw.toCompId);
              if (!dst || !ONLY_GATE_TYPES[dst.type]) return false;
            }
          }

          const targetFallbackWire = leafCompWires[0]
            ? leafCompWires[0].id
            : (floatingWires[0] ? floatingWires[0].id : (this.wires.find(w => w.fromCompId === newCompId && w.fromPin === newOutPin)?.id || null));

          for (let i = 0; i < trunkWires.length; i++) {
            removeWireById(trunkWires[i].id, targetFallbackWire);
          }

          for (let i = 0; i < leafCompWires.length; i++) {
            const lw = leafCompWires[i];
            lw.fromCompId = newCompId;
            lw.fromPin = newOutPin;
            lw.fromWireId = null;
            lw.fromPoint = null;
            lw.waypoints = [];
            lw.channelOffset = 0;
            lw.autoRouted = true;
            if (invertAtSinks) {
              const dst = this.getComponent(lw.toCompId);
              if (dst) {
                if (!Array.isArray(dst.params.invertedInputs)) {
                  dst.params.invertedInputs = new Array(dst.inputs.length).fill(false);
                }
                dst.params.invertedInputs[lw.toPin] = !dst.params.invertedInputs[lw.toPin];
              }
            }
          }

          for (let i = 0; i < floatingWires.length; i++) {
            const fw = floatingWires[i];
            fw.fromCompId = newCompId;
            fw.fromPin = newOutPin;
            fw.fromWireId = null;
            fw.fromPoint = null;
          }

          this._inputWireMapDirty = true;
          this._forkCountDirty = true;
          return true;
        };

        const deleteGateComponent = (compId, fallbackProbeWireId = null) => {
          const inWires = this.wires.filter(w => w.toCompId === compId);
          for (let i = 0; i < inWires.length; i++) {
            removeWireById(inWires[i].id, fallbackProbeWireId);
          }
          if (this.compMap.has(compId)) {
            this.compMap.delete(compId);
            const idx = this.components.findIndex(c => c.id === compId);
            if (idx >= 0) this.components.splice(idx, 1);
            stats.removedGates++;
          }
          pruneOrphanForkTrunks();
          this._topoVersion = (this._topoVersion + 1) | 0;
        };

        const wouldCreateCombCycle = (srcId, dstId) => {
          if (srcId === dstId) return true;
          const visited = new Set([dstId]);
          const stack = [dstId];
          while (stack.length > 0) {
            const u = stack.pop();
            const uComp = this.getComponent(u);
            if (!uComp || LAYOUT_SEQUENTIAL_TYPES[uComp.type]) continue;
            for (let i = 0; i < this.wires.length; i++) {
              const w = this.wires[i];
              if (!w.toCompId) continue;
              const root = this.resolveWireRoot(w);
              if (root.compId !== u) continue;
              if (w.toCompId === srcId) return true;
              if (!visited.has(w.toCompId)) {
                visited.add(w.toCompId);
                stack.push(w.toCompId);
              }
            }
          }
          return false;
        };

        for (let pass = 0; pass < 8; pass++) {
          let changedInPass = false;

          // 1. Neutral BUFFER / neutralized NOT elimination, NOT->NOT double negation, Gate+NOT fusion, and Bubble-Pushing
          const gateSnapshot = this.components.slice();
          for (let gi = 0; gi < gateSnapshot.length; gi++) {
            const c = gateSnapshot[gi];
            if (!this.compMap.has(c.id)) continue;
            if (c.type !== 'NOT' && c.type !== 'BUFFER') continue;

            const wIn = this.getWireToInput(c.id, 0);
            if (!wIn) continue;
            const root = this.resolveWireRoot(wIn);
            if (!root.compId || root.compId === c.id) continue;
            const srcComp = this.getComponent(root.compId);
            if (!srcComp) continue;

            const invIn = Boolean(c.params && c.params.invertedInputs && c.params.invertedInputs[0]);
            const invOut = getEffOutInv(c);
            const netInv = invIn !== invOut;
            const cSinks = getOutgoingSinks(c.id, 0);
            const hasOut = cSinks.leafCompWires.length > 0 || cSinks.floatingWires.length > 0;
            if (!hasOut) continue;

            if (!netInv) {
              // Pure identity buffer/double-bubbled NOT
              if (!wouldCreateCombCycle(root.compId, c.id) && redirectDriverTo(c.id, 0, root.compId, root.pin, false)) {
                const probeTarget = getOutgoingSinks(root.compId, root.pin).leafCompWires[0]?.id || null;
                deleteGateComponent(c.id, probeTarget);
                changedInPass = true;
                continue;
              }
            } else {
              // Inverting NOT / inverted BUFFER: check upstream exclusive driver first
              const upSinks = getOutgoingSinks(srcComp.id, root.pin);
              const exclusiveToC = (
                upSinks.leafCompWires.length === 1 &&
                upSinks.leafCompWires[0].toCompId === c.id &&
                upSinks.floatingWires.length === 0 &&
                !hasProbeOnWire(wIn.id) &&
                upSinks.trunkWires.every(tw => !hasProbeOnWire(tw.id))
              );

              if (exclusiveToC && (srcComp.type === 'NOT' || srcComp.type === 'BUFFER')) {
                const srcInvIn = Boolean(srcComp.params && srcComp.params.invertedInputs && srcComp.params.invertedInputs[0]);
                const srcNetInv = srcInvIn !== getEffOutInv(srcComp);
                const wUpIn = this.getWireToInput(srcComp.id, 0);
                const rootUp = wUpIn ? this.resolveWireRoot(wUpIn) : null;
                if (srcNetInv && rootUp && rootUp.compId && rootUp.compId !== srcComp.id && rootUp.compId !== c.id) {
                  // Double negation: X -> NOT_1 -> NOT_2 -> sinks  ===>  X -> sinks
                  if (redirectDriverTo(c.id, 0, rootUp.compId, rootUp.pin, false)) {
                    const probeTarget = getOutgoingSinks(rootUp.compId, rootUp.pin).leafCompWires[0]?.id || null;
                    deleteGateComponent(c.id, probeTarget);
                    deleteGateComponent(srcComp.id, probeTarget);
                    stats.absorbedInverters += 2;
                    changedInPass = true;
                    continue;
                  }
                }
              }

              if (exclusiveToC && FLIP_TYPE[srcComp.type] && root.pin === 0) {
                // Fuse AND+NOT -> NAND, OR+NOT -> NOR, XOR+NOT -> XNOR (and vice versa)
                if (redirectDriverTo(c.id, 0, srcComp.id, 0, false)) {
                  const curOutInv = getEffOutInv(srcComp);
                  if (curOutInv === Boolean(DEFAULT_INV_OUT[srcComp.type])) {
                    srcComp.type = FLIP_TYPE[srcComp.type];
                    srcComp.params.invertedOutput = Boolean(DEFAULT_INV_OUT[srcComp.type]);
                  } else {
                    srcComp.params.invertedOutput = !curOutInv;
                  }
                  srcComp.rebuildPins();
                  const probeTarget = getOutgoingSinks(srcComp.id, 0).leafCompWires[0]?.id || null;
                  deleteGateComponent(c.id, probeTarget);
                  stats.absorbedInverters++;
                  changedInPass = true;
                  continue;
                }
              }

              // Bubble-push standalone NOT into downstream gate input bubbles (○)
              if (!wouldCreateCombCycle(root.compId, c.id) && redirectDriverTo(c.id, 0, root.compId, root.pin, true)) {
                const probeTarget = getOutgoingSinks(root.compId, root.pin).leafCompWires[0]?.id || null;
                deleteGateComponent(c.id, probeTarget);
                stats.absorbedInverters++;
                changedInPass = true;
                continue;
              }
            }
          }

          // 2. Idempotent / Complement / Constant Input Simplification on AND/NAND/OR/NOR
          const multiSnapshot = this.components.slice();
          for (let gi = 0; gi < multiSnapshot.length; gi++) {
            const c = multiSnapshot[gi];
            if (!this.compMap.has(c.id)) continue;
            if (c.type !== 'AND' && c.type !== 'NAND' && c.type !== 'OR' && c.type !== 'NOR') continue;
            const cSinks = getOutgoingSinks(c.id, 0);
            if (cSinks.leafCompWires.length === 0 && cSinks.floatingWires.length === 0) continue;

            const isAndFamily = c.type === 'AND' || c.type === 'NAND';
            const identityBit = isAndFamily ? 1 : 0;
            const annihilatorBit = isAndFamily ? 0 : 1;
            const outInv = getEffOutInv(c);

            let annihilated = false;
            const seenPolarities = new Map(); // sigKey -> bitmask (1 for pos, 2 for neg)
            const keptEntries = [];
            const droppedWires = [];

            for (let p = 0; p < c.inputs.length; p++) {
              const invP = Boolean(c.params && c.params.invertedInputs && c.params.invertedInputs[p]) ? 1 : 0;
              const w = this.getWireToInput(c.id, p);
              const root = w ? this.resolveWireRoot(w) : null;
              const drv = (root && root.compId) ? this.getComponent(root.compId) : null;

              if (!w || !drv || drv.type === 'CONST') {
                const rawConst = (w && drv && drv.type === 'CONST') ? (drv.params.value ? 1 : 0) : 0;
                const effConst = rawConst ^ invP;
                if (effConst === annihilatorBit) {
                  annihilated = true;
                }
                if (w) droppedWires.push(w);
                continue;
              }

              const sigKey = `${root.compId}:${root.pin}`;
              const polBit = invP ? 2 : 1;
              const prevMask = seenPolarities.get(sigKey) || 0;
              if ((prevMask | polBit) === 3) {
                // Complementary pair X & !X = 0 or X | !X = 1
                annihilated = true;
              }
              if (prevMask & polBit) {
                // Duplicate identical input X & X = X or X | X = X
                droppedWires.push(w);
              } else {
                seenPolarities.set(sigKey, prevMask | polBit);
                keptEntries.push({ w, root, invP });
              }
            }

            if (annihilated || keptEntries.length === 0) {
              const baseVal = annihilated ? annihilatorBit : identityBit;
              const finalVal = outInv ? (baseVal ^ 1) : baseVal;
              const constComp = this.addComponent('CONST', c.x, c.y, {
                label: `Konstante ${finalVal}`,
                value: finalVal
              });
              if (constComp && redirectDriverTo(c.id, 0, constComp.id, 0, false)) {
                const probeTarget = getOutgoingSinks(constComp.id, 0).leafCompWires[0]?.id || null;
                deleteGateComponent(c.id, probeTarget);
                changedInPass = true;
                continue;
              }
            } else if (keptEntries.length === 1) {
              const sole = keptEntries[0];
              const netInv = Boolean(sole.invP) !== outInv;
              if (!netInv) {
                if (!wouldCreateCombCycle(sole.root.compId, c.id) && redirectDriverTo(c.id, 0, sole.root.compId, sole.root.pin, false)) {
                  const probeTarget = getOutgoingSinks(sole.root.compId, sole.root.pin).leafCompWires[0]?.id || null;
                  deleteGateComponent(c.id, probeTarget);
                  changedInPass = true;
                  continue;
                }
              } else {
                for (let d = 0; d < droppedWires.length; d++) {
                  removeWireById(droppedWires[d].id, sole.w.id);
                }
                c.type = 'NOT';
                c.params.numInputs = 1;
                c.params.invertedInputs = [false];
                c.params.invertedOutput = true;
                sole.w.toPin = 0;
                c.rebuildPins();
                pruneOrphanForkTrunks();
                this._inputWireMapDirty = true;
                this._topoVersion = (this._topoVersion + 1) | 0;
                changedInPass = true;
                continue;
              }
            } else if (keptEntries.length < c.inputs.length && keptEntries.length >= 2) {
              for (let d = 0; d < droppedWires.length; d++) {
                removeWireById(droppedWires[d].id, keptEntries[0].w.id);
              }
              const newInv = new Array(keptEntries.length).fill(false);
              for (let k = 0; k < keptEntries.length; k++) {
                keptEntries[k].w.toPin = k;
                newInv[k] = Boolean(keptEntries[k].invP);
              }
              c.params.numInputs = keptEntries.length;
              c.params.invertedInputs = newInv;
              c.rebuildPins();
              pruneOrphanForkTrunks();
              this._inputWireMapDirty = true;
              this._topoVersion = (this._topoVersion + 1) | 0;
              changedInPass = true;
              continue;
            }
          }

          // 3. DAG Common Subexpression Elimination (CSE / Hash-Consing) across acyclic combinational gates & duplicate CONSTs
          const constCanon = new Map();
          for (const c of this.components.slice()) {
            if (!this.compMap.has(c.id) || c.type !== 'CONST') continue;
            const cSinks = getOutgoingSinks(c.id, 0);
            if (cSinks.leafCompWires.length === 0 && cSinks.floatingWires.length === 0) continue;
            const valBit = c.params && c.params.value ? 1 : 0;
            const lbl = String(c.params?.label || '').trim();
            if (lbl && lbl !== `Konstante ${valBit}` && lbl !== String(valBit)) continue;
            if (constCanon.has(valBit)) {
              const canon = constCanon.get(valBit);
              if (redirectDriverTo(c.id, 0, canon.id, 0, false)) {
                const probeTarget = getOutgoingSinks(canon.id, 0).leafCompWires[0]?.id || null;
                deleteGateComponent(c.id, probeTarget);
                stats.mergedGates++;
                changedInPass = true;
              }
            } else {
              constCanon.set(valBit, c);
            }
          }

          // Topological order over PURE_COMB_GATES for multi-level CSE
          const combList = this.components.filter(c => PURE_COMB_GATES[c.type]);
          const combById = new Map();
          combList.forEach((c, idx) => combById.set(c.id, idx));
          const adj = Array.from({ length: combList.length }, () => []);
          const indeg = new Int32Array(combList.length);
          for (let i = 0; i < this.wires.length; i++) {
            const w = this.wires[i];
            if (!w.toCompId) continue;
            const dstIdx = combById.get(w.toCompId);
            if (dstIdx === undefined) continue;
            const root = this.resolveWireRoot(w);
            if (!root.compId) continue;
            const srcIdx = combById.get(root.compId);
            if (srcIdx !== undefined && srcIdx !== dstIdx) {
              adj[srcIdx].push(dstIdx);
              indeg[dstIdx]++;
            }
          }
          const topoOrder = [];
          for (let i = 0; i < combList.length; i++) {
            if (indeg[i] === 0) topoOrder.push(combList[i]);
          }
          for (let q = 0; q < topoOrder.length; q++) {
            const uIdx = combById.get(topoOrder[q].id);
            for (const vIdx of adj[uIdx]) {
              if (--indeg[vIdx] === 0) topoOrder.push(combList[vIdx]);
            }
          }

          const canonGates = new Map();
          for (let q = 0; q < topoOrder.length; q++) {
            const c = topoOrder[q];
            if (!this.compMap.has(c.id)) continue;
            const cSinks = getOutgoingSinks(c.id, 0);
            if (cSinks.leafCompWires.length === 0 && cSinks.floatingWires.length === 0) continue;

            let connectedIn = 0;
            const tokens = [];
            for (let p = 0; p < c.inputs.length; p++) {
              const invP = Boolean(c.params && c.params.invertedInputs && c.params.invertedInputs[p]) ? 1 : 0;
              const w = this.getWireToInput(c.id, p);
              const root = w ? this.resolveWireRoot(w) : null;
              if (root && root.compId) {
                connectedIn++;
                const drv = this.getComponent(root.compId);
                if (drv && drv.type === 'CONST') {
                  const cv = (drv.params.value ? 1 : 0) ^ invP;
                  tokens.push(`#C:${cv}`);
                } else {
                  tokens.push(`${root.compId}:${root.pin}:${invP}`);
                }
              } else {
                tokens.push(`#C:${invP}`);
              }
            }
            if (connectedIn === 0) continue;

            if (COMMUTATIVE_GATES[c.type]) {
              tokens.sort();
            }
            const baseOpMap = {
              NOT: 'BUF', BUFFER: 'BUF',
              AND: 'AND', NAND: 'AND',
              OR: 'OR', NOR: 'OR',
              XOR: 'XOR', XNOR: 'XOR',
              MAJORITY: 'MAJ'
            };
            const baseOp = baseOpMap[c.type] || c.type;
            const outInv = getEffOutInv(c) ? 1 : 0;
            const xorMode = (baseOp === 'XOR' && c.inputs.length > 2) ? (c.params?.xorMode || 'exclusive') : '';
            const delayTag = (c.params && c.params.delay !== null && c.params.delay !== undefined) ? String(c.params.delay) : '';
            const sig = `${baseOp}|${outInv}|${xorMode}|${delayTag}|${tokens.join(',')}`;

            const existingCanon = canonGates.get(sig);
            if (existingCanon && this.compMap.has(existingCanon.id) && !wouldCreateCombCycle(existingCanon.id, c.id)) {
              if (redirectDriverTo(c.id, 0, existingCanon.id, 0, false)) {
                const probeTarget = getOutgoingSinks(existingCanon.id, 0).leafCompWires[0]?.id || null;
                deleteGateComponent(c.id, probeTarget);
                stats.mergedGates++;
                changedInPass = true;
              }
            } else {
              canonGates.set(sig, c);
            }
          }

          if (!changedInPass) break;
        }

        // 4. Commutative Pin Untangling via Rearrangement Inequality (monotone driver Y order)
        if (options.untanglePins !== false) {
          for (let i = 0; i < this.components.length; i++) {
            const c = this.components[i];
            if (!COMMUTATIVE_GATES[c.type] || c.inputs.length < 2) continue;
            const slots = [];
            for (let p = 0; p < c.inputs.length; p++) {
              const w = this.getWireToInput(c.id, p);
              if (!w || w.toCompId !== c.id) continue;
              const root = this.resolveWireRoot(w);
              let srcY = null;
              if (root.compId) {
                const sc = this.getComponent(root.compId);
                if (sc && sc.outputs && sc.outputs[root.pin]) {
                  srcY = sc.getPinWorldPos(true, root.pin).y;
                }
              } else if (w.fromPoint) {
                srcY = w.fromPoint.y;
              }
              if (!Number.isFinite(srcY)) continue;
              const invBit = Boolean(c.params && c.params.invertedInputs && c.params.invertedInputs[p]);
              slots.push({ pinSlot: p, wire: w, invBit, srcY });
            }
            if (slots.length < 2) continue;

            let alreadySorted = true;
            for (let k = 1; k < slots.length; k++) {
              if (slots[k].srcY < slots[k - 1].srcY - 0.5) {
                alreadySorted = false;
                break;
              }
            }
            if (alreadySorted) continue;

            const pinIndices = slots.map(s => s.pinSlot);
            const sortedItems = slots.slice().sort((a, b) => (a.srcY - b.srcY) || (a.pinSlot - b.pinSlot));
            if (!Array.isArray(c.params.invertedInputs)) {
              c.params.invertedInputs = new Array(c.inputs.length).fill(false);
            }
            for (let k = 0; k < sortedItems.length; k++) {
              const targetPin = pinIndices[k];
              const item = sortedItems[k];
              if (item.wire.toPin !== targetPin) {
                item.wire.toPin = targetPin;
                item.wire.waypoints = [];
                item.wire.channelOffset = 0;
                item.wire.autoRouted = true;
                stats.swappedPins++;
              }
              c.params.invertedInputs[targetPin] = item.invBit;
            }
            this._inputWireMapDirty = true;
          }
        }

        this._topoVersion = (this._topoVersion + 1) | 0;
        this._inputWireMapDirty = true;
        this._forkCountDirty = true;
        if (typeof this._rebuildRefIndex === 'function') this._rebuildRefIndex();
        this.syncWirePointers();
        this.syncImmediateWireLevels();

        stats.totalChanges = stats.removedGates + stats.removedWires + stats.mergedGates + stats.absorbedInverters + stats.swappedPins;
        return stats;
      }

      /**
       * Compiles the circuit's electrical equivalence classes (Quotient Graph G / ~)
       * into flat direct Pin/Wire arrays so `updateWireLevelsFromDrivers` executes in
       * O(P_in + E) with zero hash-map lookups and zero multi-hop wire relaxation loops.
       */
      _getCompiledNetlist() {
        const comps = this.components;
        const wires = this.wires;
        const compLen = comps.length;
        const wireLen = wires.length;
        const cached = this._compiledNetlist;
        if (cached &&
            cached.topoVer === this._topoVersion &&
            cached.linkEpoch === Wire._linkEpoch &&
            cached.compLen === compLen &&
            cached.wireLen === wireLen) {
          return cached;
        }

        const allInputPins = [];
        for (let i = 0; i < compLen; i++) {
          const inp = comps[i].inputs;
          for (let p = 0; p < inp.length; p++) {
            allInputPins.push(inp[p]);
          }
        }

        const wireIdxById = new Map();
        for (let i = 0; i < wireLen; i++) {
          wireIdxById.set(wires[i].id, i);
        }

        let hasWireLinks = false;
        for (let i = 0; i < wireLen; i++) {
          const w = wires[i];
          if (w._fromWireId || w._toWireId) { hasWireLinks = true; break; }
        }

        const netBySrcPin = new Map();
        const driverNets = [];
        const getOrCreateNet = (srcPin) => {
          let net = netBySrcPin.get(srcPin);
          if (!net) {
            net = { srcPin, wires: [], sinkPins: [], _wireSet: new Set(), _pinSet: new Set() };
            netBySrcPin.set(srcPin, net);
            driverNets.push(net);
          }
          return net;
        };

        if (!hasWireLinks) {
          for (let i = 0; i < wireLen; i++) {
            const w = wires[i];
            if (!w._fromCompId) continue;
            const srcComp = (w._fromComp && w._fromComp.id === w._fromCompId && this.compMap.get(w._fromCompId) === w._fromComp)
              ? w._fromComp
              : this.compMap.get(w._fromCompId);
            w._fromComp = srcComp || null;
            const srcPin = srcComp ? srcComp.outputs[w._fromPin] : null;
            if (!srcPin) continue;
            const net = getOrCreateNet(srcPin);
            net.wires.push(w);
            if (w._toCompId) {
              const dstComp = (w._toComp && w._toComp.id === w._toCompId && this.compMap.get(w._toCompId) === w._toComp)
                ? w._toComp
                : this.compMap.get(w._toCompId);
              w._toComp = dstComp || null;
              const dstPin = dstComp ? dstComp.inputs[w._toPin] : null;
              if (dstPin && !net._pinSet.has(dstPin)) {
                net._pinSet.add(dstPin);
                net.sinkPins.push(dstPin);
              }
            }
          }
        } else {
          const adj = Array.from({ length: wireLen }, () => []);
          for (let i = 0; i < wireLen; i++) {
            const w = wires[i];
            if (!w._fromCompId && w._fromWireId) {
              const sIdx = wireIdxById.get(w._fromWireId);
              if (sIdx !== undefined) adj[sIdx].push(i);
            }
            if (w._toWireId) {
              const dIdx = wireIdxById.get(w._toWireId);
              if (dIdx !== undefined && !wires[dIdx]._fromCompId) {
                adj[i].push(dIdx);
              }
            }
          }

          const queue = new Int32Array(Math.max(1, wireLen));
          const visited = new Int32Array(wireLen);
          let visitStamp = 0;

          for (let i = 0; i < wireLen; i++) {
            const rootW = wires[i];
            if (!rootW._fromCompId) continue;
            const srcComp = this.compMap.get(rootW._fromCompId);
            rootW._fromComp = srcComp || null;
            const srcPin = srcComp ? srcComp.outputs[rootW._fromPin] : null;
            if (!srcPin) continue;

            const net = getOrCreateNet(srcPin);
            visitStamp++;
            let qHead = 0, qTail = 0;
            visited[i] = visitStamp;
            queue[qTail++] = i;

            while (qHead < qTail) {
              const u = queue[qHead++];
              const wu = wires[u];
              if (!net._wireSet.has(wu)) {
                net._wireSet.add(wu);
                net.wires.push(wu);
              }
              if (wu._toCompId) {
                const dstComp = this.compMap.get(wu._toCompId);
                wu._toComp = dstComp || null;
                const dstPin = dstComp ? dstComp.inputs[wu._toPin] : null;
                if (dstPin && !net._pinSet.has(dstPin)) {
                  net._pinSet.add(dstPin);
                  net.sinkPins.push(dstPin);
                }
              }
              const nexts = adj[u];
              for (let k = 0; k < nexts.length; k++) {
                const v = nexts[k];
                if (visited[v] !== visitStamp) {
                  visited[v] = visitStamp;
                  queue[qTail++] = v;
                }
              }
            }
          }
        }

        for (let d = 0; d < driverNets.length; d++) {
          driverNets[d]._wireSet = null;
          driverNets[d]._pinSet = null;
        }

        const compiled = {
          topoVer: this._topoVersion,
          linkEpoch: Wire._linkEpoch,
          compLen,
          wireLen,
          allInputPins,
          driverNets
        };
        this._compiledNetlist = compiled;
        return compiled;
      }

      updateWireLevelsFromDrivers() {
        const wires = this.wires;
        const wireLen = wires.length;
        const compiled = this._getCompiledNetlist();
        const allInputPins = compiled.allInputPins;
        const inLen = allInputPins.length;

        for (let i = 0; i < inLen; i++) {
          allInputPins[i].value = 0;
        }
        for (let i = 0; i < wireLen; i++) {
          wires[i].level = 0;
        }

        const driverNets = compiled.driverNets;
        const netCount = driverNets.length;
        for (let d = 0; d < netCount; d++) {
          const net = driverNets[d];
          const lvl = net.srcPin.value;
          if (lvl === 1) {
            const nw = net.wires;
            for (let k = 0; k < nw.length; k++) nw[k].level = 1;
            const sp = net.sinkPins;
            for (let k = 0; k < sp.length; k++) sp[k].value = 1;
          }
        }
      }

      settleZeroDelayGates(combinationalOnly = false) {
        const comps = this.components;
        const isComb = { AND: 1, OR: 1, NAND: 1, NOR: 1, XOR: 1, XNOR: 1, NOT: 1, BUFFER: 1, TRI_STATE: 1, MAJORITY: 1, BCD_DEC: 1, FULL_ADDER: 1, MUX: 1, DECODER: 1, COMPARATOR: 1, CONST: 1 };
        const isSeq = { JK_FF: 1, D_FF: 1, T_FF: 1, SR_FF: 1, D_LATCH: 1, COUNTER: 1, SHIFT_REG: 1, CUSTOM_IC: 1 };
        const isGlobalZero = this.globalGateDelay === 0;
        const settleComps = [];
        for (let i = 0; i < comps.length; i++) {
          const c = comps[i];
          if (GATE_DELAY_TYPES[c.type]) {
            if (c.getEffectiveDelay() === 0 && (!combinationalOnly || !isSeq[c.type])) {
              settleComps.push(c);
            }
          } else if (isGlobalZero) {
            if (isComb[c.type] || (!combinationalOnly && isSeq[c.type])) {
              settleComps.push(c);
            }
          }
        }
        if (settleComps.length === 0) return false;

        let anyChanged = false;
        const maxPasses = Math.max(4, Math.min(32, settleComps.length + 2));
        for (let pass = 0; pass < maxPasses; pass++) {
          for (let i = 0; i < settleComps.length; i++) {
            settleComps[i].compute();
          }
          let changed = false;
          for (let i = 0; i < settleComps.length; i++) {
            const c = settleComps[i];
            const prevLastClk = c.state?.lastClk;
            const prevPrevClk = c.state?.prevClk;
            const prevQ = c.state?.q;
            for (let o = 0; o < c.outputs.length; o++) {
              if (c.nextOutputs[o] !== c.outputs[o].value) {
                changed = true;
                anyChanged = true;
                break;
              }
            }
            c.commit(true);
            if (!changed && c.state && (c.state.lastClk !== prevLastClk || c.state.prevClk !== prevPrevClk || c.state.q !== prevQ)) {
              changed = true;
              anyChanged = true;
            }
          }
          this.updateWireLevelsFromDrivers();
          if (!changed) break;
        }
        return anyChanged;
      }

      step() {
        const comps = this.components;
        const len = comps.length;

        for (let i = 0; i < len; i++) {
          comps[i].compute();
        }

        const modDelays = this.moduleGateDelays;
        const hasModDelays = modDelays && Object.keys(modDelays).length > 0;
        let hasZeroDelay = this.globalGateDelay === 0;
        for (let i = 0; i < len; i++) {
          const c = comps[i];
          c.commit();
          if (!hasZeroDelay && c._isDelayType) {
            if (c.params.delay === 0 || (hasModDelays && c.params.delay == null && modDelays[c.type] === 0)) {
              hasZeroDelay = true;
            }
          }
        }

        this.updateWireLevelsFromDrivers();
        if (hasZeroDelay) {
          this.settleZeroDelayGates(false);
        }
      }

      /**
       * Advances delay-capable and combinational components by 1 tick respecting delays,
       * used for edit-mode propagation at the configured Hz rate.
       * Returns true if any component still has a pending delay or changed output.
       */
      stepCombinational() {
        const comps = this.components;
        const isComb = { AND: 1, OR: 1, NAND: 1, NOR: 1, XOR: 1, XNOR: 1, NOT: 1, BUFFER: 1, TRI_STATE: 1, MAJORITY: 1, BCD_DEC: 1, FULL_ADDER: 1, MUX: 1, DECODER: 1, COMPARATOR: 1, CONST: 1 };

        const prevOutputs = new Array(comps.length);
        for (let i = 0; i < comps.length; i++) {
          const c = comps[i];
          if (isComb[c.type] || GATE_DELAY_TYPES[c.type]) {
            const outLen = c.outputs.length;
            prevOutputs[i] = outLen === 1 ? c.outputs[0].value : (outLen > 1 ? c.outputs.map(o => o.value) : null);
            c.compute();
          }
        }

        let hasPending = false;
        let hasZeroDelay = false;
        for (let i = 0; i < comps.length; i++) {
          const c = comps[i];
          if (!isComb[c.type] && !GATE_DELAY_TYPES[c.type]) continue;
          if (GATE_DELAY_TYPES[c.type] && c.getEffectiveDelay() === 0) {
            hasZeroDelay = true;
          }
          c.commit(false);
          if (c.state.delayTimer > 0 || c.state.pendingOutput !== null || (Array.isArray(c.state.pendingOutputs) && c.state.pendingOutputs.length > 0)) {
            hasPending = true;
          }
          const prev = prevOutputs[i];
          if (typeof prev === 'number') {
            if (c.outputs[0].value !== prev) hasPending = true;
          } else if (prev) {
            for (let o = 0; o < c.outputs.length; o++) {
              if (c.outputs[o].value !== prev[o]) {
                hasPending = true;
                break;
              }
            }
          }
        }

        this.updateWireLevelsFromDrivers();
        if ((hasZeroDelay || this.globalGateDelay === 0) && this.settleZeroDelayGates(false)) {
          hasPending = true;
        }
        return hasPending;
      }
    }

    /**
     * ============================================================================
     * AUTO-ALIGN ENGINE  (DOM-free, deterministic, unit-testable)
     * ============================================================================
     * 1. AutoLayoutEngine — layered left-to-right placement (Sugiyama style):
     *      feedback detection → layering → crossing minimisation → pin-exact
     *      straight-wire alignment → channel sizing → sub-circuit packing
     * 2. WireRouter       — obstacle-aware orthogonal maze router on the 20px grid
     *      (nets share a trunk, wires never run through components or on top of
     *      foreign wires, crossings and bends are minimised)
     * 3. LayoutMetrics    — objective quality figures used by the UI and the tests
     * ============================================================================
     */
    const LAYOUT_SEQUENTIAL_TYPES = {
      COUNTER: 1, SHIFT_REG: 1, SR_FF: 1, D_FF: 1, JK_FF: 1, T_FF: 1, D_LATCH: 1, REGISTER: 1
    };

