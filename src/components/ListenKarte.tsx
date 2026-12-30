import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Faelligkeit } from '@/domain/faelligkeit';

import { FaelligkeitText } from './FaelligkeitText';
import { farben } from './farben';
import { Symbol, SymbolKreis, type SymbolName } from './Symbol';

type ListenKarteProps = {
  titel: string;
  untertitel?: string;
  symbol: SymbolName; // erscheint, wenn es kein Bild gibt
  bildUri?: string | null;
  gross?: boolean;
  faelligkeit?: Faelligkeit | null;
  onPress: () => void;
};

export function ListenKarte({
  titel,
  untertitel,
  symbol,
  bildUri,
  gross = false,
  faelligkeit,
  onPress,
}: ListenKarteProps) {
  const bildgroesse = gross ? 64 : 44;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[titel, untertitel, faelligkeit?.text].filter(Boolean).join(', ')}
      onPress={onPress}
      style={({ pressed }) => [styles.karte, pressed && styles.gedrueckt]}
    >
      <View style={styles.zeile}>
        {bildUri ? (
          <Image
            source={{ uri: bildUri }}
            style={{ width: bildgroesse, height: bildgroesse, borderRadius: bildgroesse / 2 }}
          />
        ) : (
          <SymbolKreis name={symbol} groesse={bildgroesse} />
        )}
        <View style={styles.texte}>
          <Text style={gross ? styles.titelGross : styles.titel}>{titel}</Text>
          {untertitel && (
            <Text style={styles.untertitel} numberOfLines={3}>
              {untertitel}
            </Text>
          )}
        </View>
        <Symbol name="chevron-right" farbe={farben.textGedaempft} />
      </View>
      {faelligkeit && <FaelligkeitText faelligkeit={faelligkeit} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  karte: { padding: 14, gap: 12, borderRadius: 16, backgroundColor: farben.flaeche },
  gedrueckt: { opacity: 0.6 },
  zeile: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  texte: { flex: 1, gap: 2 },
  titel: { fontSize: 17, fontWeight: '600', color: farben.text },
  titelGross: { fontSize: 20, fontWeight: '700', color: farben.text },
  untertitel: { fontSize: 15, color: farben.textGedaempft },
});
