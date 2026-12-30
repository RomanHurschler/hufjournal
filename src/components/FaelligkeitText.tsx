import { StyleSheet, Text, View } from 'react-native';

import type { Faelligkeit } from '@/domain/faelligkeit';

import { farben } from './farben';
import { Symbol } from './Symbol';

/** Der Text sagt selbst, ob etwas überfällig ist. Farbe und Symbol heben es nur hervor (3.3). */
export function FaelligkeitText({ faelligkeit }: { faelligkeit: Faelligkeit }) {
  const { text, ueberfaellig } = faelligkeit;
  const farbe = ueberfaellig ? farben.gefahr : farben.akzent;
  return (
    <View style={[styles.feld, ueberfaellig && styles.ueberfaellig]}>
      <Symbol name={ueberfaellig ? 'alert-circle' : 'calendar-clock'} groesse={18} farbe={farbe} />
      <Text style={[styles.text, { color: farbe }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  feld: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: farben.akzentHell,
  },
  ueberfaellig: { backgroundColor: farben.gefahrHell },
  text: { flexShrink: 1, fontSize: 15, fontWeight: '600' },
});
