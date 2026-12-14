# Tech-Spec: Webseite für automatisierte Essens- und Getränkeausgabe

Grundlage: [PRD.md](PRD.md)

## Technik
- Reines HTML, CSS und JavaScript. Kein Build-Schritt, keine Befehle wie npm.
- Hosting: GitHub Pages ("Deploy from a branch", main, / (root)).
- Keine externen Dienste, keine Konten, keine Schlüssel.

## Dateien
```
roboterRestaurant/
  index.html        Die gesamte Seite (One-Pager), CSS und JS eingebettet
  datenschutz.html  Datenschutzerklärung
  impressum.html    Impressum
  bilder/           Hero-Bild und Sortiment-Bilder
  PRD.md, tech-spec.md, design.md, notizen.md
```

## Aufbau der index.html (von oben nach unten)
1. Hero: Bild des Essensroboters, Headline, kurzer Satz
2. Sortiment: Essen und Getränke
3. Vorteile für den Händler: 3 bis 4 Punkte
4. Newsletter: E-Mail-Feld, Button, Einwilligungshinweis
5. Footer: Links zu Datenschutz und Impressum

## Newsletter-Anmeldung
- Der Besucher gibt seine E-Mail-Adresse ein und klickt auf den Button.
- JavaScript prüft die Adresse (Format). Bei einem Fehler erscheint eine Meldung am Feld.
- Bei gültiger Adresse öffnet sich das E-Mail-Programm mit einer vorbereiteten Nachricht (`mailto:`) an die Empfängeradresse. Betreff: "Newsletter-Anmeldung". Text enthält die Adresse des Besuchers.
- Danach erscheint die Bestätigungsmeldung "Bitte sende die vorbereitete E-Mail ab".
- Die eingehenden E-Mails im Postfach sind die Liste der Anmeldungen.
- Empfängeradresse: **offen**. Bis zur Klärung steht der Platzhalter `newsletter@example.com` in der Datei. Die Adresse ist im Quelltext öffentlich lesbar. Dafür eine eigene Adresse nutzen, nicht die private.
- Spätere Erweiterung: `mailto:` durch einen Formulardienst wie Formspree ersetzen (eine Zeile ändern).

## Regeln
- Eine Datei pro Seite, CSS in `<style>`, JS in `<script>` am Ende der Seite.
- Semantisches HTML (`header`, `main`, `section`, `footer`), Bilder mit `alt`-Text.
- Mobile first, Breite 360 px aufwärts, kein seitliches Scrollen.
- Keine Passwörter, Schlüssel oder echten Kundendaten im Ordner.
- Keine Tracking-Skripte, keine externen Schriften oder Bibliotheken (Datenschutz, kein Cookie-Banner nötig).
- Alle Texte auf Deutsch.

## Offene Punkte
- Empfängeradresse für die Newsletter-Mails
- Bildquelle und konkretes Sortiment
- Inhalt von Datenschutzerklärung und Impressum
