import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { farben } from '@/components/farben';
import { Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { MomentKarte } from '@/components/MomentKarte';
import { entwurfAusAusritt } from '@/domain/ausritt';
import { boeden, eintragTitel, gangarten, verhaltensarten } from '@/domain/bezeichnungen';
import { formatiereDatum } from '@/domain/datum';
import { useJournal } from '@/state/journal-context';
import { useAusrittOeffnen } from '@/state/use-ausritt-oeffnen';

export default function AusrittDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { eintraege, eintragLoeschen } = useJournal();
  const ausrittOeffnen = useAusrittOeffnen();
  const ausritt = eintraege.find((e) => e.id === id);

  if (ausritt?.typ !== 'ausritt') {
    return <LeerHinweis titel="Nicht gefunden" text="Dieser Ausritt ist nicht mehr vorhanden." />;
  }

  function loeschen() {
    try {
      eintragLoeschen(id);
    } catch (fehler) {
      console.warn('Ausritt löschen:', fehler);
      Alert.alert('Nicht gelöscht', 'Der Ausritt konnte nicht gelöscht werden. Bitte erneut versuchen.');
      return;
    }
    router.back();
  }

  function handleLoeschen() {
    Alert.alert('Ausritt löschen?', 'Der Ausritt, seine Momente und Fotos werden endgültig gelöscht.', [
      { text: 'Abbrechen', style: 'cancel' },
      { text: 'Löschen', style: 'destructive', onPress: loeschen },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.inhalt}>
      <View style={styles.angaben}>
        <Text style={styles.name} accessibilityRole="header">
          {eintragTitel(ausritt)}
        </Text>
        <Text style={styles.text}>
          {formatiereDatum(ausritt.datum)}, {ausritt.startzeit} Uhr, {ausritt.dauerMin} Minuten
        </Text>
        {/* Freiwillige Angaben nur zeigen, wenn sie ausgefüllt sind. */}
        {ausritt.gangarten.length > 0 && (
          <Text style={styles.text}>
            Gangarten: {ausritt.gangarten.map((g) => gangarten[g]).join(', ')}
          </Text>
        )}
        {ausritt.boden && <Text style={styles.text}>Boden: {boeden[ausritt.boden]}</Text>}
        {ausritt.verhalten && (
          <Text style={styles.text}>Verhalten: {verhaltensarten[ausritt.verhalten]}</Text>
        )}
        {ausritt.notiz !== '' && <Text style={styles.text}>Notiz: {ausritt.notiz}</Text>}
      </View>

      <Text style={styles.titel} accessibilityRole="header">
        Momente
      </Text>
      {ausritt.momente.length === 0 ? (
        <Text style={styles.text}>Zu diesem Ausritt gibt es keine Momente.</Text>
      ) : (
        ausritt.momente.map((moment) => <MomentKarte key={moment.id} moment={moment} />)
      )}

      <Knopf
        text="Ausritt bearbeiten"
        art="neben"
        onPress={() => ausrittOeffnen(entwurfAusAusritt(ausritt))}
      />
      <Knopf text="Ausritt löschen" art="gefahr" onPress={handleLoeschen} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 16 },
  angaben: { gap: 6 },
  name: { fontSize: 24, fontWeight: '700', color: farben.text },
  titel: { fontSize: 20, fontWeight: '600', color: farben.text },
  text: { fontSize: 17, color: farben.text },
});
