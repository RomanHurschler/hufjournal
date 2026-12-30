import { heute } from './datum';
import type { Pflege, Pflegeart, Training, Trainingsart } from './typen';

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

/** Prüft Training und Pflege (2.2 bis 2.4). */
export function pruefeEintrag(eingaben: EintragEingaben, heutigesDatum = heute()): EintragPruefung {
  const { typ, trainingsart, pflegeart, datum, faelligAm } = eingaben;
  const notiz = eingaben.notiz.trim();
  const fehler: EintragFehler = {};

  if (datum > heutigesDatum) {
    fehler.datum = 'Das Datum darf nicht in der Zukunft liegen.';
  }

  if (typ === 'training') {
    const dauerText = eingaben.dauer.trim();
    // Nur Ziffern, also keine Kommazahlen und keine negativen Werte.
    if (!/^\d+$/.test(dauerText) || Number(dauerText) === 0) {
      fehler.dauer = 'Bitte gib die Dauer in ganzen Minuten ein, z. B. 45.';
    }
    if (trainingsart === null) {
      fehler.art = 'Bitte wähle eine Trainingsart.';
    } else if (Object.keys(fehler).length === 0) {
      return {
        gueltig: true,
        angaben: { typ, trainingsart, datum, dauerMin: Number(dauerText), notiz },
      };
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
