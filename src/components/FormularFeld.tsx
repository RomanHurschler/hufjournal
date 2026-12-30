import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { farben } from './farben';

// Übernimmt alle Eigenschaften von TextInput, z. B. value, onChangeText und keyboardType.
type FormularFeldProps = TextInputProps & { label: string; pflicht?: boolean; fehler?: string };

export function FormularFeld({ label, pflicht = false, fehler, ...eingabe }: FormularFeldProps) {
  const beschriftung = pflicht ? `${label} (Pflicht)` : label;
  return (
    <View style={styles.feld}>
      <Text style={styles.label}>{beschriftung}</Text>
      <TextInput
        {...eingabe}
        accessibilityLabel={fehler ? `${beschriftung}, Fehler: ${fehler}` : beschriftung}
        style={[
          styles.eingabe,
          eingabe.multiline && styles.mehrzeilig,
          fehler ? styles.eingabeFehler : null,
        ]}
      />
      {fehler && <Text style={styles.fehler}>Fehler: {fehler}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  feld: { gap: 6 },
  label: { fontSize: 16, fontWeight: '600', color: farben.text },
  eingabe: {
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: farben.rand,
    backgroundColor: farben.flaeche,
    fontSize: 17,
    color: farben.text,
  },
  mehrzeilig: { minHeight: 96, textAlignVertical: 'top' },
  eingabeFehler: { borderColor: farben.gefahr, borderWidth: 2 },
  fehler: { fontSize: 16, color: farben.gefahr },
});
