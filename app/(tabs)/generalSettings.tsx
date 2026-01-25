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
        onPress={() => router.push({ pathname: '/[userName]/codeGenerator', params: { userName: 'me', mode: 'settings' } })} // userName kann noch dynamisch werden
      />

      <SettingsItem
        title="Hintergrund"
        onPress={() => router.push('../(settings)/background')}  
      />

      <SettingsItem
        title="Sensoren"
        onPress={() => router.push('../(settings)/sensor')}  
      />

      <SettingsItem
        title="Impressum"
        onPress={() => router.push('../(settings)/impressum')}
      />
    </ScreenLayout>
  );  
}
