import { randomUUID } from 'expo-crypto';
import { useState } from 'react';
import { AccessibilityInfo, Image, StyleSheet, Switch, Text, View } from 'react-native';

import type { NeuerMoment } from '@/domain/ausritt';
import type { Moment, Ort } from '@/domain/typen';
import { pruefeMoment } from '@/domain/validierung';
import { fotoAufnehmen, fotoPfad, fotoSpeichern } from '@/services/fotos';
import { standortLesen } from '@/services/standort';

import { farben } from './farben';
import { FormularFeld } from './FormularFeld';
import { Knopf } from './Knopf';

type MomentErfassenProps = {
  neuerMoment: NeuerMoment;
  mitOrtVorgabe: boolean;
  gesperrt: boolean; // solange Kamera oder Standort arbeiten
  setGesperrt: (gesperrt: boolean) => void;
  onAendern: (teil: Partial<NeuerMoment>) => void;
  onFertig: (moment: Moment) => void;
  fehler?: string;
};

export function MomentErfassen({
  neuerMoment,
  mitOrtVorgabe,
  gesperrt,
  setGesperrt,
  onAendern,
  onFertig,
  fehler,
}: MomentErfassenProps) {
  const [mitOrt, setMitOrt] = useState(mitOrtVorgabe);
  const [meldung, setMeldung] = useState<string | null>(null);

  // Zeigt die Meldung an und liest sie mit VoiceOver oder TalkBack vor.
  function melden(text: string) {
    setMeldung(text);
    AccessibilityInfo.announceForAccessibility(text);
  }

  async function handleFoto() {
    setGesperrt(true);
    setMeldung(null);
    const ergebnis = await fotoAufnehmen();
    setGesperrt(false);

    switch (ergebnis.status) {
      case 'aufgenommen':
        try {
          // Sofort kopieren, damit das Foto einen Abbruch der App übersteht.
          onAendern({ fotoDatei: fotoSpeichern(ergebnis.uri) });
        } catch (ursache) {
          console.warn('Foto kopieren:', ursache);
          melden('Das Foto konnte nicht gespeichert werden. Bitte erneut versuchen.');
        }
        break;
      case 'abgebrochen':
        melden('Kein Foto aufgenommen. Du kannst den Moment auch nur mit einer Notiz speichern.');
        break;
      case 'abgelehnt':
        melden(
          'Kein Zugriff auf die Kamera. Du kannst den Moment mit einer Notiz speichern oder die Kamera in den Einstellungen des Handys erlauben.',
        );
        break;
      case 'fehler':
        melden('Die Kamera konnte nicht verwendet werden. Eine Notiz genügt auch.');
        break;
    }
  }

  async function handleSpeichern() {
    const problem = pruefeMoment(neuerMoment);
    if (problem) {
      melden(`Fehler: ${problem}`);
      return;
    }

    const zeitpunkt = Date.now();
    let ort: Ort | null = null;
    let ergebnisText = 'Moment gespeichert, ohne Ort.';
    if (mitOrt) {
      setGesperrt(true);
      melden('Standort wird gelesen …');
      const ergebnis = await standortLesen();
      setGesperrt(false);
      if (ergebnis.status === 'gefunden') {
        ort = ergebnis.ort;
        ergebnisText = 'Moment mit Ort gespeichert.';
      } else if (ergebnis.status === 'abgelehnt') {
        ergebnisText = 'Moment ohne Ort gespeichert, weil der Standort nicht erlaubt ist.';
      } else {
        ergebnisText = 'Moment ohne Ort gespeichert, weil kein Standort gefunden wurde.';
      }
    }

    onFertig({
      id: randomUUID(),
      zeitpunkt,
      fotoDatei: neuerMoment.fotoDatei,
      notiz: neuerMoment.notiz.trim(),
      ort,
    });
    melden(ergebnisText);
  }

  const angefangen = neuerMoment.fotoDatei !== null || neuerMoment.notiz !== '';

  return (
    <View style={styles.bereich}>
      <Text style={styles.titel} accessibilityRole="header">
        Neuer Moment
      </Text>
      {neuerMoment.fotoDatei && (
        <Image
          source={{ uri: fotoPfad(neuerMoment.fotoDatei) }}
          style={styles.foto}
          accessible
          accessibilityLabel="Foto des neuen Moments"
        />
      )}
      <Knopf
        text={neuerMoment.fotoDatei ? 'Neues Foto aufnehmen' : 'Foto aufnehmen'}
        art="neben"
        gesperrt={gesperrt}
        onPress={handleFoto}
      />
      <FormularFeld
        label="Notiz zum Moment"
        value={neuerMoment.notiz}
        onChangeText={(notiz) => onAendern({ notiz })}
        editable={!gesperrt}
        multiline
      />
      <View style={styles.schalter}>
        <Text style={styles.schalterText}>Aktuellen Ort speichern</Text>
        <Switch
          value={mitOrt}
          onValueChange={setMitOrt}
          disabled={gesperrt}
          trackColor={{ true: farben.akzent }}
          accessibilityLabel="Aktuellen Ort speichern"
        />
      </View>
      <Knopf text="Moment speichern" gesperrt={gesperrt} onPress={handleSpeichern} />
      {angefangen && (
        <Knopf
          text="Moment verwerfen"
          art="gefahr"
          gesperrt={gesperrt}
          onPress={() => onAendern({ fotoDatei: null, notiz: '' })}
        />
      )}
      {fehler && angefangen && <Text style={styles.fehler}>Fehler: {fehler}</Text>}
      {meldung && <Text style={styles.meldung}>{meldung}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  bereich: { gap: 12, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: farben.rand },
  titel: { fontSize: 18, fontWeight: '600', color: farben.text },
  foto: { width: '100%', height: 200, borderRadius: 8 },
  schalter: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 },
  schalterText: { flex: 1, fontSize: 16, color: farben.text },
  fehler: { fontSize: 16, color: farben.gefahr },
  meldung: { fontSize: 16, color: farben.text },
});
