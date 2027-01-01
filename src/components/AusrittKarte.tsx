import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

import { alsZeitText } from '@/domain/datum';
import { bestimmeAusschnitt, momenteMitOrt } from '@/domain/karte';
import type { Moment } from '@/domain/typen';

import { farben } from './farben';
import { LeerHinweis } from './LeerHinweis';

/** Landkarte mit einem Marker pro Moment. Ab zwei Orten verbindet sie eine Linie. */
export function AusrittKarte({ momente }: { momente: Moment[] }) {
  const punkte = momenteMitOrt(momente);

  if (punkte.length === 0) {
    return (
      <LeerHinweis
        symbol="map-marker-off"
        titel="Keine Karte"
        text="Zu diesem Ausritt ist kein Moment mit Ort gespeichert."
      />
    );
  }

  const orte = punkte.map((p) => p.ort);
  const mitLinie = orte.length >= 2;

  return (
    <View style={styles.bereich}>
      <MapView
        // initialRegion gilt nur beim ersten Anzeigen, danach kann man frei verschieben.
        // Ändern sich die Momente, baut der neue key die Karte mit neuem Ausschnitt auf.
        key={punkte.map((p) => p.id).join()}
        style={styles.landkarte}
        initialRegion={bestimmeAusschnitt(orte)}
        accessibilityLabel={`Karte, Momente mit Ort: ${orte.length}. Alle Momente stehen auch in der Liste darunter.`}
      >
        {mitLinie && (
          <Polyline coordinates={orte} strokeColor={farben.akzent} strokeWidth={4} />
        )}
        {punkte.map((punkt) => (
          <Marker
            key={punkt.id}
            coordinate={punkt.ort}
            title={`${alsZeitText(new Date(punkt.zeitpunkt))} Uhr`}
            description={punkt.notiz || undefined}
          />
        ))}
      </MapView>
      <Text style={styles.hinweis}>
        {mitLinie
          ? 'Die Linie verbindet die Momente in zeitlicher Reihenfolge. Sie zeigt nur den ungefähren Weg.'
          : 'Ab zwei Momenten mit Ort zeigt eine Linie den ungefähren Weg.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bereich: { gap: 12 },
  landkarte: { width: '100%', height: 280, borderRadius: 12, overflow: 'hidden' },
  hinweis: { fontSize: 15, color: farben.textGedaempft },
});
