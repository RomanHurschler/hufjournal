import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { farben } from '@/components/farben';
import { Knopf } from '@/components/Knopf';
import { LeerHinweis } from '@/components/LeerHinweis';
import { JournalProvider, useJournal } from '@/state/journal-context';

// Das Layout umschliesst alle Ansichten in src/app. Der Provider gibt ihnen die gemeinsamen Daten.
export default function RootLayout() {
  return (
    <JournalProvider>
      <StatusBar style="dark" />
      <Navigation />
    </JournalProvider>
  );
}

function Navigation() {
  const { ladefehler, erneutLaden } = useJournal();

  // Bei einem Ladefehler gibt es keine Formulare. So kann nichts überschrieben werden (1.8).
  if (ladefehler) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: farben.hintergrund }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <LeerHinweis
            titel="Daten nicht geladen"
            text="Deine gespeicherten Daten konnten nicht gelesen werden. Sie wurden nicht verändert."
          />
          <Knopf text="Erneut versuchen" onPress={erneutLaden} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Stack legt neue Ansichten übereinander, von der Übersicht in die Tiefe.
  return (
    <Stack
      screenOptions={{
        // Neue iOS-Versionen machen die Kopfzeile sonst durchsichtig und schieben den Inhalt darunter.
        headerTransparent: false,
        headerStyle: { backgroundColor: farben.hintergrund },
        headerShadowVisible: false,
        headerTintColor: farben.akzent,
        headerTitleStyle: { color: farben.text },
        contentStyle: { backgroundColor: farben.hintergrund },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Meine Pferde' }} />
      <Stack.Screen name="pferd/[id]" options={{ title: 'Pferd' }} />
      <Stack.Screen name="pferd/formular" options={{ title: 'Pferd erfassen' }} />
      <Stack.Screen name="eintrag/formular" options={{ title: 'Eintrag erfassen' }} />
      <Stack.Screen name="ausritt/[id]" options={{ title: 'Ausritt' }} />
      <Stack.Screen name="ausritt/formular" options={{ title: 'Ausritt erfassen' }} />
    </Stack>
  );
}
