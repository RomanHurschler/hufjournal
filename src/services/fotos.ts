import { randomUUID } from 'expo-crypto';
import { File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';

// Alle möglichen Ausgänge einer Aufnahme. Die Ansicht muss jeden Fall behandeln.
export type FotoErgebnis =
  | { status: 'aufgenommen'; uri: string }
  | { status: 'abgebrochen' }
  | { status: 'abgelehnt' }
  | { status: 'fehler' };

/** Fragt bei Bedarf die Kamera-Berechtigung an und öffnet die Kamera. */
export async function fotoAufnehmen(): Promise<FotoErgebnis> {
  try {
    const berechtigung = await ImagePicker.requestCameraPermissionsAsync();
    if (!berechtigung.granted) {
      return { status: 'abgelehnt' };
    }

    const ergebnis = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (ergebnis.canceled) {
      return { status: 'abgebrochen' };
    }
    return { status: 'aufgenommen', uri: ergebnis.assets[0].uri };
  } catch (fehler) {
    console.warn('Kamera:', fehler);
    return { status: 'fehler' };
  }
}

/**
 * Kopiert ein aufgenommenes Foto in den Dokumentordner der App und gibt den Dateinamen zurück.
 * Die Kamera legt Fotos nur in einem Zwischenspeicher ab, den das System leeren darf.
 */
export function fotoSpeichern(uri: string): string {
  const quelle = new File(uri);
  const dateiname = `${randomUUID()}${quelle.extension || '.jpg'}`;
  quelle.copySync(new File(Paths.document, dateiname));
  return dateiname;
}

/** Baut den Pfad bei jedem Anzeigen neu, weil iOS den App-Ordner bei Updates verschieben kann. */
export function fotoPfad(dateiname: string): string {
  return new File(Paths.document, dateiname).uri;
}

/** Löscht eine Fotodatei. Ein Fehler hier ist nicht schlimm: Es bleibt nur eine unbenutzte Datei übrig. */
export function fotoLoeschen(dateiname: string): void {
  try {
    const datei = new File(Paths.document, dateiname);
    if (datei.exists) {
      datei.delete();
    }
  } catch (fehler) {
    console.warn('Foto löschen:', fehler);
  }
}
