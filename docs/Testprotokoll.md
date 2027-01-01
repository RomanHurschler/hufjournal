# HufJournal – Testprotokoll

Roman Hurschler · Transferarbeit Mobile Apps I

| Angabe | |
|---|---|
| Gerät und iOS-Version | _[von Roman ergänzen]_ Auf welchem iPhone mit welcher Version? |
| Version von Expo Go | _[von Roman ergänzen]_ Welche Version steht in der App? |
| Getesteter Stand | _[von Roman ergänzen]_ Welcher Commit? (`git log -1 --oneline`) |

Die Kriterien stehen im [Konzept, Kapitel 2](Konzept_HufJournal.md). Die Testdaten sind erfunden und werden beim Testen von Hand erfasst.

- **Ergebnis:** _[von Roman ergänzen]_ Was ist wirklich passiert?
- **Status:** «bestanden» oder «nicht bestanden». Nach einer Korrektur den zweiten Versuch mit Datum ergänzen.

## Übersicht

| Nr. | Testfall | Kriterium | Art | Status | Datum |
|---|---|---|---|---|---|
| T1 | Pferd erfassen | 1.3 | normal | | |
| T2 | Pferd ohne Name speichern | 1.1 | Fehlerfall | | |
| T3 | Eintrag bearbeiten | 2.5 | normal | | |
| T4 | Pferd mit Einträgen löschen | 1.5 | normal | | |
| T5 | Daten nach Neustart vorhanden | 1.7 | normal | | |
| T6 | Leere Übersicht | 1.6 | Randfall | | |
| T7 | Neue Impfung ersetzt alte Fälligkeit | 3.4 | normal | | |
| T8 | Überfällige Impfung | 3.3 | Randfall | | |
| T9 | Kamera ablehnen | 4.4 | Fehlerfall | | |
| T10 | Standort ablehnen | 4.5 | Fehlerfall | | |
| T11 | App während des Ausritts beenden | 4.6 | Randfall | | |
| T12 | Ausritt ohne Empfang speichern, Wetter später laden | 6.2, 6.3 | Fehlerfall | | |
| T13 | Grösste Schrift | 6.6 (Auftrag) | Accessibility | | |
| T14 | Bedienung mit VoiceOver | 6.6 (Auftrag) | Accessibility | | |
| T15 | Ausritt auf der Karte | 5.1, 5.2 | normal | | |

## Testfälle

### T1 – Pferd erfassen

1. «Pferd erfassen» antippen
2. Name, Rasse und Geburtsjahr eingeben, z. B. Luna, Freiberger, 2015
3. «Speichern» und dann «OK» antippen

**Erwartet:** Die App meldet «Luna wurde gespeichert.». Luna steht mit Rasse und Geburtsjahr in der Übersicht.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T2 – Pferd ohne Name speichern

1. «Pferd erfassen» antippen
2. Den Namen leer lassen
3. «Speichern» antippen

**Erwartet:** Beim Feld steht «Fehler: Bitte gib einen Namen ein.». Das Formular bleibt offen, es wird kein Pferd gespeichert.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T3 – Eintrag bearbeiten

**Voraussetzung:** Ein Pferd mit einem Training

1. Das Training im Verlauf antippen
2. Die Dauer ändern
3. «Speichern» und dann «OK» antippen

**Erwartet:** Im Verlauf steht die neue Dauer. Der Eintrag ist nur einmal vorhanden.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T4 – Pferd mit Einträgen löschen

**Voraussetzung:** Zwei Pferde, eines davon mit Einträgen

1. Das Pferd mit Einträgen öffnen und «Bearbeiten» antippen
2. «Pferd löschen» und zuerst «Abbrechen» antippen
3. Nochmals «Pferd löschen» und dann «Löschen» antippen

**Erwartet:** Nach «Abbrechen» ist noch alles da. Nach «Löschen» erscheint die Übersicht ohne dieses Pferd. Das andere Pferd ist unverändert.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T5 – Daten nach Neustart vorhanden

**Voraussetzung:** Ein Pferd mit Foto und mindestens einem Eintrag

1. Expo Go ganz schliessen (nach oben wegwischen)
2. Die App wieder öffnen

**Erwartet:** Pferd, Foto und Einträge sind unverändert da.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T6 – Leere Übersicht

**Voraussetzung:** Kein Pferd erfasst (beim ersten Start oder nach dem Löschen aller Pferde)

1. Die Übersicht öffnen

**Erwartet:** Es steht «Noch keine Pferde» mit dem Hinweis, auf «Pferd erfassen» zu tippen.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T7 – Neue Impfung ersetzt alte Fälligkeit

**Voraussetzung:** Ein Pferd ohne andere Pflegeeinträge

1. Pflege «Impfung» mit Datum vor einer Woche und nächstem Datum in 3 Wochen speichern
2. Die Fälligkeit beim Pferd ansehen
3. Eine zweite Impfung mit Datum heute und nächstem Datum in einem Jahr speichern

**Erwartet:** Zuerst steht «Impfung in 3 Wochen» mit Datum. Danach zeigen Übersicht und Detailansicht nur noch das Datum der neuen Impfung.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T8 – Überfällige Impfung

**Voraussetzung:** Ein Pferd ohne andere Pflegeeinträge

1. Pflege «Impfung» mit Datum vor zwei Wochen und nächstem Datum gestern speichern
2. Detailansicht und Übersicht ansehen

**Erwartet:** An beiden Orten steht «Impfung überfällig» mit Datum. Das ist auch ohne die rote Farbe verständlich.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T9 – Kamera ablehnen

**Voraussetzung:** Kamera für Expo Go in den iPhone-Einstellungen ausgeschaltet

1. Bei einem Pferd «Ausritt» antippen
2. «Foto aufnehmen» antippen
3. Eine Notiz schreiben und «Moment hinzufügen» antippen

**Erwartet:** Die App meldet «Kein Zugriff auf die Kamera» und stürzt nicht ab. Der Moment wird mit der Notiz gespeichert.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

Danach die Berechtigung wieder einschalten.

### T10 – Standort ablehnen

**Voraussetzung:** Standort für Expo Go in den iPhone-Einstellungen auf «Nie»

1. Bei einem Pferd «Ausritt» antippen
2. Eine Notiz schreiben, «Aktuellen Ort speichern» eingeschaltet lassen
3. «Moment hinzufügen» antippen

**Erwartet:** Es steht «Moment ohne Ort gespeichert, weil der Standort nicht erlaubt ist.». Der Moment trägt den Hinweis «ohne Ort».

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

Danach die Berechtigung wieder einschalten.

### T11 – App während des Ausritts beenden

1. Bei einem Pferd «Ausritt» antippen und einen Moment mit Foto hinzufügen
2. Die Dauer eingeben, aber nicht speichern
3. Expo Go ganz schliessen und die App wieder öffnen
4. «Offenen Ausritt fortsetzen» antippen

**Erwartet:** Der Moment mit Foto und die Dauer sind noch da.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T12 – Ausritt ohne Empfang speichern, Wetter später laden

**Voraussetzung:** Ein offener Ausritt mit Dauer und einem Moment mit Ort

1. Flugmodus einschalten, WLAN ausschalten
2. «Ausritt speichern» antippen und den Abschnitt «Wetter» ansehen
3. Flugmodus ausschalten
4. «Wetter laden» antippen

**Erwartet:** Der Ausritt ist gespeichert. Beim Wetter steht «Noch nicht geladen.» mit einer Meldung zur fehlenden Verbindung. Nach dem Laden stehen Temperatur und Wetterlage da.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T13 – Grösste Schrift

**Voraussetzung:** iPhone-Einstellungen → Bedienungshilfen → Anzeige & Textgrösse → Grösserer Text, auf die grösste Stufe stellen

1. Übersicht, Pferd-Detail und alle drei Formulare öffnen
2. Einen Ausritt mit Wetter, Karte und Momenten öffnen
3. Jeweils bis ganz nach unten scrollen

**Erwartet:** Alle Texte sind lesbar und nicht störend abgeschnitten. Nichts überlappt, alle Knöpfe sind erreichbar.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T14 – Bedienung mit VoiceOver

**Voraussetzung:** iPhone-Einstellungen → Bedienungshilfen → VoiceOver einschalten

1. Mit Wischen durch Übersicht und Pferd-Detail gehen
2. Ein Pferd ohne Name speichern, danach mit Name
3. Einen Ausritt mit Wetter, Karte und Momenten durchgehen

**Erwartet:** Alle Knöpfe und Felder haben eine verständliche Beschriftung, die Reihenfolge ist logisch. Die Fehlermeldung wird vorgelesen. Die Momente sind auch ohne die Karte verständlich.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

### T15 – Ausritt auf der Karte

**Voraussetzung:** Standort für Expo Go erlaubt, Internetverbindung

1. Bei einem Pferd «Ausritt» antippen
2. Eine Notiz schreiben, «Aktuellen Ort speichern» eingeschaltet lassen und «Moment hinzufügen» antippen
3. Ein paar hundert Meter weitergehen und einen zweiten Moment hinzufügen
4. Die Dauer eingeben und «Ausritt speichern» antippen
5. Den Abschnitt «Karte» ansehen und beide Marker antippen

**Erwartet:** Beide Momente erscheinen als Marker am richtigen Ort, beim Antippen stehen Uhrzeit und Notiz. Eine Linie verbindet sie in zeitlicher Reihenfolge. Darunter steht, dass die Linie nur den ungefähren Weg zeigt.

| Ergebnis | Status | Datum |
|---|---|---|
| | | |

## Festgestellte Fehler

| Testfall | Fehler | Korrektur | Nachtest |
|---|---|---|---|
| _[von Roman ergänzen]_ Bei welchem Test? | _[von Roman ergänzen]_ Was war falsch? | _[von Roman ergänzen]_ Was wurde geändert, oder warum nicht? | _[von Roman ergänzen]_ Wann und mit welchem Ergebnis? |
