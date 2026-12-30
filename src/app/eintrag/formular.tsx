import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { AccessibilityInfo, Alert, ScrollView, StyleSheet, View } from 'react-native';

import { AuswahlChips } from '@/components/AuswahlChips';
import { DatumFeld } from '@/components/DatumFeld';
import { FormularFeld } from '@/components/FormularFeld';
import { Karte } from '@/components/Karte';
import { Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { pflegearten, trainingsarten } from '@/domain/bezeichnungen';
import { heute, tageSpaeter } from '@/domain/datum';
import type { Pflegeart, Trainingsart } from '@/domain/typen';
import { pruefeEintrag, type EintragFehler } from '@/domain/validierung';
import { useJournal } from '@/state/journal-context';

// Neuer Eintrag: Adresse mit pferdId. Bestehender Eintrag: zusätzlich mit id.
export default function EintragFormular() {
  const router = useRouter();
  const { id, pferdId } = useLocalSearchParams<{ id?: string; pferdId: string }>();
  const { pferde, eintraege, eintragSpeichern, eintragLoeschen } = useJournal();
  const pferd = pferde.find((p) => p.id === pferdId);
  const gefunden = eintraege.find((e) => e.id === id);
  // Ausritte haben ein eigenes Formular.
  const eintrag = gefunden?.typ === 'ausritt' ? undefined : gefunden;
  const training = eintrag?.typ === 'training' ? eintrag : null;
  const pflege = eintrag?.typ === 'pflege' ? eintrag : null;

  const [typ, setTyp] = useState<'training' | 'pflege'>(eintrag?.typ ?? 'training');
  const [trainingsart, setTrainingsart] = useState<Trainingsart | null>(
    training?.trainingsart ?? null,
  );
  const [pflegeart, setPflegeart] = useState<Pflegeart | null>(pflege?.pflegeart ?? null);
  const [datum, setDatum] = useState(eintrag?.datum ?? heute());
  const [dauer, setDauer] = useState(training?.dauerMin.toString() ?? '');
  const [faelligAm, setFaelligAm] = useState(pflege?.faelligAm ?? null);
  const [notiz, setNotiz] = useState(eintrag?.notiz ?? '');
  const [fehler, setFehler] = useState<EintragFehler>({});

  if (!pferd || (id && !eintrag)) {
    return <LeerHinweis titel="Nicht gefunden" text="Dieser Eintrag ist nicht mehr vorhanden." />;
  }

  function handleTyp(neu: 'training' | 'pflege') {
    setTyp(neu);
    setFehler({});
  }

  function handleSpeichern() {
    const pruefung = pruefeEintrag({
      typ,
      trainingsart,
      pflegeart,
      datum,
      dauer,
      faelligAm,
      notiz,
    });
    if (!pruefung.gueltig) {
      setFehler(pruefung.fehler);
      // Liest die Fehler mit VoiceOver oder TalkBack vor.
      AccessibilityInfo.announceForAccessibility(Object.values(pruefung.fehler).join(' '));
      return;
    }
    setFehler({});

    try {
      eintragSpeichern({ id: id ?? null, pferdId, angaben: pruefung.angaben });
    } catch (ursache) {
      // Die Ansicht bleibt offen, damit die Eingaben nicht verloren gehen (2.6).
      console.warn('Eintrag speichern:', ursache);
      Alert.alert(
        'Nicht gespeichert',
        'Der Eintrag konnte nicht gespeichert werden. Deine Eingaben sind noch da, bitte versuche es erneut.',
      );
      return;
    }
    Alert.alert('Gespeichert', 'Der Eintrag wurde gespeichert.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  }

  function loeschen(eintragId: string) {
    try {
      eintragLoeschen(eintragId);
    } catch (ursache) {
      console.warn('Eintrag löschen:', ursache);
      Alert.alert(
        'Nicht gelöscht',
        'Der Eintrag konnte nicht gelöscht werden. Bitte erneut versuchen.',
      );
      return;
    }
    router.back();
  }

  function handleLoeschen(eintragId: string) {
    Alert.alert('Eintrag löschen?', 'Der Eintrag wird endgültig gelöscht.', [
      { text: 'Abbrechen', style: 'cancel' },
      { text: 'Löschen', style: 'destructive', onPress: () => loeschen(eintragId) },
    ]);
  }

  return (
    <ScrollView
      contentContainerStyle={styles.inhalt}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen options={{ title: id ? 'Eintrag bearbeiten' : `Eintrag für ${pferd.name}` }} />

      {/* Ein bestehender Eintrag behält seinen Typ. */}
      {!eintrag && (
        <AuswahlChips
          label="Was möchtest du erfassen?"
          optionen={{ training: 'Training', pflege: 'Pflege' }}
          wert={typ}
          onChange={handleTyp}
        />
      )}

      <Karte>
        {typ === 'training' ? (
          <AuswahlChips
            label="Trainingsart (Pflicht)"
            optionen={trainingsarten}
            wert={trainingsart}
            onChange={setTrainingsart}
            fehler={fehler.art}
          />
        ) : (
          <AuswahlChips
            label="Pflegeart (Pflicht)"
            optionen={pflegearten}
            wert={pflegeart}
            onChange={setPflegeart}
            fehler={fehler.art}
          />
        )}

        <DatumFeld
          label="Datum (Pflicht)"
          wert={datum}
          onChange={setDatum}
          maximum={heute()}
          fehler={fehler.datum}
        />

        {typ === 'training' && (
          <FormularFeld
            label="Dauer in Minuten"
            pflicht
            value={dauer}
            onChangeText={setDauer}
            fehler={fehler.dauer}
            keyboardType="number-pad"
            maxLength={4}
          />
        )}

        {typ === 'pflege' && faelligAm === null && (
          <Knopf
            text="Nächstes Datum setzen"
            art="neben"
            symbol="calendar-clock"
            onPress={() => setFaelligAm(tageSpaeter(datum, 1))}
          />
        )}
        {typ === 'pflege' && faelligAm !== null && (
          <View style={styles.gruppe}>
            <DatumFeld
              label="Nächstes Datum"
              wert={faelligAm}
              onChange={setFaelligAm}
              fehler={fehler.faelligAm}
            />
            <Knopf
              text="Nächstes Datum entfernen"
              art="gefahr"
              onPress={() => setFaelligAm(null)}
            />
          </View>
        )}

        <FormularFeld label="Notiz" value={notiz} onChangeText={setNotiz} multiline />
      </Karte>

      <Knopf text="Speichern" onPress={handleSpeichern} />
      {eintrag && (
        <Knopf text="Eintrag löschen" art="gefahr" onPress={() => handleLoeschen(eintrag.id)} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 20 },
  gruppe: { gap: 10 },
});
