import { useRouter } from 'expo-router';
import { Alert } from 'react-native';

import type { AusrittEntwurf } from '@/domain/ausritt';

import { useJournal } from './journal-context';

/**
 * Öffnet das Ausritt-Formular. Es gibt immer nur einen Entwurf. Ist noch ein anderer offen,
 * fragt die App nach, statt ihn zu überschreiben.
 */
export function useAusrittOeffnen() {
  const router = useRouter();
  const { entwurf, entwurfSetzen, entwurfVerwerfen } = useJournal();

  function beginnen(neu: AusrittEntwurf) {
    entwurfSetzen(neu);
    router.push('/ausritt/formular');
  }

  return (neu: AusrittEntwurf) => {
    if (!entwurf?.offen) {
      beginnen(neu);
      return;
    }
    if (entwurf.id === neu.id) {
      // Dieser Ausritt wird schon bearbeitet: mit den angefangenen Änderungen weiterfahren.
      router.push('/ausritt/formular');
      return;
    }
    Alert.alert('Offener Ausritt', 'Es gibt noch einen Ausritt, der nicht gespeichert ist.', [
      { text: 'Fortsetzen', onPress: () => router.push('/ausritt/formular') },
      {
        text: 'Verwerfen und neu beginnen',
        style: 'destructive',
        onPress: () => {
          try {
            entwurfVerwerfen();
          } catch (fehler) {
            console.warn('Entwurf verwerfen:', fehler);
            Alert.alert('Nicht verworfen', 'Das hat nicht geklappt. Bitte erneut versuchen.');
            return;
          }
          beginnen(neu);
        },
      },
      { text: 'Abbrechen', style: 'cancel' },
    ]);
  };
}
