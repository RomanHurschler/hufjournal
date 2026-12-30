export type Ort = { latitude: number; longitude: number };

export type Pferd = {
  id: string; // UUID
  name: string;
  rasse: string | null;
  geburtsjahr: number | null;
  fotoDatei: string | null; // nur Dateiname, nicht der ganze Pfad
};

export type Trainingsart = 'dressur' | 'springen' | 'longe' | 'bodenarbeit' | 'sonstiges';

export type Pflegeart =
  | 'impfung'
  | 'tierarzt'
  | 'hufschmied'
  | 'entwurmung'
  | 'zahnkontrolle'
  | 'sonstiges';

// Gemeinsame Angaben aller Einträge.
type EintragBasis = {
  id: string;
  pferdId: string;
  datum: string; // JJJJ-MM-TT
  notiz: string;
};

export type Training = EintragBasis & {
  typ: 'training';
  trainingsart: Trainingsart;
  dauerMin: number;
};

export type Pflege = EintragBasis & {
  typ: 'pflege';
  pflegeart: Pflegeart;
  faelligAm: string | null; // nächstes Datum, JJJJ-MM-TT
};

export type Gangart = 'schritt' | 'trab' | 'galopp';
export type Boden = 'trocken' | 'nass' | 'tief' | 'gefroren';
export type Verhalten = 'ruhig' | 'guckig' | 'nervoes';

export type Moment = {
  id: string;
  zeitpunkt: number; // Zeitstempel in ms
  fotoDatei: string | null;
  ort: Ort | null;
  notiz: string;
};

export type Wetter =
  | { status: 'offen' } // wird nachgeladen
  | { status: 'nichtVerfuegbar' } // z. B. kein Ort
  | { status: 'geladen'; temperaturC: number; code: number };

export type Ausritt = EintragBasis & {
  typ: 'ausritt';
  startzeit: string; // HH:MM
  dauerMin: number;
  route: string;
  gangarten: Gangart[];
  boden: Boden | null;
  verhalten: Verhalten | null;
  startort: Ort | null; // für das Wetter
  wetter: Wetter;
  momente: Moment[];
};

// An «typ» erkennt TypeScript, welche Felder ein Eintrag hat.
export type Eintrag = Training | Pflege | Ausritt;

export type Datenbestand = { version: 1; pferde: Pferd[]; eintraege: Eintrag[] };
