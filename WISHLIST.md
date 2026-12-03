# AI Logic Simulator — Wishlist & Feature Tracker

This document tracks all user requests and wishes for the **AI Logic Simulator** project.
Whenever new wishes are added, they are documented here, tracked with dedicated Git branches, and worked down sequentially.

---

## 🌿 Git Branching Model & Release Strategy

The project uses two long-lived branches and short-lived feature branches:

```
feat/*, fix/*, chore/*, docs/* ──► PR / merge ──► dev ──► PR / release ──► main (production)
```

- **`main`**: **Production**. Always deployable and stable. Only validated releases are merged here. Every release is tagged (`v1.0.0`, `v1.1.0`, ...). No experimental or WIP code.
- **`dev`**: **Development & Integration**. The single long-lived development branch. All completed features, fixes, and chores are integrated and tested here before promotion to `main`.
- **Feature branches**: Short-lived branches created from `dev` and merged back into `dev` via pull request:
  - `feat/<name>` — new features (e.g. `feat/custom-ic-compression`)
  - `fix/<name>` — bug fixes (e.g. `fix/button-wire-stability`)
  - `chore/<name>` — maintenance, tooling, repository and process changes
  - `docs/<name>` — documentation-only changes
  - `hotfix/<name>` — urgent production fixes; branch from `main`, merge to `main`, then back-merge into `dev`
- **Rules**:
  - Branch from `dev`, keep branches focused and short-lived, and keep them up to date with `dev`.
  - Open a pull request, ensure the CI test suite passes, then merge into `dev`.
  - Delete feature branches after merging.
  - Promote to `main` only from a validated `dev` state and tag the release.
  - No git worktrees are used.

---

## 📋 Wishlist Items

| ID | Title | Git Branch | Status | Notes |
|---|---|---|---|---|
| **WISH-001** | Git Cleanup & Version Tiering (legacy `main` / `beta` / `alpha`) | `alpha` (historical) | 🟢 **Completed** | Removed external worktrees; established the legacy three-tier model; superseded by WISH-045 (`main` + `dev`). Tagged stable `v1.0.0-stable`. |
| **WISH-002** | GUI Declutter & Modern Desktop App Redesign | `feat/gui-rework` | 🟢 **Completed** | Reduced clutter, streamlined 38px non-wrapping toolbar, modern desktop aesthetic (Photoshop / Paint.NET / Explorer), refined dark CAD palette, sleek browser-like document tabs, and clean status bar. |
| **WISH-003** | UI Text, Icon Polish & Multi-Language Support (i18n) | `feat/i18n-icons` | 🟢 **Completed** | Full multi-language support (German / English) with dynamic translation engine (`I18N`), View menu & Settings modal language switcher, persistent language storage, polished SVG icons, and clean text labels. |
| **WISH-004** | Rewiring Improvements | `feat/improve-rewiring` | 🟢 **Completed** | Strict orthogonal segment dragging (first/internal/last segments), collinear bend pruning, channel deconfliction to prevent parallel wire overlaps, right-click wire menu. |
| **WISH-005** | Slider Press-and-Hold Drag Interaction | `feat/slider-drag` | 🟢 **Completed** | Hold left mouse button on sliders/potentiometers to smoothly drag across elements without losing focus. |
| **WISH-006** | Left-Click Press-and-Drag Wire Branching (T-Junctions) | `feat/wire-branching` | 🟢 **Completed** | Pressing and holding LMB on an existing wire allows pulling out a new branch directly. |
| **WISH-007** | Floating / Terminus-Free Connections (No module required at end) | `feat/floating-connections` | 🟢 **Completed** | Connections do not strictly require a module at both ends (support stubs, test points, dangling terminals). |
| **WISH-008** | Code Quality Improvement & Comment Cleanup | `feat/code-cleanup` | 🟢 **Completed** | Cleaned up 370+ redundant/noisy comments, streamlined code structure, optimized helper routines, and improved maintainability. |
| **WISH-009** | Realistic Gate Propagation Delay & Global Configuration | `feat/gate-delay` | 🟢 **Completed** | Global gate delay (1–20 ticks), toggleable badge display (off by default), and realistic inertial transition timing ("wie im echten Leben"). |
| **WISH-010** | Statusleiste: Koordinaten-Direkteingabe per Doppelklick & Canvas-Limitierung | `dev` | 🟢 **Completed** | Koordinatenanzeige ganz unten links in Statusleiste platziert; Doppelklick öffnet Koordinaten-Eingabe zum Anspringen/Zentrieren. |
| **WISH-011** | Norm-Leiste ganz oben entfernen | `dev` | 🟢 **Completed** | Obere Norm-Leiste / Menü-Eintrag aus Menüleiste & Toolbar entfernt; Normen-Wahl sauber in Einstellungen behalten. |
| **WISH-012** | „Auswahl ausrichten“-Schalterleiste entfernen | `dev` | 🟢 **Completed** | Die 8 Ausrichtungs-Schalter und Titel „Auswahl ausrichten“ aus dem Layout-Bereich entfernt (wie im Screenshot markiert). |
| **WISH-013** | Maus-Steuerung & Kontextmenü-Optimierung (Mausklick-Halten-Verbindung entfernen) | `dev` | 🟢 **Completed** | Ungewolltes Starten neuer Leitungen durch Halten der linken Maustaste auf Leitungen entfernt; Leitungen werden sauber selektiert; Abzweigen gezielt über Kontextmenü. |
| **WISH-014** | Spielfeld-Koordinaten von -5000,-5000 bis 5000,5000 & Start bei 0 | `dev` | 🟢 **Completed** | Spielfeld auf -5000 bis 5000 px skaliert (10000x10000 px zentriert); Viewport startet bei (0, 0); Reset View und Neuer Tab zentrieren auf Ursprung (0, 0); Raster mit Achsenkreuz bei (0, 0). |
| **WISH-015** | Premiere Pro Playhead-Scrubbing & Zeitrahmen-Dynamik im Impulsdiagramm | `dev` | 🟢 **Completed** | Zeitrahmen ändert sich beim Bewegen des Playheads wie in Premiere Pro: Edge Auto-Scrolling an den Rändern der Zeitleiste; vertikales Ziehen in der Zeitachse zoomt den sichtbaren Zeitrahmen stufenlos; Navigator-Leiste im Header und Anzeige des aktiven Zeitrahmens. |
| **WISH-016** | Einheitliche Theme-Farben, Modul-Styling & Kontraste über alle 5 Themes | `dev` | 🟢 **Completed** | Durchgehend harmonische Farbgebung für Modern, Pitch Black, Java Swing, Nordic Blueprint und Clean Light; Modul-Innenseiten (Flip-Flops, Zähler, Schieberegister, BCD-Decoder, 7-Segment, Anzeigen, Schalter, Taster, Messpunkte) passen sich dem gewählten Design an; hohe Kontraste und einheitliche CSS-Variablen. |
| **WISH-017** | Vollständiger English-Support (Lückenlose Übersetzung aller Menüs, Dialoge & Inspector-Texte) | `dev` | 🟢 **Completed** | Lückenlose Übersetzung aller UI-Texte, Modale (Settings, Help, Truth Table, Synthesizer), Inspector-Eigenschaften, Statusleiste und Szenario-Texte ins Englische mit dynamischer Umschaltung. |
| **WISH-018** | GUI-Kontraste & Kontextmenü-Inkonsistenzen beheben | `dev` | 🟢 **Completed** | Behebung von weißem Text auf beigem Hintergrund im Java Swing Kontextmenü; themenspezifische High-Contrast-Regeln für Hover-Zustände in Java Swing (`#0a246a` mit weißer Schrift) und Clean Light (`#e0f2fe` mit blauem Text). |
| **WISH-019** | Saubere Pin-Labels ohne Überlappungen | `dev` | 🟢 **Completed** | Entfernung redundanter, kollidierender Pin-Texte (`OUT`, `IN`, `CLK`) auf einfachen Bauteilen (Schalter, Taster, Taktgeber, Konstanten, Lampen); saubere Ausrichtung, Polsterung und Schrift für komplexe IC-Module. |
| **WISH-020** | Meldeleuchten / Lampen als reines Kreis-mit-X-Symbol & sattere Leuchtfarben | `dev` | 🟢 **Completed** | Lampen (LED) werden nach DIN EN 60617 / IEC als reines Kreissymbol mit Diagonalkreuz ohne rechteckigen Chassis-Kasten gezeichnet; sattere und leuchtstärkere Farbpalette (vibrant green, red, yellow, blue) mit hohem Kontrast im Ein- und Aus-Zustand. |
| **WISH-021** | Individuelle HIGH & LOW Signalfarben, abgestimmte Presets & flüssiger Colorpicker | `dev` | 🟢 **Completed** | HIGH (1) und LOW (0) Signalfarben konfigurierbar in Renderer, UI und CSS; 8 neue abgestimmte Preset-Paare mit Leuchteffekten; Live-Vorschauleiste; flüssige Echtzeit-Farbwahl (60fps) mit synchronisierten Hex-Feldern und Standard-Reset. |
| **WISH-022** | Offene Leitungs-Enden verschieben & interaktiv verbinden | `dev` | 🟢 **Completed** | Freie Leitungs-Endpunkte (offene Drähte) lassen sich per Maus greifen, im Raster verschieben und direkt auf Bauteil-Pins fallen lassen, um die Verbindung herzustellen. Visuelles Feedback mit Fang-Aura, Drag-Cursor und Kontextmenü. |
| **WISH-023** | Eckpunkt-Kontextmenü: Ganze Leitung löschen & Begradigen | `dev` | 🟢 **Completed** | Beim Rechtsklick auf einen Leitungs-Eckpunkt (Wegpunkt) kann nicht nur der einzelne Eckpunkt gelöscht werden, sondern direkt auch die gesamte Leitung („Ganze Leitung löschen“); zudem Option zum Begradigen und Neu verlegen. |
| **WISH-024** | Impulsdiagramm: Auto-Skalierung & blauen Balken entfernen, Zeitstrahl-Panning & Playback-Controls | `dev` | 🟢 **Completed** | Ungewolltes vertikales Zoom-Skalieren & blauer 3px-Balken entfernt; flüssiges horizontales Bewegen/Pannen entlang des Zeit-/Tickstrahls; synchrone Playback-Controls (-1 Tick, Start/Pause, +1 Tick) im Diagramm-Header. |
| **WISH-025** | Taktfrequenz im laufenden Betrieb ändern & Impulsdiagramm-Klammern synchronisieren | `dev` | 🟢 **Completed** | Taktfrequenz-Slider (`#slider-freq`) ohne Ruckeln im laufenden Betrieb stufenlos verstellbar (Smooth-Scaling des Akkumulators); Impulsdiagramm-Klammern (`[` und `]`) bleiben während der Simulation fest an ihren Ticks verankert und lassen sich flüssig verschieben; Taktänderung aktualisiert die Millisekunden-Dauer der Klammern und die Loop-Playback-Rate in Echtzeit. |
| **WISH-026** | Auto-Snap offener Leitungen, vereinte NOT-Palette mit Pin-Invertierung & Wire-Inlining | `dev` | 🟢 **Completed** | Offene Leitungs-Enden (`toPoint` und `fromPoint`) rasten beim Platzieren (Drag & Drop) oder Einfügen (Strg+V, Duplizieren) von Modulen automatisch an deren Pins ein. Palette auf ein einziges NOT-Gatter vereinheitlicht (redundanten Negator entfernt); NOT invertiert bei Drop auf Pin beliebiger Module den Ein-/Ausgang (○-Blase) und schaltet sich bei Drop auf eine Leitung automatisch inline als Invertierer dazwischen. |
| **WISH-027** | Schalter-Hintergrund Kontrast-Fix, Theme-Entfernung aus Ansicht-Menü & Lampen-X in Outline-Farbe | `dev` | 🟢 **Completed** | Pfad-Verkettungs-Bug in Schalter/Taster-Innenleben behoben (kein schwarzes Dreieck mehr). Schalter-Hintergrund nutzt `pal.gateFill` (weiß in Java Swing / Light CAD) und hebt sich sauber von LOW-Signalen ab. Design/Theme-Auswahl aus Menü „Ansicht“ entfernt. Diagonalkreuz (X) der Meldeleuchte übernimmt exakt dieselbe Farbe wie die Kreis-Outline. |
| **WISH-028** | Impulsdiagramm: Doppelte Loop-Buttons beseitigt, freies Maus-Panning bis Tick 0 & Taktfrequenz-Anzeige | `dev` | 🟢 **Completed** | Beseitigung redundanter „Loop Play“-Beschriftung auf dem Simulations-Startbutton (strikt getrennt in Start/Pause und Loop Play); freies horizontales Ziehen mit der Maus über die gesamte Signalhistorie bis Tick 0 ohne View-Lock; RingBuffer-Kapazität auf 10.000 Ticks erweitert; Taktfrequenz & Periodendauer (Hz und ms) fest im Timing-Diagramm-Header und in der Statusanzeige integriert. |
| **WISH-029** | Auto-Layout & Auto-Anordnen Optimierung (Recherche, Konfigurierbarkeit, CAD-Schematic-Standard, Port-Aware Sugiyama, Orthogonal Bus Routing & Spezifikations-Dokumentation) | `dev` | 🟢 **Completed** | Tiefgehende Analyse von Industrie-CAD-Standards (DIN EN 60617 / IEEE Std 91/91a, Logisim, KiCad, ELK Layered); Behebung der Schwächen im Volladdierer (4 Kreuzungen auf 0) durch kommutatives Pin-Swapping; stufenlose Spacing-Regler (Spalten, Zeilen, Pin-Stubs); Pin-Exact Y-Placement für 0-Knick-Geraden; vollständige Architektur- und Implementierungs-Spezifikation in `docu/AUTO_LAYOUT_SPEC.md` festgehalten. |
| **WISH-030** | Taster (BUTTON) Hebel-Geometrie & Stößel-Refactor, Beseitigung verwirrender 256/256 Ticks Kapazitäts-Anzeige | `dev` | 🟢 **Completed** | Beseitigung der alten verwirrenden Kapazitätsanzeige `256/256 Ticks` im Impulsdiagramm (saubere Kanal- und Gesamttick-Anzeige ohne Bruch oder Limit-Verwirrung); vollständige Überarbeitung des Taster-Hebels (`BUTTON`): im Ruhezustand saubere Rastung auf `0` (botY), im gedrückten Zustand saubere Kontaktierung von `1` (topY), DIN EN 60617 Stößel und Betätigungstaste exakt auf Hebelmitte ohne Kollisionen mit Kontakt-Pins oder Beschriftung. |
| **WISH-031** | Grundlegendes Schema der Themes überarbeiten (Kohärentes 5-Stufen Surface Elevation Modell, neutrales Schiefergrau für LOW-Signale statt Schlammgrün, optische Linsen & Radial-Illumination für Meldeleuchten) | `dev` | 🟢 **Completed** | Vollständiges Redesign aller 5 Themes (`modern`, `pitch_black`, `java_swing`, `blueprint`, `light_cad`) nach professionellen EDA/CAD-Standards. Inaktive Leitungen (LOW) als neutrales, gestochen scharfes Schiefergrau (`#38465c` / `#52525b` / `#64748b`) statt unleserlichem Sumpfgrün (`#143823`); Meldeleuchten (LED/Lampe) im Ruhezustand (0) als edle unbeleuchtete Linsenfassung im Display-Well statt grellem Fadenkreuz-Zielsucher; im aktiven Zustand (1) spektakuläre Radial-Glanzausleuchtung mit Licht-Bloom; Migration und Bereinigung alter gespeicherter Schlammfarben. |
| **WISH-032** | Kompaktes NOT-Gatter (50% Breitenreduktion auf 40x40, perfekte 20px-Rasterung & platzsparendes Wire-Inlining) | `dev` | 🟢 **Completed** | NOT-Gatter von sperrigen 80x40 Pixeln auf kompakte 40x40 Pixel (2x2 Rasterzellen) verkleinert. Exakte Zentrierung der Ein- und Ausgangs-Pins auf der 20px-Rasterachse (`relX = 0 / 40`, `relY = 20`); harmonische Dreiecks-Proportionen (32px Basis, 24px Schenkel, 7.2px Inversionsblase); Drag & Drop und Wire-Inlining zentrieren präzise mit 20px Offset. |
| **WISH-033** | Leitungsbrücken bei schrägen Verbindungen aktivieren & Globale Einstellung für schräge Leitungen | `dev` | 🟢 **Completed** | Universelle 2D-Kreuzungsberechnung und Jumper-Bögen für schräge Leitungen (`style: diagonal`) bei aktiven Brücken; deterministische Priorisierung (Horizontal > Diagonal > Vertikal) mit stufenlosem Kreisbogen-Rendering entlang beliebig gewinkelter Leitungsvektoren; neue globale Einstellung "Schräge Leitungen erlauben" im Einstellungen-Modal und Menü "Ansicht" mit striktem orthogonalen Manhattan-Fallback, persistiert in `localStorage`. |
| **WISH-034** | Schutz vor versehentlichem Abreißen von Gatter-Verbindungen & Automatisches Mergen offener Leitungsenden | `feat/prevent-accidental-wire-disconnect-and-auto-merge` | 🟢 **Completed** | Beseitigung des versehentlichen Abreißens von Gatter-Verbindungen beim Bauteil-Bewegen durch Bauteilkorpus-Priorität vor Pin-Klicks, Verkleinerung des Pin-Fangradius (von 14px auf 9px) und Erhöhung des Abriss-Schwellenwerts auf 24px (bei <24px bleibt die Verbindung unberührt, bei >=24px wird sie sauber als offenes Leitungsende gelöst statt gelöscht zu werden); Automatisches Mergen (`mergeOpenWireTermini`) aller offenen Leitungsenden (`toPoint` & `fromPoint`), die an denselben Koordinaten zusammentreffen, zu einer einzigen kontinuierlichen, leitenden Verbindung. |
| **WISH-035** | UI-Skalierung (Oberflächengröße), Paletten-Vorschau, NOT-Lead-Fix & Saubere Manhattan-Wegpunktführung | `fix/wire-interactions-and-merge-hardening` | 🟢 **Completed** | Stufenlose UI-Skalierung (80%–160%) für Menüs, Toolbar, Palette & Inspector; Umschaltung der Bauteil-Palette zwischen Beschriftung und gezeichneter Echtzeit-Vorschau; Beseitigung ungewollter Diagonalschrägen bei normalen Leitungen mit Wegpunkten; NOT-Gatter Leads im 40x40-Raster korrigiert; Schutz belegter Eingangspins vor versehentlichem Leitungsabriss beim Verschieben von Gattern. |
| **WISH-036** | Auto-Anordnen & Layout-Menü im Simulationsmodus strikt sperren und schließen | `fix/disable-auto-align-in-sim-mode` | 🟢 **Completed** | Auto-Anordnen Split-Button (`#btn-auto-route`), Caret-Button (`#btn-align-menu`) und Popover-Menü (`#align-popover`) werden im Simulationsmodus vollständig deaktiviert (`disabled = true`, `pointer-events: none`). Laufendes Popover schließt sich bei Moduswechsel zu Simulation sofort. Tastenkürzel (`A`, `L`), Menüeinträge und Kontextmenü-Einträge sind im Simulationsmodus blockiert. |
| **WISH-037** | Veraltetes „bündig ausrichten“ aus Kontextmenü entfernen | `feat/alpha-wishlist-batch-37-44` | 🟢 **Completed** | Menüeinträge „Links bündig ausrichten“ und „Oben bündig ausrichten“ vollständig aus dem Mehrfachauswahl-Kontextmenü entfernt. |
| **WISH-038** | Leitungs-Stabilisierung beim Taster-Druck (`BUTTON`) im Edit-Modus | `feat/alpha-wishlist-batch-37-44` | 🟢 **Completed** | Klicks und Halten auf Taster (`BUTTON`) im Edit-Modus verformen oder verändern keine angeschlossenen Leitungen mehr (`wire._preview` und `draggingComp` werden bei Taster-Interaktion übersprungen). |
| **WISH-039** | Eigene Module: Komprimiertes IC-Bauteil (Black-Box) vs. Makro-Gruppe | `feat/alpha-wishlist-batch-37-44` | 🟢 **Completed** | Beim Speichern eigener Module Auswahl zwischen komprimiertem Black-Box IC (`CUSTOM_IC`) und Schaltungs-Gruppe (Makro). Bei IC werden Schalter/Taster/Takte zu externen Eingangspins, LEDs/Displays zu Ausgangspins, interne Gatter komprimiert und in der Simulation korrekt evaluiert. |
| **WISH-040** | Split-Screen Header-Kollision mit Inspector-Expand-Button behoben | `feat/alpha-wishlist-batch-37-44` | 🟢 **Completed** | Bei aktivem Split-Screen dockt der Inspector-Expand/Einstellungs-Button (`#btn-inspector-expand`) automatisch auf `top: 68px` unterhalb der 28px Pane-Kopfzeile ab (`.split-screen-active`). |
| **WISH-041** | Frequenz-Steuerung & Zeit-Anzeige im Impulsdiagramm gespiegelt (`ms`), Ticks-Bereinigung | `feat/alpha-wishlist-batch-37-44` | 🟢 **Completed** | Gespiegelter Frequenz-Slider `#analyzer-slider-freq` im Impulsdiagramm-Header mit bidirektionaler Synchronisation; ms-Zeitangabe (`10 Hz (100 ms)`) in oberer Toolbar und Analyzer; Bereinigung der verwirrenden Kanal-Tick-Anzeige zu sauberen `(X Kanäle)`; Ausblenden der Controls bei eingeklapptem Analyzer. |
| **WISH-042** | NOT-Gatter 40x40 Größen-Arretierung & 30px Pin-Fangbereich | `feat/alpha-wishlist-batch-37-44` | 🟢 **Completed** | Breiten-Rücksprung von 40px auf 80px in `rebuildPins()` dauerhaft behoben; Fangradius beim Fallenlassen von NOT/Negator auf Gatterpins zur Signalinvertierung auf 30px erweitert. |
| **WISH-043** | Kontextmenü-Scrolling (`max-height`) & Viewport-Clamping | `feat/alpha-wishlist-batch-37-44` | 🟢 **Completed** | `max-height: calc(100vh - 24px)` mit vertikalem Scrollen und Viewport-Bounding-Box-Clamping für Kontextmenüs gegen Abschneiden am Bildschirmrand. |
| **WISH-044** | Performante Signalfarb-Auswahl (rAF-Throttling & debounced Storage) | `feat/alpha-wishlist-batch-37-44` | 🟢 **Completed** | Farbauswahl für HIGH- und LOW-Signale per `requestAnimationFrame` flüssig gedrosselt, `saveSettings()` erst beim `change`-Event. |
| **WISH-045** | Branching-Modell-Migration auf `main` + `dev` & Prompt-Log | `chore/branch-model-main-dev` | 🟢 **Completed** | Legacy-Tiers `alpha`/`beta` durch `main` (Production) und `dev` (Development/Integration) ersetzt; Feature-Branch-Workflow (`feat/*`, `fix/*`, `chore/*`, `docs/*`, `hotfix/*`) dokumentiert; Commit-Konvention inkl. `Co-authored-by` festgehalten; Prompt-Log unter `docu/PROMPT_LOG.md` angelegt. |
| **WISH-046** | Bauteil-Palette im Simulationsmodus abgedunkelt & gesperrt | `fix/palette-sim-lock` | 🟢 **Completed** | 55 % Deckkraft; Drag & Drop, Doppelklick und Löschen in der Simulation gesperrt. |
| **WISH-047** | Doppelte Takt-/Zoom-Anzeige im Impulsdiagramm entfernt, Leeres-Arbeitsfläche-Popup entfernt | `feat/palette-sim-edit-and-slider-dedup` | 🟢 **Completed** | Nur noch Slider ohne zusätzliche Hz-/ms-/px-pro-Tick-Texte. |
| **WISH-048** | Kamera folgt beim Verschieben ausgewählter Module | `feat/drag-autopan` | 🟢 **Completed** | Auto-Scroll am Rand der Arbeitsfläche beim Ziehen von Modulen. |
| **WISH-049** | Auto-Anordnen im „Kompakt“-Modus (20px/1-Zelle-Mindestabstand, gerade mittige Eingänge) & sauberes Leitungs-Rerouting beim Bauteil-Verschieben | `fabian` | 🟢 **Completed** | „Kompakt“-Abstand (`rowGap: 0, labelPad: 20, minChannel: 60, subGap: 40`) hält mindestens 1 Grid-Zelle (`20px`) vertikalen Abstand zwischen gestapelten Bauteilen (`60px` Raster für 40px-Boxen gegen Berührung/Label-Überlappung); zweiseitig beschränkte Block-Nachoptimierung in `AutoLayoutEngine.layoutSubCircuit`; `rerouteWiresAround` nutzt `routeWires` + `deconflictWireChannels` statt `tidyWireCorners` gegen vertikale Überschwinger an horizontalen Pins; Live-Update im `#align-popover`. |
| **WISH-050** | Theme- & Toast-Farbbalance (`#sim-toast`, `--accent-green`-Trennung, `moduleValue`-Kontrast & helle Chrome-Elemente) | `fabian` | 🟢 **Completed** | Themenspezifisches `#sim-toast`-Styling für `java_swing`, `light_cad`, `blueprint`, `pitch_black` und `modern`; `setHighSignalColor` überschreibt nicht mehr global `--accent-green` auf `:root`; neuer `moduleValue`-Token (`#b45309` in `java_swing`, `#0f172a` in `light_cad`) für hohen Innenwert-Kontrast in Zählern/Decodern/Schieberegistern/Flip-Flops; Bereinigung hartkodierter dunkler Hintergründe (`#zoom-controls`, `.pane-header`, `#btn-inspector-expand`) und verwaister CSS-Zeilen. |
| **WISH-051** | Editierbare Ein-/Ausgangs-Pin-Beschriftungen für alle Module & Fix doppelter `CUSTOM_IC`-Pin-Labels | `fabian` | 🟢 **Completed** | Neue Sektion `Pin-Beschriftungen` im Inspector erlaubt das Live-Umbenennen jedes Ein- und Ausgangs bei sämtlichen Modultypen (`comp.params.inputLabels` / `outputLabels`, Sync mit `CUSTOM_IC` & `customModules`, englische I18N-Texte); doppelte Pin-Label-Schleife in `CUSTOM_IC` entfernt (`SSW`/`LLEEDD`-Fix) und IC-Breite sauber auf das 20px-Grid gerundet; Uhr-Dreieck (`defaultName === 'CLK'`) und `!Q`-Negationsblase bleiben bei Umbenennung erhalten (`WISH-019` bleibt intakt). |
| **WISH-052** | Fix Palette „Vorschau“ <-> „Beschriftung“ Toggle-Bug & größere, schärfere, kontrastreichere Modul-Vorschauen | `fabian` | 🟢 **Completed** | `.palette-preview-canvas` standardmäßig ausgeblendet (`display: none`) und nur unter `#sidebar.palette-preview` sichtbar, sodass Zurückschalten auf „Beschriftung“ das Sidebar-Layout nicht mehr zerschießt; vergrößerte Vorschauboxen (`76px` Standard, `96px` einspaltig/Eigene Module) mit höherem Oberflächen-/Rahmenkontrast (`var(--bg-canvas)`, `var(--border-bright)`), HiDPI-Supersampling (`renderDpr >= 2`), größerem Maßstab durch Verzicht auf doppelte Top-Labels sowie automatisches Neuzeichnen bei Theme-, Norm-, Signalfarb-Wechsel und Aufklappen von Kategorien. |
| **WISH-053** | Kein Kamera-Scrollen oder Schaltungs-/Bauteilverschieben beim Halten eines Tasters (`BUTTON`) im Edit-Modus | `fabian` | 🟢 **Completed** | `mousedown` auf Bauteile startet weder `beginDragPreview()` noch `startDragAutoPan()` voreilig; `startDragAutoPan()` nutzt `isActivelyDraggingComponent()` und bleibt blockiert, solange ein Taster (`activeButtonComp`) gedrückt ist oder die Maus unter dem Drag-Schwellwert (`16px` bei interaktivem `BUTTON`, sonst `6px` + Grid-Schritt) liegt; auch für den Split-Screen-Canvas (`initRightCanvasEvents`) nachgezogen. |
| **WISH-054** | Live-Auswahl von Modulen und Leitungen während des Ziehens des Auswahlrechtecks (`selectionBox`) | `fabian` | 🟢 **Completed** | `updateSelectionFromBox()` aktualisiert die Auswahl von Modulen und Leitungen schon laufend im `mousemove` beim Aufziehen/Verkleinern des Auswahlrechtecks (inkl. additiver Shift/Ctrl-Auswahl über `boxBaseCompIds` / `boxBaseWireIds`) statt erst beim `mouseup`. |
| **WISH-055** | Verzögerung bei Selektion & modulspezifisch in der Drag&Drop-Palette einstellen, im Edit-Modus spürbar machen & mit aktuellem Hz-Wert berechnen | `fabian` | 🟢 **Completed** | `InspectorUI.renderMulti()` bietet bei Mehrfachauswahl von Gattern den Regler `Verzögerung (Auswahl)`; die Bauteil-Palette (`#palette-delay-type` + `#palette-global-delay-slider`) steuert die Verzögerung global oder modulspezifisch pro Gattertyp (`moduleGateDelays`) direkt beim Drag & Drop; `formatDelayWithHz()` rechnet Ticks anhand der aktuellen `Hz`-Frequenz in `ms` um (in Palette, Inspector & Einstellungen); `Circuit.stepCombinational()` und `triggerEditPropagation()` lassen Gatterverzögerungen auch im Edit-Modus im aktuellen Hz-Takt ablaufen. |
| **WISH-056** | Ausgangs-Invertierung bei sequenziellen Modulen, NOT-Anschlussstäbe & LED-Einrasten | `fabian` | 🟢 **Completed** | `Component.compute()` wertet `invertedOutput` nun auch für `T_FF`, `D_FF`, `JK_FF`, `SR_FF`, `D_LATCH`, `COUNTER` und `SHIFT_REG` aus; `drawComponentPins()` zeichnet die Invertierungsblase sauber nur auf `Q` bzw. `Q̅`; `NOT`-Gatter erhalten wieder `GATE_PIN_STUB` (20px Ein-/Ausgangsstäbe bei 40x40-Korpus); `endDragPreview()` und Leitungs-Drop auf `LED`-Korpus rasten Leitungen automatisch am Eingangspin ein. |
| **WISH-057** | Sofort-Verzögerung (`0` / `Sofort (0 ms)`) für Gatter | `fabian` | 🟢 **Completed** | `GATE_DELAY_MIN = 0`, `parseGateDelay()`, `formatDelayWithHz(0)` (`Sofort (0 ms)` / `Instant (0 ms)`), Slider-Minimum `0` in Palette und Inspector sowie `Circuit.settleZeroDelayGates()` für verzögerungsfreie Sofort-Ausbreitung im Edit- und Simulationsmodus (inkl. JSON-Persistenz für `0`). |
| **WISH-058** | Live-Bauteilverschiebung am Cursor beim Drag & Drop aus der Palette (auch über anderen GUIs) | `fabian` | 🟢 **Completed** | `bindPaletteItemDrag()`, `_schedulePaletteDragFrame()` (`rAF` + `translate3d` + Grid-Key-Dedup), `updatePaletteDragGhost()`, `CanvasRenderer.drawPaletteDragGhost()` und das schwebende Overlay `#palette-drag-ghost-overlay` zeigen beim Ziehen aus der Palette überall flüssig das echte Bauteil direkt unter dem Cursor. |
| **WISH-059** | Eingangs-/Ausgangsinvertierungs-Blasen sauber am Modulrand platzieren | `fabian` | 🟢 **Completed** | `CanvasRenderer.drawComponentPins()` platziert Invertierungsblasen (`○`) bei Modulen außen bündig an der Modulkante (`px - rBubble - 1` bzw. `px + rBubble + 1`) ohne überlappenden Pin-Kreis im Modulinneren. |
| **WISH-060** | Java-Swing Slider-Offset-Fix & rechtsbündige Verzögerungszahl im Palette-Dropdown | `fabian` | 🟢 **Completed** | `[data-theme="java_swing"]` Track nutzt `border: none` + `box-shadow` statt `border: 1px` gegen den Daumen-Versatz; das Custom-Dropdown `#palette-delay-dropdown` zeigt bei jedem Modul links den Namen und rechtsbündig kompakt nur die Verzögerungszahl (`0 ms`, `300 ms`, `1000 ms`). |
| **WISH-061** | Symbol-Normen aus Arbeitsflächen-Kontextmenü entfernen & schräge Leitungen gezielt bei Optimalfällen (RS-Flip-Flops) | `fabian` | 🟢 **Completed** | `showContextMenu()` entfernt `Symbol-Norm umschalten`; `routeWires()` nutzt bei aktivem `allowDiagonalWires` schräge Verbindungen gezielt für optimale Fälle (z. B. Rückkopplungs-Kreuzung durch die Lücke bei RS-Flip-Flops oder `>= 3`-Knick-Umwege), während normale Vorwärtsleitungen orthogonal bleiben. |
| **WISH-062** | Leitungs-Eckpunkte & Segment-Handles stabilisieren | `fabian` | 🟢 **Completed** | `drawWires()` nutzt `pts.slice(1, -1)` für sichtbare Ecken (keine Phantom-Kreise auf geraden Segmenten), `ensureWireWaypoints(w, true)` synchronisiert Indizes, `draggingSegment` aktualisiert `segmentIndex` einmalig beim Split, und `removeWaypointFromWire()` ruft `cleanWireWaypoints()` auf. |
| **WISH-063** | Taktgenerator (`CLOCK`): HIGH- und LOW-Phase getrennt einstellbar | `fabian` | 🟢 **Completed** | `CLOCK` unterstützt `highTicks` und `lowTicks` (1–50 Ticks, abwärtskompatibel zu `halfPeriod`), getrennte Regler `HIGH-Phase (Ticks)` und `LOW-Phase (Ticks)` im Inspector mit Hz-basierter ms-Anzeige sowie `H:… L:…`-Darstellung im Bauteil. |
| **WISH-064** | Kanäle im Impulsdiagramm nach oben und unten verschieben | `fabian` | 🟢 **Completed** | `Circuit.moveProbe()` / `moveProbeBy()`, vertikales Drag & Drop sowie kompakte `▲`/`▼`-Schaltflächen direkt im Kanal-Gutter von `LogicAnalyzerRenderer` (`gutterWidth = 180` mit Greifpunkten und Drag-Hervorhebung), Inspector-Buttons `Kanal-Reihenfolge:` sowie Kontextmenü-Einträge (`Nach oben verschieben` / `Nach unten verschieben`) mit Undo/Redo- & JSON-Persistenz. |
| **WISH-065** | Fix: `NOT`- und Gatter-Körpergröße bleibt bei Eingangsinvertierung erhalten | `fabian` | 🟢 **Completed** | `drawGateShape()` und `drawGateIEC()` setzen `inLeadInset = 0`, sodass die Eingangs-Invertierungsblase außen auf dem 20px-`GATE_PIN_STUB` sitzt und das `NOT`-Dreieck bzw. Gattergehäuse beim Invertieren von Eingängen nicht mehr nach rechts zusammenschrumpft. |
| **WISH-066** | Fix: Globale Verzögerung `0` („Sofort“) ohne Rest-Delay durchreichen | `fabian` | 🟢 **Completed** | `Circuit.settleZeroDelayGates(combinationalOnly)` schließt bei `globalGateDelay === 0` auch kombinatorische Blöcke (`BCD_DEC`, `FULL_ADDER`, `MUX`, `DECODER`, `CUSTOM_IC`) sowie in der Simulation sequenzielle Stufen (`JK_FF`, `D_FF`, `T_FF`, `SR_FF`, `D_LATCH`, `COUNTER`, `SHIFT_REG`) zweiphasig ohne Hold-Time-Race ein; `loadScenario()` und `loadDemoPreset()` überschreiben `globalGateDelay`/`moduleGateDelays` nicht mehr mit `1`. |
| **WISH-067** | Mehrfachauswahl: Roter Hintergrund für „Auswahl löschen“ & Entfernen von vertikal/horizontal gleichmäßig verteilen | `fabian` | 🟢 **Completed** | „Auswahl löschen (Entf)“ im Mehrfachauswahl-Kontextmenü erhält mit `.ctx-danger-btn` über alle 5 Themes (inkl. `java_swing` & `light_cad`) einen roten Hintergrund mit weißer Schrift sowie `.btn-danger` im `java_swing`-Theme einen roten Button-Hintergrund (`#b00000`) statt Beige; Header-Gap im Kontextmenü (`.ctx-header`) ergänzt; „Vertikal gleichmäßig verteilen“ / „Horizontal gleichmäßig verteilen“ (`distributeSelection`, `[data-distribute]`, Hilfe-Hinweis und I18N-Einträge) vollständig aus dem Programm entfernt. |
| **WISH-068** | Fix: Inspector-Select-Overflow (`Verlegungsart`) & direktes Inline-Umbenennen per Klick auf Messpunkt-Text-Button | `fabian` | 🟢 **Completed** | `.inspector-select`, `#inspector` (`overflow-x: hidden`), `.prop-group`, `.prop-input`, `.prop-info-box` und `styleRow` (`flex-wrap: wrap`, `min-width: 0`) beheben den rechten Overflow bei „Verlegungsart“ im Inspector (inkl. `java_swing`-Theme-Styling); im Impulsdiagramm-Gutter (`btns.rename` / `hitTestGutter`) sowie auf der Arbeitsfläche (`getProbeBadgeRect` / `findProbeBadgeAt`, Klick auf selektierten Badge oder Doppelklick) öffnet ein Klick auf den Messpunkt-Text-Button direkt ein Inline-Eingabefeld (`openInlineProbeRenameInput`) zum unmittelbaren Umbenennen. |
| **WISH-069** | Kontrastreiche Leitungs-Auswahlkreise (offene Endpunkte/Mittelpunkte) & Zentrierung in Auswahlfenstern | `fabian` | 🟢 **Completed** | `CanvasRenderer.drawWires()` und `drawActiveWireDrag()` nutzen in hellen Themes (`java_swing`, `light_cad`) kontrastreiche dunkle Ringe/Konturen (`#0f172a`, `#0284c7`) statt unsichtbarem `#ffffff` auf offener Endstelle, Mittelpunkten und aktivem Zug-Endpunkt; `.btn`, `#inspector-content > .btn`, `.ctx-item > span:first-child`, `.ctx-danger-btn`, `.ctx-chip`, `.norm-card`, `.theme-card` und `.seg-control` in sämtlichen Auswahlfenstern sauber zentriert und ausgerichtet. |
| **WISH-070** | Klick vor einer Leitungs-Gabelung wählt alle Abzweigungen der Gabelung gemeinsam aus | `fabian` | 🟢 **Completed** | `CanvasRenderer.getForkWireIdsAt()` (mit `projectPointOnPolyline` & `getWireRootKey`) erkennt sowohl explizite `fromWireId`/`toWireId`-Abzweigungen als auch geteilte Ausgangs-Stammleitungen (`fromCompId:fromPin`), die stromabwärts des Klickpunkts auseinanderlaufen; ein Klick vor einer Gabelung selektiert alle zugehörigen Leitungen gemeinsam (`selectMulti([], forkWireIds)`), ein Klick nach der Gabelung weiterhin nur den jeweiligen Einzelzweig. |
| **WISH-071** | Leitungs-Gabelungen nativ als `fromWireId` + `fromPoint`-Baum speichern (ohne überlappende Stammsegmente) | `fabian` | 🟢 **Completed** | `Circuit.normalizeForkWires()` zerlegt nach Auto-Layout, Auto-Routing und manuellem Leitungsziehen überlappende Präfix-Segmente derselben Signalquelle exakt an jedem Verzweigungspunkt in eine einzige Stammleitung und kompakte `fromWireId` + `fromPoint`-Zweigleitungen (inkl. Probe-Nachführung, `AutoLayoutEngine`-/Steiner-Router-/LayoutMetrics-/Copy-Paste-Auflösung via `Circuit.resolveWireRoot()`, zyklussicherer Mehrstufen-Signalpropagierung und Stamm-Promotion bei `Circuit.removeWire()`). |
| **WISH-072** | Roter Hintergrund für „Bauteil löschen“ im Einzelauswahl-Kontextmenü & Ausblenden permanenter Pin-Kreise an Modulen | `fabian` | 🟢 **Completed** | „Bauteil löschen“ im Einzelbauteil-Kontextmenü (`LogicSimApp.showContextMenu`) erhält mit `.ctx-danger-btn` denselben roten Hintergrund über alle 5 Themes wie die Mehrfachauswahl; `CanvasRenderer.drawComponentPins()` blendet die permanenten Pin-Kreise an Nicht-Gatter-Modulen aus (`if (isHovered)` für Ein- und Ausgänge), während Hover-Kreise (`drawPinCircle`, Radius `6`) und äußere Invertierungsblasen (`!isGateComp && isInv`, `rBubble = 3.2`) erhalten bleiben. |
| **WISH-073** | Verschiebbare Gabelungspunkte, echte Steiner-Stammleitungen (exakte Zweigauswahl) & Theme-Karten-Kontrast | `fabian` | 🟢 **Completed** | `[data-theme="..."]`-Variablenblöcke nutzen `:not(.theme-card)` plus explizite dunkle Titel-/Beschreibungskontraste in `java_swing` (`#000000`/`#333333`) und `light_cad` (`#0f172a`/`#475569`); `Circuit.normalizeForkWires()` trennt geteilte Stammabschnitte in explizite Stammleitungen (`Circuit.isForkTrunkWire()`, `toPoint = J`), sodass jeder Abzweig direkt an `J` startet und ein Klick auf einen unteren Zweig keine vorgelagerten Segmente mitselektiert (`getForkWireIdsAt`, `Circuit.removeWire()`, `LogicSimApp.routeWires()`); Gabelungspunkte sind per `CanvasRenderer.findJunctionAt()` und Drag-Handling frei im Raster verschiebbar, inkl. Handle-/Segment-Ziehen über `selectedWireIds`. |
| **WISH-074** | Konfigurierbare Verzögerung für alle Module, Flip-Flops, Zähler, Schieberegister & Custom-ICs | `fabian` | 🟢 **Completed** | Pin-Stummelgeometrie über `ONLY_GATE_TYPES` von `GATE_DELAY_TYPES` getrennt und `GATE_DELAY_TYPES` auf alle Kombinatorik- und Sequenzmodule (`FULL_ADDER`, `MUX`, `DECODER`, `BCD_DEC`, `SR_FF`, `D_FF`, `JK_FF`, `T_FF`, `D_LATCH`, `COUNTER`, `SHIFT_REG`, `CUSTOM_IC`) erweitert; `Component.commit()` verzögert jetzt alle Ausgänge synchron über `pendingOutputs` samt verzögerter Innenanzeige (`committedVal`/`committedCount`/`committedBits`/`committedQ`) in `CanvasRenderer.drawComponentInterior()`; `Circuit.stepCombinational()`, `settleZeroDelayGates()`, das Paletten-Dropdown (`#palette-delay-type`) sowie englische `I18N`-Begriffe entsprechend erweitert. |
| **WISH-075** | Umfassendes Bug-Fixing, Sicherheits-Härtung, Code-Optimierung & Regressionstests über die gesamte Codebasis (ohne Funktionsänderung) | `fabian` | 🟢 **Completed** | Systematischer Voll-Audit & Behebung sämtlicher Laufzeit-, Topologie-, Simulations-, UI-, Theme-, I18N- und Persistenz-Bugs inkl. Performance-Optimierungen in `index.html` und `tests/`: Steiner-Fork-Unterstützung bei Copy/Paste, Duplizieren, Gruppen-Drag, Pfeiltasten-Nudge, `inlineGateIntoWire` (`NOT`), `removeWire` und Makro-Speicherung; echtes Playhead-Scrubbing (`SimulationEngine.scrubToTick` + `_headSnapshot`); Behebung von Zombie-HIGH auf offenen Leitungen & `toWireId`-Propagation; Fix für `showWireContextMenu`-Crash, `CUSTOM_IC` (Rekursionsschutz, 32-Pass-Settling, 1× Sequenz-Taktung, Mehr-Pin-Displays, `resetState`), `TruthTableGenerator` (`state.value`, Wire-Tap-Probes, Duplikat-Labels, `applyInputCombination`), `BooleanParser` (`xorMode: 'parity'`, `>8`-Eingangs-Kaskade, Semikolon-Prüfung), `exportCanvasAsPNG` (`offCtx.translate` + Theme-Hintergrund), `loadSettings`, Split-Screen-Fokus-Badges, Listener-Leaks (`attachSliderHoldRepeat`) und Render-Hotpaths (`drawDotGrid`, Viewport-Culling, TypedArray-Crossings). |
| **WISH-076** | Leitungs-Kontextmenü: „Messpunkt setzen“ und „Leitung löschen“ direkt oben in Mausnähe | `dev` | 🟢 **Completed** | Im Rechtsklick-Kontextmenü einer Leitung (`LogicSimApp.showContextMenu`) stehen „Messpunkt setzen“ und „Leitung löschen“ jetzt als erste beiden Schnellaktionen direkt unter dem Kopfzeilen-Header in unmittelbarer Nähe des Mauszeigers, durch einen Trennstrich (`ctx-divider`) von den übrigen Leitungs-Optionen abgesetzt. |
| **WISH-077** | Mathematische Datenstruktur- & Algorithmen-Optimierung sowie konfigurierbare Schaltplan-Optimierung (`optimizePlan`) | `feat/math-data-optimizations` | 🟢 **Completed** | Umfassende algorithmische Beschleunigung über alle Kernbereiche: `O(1)` `_inputWireMap`/`_forkChildCounts`/`_refMap` & zellgehashtes `mergeOpenWireTermini`; `64×64` Uniform Spatial Grid + X-Sweep-Leitungsbrücken + Polylinien-Cache in `CanvasRenderer`; vorkompilierte Äquivalenzklassen-Netlist (`_getCompiledNetlist`), `POPCNT8`-Gatter, `CUSTOM_IC`-DAG/LUT-Compiler & bitgepackter `HistoryRing` (`Uint32Array`-Pooling, `O(1)` Scrubbing) in `SimulationEngine`; 32-Bit-SWAR-Wahrheitstabelle + Quine-McCluskey-Minimizer (`minMap`) + `<=12`-Eingänge-Erweiterung; bitgepackter `RingBuffer` mit glitchechter 2-Bit-Monoid-Mipmap für Sub-Pixel-Zoom bis `0.1 px/T`; linearer gewichteter Eades-Lin-Smyth-FAS + Rang-Straffung in `AutoLayoutEngine`, gepoolter `WireRouter`-Min-Heap mit PathFinder-Congestion sowie strukturelles `O(|Δ|)`-Delta-Undo/Redo; zusätzlich konfigurierbare Schaltplan-Optimierung (`Circuit.optimizePlan`: DAG-CSE, `NOT`-Blasen-Absorption `○`, `AND+NOT -> NAND`-Fusion, Doppelnegations-Eliminierung & Pin-Entwirrung) als Opt-in-Einstellung und Aktion in Einstellungen, Analyse-Menü, Auto-Anordnen-Popover und Boolescher Synthese. |
| **WISH-078** | Automatische Formatierung von Konnektorpunkten in Modulen & verbessertes Einrasten von Verbindungs-Endpunkten in offene Module | `feat/wish-078-connector-format-and-snap` | 🟢 **Completed** | `LogicSimApp.formatConnectorsInModules()`, `CanvasRenderer.wireHasConnectorOrSegmentInModule()` und `WireRouter.route()` (jetzt inkl. offener `fromPoint`/`toPoint`-Enden und `forceBranches` für Steiner-Gabelungen) formatieren Gabelungspunkte, Eckpunkte und Leitungssegmente automatisch sauber um Module herum, sobald ein Modul platziert/verschoben/eingefügt oder ein Konnektorpunkt in ein Modul gezogen wird; zudem lassen `CanvasRenderer.resolveWireEndpointPin()`, `resolveActiveWireDragPin()`, `resolveTerminusDragPin()` und das distanzsortierte `Circuit.snapOpenWiresToComponent()` (über die volle Modulbreite) Leitungs-Endpunkte zuverlässig in freie Ein-/Ausgangs-Pins offener Module einrasten (und schieben nicht anschließbare offene Enden sauber vor belegte Module). |
| **WISH-079** | Aufgeräumter Workspace ohne schwebende Zoom-/Szenario-Overlays & standardmäßig ausgeklappte Eigenschaften- und Impulsdiagramm-Panels | `feat/wish-079-clean-workspace-default-panels` | 🟢 **Completed** | Schwebende Zoom-Leisten (`#zoom-controls`, `#zoom-controls-right`) sowie die Szenario-Kontextanzeige (`#scenario-guide`, `#menu-item-guide-toggle`) vollständig aus dem Arbeitsbereich entfernt (Tool-Rail-Zoom-/Inspector-Buttons direkt an `setZoom`/`runAlignAction('fit')` angebunden); zudem starten und bleiben `Eigenschaften` (`#inspector`) und `Impulsdiagramm` (`#analyzer-panel`) standardmäßig ausgeklappt (kein automatisches Einklappen bei `probes.length === 0`). |
| **WISH-081** | Projektweite Performance-Optimierung ohne Funktions- oder Darstellungsänderung | `chore/wish-081-perf-optimization` | 🟢 **Completed** | Profiling im echten Browser (627 Bauteile, 1.195 Leitungen, 37 Messpunkte): `SimulationEngine.loop()` bündelt Aufhol-Ticks eines Frames zu genau einem UI-Refresh (`_deferTickUpdate`; vorher bis zu 5 komplette Canvas-/Analysator-/HUD-Renders pro Frame, manuelles `stepTick()` aktualisiert weiterhin sofort); `CanvasRenderer.getThemePalette()` memoisiert die Palette pro Theme + HIGH-Farbe (>1.000 Objekt-Neuaufbauten pro Frame entfallen); `drawDotGrid()` sammelt die Rasterpunkte je Farbe in einem Pfad statt einem `fillRect` pro Punkt (2,5× weniger Main-Thread-Zeit bei Zoom 0,3). Pixelvergleich alt/neu über alle 5 Themes, Edit-/Sim-Modus und Auswahl: identisch außer minimalem Kantenglätten der Rasterpunkte. Verworfen nach Messung: gebündelte Leitungsstriche (veränderten Kantenglättung überlappender Leitungsbündel) und Raster-Streifen-Blitting (verändert Chromes Rasterisierung des restlichen Frames). |
| **WISH-049 (KiCad)** | KiCad-inspiriertes, professionelles EDA-Design (Toolbars, Sidebars, Properties, Bibliothek, Klick-Platzierung, Shortcuts, Annotationen, Exporte, Tabler Icons) | `feat/kicad-prof` | 🟡 **In Progress** | Industrietaugliche, modulare Oberfläche mit linkem Werkzeug-Rail, linken Properties-Panel, rechter Bauteilbibliothek, anpassbaren Kürzeln, Bauteilkennzeichnungen und Vektor-/Druckexport. Inspiration: `docu/design/refs`. |
| **WISH-083** | Bauteilbibliothek als rechtes Quick-Placement-Rail & neuer Kategorie-Dialog | `feat/component-library-ui` | 🟢 **Completed** | Die sichtbare linke „Bauteil-Palette“ wurde in das versteckte `<template id="component-library-template">` überführt und dient nun als Katalogquelle für den Dialog; die rechte Sidebar enthält Werkzeuge, sechs häufige Gatter mit festen IEC-Symbolen (`DIN_EN_60617`) sowie genau eine Schaltfläche „Alle Bauteile“ mit Tabler-`library`-Icon. Der Dialog nutzt eine horizontale Kategorie-Leiste, durchsucht/filtert den Katalog, behält Vorschau-/Beschriftungsmodus, Verzögerungssteuerung und eigene Module und wird per `/`, Tool-Rail-Platzieren oder Klick auf die Arbeitsfläche im More-Gates-Modus geöffnet. Alle legacy Alias-Dialoge (`gate-dialog`, `gate-picker-modal`, `component-dialog`, `right-sidebar`) wurden entfernt. |
| **WISH-084** | Eigenschaften-Panel links neben der Zeichenfläche andocken | `feat/component-library-ui` | 🟢 **Completed** | `#inspector` liegt jetzt direkt hinter dem linken Werkzeug-Rail und vor dem Canvas; Rahmen, Resizer, Einklapp-Pfeil und der Button „Inspector wieder einblenden“ sind auf die neue linke Position umgestellt. `initInspectorResizerEvents()` vergrößert das Panel beim Ziehen nach rechts. Die rechte Bauteil-Sidebar bleibt unverändert. |
| **WISH-085** | Issue #6: IEC-Gatter auf der Arbeitsfläche rechteckig statt abgerundet | `feat/component-library-ui` | 🟢 **Completed** | `CanvasRenderer.drawGateIEC()` zeichnet den Gatterkörper jetzt mit einem expliziten rechtwinkligen Pfad ohne `roundRect`/`pal.boxRadius`; der Standard-Symbolsatz ist `DIN_EN_60617` (IEC) für neue Installationen und Reset, die Einstellungskarte ist entsprechend aktiv. DIN 40700 und ANSI bleiben auswählbar. Die IEC-SVGs von Schnellleiste und Katalogdialog nutzen ebenfalls `rx`-freie Rechtecke, damit Vorschau und Canvas exakt übereinstimmen. |
| **WISH-086** | Issue #8: Platzierungsmodus beenden und Werkzeug-Buttons zuverlässig umschalten | `feat/component-library-ui` | 🟢 **Completed** | Nach erfolgreicher Klick-Platzierung (und bei Doppelklick-Platzierung) werden `pendingPlacement`, Platzierungs-Ghost und Platzierungs-Cursor sofort zurückgesetzt und die Auswahl ist wieder aktiv; fehlgeschlagene Platzierungen bleiben im Modus. Alle Werkzeug-Buttons der linken Rail und der rechten Sidebar verwenden jetzt `activateRailTool()`, das veraltete Platzierungsanfragen beim Umschalten immer abbrechen, den aktiven Werkzeugzustand tracken und den Platzieren-/Messpunkt-Modus konsistent darstellen. Der Draht-Hinweis ist englisch lokalisiert. |
| **WISH-087** | Issue #7: Beschriftbare, umschaltbare Ein-/Ausgangspins | `feat/component-library-ui` | 🟢 **Completed** | Neue Bauteiltypen `INPUT_PIN` und `OUTPUT_PIN` mit LogiSim-artiger Darstellung, konfigurierbarer Beschriftung (`params.label`), Toggle-Behavior für Eingangspins, Inspector-Startwert, Referenzpräfixen, Palette-/Kontextmenü-Einträgen, Einbindung in die Wahrheitstabellen-Analyse und automatischen, bauteilgebundenen Kanälen im Logikanalysator. |
| **WISH-088** | Issue #7: Mittelpunktsanzeige `0, 0` im Viewport entfernen | `feat/component-library-ui` | 🟢 **Completed** | Die Achsenkreuz-Linien und die Beschriftung `0, 0 px (Zentrum)` werden vom Canvas-Raster entfernt; die Feldgrenzen und ihre Beschriftungen bleiben erhalten, und der nicht mehr verwendete Übersetzungseintrag ist entfernt. |
| **WISH-089** | Issue #7: Pin-Klick startet Verdrahtung ohne gedrückte Maustaste | `feat/component-library-ui` | 🟢 **Completed** | Ein Klick auf einen Bauteilpin startet jetzt einen persistenten Verdrahtungsmodus: Die Leitung folgt dem Cursor auch nach dem Loslassen, ein erneuter Klick setzt Eckpunkte oder verbindet den Zielpin, und Enter/Esc beenden den Modus. |
| **WISH-090** | Kompakte Gatter mit bündigen Pin-Boxen | `feat/component-library-ui` | 🟢 **Completed** | Gatterkörper sind schmaler und niedriger (z. B. 40×60 statt 80×80 für zwei Eingänge), Ein- und Ausgänge werden als kleine quadratische Pins direkt am Gehäuserand gezeichnet und die bisherigen 20px-Pin-Stummel entfallen vollständig; Invertierungsblasen liegen ebenfalls im kompakten Gehäuse. |
| **WISH-091** | Issue #11: RISC-V-Assembler-Beispiel auf Gatterebene | `feat/component-library-ui` | 🟢 **Completed** | Neues Meister-Szenario `riscv_r_type_alu` mit beschrifteten Ein-/Ausgangspins als CPU-Schnittstelle, 2-Bit-Funktionsdecoder für ADD/SUB/XOR/AND, gatterbasiertem 4-Bit-ALU (Volladdierer, XOR, AND, Multiplexer), Opcode-Freigabe, Zero-/Carry-/Negativ-Flags, Hex-Anzeige und Logikanalysator-Kanälen; vollständig deutsch/englisch lokalisiert und per WISH-091-Regression getestet. |
| **WISH-092** | Issue #12: 4-Bit-Komparator als neues Kombinatorik-Modul | `feat/component-library-ui` | 🟢 **Completed** | Neues `COMPARATOR`-Modul vergleicht zwei 4-Bit-Zahlen und liefert `A>B`, `A=B`, `A<B`; inklusive Palette-Eintrag, Referenzpräfix, Verzögerungsunterstützung und deutsch/englischer Beschriftung. |
| **WISH-093** | Issue #12: Manuelle Leitungsführung standardmäßig | `feat/component-library-ui` | 🟢 **Completed** | `smartWires` startet standardmäßig deaktiviert, sodass neu gezeichnete Leitungen ihre manuell gesetzten Eckpunkte behalten und nicht automatisch auf die kürzeste Route umgelegt werden; die bestehende „Smart Wires“-Einstellung bleibt verfügbar. |
| **WISH-094** | Verschiebbare Panels (Eigenschaften & Bauteil-Palette) | `feat/dockable-panels` | 🟢 **Completed** | Eigenschaften (`#inspector`) und Bauteil-Palette (`#sidebar-right`) lassen sich wie in Photoshop am Kopf greifen und links/rechts andocken oder frei schwebend über der Arbeitsfläche ablegen (Andockzonen beim Ziehen, Doppelklick dockt an bzw. löst, Esc bricht ab); Layout wird in `logicsim_panel_layout` gespeichert und über „Ansicht → Panel-Layout zurücksetzen“ wiederhergestellt. Ein eingeklapptes Eigenschaften-Panel bleibt eingeklappt (keine automatische Wiederöffnung bei Auswahl, auch nach Neuladen). |
| **WISH-095** | UI-Feinschliff: kompakte Schnellpalette & Seitenreiter | `feat/ui-polish` | 🟢 **Completed** | Schnellpalette rechts ist 128px breit mit einzeiligen Icon+Text-Zeilen, kurzer Überschrift „Bauteile“ und vollständig sichtbarem „Alle Bauteile“-Knopf; eingeklappte Eigenschaften erscheinen als schmaler vertikaler Seitenreiter am Rand statt als schwebender Knopf; Mausklicks auf Werkzeugleisten-Knöpfe geben den Fokus zurück (kein hängender Fokusrahmen). |
| **WISH-096** | Impulsdiagramm per Ziehen ein-/ausklappen & präzises Panel-Ziehen | `fix/analyzer-drag-and-panel-drag` | 🟢 **Completed** | Eingeklapptes Impulsdiagramm klappt beim Hochziehen der Oberkante wieder auf, Herunterziehen unter 70px klappt es ein; Panels bleiben beim Verschieben exakt am Greifpunkt unter dem Mauszeiger (Pointer-Capture, rAF-gebündelt, keine Sprünge mehr). |
| **WISH-097** | Kontextmenü bleibt bei UI-Skalierung im Fenster | `feat/probe-label-collapse` | 🟢 **Completed** | Kontextmenüs berücksichtigen die CSS-Zoom-Skalierung (`--ui-scale`) bei der Positionierung (`LogicSimApp.positionContextMenu`), klappen am rechten Rand nach links und scrollen, wenn sie höher als das Fenster sind. |
| **WISH-098** | Einstellung: Messpunkt-Namen einklappen | `feat/probe-label-collapse` | 🟢 **Completed** | Messpunkt-Schaltflächen auf der Arbeitsfläche zeigen standardmäßig den vollständigen Namen (Breite passt sich an); neue Einstellung „Messpunkt-Namen einklappen“ (`#settings-collapse-probe-labels`, `collapseProbeLabels` in `logicsim_user_settings`) kürzt lange Namen sauber mit „…“. |
| **WISH-099** | Browser-Zoom steuert die UI-Skalierung | `feat/browser-zoom-ui-scale` | 🟢 **Completed** | Strg/Cmd + `+`/`-`/`0`, Strg + Mausrad und Touchpad-Pinch über der Oberfläche zoomen nicht mehr die ganze Browserseite, sondern ändern die Einstellung „Oberflächengröße“ (`--ui-scale`, 80–160 % in 5-%-Schritten, gespeichert) mit kurzer Rückmeldung; Arbeitsfläche und Impulsdiagramm behalten ihr eigenes Strg+Mausrad-Zoomen. |
| **WISH-100** | Takt-Wert per Klick eingeben | `feat/freq-value-input` | 🟢 **Completed** | Klick auf die Hz-Anzeige neben dem Takt-Schieberegler (Simulationsleiste und Impulsdiagramm) öffnet ein Eingabefeld für 1–60 Hz (auch `40 ms`), Enter übernimmt, Esc bricht ab; Schieberegler bleiben synchron. |
| **WISH-103** | Bauteil-Seitenleiste: Gatter selbst hinzufügen & verschieben | `feat/quick-palette-custom` | 🟢 **Completed** | Die rechte Bauteil-Leiste ist ein frei anpassbarer „Schnellzugriff“: „+“ öffnet die Bauteilbibliothek im Hinzufügen-Modus, jede Bibliothekskachel hat eine Stecknadel zum An-/Abheften, „×“ beim Überfahren entfernt einen Eintrag, Ziehen innerhalb der Liste sortiert um (Einfügelinie), Ziehen auf die Arbeitsfläche platziert weiterhin; „Zurücksetzen“ stellt die Standard-Gatter und -Pins wieder her. Reihenfolge wird in `logicsim_quick_palette` gespeichert (bereinigt, max. 24 Einträge). |
| **WISH-102** | Impulsdiagramm-Kopfzeile ohne Zeilenumbrüche | `fix/analyzer-header-wrap` | 🟢 **Completed** | „60 Hz (17 ms)“ und „Zeitrahmen: … (N Ticks)“ brechen nicht mehr um; die Hz-Anzeige hat eine feste Breite, die Zeitrahmen-Anzeige kürzt bei Platzmangel mit „…“ und zeigt den vollen Text als Tooltip. |
| **WISH-101** | Fremde Leitungen nie übereinander | `fix/wire-foreign-overlap` | 🟢 **Completed** | Leitungen verschiedener Netze dürfen weder kollinear übereinander liegen noch sich in Eck-/Endpunkten berühren. Router verlegt Pins auf halber Rasterhöhe (Gatter-Ausgänge), Überlappungen nach Zeichnen/Verschieben werden auch im manuellen Modus aufgelöst; handgeformte Leitungen bleiben unverändert. |
| **WISH-103** | Anschluss-Markierung wählbar | `feat/pin-marker-style` | 🟢 **Completed** | In den Einstellungen lässt sich wählen, ob Gatter-Ein-/Ausgänge als Quadrat, Punkt oder gar nicht dargestellt werden; ausgeblendete Anschlüsse werden beim Überfahren sichtbar. Wird gespeichert. |
| **WISH-101** | Verzögerungsmenü der Bauteilbibliothek bleibt im Bild | `fix/library-delay-menu` | 🟢 **Completed** | Das Verzögerungs-Auswahlmenü in der Fußzeile der Bauteilbibliothek klappt nach oben auf, wenn unter ihm zu wenig Platz ist, und begrenzt seine Höhe auf den freien Platz im Fenster (`placePaletteDelayMenu`, `.palette-delay-menu.open-up`). |

---

## 📝 Change Log & Completed Wishes

- **WISH-075 (Umfassendes Bug-Fixing, Sicherheits-Härtung & Performance-Optimierung ohne Funktionsänderung)**:
  - **Topologie & Steiner-Gabelungen**: `copySelection`/`pasteClipboard`, `startGroupDrag`, `nudgeSelection`, `inlineGateIntoWire` (NOT-Einfügen auf Stammleitungen inkl. Probe- & Zweig-Umbuchung), `Circuit.removeWire` (Z-Knick-Erhalt + Bereinigung verwaister `toWireId`/`fromWireId`), `normalizeForkWires`, `mergeOpenWireTermini` sowie `WireRouter.route` verarbeiten Steiner-Stammleitungen (`isForkTrunkWire`) und offene Endpunkte konsistent; abgekoppelte/schwebende Leitungen setzen Zombie-HIGH auf `0` zurück und `toWireId` propagiert Signale zuverlässig.
  - **Simulation, Analyzer & Custom-ICs**: `SimulationEngine.scrubToTick()` (mit `_headSnapshot` und `CUSTOM_IC`-Internals) synchronisiert Schaltung und Playhead bidirektional beim Scrubben im Impulsdiagramm; `CUSTOM_IC.compute()` schützt gegen exponentielle Verschachtelung (`depth <= 8`), taktet interne Flip-Flops/Zähler exakt 1× pro Tick und konvergiert mehrstufige Kombinatorik bis 32 Pässe; `Component.resetState()` berücksichtigt `invertedOutput` bei allen Sequenzbausteinen und `CUSTOM_IC`s; `FULL_ADDER` invertiert bei `invertedOutput` auch `Cout`.
  - **Wahrheitstabelle, Synthese & Eigene Module**: `TruthTableGenerator` sichert/restauriert `SWITCH.state.value` (statt veraltetem `state.closed`), vermeidet Namenskollisionen (`SW`, `SW_2`), unterstützt `circuit.probes` als Ausgänge und escaped CSV/Markdown; `applyInputCombination` schaltet `state.value` per Bauteil-ID; `BooleanParser` prüft Trennzeichen zwischen Gleichungen, synthetisiert `>=3`-Eingangs-XOR mit `xorMode: 'parity'` und kaskadiert `>8`-stellige Terme in gültige `<=8`-Gatter; `saveSelectionAsModule` erhält alle angeschlossenen Pins von `HEX_DISPLAY`/`SEVEN_SEG` im IC-Modus sowie verzweigte Routen im Makro-Modus.
  - **UI, Themes, I18N, Einstellungen & PNG-Export**: Rechtsklick-Absturz `this.showWireContextMenu` auf offenen Leitungsenden behoben; Split-Screen-Fokus-Badges (`#pane-badge-left`/`#pane-badge-right`), `java_swing`/`light_cad`-Kontraste (`.synth-legend-math`, `.tt-val-*`, `.color-swatch.active`, Formelboxen), Menü-Skalierung (`--ui-scale` ohne Doppel-Zoom), englische `I18N`-Einträge + Größenlimit für `I18N.missing`, `attachSliderHoldRepeat` (kein `window`-Listener-Leak, kein Doppel-Step), `loadSettings()`-Persistenz (`showWireBridges = false`) und `exportCanvasAsPNG()` (`offCtx.translate(panX, panY)` + `getThemePalette().bg`) repariert.
  - **Hotpath-Optimierungen & Security-Audit**: `drawDotGrid` reduziert Canvas-`fillStyle`-Wechsel auf 2 pro Frame, DPR-korrektes Viewport-Culling in `drawComponents`, allokationsfreie `RingBuffer.record()`- und `stepCombinational()`-Schleifen, wiederverwendbare TypedArrays in `AutoLayoutEngine.countCrossings`, `Circuit.fromJSON`-Probe-Limit (`<= 2000`) und harter Exit-Code `1` bei Funden in `tests/security_audit.js`.

- **WISH-053 & WISH-054 (Taster-Stabilität am Rand & Live-Auswahlrechteck)**:
  - **WISH-053 (Kein Verschieben/Auto-Pan beim Aktivieren eines Tasters)**:
    - Ursache behoben: Bisher setzte `mousedown` auf einen `BUTTON` im Edit-Modus sofort `this.draggingComp` und `beginDragPreview()`, sodass nahe am unteren Rand (`< 48px`, z. B. beim `Reset (RST)`-Taster über dem Logikanalysator) `startDragAutoPan()` die gesamte Schaltung wegscrollte und synthetische `mousemove`-Events den Taster mitzogen.
    - Neue Hilfsmethode `isActivelyDraggingComponent()`, verzögertes `beginDragPreview()` erst bei echtem Raster-Move (`>= 16px` bei interaktivem `BUTTON`, sonst `>= 6px`) sowie Synchronisation für `initRightCanvasEvents`.
  - **WISH-054 (Live-Auswahl während des Auswahlrechtecks)**:
    - `updateSelectionFromBox()` prüft bereits während `mousemove` Überschneidungen mit allen Bauteilen und Leitungen und aktualisiert `selectMulti()` nur bei tatsächlicher Änderung der Treffermenge (`_lastBoxSelKey`).
- **WISH-051 & WISH-052 & WISH-049-Feinschliff (1-Zelle-Mindestabstand, editierbare Pin-Beschriftungen & reparierte, schärfere Modul-Vorschauen)**:
  - **WISH-049-Feinschliff (Mindestabstand in „Kompakt“)**:
    - `getLayoutOptions()` liefert für `compact` `{ rowGap: 0, labelPad: 20, minChannel: 60, subGap: 40 }`, sodass gestapelte 40px-Bauteile (`Takt (CLK)`, `Enable (EN)`, `Reset (RST)` sowie LED-Reihen) mindestens 1 Grid-Zelle (`20px`) Luft dazwischen behalten (`60px` vertikaler Abstand) und Bauteilnamen nicht mehr in das darüberliegende Modul ragen.
  - **WISH-051 (Editierbare Ein-/Ausgangs-Beschriftungen für alle Module & `CUSTOM_IC`-Fix)**:
    - `Component` speichert `inputLabels` / `outputLabels` und hinterlegt `defaultName` an jedem Pin; `CUSTOM_IC`-Breite berücksichtigt linke Pins, Center-Label und rechte Pins auf volle `20px`-Grid-Schritte gerundet.
    - Doppelte Pin-Label-Zeichnung in `drawComponentInterior` -> `case 'CUSTOM_IC':` entfernt (`drawComponentPins` zeichnet nun eindeutig ohne `SSW`/`LLEEDD`-Überlagerung).
    - `InspectorUI.prototype.render` bietet unter **Pin-Beschriftungen** Eingabefelder für jeden Eingang und Ausgang aller Bauteile (inkl. Synchronisation für `CUSTOM_IC` & `customModules`) plus englische I18N-Einträge (`Pin labels`, `Input n (...)`, `Output n (...)`).
  - **WISH-052 (Palette „Vorschau“ <-> „Beschriftung“ Fix & HD-Vorschauen)**:
    - `.palette-preview-canvas` steht jetzt standardmäßig auf `display: none` und wird nur unter `#sidebar.palette-preview .palette-preview-canvas` mit `display: block` eingeblendet.
    - Größere Vorschauboxen (`76px` bzw. `96px` bei `.single-col`), kontrastreichere Darstellung (`var(--bg-canvas)`, `var(--border-bright)`, kräftigere Modul-Leitungen), HiDPI-Supersampling (`renderDpr >= 2`) und Aktualisierung bei Theme-/Norm-/Farbwechsel sowie beim Aufklappen eingeklappter Kategorien.
- **WISH-049 & WISH-050 (Kompakt-Auto-Layout, Bauteil-Move-Rerouting & Theme-/Toast-Farbbalance)**:
  - **WISH-049 (Auto-Anordnen „Kompakt“-Modus & Leitungs-Rerouting beim Verschieben)**:
    - `getLayoutOptions()` liefert für `compact` `{ rowGap: 0, labelPad: 20, minChannel: 60, subGap: 40 }` für kompaktes Auto-Layout mit mindestens 1 Grid-Zelle (`20px`) vertikalem Abstand zwischen Modulen.
    - `AutoLayoutEngine.layoutSubCircuit()` ergänzt eine zweiseitig beschränkte (`[lo, hi]`) Block-Nachoptimierung sowie angepasste Quell-Gewichtung (`0.5`), sodass freie Eingangsblöcke (`Takt (CLK)`) ohne Verschiebung benachbarter Blöcke exakt gerade in den Ziel-Pin laufen (Steigerung des Layout-Beauty-Scores von 77 auf 85/100).
    - `rerouteWiresAround()` verlegt betroffene Leitungen beim Verschieben von Bauteilen über `routeWires(targets)` und `deconflictWireChannels()` neu statt nur kollineare Ecken zu glätten (`tidyWireCorners`), wodurch vertikale Haken an horizontalen Eingangspins (`Carry (CO)`) vermieden werden.
    - Umschalten von `Abstand` oder `Eingänge` im `#align-popover` führt im Edit-Modus sofort `autoLayoutCircuit()` aus.
  - **WISH-050 (Theme- & Toast-Farbbalance über alle 5 Themes)**:
    - `#sim-toast` themengerecht ausbalanciert (`java_swing`: klassisches `#ffffe1` Info-Banner mit `0px` Radius, `#000080` Akzentkante und hartem 2px-Schatten; `light_cad`, `blueprint`, `pitch_black` und `modern` jeweils mit abgestimmten Kontrasten).
    - `setHighSignalColor()` setzt auf `document.documentElement.style` nur noch `--wire-high` und überschreibt nicht mehr global `--accent-green`, sodass `.freq-val` (`10 Hz (100 ms)`), `#analyzer-playhead-info`, `.status-quality` und Slider-Thumbs in hellen Themes (`java_swing`, `light_cad`) ihren lesbaren Theme-Kontrast behalten.
    - `getThemePalette()` um `moduleValue` erweitert (`#b45309` in `java_swing`, `#0f172a` in `light_cad`, `#ffffff` in `blueprint`), verwendet für Innenwerte in `BCD_DEC`, `COUNTER`, `SHIFT_REG` und Flip-Flops/Latches.
    - Hartkodierte dunkle Chrome-Hintergründe (`#zoom-controls`, `#zoom-controls-right`, `#btn-inspector-expand`, `.pane-header`), `.btn.btn-accent` in `java_swing`/`light_cad`, Range-Slider-Thumbs sowie ein verwaister CSS-Block nach `.freq-val` bereinigt.

- **WISH-045 (Branching-Modell-Migration auf `main` + `dev` & Prompt-Log)**:
  - `dev` als einzigen langfristigen Integrations-/Entwicklungsbranch aus dem bisherigen `alpha`-Stand erstellt.
  - `main` bleibt der Production-Branch; der GitHub-Pages-Deployment-Workflow wurde nach `dev` synchronisiert.
  - Short-lived Feature-Branch-Workflow für `feat/*`, `fix/*`, `chore/*`, `docs/*` und `hotfix/*` in `WISHLIST.md` und `CONTRIBUTING.md` dokumentiert.
  - CI-Branchfilter in `.github/workflows/test.yml` auf `main`, `dev` und die Feature-Branch-Präfixe umgestellt.
  - Chronologisches Prompt-Log unter `docu/PROMPT_LOG.md` eingeführt.
  - Den finalen `alpha`-Stand (`v1.1.3-alpha`) vor dem Löschen nach `dev` gemergt und als `archive/alpha` getaggt.
  - Legacy-Branches `alpha`, `beta` und der gemergte Feature-Branch entfernt; `alpha`-Historie über `archive/alpha` und `beta`-Historie über `archive/beta` gesichert.

- **WISH-037 bis WISH-044 (Alpha Batch v1.1.2-alpha)**:
  - **WISH-037 (Veraltetes „bündig ausrichten“ entfernt)**:
    - Einträge „Links bündig ausrichten“ und „Oben bündig ausrichten“ restlos aus dem Kontextmenü für Mehrfachauswahlen entfernt.
  - **WISH-038 (Taster-Verbindungsstabilität im Edit-Modus)**:
    - Klick- und Halte-Interaktion auf Taster (`BUTTON`) im Edit-Modus setzt direkt `pressed = 1` und triggert Sofort-Pegelsynchronisation ohne `beginDragPreview` oder `draggingComp`.
    - Bestehende Leitungsverläufe, Segmente und Wegpunkte bleiben unberührt.
  - **WISH-039 (Eigene Module: Komprimiertes IC-Bauteil vs. Makro-Gruppe)**:
    - Abfrage beim Speichern: Black-Box IC (`CUSTOM_IC`) oder Schaltungs-Gruppe (Makro).
    - IC-Kompression konvertiert Schalter/Taster/Takte zu externen Eingängen, LEDs/Displays zu externen Ausgängen; interne Gatter werden als kompaktes Subcircuit im IC gekapselt und per `compute()` simuliert.
    - Vollständige Drag&Drop- und Paletten-Unterstützung mit Kennzeichnung `[IC]`.
  - **WISH-040 (Split-Screen Inspector-Expand Docking)**:
    - `.split-screen-active #btn-inspector-expand` dockt auf `top: 68px` unterhalb der Split-Pane-Header-Leiste ab, um Überlappungen mit Select/Close-Buttons zu verhindern.
  - **WISH-041 (Frequenz-Steuerung gespiegelt, ms-Readout & Ticks-Bereinigung)**:
    - Gespiegelter Slider `#analyzer-slider-freq` im Impulsdiagramm-Header mit bidirektionaler Synchronisation zum Haupt-Takt-Slider.
    - Anzeige im Format `${val} Hz (${ms} ms)` auf beiden Slidern.
    - Bereinigung der verwirrenden Kanal-/Tick-Anzeige im Impulsdiagramm auf saubere `(X Kanäle)`.
    - Ausblenden der Controls im eingeklappten Zustand des Analyzers.
  - **WISH-042 (NOT-Gatter 40x40 Arretierung & 30px Pin-Fangbereich)**:
    - Feste Verankerung der NOT-Gatter-Dimensionen (40x40) in `rebuildPins()`, verhindert Rücksprung auf 80x40.
    - Pin-Fangbereich beim Drag&Drop von NOT/Negator auf Gatterpins zur Signalinvertierung auf 30px erweitert.
  - **WISH-043 (Kontextmenü Viewport-Clamping & Scrolling)**:
    - `max-height: calc(100vh - 24px)` und vertikales Scrollen in `.context-menu`.
    - Dynamische Randberechnung (`getBoundingClientRect`) in `showContextMenu` und `showWaypointContextMenu`.
  - **WISH-044 (Performante Signalfarb-Auswahl)**:
    - `requestAnimationFrame`-Drosselung bei fortlaufender Farbauswahl (Color Picker `input`).
    - Speicherung in `localStorage` (`saveSettings`) erst beim `change`-Event.
  - **Taster (BUTTON) Hebel-Refactor (`media_1794386632823_9d671721.jpg`)**:
    - Entfernung des störenden massiven 12x3px Rechteck-Blocks vom Taster-Hebel.
    - Schlanke, DIN EN 60617 konforme T-Stößel-Darstellung ohne Überlappungen mit dem roten Hebel oder Pin 1.
  - **Auto-Anordnen Sperrung im Classic/Java-Swing Theme (`media_1794386036260_a766cd4f.png`)**:
    - Spezifische CSS-Regeln für `[data-theme="java_swing"] .align-split.sim-locked`, um `!important`-Überschreibungen abzusichern. Caret und Button sind im Simulationsmodus unmissverständlich grau, ohne 3D-Bevel und unklickbar.

- **WISH-036 (Auto-Anordnen & Layout-Menü im Simulationsmodus strikt sperren und schließen)**:
  - **Vollständige Sperrung im Simulationsmodus**:
    - Der Split-Button `#align-split` erhält in CSS bei `.sim-locked` `pointer-events: none;` und `cursor: not-allowed;` für Container und alle Schaltflächen.
    - `updateHUDAndToolbar()` setzt explizit `#btn-auto-route.disabled = isSim` und `#btn-align-menu.disabled = isSim`.
    - Beim Umschalten auf Simulationsmodus wird ein etwaig noch geöffnetes `#align-popover` Menü sofort per `this.closeAlignMenu()` geschlossen.
    - Klicks auf den Chevron-Pfeil (`#btn-align-menu`) und Aufrufe von `open()` werden im Simulationsmodus unmittelbar ignoriert.
    - `autoAlign()` besitzt eine harte Prüfung `if (this.engine.mode !== 'edit')` und blockiert jede Neuordnung während der Simulation mit informativem Toast-Hinweis.
    - Tastenkürzel (`A` für Alles anordnen, `L` für Leitungen neu verlegen), Menüleisten-Einträge (`#menu-item-layout`, `#menu-item-reroute`) sowie die Kontextmenü-Punkte auf der Arbeitsfläche werden im Simulationsmodus unterbunden.
  - **Test-Abdeckung**: Neuer Test `[WISH-036]` in `tests/comprehensive_test_suite.js`, alle 55 Tests und alle 6 Suiten bestehen zu 100%.

- **WISH-035 (UI-Skalierung, Paletten-Vorschau, NOT-Lead-Fix & Saubere Manhattan-Wegpunktführung)**:
  - **Stufenlose UI-Skalierung (Oberflächengröße 80%–160%)**:
    - Neue Benutzer-Einstellung in den Einstellungen (`#settings-ui-scale`) und per Buttons `A-` / `A+`, um Menüs, Werkzeugleiste, Palette, Tabs, Inspector, Modale und Kontextmenüs flexibel zu skalieren.
    - Die Zeichenfläche (Canvas) behält ihre exakten Pixel- und Mauskoordinaten bei.
  - **Umschaltung der Bauteil-Palette (Beschriftung / Vorschau)**:
    - Neue Umschaltleiste in der Palette (`.palette-view-bar`): Schneller Wechsel zwischen klassischer Textbeschriftung (`labels`) und gerenderter Miniatur-Vorschau (`preview`), die jedes Gatter, jede Meldeleuchte und jedes Modul exakt wie auf dem Schaltplan darstellt.
  - **Saubere Manhattan-Wegpunktführung (Orthogonales Routing)**:
    - Fehler behoben, bei dem Leitungen mit Wegpunkten bei aktivierter Diagonalfunktion ungewollt schräg durch das Gitter gezogen wurden. Normale Leitungen bleiben strikt rechtwinklig (90° Manhattan-Knicke); diagonale Verbindungen werden nur bei explizitem Shift-Drag verwendet.
  - **NOT-Gatter Leads im kompakten 40x40-Raster**:
    - Die für 80px-Gatter gedachten 20px-Leads wurden beim kompakten 40x40 NOT-Gatter entfernt, sodass Pins und Anschlüsse exakt bündig auf dem 20px-Gitter liegen.
  - **Robuster Schutz belegter Pins**:
    - Belegte Eingangspins fangen keine Zieh-Events mehr ab und reißen niemals versehentlich ab; Klicks auf das Gatter verschieben zuverlässig die gesamte Baugruppe samt intakter Leitungen.
  - **Test-Abdeckung**: Neuer Test `[WISH-035]` in `tests/comprehensive_test_suite.js`, alle 54 Tests und alle 6 Suiten bestehen zu 100%.

- **WISH-034 (Schutz vor versehentlichem Abreißen von Gatter-Verbindungen & Automatisches Mergen offener Leitungsenden)**:
  - **Schutz vor versehentlichem Abreißen von Verbindungen**:
    - **Korpus-Klick-Priorität vor Pin-Hijacking**: Beim Anklicken oder Verschieben von Gattern (`draggingComp`) hatte der bisherige 14px-Pin-Fangradius die Klicks im Bauteilinneren abgefangen und stattdessen versehentliche Leitungs-Drags ausgelöst. Jetzt hat das Anklicken des Bauteilkorpus (mit 5px Randabstand) strikte Priorität vor Pin-Klicks.
    - **Präziser Pin-Fangradius**: Der Pin-Fangradius wurde von überdimensionierten 14px auf präzise 9px (entsprechend der doppelten visuellen Kreisgröße von 4.2px) reduziert.
    - **Schwellenwert für Leitungsabriss**: Klick-Zittern oder kurze Ziehbewegungen unter 24px (mehr als 1 Gitterzelle) brechen den Drag sofort ab, ohne bestehende Verbindungen anzurühren.
    - **Verlustfreies Lösen statt Zerstören**: Wird eine am Eingang angeschlossene Leitung bewusst $\ge 24\text{ px}$ weggezogen, wird die bisherige Leitung nicht mehr gelöscht, sondern sauber als offenes Leitungsende (`toPoint = {x, y}`) vom Pin getrennt.
  - **Automatisches Mergen zusammentreffender offener Leitungsenden (`mergeOpenWireTermini`)**:
    - Treffen zwei offene Leitungen (`toPoint` und `fromPoint`, z. B. Leitung von Schalter zu Punkt P und Leitung von Punkt P zu Lampe) an denselben Koordinaten aufeinander (bzw. werden per Drag aufeinander abgelegt), verschmelzen sie automatisch zu einer einzigen durchgehenden Verbindung.
    - Signale fließen unmittelbar durch die verschmolzene Leitung zur Lampe / zum Folgegatter.
    - Auch offene Eingangs-Abzweige (`fromPoint` an `fromPoint`) verschmelzen automatisch zu Hauptleitung und Verzweigung.
    - Nahtlose Integration beim Leitungsziehen (`finishActiveWireAtPoint`), beim Bewegen offener Enden (`draggingTerminus`) und beim Auto-Snappen (`snapOpenWiresToComponent`).
  - **Test-Abdeckung**: Neuer Test `[WISH-034]` in `tests/comprehensive_test_suite.js`, alle 53 Tests und 6 Suiten bestehen fehlerfrei.

- **WISH-033 (Leitungsbrücken bei schrägen Verbindungen aktivieren & Globale Einstellung für schräge Leitungen)**:
  - **Universelle Leitungsbrücken (Jumper Arches) für schräge Verbindungen**:
    - Das bisherige Brücken-Rendering in `drawWires` war rein auf orthogonale Kreuzungen (rein horizontales Segment über rein vertikalem Segment) beschränkt; schräge Segmente wurden vollständig ignoriert.
    - Neu implementierte 2D-Streckenkreuzungs-Mathematik mit parametrischem Schnittpunkttest ($t, u \in [8/L, 1-8/L]$), $O(1)$-AABB-Bounding-Box-Vorfilterung und strikter Prüfung elektrischer Netze (`getWireNet`).
    - Deterministische Ebenen-Hierarchie ohne flackernde Doppel-Bögen: Horizontal (Rang 3) > Diagonal (Rang 2) > Vertikal (Rang 1). Bei gleichrangigen Segmenten entscheidet die Leitungs-ID deterministisch.
    - Vektorbasiertes Kreisbogen-Rendering (`ctx.arc(cx, cy, r, theta + Math.PI, theta, false)`) orientiert den Jumper-Bogen exakt entlang des beliebigen Leitungs-Vektors $\theta = \operatorname{atan2}(dy, dx)$, sodass schräge Leitungen über vertikale, horizontale oder andere schräge Leitungen mit eleganten 5px-Bögen springen.
  - **Globale Einstellung „Schräge Leitungen erlauben“ (`allowDiagonalWires`)**:
    - Neue Benutzer-Einstellung `allowDiagonalWires` (standardmäßig `true`), die das Zeichnen und Verlegen diagonaler Leitungen global steuert.
    - Vollständig integriert in:
      - **Einstellungen-Modal** (`#settings-allow-diagonal-wires`): Checkbox mit Erklärung unter den Leitungs-Optionen.
      - **Menü „Ansicht“** (`#menu-item-toggle-diagonal`): Umschalter mit Haken-Statusanzeige und Toast-Feedback.
      - **Inspector**: Dropdown `Verlegungsart` deaktiviert die Option `Diagonal (in Einstellungen deaktiviert)`, wenn schräge Leitungen verboten sind.
      - **Kontextmenü**: Umschalten zu `Diagonal` wird ausgegraut mit Tooltip.
      - **Leitung-Ziehen (Umschalt-Taste)**: Drücken von Shift aktiviert im deaktivierten Zustand keine Diagonalführung.
      - **Automatischer Manhattan-Fallback**: Bei `allowDiagonalWires = false` routet `computeWirePath` auch bestehende diagonale Leitungen oder Wegpunkte strikt über rechtwinklige Manhattan-Knicke.
    - Dauerhafte Speicherung in `localStorage` (`logicsim_allow_diagonal_wires` & `logicsim_user_settings`) sowie Einbindung in `Standard wiederherstellen` (`btnReset`).
  - **Test-Abdeckung**: Neuer Test `[WISH-033]` in `tests/comprehensive_test_suite.js`, alle 52 Tests und 6 Suiten bestehen fehlerfrei.

- **WISH-032 (Kompaktes NOT-Gatter: 50% Breitenreduktion auf 40x40, perfekte 20px-Rasterung & platzsparendes Wire-Inlining)**:
  - **Kompakte Bauteil-Dimensionen (40x40 Pixel)**:
    - Das NOT-Gatter (`Component.prototype.initPins`) wurde von der bisherigen 80x40-Übergröße (die genauso breit war wie 2- und 3-Input-Gatter) auf kompakte **40x40 Pixel** verkleinert.
    - Dadurch nimmt der Invertierer auf dem Schaltplan genau 2x2 Rasterzellen ein (identisch mit der Meldeleuchte `LED`), wodurch Schaltungen viel aufgeräumter wirken und enge Signalpfade nicht mehr künstlich auseinandergezogen werden müssen.
  - **Exakte Pin- und Geometrie-Ausrichtung**:
    - Eingangspin `X1` bei `(0, 20)`, Ausgangspin `Y` bei `(40, 20)` – beide Pins liegen mathematisch exakt auf dem 20px-Raster.
    - Die Dreiecks-Geometrie und Inversionsblase nach DIN 40700 / ANSI sowie der IEC-Block nach DIN EN 60617 passen sich automatisch mit harmonischem Seitenverhältnis an.
  - **Flüssiges Drag & Drop & Wire-Inlining**:
    - Das Ziehen und Fallenlassen auf Leitungen (`inlineGateIntoWire`) und der Canvas zentriert das NOT-Gatter präzise mit 20px Cursor-Versatz im 20px-Raster.
  - **Test-Abdeckung**: Neuer Test `[WISH-032]` in `tests/comprehensive_test_suite.js`, alle 51 Tests und 6 Suiten bestehen fehlerfrei.

- **WISH-031 (Grundlegendes Schema der Themes überarbeiten: Kohärentes 5-Stufen Surface Elevation Modell, neutrales Schiefergrau für LOW-Signale statt Schlammgrün, optische Linsen & Radial-Illumination für Meldeleuchten)**:
  - **Neues 5-Stufen Surface Elevation System über alle 5 Themes**:
    - `L0 Canvas Background`: Modern Dark (`#10141d`), Pitch Black OLED (`#000000`), Blueprint (`#071527`), Clean Light CAD (`#f8fafc`), Classic Desktop Java Swing (`#ffffff`).
    - `L1 Module Background`: Einheitliche, zurückgesetzte IC- und Sub-Circuit-Container (`#0e131d` / `#09090b` / `#071527` / `#f1f5f9` / `#ece9d8`).
    - `L2 Gates & Chassis`: Erhabene technische Arbeitsflächen für Gatter und Bedienelemente (`#182030` / `#09090b` / `#0c233f` / `#ffffff`).
    - `L3 Display Wells & Linsen`: Tief liegende optische Wannen für 7-Segment, Zähler und Meldeleuchten (`#090d14` / `#000000` / `#030b14` / `#0f172a`).
    - `L4 Overlays & Signals`: Hochkontrastige Interaktionselemente und Leuchtsignale.
  - **Neutrales Schiefergrau für inaktive Leitungen (LOW = 0)**:
    - Beseitigung des alten, schlammig-düsteren Grüntons (`#143823`) auf inaktiven Leitungen und in den Preset-Paletten.
    - LOW-Signale werden standardmäßig in präzisem, ruhigem Schiefergrau (`#38465c` in Modern, `#52525b` in OLED, `#255994` in Blueprint, `#64748b` in Light CAD, `#555555` in Java Swing) gezeichnet. Dadurch heben sich aktive HIGH-Signale (1) mit spektakulärer Leuchtkraft vom Schaltplan ab.
    - Automatische Migration in `loadSettings`: Zuvor in `localStorage` gespeicherte alte `#143823`-Werte werden beim Laden automatisch auf `null` bereinigt, sodass bestehende Schaltungen sofort das neue Theme-Design nutzen.
  - **Meldeleuchten (LED/Lampe) nach DIN EN 60617 / IEC**:
    - **Im AUS-Zustand (0)**: Das Innere der Lampe ist keine braun-schlammige Masse mehr und das Fadenkreuz-Diagonalkreuz schreit nicht mehr mit neonfarbener Sättigung. Stattdessen bildet die unbeleuchtete Lampe eine dezente, edle Linsenwanne (`displayWellFill`) mit präziser Einfassung.
    - **Im EIN-Zustand (1)**: Vollflächige Radial-Illumination mit hellem Glanzzentrum (`#ffffff` Kern zu Sättigung), weichem Licht-Bloom (18px) und hinterleuchtetem Diagonalkreuz. Der Kontrast zwischen 0 und 1 ist nun unmittelbar und fotometrisch überzeugend.
  - **Timing-Diagramm (Analyzer) & Messpunkte (Probes)**:
    - Hintergrund und Gutter des Impulsdiagramms sind exakt auf das gewählte Theme abgestimmt (`#10141d` mit `#161d2a` Header).
    - Messpunkt-Pills (`Probes`) stellen den Pegel `0` auf Leitungen in ruhiger, gut lesbarer Schrift (`pal.textMuted`) dar, statt in unleserlichem Schlammgrün.
  - **Test-Abdeckung**: Neuer Test `[WISH-031]` in `tests/comprehensive_test_suite.js`, alle 50 Tests und 6 Suiten bestehen fehlerfrei.

- **WISH-030 (Taster (BUTTON) Hebel-Geometrie & Stößel-Refactor, Beseitigung verwirrender 256/256 Ticks Kapazitäts-Anzeige)**:
  - **Beseitigung von `256/256 Ticks`**:
    - Das Label `#analyzer-probe-count` und die Zeitachsen-Anzeigen zeigen keine verwirrende Bruch-Darstellung (`count/capacity` wie z. B. `256/256 Ticks`) mehr an. Stattdessen wird eine saubere, unmissverständliche Anzeige verwendet: z. B. `(0 Kanäle)` im Leerlauf bzw. `(1 Kanal | 256 Ticks)` während der Aufzeichnung mit dem auf 10.000 Ticks erweiterten Puffer.
    - Vollständige Synchronisierung in `I18N` mit korrekter Pluralisierung für Deutsch und Englisch.
  - **Taster (BUTTON) Hebel- & Stößel-Geometrie**:
    - Der Hebel des Tasters schwebte zuvor in der Ruhestellung bei `cy + 3` unverbunden im Raum und der Stößel überdeckte bei Betätigung mit einem roten Balken den oberen Kontakt `1`.
    - Im unbetätigten Zustand (Ruhestellung) liegt der Hebel nun präzise und sauber auf dem `0`-Kontakt (`botY = cy + 9`) auf.
    - Im betätigten Zustand verbindet der Hebel exakt mit dem `1`-Kontakt (`topY = cy - 9`).
    - Der Betätigungsstößel (DIN EN 60617 Stößel mit Betätigungstaste) ist mathematisch exakt auf der Mitte des Hebels (`midX = 46`) verankert. Dadurch gibt es einen Sicherheitsabstand von über 20 Pixeln zu den Kontaktpunkten und Beschriftungen – null Überlappungen, saubere isolierte Pfade und perfekte Schaltplan-Ästhetik.
  - **Test-Abdeckung**: Neuer Test `[WISH-030]` in `tests/comprehensive_test_suite.js`, alle 49 Tests bestehen fehlerfrei.

- **WISH-029 (Auto-Layout & Auto-Anordnen Optimierung: Recherche, Konfigurierbarkeit, CAD-Schematic-Standard, Port-Aware Sugiyama, Orthogonal Bus Routing & Spezifikation)**:
  - **Empirische Schwachstellenanalyse des Ist-Zustands (`layout_eval.js`)**:
    - Der aktuelle Auto-Layout-Algorithmus erzielt im Durchschnitt einen Beauty-Score von 77/100, versagt jedoch bei klassischen Standardbausteinen wie dem Volladdierer (`3_full_adder`: 47/100 mit 4 unnötigen Kreuzungen) und LFSR (`2_lfsr_light`: 69/100 mit 18 Knicken).
    - Ursachen: Starre 3 Presets ohne Schieberegler, fehlende Ausnutzung kommutativer Eingänge (AND/OR/XOR), Bauteilzentrierung statt Pin-to-Pin Straight-Wire Alignment und Rückkopplungen ohne dedizierte Außenbahnen.
  - **Umfassende Recherche nach Industrie-CAD-Standards**:
    - Analyse modernster EDA-Ansätze (DIN EN 60617 / IEEE Std 91/91a, *Eclipse Layout Kernel (ELK Layered)*, *KIELER Framework*, *yWorks yFiles*, *Brandes & Köpf*).
    - Festlegung des Port-Constraint-Modells (`FIXED_SIDE`, `FIXED_ORDER`, `PORT_EQUAL_CLASS`).
    - Orthogonales Bus- und Trunk-Routing über Steiner-Bäume zur Bündelung von Mehrfachabzweigen (Fan-Out).
  - **Volle Benutzer-Konfigurierbarkeit & UI-Spezifikation**:
    - Konfigurierbare Parameter: `columnSpacing` (40–240px), `rowSpacing` (20–120px), `pinStubLength` (20–80px), `layoutDirection` (`LR`, `TB`, `RL`), `alignmentMode` (`pin-exact`, `center`, `barycentric`), `commutativePinSwap` (true/false) und `feedbackChannel` (`perimeter`, `direct`).
    - 4 abgestimmte Presets: Kompakt (Eng), Standard (Lehrbuch), CAD / Großzügig (Weit), Benutzerdefiniert.
    - Vollständiges UI-Mockup für den neuen Einstellungsbereich "Auto-Layout & Leitungen" im Settings-Modal.
  - **Vollständige Spezifikations-Dokumentation**:
    - Erstellung von `docu/AUTO_LAYOUT_SPEC.md` mit detaillierter 5-Phasen-Architektur, mathematischen Formeln, Pseudocode und Benchmark-Zielvorgaben (Steigerung des Durchschnitts-Scores auf $\ge 95/100$ und des Volladdierers auf $\ge 95/100$).

- **WISH-028 (Impulsdiagramm: Doppelte Loop-Buttons beseitigt, freies Maus-Panning bis Tick 0 & Taktfrequenz-Anzeige)**:
  - **Doppelte Controls beseitigt**:
    - Der Simulations-Start/Pause-Button (`#btn-sim-start` und `#btn-analyzer-sim-start`) ändert seinen Zustand und seine Beschriftung nun strikt und ausschließlich anhand des Simulations-Status (`Start` / `Pause`), selbst wenn Loop-Klammern (`loopRange`) aktiv sind.
    - Die Schleifenwiedergabe verbleibt exklusiv beim dedizierten Button `#btn-analyzer-loop` (`Loop Play` / `Pause Loop`). Dadurch gibt es niemals zwei nebeneinanderliegende Buttons mit dem Namen „Loop Play“.
  - **Freies horizontales Maus-Panning bis Tick 0**:
    - Die Standardkapazität des `RingBuffer` wurde von 256 auf 10.000 Ticks erweitert. Selbst nach tausenden Ticks wird Tick 0 nicht mehr überschrieben oder verworfen.
    - Maus-Klick-Ziehen auf dem Wellenformbereich (`my > 22`) verschiebt die Ansicht 1:1 pixelgenau entlang der gesamten Aufzeichnung. Bei Erreichen der Ränder scrollt die Ansicht automatisch kontinuierlich weiter bis Tick 0 (`scrollRatio = 0.0`) oder zum neuesten Tick (`1.0`).
    - Klick ohne Ziehen setzt den Playhead präzise auf den anvisierten Tick.
    - Auch das Ziehen der Loop-Klammern (`[` und `]`) sowie des Playheads im Ruler-Bereich (`my <= 22`) scrollt an den Rändern automatisch dynamisch mit, sodass Klammer `In` bis zu Tick 0 gesetzt werden kann.
  - **Taktfrequenz & ms/Tick-Anzeige im Impulsdiagramm**:
    - Neues Takt-Badge `#analyzer-speed-badge` direkt neben den Simulations-Steuerelementen im Impulsdiagramm-Header (`Takt: 10 Hz (100 ms)`).
    - Dynamische Synchronisierung bei jeder Frequenzänderung im laufenden Betrieb (z. B. 20 Hz -> 50 ms).
    - Status-Text `#analyzer-playhead-info` formatiert Takt und Periodendauer einheitlich und übersichtlich am Zeilenanfang (`Takt: X Hz (Y ms) | Playhead: t = ... | Zeitrahmen: ...`).
  - **Test-Abdeckung**: Neuer Test `[WISH-028]` in `tests/comprehensive_test_suite.js`, alle 48 Tests bestehen fehlerfrei.

- **WISH-027 (Schalter-Hintergrund Kontrast, Theme-Entfernung aus Ansicht & Lampen-X Outline-Parität)**:
  - **Schalter-Hintergrund & Beseitigung des schwarzen Dreiecks**:
    - Der Bug mit mehrfach verketteten `ctx.arc()`-Aufrufen vor einem einzigen `ctx.fill()` in `SWITCH` und `BUTTON` wurde behoben. Die Terminalpunkte 1, 0 und der Drehpunkt werden nun als isolierte Kreis-Pfade gezeichnet, wodurch kein fälschlich gefülltes schwarzes Dreieck mehr das Modul überdeckt.
    - Das Chassis von `SWITCH`, `BUTTON`, `CLOCK` und `CONST` verwendet nun `pal.gateFill || pal.chassisFill` (reines Weiß `#ffffff` in Java Swing und Light CAD), wodurch ein perfekter Kontrast zum LOW-Signalpegel (wie z. B. Bernstein `#3d280e` oder dunklem Grün) gewährleistet ist.
  - **Theme-Einstellung aus Menü „Ansicht“ entfernt**:
    - Der Abschnitt „Design / Theme“ mit den 5 Theme-Schaltern wurde aus dem Menü `Ansicht` (`#mdropdown-view`) entfernt. Die Theme-Auswahl bleibt übersichtlich in den allgemeinen `Einstellungen` (`#logic-settings-modal`) erhalten.
  - **Lampen-X in exakter Outline-Farbe**:
    - In `drawLampComponent` und `drawComponentInterior` übernimmt das Diagonalkreuz (`X`) im Inneren der Lampe (LED) nun exakt dieselbe Farbe wie die Außenkontur (`outlineColor` / `cObj.border`) – sowohl im Ruhezustand (z. B. sattes Gelb `#ffc400`) als auch im aktiven Leuchtzustand.

- **WISH-026 (Auto-Snap offener Leitungen, vereinte NOT-Palette, Pin-Invertierung & Wire-Inlining)**:
  - **Auto-Snap offener Leitungen an neue/gepastete Module**:
    - Neue Methode `Circuit.prototype.snapOpenWiresToComponent(comp, snapRadius = 24)` und `App.prototype.snapOpenWiresToComponent`.
    - Beim Drag & Drop aus der Palette, beim Einfügen per Tastaturkürzel (Strg+V / `pasteClipboard`), beim Duplizieren der Auswahl (`duplicateSelection`) und beim Duplizieren per Kontextmenü („Bauteil duplizieren“) werden alle im Fangradius befindlichen offenen Leitungs-Enden (`w.toPoint` an Eingangs-Pins) und offenen Leitungs-Starts (`w.fromPoint` an Ausgangs-Pins) automatisch sauber angeschlossen.
    - Leitungs-Wegpunkte werden nach dem Einrasten begradigt (`cleanWireWaypoints`) und Signalpegel sofort synchronisiert (`syncImmediateWireLevels`). Toast-Rückmeldung bei erfolgreichem Einrasten.
  - **Palette auf ein einziges NOT vereinheitlicht**:
    - Redundanter Eintrag `NEGATOR` aus der Palette entfernt; nur noch ein einziges `NOT`-Element vorhanden.
    - Drag & Drop des NOT-Gatters unterstützt 3 intuitive Anwendungsfälle:
      1. **Drop auf Pin eines beliebigen Moduls**: Invertiert den Pin direkt (Eingangs-Invertierung `invertedInputs[i]` oder Ausgangs-Invertierung `invertedOutput`).
      2. **Drop auf eine bestehende Leitung**: `circuit.inlineGateIntoWire(wire, 'NOT', x, y)` trennt die Leitung automatisch auf und schaltet das NOT-Gatter inline dazwischen (Signalquelle speist NOT-Eingang, NOT-Ausgang speist das ursprüngliche Ziel).
      3. **Drop auf freie Arbeitsfläche**: Platziert ein normales NOT-Gatter und rastet offene Leitungen in der Nähe automatisch ein.
  - **Pin-Invertierung (`○`) auf ALLEN Modulen (Gates & IC-Module)**:
    - `Component.prototype.getEffectiveInputValue(idx)` vereinheitlicht das Auslesen von invertierten Eingängen über alle Modultypen (Full Adder, Multiplexer, Decoder, BCD-Decoder, 4-Bit Counter, Shift Register, D-FF, JK-FF, T-FF, SR-Latch, LED, 7-Segment).
    - `CanvasRenderer.prototype.drawComponentPins` zeichnet gestochen scharfe Negations-Blasen (`○`, Radius 3.2px) an den Eingängen und Ausgängen aller Nicht-Gatter-Module.
    - Kontextmenü und Alt-Klick unterstützen Pin-Invertierung nun für sämtliche Bauteile mit Ein- oder Ausgängen.
  - **GUI-Kontrast im Kontextmenü gehärtet**:
    - Bulletproof CSS-Regeln für `.ctx-item` und Kindelemente (`.ctx-item *`) im Java Swing- und Light CAD-Design, sodass Text und Icons bei Hover und Normalzustand stets maximalen Kontrast aufweisen.

- **WISH-025 (Taktfrequenz im laufenden Betrieb & Impulsdiagramm-Klammern)**:
  - **Taktfrequenz im laufenden Betrieb**:
    - Der Takt-Slider (`#slider-freq`) lässt sich während einer laufenden Schaltungssimulation flüssig und direkt per Maus oder Mausrad verstellen.
    - `SimulationEngine.setFrequency` skaliert den `accumulator` proportional zum neuen Taktintervall (`1000 / frequency`), sodass keine plötzlichen Tick-Staus (Burst) oder Hänger beim Verstellen entstehen.
    - Beseitigung der störenden `attachSliderHoldRepeat`-Überlagerung auf dem nativen Range-Input, wodurch der Slider ohne Ruckeln auf Eingaben reagiert.
  - **Klammern im Impulsdiagramm (`[` In und `]` Out)**:
    - Verankerung an absoluten Tick-Nummern (`inTick`, `outTick`) mit binärer Suche (`getOffsetForTick`), sodass die Klammern beim Eintreffen neuer Simulations-Ticks exakt an ihrer Position im Signalverlauf stehen bleiben und nicht mehr wegrutschen.
    - Setzen von `[ In` und `] Out` während der laufenden Simulation setzt den Marker präzise an den aktuellen Live-Tick (statt fehlerhaft auf 0).
    - Fensterweites, flüssiges Ziehen der Klammern (`activeBracketDrag`) über die gesamte Canvas- und Window-Fläche mit 8px Fangradius.
    - **Dynamische Synchronisierung mit der Taktfrequenz**:
      - Ändern der Taktfrequenz aktualisiert live die Millisekunden-Dauer der Klammern im Diagramm-Header: `[ Klammern: t = A..B (ΔT Ticks | X ms @ Y Hz) ]`.
      - Bei aktivem Loop-Playback wird die Abspielgeschwindigkeit (`loopInterval`) sofort auf die neue Taktfrequenz (`1000 / frequency` ms) angepasst.
  - **Test-Abdeckung**: Neuer Test `[WISH-025]` in `tests/comprehensive_test_suite.js`, alle 45 Tests bestehen fehlerfrei.

- **WISH-024 (Impulsdiagramm: Auto-Skalierung & blauen Balken entfernen, Zeitstrahl-Panning & Playback-Controls)**:
  - **Blauen Balken entfernt**: Der 3px hohe blaue Navigator-Balken (`ctx.fillRect(barX, 0, barW, 3)`) am oberen Rand des Impulsdiagramms wurde vollständig entfernt.
  - **Auto-Skalierung entfernt**: Beim Ziehen des Playheads im Zeitstrahl verändert vertikales Bewegen der Maus nicht mehr den Zoomfaktor (`pixelsPerTick` bleibt fest auf dem eingestellten Wert).
  - **Flüssiges Bewegen entlang des Zeitstrahls**:
    - Der Playhead lässt sich durch Klicken und horizontales Ziehen flüssig und präzise entlang der Ticks bewegen.
    - Freies horizontales Pannen des Zeitstrahls mit mittlerer Maustaste (Mausrad-Klick) oder Shift+Klick/Drag.
    - Mausrad und Trackpad scrollen die Zeitachse flüssig horizontal (`deltaX`/`deltaY`).
  - **Simulations-Controls direkt im Impulsdiagramm**:
    - `-1 Tick` (`#btn-analyzer-sim-step-back`), `Start / Pause` (`#btn-analyzer-sim-start`) und `+1 Tick` (`#btn-analyzer-sim-step`) sind im `#analyzer-header` integriert.
    - Volle Synchronisierung mit der oberen Haupt-Toolbar (Icons, Texte, Aktiv-/Pause-Zustände, Deaktivierung im Edit-Modus).
    - `attachHoldRepeat` für schnellen Vor-/Rücklauf bei gedrückter Maustaste.
  - **Test-Abdeckung**: Neuer Test `[WISH-024]` in `tests/comprehensive_test_suite.js`, alle 44 Tests bestehen fehlerfrei.

- **WISH-023 (Eckpunkt-Kontextmenü: Ganze Leitung löschen & Begradigen)**:
  - **Umfassende Löschoptionen im Eckpunkt-Kontextmenü**:
    - Beim Rechtsklick auf einen Eckpunkt bietet das Kontextmenü nun sowohl `Diesen Eckpunkt löschen` als auch `Ganze Leitung löschen`.
    - `Ganze Leitung löschen` entfernt die komplette Leitung aus dem Schaltplan, trennt alle verbundenen Signale und Messpunkte, bereinigt die Auswahl und vermerkt die Aktion im Undo/Redo-Verlauf.
    - Zusätzliche Optionen zum schnellen `Begradigen` (Entfernen überflüssiger Knicke) und `Neu verlegen (Auto)`.
    - Vollständige zweisprachige Lokalisierung (Deutsch/Englisch) in `I18N_PHRASES_EN`.

- **WISH-022 (Offene Leitungs-Enden verschieben & interaktiv verbinden)**:
  - **Interaktives Greifen & Verschieben von offenen Leitungs-Enden**:
    - `CanvasRenderer.findOpenTerminusAt(x, y)` erkennt offene Endpunkte (`toPoint` und freie `fromPoint`) im Fangradius (12px), bevorzugt die aktuell ausgewählte Leitung.
    - Freie Enden werden im Edit-Modus mit einem interaktiven Cyan-Ring (`r = 6.5px`) hervorgehoben und erhalten beim Hovern den `grab`-Cursor.
    - Beim Ziehen (`mousedown` + Drag) wechselt der Cursor zu `grabbing`, und ein leuchtender Halo-Ring (`r = 8px`) folgt der Maus unter Einhaltung des Rasters (`GRID_SIZE = 20`) und der Arbeitsflächen-Grenzen `[-5000, 5000]`.
    - Leitungs-Polylinie und Wegpunkte aktualisieren sich in Echtzeit bei jeder Mausbewegung.
  - **Automatisches Verbinden beim Ablegen auf Bauteil-Pins (Snap & Connect)**:
    - Wird das offene Ende über einem gültigen Bauteil-Pin losgelassen (`mouseup`), wird die Leitung automatisch an den Pin angeschlossen (`toCompId = pin.compId`, `toPin = pin.pinIndex`, `toPoint = null`).
    - Wegpunkte werden automatisch begradigt (`cleanWireWaypoints`) und Signalpegel sofort synchronisiert.
    - Änderung wird in der Historie (Undo/Redo) protokolliert.
  - **Kontextmenü & Inspector**:
    - Rechtsklick auf ein offenes Leitungsende öffnet sofort das Leitungs-Kontextmenü zur Inspektion, Pegelanzeige und Begradigung.

- **WISH-021 (Individuelle HIGH & LOW Signalfarben, abgestimmte Presets & flüssiger Colorpicker)**:
  - **Beide Signalpegel (HIGH & LOW) konfigurierbar**:
    - Signalfarben unterstützen nun sowohl den HIGH-Zustand (1) als auch den LOW-Zustand (0) über `CanvasRenderer` (`highSignalColor`, `lowSignalColor`), `LogicSimApp` und CSS-Variablen (`--wire-high`, `--wire-low`).
    - Leitungen, Pin-Kreise, Leitungs-Endpunkte und Messpunkte visualisieren den LOW-Pegel mit der eingestellten LOW-Farbe (mit Rückfall auf das gewählte Theme).
  - **Verbesserte Presets mit Signalpaaren**:
    - 8 sorgfältig abgestimmte Signalpaare (HIGH/LOW) mit Leuchteffekten: Cyber Grün (`#00ff66`/`#143823`), Cyber Cyan (`#00e5ff`/`#0e2a3e`), Bernstein (`#ffb300`/`#3d280e`), Alarm Rot (`#ff1744`/`#3f1015`), Synthwave (`#e040fb`/`#2e123d`), Blueprint (`#38bdf8`/`#132c4a`), Monokai Weiß (`#ffffff`/`#334155`), Klassisch TTL (`#00e676`/`#475569`).
    - Preset-Buttons zeigen Name und ein Doppel-Signal-Badge (HIGH-Dot mit Aura + Leitungsstrecke + LOW-Dot) mit aktiver Kontur.
  - **Live Wire Preview Bar**:
    - Dynamische Echtzeit-Vorschau im Einstellungs-Dialog visualisiert den HIGH-Draht (mit Glow) und den LOW-Draht nebeneinander.
  - **Flüssiger Custom-Colorpicker mit Live-Synchronisation**:
    - Reaktives Dual-Picker-Panel für HIGH (Pegel 1) und LOW (Pegel 0) mit nativer Farbauswahl und synchronisierten Hexadezimal-Eingabefeldern.
    - Reagiert direkt auf `input`-Events beim Ziehen im Farbdialog für 60fps-Echtzeit-Updates der Arbeitsfläche und Vorschau.
    - Schnelltaste zum Zurücksetzen auf Standardwerte (`#00ff66` / `#143823`).
  - **Persistenz & i18n**:
    - Beide Signalfarben werden in `logicsim_user_settings` im `localStorage` gespeichert und beim Laden zuverlässig wiederhergestellt.
    - Vollständige zweisprachige Lokalisierung (Deutsch/Englisch) in `I18N` und `I18N_PHRASES_EN`.

- **WISH-017, WISH-018, WISH-019, WISH-020**:
  - **WISH-017 (Complete English Support)**:
    - Alle verbliebenen Texte in Einstellungen, Tastenkürzel-Hilfe, Wahrheitstabelle, Boolescher Schaltalgebra, Koordinaten-Popover und Kontextmenüs vollständig zweisprachig (Deutsch und Englisch) erfasst.
    - Phrase-Dictionary `I18N_PHRASES_EN` und Wörterbücher `I18N.dicts.de` / `I18N.dicts.en` lückenlos synchronisiert.
    - Umschaltung der Sprache aktualisiert sofort alle DOM-Elemente, Inspector-Titel und Statusmeldungen.
  - **WISH-018 (GUI-Kontraste & Kontextmenü)**:
    - Behebung des Kontrastfehlers aus Screenshot 1: Im Java Swing-Design wurde Hover-Text weiß auf hellem Grund gezeichnet.
    - High-Contrast-Hover-Regeln hinzugefügt: Java Swing nutzt nun stilechtes Windows-95/Swing-Menüblau (`#0a246a`) mit gestochen scharfem Weiß; Light CAD nutzt sanftes Blau `#e0f2fe` mit `#0284c7`.
    - Basis-CSS von hartkodiertem Weiß auf themenadaptive Variablen umgestellt.
  - **WISH-019 (Saubere Pin-Labels)**:
    - Überlappende Beschriftungen aus Screenshot 2 behoben: Redundante `OUT`- und `IN`-Texte bei Schaltern, Tastern, Taktgebern, Konstanten und Lampen entfernt.
    - Pins und Leber/Symbole werden frei und sauber ohne Textüberlagerung dargestellt.
    - Komplexe ICs (Flip-Flops, Zähler, Addierer, Decoder) behalten ihre Pinbezeichnungen mit verbessertem Padding und `600 9px monospace`-Typografie.
  - **WISH-020 (Lampen als reiner Kreis mit X & sattere Farben)**:
    - Lampen (LED) werden nun exakt wie im elektrotechnischen Standard DIN EN 60617 als reines Kreissymbol mit Diagonalkreuz dargestellt (kein störender rechteckiger Kasten mehr).
    - Zuleitung verbindet den linken Pin direkt bündig mit dem Lampenkreis; Auswahl zeigt eine zentrierte leuchtende Cyan-Aura.
    - Leuchtfarben gesättigt und intensiviert: Neon-Grün (`#00ff66`), Signal-Rot (`#ff1744`), Sonnengelb (`#ffee00`), Cyan-Blau (`#00b4ff`) mit sattem Kontrast auch im ausgeschalteten Zustand.

- **WISH-016**:
  - Farbkonzept und Kontraste über alle 5 Themes (`modern`, `pitch_black`, `java_swing`, `blueprint`, `light_cad`) vereinheitlicht:
  - `getThemePalette()` um design-spezifische Tokens erweitert (`moduleFill`, `moduleStroke`, `moduleTitle`, `moduleText`, `moduleSub`, `displayWellFill`, `displayWellStroke`, `segOff`, `pinFill`, `pinStroke`, `gridCrosshair`, `gridBorder`, `gridText`).
  - Hartkodierte dunkle Kästen und kontrastarme Texte in Modulen (`BCD_DEC`, `COUNTER`, `SHIFT_REG`, `SR_FF`, `D_FF`, `JK_FF`, `T_FF`, `D_LATCH`, `SEVEN_SEG`, `HEX_DISPLAY`, `SWITCH`, `BUTTON`, `PROBE`) durch themenadaptive Farbwerte ersetzt.
  - Helle Designs (`java_swing`, `light_cad`) besitzen nun klare Konturen und dunkle, lesbare Beschriftungen ohne unpassende schwarze Kästen; Java Swing hat stilechtes Windows-95/Workbench-Styling (weißes Inset-Feld, marineblaue Titel `#000080`, 0px Ecken).
  - Reines OLED-Design (`pitch_black`) konsequent ohne Glow mit `#000000` Gehäuse- und Modulfüllung.
  - Fehlende CSS-Variablen (`--bg-canvas`, `--bg-surface`, `--accent-cyan`, `--accent-amber`, `--accent-red`, `--accent-green`) in allen Theme-Selektoren ergänzt.
  - Menü-Popups (`.app-dropdown-menu`, `.context-menu`) und Eingabefelder (`.synth-input-area`, Wahrheitstabellen-Formelpreview) auf Theme-Variablen umgestellt, sodass in hellen Themes keine weißen Texte auf weißem Grund entstehen.
  - Impulsdiagramm (`LogicAnalyzerRenderer`) optisch an alle 5 Themes angepasst (Kanal-Gutter, Zeilentrennlinien, Taktunterteilungen und Textfarben).

- **WISH-014 & WISH-010**:
  - Spielfeldgrenzen auf `[-5000, 5000]` in X und Y angepasst (10.000 × 10.000 px Arbeitsfläche, Ursprung im Zentrum).
  - Doppelklick-Editor ganz unten links in der Statusleiste mit Bereich `-5000` bis `+5000 px`.
  - Ansicht startet zentriert bei `(0, 0)`.
  - Raster visualisiert Ursprung `0, 0 px (Zentrum)`, Achsenkreuz und Randkoordinaten `-5000, -5000 px` und `5000, 5000 px`.
  - Panning und Bauteilverschiebungen stoppen verlässlich an den Feldgrenzen.
- **WISH-015**:
  - Impulsdiagramm Playhead-Scrubbing im Stil von Adobe Premiere Pro implementiert:
  - Automatisches Scrollen (Edge Auto-Scroll) des sichtbaren Zeitfensters beim Bewegen des Playheads gegen die Ränder.
  - Dynamisches Skalieren/Zoomen des Zeitrahmens (`pixelsPerTick`) beim vertikalen Ziehen in der Zeitachse (Time Ruler).
  - Time-Navigator-Balken oben in der Kopfzeile des Impulsdiagramms, der den aktuell angezeigten Zeitrahmen visualisiert.
  - Erweiterte Playhead-Info zeigt aktuellen Tick und genauen sichtbaren Zeitrahmen an (`Zeitrahmen: t_start..t_end`).
  - Mausrad über der Zeitachse zoomt direkt in den Zeitrahmen hinein/heraus.
- **WISH-011**:
  - Norm-Eintrag aus der oberen Menüleiste und Norm-Badge aus der Toolbar entfernt.
- **WISH-012**:
  - Die 8 Buttons und der Titel „Auswahl ausrichten“ aus dem Layout-Panel entfernt.
- **WISH-013**:
  - Ungewolltes Starten neuer Leitungen beim Ziehen mit gedrückter linker Maustaste auf Leitungen entfernt.
  - Leitungsauswahl ist nun sauber und störungsfrei; Abzweigungen erfolgen gezielt über das Rechtsklick-Menü.

- **WISH-001**: 
  - Eliminated external worktrees.
  - Created the legacy `alpha` (integration) and `beta` (staging) branches.
  - Tagged `main` as `v1.0.0-stable`.
  - Added `WISHLIST.md` tracker.
  - Superseded by WISH-045: `alpha` was migrated to `dev`, and the legacy `alpha`/`beta` tiers were retired.
- **WISH-008**:
  - Removed 370+ verbose and redundant inline and HTML comments across `index.html`.
  - Streamlined code structure and improved overall readability and file size.
  - Preserved 100% test pass rate (30/30 comprehensive tests, security audit, benchmarks, stress tests).
- **WISH-003**:
  - Implemented complete internationalization engine (`I18N`) supporting German (`de`) and English (`en`).
  - Added comprehensive translation dictionaries covering Menubar, Toolbar, Component Palette categories and items, Inspector labels, Status Bar hints, and Settings dialogs.
  - Added language switcher under `Ansicht` (View) -> `Sprache / Language` (DE/EN checkmarks) and in `Einstellungen` (Settings) modal.
  - Added dynamic `data-i18n`, `data-i18n-title`, and `data-i18n-placeholder` binding system that updates all UI text reactively upon language switch without needing a page reload.
  - Added automatic browser language detection fallback and `localStorage` persistence (`logicsim_language`).
  - Polished SVG vector icons across all gates and toolbar buttons for clean presentation.
- **WISH-002**:
  - Streamlined primary toolbar to a fixed 38px non-wrapping height with clean button grouping and compact desktop padding.
  - Modernized theme palette to professional neutral dark CAD tones (`#1e1e1e` canvas, `#252526` panels, `#2d2d30` elevated/hover, `#333333` borders) matching desktop standards like Photoshop, Paint.NET, and VS Code.
  - Reworked Document Tabs (`.tabs-bar`): browser/IDE-style soft rounded tabs with seamless canvas integration for the active tab, clear dirty status indicator, and minimalist `+` new tab icon.
  - Refined Left Sidebar (Toolbox / Component Palette): 220px compact width, native Windows/Explorer-style search box, and 32px height component cards with smooth instant hover feedback (eliminating disruptive jump/scale animations).
  - Modernized Bottom Status Bar (`#statusbar`): Explorer/Paint.NET style with clear segmented dividers, mode indicator, component/wire counters, zoom percentage, and precise cursor coordinates (`X: ... px, Y: ... px`).
  - Added custom sleek 7px dark scrollbars across the entire application.
- **Wire Crossing Bridges Restoration**:
  - Restored original crossing jumper arches (enabled by default as in `11dfd45`).
- **WISH-004**:
  - Implemented strict orthogonal segment dragging: dragging any segment (first from pin, middle, or last into pin) preserves 90° bends and automatically introduces clean 20px orthogonal pin stubs rather than diagonally slanting wires.
  - Added automatic collinear and redundant bend pruning (`cleanWireWaypoints`) on mouseup so wires snap into straight lines when bends are eliminated.
  - Added multi-wire channel deconfliction (`deconflictWireChannels`) in `autoRouteAllWires`: assigns distinct non-overlapping grid channels (multiples of 20px) to parallel wires sharing routing columns.
  - Fixed `addWaypointToWire` to work safely with terminus-free floating wires and branched wires without requiring components on both ends.
  - Unlocked the native Wire Context Menu on right-click (removing the legacy Shift-only requirement) and added "Überflüssige Knicke entfernen (Begradigen)" and "Wegpunkte zurücksetzen (Auto)" to both context menu and Inspector.
- **WISH-005**:
  - Implemented `attachSliderHoldRepeat` for smooth press-and-hold drag interactions.
  - Enhanced range slider CSS hit targets (18px area, 4px track, dynamic thumb scaling).
- **WISH-006**:
  - Added press-and-drag LMB detection on existing wires to pull out a new branch wire directly.
- **WISH-007**:
  - Added support for open-ended/floating connections terminating on the canvas grid without needing a target module.
  - Added clean visual terminal pad markers for floating/unconnected wire endpoints.
- **WISH-009**:
  - Global Gate Delay: Added `circuit.globalGateDelay` (1–20 ticks, default 1) with settings modal slider and JSON persistence.
  - Toggle Gate Delay Display: Added toggle setting and view menu item to display `Δt <delay>` under gates, set to **OFF by default** (`showGateDelay = false`).
  - Realistic Gate Transitions ("wie im echten Leben"): Implemented physical inertial gate delay model — gate output maintains its prior state until the propagation delay completes; input pulses shorter than the delay are filtered out; interactive switches/buttons in live SIM mode update wire levels without instantaneously snapping downstream gate outputs.
