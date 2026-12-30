import type { Eintrag, Pflegeart, Trainingsart } from './typen';

// Record verlangt für jede Art einen Text. Fehlt einer, meldet TypeScript einen Fehler.
export const trainingsarten: Record<Trainingsart, string> = {
  dressur: 'Dressur',
  springen: 'Springen',
  longe: 'Longe',
  bodenarbeit: 'Bodenarbeit',
  sonstiges: 'Sonstiges',
};

export const pflegearten: Record<Pflegeart, string> = {
  impfung: 'Impfung',
  tierarzt: 'Tierarzt',
  hufschmied: 'Hufschmied',
  entwurmung: 'Entwurmung',
  zahnkontrolle: 'Zahnkontrolle',
  sonstiges: 'Sonstiges',
};

export function eintragTitel(eintrag: Eintrag): string {
  return eintrag.typ === 'training'
    ? `Training: ${trainingsarten[eintrag.trainingsart]}`
    : `Pflege: ${pflegearten[eintrag.pflegeart]}`;
}
