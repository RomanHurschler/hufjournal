import { randomUUID } from 'expo-crypto';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

import { FaelligkeitText } from '@/components/FaelligkeitText';
import { farben } from '@/components/farben';
import { Karte } from '@/components/Karte';
import { KopfKnopf, Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { ListenKarte } from '@/components/ListenKarte';
import { eintragSymbole } from '@/components/Symbol';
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
  const { pferde, eintraege } = useJournal();
  const ausrittOeffnen = useAusrittOeffnen();
  const pferd = pferde.find((p) => p.id === id);

  if (!pferd) {
    return (
      <LeerHinweis titel="Pferd nicht gefunden" text="Dieses Pferd ist nicht mehr vorhanden." />
    );
  }

  const verlauf = neusteZuerst(eintraege.filter((e) => e.pferdId === id));
  const faelligkeit = naechsteFaelligkeit(eintraege.filter((e) => e.pferdId === id));

  return (
    <FlatList
      data={verlauf}
      keyExtractor={(eintrag) => eintrag.id}
      contentContainerStyle={styles.inhalt}
      ListHeaderComponent={
        <View style={styles.kopf}>
          <Stack.Screen
            options={{
              title: pferd.name,
              headerRight: () => (
                <KopfKnopf
                  text="Bearbeiten"
                  onPress={() =>
                    router.push({ pathname: '/pferd/formular', params: { id: pferd.id } })
                  }
                />
              ),
            }}
          />
          <Karte>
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
              <Text style={styles.text}>
                {[pferd.rasse, pferd.geburtsjahr && `Jahrgang ${pferd.geburtsjahr}`]
                  .filter(Boolean)
                  .join(' · ') || 'Keine Angaben zu Rasse und Jahrgang'}
              </Text>
            </View>
            {faelligkeit ? (
              <FaelligkeitText faelligkeit={faelligkeit} />
            ) : (
              <Text style={styles.text}>Keine Fälligkeit eingetragen</Text>
            )}
          </Karte>
          <View style={styles.knoepfe}>
            <Knopf
              text="Eintrag"
              symbol="plus"
              inZeile
              onPress={() =>
                router.push({ pathname: '/eintrag/formular', params: { pferdId: pferd.id } })
              }
            />
            <Knopf
              text="Ausritt"
              symbol="plus"
              inZeile
              onPress={() => ausrittOeffnen(neuerEntwurf(randomUUID(), pferd.id))}
            />
          </View>
          <Text style={styles.abschnitt} accessibilityRole="header">
            Verlauf
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <ListenKarte
          titel={eintragTitel(item)}
          untertitel={eintragDetails(item)}
          symbol={eintragSymbole[item.typ]}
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
          text="Erfasse oben Training und Pflege als Eintrag oder einen Ausritt."
        />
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
  inhalt: { padding: 16, paddingBottom: 48, gap: 10 },
  kopf: { gap: 16 },
  foto: { width: '100%', height: 200, borderRadius: 12 },
  angaben: { gap: 2 },
  name: { fontSize: 24, fontWeight: '700', color: farben.text },
  text: { fontSize: 16, color: farben.textGedaempft },
  knoepfe: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  abschnitt: { marginTop: 8, fontSize: 20, fontWeight: '700', color: farben.text },
});
