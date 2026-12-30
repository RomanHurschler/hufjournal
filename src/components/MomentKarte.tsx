import { Image, StyleSheet, Text, View } from 'react-native';

import { alsZeitText } from '@/domain/datum';
import type { Moment } from '@/domain/typen';
import { fotoPfad } from '@/services/fotos';

import { farben } from './farben';
import { Knopf } from './Knopf';
import { Symbol } from './Symbol';

type MomentKarteProps = {
  moment: Moment;
  /** Im Formular ist das Foto klein und der Moment lässt sich entfernen. */
  onEntfernen?: () => void;
};

export function MomentKarte({ moment, onEntfernen }: MomentKarteProps) {
  const uhrzeit = alsZeitText(new Date(moment.zeitpunkt));
  const klein = onEntfernen !== undefined;
  return (
    <View style={[styles.moment, klein && styles.momentKlein]}>
      {moment.fotoDatei && (
        <Image
          source={{ uri: fotoPfad(moment.fotoDatei) }}
          style={klein ? styles.fotoKlein : styles.foto}
          accessible
          accessibilityLabel={`Foto von ${uhrzeit} Uhr`}
        />
      )}
      <View style={styles.texte}>
        <View style={styles.zeile}>
          <Text style={styles.zeit}>{uhrzeit} Uhr</Text>
          <Symbol
            name={moment.ort ? 'map-marker' : 'map-marker-off'}
            groesse={16}
            farbe={farben.textGedaempft}
          />
          <Text style={styles.ort}>{moment.ort ? 'mit Ort' : 'ohne Ort'}</Text>
        </View>
        {moment.notiz !== '' && <Text style={styles.notiz}>{moment.notiz}</Text>}
        {onEntfernen && (
          <View style={styles.entfernen}>
            <Knopf text="Entfernen" art="gefahr" onPress={onEntfernen} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  moment: { gap: 10 },
  momentKlein: { flexDirection: 'row', gap: 14 },
  foto: { width: '100%', height: 200, borderRadius: 12 },
  fotoKlein: { width: 84, height: 84, borderRadius: 12 },
  texte: { flexGrow: 1, flexShrink: 1, gap: 4, alignItems: 'flex-start' },
  zeile: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 4 },
  zeit: { marginRight: 6, fontSize: 16, fontWeight: '600', color: farben.text },
  ort: { fontSize: 15, color: farben.textGedaempft },
  // Gleicht den Innenabstand des Knopfs aus, damit der Text bündig steht.
  entfernen: { marginLeft: -16 },
  notiz: { fontSize: 16, color: farben.text },
});
