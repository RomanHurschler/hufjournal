import type { Boden, Eintrag, Gangart, Pflegeart, Trainingsart, Verhalten } from './typen';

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

export const gangarten: Record<Gangart, string> = {
  schritt: 'Schritt',
  trab: 'Trab',
  galopp: 'Galopp',
};

export const boeden: Record<Boden, string> = {
  trocken: 'Trocken',
  nass: 'Nass',
  tief: 'Tief',
  gefroren: 'Gefroren',
};

export const verhaltensarten: Record<Verhalten, string> = {
  ruhig: 'Ruhig',
  guckig: 'Guckig',
  nervoes: 'Nervös',
};

export function eintragTitel(eintrag: Eintrag): string {
  switch (eintrag.typ) {
    case 'training':
      return `Training: ${trainingsarten[eintrag.trainingsart]}`;
    case 'pflege':
      return `Pflege: ${pflegearten[eintrag.pflegeart]}`;
    case 'ausritt':
      return eintrag.route ? `Ausritt: ${eintrag.route}` : 'Ausritt';
  }
}
