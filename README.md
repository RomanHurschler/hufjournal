# HufJournal

Reit- und Pflegetagebuch als mobile App. Transferarbeit Mobile Apps I (TEKO) von Roman Hurschler.

Anforderungen, Datenmodell und Architektur: [docs/Konzept_HufJournal.md](docs/Konzept_HufJournal.md)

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

## Bekannte Einschränkungen

- Für Ausritte, die mehr als rund 90 Tage zurückliegen, gibt es kein Wetter. Open-Meteo liefert über die verwendete Schnittstelle keine älteren Werte.
- Haupttestplattform ist iOS. Die App wird auch für Android gebaut, dort aber nicht getestet, weil kein Gerät vorhanden ist.
