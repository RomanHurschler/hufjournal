// Stellt localStorage in der App bereit. Dahinter speichert expo-sqlite dauerhaft auf dem Gerät.
import 'expo-sqlite/localStorage/install';

import type { Datenbestand } from '@/domain/typen';

const SCHLUESSEL = 'hufjournal.bestand';

/** Lädt den Bestand. Wirft einen Fehler, wenn die Daten nicht lesbar sind. */
export function ladeBestand(): Datenbestand {
  const text = localStorage.getItem(SCHLUESSEL);
  if (text === null) {
    // Erster Start: Es wurde noch nie etwas gespeichert.
    return { version: 1, pferde: [], eintraege: [] };
  }

  const daten = JSON.parse(text) as Partial<Datenbestand> | null;
  if (daten?.version !== 1 || !Array.isArray(daten.pferde) || !Array.isArray(daten.eintraege)) {
    throw new Error('Der gespeicherte Bestand hat ein unbekanntes Format.');
  }
  return { version: 1, pferde: daten.pferde, eintraege: daten.eintraege };
}

/** Schreibt den ganzen Bestand. Wirft einen Fehler, wenn das Speichern nicht klappt. */
export function speichereBestand(bestand: Datenbestand): void {
  localStorage.setItem(SCHLUESSEL, JSON.stringify(bestand));
}
