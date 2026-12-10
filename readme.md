# AI Logic Simulator (WebApp)

**Github:** https://github.com/nicode3141/ai-logic-sim
**Simulator:** https://nicode3141.github.io/ai-logic-sim/

## Projektbeschreibung

Der **AI Logic Simulator** ist eine browserbasierte WebApp zur Simulation digitaler Logikschaltungen. Die Anwendung ermöglicht das Erstellen, Verbinden und Simulieren von Logikbausteinen direkt im Browser – ohne Installation, Build-Schritt oder externe Abhängigkeiten.

Die App wurde als Einzelarbeit/Gruppenarbeit im Rahmen der Aufgabe „Programmieren mit KI“ mit Hilfe einer Coding Harness entwickelt.

## Matrikelnummer(n)

- 3038420, Nicolas Pfeifer
- 3036906, Fabian Kuhnsch

## Tools benutzt

#### Harness

- T3 Code
- Opencode

#### KI Modelle

- OpenCode Big Pickle
- OpenCode Beam Free

## Technische Umsetzung

- Umsetzung als **eine einzige HTML-Seite**: `index.html`
- Verwendete Technologien: **HTML, CSS, JavaScript** (alles in einer Datei enthalten)
- Keine externen Bibliotheken, kein CDN, keine Server-Komponente erforderlich
- Offline nutzbar: Datei kann direkt im Browser geöffnet werden

## Starten der Anwendung

1. Repository/Abgabeordner öffnen.
2. `index.html` doppelklicken bzw. im Browser öffnen.

Optional (für Tests im Projekt):

```bash
npm test
```

## Funktionsumfang (Kurzüberblick)

- Drag-and-Drop-Bauteile: Schalter, Taster, Takt, Konstanten, Logikgatter (AND/OR/NOT/NAND/NOR/XOR/XNOR), LED, Anzeigen, Addierer, Multiplexer, Flip-Flops, Zähler, Schieberegister, Messpunkte, eigene Module.
- Bearbeitungs- und Simulationsmodus mit taktbasierter Zwei-Phasen-Simulation.
- Konfigurierbare Taktfrequenz und Gatterverzögerungen.
- Leitungsrouting (orthogonal/optional diagonal), Verzweigungen, Kreuzungsbrücken, freie Leitungsenden.
- Logikanalysator mit Signalverlauf, Playhead, Zoom/Pan.
- Wahrheitstabelle und Schaltungserzeugung aus booleschen Ausdrücken.
- Szenarien/Tutorials, Mehrfach-Tabs, Split-Screen, Inspector/Eigenschaften.
- Mehrere UI-Themes, Symbolnormen (DIN/IEC/ANSI) und Deutsch/Englisch.

## Verwendete Prompts (Auswahl)

Die Entwicklung erfolgte iterativ mit KI-Unterstützung. Nachfolgend eine Auswahl der zentral verwendeten Prompts/Aufträge (sinngemäß zusammengefasst). Eine detaillierte Verlaufsdokumentation liegt in `docu/PROMPT_LOG.md`.

1. „Erstelle/erweitere einen browserbasierten Logik-Simulator als einzelne HTML-Datei mit HTML, CSS und JavaScript.“
2. „Implementiere Grundbausteine (AND, OR, NOT, Eingänge, Ausgänge, Leitungen) und eine Simulation.“
3. „Füge einen Simulationsmodus mit Takt/Clock und Schrittverhalten hinzu.“
4. „Ergänze einen Logikanalysator mit Signalverläufen und Playhead.“
5. „Verbessere das Leitungsrouting (orthogonal, Kreuzungen, Verzweigungen, keine Überlappungen).“
6. „Füge Wahrheitstabellen-Generierung und boolesche Ausdrucks-Auswertung hinzu.“
7. „Baue UI-Verbesserungen: Inspector/Eigenschaften, Themes, Deutsch/Englisch, Shortcuts.“
8. „Optimiere Performance und behebe Bugs; schreibe/aktualisiere Tests.“
9. „Mache das Design professioneller/modularer und orientiere dich an EDA-Tools (z. B. KiCad-artiges Layout).“
10. „Erstelle/aktualisiere die README für die Abgabeaufgabe inkl. Programmbeschreibung, Prompts und Erfahrungsbericht.“

## Erfahrungsbericht

### Was gut lief

- Die KI konnte schnell einen lauffähigen Prototypen als einzelne HTML-Datei erzeugen.
- Iteratives Arbeiten in kleinen Schritten (Feature/Fix + Test) hat die Qualität verbessert.
- UI- und Logik-Änderungen konnten direkt im Browser getestet werden.

### Was eher schlecht lief

- Bei einer großen Einzeldatei (`index.html`) waren Änderungen manchmal unübersichtlich.
- Komplexe Bugs (z. B. Leitungsrouting, Timing/Simulation, UI-Interaktionen) benötigten mehrere Iterationen.
- Prompts mussten oft präzisiert werden, damit die KI keine bestehenden Funktionen beschädigt.
- Lange bearbeitungszeiten bei großen Dateien

### Was wir gelernt haben

- Prompts lassen sich auch sinnvoll in Github Issues packen
- KI Agenten kommen besser mit mehreren kleinen Dateien zurecht als mit einer single-file-app.
- Gute Prompts sind konkret: Ziel, Randbedingungen, betroffene Dateien und erwartetes Verhalten klar benennen.
- Tests und manuelle Checks sind bei KI-generiertem Code wichtig.
- Kleine, nachvollziehbare Schritte funktionieren besser als große „alles auf einmal“-Prompts.
- Dokumentation (README, Changelog, Prompt-Log) hilft, Änderungen und Entscheidungen nachvollziehbar zu machen.

## Projektdateien

- `index.html` – komplette WebApp (HTML/CSS/JS in einer Datei)
- `readme.md` – diese Projektbeschreibung/Abgabedokumentation
- `docu/PROMPT_LOG.md` – detaillierter Prompt-Verlauf (projektspezifisch)
- `tests/` – automatisierte Tests (projektspezifisch)
