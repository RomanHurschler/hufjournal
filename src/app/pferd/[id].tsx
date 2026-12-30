import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { farben } from '@/components/farben';
import { Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { fotoPfad } from '@/services/fotos';
import { useJournal } from '@/state/journal-context';

export default function PferdDetail() {
  const router = useRouter();
  // [id] im Dateinamen ist ein Platzhalter. Der Wert kommt aus der Adresse der Ansicht.
  const { id } = useLocalSearchParams<{ id: string }>();
  const { pferde, pferdLoeschen } = useJournal();
  const pferd = pferde.find((p) => p.id === id);

  if (!pferd) {
    return <LeerHinweis titel="Pferd nicht gefunden" text="Dieses Pferd ist nicht mehr vorhanden." />;
  }

  function loeschen() {
    try {
      pferdLoeschen(id);
    } catch (fehler) {
      console.warn('Pferd löschen:', fehler);
      Alert.alert('Nicht gelöscht', 'Das Pferd konnte nicht gelöscht werden. Bitte erneut versuchen.');
      return;
    }
    router.dismissTo('/');
  }

  function handleLoeschen(name: string) {
    Alert.alert(
      `${name} löschen?`,
      'Das Pferd, alle seine Einträge und die Fotos werden endgültig gelöscht.',
      [
        { text: 'Abbrechen', style: 'cancel' },
        { text: 'Löschen', style: 'destructive', onPress: loeschen },
      ],
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.inhalt}>
      <Stack.Screen options={{ title: pferd.name }} />
      {pferd.fotoDatei && (
        <Image
          source={{ uri: fotoPfad(pferd.fotoDatei) }}
          style={styles.foto}
          accessible
          accessibilityLabel={`Foto von ${pferd.name}`}
        />
      )}
      <View style={styles.angaben}>
        <Text style={styles.name} accessibilityRole="header">
          {pferd.name}
        </Text>
        <Text style={styles.text}>Rasse: {pferd.rasse ?? 'nicht angegeben'}</Text>
        <Text style={styles.text}>Geburtsjahr: {pferd.geburtsjahr ?? 'nicht angegeben'}</Text>
      </View>
      <Knopf
        text="Bearbeiten"
        art="neben"
        onPress={() => router.push({ pathname: '/pferd/formular', params: { id: pferd.id } })}
      />
      <Knopf text="Pferd löschen" art="gefahr" onPress={() => handleLoeschen(pferd.name)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 16 },
  foto: { width: '100%', height: 260, borderRadius: 12 },
  angaben: { gap: 6 },
  name: { fontSize: 24, fontWeight: '700', color: farben.text },
  text: { fontSize: 17, color: farben.text },
});
