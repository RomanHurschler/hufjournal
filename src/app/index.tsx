import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text } from 'react-native';

import { farben } from '@/components/farben';
import { Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { ListenKarte } from '@/components/ListenKarte';
import { formatiereDatum } from '@/domain/datum';
import { naechsteFaelligkeit } from '@/domain/faelligkeit';
import { fotoPfad } from '@/services/fotos';
import { useJournal } from '@/state/journal-context';

export default function Pferdeuebersicht() {
  const router = useRouter();
  const { pferde, eintraege, entwurf, entwurfProblem } = useJournal();
  const entwurfPferd = entwurf?.offen ? pferde.find((p) => p.id === entwurf.pferdId) : undefined;

  return (
    <FlatList
      data={pferde}
      keyExtractor={(pferd) => pferd.id}
      contentContainerStyle={styles.inhalt}
      renderItem={({ item }) => (
        <ListenKarte
          titel={item.name}
          untertitel={[item.rasse, item.geburtsjahr].filter(Boolean).join(' · ') || undefined}
          symbol="horse-variant"
          gross
          bildUri={item.fotoDatei && fotoPfad(item.fotoDatei)}
          faelligkeit={naechsteFaelligkeit(eintraege.filter((e) => e.pferdId === item.id))}
          onPress={() => router.push({ pathname: '/pferd/[id]', params: { id: item.id } })}
        />
      )}
      ListHeaderComponent={
        entwurf && entwurfPferd ? (
          <ListenKarte
            titel="Offenen Ausritt fortsetzen"
            symbol="map-marker-path"
            untertitel={`${entwurfPferd.name}, ${formatiereDatum(entwurf.datum)}, ${entwurf.startzeit} Uhr`}
            onPress={() => router.push('/ausritt/formular')}
          />
        ) : entwurfProblem === 'laden' ? (
          <Text style={styles.warnung}>
            Achtung: Ein angefangener Ausritt konnte nicht gelesen werden. Deine Pferde und Einträge
            sind nicht betroffen.
          </Text>
        ) : undefined
      }
      ListEmptyComponent={
        <LeerHinweis
          titel="Noch keine Pferde"
          symbol="horse-variant"
          text="Tippe auf «Pferd erfassen», um dein erstes Pferd anzulegen."
        />
      }
      ListFooterComponent={
        <Knopf
          text="Pferd erfassen"
          symbol="plus"
          art={pferde.length === 0 ? 'haupt' : 'neben'}
          onPress={() => router.push('/pferd/formular')}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 12 },
  warnung: { fontSize: 16, color: farben.gefahr },
});
