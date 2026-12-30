export type Ort = { latitude: number; longitude: number };

export type Pferd = {
  id: string; // UUID
  name: string;
  rasse: string | null;
  geburtsjahr: number | null;
  fotoDatei: string | null; // nur Dateiname, nicht der ganze Pfad
};

// Gemeinsame Angaben aller Einträge. Training, Pflege und Ausritt folgen mit US2 und US4.
export type Eintrag = {
  id: string;
  pferdId: string;
  datum: string; // JJJJ-MM-TT
  notiz: string;
};

export type Datenbestand = { version: 1; pferde: Pferd[]; eintraege: Eintrag[] };
