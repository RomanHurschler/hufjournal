import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Eintrag } from '@/domain/typen';

import { farben } from './farben';

export type SymbolName = ComponentProps<typeof MaterialCommunityIcons>['name'];

type SymbolProps = { name: SymbolName; groesse?: number; farbe?: string };

/** Symbole sind nur Schmuck. Der Text daneben sagt dasselbe, darum liest VoiceOver sie nicht vor. */
export function Symbol({ name, groesse = 22, farbe = farben.akzent }: SymbolProps) {
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <MaterialCommunityIcons name={name} size={groesse} color={farbe} />
    </View>
  );
}

/** Symbol in einem runden Feld, als Ersatz für ein Bild. */
export function SymbolKreis({ name, groesse = 44 }: { name: SymbolName; groesse?: number }) {
  return (
    <View style={[styles.kreis, { width: groesse, height: groesse, borderRadius: groesse / 2 }]}>
      <Symbol name={name} groesse={groesse * 0.55} />
    </View>
  );
}

export const eintragSymbole: Record<Eintrag['typ'], SymbolName> = {
  training: 'horse-human',
  pflege: 'medical-bag',
  ausritt: 'map-marker-path',
};

const styles = StyleSheet.create({
  kreis: { backgroundColor: farben.akzentHell, alignItems: 'center', justifyContent: 'center' },
});
