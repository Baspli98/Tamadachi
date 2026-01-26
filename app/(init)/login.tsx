import { auth, db } from '@/FirebaseConfig';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc, } from 'firebase/firestore';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import AppButton from '@/components/AppButton';

export default function Login() {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const isSignInValid = emailOrUsername.length > 0 && password.length > 0;
  const isRegisterValid =
    username.length >= 3 &&
    email.length > 0 &&
    password.length >= 6 &&
    password === confirmPassword;

  function generate9DigitCode() {
    return Math.floor(100000000 + Math.random() * 900000000).toString();
  }

  async function generateUniqueCode() {
    let code;
    let codeRef;
    let codeSnap;

    do {
      code = generate9DigitCode();
      codeRef = doc(db, 'codes', code);
      codeSnap = await getDoc(codeRef);
    } while (codeSnap.exists());

    await setDoc(codeRef, { createdAt: new Date() });
    return code;
  }

  const signIn = async () => {
    if (!isSignInValid) return;

    try {
      let userCredential;
      if (emailOrUsername.includes('@')) {
        userCredential = await signInWithEmailAndPassword(
          auth,
          emailOrUsername,
          password
        );
      } else {
        const usernameRef = doc(db, 'usernames', emailOrUsername.toLowerCase());
        const usernameSnap = await getDoc(usernameRef);
        if (!usernameSnap.exists()) {
          alert('Benutzername existiert nicht.');
          return;
        }

        const uid = usernameSnap.data()?.uid;
        const userSnap = await getDoc(doc(db, 'users', uid));
        const userEmail = userSnap.data()?.email;

        userCredential = await signInWithEmailAndPassword(auth, userEmail, password);
      }

      if (userCredential) router.replace('../(tabs)');
    } catch (error: any) {
      console.log(error);
      alert('Login fehlgeschlagen. Überprüfe deine Eingaben.');
    }
  };

  const signUp = async () => {
    if (!isRegisterValid) return;

    try {
      const usernameRef = doc(db, 'usernames', username.toLowerCase());
      const usernameSnap = await getDoc(usernameRef);
      if (usernameSnap.exists()) {
        alert('Dieser Benutzername ist bereits vergeben.');
        return;
      }

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await auth.currentUser?.reload();

      await setDoc(usernameRef, { uid: user.uid, createdAt: new Date() });
      const inviteCode = await generateUniqueCode();

      await setDoc(doc(db, 'users', user.uid), {
        email: email,
        username: username.toLowerCase(),
        inviteCode: inviteCode,
        createdAt: new Date(),
      });

      router.push({ pathname: '/[userName]/codeGenerator', params: { userName: username, inviteCode: inviteCode }});
    } catch (error: any) {
      console.log(error);
      alert('Registrierung fehlgeschlagen.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 60}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.form}>
          {mode === 'login' ? (
            <>
              <TextInput
                placeholder="E-Mail oder Benutzername"
                style={styles.input}
                value={emailOrUsername}
                onChangeText={setEmailOrUsername}
                autoCapitalize="none"
              />
              <TextInput
                placeholder="Passwort"
                style={styles.input}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </>
          ) : (
            <>
              <TextInput
                placeholder="Benutzername"
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
              <TextInput
                placeholder="E-Mail"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
              />
              <TextInput
                placeholder="Passwort"
                style={styles.input}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
              <TextInput
                placeholder="Passwort wiederholen"
                style={[
                  styles.input,
                  confirmPassword && password !== confirmPassword && { borderColor: 'red' },
                ]}
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </>
          )}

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
            disabled={mode === 'login' ? !isSignInValid : !isRegisterValid}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  form: {},
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, marginBottom: 12, borderRadius: 6 },
  switchContainer: { flexDirection: 'row', marginBottom: 24, marginTop: 24 },
  switchButton: { flex: 1, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: '#ccc' },
  activeButton: { backgroundColor: '#ddd' },
  switchText: { fontWeight: '600' },
});

