# Prompt Log

This file is the chronological log of user prompts for the **AI Logic Simulator**. It lets every contributor trace requirements, decisions, and follow-up work across sessions and team members.

## Logging Rules

- Append new entries at the bottom; never rewrite or delete past entries.
- Record the prompt verbatim, together with the date, author, branch, and related WISH/issue ID.
- Reference the resulting commit or pull request when available.
- Keep secrets, credentials, and personal data out of this log.
- Older pre-repository prompt notes are preserved in `docu/docu.txt`; all new prompts are logged here.

---

## 2026-11-12 — Branch model migration, prompt log, commit convention

- **Author:** nicode
- **Branch:** `chore/branch-model-main-dev`
- **Related:** WISH-045
- **Prompt:**

> please stick to all md files and do what they say. Also keep log of the propmts I ve sent you and add them to /docu. This is a multi person project so we will use industry standards. Currently we have main alpha beta branch. Please migrate this to only main and dev branch. Dev contains any thing dev and main is the production. After that we have to create feature branches. Add tghis to md file. Please use commits like that: industry style commit messages + Co-authored-by: opencode-agent[bot] <156322137+opencode-agent[bot]@users.noreply.github.com>

---

## 2026-11-12 — Migration status check

- **Author:** nicode
- **Branch:** `dev`
- **Related:** WISH-045
- **Prompt:**

> What did we do so far?

---

## 2026-11-12 — Continue migration and verification

- **Author:** nicode
- **Branch:** `dev`
- **Related:** WISH-045
- **Prompt:**

> Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.

---

## 2026-11-12 — Fix WISH-017 CI failure

- **Author:** nicode
- **Branch:** `fix/wish-017-language-state`
- **Related:** WISH-017
- **Prompt (CI log excerpt):**

> fix the tests etc
>
> [FAIL] [WISH-017] Complete English language support and phrase dictionary parity: Translation for "Interaktion & Bedienung:" must not be identical to German source: got "Interaktion & Bedienung:": Expected true, got false
> Error: Process completed with exit code 1.

---

## 2026-11-12 — Create AGENTS.md

- **Author:** nicode
- **Branch:** `docs/agents-md`
- **Related:** Repository documentation
- **Prompt:**

> write an AGENTS.MD file covering up everything you know and think about this project

---

## 2026-11-12 — Palette sperren, Kamera-Auto-Pan, Branch-/Docs-Regeln

- **Author:** Leegende
- **Branch:** `fix/palette-sim-lock`, `feat/drag-autopan`, `docs/changelog-wishlist-catchup`
- **Related:** WISH-046, WISH-047, WISH-048
- **Prompt:**

> die opcacity von modulen ist jetzt 100% ich wil ldas es null ist und man auch nichts ändern kann im simulationsmodus bzw. vielleicht exited man den simulationsmodus bzw. pausiert die abläufe
> wenn ich module selected habe und verschiebe mache das die kamera mit folgt unf man das so verschieben kann
> gibt es einen weg die merges zu verstecken und außerdem löschst du die alten branches nicht. Außerdem passe die contribution.md file nochmal so an das auch ein changelog aufgeschrieben wird mit fix und feature ähnlich wie bei der wishlist und schreibe auch rein das man diese wishlist bzw. offene requests noch fixed
> kannst du bitte alpha in dev mergen
> Wir haben jetzt nochmal die contribution, agents und changelogs angepasst. Bitte befolge jetzt genau so wie es dort steht und arbeite mit pull requests!!!!

---

## 2026-11-14 — Projekt-Workflow-Regel (`/learn`), Kompakt-Auto-Layout & Theme-/Toast-Farbbalance

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-049, WISH-050
- **Prompt:**

> gibt es eine möglichkeit bei gemini sachen als artifacts reinzuladen bzw. memory zu enablen von früheren gesprächen bzw. weißt du jetzt was du das letzte mal gemacht hast und das du dich an alle .mds halten sollst?
> /learn
> manchmal ist das anordnen noch nicht so gut und beim zweiten bild so soll es bei kompakt aussehen !
> das toast und manche farben sind nicht ganz richtig gebalanced auf das theme. Pushe die changes in den fabian branch

---

## 2026-11-14 — Kompakt-Mindestabstand (1 Grid-Zelle), editierbare Pin-Beschriftungen & Modul-Vorschau-Fixes

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-049, WISH-051, WISH-052
- **Prompt:**

> mache das wenigstens noch ein gap ist. Zudem will ich das man die inputs und output beschriftung sämtlicher module ändern kann und wenn ich bei der bauteil selection auf vorschau gehe und zurück buggt das rum. MAche zudem die vorschau der module schärfer kontrastreicher und größer!

---

## 2026-11-14 — Taster-Stabilität beim Klicken/Halten & Live-Auswahlrechteck

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-053, WISH-054
- **Prompt:**

> wenn ich den taster aktiviere verschiebt sich die schaltung. Adde zudem das module schon während der bewegung des selectionsvierecks selected werden

---

## 2026-11-16 — Verzögerung in Mehrfachauswahl, Edit-Modus-Propagation & Hz-basierte Zeitanzeige

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-055
- **Prompt:**

> mache das man die globale verzögerung von bauteilen bei der selektion einstellen kann und das man die verzögerung auch schon beim edit modus merkt. rechne bei der verzögerung einfach schon mit den momentanen hz wert
> entferne den global anwenden button und mache es lieber bei dem module drag and drop
> kannst du bitte das modulspezifisch machen

---

## 2026-11-16 — Ausgangs-Invertierung bei sequenziellen Modulen, NOT-Anschlussstäbe & LED-Einrasten

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-056
- **Prompt:**

> teilweise sind die invertierung von ausgängen von modulen immernoch fehlerhaft und so bauelemente wie not haben immernoch keine eingangs und ausgangstäbe und leds werden teilweise immernoch nicht richtig drangesteckt

---

## 2026-11-16 — Sofort-Verzögerung (0 ms)

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-057
- **Prompt:**

> füge noch hinzu das man sofort einstellen kann also 0 ms verzögerung

---

## 2026-11-16 — Live-Bauteilvorschau am Cursor beim Palette-Drag & Drop

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-058
- **Prompt:**

> kannst du es hinzufügen wenn man ein modul vom drag in drop in den arbeitsspace schiebt das beim cursor das module verschoben wird

---

## 2026-11-16 — Positionierung der Eingangs-/Ausgangsinvertierung am Modulrand

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-059
- **Prompt:**

> fixe das die eingangsinvertiertung richtig beim modul geplaced ist

---

## 2026-11-16 — Java-Swing Slider-Offset-Fix & gespeicherte Verzögerung im Dropdown

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-060
- **Prompt:**

> fixe diesen offset hier und füge beim drop down das man die gespeicherte verzögerung der zeit siehet
> füge das ghost module auch schon ein wenn man über andern guis ist

---

## 2026-11-16 — DIN-Normen aus Arbeitsflächen-Kontextmenü entfernen & schräge Leitungen beim Anordnen

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-061
- **Prompt:**

> entferne das man die din normen beim rechts klicken auf die arbeitsfläche ist
> Füge hinzu das wenn man schräge verbindungen zulässt das bei anordnung auch schräge verbindungnen verwendet werden
> beim hovern wird immernoch der beige button auch mitbewegt

---

## 2026-11-16 — Schräge Leitungen gezielt bei Optimalfällen (RS-Flip-Flops) & Eckpunkt-Handle-Fix

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-061, WISH-062
- **Prompt:**

> ich will nicht wenn schräge verbindungen aktiviert sind das nur schräge verbindungen verwendet werden sondern z.b. wenn sie optimal sind z.b. bei rs-flip flops
> die eckpunkte buggen immernoch rum

---

## 2026-11-16 — Flüssiges 60/144fps Palette-Dragging ohne HTML5-DnD-Lag

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-058
- **Prompt:**

> das draggen des ghost modules laggt komplett und ist überhaupt nicht flüssig

---

## 2026-11-16 — Taktgenerator: HIGH- und LOW-Phase getrennt einstellbar

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-063
- **Prompt:**

> füge hinzu das man beim taktgenerator die ticks der high und low phase einstellen kann

---

## 2026-11-16 — Kompakte rechtsbündige Verzögerungsanzeige im Palette-Dropdown

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-060
- **Prompt:**

> mache das einfach nur die verzögerungszahl da steht unzwar rechtsbündig

---

## 2026-11-16 — Kanäle im Impulsdiagramm nach oben und unten verschieben

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-064
- **Prompt:**

> mache das ich die kanäle im impulsdiagramm nach oben und unten verschieben kann

---

## 2026-11-16 — Fix: NOT-/Gatter-Größe bleibt bei invertiertem Eingang erhalten

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-065
- **Prompt:**

> wenn ich das not gate den eingang nochmal invertiere dann wird das kleiner

---

## 2026-11-16 — Fix: Globale Verzögerung `0` gilt durchgängig ohne Rest-Delay

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-066
- **Prompt:**

> ich hab obwohl ich die verzögerung auf 0 gesetzt hab trotzdme delay

---

## 2026-11-17 — Mehrfachauswahl: Roter Lösch-Button & Entfernen von Vertikal/Horizontal-Verteilen

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-067
- **Prompt:**

> kannst du bitte das mehrfachauswahlfenster bearbeiten. Erstmal will ich das der Auswahl löschen button nen roten hintergrund bekommt. Zudem sollst du das veritkal und horizontal anordnen generell löschen im programm

---

## 2026-11-17 — Inspector-Overflow bei `Verlegungsart` & direktes Inline-Umbenennen von Messpunkten

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-068
- **Prompt:**

> da gibt es einen overflow und mache es auch so wenn ich auf ein text button von einem messpunkt clicke das ich den namen direkt anpassen kann

---

## 2026-11-17 — Kontrastreiche Leitungs-Auswahlkreise & Zentrierung in Auswahlfenstern

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-069
- **Prompt:**

> wenn ich eine neue verbindung mache dann ist der auswahlkreis vom letzten punkt wei und es fehlt kontrast. auch in sämtlichen auswahlfenstern sind die sachen nicht zentriert und generell nicht schön. Fixe das

---

## 2026-11-17 — Alle Verbindungen bei Klick vor einer Gabelung auswählen

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-070
- **Prompt:**

> wenn ich vor eine gabelung klicke dann will ich das alle verbindungen bei der gabelung ausgewählt werden.

---

## 2026-11-17 — Leitungs-Gabelungen nativ als Verzweigung speichern (keine überlappenden Stammleitungen)

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-071
- **Prompt:**

> wenn ich an ein ende klicke dann überlappt teilweise immernoch die anderen sachen. ich will generell das du verbindung implementierst das ein gabelung gespeichert werden das ist doch optimierter?

---

## 2026-11-17 — Roter Lösch-Button im Einzelauswahl-Kontextmenü & Pin-Kreise an Modulen entfernen

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-072
- **Prompt:**

> ich will das beim selectionsmenu der bauteil löschen button roten hintergrund hat
> entferne bei modulen den kreis das man es visuell besser sieht

---

## 2026-11-17 — Verschiebbare Gabelungspunkte, exakte Zweigauswahl & Theme-Karten-Kontrast (Java Swing / Clean Light)

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-073
- **Prompt:**

> man kann nicht die verbindungspunkte (gabelungen) bewegen. fixe das. wenn ich an untere kette klicke wir die verbindungen vor der gabelung auch selektiert
> bei java swing ist der kontrast der name des anderen themes immernoch falsch

---

## 2026-11-17 — Commit und Push der Änderungen auf Branch `fabian`

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-067, WISH-068, WISH-069, WISH-070, WISH-071, WISH-072, WISH-073
- **Prompt:**

> pushe das

---

## 2026-11-17 — Konfigurierbare Verzögerung für alle Module & Sequenzbausteine

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-074
- **Prompt:**

> momentan haben module und sonstige bauteile immernoch keine verzögerung. Wie kann ich das ändern? (Antwort + Umsetzungsbestätigung: „ja“)

---

## 2026-11-26 — Umfassendes Bug-Fixing, Härtung & Code-Optimierung

- **Author:** Leegende
- **Branch:** `fabian`
- **Related:** WISH-075
- **Prompt:**

> optimiere, testen und finde sämtliche bugs und behebe sie bis das programm komplett bugfrei ist und optimiere die code basis ohne irgendeine funktion zu verändern

---

## 2026-11-26 — Autonomous Security Hardening, Fuzzing & Simulation Optimization Cycle

- **Author:** Leegende
- **Branch:** `perf/hardening-20261126-002100`
- **Related:** Security, Fuzzing & Performance Hardening Cycle
- **Prompt:**

> You are an autonomous systems and security engineer continuously testing, pen-testing, hardening, and optimizing the logic simulator in c:\Users\leqit\Documents\GitHub\ai-logic-sim. Create or navigate to an isolated git worktree in .worktrees/, run baseline stress & layout tests, perform security & stress hardening (fuzz inputs, circular topologies, recursion limits, DOM/XSS, state serialization, simulation/routing optimization), verify zero regressions, and commit cleanly.

---

## 2026-11-26 — Merge nach `dev`, Push & Bereinigung nicht mehr genutzter Branches

- **Author:** Leegende
- **Branch:** `dev`
- **Related:** WISH-075, Security & Performance Hardening
- **Prompt:**

> nachdem du fertig bist pushe auf den dev channel, merge die sachen und lösche nicht mehr genutzte branches

---

## 2026-11-19 — PR text request

- **Author:** nicode
- **Branch:** `feat/kicad-prof`
- **Related:** Release promotion / no WISH ID
- **Prompt:**

> please give me text for a PR from dev to main

---

## 2026-11-19 — KiCad-style professional design (WISH-049)

- **Author:** nicode
- **Branch:** `feat/kicad-prof`
- **Related:** WISH-049
- **Prompt:**

> I have a new feature to do called deat/kicad-prof. All infos are in AGENTS.md starting at line 377 for these changes.

The referenced feature brief asks for a professional, modular, industry-grade
EDA design with customizable shortcuts, good labels, annotations, PDF/other
exports, KiCad-like toolbars and sidebars, properties panels, autoroute,
click-to-place components, a component library, clean elegant visuals based on
`docu/design/refs`, Tabler Icons as the primary icon library, and incremental
commits.

---

## 2026-11-19 — KiCad-prof status check

- **Author:** nicode
- **Branch:** `feat/kicad-prof`
- **Related:** WISH-049
- **Prompt:**

> What did we do so far?

---

## 2026-11-19 — Continue KiCad-prof implementation

- **Author:** nicode
- **Branch:** `feat/kicad-prof`
- **Related:** WISH-049
- **Prompt:**

> Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.

---

## 2026-11-26 — Merge von `feat/kicad-prof` in `dev` (ohne Branches zu löschen)

- **Author:** Leegende
- **Branch:** `dev`
- **Related:** WISH-049 (KiCad)
- **Prompt:**

> kannst du kicad auch mergen aber bitte nichts löschen oder verwerfen

---

## 2026-11-26 — Leitungs-Kontextmenü: „Messpunkt setzen“ & „Leitung löschen“ in Mausnähe

- **Author:** Leegende
- **Branch:** `dev`
- **Related:** WISH-076
- **Prompt:**

> bearbeite das kontextmenu so  das messpunkt setzen und lösche in der nähe der maus sind


---

## 2026-11-26 — Mathematische Überlegungen zur Optimierung von Datenstrukturen & Algorithmen

- **Author:** Leegende
- **Branch:** `dev`
- **Related:** n/a (Architektur- & Komplexitätsanalyse)
- **Prompt:**

> mache mathematische überlegung wie man die datenstruktur und sachen deutlich optimieren kann


---

## 2026-11-26 — Umsetzung der Datenstruktur- & Algorithmus-Optimierungen + optionale Schaltplan-Optimierung (WISH-077)

- **Author:** Leegende
- **Branch:** `feat/math-data-optimizations`
- **Related:** WISH-077
- **Prompt:**

> füge alle hinzu außeßr 3. das sollte vielleicht auch eine einstellung sein die eine plan optimiert


---

## 2026-11-26 — Visual Bugfix (Wire Handles & Shadows)

- **Author:** Leegende
- **Branch:** `feat/math-data-optimizations`
- **Related:** Visual Bugfix (Wire Handles & Shadows)
- **Prompt:**

> es gibt teilweise noch visual bugs

---

## 2026-11-26 — Automatische Formatierung von Konnektorpunkten in Modulen & verbessertes Einrasten in offene Module

- **Author:** Leegende
- **Branch:** `feat/wish-078-connector-format-and-snap`
- **Related:** WISH-078
- **Prompt:**

> mache es so das wenn konnektorpunkte in modulen sind es automatisch formatiert wird und verbessere nochmal das endpunkte von verbindugen besser in offene module reinkommen

---

## 2026-11-26 — Zoom-Bedienelemente & Szenario-Kontextanzeige entfernen, Eigenschaften & Impulsdiagramm standardmäßig ausklappen

- **Author:** Leegende
- **Branch:** `feat/wish-079-clean-workspace-default-panels`
- **Related:** WISH-079
- **Prompt:**

> unten rechts sind bedienelemente zum zoomen und so entferne die das der workspace schöner ist und auch diese kontextanzeige zum ausgewählten szenario ist nerven und mache das eigenschaften und impulsdiagramm standartmäßig ausgeklappt sind



---

## 2026-11-26 — Projektweite Optimierung ohne Funktionsverlust

- **Author:** Leegende
- **Branch:** `chore/wish-081-perf-optimization`
- **Related:** WISH-081
- **Prompt:**

> optimiere das ganze projekt ohne auch ein tropfen funktion zu verlieren. Suche nach sämtlichen optimieren

---

## 2026-11-29 — Merge feat/kicad-prof cleanly to dev

- **Author:** nicode
- **Branch:** `dev`
- **Related:** WISH-049
- **Prompt:**

> Please merge the code from feat/kicad-prof cleanly to dev. Make sure everything works


---

## 2026-11-29 — Split index.html into modular src/ with build pipeline

- **Author:** nicode
- **Branch:** `dev`
- **Related:** WISH-082
- **Prompt:**

> Please stick to the commit conventions all listed in the MD Files (log my prompts also as stated in the md files). For this new bigger Issue I want to have a better dev orginazation, where the index.html is split in smaller files making it easier for agents to develop and contribute. Stick to code conventions. But the rule stays that the prod code must be one large big html file (index.html) which means there has to be some kind of CI/CD that builds a large single file html page out of the dev stuff


---

## 2026-11-29 — Pointer cursor when placing gates

- **Author:** nicode
- **Branch:** `dev`
- **Related:** WISH-049
- **Prompt:**

> Make the cursor a pointer when placing a gate


---

## 2026-11-29 — Gate preview on canvas (issue #5)

- **Author:** nicode
- **Branch:** `feat/issues-3-4-5`
- **Related:** Issue #5
- **Prompt:**

> Implement GitHub issue #5: Gate Preview on Canvas (hover outline of component being placed).

---

## 2026-11-29 — Editable simulator in simulation mode

- **Author:** nicode
- **Branch:** `feat/issues-3-4-5`
- **Related:** GitHub issue #3
- **Prompt:**

> Implement GitHub issue #3: Editable Simulator while in Simulation mode. Gates and wiring should be editable even in sim mode. Edit/Simulate should have good icons using default icon provider (Tabler icons).

## 2026-11-29 — Cleaner workspace / right sidebar (issue #4)

- **Author:** nicode
- **Branch:** `feat/issues-3-4-5`
- **Related:** GitHub issue #4
- **Prompt:**

> Implement GitHub issue #4: Cleaner workspace in simulator. Multiple sidebars (keep current left), add right sidebar for gates. Most important gates get own buttons; special ones via dialog with preview and description + short animation. KiCad-like. Right sidebar about what to place (wires, top gates, more gates via dialog). When more gates selected, change cursor to custom icon; clicking canvas opens dialog. Industry standard, not too many colors.

---

## 2026-11-29 — Compact right component rail and category-based component chooser

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** WISH-083
- **Prompt (faithful excerpt):**

> Your task is to optimize the design. The simulator will be used in the industry and has to comply with industry design and standards. Things that are important: professional design, modular, customizable shortcuts, good labels, annotations, exports (PDF, etc). Also it should be able to have a design like KiCad. Toolbars / Sidebars (top left right), Properties Panels, Autoroute, when clicking on a component it should be in the current place mode, component system / component library. Please use docu/design/refs images as inspiration. Clean elegant design. Use Tabler Icons now as the primary icon library. Work incrementally with many commits. Smaller Changes (v2): The components should all have cursor pointer. Remove the current components box and create a top sidebar with the most important components. With a shortcut / button, other components are selectable (Top Sidebar). Properties are on the left side.

---

## 2026-11-29 — Dock the Properties panel on the left

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** WISH-084
- **Prompt:**

> The properties window should be on the left

---

## 2026-11-29 — Solve GitHub Issue #6 (square IEC gates)

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** GitHub issue #6 / WISH-085
- **Prompt:**

> Please solve Issue #6. Issue body: "Make the gates in the canvas not rounded. They should look exactly like the IEC Gates"

---

## 2026-11-29 — Solve Issue #6 and Issue #8

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** GitHub issue #6 / WISH-085, GitHub issue #8 / WISH-086
- **Prompt:**

> Please solve Issue #6
> Please solve Issue #8

Issue #8 body: "After placing a gate, the cursor automatically should switch back to selection mode. Also, fix the cursor / tools buttons. They often dont work and are buggy. When clicking them, often the editor stays inside placing mode". Issue #6 was already implemented in commit `578fa1d`; Issue #8 is implemented as WISH-086.

---

## 2026-11-30 — Solve GitHub Issue #7 with comments

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** GitHub issue #7 / WISH-087, WISH-088, WISH-089
- **Prompt:**

> Please solve Issue #7 also with the comments

Issue #7 body: "Add to the simulator labelable input and output pins, which can be toggled and are also represented in the oscilloscope. You can orient yourself to Logisim. I don't want a Logisim clone, but the inputs should be toggleable and look similar."

Comment 1: "Also, please remove the center 0,0 indication at the viewport"

Comment 2: "When clicking on the end of a gate, it should switch to wiring mode and already start wriring a wire without holding the mouse down"

---

## 2026-11-30 — Continue GitHub Issue #7 implementation

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** GitHub issue #7 / WISH-087, WISH-088, WISH-089
- **Prompt:**

> Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.

---

## 2026-11-30 — Continue Issue #7 follow-ups

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** GitHub issue #7 / WISH-088, WISH-089
- **Prompt:**

> continue

---

## 2026-11-30 — Compact gate pin design

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** WISH-090
- **Prompt:**

> Please make the gates smaller (input output should be boxes and smaller). The input pins of gate shouldnt stick out.

---

## 2026-11-30 — Implement Issue #11

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** GitHub issue #11 / WISH-091
- **Prompt:**

> Please Implement Issue #11

> Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.

---

## 2026-11-30 — Implement Issue #12

- **Author:** nicode
- **Branch:** `feat/component-library-ui`
- **Related:** GitHub issue #12 / WISH-092
- **Prompt:**

> Please Implement Issue #12

> Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.

---

## 2026-11-30 — Manual wire routing default

- **Author:** nicode
- **Branch:** `dev`
- **Related:** GitHub issue #12 / WISH-093
- **Prompt:**

> Also dont autmatically make the wire choose the shortest / best wiring (the user should be able to manually organize it)

---

## 2026-12-03 — Round help button & centered sidebar tools

- **Author:** nicode
- **Branch:** `fix/sidebar-help-button-alignment`
- **Related:** Feat/KiCad-prof design polish
- **Prompt:**

> der frage zeichen button ist nicht schön rund und die werkzeuge sind nicht gecentered

> continue

---

## 2026-12-03 — Center sidebar tool icons

- **Author:** nicode
- **Branch:** `fix/sidebar-tool-icon-centering`
- **Related:** Feat/KiCad-prof design polish
- **Prompt:**

> die werkzeug tool icons sind noch leicht offcentered

---

## 2026-12-03 — Center mode toggle icons

- **Author:** nicode
- **Branch:** `fix/mode-toggle-icon-centering`
- **Related:** Feat/KiCad-prof design polish
- **Prompt:**

> die icons sind auch leicht offcentered (Edit/Simulation mode toggle)

---

## 2026-12-03 — Dockable panels & sticky inspector collapse

- **Author:** nicode
- **Branch:** `feat/dockable-panels`
- **Related:** WISH-094
- **Prompt:**

> kannst du machen das das panel mit den bauteilen und den eigenschatft panel wie bei photoshop oder andren professionelen softwares verschiebbar ist und wenn ich eigeschaften ausklappe es nicht automatisch sich wieder öffnent

---

## 2026-12-03 — UI polish pass

- **Author:** nicode
- **Branch:** `feat/ui-polish`
- **Related:** WISH-095
- **Prompt:**

> versuche noch ein bisschen das interface schöner zu machen und sachen zu fixen

---

## 2026-12-03 — Analyzer drag-expand & precise panel dragging

- **Author:** nicode
- **Branch:** `fix/analyzer-drag-and-panel-drag`
- **Related:** WISH-096
- **Prompt:**

> wenn ich das impulsdiagramm eingeklappt habe und dann mit der maus wieder hochziehe dann soll ese sich sich wieder entklappen und das verschieben der panels ist immernoch offset zur maus und buggt manchmal ein bisschen rum

---

## 2026-12-03 — Probe label collapse setting

- **Author:** nicode
- **Branch:** `feat/probe-label-collapse`
- **Related:** WISH-098
- **Prompt:**

> der messpunkt text ist komisch eingeklappt. erstelle eine einstellung die den messpunkt text einklappt und nicht

---

## 2026-12-03 — Browser zoom drives UI scale

- **Author:** nicode
- **Branch:** `feat/browser-zoom-ui-scale`
- **Related:** WISH-099
- **Prompt:**

> wenn ich im browser reinzoome kannst du das machen das das automatisch die in den einstellungen reinzoomt

---

## 2026-12-03 — Type clock rate by clicking the Hz label

- **Author:** nicode
- **Branch:** `feat/freq-value-input`
- **Related:** WISH-100
- **Prompt:**

> [Screenshot: Takt-Schieberegler „11 Hz (91 ms)“] mache wenn ich bei hertz draufdrücke ich den wert im den wertebereich eingeben kann

---

## 2026-12-03 — Analyzer header labels wrap

- **Author:** nicode
- **Branch:** `fix/analyzer-header-wrap`
- **Related:** WISH-102
- **Prompt:**

> [Screenshot: Impulsdiagramm-Kopfzeile, „60 Hz (17 ms)“ und „Zeitrahmen: 1942..2053 (112 Ticks)“ umgebrochen] beim impulsordner sind teilweise textanzeigen komisch

---

## 2026-12-03 — Foreign wires lie on top of each other

- **Author:** nicode
- **Branch:** `fix/wire-foreign-overlap`
- **Related:** WISH-101
- **Prompt:**

> [Screenshot: zwei Leitungen verschiedener Netze laufen am MUX U34 (D0) übereinander] es kommt immer vor das leitung die komplett fremd sind übereinander liegen

---

## 2026-12-03 — Pin marker style setting

- **Author:** nicode
- **Branch:** `feat/pin-marker-style`
- **Related:** WISH-103
- **Prompt:**

> [Screenshot: AND/NOT-Gatter mit quadratischen Anschluss-Markierungen] mache eine weitere einstellung das die eingänge quadrate, punkte oder nicht da ist

---

## 2026-12-09 — Create readme for assignment

- **Author:** nicode
- **Branch:** `feat/kicad-prof`
- **Related:** assignment (Programmieren mit KI)
- **Prompt:**

> please make changes to the readme (rename the correct file) to fit those tasks: 
> Aufgabe: Programmieren mit KI
> Entwickeln Sie eine kleine WebApp mit Hilfe einer Coding Harness.
> Thema: frei wählbar.
> Teamgröße: Einzelarbeit oder Gruppe mit bis zu 3 Studierenden. Bitte alle teilhabenden Matrikelnummern ins File schreiben.
> Technische Anforderungen: Die App muss als eine einzige HTML-Seite umgesetzt werden. HTML, CSS und JavaScript dürfen verwendet werden. Alternativ kann die App als eine einzige PHP-Seite umgesetzt werden. PHP darf verwendet werden, um Daten zu verarbeiten oder anzuzeigen.
> Zusätzlich hochladen: readme.md – Hier sollte das Programm beschrieben werden und die verwendeten Prompts aufgelistet werden. Zusätzlich wär ein kleiner Erfahrungsbericht erstrebenswert. Dieser sollte kurz auflisten, was gut lief, was eher schlecht und was sie gelernt haben.
> Hinweis: Falls Bilder eine Rolle spielen, bitte eigene Bilder verwenden oder Bilder mit KI erstellen und kenntlich machen.

---

## 2026-12-03 — Customizable quick palette (add & reorder gates)

- **Author:** nicode
- **Branch:** `feat/quick-palette-custom`
- **Related:** WISH-103
- **Prompt:**

> füge beim modul panel hinzu das man eigenstöndig gatter hinzüfugen und verschieben kann

---

## 2026-12-03 — Delay menu in the component library stays on screen

- **Author:** nicode
- **Branch:** `fix/library-delay-menu`
- **Related:** WISH-101
- **Prompt:**

> [Screenshot: Bauteilbibliothek, Verzögerungsmenü ragt unten aus dem Fenster] in der bauteil bibliothek ist das verzögerungsmenu nicht mehr richtig auf dem bildscirm

> Commit the working tree changes with a sensible message.

> Yes, fix only
