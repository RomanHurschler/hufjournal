import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { farben } from './farben';

/** Weisse Fläche, die zusammengehörende Angaben gruppiert. */
export function Karte({ titel, children }: { titel?: string; children: ReactNode }) {
  return (
    <View style={styles.karte}>
      {titel && (
        <Text style={styles.titel} accessibilityRole="header">
          {titel}
        </Text>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  karte: { padding: 16, gap: 16, borderRadius: 16, backgroundColor: farben.flaeche },
  titel: { fontSize: 18, fontWeight: '700', color: farben.text },
});
