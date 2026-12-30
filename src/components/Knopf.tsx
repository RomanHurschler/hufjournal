import { Pressable, StyleSheet, Text } from 'react-native';

import { farben } from './farben';
import { Symbol, type SymbolName } from './Symbol';

type KnopfProps = {
  text: string;
  onPress: () => void;
  // haupt: wichtigste Aktion der Ansicht, neben: weitere Aktionen, gefahr: Löschen und Verwerfen
  art?: 'haupt' | 'neben' | 'gefahr';
  symbol?: SymbolName;
  gesperrt?: boolean;
  /** Teilt sich die Zeile mit einem anderen Knopf. */
  inZeile?: boolean;
};

const textfarben = { haupt: farben.aufAkzent, neben: farben.akzent, gefahr: farben.gefahr };

export function Knopf({
  text,
  onPress,
  art = 'haupt',
  symbol,
  gesperrt = false,
  inZeile = false,
}: KnopfProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={text}
      accessibilityState={{ disabled: gesperrt }}
      disabled={gesperrt}
      onPress={onPress}
      style={({ pressed }) => [
        styles.knopf,
        styles[art],
        inZeile && styles.inZeile,
        (pressed || gesperrt) && styles.gedaempft,
      ]}
    >
      {symbol && <Symbol name={symbol} farbe={textfarben[art]} />}
      <Text style={[styles.text, { color: textfarben[art] }]}>{text}</Text>
    </Pressable>
  );
}

/** Kleiner Textknopf für die Kopfzeile. */
export function KopfKnopf({ text, onPress }: { text: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={8} style={styles.kopf}>
      <Text style={styles.kopfText}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  knopf: {
    flexDirection: 'row',
    gap: 8,
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  haupt: { backgroundColor: farben.akzent },
  neben: { backgroundColor: farben.akzentHell },
  gefahr: { backgroundColor: 'transparent' },
  // Reicht die Breite bei grosser Schrift nicht, rutscht der Knopf auf eine eigene Zeile.
  inZeile: { flexGrow: 1, flexBasis: 140 },
  gedaempft: { opacity: 0.6 },
  text: { flexShrink: 1, fontSize: 17, fontWeight: '600', textAlign: 'center' },
  kopf: { minHeight: 36, paddingHorizontal: 8, justifyContent: 'center' },
  kopfText: { fontSize: 17, fontWeight: '600', color: farben.akzent },
});
