import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function GeneralSettings() {
  const router = useRouter();

  return (
    <View>
      <Pressable onPress={() => router.push("./settings/profile")}>
        <Text>Profil</Text>
      </Pressable>

      <Pressable onPress={() => router.push("./settings/connection")}>
        <Text>Verbindung verwalten</Text>
      </Pressable>

      <Pressable onPress={() => router.push("./settings/background")}>
        <Text>Hintergrund</Text>
      </Pressable>

      <Pressable onPress={() => router.push("./settings/impressum")}>
        <Text>Impressum</Text>
      </Pressable>
    </View>
  );
}
