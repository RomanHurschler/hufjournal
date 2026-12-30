import { StyleSheet, Text, View } from 'react-native';

import { farben } from './farben';
import { SymbolKreis, type SymbolName } from './Symbol';

type LeerHinweisProps = { titel: string; text: string; symbol?: SymbolName };

export function LeerHinweis({ titel, text, symbol }: LeerHinweisProps) {
  return (
    <View style={styles.hinweis}>
      {symbol && <SymbolKreis name={symbol} groesse={72} />}
      <Text style={styles.titel} accessibilityRole="header">
        {titel}
      </Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hinweis: { alignItems: 'center', padding: 24, gap: 10 },
  titel: { fontSize: 18, fontWeight: '700', color: farben.text, textAlign: 'center' },
  text: { fontSize: 16, color: farben.textGedaempft, textAlign: 'center' },
});
