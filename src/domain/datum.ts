// Ein Datum wird als Text JJJJ-MM-TT gespeichert, ohne Uhrzeit und Zeitzone.
// So lassen sich zwei Daten direkt mit < und > vergleichen.

export function alsDatumText(datum: Date): string {
  const monat = String(datum.getMonth() + 1).padStart(2, '0');
  const tag = String(datum.getDate()).padStart(2, '0');
  return `${datum.getFullYear()}-${monat}-${tag}`;
}

/** Für den Datumswähler. Mittag vermeidet Verschiebungen bei der Zeitumstellung. */
export function alsDate(text: string): Date {
  const [jahr, monat, tag] = text.split('-').map(Number);
  return new Date(jahr, monat - 1, tag, 12);
}

export function heute(): string {
  return alsDatumText(new Date());
}

export function tageSpaeter(text: string, tage: number): string {
  const datum = alsDate(text);
  datum.setDate(datum.getDate() + tage);
  return alsDatumText(datum);
}

/** Anzahl Tage von einem Datum zum anderen, negativ für die Vergangenheit. */
export function tageZwischen(von: string, bis: string): number {
  // Runden gleicht die Stunde der Zeitumstellung aus.
  return Math.round((alsDate(bis).getTime() - alsDate(von).getTime()) / 86_400_000);
}

/** Zum Anzeigen, z. B. 30.12.2026. */
export function formatiereDatum(text: string): string {
  const [jahr, monat, tag] = text.split('-');
  return `${tag}.${monat}.${jahr}`;
}

/** Uhrzeit als HH:MM, z. B. 09:05. */
export function alsZeitText(zeit: Date): string {
  return `${String(zeit.getHours()).padStart(2, '0')}:${String(zeit.getMinutes()).padStart(2, '0')}`;
}

/** Für den Zeitwähler. Der Tag spielt dabei keine Rolle. */
export function zeitAlsDate(text: string): Date {
  const [stunden, minuten] = text.split(':').map(Number);
  const datum = new Date();
  datum.setHours(stunden, minuten, 0, 0);
  return datum;
}
