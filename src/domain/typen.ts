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

// An «typ» erkennt TypeScript, welche Felder ein Eintrag hat. Der Ausritt folgt mit US4.
export type Eintrag = Training | Pflege;

export type Datenbestand = { version: 1; pferde: Pferd[]; eintraege: Eintrag[] };
