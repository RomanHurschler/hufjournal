import { Pressable, StyleSheet, Text } from 'react-native';

import { farben } from './farben';

type KnopfProps = {
  text: string;
  onPress: () => void;
  art?: 'haupt' | 'neben' | 'gefahr';
  gesperrt?: boolean;
};

export function Knopf({ text, onPress, art = 'haupt', gesperrt = false }: KnopfProps) {
  const textfarbe = { haupt: farben.aufAkzent, neben: farben.akzent, gefahr: farben.gefahr }[art];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: gesperrt }}
      disabled={gesperrt}
      onPress={onPress}
      style={({ pressed }) => [
        styles.knopf,
        { borderColor: art === 'gefahr' ? farben.gefahr : farben.akzent },
        art === 'haupt' && styles.haupt,
        (pressed || gesperrt) && styles.gedaempft,
      ]}
    >
      <Text style={[styles.text, { color: textfarbe }]}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  knopf: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: farben.flaeche,
    alignItems: 'center',
    justifyContent: 'center',
  },
  haupt: { backgroundColor: farben.akzent },
  gedaempft: { opacity: 0.7 },
  text: { fontSize: 17, fontWeight: '600', textAlign: 'center' },
});
