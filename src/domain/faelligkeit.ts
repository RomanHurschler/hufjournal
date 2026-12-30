import { pflegearten } from './bezeichnungen';
import { formatiereDatum, heute, tageZwischen } from './datum';
import type { Eintrag, Pflege, Pflegeart } from './typen';

export type Faelligkeit = { text: string; ueberfaellig: boolean };

/** Neuster Eintrag zuerst. Am gleichen Tag gilt der zuletzt erfasste als neuer. */
export function neusteZuerst(eintraege: Eintrag[]): Eintrag[] {
  return [...eintraege].reverse().sort((a, b) => b.datum.localeCompare(a.datum));
}

/**
 * Berechnet die nächste Fälligkeit aus den Einträgen eines Pferdes.
 * Pro Pflegeart zählt nur der neuste Eintrag. So ersetzt eine neue Impfung die alte (3.4).
 */
export function naechsteFaelligkeit(
  eintraege: Eintrag[],
  heutigesDatum = heute(),
): Faelligkeit | null {
  const neuste = new Map<Pflegeart, Pflege>();
  for (const eintrag of neusteZuerst(eintraege)) {
    if (eintrag.typ === 'pflege' && !neuste.has(eintrag.pflegeart)) {
      neuste.set(eintrag.pflegeart, eintrag);
    }
  }

  // Von den übrig gebliebenen das früheste Datum suchen.
  let naechste: { art: string; datum: string } | null = null;
  for (const { pflegeart, faelligAm } of neuste.values()) {
    if (faelligAm !== null && (naechste === null || faelligAm < naechste.datum)) {
      naechste = { art: pflegearten[pflegeart], datum: faelligAm };
    }
  }
  if (naechste === null) return null;

  const tage = tageZwischen(heutigesDatum, naechste.datum);
  return {
    text: `${naechste.art} ${zeitangabe(tage)} (${formatiereDatum(naechste.datum)})`,
    ueberfaellig: tage < 0,
  };
}

// Rundet immer ab, damit die Angabe nie mehr Zeit verspricht, als übrig ist.
function zeitangabe(tage: number): string {
  if (tage < 0) return 'überfällig';
  if (tage === 0) return 'heute fällig';
  if (tage === 1) return 'morgen fällig';
  if (tage < 14) return `in ${tage} Tagen`;
  if (tage <= 60) return `in ${Math.floor(tage / 7)} Wochen`;
  // Ein Monat hat im Schnitt gut 30.4 Tage, so ergeben 365 Tage genau 12 Monate.
  return `in ${Math.floor(tage / 30.4)} Monaten`;
}
