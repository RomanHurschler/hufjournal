import { randomUUID } from 'expo-crypto';
import { createContext, useContext, useState, type ReactNode } from 'react';

import type { Datenbestand, Eintrag, Pferd } from '@/domain/typen';
import type { EintragAngaben, PferdAngaben } from '@/domain/validierung';
import { fotoLoeschen, fotoSpeichern } from '@/services/fotos';
import { ladeBestand, speichereBestand } from '@/services/store';

type PferdSpeichern = {
  id: string | null; // null = neues Pferd
  angaben: PferdAngaben;
  fotoDatei: string | null; // bereits gespeichertes Foto, das bleiben soll
  neuesFotoUri: string | null; // frisch aufgenommen, noch nicht kopiert
};

type EintragSpeichern = {
  id: string | null; // null = neuer Eintrag
  pferdId: string;
  angaben: EintragAngaben;
};

type Journal = {
  ladefehler: boolean;
  pferde: Pferd[];
  eintraege: Eintrag[];
  erneutLaden: () => void;
  // Diese vier Funktionen werfen einen Fehler, wenn das Speichern nicht klappt.
  pferdSpeichern: (eingabe: PferdSpeichern) => void;
  pferdLoeschen: (id: string) => void;
  eintragSpeichern: (eingabe: EintragSpeichern) => void;
  eintragLoeschen: (id: string) => void;
};

// Ein Context stellt Daten allen Ansichten bereit, ohne sie einzeln weiterzureichen.
const JournalContext = createContext<Journal | null>(null);

// null bedeutet: Der Bestand konnte nicht geladen werden.
function versucheZuLaden(): Datenbestand | null {
  try {
    return ladeBestand();
  } catch (fehler) {
    console.warn('Laden:', fehler);
    return null;
  }
}

export function JournalProvider({ children }: { children: ReactNode }) {
  const [bestand, setBestand] = useState<Datenbestand | null>(versucheZuLaden);

  // Reihenfolge: zuerst speichern, erst bei Erfolg den State aktualisieren.
  function uebernehmen(neu: Datenbestand) {
    speichereBestand(neu);
    setBestand(neu);
  }

  function geladenerBestand(): Datenbestand {
    if (bestand === null) {
      // Schützt die gespeicherten Daten nach einem Ladefehler vor dem Überschreiben (1.8).
      throw new Error('Ohne geladenen Bestand wird nicht gespeichert.');
    }
    return bestand;
  }

  function pferdSpeichern({ id, angaben, fotoDatei, neuesFotoUri }: PferdSpeichern) {
    const alt = geladenerBestand();
    const bisher = alt.pferde.find((p) => p.id === id);
    if (id !== null && !bisher) {
      throw new Error('Das Pferd ist nicht mehr vorhanden.');
    }

    const kopiertesFoto = neuesFotoUri ? fotoSpeichern(neuesFotoUri) : null;
    const pferd: Pferd = {
      id: id ?? randomUUID(),
      ...angaben,
      fotoDatei: kopiertesFoto ?? fotoDatei,
    };

    try {
      uebernehmen({
        ...alt,
        pferde: bisher
          ? alt.pferde.map((p) => (p.id === id ? pferd : p))
          : [...alt.pferde, pferd],
      });
    } catch (fehler) {
      // Nicht gespeichert, also braucht es auch die Kopie des Fotos nicht.
      if (kopiertesFoto) fotoLoeschen(kopiertesFoto);
      throw fehler;
    }

    // Das alte Foto erst entfernen, wenn der neue Stand sicher gespeichert ist.
    if (bisher?.fotoDatei && bisher.fotoDatei !== pferd.fotoDatei) {
      fotoLoeschen(bisher.fotoDatei);
    }
  }

  function pferdLoeschen(id: string) {
    const alt = geladenerBestand();
    const pferd = alt.pferde.find((p) => p.id === id);
    // Pferd und Einträge in einem Schritt entfernen, damit keine verwaisten Einträge bleiben.
    uebernehmen({
      ...alt,
      pferde: alt.pferde.filter((p) => p.id !== id),
      eintraege: alt.eintraege.filter((e) => e.pferdId !== id),
    });
    if (pferd?.fotoDatei) fotoLoeschen(pferd.fotoDatei);
  }

  function eintragSpeichern({ id, pferdId, angaben }: EintragSpeichern) {
    const alt = geladenerBestand();
    if (!alt.pferde.some((p) => p.id === pferdId)) {
      throw new Error('Das Pferd ist nicht mehr vorhanden.');
    }
    if (id !== null && !alt.eintraege.some((e) => e.id === id)) {
      throw new Error('Der Eintrag ist nicht mehr vorhanden.');
    }

    const eintrag: Eintrag = { ...angaben, id: id ?? randomUUID(), pferdId };
    uebernehmen({
      ...alt,
      eintraege:
        id === null
          ? [...alt.eintraege, eintrag]
          : alt.eintraege.map((e) => (e.id === id ? eintrag : e)),
    });
  }

  function eintragLoeschen(id: string) {
    const alt = geladenerBestand();
    uebernehmen({ ...alt, eintraege: alt.eintraege.filter((e) => e.id !== id) });
  }

  return (
    <JournalContext.Provider
      value={{
        ladefehler: bestand === null,
        pferde: bestand?.pferde ?? [],
        eintraege: bestand?.eintraege ?? [],
        erneutLaden: () => setBestand(versucheZuLaden()),
        pferdSpeichern,
        pferdLoeschen,
        eintragSpeichern,
        eintragLoeschen,
      }}
    >
      {children}
    </JournalContext.Provider>
  );
}

export function useJournal(): Journal {
  const journal = useContext(JournalContext);
  if (journal === null) {
    throw new Error('useJournal muss innerhalb von JournalProvider verwendet werden.');
  }
  return journal;
}
