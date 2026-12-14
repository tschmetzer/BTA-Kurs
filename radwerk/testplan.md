# Testplan: Neue Webseite Radwerk

Quelle: Akzeptanzkriterien in [PRD.md](PRD.md). Die Seite wird durch Öffnen von `index.html` im Browser geprüft. Spalte "Ergebnis" wird beim Test ausgefüllt: bestanden / nicht bestanden / offen, mit kurzer Notiz.

Punkte mit **(Annahme)** stammen nicht aus dem Interview und müssen mit Merle geklärt werden.

## Aus dem Interview

| Nr. | Kriterium | So prüfe ich es (Desktop) | So prüfe ich es (Handy) | Ergebnis |
|---|---|---|---|---|
| 1 | B2B-Unterseite mit ersten Informationen zu Dienstradleasing, Kosten und Wartungsangeboten | Seite öffnen, B2B-Abschnitt über die Navigation ansteuern. Prüfen, dass Leasing, Kosten und Wartung je einen eigenen Inhalt haben. Platzhalter mit `TODO:` notieren (Preise kommen von Merle). | Navigation auf dem Handy öffnen (Menü), B2B-Abschnitt antippen. Alle drei Themen ohne seitliches Scrollen lesbar. | offen |
| 2 | Externer B2C-Shop ist von der Seite aus erreichbar | Link zum Shop anklicken. Er öffnet den richtigen Shop, kein toter Link. | Link mit dem Finger antippen. Shop öffnet sich, Link ist groß genug zum Treffen. | offen |
| 3 | Alle Funktionen der alten Seite sind weiterhin vorhanden | Funktionsliste der alten Seite (liegt noch nicht vor, von Merle/aus der alten Seite erstellen). Jede Funktion auf der neuen Seite einzeln abhaken. | Dieselbe Liste auf dem Handy durchgehen, besonders Telefonnummer, Adresse, Öffnungszeiten. | offen |
| 4 | Design wirkt moderner, Merle bestätigt "das nette Radwerk" | Alte und neue Seite nebeneinander Merle zeigen. Fragen: Wirkt es moderner? Klingt es nach dem netten Radwerk? Antwort notieren. Abgleich mit [design.md](design.md). | Merle die Seite auf dem eigenen Handy zeigen und dieselben Fragen stellen. | offen |
| 5 | Merle und ihr Vater haben die Seite abgenommen | Abnahmetermin mit beiden, Ergebnis schriftlich festhalten. Ablauf mit dem Vater ist noch offen. | Abnahme auch am Handy zeigen, da Kundschaft vermutlich mobil kommt. | offen |

## Technisch **(Annahme)**

| Nr. | Kriterium | So prüfe ich es (Desktop) | So prüfe ich es (Handy) | Ergebnis |
|---|---|---|---|---|
| 6 | Alle Seiten auf Smartphone und Desktop vollständig nutzbar | Im Browser Fenster auf Desktopbreite und schmal ziehen. Alle Abschnitte öffnen: Text lesbar, nichts abgeschnitten, keine Überlappung, alle Links und Buttons klickbar. | Echtes Handy (Android und iPhone, falls verfügbar): Seite von oben bis unten durchscrollen. Kein seitliches Wackeln, Text ohne Zoomen lesbar, Menü öffnet und schließt, Bilder werden angezeigt. Hoch- und Querformat testen. | offen |
| 7 | Ladezeit unter dem Grenzwert (offen, Vorschlag: Lighthouse-Performance über 80) | Chrome DevTools, Reiter Lighthouse, Modus "Desktop", Bericht erzeugen. Wert notieren. | Lighthouse im Modus "Mobil" (gedrosselt) laufen lassen. Zusätzlich die Seite auf dem Handy im mobilen Netz öffnen und die gefühlte Ladezeit notieren. | offen |
| 8 | B2B-Kontaktweg funktioniert: Testanfrage kommt bei Radwerk an | Anfrage mit Testdaten absenden. Prüfen, dass sie im Postfach von Radwerk ankommt, und Bestätigung im Browser erscheint. | Anfrage vom Handy absenden. Felder lassen sich ausfüllen, Tastatur verdeckt nichts, Anfrage kommt an. Ein Telefon- oder Mail-Link startet die passende App. | offen |

## Nicht Teil der Abnahme

- Erfolgsmessung: Start 6 Monate nach Livegang, Kennzahl B2B-Kundenanfragen, Zielwert offen. Wird nicht in diesem Testplan geprüft.

## Offen, bevor getestet werden kann

- Funktionsliste der alten Seite (Nr. 3).
- Grenzwert für die Ladezeit (Nr. 7).
- Ziel der Testanfrage: an welche Adresse sie geht (Nr. 8).
- Ablauf der Abnahme mit dem Vater (Nr. 5).
