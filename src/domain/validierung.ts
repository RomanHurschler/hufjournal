import { bestimmeStartort, type AusrittEntwurf, type NeuerMoment } from './ausritt';
import { alsDatumText, alsZeitText, heute } from './datum';
import type { Ausritt, Pflege, Pflegeart, Training, Trainingsart } from './typen';

// Texte aus dem Formular, noch ungeprüft.
export type PferdEingaben = { name: string; rasse: string; geburtsjahr: string };

export type PferdFehler = { name?: string; geburtsjahr?: string };

export type PferdAngaben = { name: string; rasse: string | null; geburtsjahr: number | null };

export type PferdPruefung =
  | { gueltig: true; angaben: PferdAngaben }
  | { gueltig: false; fehler: PferdFehler };

/** Prüft die Eingaben (1.1, 1.2) und wandelt sie in saubere Werte um. */
export function pruefePferd(
  eingaben: PferdEingaben,
  aktuellesJahr = new Date().getFullYear(),
): PferdPruefung {
  const name = eingaben.name.trim();
  const rasse = eingaben.rasse.trim();
  const jahrText = eingaben.geburtsjahr.trim();
  const fehler: PferdFehler = {};

  if (name === '') {
    fehler.name = 'Bitte gib einen Namen ein.';
  }

  if (jahrText !== '') {
    // Genau vier Ziffern, die erste nicht 0.
    if (!/^[1-9]\d{3}$/.test(jahrText)) {
      fehler.geburtsjahr = 'Bitte gib das Jahr mit vier Ziffern ein, z. B. 2015.';
    } else if (Number(jahrText) > aktuellesJahr) {
      fehler.geburtsjahr = 'Das Geburtsjahr darf nicht in der Zukunft liegen.';
    }
  }

  if (fehler.name || fehler.geburtsjahr) {
    return { gueltig: false, fehler };
  }
  return {
    gueltig: true,
    angaben: {
      name,
      rasse: rasse === '' ? null : rasse,
      geburtsjahr: jahrText === '' ? null : Number(jahrText),
    },
  };
}

export type EintragEingaben = {
  typ: 'training' | 'pflege';
  trainingsart: Trainingsart | null;
  pflegeart: Pflegeart | null;
  datum: string;
  dauer: string;
  faelligAm: string | null;
  notiz: string;
};

export type EintragFehler = { art?: string; datum?: string; dauer?: string; faelligAm?: string };

// Omit entfernt Felder aus einem Typ. id und pferdId ergänzt der State beim Speichern.
export type EintragAngaben =
  | Omit<Training, 'id' | 'pferdId'>
  | Omit<Pflege, 'id' | 'pferdId'>;

export type EintragPruefung =
  | { gueltig: true; angaben: EintragAngaben }
  | { gueltig: false; fehler: EintragFehler };

const DAUER_FEHLER = 'Bitte gib die Dauer in ganzen Minuten ein, z. B. 45.';

/** Nur Ziffern und grösser als 0, also keine Kommazahlen und keine negativen Werte. */
function leseDauer(text: string): number | null {
  const dauer = text.trim();
  return /^\d+$/.test(dauer) && Number(dauer) > 0 ? Number(dauer) : null;
}

/** Prüft Training und Pflege (2.2 bis 2.4). */
export function pruefeEintrag(eingaben: EintragEingaben, heutigesDatum = heute()): EintragPruefung {
  const { typ, trainingsart, pflegeart, datum, faelligAm } = eingaben;
  const notiz = eingaben.notiz.trim();
  const fehler: EintragFehler = {};

  if (datum > heutigesDatum) {
    fehler.datum = 'Das Datum darf nicht in der Zukunft liegen.';
  }

  if (typ === 'training') {
    const dauerMin = leseDauer(eingaben.dauer);
    if (dauerMin === null) {
      fehler.dauer = DAUER_FEHLER;
    }
    if (trainingsart === null) {
      fehler.art = 'Bitte wähle eine Trainingsart.';
    } else if (dauerMin !== null && Object.keys(fehler).length === 0) {
      return { gueltig: true, angaben: { typ, trainingsart, datum, dauerMin, notiz } };
    }
  } else {
    if (faelligAm !== null && faelligAm <= datum) {
      fehler.faelligAm = 'Das nächste Datum muss nach dem Datum des Eintrags liegen.';
    }
    if (pflegeart === null) {
      fehler.art = 'Bitte wähle eine Pflegeart.';
    } else if (Object.keys(fehler).length === 0) {
      return { gueltig: true, angaben: { typ, pflegeart, datum, faelligAm, notiz } };
    }
  }
  return { gueltig: false, fehler };
}

/** Ein Moment braucht ein Foto oder eine Notiz (4.2). Gibt die Fehlermeldung zurück oder null. */
export function pruefeMoment(moment: NeuerMoment): string | null {
  return moment.fotoDatei === null && moment.notiz.trim() === ''
    ? 'Bitte nimm ein Foto auf oder schreib eine Notiz.'
    : null;
}

export type AusrittFehler = {
  datum?: string;
  startzeit?: string;
  dauer?: string;
  neuerMoment?: string;
};

// Das Wetter ergänzt der State beim Speichern.
export type AusrittAngaben = Omit<Ausritt, 'wetter'>;

export type AusrittPruefung =
  | { gueltig: true; angaben: AusrittAngaben }
  | { gueltig: false; fehler: AusrittFehler };

/** Prüft den Entwurf (4.1) und macht daraus einen Ausritt. */
export function pruefeAusritt(entwurf: AusrittEntwurf, jetzt = new Date()): AusrittPruefung {
  const fehler: AusrittFehler = {};
  const heutigesDatum = alsDatumText(jetzt);
  const dauerMin = leseDauer(entwurf.dauer);

  if (entwurf.datum > heutigesDatum) {
    fehler.datum = 'Das Datum darf nicht in der Zukunft liegen.';
  } else if (entwurf.datum === heutigesDatum && entwurf.startzeit > alsZeitText(jetzt)) {
    fehler.startzeit = 'Die Startzeit darf nicht in der Zukunft liegen.';
  }
  if (dauerMin === null) {
    fehler.dauer = DAUER_FEHLER;
  }
  // Ein angefangener Moment soll nicht unbemerkt verloren gehen.
  if (pruefeMoment(entwurf.neuerMoment) === null) {
    fehler.neuerMoment = 'Dieser Moment ist noch nicht gespeichert. Speichere oder verwirf ihn zuerst.';
  }

  if (dauerMin === null || Object.keys(fehler).length > 0) {
    return { gueltig: false, fehler };
  }
  const { id, pferdId, datum, startzeit, gangarten, boden, verhalten, momente } = entwurf;
  return {
    gueltig: true,
    angaben: {
      typ: 'ausritt',
      id,
      pferdId,
      datum,
      startzeit,
      dauerMin,
      route: entwurf.route.trim(),
      gangarten,
      boden,
      verhalten,
      notiz: entwurf.notiz.trim(),
      startort: bestimmeStartort(entwurf),
      momente,
    },
  };
}
