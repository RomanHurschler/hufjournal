import { Pressable, StyleSheet, Text, View } from 'react-native';

import { farben } from './farben';

// W steht für die erlaubten Werte, z. B. Trainingsart. So passt onChange immer zu den Optionen.
type AuswahlChipsProps<W extends string> = {
  label: string;
  optionen: Record<W, string>; // Wert und angezeigter Text
  wert: W | null;
  onChange: (wert: W) => void;
  fehler?: string;
};

export function AuswahlChips<W extends string>({
  label,
  optionen,
  wert,
  onChange,
  fehler,
}: AuswahlChipsProps<W>) {
  return (
    <View style={styles.feld} accessibilityRole="radiogroup">
      <Text style={styles.label}>{label}</Text>
      <View style={styles.chips}>
        {(Object.keys(optionen) as W[]).map((option) => {
          const gewaehlt = option === wert;
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityLabel={`${label}: ${optionen[option]}`}
              accessibilityState={{ checked: gewaehlt }}
              onPress={() => onChange(option)}
              style={[styles.chip, gewaehlt && styles.chipGewaehlt]}
            >
              {/* Das Häkchen zeigt die Auswahl auch ohne Farbe. */}
              <Text style={[styles.text, gewaehlt && styles.textGewaehlt]}>
                {gewaehlt ? `✓ ${optionen[option]}` : optionen[option]}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {fehler && <Text style={styles.fehler}>Fehler: {fehler}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  feld: { gap: 8 },
  label: { fontSize: 16, fontWeight: '600', color: farben.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    minHeight: 44,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: farben.rand,
    backgroundColor: farben.flaeche,
    justifyContent: 'center',
  },
  chipGewaehlt: { borderColor: farben.akzent, backgroundColor: farben.akzent },
  text: { fontSize: 16, color: farben.text },
  textGewaehlt: { color: farben.aufAkzent, fontWeight: '600' },
  fehler: { fontSize: 16, color: farben.gefahr },
});
