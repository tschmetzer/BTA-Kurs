# Ticket: B2B-Einstieg „Dienstrad für Kliniken und Firmen“

## Anlass
Das Klinikum Lindenhain hat gemeldet, dass die Pflegedienstleitungen auf der Seite nicht finden, was sie zum Dienstrad wissen müssen. Die Anfrage kam von Merle Vogelsang (Geschäftsführung). Die Seite hat bisher keinen B2B-Zugang. Das deckt sich mit dem PRD-Ziel, B2B-Neukunden zu gewinnen.

## Zielgruppe
Entscheiderinnen und Entscheider bei Firmen, Kliniken und Kommunen, zuerst die Pflegedienstleitungen des Klinikums Lindenhain. Sie suchen Informationen zum Dienstrad und wollen dazu anfragen. Privatkundschaft bleibt unverändert im Fokus der übrigen Seite.

## Was genau geändert wird
1. Neuer Abschnitt „Für Firmen und Kliniken“ in der `index.html`, erreichbar über einen eigenen Menüpunkt.
2. Kurzer Text zum Dienstrad: was angeboten wird, wie der Ablauf ist und was Arbeitgeber wissen müssen. Der Text ist maximal etwa 120 Wörter lang und in der Sprache der Zielgruppe geschrieben.
3. Ein klarer Button „B2B-Anfrage stellen“, der zu einem eigenen B2B-Formular führt. Dort geben Interessenten ihre Kontaktdaten ein: Firma, Ansprechperson, E-Mail und Nachricht.
4. **Versand wird simuliert:** Es gibt keinen E-Mail-Server und keinen Drittanbieter. Beim Absenden entsteht pro Anfrage eine Textdatei für Merle Vogelsang im Ordner `B2B-Anfragen_Merle`. **(Annahme)** Eine Seite ohne Server kann nicht selbst in einen Ordner schreiben. Deshalb erzeugt die Seite die Textdatei und bietet sie zum Speichern an, bis ein echter Versand angebunden wird.
5. Neue Seiten Impressum (mit Merle Vogelsang als Verantwortlicher) und Datenschutzerklärung als Standardtext, verlinkt im Fußbereich und im Formular.
6. Keine Änderung an den anderen Abschnitten, außer Menüeintrag und Fußbereich.

## Fertig wenn
- [ ] Der Menüpunkt ist von jeder Stelle der Seite sichtbar. Ein Klick springt zum B2B-Abschnitt.
- [ ] Der Abschnitt enthält Überschrift, Text mit höchstens 120 Wörtern und den Anfrage-Button, ohne Scrollen innerhalb des Abschnitts.
- [ ] Der Text nennt den 20-%-Rabatt auf Kaufpreis, Leasingrate und Zubehör und spricht durchgehend per Sie, passend zu `design.md`. Alle übrigen Preise und Konditionen sind als `TODO:` markiert.
- [ ] Pflichtfelder sind markiert. Bei fehlender Eingabe erscheint eine verständliche Fehlermeldung.
- [ ] Eine Testanfrage erzeugt eine Textdatei mit Firma, Ansprechperson, E-Mail, Nachricht, Zeitpunkt und Kennzeichnung „B2B-Anfrage“, adressiert an merle@radwerk-mitte.de. Es wird keine echte E-Mail verschickt.
- [ ] Nach dem Absenden sieht die Person eine Bestätigung.
- [ ] Der Ordner `B2B-Anfragen_Merle` existiert und enthält die Testanfrage.
- [ ] Impressum nennt Merle Vogelsang. Die Datenschutzerklärung ist vorhanden. Beide sind im Fußbereich und im Formular verlinkt.
- [ ] Die Ansicht stimmt auf Handy (375 px) und Desktop, ohne horizontales Scrollen.
- [ ] Die übrigen Abschnitte sehen vorher und nachher gleich aus.
- [ ] Merle Vogelsang hat Text und Ablauf freigegeben.

## Geklärt
- **Konditionen:** 20 % Rabatt auf Kaufpreis, Leasingrate und Zubehör, von Merle Vogelsang für alle B2B-Kunden bestätigt.
- **Anfrageweg:** Eigenes B2B-Formular. Der Versand ist simuliert (Textdateien), ein E-Mail-Server wird nicht angebunden.
- **Empfängerin:** Merle Vogelsang, merle@radwerk-mitte.de.
- **Anrede:** per Sie, wie in `design.md`. Die letzte Nachricht dazu brach ab.
- **Rechtliches:** Impressum mit Merle Vogelsang, Standard-Datenschutzerklärung.

## Offen
- Impressum: Anschrift, Telefon und Handelsregisterangaben der Radwerk Mitte GmbH sind nicht bekannt. Sie stehen als `TODO:`.
- Die Standard-Datenschutzerklärung ist ein allgemeiner Text und keine Rechtsberatung. Merle Vogelsang sollte sie prüfen lassen.
- Für den echten Versand fehlt später ein Weg. Bis dahin muss jemand die erzeugten Dateien in den Ordner legen und Merle zukommen lassen.
