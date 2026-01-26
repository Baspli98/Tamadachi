import * as Clipboard from 'expo-clipboard';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import AppButton from '@/components/AppButton';
import AppText from '@/components/AppText';
import ScreenLayout from '@/components/ScreenLayout';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/FirebaseConfig';
import Avatar from '@/components/Avatar';

export default function CodeGenerator() {
  const { mode, userName: paramUserName, code: paramCode } = useLocalSearchParams<{ mode?: string; userName?: string; code?: string }>();
  const navigation = useNavigation();
  const [userName, setUserName] = useState(paramUserName || '');
  const [inviteCode, setInviteCode] = useState(paramCode || '');

  useEffect(() => {
    if (userName && userName !== 'me') {
      navigation.setOptions({ title: `@${userName} - Pairing Code` });
    }
  }, [userName]);

  useEffect(() => {
    const fetchUserData = async () => {
      if (userName == 'me' && auth.currentUser) {
        const userSnap = await getDoc(doc(db, 'users', auth.currentUser.uid));
        if (userSnap.exists()) {
          const data = userSnap.data();
          setUserName(data.username);
          setInviteCode(data.inviteCode);
        }
      }
    }
    fetchUserData();
  }, []);

  const isSetup = mode === 'setup';


  return (
    <ScreenLayout>
      {!isSetup && (
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <AppText style={styles.backText}>‹ Zurück</AppText>
        </TouchableOpacity>
      )}

      <View style={styles.content}>
        <View style={styles.avatarWindow}>
          <Avatar />
        </View>
        <View>
          <AppText variant="title" style={styles.title}>
            Verbindung herstellen
          </AppText>

          <AppText style={styles.text}>
            Kopiere diesen Code und sende ihn an deine/n Partner/in.
          </AppText>

          <View style={styles.codeBox}>
            <AppText style={styles.code}>{inviteCode}</AppText>
          </View>

          <AppButton title="Code kopieren"
            onPress={async () => {
              const code = inviteCode;
              await Clipboard.setStringAsync(code);
              alert('Code in die Zwischenablage kopiert!');
            }}
          />
        </View>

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

function SetupView({ inviteCode }: { inviteCode: string }) {
  return (
    <View>
      <AppText variant="title" style={styles.title}>
        Verbindung herstellen
      </AppText>

      <AppText style={styles.text}>
        Kopiere diesen Code und sende ihn an deine/n Partner/in.
      </AppText>

      <View style={styles.codeBox}>
        <AppText style={styles.code}>{inviteCode}</AppText>
      </View>

      <AppButton title="Code kopieren"
        onPress={async () => {
          const code = inviteCode;
          await Clipboard.setStringAsync(code);
          alert('Code in die Zwischenablage kopiert!');
        }}
      />
    </View>
  );
}

function SettingsView({ inviteCode }: { inviteCode: string }) {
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
    alignItems: 'center',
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
  avatarWindow: {
    // flex: 1,
    width: '85%',
    aspectRatio: 1,
    maxWidth: 200,
    backgroundColor: '#9e9e9e',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: '#25292e'
  },
});
