import { View, StyleSheet, Text, TextInput, Pressable } from 'react-native';
import { useState } from 'react';
import { Link } from 'expo-router';

import AppButton from '@/components/AppButton';

export default function Login() {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  return (
    <View style={styles.container}>

      {/* Formular */}
      <View style={styles.form}>
        {mode === 'register' && (
          <TextInput
            placeholder="Benutzername"
            style={styles.input}
          />
        )}

        <TextInput
          placeholder={mode === 'login' ? 'Benutzername oder E-Mail' : 'E-Mail'}
          style={styles.input}
        />

        <TextInput
          placeholder="Passwort"
          secureTextEntry
          style={styles.input}
        />

        {mode === 'register' && (
          <TextInput
            placeholder="Passwort wiederholen"
            secureTextEntry
            style={styles.input}
          />
        )}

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

        <Link href={mode === "login" ? "../home" : "../[userName]/avatar"} push asChild >
          <AppButton
            title={mode === 'login' ? 'Login' : 'Registrieren'}
          />
        </Link>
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