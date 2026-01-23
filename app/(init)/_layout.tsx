import { Stack } from 'expo-router';

export default function RootLayout() {

  return (
    <Stack>
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      {/* <Stack.Screen name="(init)" options={{ headerShown: false }} /> */}
      {/* <Stack.Screen name="+not-found" options={{}} /> */}
    </Stack>
  );
}
