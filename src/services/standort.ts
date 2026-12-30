import * as Location from 'expo-location';

import type { Ort } from '@/domain/typen';

export type StandortErgebnis =
  | { status: 'gefunden'; ort: Ort }
  | { status: 'abgelehnt' }
  | { status: 'fehler' };

// Im Wald findet das Handy manchmal lange keinen Standort. Dann geht es ohne Ort weiter.
const ZEITLIMIT_MS = 15_000;

function zeitlimit(): Promise<never> {
  return new Promise((_, ablehnen) => {
    setTimeout(() => ablehnen(new Error('Zeitlimit erreicht')), ZEITLIMIT_MS);
  });
}

/** Fragt bei Bedarf die Berechtigung an und liest den Standort einmal, ohne dauernde Verfolgung. */
export async function standortLesen(): Promise<StandortErgebnis> {
  try {
    const berechtigung = await Location.requestForegroundPermissionsAsync();
    if (!berechtigung.granted) {
      return { status: 'abgelehnt' };
    }

    // Promise.race nimmt, was zuerst fertig ist: den Standort oder das Zeitlimit.
    const position = await Promise.race([
      Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
      zeitlimit(),
    ]);
    const { latitude, longitude } = position.coords;
    return { status: 'gefunden', ort: { latitude, longitude } };
  } catch (fehler) {
    // Zum Beispiel, wenn die Ortungsdienste ausgeschaltet sind.
    console.warn('Standort:', fehler);
    return { status: 'fehler' };
  }
}
