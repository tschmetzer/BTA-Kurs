# Design: Webseite für automatisierte Essens- und Getränkeausgabe

Stimmung: modern, freundlich, appetitlich.

## Farben
| Rolle | Wert | Einsatz |
|---|---|---|
| Hintergrund | `#FFF8F0` | Seitenhintergrund (Creme) |
| Text | `#2B2B33` | Fließtext, Überschriften (Anthrazit) |
| Hauptfarbe | `#F2562B` | Buttons, Akzente, Links (Tomatenrot-Orange) |
| Zweitfarbe | `#1F4E5A` | Hero-Fläche, Footer (dunkles Blaugrün) |
| Karte | `#FFFFFF` | Karten für Sortiment und Vorteile |
| Text auf Zweitfarbe | `#FFFFFF` | Schrift im Hero und Footer |

Regel: Als CSS-Variablen in `:root` ablegen (`--bg`, `--text`, `--primary`, `--secondary`, `--card`). Text auf Hauptfarbe immer dunkel `#2B2B33` oder sehr groß, damit der Kontrast reicht.

## Schriften
- Systemschriften, keine externen Schriften (Datenschutz, schnell): `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`
- Überschriften: fett (700), Fließtext: normal (400)
- Größen (mobil / Desktop): H1 2rem / 3rem, H2 1.5rem / 2rem, Text 1rem / 1.125rem
- Zeilenhöhe 1.5

## Abstände und Form
- Abstandsraster: 8 px (0.5rem, 1rem, 1.5rem, 2rem, 4rem)
- Abschnitte: 4rem Abstand oben und unten, 2rem auf dem Handy
- Inhaltsbreite maximal 1100 px, zentriert, seitlich 1rem Rand
- Ecken abgerundet: Karten 16 px, Buttons und Felder 12 px
- Schatten sanft: `0 4px 16px rgba(0,0,0,0.08)`

## Bausteine
- **Hero:** Fläche in Zweitfarbe, links Headline und Satz, rechts das Roboterbild. Auf dem Handy untereinander, Bild unter dem Text.
- **Button:** Fläche in Hauptfarbe, fette Schrift, Höhe mindestens 48 px, beim Darüberfahren etwas dunkler.
- **Karte:** weiße Fläche, Bild oder Symbol oben, Titel, ein Satz. Raster mit 1 Spalte (Handy), 2 bis 3 Spalten (Desktop).
- **Vorteilsliste:** 3 bis 4 Karten mit Symbol (Emoji genügt), Titel und Kurztext.
- **Newsletter-Formular:** E-Mail-Feld und Button nebeneinander (Desktop) oder untereinander (Handy). Darunter der Einwilligungshinweis in kleiner Schrift. Fehlermeldung rot unter dem Feld, Bestätigung grün.
- **Footer:** Zweitfarbe, Links zu Datenschutz und Impressum.

## Barrierefreiheit
- Sichtbarer Fokusrahmen an Feld und Button
- Alle Bilder mit `alt`-Text
- Feld mit zugehörigem `label`
