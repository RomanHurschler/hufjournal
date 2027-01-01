import { heute, tageZwischen } from '@/domain/datum';
import type { Ort, Wetter } from '@/domain/typen';
import { leseStundenwert } from '@/domain/wetter';

type Anfrage = { datum: string; startzeit: string; ort: Ort };

export type WetterErgebnis =
  | { status: 'fertig'; wetter: Wetter }
  | { status: 'fehler'; fehler: 'keineVerbindung' | 'dienst' };

const ADRESSE = 'https://api.open-meteo.com/v1/forecast';
const ZEITLIMIT_MS = 10_000;
// Weiter zurück liefert diese Schnittstelle keine Werte.
const MAX_TAGE_ZURUECK = 90;

/** Holt Temperatur und Wetterlage zur Startzeit. Wirft nie, Fehler stehen im Ergebnis (6.5). */
export async function wetterAbrufen({ datum, startzeit, ort }: Anfrage): Promise<WetterErgebnis> {
  // Zwei Nachkommastellen (rund 1 km) reichen fürs Wetter. Der genaue Ort bleibt auf dem Handy.
  const adresse =
    `${ADRESSE}?latitude=${ort.latitude.toFixed(2)}&longitude=${ort.longitude.toFixed(2)}` +
    `&hourly=temperature_2m,weather_code&timezone=auto&start_date=${datum}&end_date=${datum}`;

  // Der AbortController bricht die Anfrage ab, wenn sie zu lange dauert.
  const abbruch = new AbortController();
  const wecker = setTimeout(() => abbruch.abort(), ZEITLIMIT_MS);
  try {
    const antwort = await fetch(adresse, { signal: abbruch.signal });
    if (antwort.status === 400 && tageZwischen(datum, heute()) > MAX_TAGE_ZURUECK) {
      return { status: 'fertig', wetter: { status: 'nichtVerfuegbar' } };
    }
    if (!antwort.ok) {
      console.warn('Wetter: Status', antwort.status);
      return { status: 'fehler', fehler: 'dienst' };
    }

    const text = await antwort.text();
    const wert = leseStundenwert(alsJson(text), { datum, startzeit });
    return wert
      ? { status: 'fertig', wetter: { status: 'geladen', ...wert } }
      : { status: 'fehler', fehler: 'dienst' };
  } catch (fehler) {
    // fetch wirft nur, wenn keine Antwort ankommt, zum Beispiel ohne Empfang.
    console.warn('Wetter:', fehler);
    return { status: 'fehler', fehler: 'keineVerbindung' };
  } finally {
    clearTimeout(wecker);
  }
}

function alsJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
