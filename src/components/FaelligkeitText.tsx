import { StyleSheet, Text } from 'react-native';

import type { Faelligkeit } from '@/domain/faelligkeit';

import { farben } from './farben';

/** Der Text sagt selbst, ob etwas überfällig ist. Die Farbe hebt es nur zusätzlich hervor (3.3). */
export function FaelligkeitText({ faelligkeit }: { faelligkeit: Faelligkeit }) {
  return (
    <Text style={[styles.text, faelligkeit.ueberfaellig && styles.ueberfaellig]}>
      {faelligkeit.text}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 16, fontWeight: '600', color: farben.akzent },
  ueberfaellig: { color: farben.gefahr },
});
