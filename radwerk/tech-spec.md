# Tech-Spec: Neue Webseite Radwerk

Quelle: [PRD.md](PRD.md). Vorgabe: reines HTML, CSS und JavaScript, eine `index.html`, kein Build-Schritt. Punkte mit **(Annahme)** stammen weder aus dem PRD noch aus dem Interview und müssen geklärt werden.

## Ziel der Technik

Eine statische Seite, die ohne Installation, Framework oder Build läuft. Sie wird per Doppelklick lokal geöffnet und kann auf jedem einfachen Webspace liegen. Das hält die Kosten im Rahmen von 6.000 € und macht die Pflege nach dem Launch einfach.

## Aufbau

Alles liegt in **einer** `index.html`. Es gibt keine weiteren HTML-Dateien. Die Bereiche sind Abschnitte (`<section>`) mit Ankern:

| Abschnitt | Anker | Zweck | PRD-Bezug |
|---|---|---|---|
| Kopfbereich mit Navigation | `#top` | Logo, Menü, Link zum Shop | Shop erreichbar |
| Start / Hero | `#start` | "das nette Radwerk", lokaler Bezug | Identität |
| Privatkundschaft (B2C) | `#privat` | bisherige Angebote, Link zum externen Shop | Funktionen bleiben, Shop erreichbar |
| Dienstrad für Firmen (B2B) | `#firmen` | Leasing, Kosten, Wartung, Anfrage | B2B-Unterseite |
| Über uns / Team | `#team` | die Menschen hinter Radwerk | Zielgruppe B2C |
| Kontakt und Anfahrt | `#kontakt` | Adresse, Öffnungszeiten, Anfrageweg | Kontaktweg |
| Fußbereich | `#footer` | Impressum, Datenschutz | **(Annahme)** rechtlich nötig |

Die "B2B-Unterseite" aus dem PRD wird als Abschnitt `#firmen` umgesetzt, der über die Navigation direkt ansteuerbar ist (`index.html#firmen`). Ob das als "Unterseite" genügt, ist offen (siehe offene Fragen).

## Technik

- **HTML:** semantisches HTML5 (`header`, `nav`, `main`, `section`, `footer`), `lang="de"`, Viewport-Meta-Tag.
- **CSS:** handgeschrieben, mit CSS-Variablen für Farben, Schrift und Abstände (ein Ort zum Ändern des Designs). Layout mit Flexbox und Grid. Mobile first, Breakpoints per `@media`.
- **JavaScript:** Vanilla JS, keine Bibliotheken, kein Framework, keine Module aus dem Netz. Nur für: mobiles Menü, aktive Menümarkierung beim Scrollen, Prüfung des Kontaktformulars. Die Seite muss ohne JavaScript lesbar bleiben (Inhalte und Links funktionieren auch ohne).
- **Schriften:** Systemschriften oder lokal eingebundene Schriftdateien **(Annahme)**. Keine Schriften von Google-Servern, wegen Datenschutz.
- **Bilder:** `.webp` oder `.jpg`, mit `alt`-Text, `width`/`height` und `loading="lazy"` unterhalb des sichtbaren Bereichs. Logo als SVG.
- **Kein Build-Schritt:** keine npm-Pakete, kein Bundler, kein Preprocessor (kein Sass). Was im Ordner liegt, wird so ausgeliefert.
- **Browser:** aktuelle Versionen von Chrome, Firefox, Safari, Edge **(Annahme)**, dazu iOS Safari und Android Chrome.

## Dateien

```
radwerk/
├── index.html          einzige HTML-Seite
├── css/
│   └── style.css       alle Styles
├── js/
│   └── main.js         gesamtes Skript
├── img/                Fotos, Logo (SVG)
├── fonts/              nur falls lokale Schriften (Annahme)
├── PRD.md, protokoll.md, notizen.md, tech-spec.md   Dokumente, nicht Teil der Auslieferung
```

CSS und JS liegen in eigenen Dateien, damit `index.html` lesbar bleibt **(Annahme)**. Wenn "eine Datei" wörtlich gemeint ist, werden beide inline in `index.html` eingebettet (siehe offene Fragen). Die Dokumente (`*.md`) gehören nicht auf den Webspace.

## Regeln

### Code
- Sprache: Inhalte, Kommentare und Commit-Messages auf Deutsch, Code-Bezeichner (Klassen, IDs, Funktionen) auf Englisch.
- Keine externen Abhängigkeiten zur Laufzeit: keine CDNs, keine Tracker, keine eingebetteten Fremdinhalte ohne Entscheidung.
- Eine Klasse pro Zweck, sprechende Namen (BEM-artig, z. B. `.card__title`). Keine `!important`.
- Farben, Schriftgrößen und Abstände nur über CSS-Variablen.
- JavaScript: `const`/`let`, keine globalen Variablen außer einem Einstiegspunkt, Skript mit `defer` einbinden.
- Texte stehen im HTML, nicht im JavaScript, damit Merle sie ohne Programmierkenntnisse finden kann.

### Qualität (aus den technischen Akzeptanzkriterien des PRD)
- Nutzbar auf Smartphone und Desktop, getestet ab 360 px Breite.
- Ladezeit: Lighthouse-Performance über 80 (Vorschlag aus dem PRD, Grenzwert offen).
- Barrierefreiheit **(Annahme)**: Kontrast nach WCAG AA, Tastaturbedienung, sichtbarer Fokus, `alt`-Texte, Überschriftenhierarchie ohne Sprünge.
- Der B2B-Kontaktweg wird mit einer Testanfrage geprüft, die bei Radwerk ankommt.

### Inhalt und Identität
- Ton: lokal, persönlich, "das nette Radwerk". Das moderne Design ändert den Ton nicht.
- Kein neues Logo, kein neues Branding.
- Keine erfundenen Inhalte: Preise, Leasingkonditionen und Wartungsangebote kommen von Merle. Bis dahin stehen Platzhalter, die klar als solche markiert sind (`TODO:`).
- Alle Funktionen der alten Seite bleiben. Grundlage ist eine Funktionsliste der alten Seite, die noch erstellt werden muss.

### Ablauf
- Änderungen werden in Git eingecheckt, kleine Commits, deutsche Messages.
- Abnahme durch Merle (Vater im Hintergrund) an einer Vorschau-Adresse vor dem Livegang.

## Umgang mit Shop und Kontakt

- **B2C-Shop:** wird nur verlinkt (`target="_blank"`, `rel="noopener"`), nicht nachgebaut und nicht eingebettet. Die Art der Anbindung ist offen.
- **B2B-Anfrage:** Ohne Server gibt es keinen eigenen Mailversand. Mögliche Wege: `mailto:`-Link, Formular-Dienst eines Drittanbieters oder Telefon/Adresse als reiner Kontakt. Welcher Weg gilt, ist offen. Ein Drittanbieter wäre eine Laufzeit-Abhängigkeit und braucht eine Datenschutzprüfung.

## Offene Fragen

**Aus dem PRD übernommen**
1. Welche konkreten Inhalte und Systemanbindungen gibt es (Shop, weitere Systeme)?
2. Welches Jahr gilt für "Ende Q1", und was gehört zur ersten Ausbaustufe?
3. Zielwert für B2B-Anfragen (SMART) und Grenzwert für die Ladezeit (Lighthouse über 80 bestätigen?).
4. Wer pflegt die Seite nach dem Launch? Davon hängt ab, wie einfach die Texte änderbar sein müssen.
5. Wie wird der Vater in die Abnahme eingebunden?

**Neu aus der Tech-Spec**
6. **Eine Datei oder mehrere?** Gilt "eine index.html" nur für das HTML (CSS/JS in eigenen Dateien) oder soll alles in einer einzigen Datei stehen?
7. **Genügt ein Abschnitt als "B2B-Unterseite"?** Oder soll es eine eigene Adresse geben (dann mehr als eine HTML-Datei, oder Hash-Routing per JavaScript)?
8. **Wie kommt eine B2B-Anfrage bei Radwerk an?** `mailto:`, Formular-Dienst oder nur Telefon? Gibt es eine zentrale Mailadresse?
9. **Hosting und Domain:** Wo liegt die Seite, und was passiert mit der alten Seite und ihrer Adresse (Weiterleitungen)?
10. **Funktionsliste der alten Seite:** Welche Funktionen gibt es, die erhalten bleiben müssen? Nur Inhalte, oder auch dynamische Teile (Termine, Formulare, Karte)?
11. **Anbindung des Shops:** nur Link, oder soll Shop-Inhalt (z. B. Produkte) auf der Seite erscheinen? Letzteres bräuchte eine Schnittstelle, die ohne Server schwer ist.
12. **Rechtliches:** Gibt es Impressum und Datenschutzerklärung bereits? Brauchen wir Einwilligungen (Karte, Statistik)? Soll es überhaupt Tracking geben, auch für die Erfolgsmessung der B2B-Anfragen?
13. **Karte und Anfahrt:** eingebettete Karte (Drittanbieter, Datenschutz) oder nur Adresse und Link?
14. **Material:** Wer liefert Fotos, Logo-Datei (SVG?) und Texte, und bis wann?
15. **Design:** Gibt es Farben, Schriften oder Vorbilder, die "moderner und frischer" festlegen? Sonst wird das in einer Abstimmungsrunde mit Merle geklärt.
16. **Browser-Umfang:** Genügen aktuelle Browser, oder gibt es Kundschaft mit alten Geräten?
17. **Mehrsprachigkeit:** Nur Deutsch **(Annahme)**?
