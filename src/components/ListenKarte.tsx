import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { farben } from './farben';

type ListenKarteProps = {
  titel: string;
  untertitel?: string;
  bildUri?: string | null;
  onPress: () => void;
};

export function ListenKarte({ titel, untertitel, bildUri, onPress }: ListenKarteProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={untertitel ? `${titel}, ${untertitel}` : titel}
      onPress={onPress}
      style={({ pressed }) => [styles.karte, pressed && styles.gedrueckt]}
    >
      {bildUri && <Image source={{ uri: bildUri }} style={styles.bild} />}
      <View style={styles.texte}>
        <Text style={styles.titel}>{titel}</Text>
        {untertitel && <Text style={styles.untertitel}>{untertitel}</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  karte: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 72,
    padding: 12,
    borderRadius: 12,
    backgroundColor: farben.flaeche,
  },
  gedrueckt: { opacity: 0.7 },
  bild: { width: 56, height: 56, borderRadius: 28 },
  texte: { flex: 1, gap: 2 },
  titel: { fontSize: 18, fontWeight: '600', color: farben.text },
  untertitel: { fontSize: 16, color: farben.textGedaempft },
});
