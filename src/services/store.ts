// Stellt localStorage in der App bereit. Dahinter speichert expo-sqlite dauerhaft auf dem Gerät.
import 'expo-sqlite/localStorage/install';

import type { AusrittEntwurf } from '@/domain/ausritt';
import type { Datenbestand } from '@/domain/typen';

const SCHLUESSEL = 'hufjournal.bestand';
const ENTWURF_SCHLUESSEL = 'hufjournal.ausritt-entwurf';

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

/** Lädt den angefangenen Ausritt. Wirft einen Fehler, wenn er nicht lesbar ist. */
export function ladeEntwurf(): AusrittEntwurf | null {
  const text = localStorage.getItem(ENTWURF_SCHLUESSEL);
  if (text === null) return null;

  const daten = JSON.parse(text) as Partial<AusrittEntwurf> | null;
  if (daten?.version !== 1 || !Array.isArray(daten.momente) || !daten.neuerMoment) {
    throw new Error('Der gespeicherte Entwurf hat ein unbekanntes Format.');
  }
  return daten as AusrittEntwurf;
}

export function speichereEntwurf(entwurf: AusrittEntwurf): void {
  localStorage.setItem(ENTWURF_SCHLUESSEL, JSON.stringify(entwurf));
}

export function loescheEntwurf(): void {
  localStorage.removeItem(ENTWURF_SCHLUESSEL);
}
