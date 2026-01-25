import { auth } from '@/FirebaseConfig';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import AppButton from '@/components/AppButton';

export default function Login() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signIn = async () => {
    try {
      const user = await signInWithEmailAndPassword(auth, email, password)
      if (user) router.replace('../(tabs)');
    } catch (error: any) {
      if(error.code === 'auth/invalid-email') {
        alert('Die E-Mail-Adresse ist ungültig.');
        return;
      } else if(error.code === 'auth/invalid-credential') {
        alert('Das Passwort ist falsch.');
        return;
      } else {
        console.log(error)
        alert('Login fehlgeschlagen, überprüfe deine Internetverbindung und versuche es erneut');
      }
    }
  }

  const signUp = async () => {
    try {
      const user = await createUserWithEmailAndPassword(auth, email, password)
      if (user) router.push({ pathname: '/[userName]/codeGenerator', params: { userName: 'me', mode: 'setup' } });
    } catch (error: any) {
      if(error.code === 'auth/invalid-email') {
        alert('Die E-Mail-Adresse ist ungültig.');
        return;
      } else if(error.code === 'auth/email-already-exists') {
        alert('Die E-Mail-Adresse ist bereits vergeben.');
        return;
      } else if(error.code === 'auth/weak-password') {
        alert('Das Passwort muss mindestens 6 Zeichen haben.');
        return;
      } else {
        console.log(error)
        alert('Registrierung fehlgeschlagen, überprüfe deine Internetverbindung und versuche es erneut');
      }
    }
  }

  return (
    <View style={styles.container}>

      {/* Formular */}
      <View style={styles.form}>
        {/* {mode === 'register' && (
          <TextInput
            placeholder="Benutzername"
            style={styles.input}
          />
        )} */}

        <TextInput
          placeholder={'E-Mail'}
          style={styles.input}
          value={email} 
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Passwort"
          secureTextEntry
          style={styles.input}
          value={password} 
          onChangeText={setPassword}
        />

        {/* {mode === 'register' && (
          <TextInput
            placeholder="Passwort wiederholen"
            secureTextEntry
            style={styles.input}
          />
        )} */}

        {mode === 'login' && (
          <Pressable>
            <Text style={styles.forgotText}>Passwort vergessen?</Text>
          </Pressable>
        )}

        {/* Umschalt-Buttons */}
        <View style={styles.switchContainer}>
          <Pressable
            style={[styles.switchButton, mode === 'login' && styles.activeButton]}
            onPress={() => setMode('login')}
          >
            <Text style={styles.switchText}>Login</Text>
          </Pressable>

          <Pressable
            style={[styles.switchButton, mode === 'register' && styles.activeButton]}
            onPress={() => setMode('register')}
          >
            <Text style={styles.switchText}>Registrieren</Text>
          </Pressable>
        </View>

        <AppButton
          title={mode === 'login' ? 'Login' : 'Registrieren'}
          onPress={mode === 'login' ? signIn : signUp}
        />
      </View>

      {/* Zurück */}
      {/* <Link href="/Home" push asChild>
        <AppButton title="Zurück zum HomeScreen" />
      </Link> */}
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 24,
  },
  switchContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    marginTop: 32,
  },
  switchButton: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  activeButton: {
    backgroundColor: '#ddd',
  },
  switchText: {
    fontWeight: '600',
  },
  form: {
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 12,
    borderRadius: 6,
  },
  forgotText: {
    color: '#007AFF',
    marginBottom: 16,
    textAlign: 'right',
  },
});