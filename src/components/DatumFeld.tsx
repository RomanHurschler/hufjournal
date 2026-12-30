import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { alsDate, alsDatumText, formatiereDatum } from '@/domain/datum';

import { farben } from './farben';
import { Knopf } from './Knopf';

type DatumFeldProps = {
  label: string;
  wert: string; // JJJJ-MM-TT
  onChange: (wert: string) => void;
  minimum?: string;
  maximum?: string;
  fehler?: string;
};

export function DatumFeld({ label, wert, onChange, minimum, maximum, fehler }: DatumFeldProps) {
  const auswahl = {
    value: alsDate(wert),
    minimumDate: minimum ? alsDate(minimum) : undefined,
    maximumDate: maximum ? alsDate(maximum) : undefined,
    onValueChange: (_ereignis: unknown, datum: Date) => onChange(alsDatumText(datum)),
  };

  return (
    <View style={styles.feld}>
      <View style={styles.zeile}>
        <Text style={styles.label}>{label}</Text>
        {/* iOS zeigt den Wähler direkt im Formular, Android öffnet ihn als Dialog. */}
        {Platform.OS === 'ios' ? (
          <DateTimePicker
            {...auswahl}
            mode="date"
            display="compact"
            locale="de-CH"
            themeVariant="light"
            accentColor={farben.akzent}
            accessibilityLabel={label}
            style={styles.waehler}
          />
        ) : (
          <Knopf
            text={`${formatiereDatum(wert)} ändern`}
            art="neben"
            onPress={() => DateTimePickerAndroid.open({ ...auswahl, mode: 'date' })}
          />
        )}
      </View>
      {fehler && <Text style={styles.fehler}>Fehler: {fehler}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  feld: { gap: 8 },
  label: { flexGrow: 1, fontSize: 16, fontWeight: '600', color: farben.text },
  // Bei grosser Schrift rutscht der Wähler unter die Beschriftung.
  zeile: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, minHeight: 44 },
  waehler: { minHeight: 44 },
  fehler: { fontSize: 16, color: farben.gefahr },
});
