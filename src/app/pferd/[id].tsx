import { randomUUID } from 'expo-crypto';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Image, StyleSheet, Text, View } from 'react-native';

import { FaelligkeitText } from '@/components/FaelligkeitText';
import { farben } from '@/components/farben';
import { Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { ListenKarte } from '@/components/ListenKarte';
import { neuerEntwurf } from '@/domain/ausritt';
import { eintragTitel } from '@/domain/bezeichnungen';
import { formatiereDatum } from '@/domain/datum';
import { naechsteFaelligkeit, neusteZuerst } from '@/domain/faelligkeit';
import type { Eintrag } from '@/domain/typen';
import { fotoPfad } from '@/services/fotos';
import { useAusrittOeffnen } from '@/state/use-ausritt-oeffnen';
import { useJournal } from '@/state/journal-context';

export default function PferdDetail() {
  const router = useRouter();
  // [id] im Dateinamen ist ein Platzhalter. Der Wert kommt aus der Adresse der Ansicht.
  const { id } = useLocalSearchParams<{ id: string }>();
  const { pferde, eintraege, pferdLoeschen } = useJournal();
  const ausrittOeffnen = useAusrittOeffnen();
  const pferd = pferde.find((p) => p.id === id);

  if (!pferd) {
    return <LeerHinweis titel="Pferd nicht gefunden" text="Dieses Pferd ist nicht mehr vorhanden." />;
  }

  const verlauf = neusteZuerst(eintraege.filter((e) => e.pferdId === id));
  const faelligkeit = naechsteFaelligkeit(eintraege.filter((e) => e.pferdId === id));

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
    <FlatList
      data={verlauf}
      keyExtractor={(eintrag) => eintrag.id}
      contentContainerStyle={styles.inhalt}
      ListHeaderComponent={
        <View style={styles.kopf}>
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
          <View style={styles.angaben}>
            <Text style={styles.abschnitt} accessibilityRole="header">
              Nächste Fälligkeit
            </Text>
            {faelligkeit ? (
              <FaelligkeitText faelligkeit={faelligkeit} />
            ) : (
              <Text style={styles.text}>Kein nächstes Datum eingetragen.</Text>
            )}
          </View>
          <Knopf
            text="Pferd bearbeiten"
            art="neben"
            onPress={() => router.push({ pathname: '/pferd/formular', params: { id: pferd.id } })}
          />
          <Text style={styles.abschnitt} accessibilityRole="header">
            Verlauf
          </Text>
          <Knopf
            text="+ Eintrag"
            onPress={() =>
              router.push({ pathname: '/eintrag/formular', params: { pferdId: pferd.id } })
            }
          />
          <Knopf
            text="+ Ausritt"
            onPress={() => ausrittOeffnen(neuerEntwurf(randomUUID(), pferd.id))}
          />
        </View>
      }
      renderItem={({ item }) => (
        <ListenKarte
          titel={eintragTitel(item)}
          untertitel={eintragDetails(item)}
          onPress={() =>
            item.typ === 'ausritt'
              ? router.push({ pathname: '/ausritt/[id]', params: { id: item.id } })
              : router.push({
                  pathname: '/eintrag/formular',
                  params: { pferdId: pferd.id, id: item.id },
                })
          }
        />
      )}
      ListEmptyComponent={
        <LeerHinweis
          titel="Noch keine Einträge"
          text="Tippe auf «+ Eintrag» für Training und Pflege oder auf «+ Ausritt»."
        />
      }
      ListFooterComponent={
        <View style={styles.fuss}>
          <Knopf text="Pferd löschen" art="gefahr" onPress={() => handleLoeschen(pferd.name)} />
        </View>
      }
    />
  );
}

function eintragDetails(eintrag: Eintrag): string {
  const teile = [formatiereDatum(eintrag.datum)];
  if (eintrag.typ === 'training') {
    teile.push(`${eintrag.dauerMin} Min.`);
  } else if (eintrag.typ === 'ausritt') {
    teile.push(`${eintrag.startzeit} Uhr`, `${eintrag.dauerMin} Min.`);
  } else if (eintrag.faelligAm) {
    teile.push(`nächstes Datum ${formatiereDatum(eintrag.faelligAm)}`);
  }
  if (eintrag.notiz) teile.push(eintrag.notiz);
  return teile.join(' · ');
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 12 },
  kopf: { gap: 16 },
  fuss: { marginTop: 24 },
  abschnitt: { marginTop: 8, fontSize: 20, fontWeight: '600', color: farben.text },
  foto: { width: '100%', height: 260, borderRadius: 12 },
  angaben: { gap: 6 },
  name: { fontSize: 24, fontWeight: '700', color: farben.text },
  text: { fontSize: 17, color: farben.text },
});
