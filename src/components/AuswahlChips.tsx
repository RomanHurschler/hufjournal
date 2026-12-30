import { Pressable, StyleSheet, Text, View } from 'react-native';

import { farben } from './farben';

// W steht für die erlaubten Werte, z. B. Trainingsart. So passt onChange immer zu den Optionen.
type AuswahlChipsProps<W extends string> = {
  label: string;
  optionen: Record<W, string>; // Wert und angezeigter Text
  wert: W | null;
  onChange: (wert: W) => void;
  /** Nur bei freiwilligen Angaben: Nochmals antippen hebt die Auswahl auf. */
  onAbwaehlen?: () => void;
  fehler?: string;
};

export function AuswahlChips<W extends string>({
  label,
  optionen,
  wert,
  onChange,
  onAbwaehlen,
  fehler,
}: AuswahlChipsProps<W>) {
  return (
    <View style={styles.feld} accessibilityRole="radiogroup">
      <Text style={styles.label}>{label}</Text>
      <View style={styles.chips}>
        {(Object.keys(optionen) as W[]).map((option) => {
          const gewaehlt = option === wert;
          return (
            <Chip
              key={option}
              text={optionen[option]}
              label={label}
              rolle="radio"
              gewaehlt={gewaehlt}
              onPress={() => (gewaehlt && onAbwaehlen ? onAbwaehlen() : onChange(option))}
            />
          );
        })}
      </View>
      {fehler && <Text style={styles.fehler}>Fehler: {fehler}</Text>}
    </View>
  );
}

type MehrfachChipsProps<W extends string> = {
  label: string;
  optionen: Record<W, string>;
  werte: W[];
  onChange: (werte: W[]) => void;
};

/** Wie AuswahlChips, aber mit mehreren gewählten Werten. */
export function MehrfachChips<W extends string>({
  label,
  optionen,
  werte,
  onChange,
}: MehrfachChipsProps<W>) {
  return (
    <View style={styles.feld}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.chips}>
        {(Object.keys(optionen) as W[]).map((option) => {
          const gewaehlt = werte.includes(option);
          return (
            <Chip
              key={option}
              text={optionen[option]}
              label={label}
              rolle="checkbox"
              gewaehlt={gewaehlt}
              onPress={() =>
                onChange(gewaehlt ? werte.filter((w) => w !== option) : [...werte, option])
              }
            />
          );
        })}
      </View>
    </View>
  );
}

type ChipProps = {
  text: string;
  label: string;
  rolle: 'radio' | 'checkbox';
  gewaehlt: boolean;
  onPress: () => void;
};

function Chip({ text, label, rolle, gewaehlt, onPress }: ChipProps) {
  return (
    <Pressable
      accessibilityRole={rolle}
      accessibilityLabel={`${label}: ${text}`}
      accessibilityState={{ checked: gewaehlt }}
      onPress={onPress}
      style={[styles.chip, gewaehlt && styles.chipGewaehlt]}
    >
      {/* Das Häkchen zeigt die Auswahl auch ohne Farbe. */}
      <Text style={[styles.text, gewaehlt && styles.textGewaehlt]}>
        {gewaehlt ? `✓ ${text}` : text}
      </Text>
    </Pressable>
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
