# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projekt
Neue Webseite für **Radwerk** (lokaler Fahrradladen, "das nette Radwerk"; in den Kursunterlagen "Radwerk Mitte", eine fiktive Übungsfirma). Der Ordner `radwerk/` im Repo `BTA-Kurs` ist der Arbeitsordner. Stand: Anforderungen und Spezifikationen liegen vor, es gibt noch keinen Code (`index.html`, `css/`, `js/`, `img/` fehlen).

## Kommandos
Es gibt keinen Build, keine Tests und keinen Linter. Die Seite wird später durch Öffnen von `index.html` im Browser geprüft. Alles Weitere (Lighthouse, Testanfrage) steht in `tech-spec.md`.

## Dokumente und ihre Rollen
Die vier Dokumente ergänzen sich und werden zusammen gelesen, bevor gebaut wird:
- `protokoll.md` – Interview mit Auftraggeberin Merle (Quelle der Anforderungen). `notizen.md` sind die Rohnotizen dazu.
- `PRD.md` – was und warum: Ziele, Zielgruppe, Nicht-Ziele, Akzeptanzkriterien, offene Punkte.
- `tech-spec.md` – wie technisch: Aufbau als Abschnitte in einer `index.html`, Dateien, Code- und Qualitätsregeln, 17 offene Fragen.
- `design.md` – wie es aussieht: Farben, Schrift, Logo, Bausteine, Bilder, Tonalität.

## Verbindliche Vorgaben für die Umsetzung
- Halte dich an `PRD.md`, `tech-spec.md` und `design.md`.
- Reines HTML, CSS und JavaScript, eine `index.html`, kein Build-Schritt.

## Widersprüche zwischen den Dokumenten (offen, nicht selbst entscheiden)
- **Schrift:** `design.md` verlangt Plus Jakarta Sans von Google Fonts, `tech-spec.md` verbietet Schriften von Google-Servern (Datenschutz). Lösung wäre lokales Einbinden unter `fonts/`, muss aber mit Merle geklärt werden.
- **Bilderordner:** `design.md` nennt `bilder/` (Logo `radwerk-mitte-wortmarke-icon.svg`), `tech-spec.md` nennt `img/`. Der Ordner `bilder/` existiert noch nicht.
- **Anrede:** `design.md` legt "per Sie" fest, `protokoll.md` beschreibt die Identität "das nette Radwerk" (persönlich, lokal). Beim Texten beides beachten.

## Arbeitsregeln
- Sprache: Deutsch (Doku, Texte, Commit-Messages), außer Code-Bezeichner
- Notizen in `notizen.md` nicht umschreiben oder beschönigen; Offenes als offen markieren, nichts dazuerfinden
- Annahmen klar als solche kennzeichnen und mit Merle klären lassen
- Dateien als Markdown (UTF-8) ablegen, neue Projektdokumente unter `radwerk/`
- Preise, Leasingkonditionen und Wartungsangebote kommen von Merle; bis dahin Platzhalter mit `TODO:`
- Logo nur als vorhandene SVG-Datei verwenden, nie nachzeichnen oder umfärben
- Texte ohne Superlative ohne Beleg und ohne absolute Zusagen wie "wartungsfrei" (aus `design.md`)

## Eckdaten
- Ziele: B2B-Neukunden (Firmen, Kliniken, Kommunen – Dienstradleasing), Privatkundschaft halten, moderneres Design, Umsatz steigern
- Der externe B2C-Shop wird nur verlinkt, nicht nachgebaut
- Budget 6.000 €, Abschluss Ende Q1 (Jahr und Umfang der ersten Ausbaustufe offen)
- Entscheidung: Merle, ihr Vater im Hintergrund
