import { StyleSheet, Text, View } from 'react-native';

import { farben } from './farben';

type LeerHinweisProps = { titel: string; text: string };

export function LeerHinweis({ titel, text }: LeerHinweisProps) {
  return (
    <View style={styles.hinweis}>
      <Text style={styles.titel} accessibilityRole="header">
        {titel}
      </Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hinweis: { paddingVertical: 32, gap: 8 },
  titel: { fontSize: 20, fontWeight: '600', color: farben.text, textAlign: 'center' },
  text: { fontSize: 16, color: farben.textGedaempft, textAlign: 'center' },
});
