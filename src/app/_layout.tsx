import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

// Das Layout umschliesst alle Ansichten in src/app. Stack legt neue Ansichten übereinander.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack>
        <Stack.Screen name="index" options={{ title: 'HufJournal – Gerätetest' }} />
      </Stack>
    </>
  );
}
