import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { alsZeitText, zeitAlsDate } from '@/domain/datum';

import { farben } from './farben';
import { Knopf } from './Knopf';

type ZeitFeldProps = {
  label: string;
  wert: string; // HH:MM
  onChange: (wert: string) => void;
  fehler?: string;
};

/** Gleich aufgebaut wie DatumFeld, aber für eine Uhrzeit. */
export function ZeitFeld({ label, wert, onChange, fehler }: ZeitFeldProps) {
  const auswahl = {
    value: zeitAlsDate(wert),
    onValueChange: (_ereignis: unknown, zeit: Date) => onChange(alsZeitText(zeit)),
  };

  return (
    <View style={styles.feld}>
      <Text style={styles.label}>{label}</Text>
      {Platform.OS === 'ios' ? (
        <DateTimePicker
          {...auswahl}
          mode="time"
          display="compact"
          locale="de-CH"
          themeVariant="light"
          accentColor={farben.akzent}
          accessibilityLabel={label}
          style={styles.waehler}
        />
      ) : (
        <Knopf
          text={`${wert} Uhr ändern`}
          art="neben"
          onPress={() => DateTimePickerAndroid.open({ ...auswahl, mode: 'time', is24Hour: true })}
        />
      )}
      {fehler && <Text style={styles.fehler}>Fehler: {fehler}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  feld: { gap: 8 },
  label: { fontSize: 16, fontWeight: '600', color: farben.text },
  waehler: { alignSelf: 'flex-start', minHeight: 44 },
  fehler: { fontSize: 16, color: farben.gefahr },
});
