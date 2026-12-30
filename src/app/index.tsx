import { useRouter } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';

import { Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { ListenKarte } from '@/components/ListenKarte';
import { naechsteFaelligkeit } from '@/domain/faelligkeit';
import { fotoPfad } from '@/services/fotos';
import { useJournal } from '@/state/journal-context';

export default function Pferdeuebersicht() {
  const router = useRouter();
  const { pferde, eintraege } = useJournal();

  return (
    <FlatList
      data={pferde}
      keyExtractor={(pferd) => pferd.id}
      contentContainerStyle={styles.inhalt}
      renderItem={({ item }) => (
        <ListenKarte
          titel={item.name}
          untertitel={item.rasse ?? undefined}
          bildUri={item.fotoDatei && fotoPfad(item.fotoDatei)}
          faelligkeit={naechsteFaelligkeit(eintraege.filter((e) => e.pferdId === item.id))}
          onPress={() => router.push({ pathname: '/pferd/[id]', params: { id: item.id } })}
        />
      )}
      ListEmptyComponent={
        <LeerHinweis
          titel="Noch keine Pferde"
          text="Tippe auf «+ Pferd erfassen», um dein erstes Pferd anzulegen."
        />
      }
      ListFooterComponent={
        <Knopf text="+ Pferd erfassen" onPress={() => router.push('/pferd/formular')} />
      }
    />
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 12 },
});
