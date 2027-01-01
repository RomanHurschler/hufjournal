import type { Ausritt } from './typen';

export type Stundenwert = { temperaturC: number; code: number };

/** Warum das Wetter nicht geladen oder nicht gespeichert werden konnte. */
export type WetterFehler = 'keineVerbindung' | 'dienst' | 'speichern';

export const wetterFehlerTexte: Record<WetterFehler, string> = {
  keineVerbindung: 'Keine Verbindung zum Wetterdienst. Bitte versuche es mit Empfang erneut.',
  dienst: 'Der Wetterdienst liefert gerade keine Daten. Bitte versuche es später erneut.',
  speichern: 'Das Wetter konnte nicht gespeichert werden. Bitte versuche es erneut.',
};

// Die Wetterlage kommt als Zahl nach WMO-Norm: https://open-meteo.com/en/docs
const wetterlagen: Record<number, string> = {
  0: 'Klar',
  1: 'Überwiegend klar',
  2: 'Teilweise bewölkt',
  3: 'Bedeckt',
  45: 'Nebel',
  48: 'Nebel mit Reif',
  51: 'Leichter Nieselregen',
  53: 'Nieselregen',
  55: 'Starker Nieselregen',
  56: 'Gefrierender Nieselregen',
  57: 'Gefrierender Nieselregen',
  61: 'Leichter Regen',
  63: 'Regen',
  65: 'Starker Regen',
  66: 'Gefrierender Regen',
  67: 'Gefrierender Regen',
  71: 'Leichter Schneefall',
  73: 'Schneefall',
  75: 'Starker Schneefall',
  77: 'Schneegriesel',
  80: 'Leichte Regenschauer',
  81: 'Regenschauer',
  82: 'Starke Regenschauer',
  85: 'Schneeschauer',
  86: 'Starke Schneeschauer',
  95: 'Gewitter',
  96: 'Gewitter mit Hagel',
  99: 'Gewitter mit starkem Hagel',
};

export function wetterlage(code: number): string {
  return wetterlagen[code] ?? 'Unbekannte Wetterlage';
}

type Antwort = {
  hourly?: { time?: unknown; temperature_2m?: unknown; weather_code?: unknown };
} | null;

/**
 * Sucht in der Antwort von Open-Meteo die Stunde der Startzeit, für 14:45 also 14:00.
 * Gibt null zurück, wenn die Werte fehlen. Daten von aussen werden immer geprüft.
 */
export function leseStundenwert(
  daten: unknown,
  { datum, startzeit }: Pick<Ausritt, 'datum' | 'startzeit'>,
): Stundenwert | null {
  // Zeiten, Temperaturen und Codes sind drei Listen. Gleiche Position = gleiche Stunde.
  const stunden = (daten as Antwort)?.hourly;
  if (
    !Array.isArray(stunden?.time) ||
    !Array.isArray(stunden.temperature_2m) ||
    !Array.isArray(stunden.weather_code)
  ) {
    return null;
  }
  const position = stunden.time.indexOf(`${datum}T${startzeit.slice(0, 2)}:00`);
  const temperaturC: unknown = stunden.temperature_2m[position];
  const code: unknown = stunden.weather_code[position];
  return typeof temperaturC === 'number' && typeof code === 'number' ? { temperaturC, code } : null;
}
