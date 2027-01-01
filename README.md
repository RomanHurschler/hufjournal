# HufJournal

Reit- und Pflegetagebuch als mobile App. Transferarbeit Mobile Apps I (TEKO) von Roman Hurschler.

## Dokumente

- [Dokumentation](docs/Dokumentation.md): Einstieg, Bedienablauf, Nutzertest, Einschränkungen, Reflexion
- [Konzept](docs/Konzept_HufJournal.md): Anforderungen, Datenmodell, Architektur, Quellen und KI-Einsatz
- [Testprotokoll](docs/Testprotokoll.md)
- [Lernjournal](docs/Lernjournal.md)
- [Ideensteckbrief](docs/Ideensteckbrief_HufJournal.pdf)

## Stand

US1 (Pferde verwalten), US2 (Training und Pflege erfassen), US3 (Verlauf und Fälligkeit), US4 (Ausritt mit Momenten), US5 (Ausritt auf der Karte) und US6 (Wetter zum Ausritt) sind umgesetzt.

## Voraussetzungen

- GitHub Codespaces oder ein Rechner mit Node.js 24
- Smartphone mit Expo Go, passend zu Expo SDK 58
- Kostenloses Expo-Konto. Auf dem iPhone müssen Expo Go und Expo CLI mit demselben Konto angemeldet sein.

## Starten

```sh
npm ci              # Pakete installieren
npx expo login --no-browser   # einmalig anmelden, im Codespace ohne Browser
npm run tunnel      # Entwicklungsserver mit Tunnel starten
```

Danach den QR-Code mit der iPhone-Kamera scannen. Die App öffnet sich in Expo Go.

TypeScript prüfen: `npm run typecheck`

## Testdaten

Die App startet leer und enthält keine Testdaten. Zum Ausprobieren erfasst man sie von Hand, zum Beispiel:

1. Pferd «Luna», Freiberger, Geburtsjahr 2015
2. Training «Longe» von heute, 45 Minuten
3. Pflege «Impfung» von letzter Woche mit nächstem Datum in 3 Wochen
4. Ausritt von heute mit zwei Momenten an verschiedenen Orten

Die Daten liegen nur auf dem Gerät. Für das Wetter gehen Datum und gerundeter Ort eines Ausritts an Open-Meteo. Weitere Abläufe stehen im [Testprotokoll](docs/Testprotokoll.md).

## Bekannte Einschränkungen

Die vollständige Liste steht in der [Dokumentation, Kapitel 5](docs/Dokumentation.md).

- Für Ausritte, die mehr als rund 90 Tage zurückliegen, gibt es kein Wetter. Open-Meteo liefert über die verwendete Schnittstelle keine älteren Werte.
- Haupttestplattform ist iOS. Die App wird auch für Android gebaut, dort aber nicht getestet, weil kein Gerät vorhanden ist.
