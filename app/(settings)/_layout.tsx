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
      <Stack.Screen name="profile" options={{ title: "Profil", headerShown: false }} />
      <Stack.Screen name="background" options={{ title: "Hintergrund Einstellungen", headerShown: false }} />
      <Stack.Screen name="sensor" options={{ title: "Sensoren", headerShown: false }} />
      <Stack.Screen name="impressum" options={{ title: "Impressum", headerShown: false }} />
    </Stack>
  );
}
