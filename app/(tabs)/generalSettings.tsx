import { useRouter } from "expo-router";

import ScreenLayout from "@/components/ScreenLayout";
import SettingsItem from "@/components/SettingsItem";

export default function GeneralSettings() {
  const router = useRouter();

  return (
    <ScreenLayout>
      <SettingsItem
        title="Profil"
        onPress={() => router.push('../(settings)/profile')}
      />

      <SettingsItem
        title="Verbindung verwalten"
        onPress={() => router.push('../(settings)/connection')}
      />

      <SettingsItem
        title="Hintergrund"
        onPress={() => router.push('../(settings)/background')}  
      />

      <SettingsItem
        title="Impressum"
        onPress={() => router.push('../(settings)/impressum')}
      />
    </ScreenLayout>
  );  
}
