import { alsZeitText, heute } from './datum';
import type { Ausritt, Moment, Ort, Wetter } from './typen';

// Ein Moment, der gerade erfasst wird. Uhrzeit und Ort kommen beim Speichern dazu.
export type NeuerMoment = { fotoDatei: string | null; notiz: string };

// Ein Ausritt, der noch nicht fertig ist. Die Dauer ist Text, weil sie direkt aus dem Feld kommt.
export type AusrittEntwurf = Omit<Ausritt, 'typ' | 'dauerMin' | 'wetter'> & {
  version: 1;
  offen: boolean; // false = nur zum Bearbeiten geöffnet, noch nichts geändert
  dauer: string;
  neuerMoment: NeuerMoment;
};

const LEERER_MOMENT: NeuerMoment = { fotoDatei: null, notiz: '' };

/** Die id steht von Anfang an fest. So kann ein Ausritt nie doppelt gespeichert werden. */
export function neuerEntwurf(id: string, pferdId: string, jetzt = new Date()): AusrittEntwurf {
  return {
    version: 1,
    offen: true,
    id,
    pferdId,
    datum: heute(),
    startzeit: alsZeitText(jetzt),
    dauer: '',
    route: '',
    gangarten: [],
    boden: null,
    verhalten: null,
    notiz: '',
    startort: null,
    momente: [],
    neuerMoment: LEERER_MOMENT,
  };
}

export function entwurfAusAusritt(ausritt: Ausritt): AusrittEntwurf {
  // typ, dauerMin und wetter gehören nicht in den Entwurf, der Rest wird übernommen.
  const { typ, dauerMin, wetter, ...angaben } = ausritt;
  return {
    ...angaben,
    version: 1,
    offen: false,
    dauer: String(dauerMin),
    neuerMoment: LEERER_MOMENT,
  };
}

export function momentHinzufuegen(entwurf: AusrittEntwurf, moment: Moment): AusrittEntwurf {
  return {
    ...entwurf,
    momente: [...entwurf.momente, moment],
    neuerMoment: LEERER_MOMENT,
  };
}

/** Ohne eigenen Startort zählt der Ort des ersten Moments mit Ort. */
export function bestimmeStartort(entwurf: AusrittEntwurf): Ort | null {
  return entwurf.startort ?? entwurf.momente.find((m) => m.ort !== null)?.ort ?? null;
}

type WetterGrundlage = Pick<Ausritt, 'datum' | 'startzeit' | 'startort'>;

/** Gehört das Wetter noch zum Ausritt? Nur wenn Datum, Startzeit und Ort gleich sind. */
export function gleicheWetterGrundlage(a: WetterGrundlage, b: WetterGrundlage): boolean {
  return (
    a.datum === b.datum &&
    a.startzeit === b.startzeit &&
    a.startort?.latitude === b.startort?.latitude &&
    a.startort?.longitude === b.startort?.longitude
  );
}

/** Bereits geladenes Wetter bleibt, solange die Grundlage gleich ist. */
export function bestimmeWetter(neu: WetterGrundlage, bisher: Ausritt | null): Wetter {
  if (neu.startort === null) return { status: 'nichtVerfuegbar' };
  return bisher !== null && gleicheWetterGrundlage(neu, bisher)
    ? bisher.wetter
    : { status: 'offen' };
}

export function fotosVonMomenten(momente: { fotoDatei: string | null }[]): string[] {
  return momente.flatMap((m) => (m.fotoDatei ? [m.fotoDatei] : []));
}

export function fotosVonEntwurf(entwurf: AusrittEntwurf): string[] {
  return fotosVonMomenten([...entwurf.momente, entwurf.neuerMoment]);
}
