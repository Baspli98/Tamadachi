import * as Clipboard from 'expo-clipboard';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import AppButton from '@/components/AppButton';
import AppText from '@/components/AppText';
import ScreenLayout from '@/components/ScreenLayout';

//TODO: if user comes from settings load settings view (Break Up), otherwise insert init view
export default function CodeGenerator() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();

  const isSetup = mode === 'setup';

  return (
    <ScreenLayout>
      {!isSetup && (
        <TouchableOpacity style={styles.back} onPress ={() => router.back()}>
          <AppText style={styles.backText}>‹ Zurück</AppText>
        </TouchableOpacity>
      )}
    
      <View style={styles.content}>

        {isSetup ? <SetupView /> : <SettingsView />}

      </View>

      {isSetup && (
        <View style={styles.bottom}>
          <AppButton title="Weiter zum Homescreen" onPress={() => router.replace('/(tabs)/home')}
          />
        </View>
      )}
    </ScreenLayout>
  );
}

function SetupView() {
  return (
    <View>
      <AppText variant="title" style={styles.title}>
        Verbindung herstellen
      </AppText>

      <AppText style={styles.text}>
        Kopiere diesen Code und sende ihn an deine/n Partner/in. 
      </AppText>

      {/* Platzhalter firebase code */}
      <View style={styles.codeBox}>
        <AppText style={styles.code}>AB12-CD34-EF56-GH78-IJ90</AppText>
      </View>

      <AppButton title="Code kopieren" 
        onPress={async () => { 
        const code = 'AB12-CD34-EF56-GH78-IJ90'; // hier später code mit firebase
        await Clipboard.setStringAsync(code);
        alert('Code in die Zwischenablage kopiert!'); 
        }} 
      />
    </View>
  );
}

function SettingsView() {
  return ( 
    <View>
      <AppText variant="title" style={styles.title}>
        Deine Verbindung
      </AppText>

      <View style={styles.connectionBox}>
        <AppText>Verbunden mit:</AppText>
        <AppText style={styles.partner}>Partnername</AppText>
      </View>

      <AppButton title="Verbindung trennen" onPress={() => { /* TODO: Verbindung trennen, mit firebase */ }} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  bottom: {
    paddingBottom: 24,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  }, 
  text: {
    textAlign: 'center',
    marginBottom: 24,
  },
  codeBox: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#eee',
    alignItems: 'center',
    marginBottom: 16,
  },
  code: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 2,
  },
  connectionBox: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#eee',
    alignItems: 'center',
    marginBottom: 24,
  },
  partner: {
    fontWeight: '600',
    marginTop: 4,
  },
  back: {
        position: 'absolute',
        top: 16,
        left: 16,
        zIndex: 10,
        padding: 8,
    },
    backText: {
        color: '#007AFF',
        fontSize: 16,
        fontWeight: '500',
    },
});
