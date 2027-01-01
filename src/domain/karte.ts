import type { Moment, Ort } from './typen';

export type MomentMitOrt = Moment & { ort: Ort };

/** Ausschnitt der Karte: Mitte und sichtbare Breite und Höhe in Grad. */
export type Ausschnitt = Ort & { latitudeDelta: number; longitudeDelta: number };

// 0.01 Grad sind in Nord-Süd-Richtung ungefähr 1 km.
const KLEINSTER_AUSSCHNITT = 0.01;
// Etwas mehr als nötig, damit kein Marker am Rand klebt.
const RAND = 1.5;

/** Kopie in zeitlicher Reihenfolge, das Original bleibt unverändert. */
export function nachZeit(momente: Moment[]): Moment[] {
  return [...momente].sort((a, b) => a.zeitpunkt - b.zeitpunkt);
}

/** Nur die Momente, die auf der Karte stehen können, in zeitlicher Reihenfolge. */
export function momenteMitOrt(momente: Moment[]): MomentMitOrt[] {
  return nachZeit(momente).filter((m): m is MomentMitOrt => m.ort !== null);
}

/** Ausschnitt, in dem alle Orte sichtbar sind. Braucht mindestens einen Ort. */
export function bestimmeAusschnitt(orte: Ort[]): Ausschnitt {
  const breiten = orte.map((o) => o.latitude);
  const laengen = orte.map((o) => o.longitude);
  const sued = Math.min(...breiten);
  const nord = Math.max(...breiten);
  const west = Math.min(...laengen);
  const ost = Math.max(...laengen);
  return {
    latitude: (sued + nord) / 2,
    longitude: (west + ost) / 2,
    latitudeDelta: Math.max((nord - sued) * RAND, KLEINSTER_AUSSCHNITT),
    longitudeDelta: Math.max((ost - west) * RAND, KLEINSTER_AUSSCHNITT),
  };
}
