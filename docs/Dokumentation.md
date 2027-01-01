# HufJournal – Projektdokumentation

Roman Hurschler · Transferarbeit Mobile Apps I (TEKO) · Abgabe 7.1.2027

HufJournal ist ein Reit- und Pflegetagebuch für das Smartphone. Pferde, Training, Pflege und Ausritte sind an einem Ort. Man sieht, was zuletzt war und was als Nächstes fällig ist.

## 1. Übersicht der Dokumente

| Thema | Ort |
|---|---|
| Zielgruppe, Problem, Nutzen, Kernfunktionen | [Konzept, Kapitel 1](Konzept_HufJournal.md) |
| User Stories und Abnahmekriterien | Konzept, Kapitel 2 |
| Abgrenzung | Konzept, Kapitel 3 |
| Ansichten, Navigation und Datenmodell | Konzept, Kapitel 4 und 5 |
| Lösungsvarianten und Architektur | Konzept, Kapitel 6 und 7 |
| API, Kamera, Standort und Karte | Konzept, Kapitel 8 |
| Risiken | Konzept, Kapitel 9 |
| Quellen und KI-Einsatz | Konzept, Kapitel 10 |
| Installation, Start und Testdaten | [README](../README.md) |
| Testfälle und Ergebnisse | [Testprotokoll](Testprotokoll.md) |
| Arbeitsverlauf | [Lernjournal](Lernjournal.md) |
| Projektidee | [Ideensteckbrief](Ideensteckbrief_HufJournal.pdf) |

## 2. Stand der Umsetzung

Alle sechs User Stories sind im Code umgesetzt: Pferde verwalten, Training und Pflege, Verlauf und Fälligkeit, Ausritt mit Momenten, Karte und Wetter.

Die TypeScript-Prüfung, Expo Doctor (20 von 20 Prüfungen) und das Erstellen der Bundles für iOS und Android liefen am 1.1.2027 ohne Fehler. Die Tests auf dem iPhone stehen im [Testprotokoll](Testprotokoll.md).

### Wichtigste Entscheide

- **Speicherung:** localStorage mit einem JSON-Bestand, weil die App ohne Empfang funktionieren muss und die Datenmenge klein ist.
- **Navigation:** Expo Router, weil die Struktur der Ansichten direkt an den Dateien in `src/app` ablesbar ist.
- **Weg auf der Karte:** Die Momente werden verbunden statt per GPS aufgezeichnet, weil der Nutzen bei den Momenten liegt und der Akku geschont wird.

Der Vergleich der Varianten steht im [Konzept, Kapitel 6](Konzept_HufJournal.md).

## 3. Bedienablauf

<!-- Screenshot einfügen: Bild in docs/bilder/ ablegen und den Platzhalter ersetzen durch
     ![Kurze Beschreibung](bilder/dateiname.png)
     Vorher prüfen, dass keine privaten Orte oder Personen zu sehen sind. -->

### 3.1 Pferd erfassen

1. In der Übersicht «Meine Pferde» auf «Pferd erfassen» tippen.
2. Den Namen eingeben. Rasse, Geburtsjahr und Foto sind freiwillig.
3. «Speichern» antippen. Das Pferd erscheint in der Übersicht.

| Übersicht | Formular |
|---|---|
| _[von Roman ergänzen]_ Screenshot `bilder/01-uebersicht.png`: Sieht man ein Pferd mit nächster Fälligkeit? | _[von Roman ergänzen]_ Screenshot `bilder/02-pferd-formular.png`: Sieht man eine Fehlermeldung beim Namen? |

### 3.2 Training oder Pflege erfassen

1. Auf ein Pferd tippen, dann auf «Eintrag».
2. «Training» oder «Pflege» wählen und die Angaben ausfüllen.
3. Bei Pflege bei Bedarf «Nächstes Datum setzen» antippen. Daraus berechnet die App die nächste Fälligkeit.
4. «Speichern» antippen. Der Eintrag steht im Verlauf.

| Pferd mit Verlauf | Eintrag |
|---|---|
| _[von Roman ergänzen]_ Screenshot `bilder/03-pferd-verlauf.png`: Sieht man Fälligkeit und mehrere Einträge? | _[von Roman ergänzen]_ Screenshot `bilder/04-eintrag.png`: Sieht man das nächste Datum? |

### 3.3 Ausritt mit Momenten erfassen

1. Beim Pferd auf «Ausritt» tippen.
2. Unterwegs pro Moment ein Foto aufnehmen oder eine Notiz schreiben und «Moment hinzufügen» antippen. Der Ort wird mitgespeichert, wenn «Aktuellen Ort speichern» eingeschaltet und der Standort erlaubt ist.
3. Die App sichert alles laufend als Entwurf. Nach einem Unterbruch geht es in der Übersicht über «Offenen Ausritt fortsetzen» weiter.
4. Am Schluss die Dauer eingeben und «Ausritt speichern» antippen.

| Ausritt erfassen | Ausritt fortsetzen |
|---|---|
| _[von Roman ergänzen]_ Screenshot `bilder/05-ausritt-erfassen.png`: Sieht man einen gespeicherten Moment? | _[von Roman ergänzen]_ Screenshot `bilder/06-ausritt-fortsetzen.png`: Sieht man den offenen Ausritt in der Übersicht? |

### 3.4 Ausritt ansehen

1. Im Verlauf auf den Ausritt tippen.
2. Angaben, Wetter, Karte und Momente stehen untereinander.
3. Fehlt das Wetter noch, «Wetter laden» antippen. Beim nächsten Start versucht es die App auch von selbst.

| Angaben und Wetter | Karte und Momente |
|---|---|
| _[von Roman ergänzen]_ Screenshot `bilder/07-ausritt-wetter.png`: Sieht man Temperatur, Wetterlage und Quelle? | _[von Roman ergänzen]_ Screenshot `bilder/08-ausritt-karte.png`: Sieht man mehrere Marker und die Linie? |

### 3.5 Bearbeiten und löschen

- **Pferd und Ausritt:** Ansicht öffnen und oben rechts «Bearbeiten» antippen.
- **Training und Pflege:** Eintrag im Verlauf antippen.
- **Löschen:** «Pferd löschen» und «Eintrag löschen» stehen unten im Formular, «Ausritt löschen» unten in der Ausritt-Ansicht. Die App fragt immer nach.

## 4. Nutzertest

| Angabe | |
|---|---|
| Datum | _[von Roman ergänzen]_ Wann fand der Test statt? |
| Testperson | _[von Roman ergänzen]_ Passt sie zur Zielgruppe? (ohne Namen, z. B. «reitet seit 5 Jahren») |
| Aufgaben | _[von Roman ergänzen]_ Was sollte die Person ohne Hilfe erledigen? |
| Gerät | _[von Roman ergänzen]_ Auf welchem Gerät wurde getestet? |

Der Auftrag verlangt zwei Verbesserungen aus dem Test.

| Nr. | Beobachtung | Änderung | Nutzen |
|---|---|---|---|
| 1 | _[von Roman ergänzen]_ Wo hat die Person gezögert oder falsch getippt? | _[von Roman ergänzen]_ Was wurde in der App geändert? | _[von Roman ergänzen]_ Was ist dadurch einfacher? |
| 2 | _[von Roman ergänzen]_ Was hat die Person nicht verstanden oder vermisst? | _[von Roman ergänzen]_ Was wurde in der App geändert? | _[von Roman ergänzen]_ Was ist dadurch einfacher? |

## 5. Bekannte Einschränkungen

- **Android nicht getestet:** Haupttestplattform ist iOS. Die App wird für beide Plattformen gebaut, ein Android-Gerät ist aber nicht vorhanden.
- **Nur in Expo Go:** Es gibt keine eigenständig installierbare App. Zum Starten braucht es den Entwicklungsserver.
- **Daten nur auf dem Gerät:** Es gibt weder Abgleich noch Export noch Sicherung. Geht das Gerät verloren, sind auch die Daten weg.
- **Weg nur ungefähr:** Die Linie auf der Karte verbindet die Momente. Der genaue Weg wird nicht aufgezeichnet.
- **Karte und Wetter brauchen Internet:** Erfassen und Speichern funktionieren ohne Empfang.
- **Wetter begrenzt:** Es gilt für die volle Stunde der Startzeit, bei 14:45 also für 14:00 Uhr. Für Ausritte, die mehr als rund 90 Tage zurückliegen, gibt es keines.
- **Fotos nur mit der Kamera:** Bestehende Bilder aus der Mediathek lassen sich nicht auswählen.
- **Keine Erinnerungen:** Fälligkeiten stehen in der App, es gibt aber keine Push-Nachrichten.
- **Ein offener Ausritt:** Es kann immer nur ein Ausritt als Entwurf offen sein.

Weitere Einschränkungen aus den Tests: _[von Roman ergänzen]_ Welche Fehler hast du gefunden und bewusst nicht behoben?

## 6. Persönliche Reflexion

- **Gut gelungen:** _[von Roman ergänzen]_ Worauf bist du stolz und warum?
- **Schwierig:** Am meisten aufgehalten hat mich die Einrichtung, nicht die App selbst: Codespace, Anmeldungen und Git-Branches mussten zuerst zusammenspielen.
- **Gelernt:** _[von Roman ergänzen]_ Was kannst du jetzt, das du vorher nicht konntest?
- **Arbeit mit KI:** _[von Roman ergänzen]_ Wo hat sie geholfen, wo musstest du korrigieren, und wie hast du sichergestellt, dass du den Code verstehst?
- **Planung:** _[von Roman ergänzen]_ Hat der Zeitplan gestimmt?
- **Nächstes Mal:** Ich habe US1 bis US4 direkt nach dem Umsetzen auf dem iPhone getestet, die Ergebnisse aber nicht aufgeschrieben. Nächstes Mal führe ich das Testprotokoll von Anfang an mit.
