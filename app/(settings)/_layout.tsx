import { Stack } from "expo-router";

export default function SettingsLayout() {
  return (
    <Stack
      screenOptions={{
        headerBackTitle: 'Einstellungen',
        headerTitleAlign: 'center',
        headerShown: true,
      }}
    >
      <Stack.Screen name="profile" options={{ title: "Profil" }} />
      <Stack.Screen name="connection" options={{ title: "Verbindung verwalten" }} />
      <Stack.Screen name="background" options={{ title: "Hintergrund Einstellungen" }} />
      <Stack.Screen name="sensor" options={{ title: "Sensoren" }} />
      <Stack.Screen name="impressum" options={{ title: "Impressum" }} />
    </Stack>
  );
}
