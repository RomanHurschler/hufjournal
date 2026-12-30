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
