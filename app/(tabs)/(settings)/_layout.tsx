import { Stack } from "expo-router";

export default function SettingsLayout() {
  return (
    <Stack>
      <Stack.Screen name="profile" options={{ title: "Profil" }} />
      <Stack.Screen name="connection" options={{ title: "Verbindung verwalten" }} />
      <Stack.Screen name="background" options={{ title: "Hintergrund Einstellungen" }} />
      <Stack.Screen name="impressum" options={{ title: "Impressum" }} />
    </Stack>
  );
}
