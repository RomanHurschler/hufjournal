import { randomUUID } from 'expo-crypto';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import {
  bestimmeWetter,
  fotosVonEntwurf,
  fotosVonMomenten,
  gleicheWetterGrundlage,
  type AusrittEntwurf,
} from '@/domain/ausritt';
import type { Ausritt, Datenbestand, Eintrag, Pferd } from '@/domain/typen';
import type { AusrittAngaben, EintragAngaben, PferdAngaben } from '@/domain/validierung';
import type { WetterFehler } from '@/domain/wetter';
import { fotoLoeschen, fotoSpeichern } from '@/services/fotos';
import {
  ladeBestand,
  ladeEntwurf,
  loescheEntwurf,
  speichereBestand,
  speichereEntwurf,
} from '@/services/store';
import { wetterAbrufen } from '@/services/wetter';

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

export type WetterAbruf = 'laeuft' | WetterFehler;

type Journal = {
  ladefehler: boolean;
  pferde: Pferd[];
  eintraege: Eintrag[];
  erneutLaden: () => void;
  // Diese Funktionen werfen einen Fehler, wenn das Speichern nicht klappt.
  pferdSpeichern: (eingabe: PferdSpeichern) => void;
  pferdLoeschen: (id: string) => void;
  eintragSpeichern: (eingabe: EintragSpeichern) => void;
  eintragLoeschen: (id: string) => void;
  ausrittSpeichern: (angaben: AusrittAngaben) => void;
  entwurfVerwerfen: () => void;

  /** Pro Ausritt: Abruf läuft oder letzter Fehler. Ohne Eintrag ist nichts zu melden. */
  wetterAbrufe: Record<string, WetterAbruf>;
  /** Lädt noch fehlendes Wetter. Wirft nie, sondern gibt den Fehler zurück. */
  wetterLaden: (ausrittId: string) => Promise<WetterFehler | null>;

  entwurf: AusrittEntwurf | null;
  /** Hinweis, falls der Entwurf nicht gelesen oder gesichert werden konnte. */
  entwurfProblem: 'laden' | 'sichern' | null;
  entwurfSetzen: (entwurf: AusrittEntwurf) => boolean;
  entwurfAendern: (aenderung: (alt: AusrittEntwurf) => AusrittEntwurf) => void;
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

type GeladenerEntwurf = { entwurf: AusrittEntwurf | null; problem: 'laden' | null };

// Ein unlesbarer Entwurf darf die App nicht blockieren, er wird nur gemeldet.
function versucheEntwurfZuLaden(): GeladenerEntwurf {
  try {
    return { entwurf: ladeEntwurf(), problem: null };
  } catch (fehler) {
    console.warn('Entwurf laden:', fehler);
    return { entwurf: null, problem: 'laden' };
  }
}

function ohne(liste: string[], behalten: string[]): string[] {
  return liste.filter((datei) => !behalten.includes(datei));
}

function ohneAbruf(abrufe: Record<string, WetterAbruf>, id: string): Record<string, WetterAbruf> {
  const { [id]: _entfernt, ...rest } = abrufe;
  return rest;
}

export function JournalProvider({ children }: { children: ReactNode }) {
  const [bestand, setBestand] = useState<Datenbestand | null>(versucheZuLaden);
  // Die Ref enthält immer den neusten Bestand. Während das Wetter lädt, kann man weiterarbeiten.
  // Ohne Ref würde das Wetter danach auf einen alten Stand geschrieben.
  const bestandRef = useRef(bestand);
  const [wetterAbrufe, setWetterAbrufe] = useState<Record<string, WetterAbruf>>({});
  const laufendeAbrufe = useRef(new Set<string>());
  const [start] = useState(versucheEntwurfZuLaden);
  const [entwurf, setEntwurf] = useState(start.entwurf);
  const [entwurfProblem, setEntwurfProblem] = useState<Journal['entwurfProblem']>(start.problem);
  // Die Ref enthält immer den neusten Entwurf. Während der Standort gelesen wird, kann man
  // weiterschreiben. Ohne Ref würde danach ein alter Stand diese Eingaben überschreiben.
  const entwurfRef = useRef(start.entwurf);

  // Reihenfolge: zuerst speichern, erst bei Erfolg den State aktualisieren.
  function uebernehmen(neu: Datenbestand) {
    speichereBestand(neu);
    bestandRef.current = neu;
    setBestand(neu);
  }

  function erneutLaden() {
    const geladen = versucheZuLaden();
    bestandRef.current = geladen;
    setBestand(geladen);
  }

  function geladenerBestand(): Datenbestand {
    if (bestandRef.current === null) {
      // Schützt die gespeicherten Daten nach einem Ladefehler vor dem Überschreiben (1.8).
      throw new Error('Ohne geladenen Bestand wird nicht gespeichert.');
    }
    return bestandRef.current;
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
        pferde: bisher ? alt.pferde.map((p) => (p.id === id ? pferd : p)) : [...alt.pferde, pferd],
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
    alt.eintraege.filter((e) => e.pferdId === id).forEach(momentFotosLoeschen);
    if (entwurfRef.current?.pferdId === id) entwurfAbschliessen([]);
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
    alt.eintraege.filter((e) => e.id === id).forEach(momentFotosLoeschen);
    if (entwurfRef.current?.id === id) entwurfAbschliessen([]);
  }

  function findeAusritt(id: string): Ausritt | null {
    const eintrag = bestandRef.current?.eintraege.find((e) => e.id === id);
    return eintrag?.typ === 'ausritt' ? eintrag : null;
  }

  function momentFotosLoeschen(eintrag: Eintrag) {
    if (eintrag.typ === 'ausritt') fotosVonMomenten(eintrag.momente).forEach(fotoLoeschen);
  }

  function ausrittSpeichern(angaben: AusrittAngaben) {
    const alt = geladenerBestand();
    if (!alt.pferde.some((p) => p.id === angaben.pferdId)) {
      throw new Error('Das Pferd ist nicht mehr vorhanden.');
    }
    const bisher = findeAusritt(angaben.id);
    const ausritt: Ausritt = { ...angaben, wetter: bestimmeWetter(angaben, bisher) };
    uebernehmen({
      ...alt,
      eintraege: bisher
        ? alt.eintraege.map((e) => (e.id === ausritt.id ? ausritt : e))
        : [...alt.eintraege, ausritt],
    });

    // Fotos von entfernten Momenten erst löschen, wenn der neue Stand gespeichert ist.
    if (bisher) {
      ohne(fotosVonMomenten(bisher.momente), fotosVonMomenten(ausritt.momente)).forEach(
        fotoLoeschen,
      );
    }
    entwurfAbschliessen(fotosVonMomenten(ausritt.momente));
    // Der Ausritt ist schon gespeichert (6.2). Das Wetter kommt im Hintergrund dazu.
    void wetterLaden(ausritt.id);
  }

  async function wetterLaden(id: string): Promise<WetterFehler | null> {
    const ausritt = findeAusritt(id);
    if (ausritt?.wetter.status !== 'offen' || ausritt.startort === null) return null;
    if (laufendeAbrufe.current.has(id)) return null;

    laufendeAbrufe.current.add(id);
    setWetterAbrufe((alt) => ({ ...alt, [id]: 'laeuft' }));
    const ergebnis = await wetterAbrufen({ ...ausritt, ort: ausritt.startort });
    laufendeAbrufe.current.delete(id);

    // Inzwischen kann der Ausritt geändert oder gelöscht worden sein.
    const aktuell = findeAusritt(id);
    if (aktuell && !gleicheWetterGrundlage(aktuell, ausritt)) {
      setWetterAbrufe((alt) => ohneAbruf(alt, id));
      return wetterLaden(id);
    }

    let fehler: WetterFehler | null = null;
    if (ergebnis.status === 'fehler') {
      fehler = ergebnis.fehler;
    } else if (aktuell) {
      try {
        const alt = geladenerBestand();
        const neu: Ausritt = { ...aktuell, wetter: ergebnis.wetter };
        uebernehmen({ ...alt, eintraege: alt.eintraege.map((e) => (e.id === id ? neu : e)) });
      } catch (ursache) {
        console.warn('Wetter speichern:', ursache);
        fehler = 'speichern';
      }
    }
    setWetterAbrufe((alt) =>
      fehler && aktuell ? { ...alt, [id]: fehler } : ohneAbruf(alt, id),
    );
    return fehler;
  }

  async function offenesWetterLaden() {
    const offene = (bestandRef.current?.eintraege ?? []).filter(
      (e) => e.typ === 'ausritt' && e.wetter.status === 'offen',
    );
    for (const ausritt of offene) {
      // Ohne Empfang klappen auch die weiteren Abfragen nicht.
      if ((await wetterLaden(ausritt.id)) === 'keineVerbindung') return;
    }
  }

  // useEffect läuft nach dem Anzeigen: beim App-Start und wenn das Laden später doch klappt (6.3).
  const geladen = bestand !== null;
  useEffect(() => {
    if (geladen) void offenesWetterLaden();
  }, [geladen]);

  /** Übernimmt den Entwurf und sichert ihn. Gibt zurück, ob das Sichern geklappt hat. */
  function entwurfSetzen(neu: AusrittEntwurf): boolean {
    // Anders als beim Bestand bleibt die Eingabe auch bei einem Speicherfehler sichtbar,
    // sonst könnte man nicht weiterschreiben. Das Formular zeigt dann eine Warnung.
    entwurfRef.current = neu;
    setEntwurf(neu);
    if (!neu.offen) return true;
    try {
      speichereEntwurf(neu);
      setEntwurfProblem(null);
      return true;
    } catch (fehler) {
      console.warn('Entwurf sichern:', fehler);
      setEntwurfProblem('sichern');
      return false;
    }
  }

  function entwurfAendern(aenderung: (alt: AusrittEntwurf) => AusrittEntwurf) {
    const alt = entwurfRef.current;
    if (alt === null) return;
    const neu = { ...aenderung(alt), offen: true };
    // Nicht mehr verwendete Fotos erst löschen, wenn der neue Entwurf gesichert ist.
    if (entwurfSetzen(neu)) {
      const behalten = [...fotosVonEntwurf(neu), ...gespeicherteFotos(neu.id)];
      ohne(fotosVonEntwurf(alt), behalten).forEach(fotoLoeschen);
    }
  }

  function gespeicherteFotos(ausrittId: string): string[] {
    return fotosVonMomenten(findeAusritt(ausrittId)?.momente ?? []);
  }

  function entwurfEntfernen(fotosBehalten: string[]) {
    const alt = entwurfRef.current;
    loescheEntwurf();
    entwurfRef.current = null;
    setEntwurf(null);
    setEntwurfProblem(null);
    if (alt) ohne(fotosVonEntwurf(alt), fotosBehalten).forEach(fotoLoeschen);
  }

  function entwurfVerwerfen() {
    // Beim Bearbeiten gehören einige Fotos zum gespeicherten Ausritt. Die bleiben.
    const alt = entwurfRef.current;
    entwurfEntfernen(alt ? gespeicherteFotos(alt.id) : []);
  }

  /** Nach dem Speichern oder Löschen. Der Bestand stimmt schon, ein Fehler hier ist harmlos. */
  function entwurfAbschliessen(fotosBehalten: string[]) {
    try {
      entwurfEntfernen(fotosBehalten);
    } catch (fehler) {
      console.warn('Entwurf entfernen:', fehler);
      entwurfRef.current = null;
      setEntwurf(null);
    }
  }

  return (
    <JournalContext.Provider
      value={{
        ladefehler: bestand === null,
        pferde: bestand?.pferde ?? [],
        eintraege: bestand?.eintraege ?? [],
        erneutLaden,
        ausrittSpeichern,
        entwurfVerwerfen,
        wetterAbrufe,
        wetterLaden,
        entwurf,
        entwurfProblem,
        entwurfSetzen,
        entwurfAendern,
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
