import { Image, StyleSheet, Text, View } from 'react-native';

import { alsZeitText } from '@/domain/datum';
import type { Moment } from '@/domain/typen';
import { fotoPfad } from '@/services/fotos';

import { farben } from './farben';
import { Knopf } from './Knopf';

type MomentKarteProps = { moment: Moment; onEntfernen?: () => void };

export function MomentKarte({ moment, onEntfernen }: MomentKarteProps) {
  const uhrzeit = alsZeitText(new Date(moment.zeitpunkt));
  return (
    <View style={styles.karte}>
      <Text style={styles.zeit}>
        {uhrzeit} Uhr · {moment.ort ? 'mit Ort' : 'ohne Ort'}
      </Text>
      {moment.fotoDatei && (
        <Image
          source={{ uri: fotoPfad(moment.fotoDatei) }}
          style={styles.foto}
          accessible
          accessibilityLabel={`Foto von ${uhrzeit} Uhr`}
        />
      )}
      {moment.notiz !== '' && <Text style={styles.notiz}>{moment.notiz}</Text>}
      {onEntfernen && <Knopf text="Moment entfernen" art="gefahr" onPress={onEntfernen} />}
    </View>
  );
}

const styles = StyleSheet.create({
  karte: { gap: 10, padding: 12, borderRadius: 12, backgroundColor: farben.flaeche },
  zeit: { fontSize: 16, fontWeight: '600', color: farben.text },
  foto: { width: '100%', height: 200, borderRadius: 8 },
  notiz: { fontSize: 16, color: farben.text },
});
