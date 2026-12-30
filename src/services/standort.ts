import * as Location from 'expo-location';

export type Ort = { latitude: number; longitude: number };

export type StandortErgebnis =
  | { status: 'gefunden'; ort: Ort }
  | { status: 'abgelehnt' }
  | { status: 'fehler' };

/** Fragt bei Bedarf die Berechtigung an und liest den Standort einmal, ohne dauernde Verfolgung. */
export async function standortLesen(): Promise<StandortErgebnis> {
  try {
    const berechtigung = await Location.requestForegroundPermissionsAsync();
    if (!berechtigung.granted) {
      return { status: 'abgelehnt' };
    }

    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    const { latitude, longitude } = position.coords;
    return { status: 'gefunden', ort: { latitude, longitude } };
  } catch (fehler) {
    // Zum Beispiel, wenn die Ortungsdienste ausgeschaltet sind.
    console.warn('Standort:', fehler);
    return { status: 'fehler' };
  }
}
