import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { AccessibilityInfo, Alert, Image, ScrollView, StyleSheet, Text } from 'react-native';

import { farben } from '@/components/farben';
import { FormularFeld } from '@/components/FormularFeld';
import { Karte } from '@/components/Karte';
import { Knopf } from '@/components/Knopf';
import { pruefePferd, type PferdFehler } from '@/domain/validierung';
import { fotoAufnehmen, fotoPfad } from '@/services/fotos';
import { useJournal } from '@/state/journal-context';

// Ein Formular für beide Fälle: ohne id ein neues Pferd, mit id ein bestehendes bearbeiten.
export default function PferdFormular() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { pferde, pferdSpeichern, pferdLoeschen } = useJournal();
  const pferd = pferde.find((p) => p.id === id);

  const [name, setName] = useState(pferd?.name ?? '');
  const [rasse, setRasse] = useState(pferd?.rasse ?? '');
  const [geburtsjahr, setGeburtsjahr] = useState(pferd?.geburtsjahr?.toString() ?? '');
  const [fotoDatei, setFotoDatei] = useState(pferd?.fotoDatei ?? null);
  const [neuesFotoUri, setNeuesFotoUri] = useState<string | null>(null);

  const [fehler, setFehler] = useState<PferdFehler>({});
  const [fotoMeldung, setFotoMeldung] = useState<string | null>(null);
  const [kameraOffen, setKameraOffen] = useState(false);

  const angezeigtesFoto = neuesFotoUri ?? (fotoDatei ? fotoPfad(fotoDatei) : null);

  async function handleFoto() {
    setKameraOffen(true);
    setFotoMeldung(null);
    const ergebnis = await fotoAufnehmen();
    setKameraOffen(false);

    switch (ergebnis.status) {
      case 'aufgenommen':
        setNeuesFotoUri(ergebnis.uri);
        break;
      case 'abgebrochen':
        break; // Das bisherige Foto bleibt.
      case 'abgelehnt':
        setFotoMeldung(
          'Kein Zugriff auf die Kamera. Du kannst ihn in den Einstellungen des Handys erlauben oder das Pferd ohne Foto speichern.',
        );
        break;
      case 'fehler':
        setFotoMeldung('Die Kamera konnte nicht verwendet werden. Bitte erneut versuchen.');
        break;
    }
  }

  function handleFotoEntfernen() {
    setNeuesFotoUri(null);
    setFotoDatei(null);
  }

  function handleSpeichern() {
    const pruefung = pruefePferd({ name, rasse, geburtsjahr });
    if (!pruefung.gueltig) {
      setFehler(pruefung.fehler);
      // Liest die Fehler mit VoiceOver oder TalkBack vor.
      AccessibilityInfo.announceForAccessibility(Object.values(pruefung.fehler).join(' '));
      return;
    }
    setFehler({});

    try {
      pferdSpeichern({ id: id ?? null, angaben: pruefung.angaben, fotoDatei, neuesFotoUri });
    } catch (ursache) {
      // Die Ansicht bleibt offen, damit die Eingaben nicht verloren gehen.
      console.warn('Pferd speichern:', ursache);
      Alert.alert(
        'Nicht gespeichert',
        'Das Pferd konnte nicht gespeichert werden. Deine Eingaben sind noch da, bitte versuche es erneut.',
      );
      return;
    }
    Alert.alert('Gespeichert', `${pruefung.angaben.name} wurde gespeichert.`, [
      { text: 'OK', onPress: () => router.back() },
    ]);
  }

  function loeschen(pferdId: string) {
    try {
      pferdLoeschen(pferdId);
    } catch (ursache) {
      console.warn('Pferd löschen:', ursache);
      Alert.alert(
        'Nicht gelöscht',
        'Das Pferd konnte nicht gelöscht werden. Bitte erneut versuchen.',
      );
      return;
    }
    router.dismissTo('/');
  }

  function handleLoeschen(pferdId: string, pferdName: string) {
    Alert.alert(
      `${pferdName} löschen?`,
      'Das Pferd, alle seine Einträge und die Fotos werden endgültig gelöscht.',
      [
        { text: 'Abbrechen', style: 'cancel' },
        { text: 'Löschen', style: 'destructive', onPress: () => loeschen(pferdId) },
      ],
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.inhalt}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen options={{ title: id ? 'Pferd bearbeiten' : 'Pferd erfassen' }} />
      <Karte>
        <FormularFeld
          label="Name"
          pflicht
          value={name}
          onChangeText={setName}
          fehler={fehler.name}
        />
        <FormularFeld label="Rasse" value={rasse} onChangeText={setRasse} />
        <FormularFeld
          label="Geburtsjahr"
          value={geburtsjahr}
          onChangeText={setGeburtsjahr}
          fehler={fehler.geburtsjahr}
          keyboardType="number-pad"
          maxLength={4}
        />
      </Karte>

      <Karte titel="Foto">
        {angezeigtesFoto && (
          <Image
            source={{ uri: angezeigtesFoto }}
            style={styles.bild}
            accessible
            accessibilityLabel="Ausgewähltes Foto des Pferdes"
          />
        )}
        <Knopf
          text={angezeigtesFoto ? 'Neues Foto aufnehmen' : 'Foto aufnehmen'}
          art="neben"
          symbol="camera"
          gesperrt={kameraOffen}
          onPress={handleFoto}
        />
        {angezeigtesFoto && (
          <Knopf text="Foto entfernen" art="gefahr" onPress={handleFotoEntfernen} />
        )}
        {fotoMeldung && (
          <Text style={styles.meldung} accessibilityLiveRegion="polite">
            {fotoMeldung}
          </Text>
        )}
      </Karte>

      <Knopf text="Speichern" gesperrt={kameraOffen} onPress={handleSpeichern} />
      {pferd && (
        <Knopf
          text="Pferd löschen"
          art="gefahr"
          gesperrt={kameraOffen}
          onPress={() => handleLoeschen(pferd.id, pferd.name)}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 16 },
  bild: { width: '100%', height: 220, borderRadius: 12 },
  meldung: { fontSize: 16, color: farben.text },
});
