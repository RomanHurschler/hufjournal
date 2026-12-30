import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { farben } from './farben';
import { Symbol } from './Symbol';

type AufklappbarProps = { titel: string; hinweis?: string; children: ReactNode };

/** Karte, deren Inhalt erst nach dem Antippen erscheint. Für freiwillige Angaben. */
export function Aufklappbar({ titel, hinweis, children }: AufklappbarProps) {
  const [offen, setOffen] = useState(false);
  return (
    <View style={styles.karte}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={hinweis ? `${titel}, ${hinweis}` : titel}
        accessibilityState={{ expanded: offen }}
        onPress={() => setOffen(!offen)}
        style={styles.kopf}
      >
        <View style={styles.texte}>
          <Text style={styles.titel}>{titel}</Text>
          {hinweis && <Text style={styles.hinweis}>{hinweis}</Text>}
        </View>
        <Symbol name={offen ? 'chevron-up' : 'chevron-down'} farbe={farben.textGedaempft} />
      </Pressable>
      {offen && <View style={styles.inhalt}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  karte: { borderRadius: 16, backgroundColor: farben.flaeche },
  kopf: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, padding: 16 },
  texte: { flex: 1, gap: 2 },
  titel: { fontSize: 18, fontWeight: '700', color: farben.text },
  hinweis: { fontSize: 15, color: farben.textGedaempft },
  inhalt: { padding: 16, paddingTop: 0, gap: 20 },
});
