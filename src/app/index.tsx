import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { fotoAufnehmen } from '@/services/fotos';
import { standortLesen, type Ort } from '@/services/standort';

// Vorübergehende Testseite: prüft Kamera, Standort und Karte auf dem Gerät.
// Sie wird mit US1 durch die Pferdeübersicht ersetzt.
export default function Geraetetest() {
  const [fotoUri, setFotoUri] = useState<string | null>(null);
  const [fotoMeldung, setFotoMeldung] = useState('Noch kein Foto aufgenommen.');
  const [kameraOffen, setKameraOffen] = useState(false);

  const [ort, setOrt] = useState<Ort | null>(null);
  const [ortMeldung, setOrtMeldung] = useState('Standort noch nicht gelesen.');
  const [ortLaedt, setOrtLaedt] = useState(false);

  async function handleFoto() {
    setKameraOffen(true);
    const ergebnis = await fotoAufnehmen();
    setKameraOffen(false);

    switch (ergebnis.status) {
      case 'aufgenommen':
        setFotoUri(ergebnis.uri);
        setFotoMeldung('Foto aufgenommen.');
        break;
      case 'abgebrochen':
        setFotoMeldung('Aufnahme abgebrochen.');
        break;
      case 'abgelehnt':
        setFotoMeldung(
          'Kein Zugriff auf die Kamera. Du kannst ihn in den Einstellungen des Handys erlauben.',
        );
        break;
      case 'fehler':
        setFotoMeldung('Die Kamera konnte nicht verwendet werden. Bitte erneut versuchen.');
        break;
    }
  }

  async function handleStandort() {
    setOrtLaedt(true);
    setOrtMeldung('Standort wird gelesen …');
    const ergebnis = await standortLesen();
    setOrtLaedt(false);

    switch (ergebnis.status) {
      case 'gefunden':
        setOrt(ergebnis.ort);
        setOrtMeldung(
          `Standort: ${ergebnis.ort.latitude.toFixed(5)}, ${ergebnis.ort.longitude.toFixed(5)}`,
        );
        break;
      case 'abgelehnt':
        setOrtMeldung(
          'Kein Zugriff auf den Standort. Du kannst ihn in den Einstellungen des Handys erlauben.',
        );
        break;
      case 'fehler':
        setOrtMeldung(
          'Der Standort konnte nicht gelesen werden. Sind die Ortungsdienste eingeschaltet?',
        );
        break;
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.inhalt}>
      <View style={styles.abschnitt}>
        <Text style={styles.titel} accessibilityRole="header">
          1. Kamera
        </Text>
        <TestKnopf text="Foto aufnehmen" gesperrt={kameraOffen} onPress={handleFoto} />
        <Text style={styles.text} accessibilityLiveRegion="polite">
          {fotoMeldung}
        </Text>
        {fotoUri && (
          <Image
            source={{ uri: fotoUri }}
            style={styles.foto}
            resizeMode="contain"
            accessible
            accessibilityLabel="Aufgenommenes Testfoto"
          />
        )}
      </View>

      <View style={styles.abschnitt}>
        <Text style={styles.titel} accessibilityRole="header">
          2. Standort und Karte
        </Text>
        <TestKnopf text="Standort lesen" gesperrt={ortLaedt} onPress={handleStandort} />
        <Text style={styles.text} accessibilityLiveRegion="polite">
          {ortMeldung}
        </Text>
        {ort && (
          <MapView
            style={styles.karte}
            // Delta = sichtbarer Ausschnitt in Grad, 0.01 entspricht ungefähr 1 km.
            region={{ ...ort, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
            accessibilityLabel="Karte mit deinem Standort"
          >
            <Marker coordinate={ort} title="Dein Standort" />
          </MapView>
        )}
      </View>
    </ScrollView>
  );
}

type TestKnopfProps = { text: string; gesperrt: boolean; onPress: () => void };

function TestKnopf({ text, gesperrt, onPress }: TestKnopfProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={text}
      accessibilityState={{ disabled: gesperrt }}
      disabled={gesperrt}
      onPress={onPress}
      style={({ pressed }) => [styles.knopf, (pressed || gesperrt) && styles.knopfGedaempft]}
    >
      <Text style={styles.knopfText}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 32 },
  abschnitt: { gap: 12 },
  titel: { fontSize: 20, fontWeight: '600', color: '#1C1C1E' },
  text: { fontSize: 16, color: '#1C1C1E' },
  knopf: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#1F5C3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  knopfGedaempft: { backgroundColor: '#4A6B58' },
  knopfText: { fontSize: 17, fontWeight: '600', color: '#FFFFFF' },
  foto: { width: '100%', height: 260 },
  karte: { width: '100%', height: 300 },
});
