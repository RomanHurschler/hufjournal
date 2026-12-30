import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { AccessibilityInfo, Alert, ScrollView, StyleSheet, Text } from 'react-native';

import { Aufklappbar } from '@/components/Aufklappbar';
import { AuswahlChips, MehrfachChips } from '@/components/AuswahlChips';
import { DatumFeld } from '@/components/DatumFeld';
import { farben } from '@/components/farben';
import { FormularFeld } from '@/components/FormularFeld';
import { Karte } from '@/components/Karte';
import { Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { MomentErfassen } from '@/components/MomentErfassen';
import { MomentKarte } from '@/components/MomentKarte';
import { ZeitFeld } from '@/components/ZeitFeld';
import { momentHinzufuegen, type AusrittEntwurf } from '@/domain/ausritt';
import { boeden, gangarten, verhaltensarten } from '@/domain/bezeichnungen';
import { heute } from '@/domain/datum';
import { pruefeAusritt, type AusrittFehler } from '@/domain/validierung';
import { standortLesen } from '@/services/standort';
import { useJournal } from '@/state/journal-context';

// Das Formular zeigt immer den Entwurf aus dem gemeinsamen State. Jede Änderung wird sofort
// gesichert, damit nach einem Abbruch der App nichts fehlt (4.6).
export default function AusrittFormular() {
  const router = useRouter();
  const { pferde, eintraege, entwurf, entwurfProblem, ...journal } = useJournal();
  const [fehler, setFehler] = useState<AusrittFehler>({});
  const [gesperrt, setGesperrt] = useState(false);
  const [startortMeldung, setStartortMeldung] = useState<string | null>(null);
  const pferd = pferde.find((p) => p.id === entwurf?.pferdId);

  if (!entwurf || !pferd) {
    return <LeerHinweis titel="Kein offener Ausritt" text="Beginne einen Ausritt beim Pferd." />;
  }
  const schonGespeichert = eintraege.some((e) => e.id === entwurf.id);

  function aendern(teil: Partial<AusrittEntwurf>) {
    journal.entwurfAendern((alt) => ({ ...alt, ...teil }));
  }

  async function handleStartort() {
    setGesperrt(true);
    setStartortMeldung('Standort wird gelesen …');
    const ergebnis = await standortLesen();
    setGesperrt(false);

    let meldung = 'Startort gespeichert.';
    if (ergebnis.status === 'gefunden') {
      aendern({ startort: ergebnis.ort });
    } else if (ergebnis.status === 'abgelehnt') {
      meldung =
        'Kein Zugriff auf den Standort. Du kannst den Ausritt ohne Ort speichern oder den Standort in den Einstellungen des Handys erlauben.';
    } else {
      meldung = 'Es wurde kein Standort gefunden. Du kannst den Ausritt trotzdem speichern.';
    }
    setStartortMeldung(meldung);
    AccessibilityInfo.announceForAccessibility(meldung);
  }

  function handleMomentEntfernen(momentId: string) {
    Alert.alert('Moment entfernen?', 'Foto und Notiz dieses Moments werden entfernt.', [
      { text: 'Abbrechen', style: 'cancel' },
      {
        text: 'Entfernen',
        style: 'destructive',
        onPress: () =>
          journal.entwurfAendern((alt) => ({
            ...alt,
            momente: alt.momente.filter((m) => m.id !== momentId),
          })),
      },
    ]);
  }

  function handleSpeichern(aktuell: AusrittEntwurf) {
    const pruefung = pruefeAusritt(aktuell);
    if (!pruefung.gueltig) {
      setFehler(pruefung.fehler);
      const texte = Object.values(pruefung.fehler).join(' ');
      AccessibilityInfo.announceForAccessibility(texte);
      // Das Formular ist lang. Der Dialog zeigt den Fehler auch, wenn das Feld nicht sichtbar ist.
      Alert.alert('Bitte prüfen', texte);
      return;
    }
    setFehler({});

    try {
      journal.ausrittSpeichern(pruefung.angaben);
    } catch (ursache) {
      console.warn('Ausritt speichern:', ursache);
      Alert.alert(
        'Nicht gespeichert',
        'Der Ausritt konnte nicht gespeichert werden. Deine Eingaben sind noch da, bitte versuche es erneut.',
      );
      return;
    }
    router.dismissTo({ pathname: '/ausritt/[id]', params: { id: aktuell.id } });
    Alert.alert('Gespeichert', 'Der Ausritt wurde gespeichert.');
  }

  function verwerfen() {
    try {
      journal.entwurfVerwerfen();
    } catch (ursache) {
      console.warn('Entwurf verwerfen:', ursache);
      Alert.alert('Nicht verworfen', 'Das hat nicht geklappt. Bitte erneut versuchen.');
      return;
    }
    router.back();
  }

  function handleVerwerfen() {
    Alert.alert(
      schonGespeichert ? 'Änderungen verwerfen?' : 'Ausritt verwerfen?',
      schonGespeichert
        ? 'Der gespeicherte Ausritt bleibt, wie er vorher war.'
        : 'Alle Angaben und Momente dieses Ausritts werden gelöscht.',
      [
        { text: 'Abbrechen', style: 'cancel' },
        { text: 'Verwerfen', style: 'destructive', onPress: verwerfen },
      ],
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.inhalt}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <Stack.Screen
        options={{ title: schonGespeichert ? 'Ausritt bearbeiten' : `Ausritt mit ${pferd.name}` }}
      />
      {entwurfProblem === 'sichern' ? (
        <Text style={styles.warnung}>
          Achtung: Der Entwurf konnte nicht gesichert werden. Schliesse die App nicht, bevor du den
          Ausritt gespeichert hast.
        </Text>
      ) : (
        <Text style={styles.hinweis}>Alles wird laufend als Entwurf gesichert.</Text>
      )}

      {entwurf.momente.length > 0 && (
        <Karte titel={`Momente (${entwurf.momente.length})`}>
          {entwurf.momente.map((moment) => (
            <MomentKarte
              key={moment.id}
              moment={moment}
              onEntfernen={() => handleMomentEntfernen(moment.id)}
            />
          ))}
        </Karte>
      )}
      <MomentErfassen
        neuerMoment={entwurf.neuerMoment}
        // Beim späteren Bearbeiten ist man meist nicht mehr am Ort des Moments.
        mitOrtVorgabe={!schonGespeichert}
        gesperrt={gesperrt}
        setGesperrt={setGesperrt}
        onAendern={(teil) =>
          journal.entwurfAendern((alt) => ({
            ...alt,
            neuerMoment: { ...alt.neuerMoment, ...teil },
          }))
        }
        onFertig={(moment) => journal.entwurfAendern((alt) => momentHinzufuegen(alt, moment))}
        fehler={fehler.neuerMoment}
      />

      <Karte titel="Zeit und Dauer">
        <DatumFeld
          label="Datum"
          wert={entwurf.datum}
          onChange={(datum) => aendern({ datum })}
          maximum={heute()}
          fehler={fehler.datum}
        />
        <ZeitFeld
          label="Startzeit"
          wert={entwurf.startzeit}
          onChange={(startzeit) => aendern({ startzeit })}
          fehler={fehler.startzeit}
        />
        <FormularFeld
          label="Dauer in Minuten"
          pflicht
          value={entwurf.dauer}
          onChangeText={(dauer) => aendern({ dauer })}
          fehler={fehler.dauer}
          keyboardType="number-pad"
          maxLength={4}
        />
      </Karte>

      <Aufklappbar titel="Weitere Angaben" hinweis="Route, Gangarten, Boden, Verhalten, Notiz">
        <FormularFeld
          label="Routenname"
          value={entwurf.route}
          onChangeText={(route) => aendern({ route })}
        />
        <MehrfachChips
          label="Gangarten"
          optionen={gangarten}
          werte={entwurf.gangarten}
          onChange={(werte) => aendern({ gangarten: werte })}
        />
        <AuswahlChips
          label="Boden"
          optionen={boeden}
          wert={entwurf.boden}
          onChange={(boden) => aendern({ boden })}
          onAbwaehlen={() => aendern({ boden: null })}
        />
        <AuswahlChips
          label="Verhalten"
          optionen={verhaltensarten}
          wert={entwurf.verhalten}
          onChange={(verhalten) => aendern({ verhalten })}
          onAbwaehlen={() => aendern({ verhalten: null })}
        />
        <FormularFeld
          label="Notiz zum Ausritt"
          value={entwurf.notiz}
          onChangeText={(notiz) => aendern({ notiz })}
          multiline
        />
      </Aufklappbar>

      <Aufklappbar
        titel="Startort"
        hinweis={entwurf.startort ? 'Gespeichert' : 'Für das Wetter, freiwillig'}
      >
        <Text style={styles.text}>Ohne Startort zählt der Ort des ersten Moments.</Text>
        <Knopf
          text={entwurf.startort ? 'Neu bestimmen' : 'Aktuellen Ort verwenden'}
          art="neben"
          symbol="map-marker"
          gesperrt={gesperrt}
          onPress={handleStartort}
        />
        {startortMeldung && <Text style={styles.text}>{startortMeldung}</Text>}
      </Aufklappbar>

      <Knopf
        text="Ausritt speichern"
        gesperrt={gesperrt}
        onPress={() => handleSpeichern(entwurf)}
      />
      {entwurf.offen && (
        <Knopf
          text={schonGespeichert ? 'Änderungen verwerfen' : 'Ausritt verwerfen'}
          art="gefahr"
          gesperrt={gesperrt}
          onPress={handleVerwerfen}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: 16, paddingBottom: 48, gap: 16 },
  hinweis: { fontSize: 15, color: farben.textGedaempft },
  text: { fontSize: 16, color: farben.text },
  warnung: { fontSize: 16, color: farben.gefahr },
});
