import { AccessibilityInfo, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Ausritt } from '@/domain/typen';
import { wetterFehlerTexte, wetterlage } from '@/domain/wetter';
import { useJournal } from '@/state/journal-context';

import { farben } from './farben';
import { Knopf } from './Knopf';

/** Zeigt das gespeicherte Wetter oder erklärt, warum keines da ist. */
export function WetterAnzeige({ ausritt }: { ausritt: Ausritt }) {
  const { wetterAbrufe, wetterLaden } = useJournal();
  const { wetter } = ausritt;

  async function handleLaden() {
    const fehler = await wetterLaden(ausritt.id);
    // VoiceOver merkt nicht von selbst, dass sich der Text geändert hat.
    AccessibilityInfo.announceForAccessibility(
      fehler ? wetterFehlerTexte[fehler] : 'Wetter aktualisiert.',
    );
  }

  if (wetter.status === 'geladen') {
    return (
      <View style={styles.bereich}>
        <View accessible>
          <Text style={styles.wert}>
            {Math.round(wetter.temperaturC)} °C, {wetterlage(wetter.code)}
          </Text>
          <Text style={styles.text}>Zur Startzeit um {ausritt.startzeit} Uhr</Text>
        </View>
        <Quelle />
      </View>
    );
  }

  if (wetter.status === 'nichtVerfuegbar' || ausritt.startort === null) {
    return (
      <Text style={styles.text}>
        {ausritt.startort === null
          ? 'Kein Wetter verfügbar, weil kein Ort gespeichert ist.'
          : 'Kein Wetter verfügbar. Der Ausritt liegt zu weit zurück.'}
      </Text>
    );
  }

  const abruf = wetterAbrufe[ausritt.id];
  const laeuft = abruf === 'laeuft';
  return (
    <View style={styles.bereich}>
      <Text style={styles.text}>{laeuft ? 'Wetter wird geladen …' : 'Noch nicht geladen.'}</Text>
      {abruf && abruf !== 'laeuft' && (
        <Text style={styles.fehler}>{wetterFehlerTexte[abruf]}</Text>
      )}
      <Knopf text="Wetter laden" art="neben" gesperrt={laeuft} onPress={handleLaden} />
    </View>
  );
}

// Die Lizenz CC BY 4.0 verlangt, dass die App die Quelle nennt und verlinkt.
function Quelle() {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel="Wetterdaten von Open-Meteo.com, öffnet die Website"
      onPress={() => {
        Linking.openURL('https://open-meteo.com/').catch((fehler) =>
          console.warn('Link öffnen:', fehler),
        );
      }}
      style={styles.quelle}
    >
      <Text style={styles.quelleText}>Wetterdaten: Open-Meteo.com (CC BY 4.0)</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bereich: { gap: 8 },
  wert: { fontSize: 20, fontWeight: '700', color: farben.text },
  text: { fontSize: 16, color: farben.textGedaempft },
  fehler: { fontSize: 16, color: farben.gefahr },
  quelle: { minHeight: 44, justifyContent: 'center' },
  quelleText: { fontSize: 15, color: farben.akzent, textDecorationLine: 'underline' },
});
