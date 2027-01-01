import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AusrittKarte } from '@/components/AusrittKarte';
import { farben } from '@/components/farben';
import { Karte } from '@/components/Karte';
import { KopfKnopf, Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { MomentKarte } from '@/components/MomentKarte';
import { WetterAnzeige } from '@/components/WetterAnzeige';
import { entwurfAusAusritt } from '@/domain/ausritt';
import { boeden, eintragTitel, gangarten, verhaltensarten } from '@/domain/bezeichnungen';
import { formatiereDatum } from '@/domain/datum';
import { nachZeit } from '@/domain/karte';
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
      Alert.alert(
        'Nicht gelöscht',
        'Der Ausritt konnte nicht gelöscht werden. Bitte erneut versuchen.',
      );
      return;
    }
    router.back();
  }

  function handleLoeschen() {
    Alert.alert(
      'Ausritt löschen?',
      'Der Ausritt, seine Momente und Fotos werden endgültig gelöscht.',
      [
        { text: 'Abbrechen', style: 'cancel' },
        { text: 'Löschen', style: 'destructive', onPress: loeschen },
      ],
    );
  }

  const angaben: [string, string][] = [
    ['Datum', formatiereDatum(ausritt.datum)],
    ['Startzeit', `${ausritt.startzeit} Uhr`],
    ['Dauer', `${ausritt.dauerMin} Minuten`],
  ];
  // Freiwillige Angaben nur zeigen, wenn sie ausgefüllt sind.
  if (ausritt.gangarten.length > 0) {
    angaben.push(['Gangarten', ausritt.gangarten.map((g) => gangarten[g]).join(', ')]);
  }
  if (ausritt.boden) angaben.push(['Boden', boeden[ausritt.boden]]);
  if (ausritt.verhalten) angaben.push(['Verhalten', verhaltensarten[ausritt.verhalten]]);

  return (
    <ScrollView contentContainerStyle={styles.inhalt}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <KopfKnopf
              text="Bearbeiten"
              onPress={() => ausrittOeffnen(entwurfAusAusritt(ausritt))}
            />
          ),
        }}
      />
      <Karte titel={eintragTitel(ausritt)}>
        <View style={styles.angaben}>
          {angaben.map(([label, wert]) => (
            <View key={label} style={styles.zeile} accessible>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.wert}>{wert}</Text>
            </View>
          ))}
        </View>
        {ausritt.notiz !== '' && <Text style={styles.notiz}>{ausritt.notiz}</Text>}
      </Karte>

      <Karte titel="Wetter">
        <WetterAnzeige ausritt={ausritt} />
      </Karte>

      <Karte titel="Karte">
        <AusrittKarte momente={ausritt.momente} />
      </Karte>

      <Text style={styles.titel} accessibilityRole="header">
        Momente
      </Text>
      {ausritt.momente.length === 0 ? (
        <Text style={styles.label}>Zu diesem Ausritt gibt es keine Momente.</Text>
      ) : (
        nachZeit(ausritt.momente).map((moment) => (
          <Karte key={moment.id}>
            <MomentKarte moment={moment} />
          </Karte>
        ))
      )}

      <Knopf text="Ausritt löschen" art="gefahr" onPress={handleLoeschen} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 16 },
  angaben: { gap: 8 },
  zeile: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16 },
  label: { flexGrow: 1, fontSize: 16, color: farben.textGedaempft },
  wert: { fontSize: 16, fontWeight: '600', color: farben.text },
  notiz: { fontSize: 16, color: farben.text },
  titel: { marginTop: 8, fontSize: 20, fontWeight: '700', color: farben.text },
});
