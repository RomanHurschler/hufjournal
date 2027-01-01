# HufJournal – Anforderungen und Konzept

Roman Hurschler · Transferarbeit Mobile Apps I · Teilaufgabe 2 · Stand vom 1.1.2027

## 1. Ausgangslage

| Punkt | Beschreibung |
|---|---|
| Zielgruppe | Freizeitreiterinnen und -reiter mit eigenem Pferd oder Reitbeteiligung |
| Nutzungssituation | Im Stall und unterwegs auf dem Ausritt, oft mit wenig Zeit und ohne sicheren Empfang |
| Problem | Termine, Impfungen und Fotos zum Pferd sind auf Kalender, Pferdepass und Chat verteilt |
| Nutzen | Alles zum Pferd ist an einem Ort. Man sieht, was zuletzt war und was als Nächstes fällig ist |

### Kernfunktionen nach Priorität

1. Pferde verwalten
2. Einträge erfassen: Training, Pflege und Ausritt mit Momenten
3. Verlauf pro Pferd mit Hinweis auf die nächste Fälligkeit

## 2. User Stories und Abnahmekriterien

### US1 – Pferd verwalten (Kernfunktion 1)

Als Reiterin möchte ich meine Pferde erfassen, bearbeiten und löschen, damit ich alle Angaben pro Pferd an einem Ort habe.

- **1.1** Name ist Pflicht. Ohne Name wird nicht gespeichert und beim Feld steht eine Fehlermeldung.
- **1.2** Rasse, Geburtsjahr und Foto sind freiwillig. Das Geburtsjahr ist eine vierstellige Zahl und liegt nicht in der Zukunft.
- **1.3** Nach dem Speichern erscheint das Pferd in der Übersicht und die App bestätigt das Speichern.
- **1.4** Änderungen sind sofort in Übersicht und Detailansicht sichtbar.
- **1.5** Vor dem Löschen fragt die App nach. Danach sind das Pferd, seine Einträge und die Fotos weg.
- **1.6** Ohne Pferde zeigt die Übersicht einen Hinweis, wie man das erste Pferd erfasst.
- **1.7** Pferde und Änderungen sind nach einem vollständigen Neustart noch vorhanden.
- **1.8** Können die Daten nicht geladen werden, erscheint eine Meldung mit «Erneut versuchen». Der gespeicherte Bestand wird dabei nicht überschrieben.

### US2 – Training und Pflege erfassen (Kernfunktion 2)

Als Reiterin möchte ich Training und Pflege zu einem Pferd erfassen, damit ich später weiss, wann was gemacht wurde.

- **2.1** Jeder Eintrag gehört zum ausgewählten Pferd.
- **2.2** Art und Datum sind Pflicht. Das Datum liegt nicht in der Zukunft.
- **2.3** Bei Training ist die Dauer Pflicht (ganze Minuten, grösser als 0).
- **2.4** Bei Pflege kann man ein nächstes Datum setzen. Es muss nach dem Eintragsdatum liegen.
- **2.5** Einträge lassen sich bearbeiten und nach einer Rückfrage löschen.
- **2.6** Schlägt das Speichern fehl, erscheint eine Meldung und die Eingaben bleiben im Formular.

### US3 – Verlauf und Fälligkeit sehen (Kernfunktion 3)

Als Reiterin möchte ich den Verlauf und die nächste Fälligkeit eines Pferdes sehen, damit ich keinen Termin wie die Impfung vergesse.

- **3.1** Der Verlauf zeigt alle Einträge des Pferdes, der neuste steht oben.
- **3.2** Übersicht und Detailansicht zeigen die nächste Fälligkeit als Text, z. B. «Impfung in 3 Wochen».
- **3.3** Ist das Datum vorbei, steht «Impfung überfällig». Die Information ist auch ohne Farbe verständlich.
- **3.4** Eine neue Impfung ersetzt die Fälligkeit der alten.
- **3.5** Ohne Einträge steht ein Hinweis statt einer leeren Fläche.

### US4 – Ausritt mit Momenten erfassen (Kernfunktion 2)

Als Reiter möchte ich unterwegs Momente mit Foto und Ort festhalten, damit ich später weiss, wo etwas passiert ist.

- **4.1** Ein Ausritt hat Datum, Startzeit und Dauer (Pflicht) sowie Routenname, Gangarten, Boden, Verhalten und Notiz (freiwillig).
- **4.2** Ein Moment braucht mindestens ein Foto oder eine Notiz. Die Uhrzeit setzt die App.
- **4.3** Kamera und Standort werden erst angefragt, wenn man sie braucht.
- **4.4** Lehnt man die Kamera ab oder bricht die Aufnahme ab, kann man den Moment mit Notiz speichern.
- **4.5** Lehnt man den Standort ab, wird der Moment ohne Ort gespeichert. Die App stürzt nicht ab.
- **4.6** Wird die App während des Ausritts beendet, sind der Entwurf und seine Momente beim nächsten Start noch da.

### US5 – Ausritt auf der Karte ansehen (Kernfunktion 3)

Als Reiter möchte ich die Momente eines Ausritts auf einer Karte sehen, damit ich weiss, wo sie waren und wo der Ausritt ungefähr durchging.

- **5.1** Jeder Moment mit Ort erscheint als Marker.
- **5.2** Ab zwei Orten verbindet eine Linie die Momente in zeitlicher Reihenfolge. Die Ansicht sagt, dass dies nur der ungefähre Weg ist.
- **5.3** Momente ohne Ort stehen trotzdem in der Liste.
- **5.4** Hat kein Moment einen Ort, steht ein Hinweis statt der Karte.

### US6 – Wetter zum Ausritt (Zusatz zu Kernfunktion 2)

Als Reiter möchte ich das Wetter vom Ausritt gespeichert haben, damit ich das Verhalten des Pferdes später besser einordnen kann.

- **6.1** Die App speichert Temperatur und Wetterlage zur Startzeit am Ort des Ausritts.
- **6.2** Ohne Empfang wird der Ausritt trotzdem gespeichert. Das Wetter steht auf «noch nicht geladen».
- **6.3** Das Wetter wird beim nächsten App-Start oder über «Wetter laden» nachgeladen, mit den Werten von damals.
- **6.4** Ohne Ort steht «kein Wetter verfügbar».
- **6.5** Fehler der API führen zu einer verständlichen Meldung, nicht zu einem Absturz.

## 3. Abgrenzung

Nicht in der ersten Version:

- Login, Cloud, Backend und Teilen mit der Reitbeteiligung
- Push-Erinnerungen
- GPS-Aufzeichnung der ganzen Route
- Wetter bei Training und Pflege (nur bei Ausritten)

## 4. Ansichten und Navigation

| Ansicht | Route (Expo Router) | Erreichbar über |
|---|---|---|
| Pferdeübersicht | `/` | Start |
| Pferd-Formular | `/pferd/formular` | «+» oder «Bearbeiten» |
| Pferd-Detail mit Verlauf | `/pferd/[id]` | Tipp auf ein Pferd |
| Eintrag-Formular (Training, Pflege) | `/eintrag/formular` | «+ Eintrag» oder Tipp auf einen Eintrag |
| Ausritt erfassen | `/ausritt/formular` | «+ Ausritt» oder «Bearbeiten» |
| Ausritt-Detail mit Karte | `/ausritt/[id]` | Tipp auf einen Ausritt im Verlauf |

Die Navigation ist ein Stack, weil der Ablauf immer von der Übersicht in die Tiefe geht.

## 5. Datenmodell

```mermaid
erDiagram
  PFERD ||--o{ EINTRAG : hat
  EINTRAG ||--o{ MOMENT : "enthält (nur Ausritt)"
```

```ts
type Ort = { latitude: number; longitude: number };

type Pferd = {
  id: string;                 // UUID
  name: string;
  rasse: string | null;
  geburtsjahr: number | null;
  fotoDatei: string | null;   // nur Dateiname, nicht der ganze Pfad
};

type EintragBasis = {
  id: string;
  pferdId: string;
  datum: string;              // JJJJ-MM-TT
  notiz: string;
};

type Training = EintragBasis & {
  typ: 'training';
  trainingsart: 'dressur' | 'springen' | 'longe' | 'bodenarbeit' | 'sonstiges';
  dauerMin: number;
};

type Pflege = EintragBasis & {
  typ: 'pflege';
  pflegeart: 'impfung' | 'tierarzt' | 'hufschmied' | 'entwurmung' | 'zahnkontrolle' | 'sonstiges';
  faelligAm: string | null;   // nächstes Datum, JJJJ-MM-TT
};

type Ausritt = EintragBasis & {
  typ: 'ausritt';
  startzeit: string;          // HH:MM
  dauerMin: number;
  route: string;
  gangarten: ('schritt' | 'trab' | 'galopp')[];
  boden: 'trocken' | 'nass' | 'tief' | 'gefroren' | null;
  verhalten: 'ruhig' | 'guckig' | 'nervoes' | null;
  startort: Ort | null;       // für das Wetter
  wetter: Wetter;
  momente: Moment[];
};

type Moment = {
  id: string;
  zeitpunkt: number;          // Zeitstempel in ms
  fotoDatei: string | null;
  ort: Ort | null;
  notiz: string;
};

type Wetter =
  | { status: 'offen' }             // wird nachgeladen
  | { status: 'nichtVerfuegbar' }   // z. B. kein Ort
  | { status: 'geladen'; temperaturC: number; code: number };

type Eintrag = Training | Pflege | Ausritt;

type Datenbestand = { version: 1; pferde: Pferd[]; eintraege: Eintrag[] };
```

### Regeln

- **Fälligkeit:** Pro Pferd und Pflegeart zählt nur der neuste Eintrag. Angezeigt wird das früheste `faelligAm` davon. Die Fälligkeit wird berechnet und nicht separat gespeichert.
- **Startort:** Er wird auf Knopfdruck aus dem aktuellen Standort bestimmt, damit die App den Standort erst abfragt, wenn man ihn braucht. Ohne Startort zählt der Ort des ersten Moments.
- **Entwurf:** Es gibt höchstens einen offenen Ausritt. Er wird nach jeder Änderung unter einem eigenen Schlüssel gesichert, auch beim Bearbeiten eines bestehenden Ausritts.
- **Löschen:** Zuerst wird der Datenbestand gespeichert, danach werden die Fotodateien entfernt.
- **Fotos:** Die Bilddatei wird in den Dokumentordner der App kopiert. Im Datensatz steht nur der Dateiname.

## 6. Lösungsvarianten

### 6.1 Speicherung

| Kriterium | A: localStorage mit JSON | B: SQLite-Tabellen | C: Backend mit MongoDB |
|---|---|---|---|
| Funktioniert ohne Empfang | ja | ja | nein, nur mit Zusatzaufwand |
| Aufwand | klein | mittel (Tabellen, SQL, Migration) | gross (Server, Hosting, Zugriffsschutz) |
| Beziehungen und Abfragen | im Code | sehr gut | gut |
| Eignung für grosse Datenmengen | begrenzt, schreibt immer alles | gut | gut |
| Im Unterricht behandelt | ja, Unit 5 | nein, nur als Speicher hinter A | ja, Unit 6 und 7 |

**Wahl: Variante A.** Es geht um wenige Pferde und einige hundert Einträge mit reinem Text. Die Fotos liegen als Dateien daneben. Alles steht unter **einem** Schlüssel. So wird beim Löschen eines Pferdes in einem Schritt gespeichert und es bleiben keine verwaisten Einträge zurück. Der Entwurf eines Ausritts hat einen eigenen Schlüssel.

**Nachteil:** Bei jeder Änderung wird der ganze Bestand geschrieben. Der Zugriff liegt deshalb in einer eigenen Datei. Ein Wechsel auf Variante B betrifft dann vor allem diese Datei.

### 6.2 Navigation

| Kriterium | A: Expo Router | B: React Navigation direkt |
|---|---|---|
| Prinzip | Dateien in `src/app` sind die Ansichten | Navigator wird im Code aufgebaut |
| Im Kurs verwendet | Startup-App, Karte, TrailScout | Navigation/MyJournal, Navigation/Stack |
| Detailansicht | `/pferd/[id]` | Parameter im Navigator |

**Wahl: Variante A.** Die Startup-App ist bereits so aufgebaut und die Struktur ist an den Dateien ablesbar.

### 6.3 Weg auf der Karte

| Kriterium | A: Momente verbinden | B: GPS aufzeichnen |
|---|---|---|
| Genauigkeit | ungefähr | genau |
| Akku | kaum Verbrauch | hoher Verbrauch |
| Aufwand und Risiko | klein | gross, Aufzeichnung bei gesperrtem Handy ist heikel |

**Wahl: Variante A.** Der Nutzen liegt bei den Momenten, nicht beim genauen Weg.

## 7. Architektur

### Herleitung aus den Anforderungen

| Anforderung | Folge für die Architektur |
|---|---|
| Kein sicherer Empfang im Stall und unterwegs (Kapitel 1, 6.2) | Alle Daten liegen lokal auf dem Gerät. Nur Karte und Wetter brauchen das Netz, das Wetter wird nachgeladen |
| Änderungen sind sofort überall sichtbar (1.4, 3.2) | Ein gemeinsamer State (`journal-context.tsx`) statt eigener Daten pro Ansicht |
| Ein Pferd mit allen Einträgen löschen (1.5) | Ein Bestand unter einem Schlüssel, der in einem Schritt gespeichert wird |
| Lade- und Speicherfehler zeigen, nichts überschreiben (1.8, 2.6) | Zuerst speichern, dann den State aktualisieren. Nach einem Ladefehler ist das Speichern gesperrt |
| Die App kann unterwegs beendet werden (4.6) | Der Entwurf hat einen eigenen Schlüssel und wird nach jeder Änderung gesichert |
| Kamera oder Standort können abgelehnt werden (4.3–4.5) | Eigene Dienste, die jeden Ausgang als Ergebnis melden. Die Ansicht entscheidet, was sie zeigt |
| Klare Regeln für Eingaben und Fälligkeit (1.1, 2.2–2.4, 3.4) | Fachlogik ohne UI in `src/domain`, dadurch einzeln prüfbar |
| Gleiche Bedienung in allen Ansichten, Accessibility (3.3) | Gemeinsame Komponenten mit Beschriftung, Kontrast und grossen Tippflächen |

### Schichten

```mermaid
flowchart TD
  A[Ansichten<br/>src/app] --> B[Komponenten<br/>src/components]
  A --> C[Gemeinsamer State<br/>src/state/journal-context]
  A --> D[Fachlogik<br/>src/domain]
  C --> D
  C --> E[Datenzugriff und Dienste<br/>src/services]
  E --> F[(localStorage)]
  E --> G[(Fotodateien)]
  E --> H[Open-Meteo]
  A --> I[Kamera und Standort<br/>src/services]
```

| Schicht | Aufgabe | Beispiele |
|---|---|---|
| Ansichten | Anzeigen, Eingaben annehmen | `index.tsx`, `pferd/[id].tsx` |
| Komponenten | Mehrfach verwendete Bausteine | `Karte`, `FormularFeld`, `AuswahlChips`, `ListenKarte`, `LeerHinweis` |
| State | Daten für alle Ansichten, Laden und Speichern auslösen | `journal-context.tsx` |
| Fachlogik | Prüfen und Berechnen, ohne UI | `validierung.ts`, `faelligkeit.ts`, `karte.ts`, `wetter.ts` |
| Dienste | Speicher, Fotos, Standort, Wetter | `store.ts`, `fotos.ts`, `standort.ts`, `wetter.ts` |

**Ablauf beim Speichern:** Eingaben prüfen → speichern → erst bei Erfolg State aktualisieren und bestätigen. Bei einem Fehler bleibt das Formular ausgefüllt.

## 8. API und Gerätefunktionen

**Open-Meteo**

- Kein Schlüssel nötig bei nicht kommerzieller Nutzung
- Limit: 600 Abfragen pro Minute und 10'000 pro Tag. Pro Ausritt braucht es normalerweise eine.
- Lizenz CC BY 4.0: Die App nennt Open-Meteo als Quelle.
- Abfrage der Stundenwerte (`hourly`) mit `start_date` und `end_date` des Ausritts, nicht `current`
- Übertragen werden nur Datum und auf zwei Nachkommastellen (rund 1 km) gerundete Koordinaten, keine Angaben zu Person oder Pferd.

**Kamera** (`expo-image-picker`): Foto zu Pferd und Moment.

**Standort** (`expo-location`): einmalige Abfrage pro Moment und beim Start des Ausritts, keine dauernde Verfolgung.

**Karte** (`react-native-maps`): läuft in Expo Go ohne eigenen Google-Schlüssel. iOS zeigt Apple Maps, Android Google Maps.

## 9. Risiken

| Risiko | Massnahme |
|---|---|
| Umfang ist gross für 30 Stunden | Reihenfolge: US1, US2, US3, dann US4, US5, US6 |
| Kein Empfang unterwegs | Alles lokal speichern, Wetter nachladen |
| App wird unterwegs beendet | Entwurf nach jeder Änderung speichern |
| Wetter für alte Ausritte | Ausritte, die über 90 Tage zurückliegen, gezielt testen. Sonst «nicht verfügbar» anzeigen |
| Unterschiede zwischen iOS und Android | Haupttest auf dem eigenen iPhone. Ein Android-Gerät ist nicht vorhanden. Die App wird trotzdem für beide Plattformen gebaut, der fehlende Android-Test steht als bekannte Einschränkung in der Dokumentation |

## 10. Quellen und Hilfsmittel

- Kursunterlagen Mobile Development, Units 1–7, und Kurs-Repository `camenzro-teko/mobile-development`
- Open-Meteo: https://open-meteo.com/en/docs und https://open-meteo.com/en/terms
- Expo, Karte: https://docs.expo.dev/versions/latest/sdk/map-view/
- Expo, Kamera und Standort: https://docs.expo.dev/versions/v58.0.0/sdk/imagepicker/ und https://docs.expo.dev/versions/v58.0.0/sdk/location/
- Karte, Marker und Linie: https://github.com/react-native-maps/react-native-maps
- Symbole: Material Community Icons über `@expo/vector-icons`
- Expo-Vorlage `default@sdk-58` als Grundlage für Konfiguration und Platzhalter-Icons

Vergleich mit dem Kurs-Repository am 1.1.2027 (Stand `d3482ab`): Ein zeilenweiser Vergleich von `src` fand keine wörtlich übernommenen Abschnitte. _[von Roman ergänzen]_ Dienten Kursbeispiele als Vorlage, z. B. MyJournal für den Aufbau von `journal-context.tsx`?

### KI-Einsatz

| Datum | Werkzeug | Zweck | Eigene Prüfung und Anpassungen |
|---|---|---|---|
| 30.12.2026 | Claude (Anthropic) | Entwurf dieses Konzepts | _[von Roman ergänzen]_ Was hast du geprüft, geändert oder verworfen? |
| 30.12.2026 | Claude Code (Anthropic) | Expo-Projekt und Codespace-Konfiguration aufgesetzt, Testseite für Kamera, Standort und Karte erstellt | _[von Roman ergänzen]_ Lief die Testseite auf dem iPhone, und was hast du ausprobiert? |
| 30.12.2026 | Claude Code (Anthropic) | US1 umgesetzt: Speicherung, State, Validierung, Komponenten und Ansichten für Pferde. Logik mit einem Testskript geprüft | _[von Roman ergänzen]_ Welche Kriterien hast du getestet, und kannst du das Speichern erklären? |
| 30.12.2026 | Claude Code (Anthropic) | US2 umgesetzt: Formular, Validierung und Liste für Training und Pflege. Logik mit einem Testskript geprüft | _[von Roman ergänzen]_ Welche falschen Eingaben hast du ausprobiert? |
| 30.12.2026 | Claude Code (Anthropic) | US3 umgesetzt: Berechnung und Anzeige der nächsten Fälligkeit. Logik mit einem Testskript geprüft | _[von Roman ergänzen]_ Mit welchen Daten hast du die Fälligkeit nachgerechnet? |
| 30.12.2026 | Claude Code (Anthropic) | US4 umgesetzt: Ausritt mit Momenten, Foto, Standort und gesichertem Entwurf. Logik mit einem Testskript geprüft | _[von Roman ergänzen]_ Was hast du bei Ablehnung und Abbruch beobachtet? |
| 30.12.2026 | Claude Code (Anthropic) | Oberfläche auf Romans Wunsch übersichtlicher gestaltet: Karten, Symbole, zuklappbare Bereiche | _[von Roman ergänzen]_ Was hat dich vorher gestört, und passt es jetzt? |
| 30.12.2026 | Claude (Anthropic) | HTML-Präsentation erstellt | _[von Roman ergänzen]_ Was hast du geprüft oder angepasst, und kannst du jede Folie frei erklären? |
| 1.1.2027 | Claude Code (Anthropic) | US5 umgesetzt: Karte mit Markern und Linie in der Ausritt-Ansicht. Logik mit einem Testskript geprüft | _[von Roman ergänzen]_ Stimmten Marker, Linie und Reihenfolge mit dem Ausritt überein? |
| 1.1.2027 | Claude Code (Anthropic) | US6 umgesetzt: Wetter bei Open-Meteo abrufen, nachladen und anzeigen. Logik mit einem Testskript und der echten API geprüft | _[von Roman ergänzen]_ Hast du das Wetter mit einer anderen Quelle verglichen und ohne Empfang getestet? |
| 1.1.2027 | Claude Code (Anthropic) | Dokumentation, Testprotokoll und Lernjournal vorbereitet, Konzept und README ergänzt, Code mit dem Kurs-Repository verglichen | _[von Roman ergänzen]_ Welche Aussagen hast du geprüft und angepasst? |
