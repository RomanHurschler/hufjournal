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
