import { router } from 'expo-router';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import AppButton from '@/components/AppButton';
import AppText from '@/components/AppText';
import ScreenLayout from '@/components/ScreenLayout';
import { auth } from '@/FirebaseConfig';

export default function Profile() {
    return (
        <ScreenLayout>
            <TouchableOpacity style={styles.back} onPress ={() => router.back()}>
                <Text style={styles.backText}>‹ Zurück</Text>
            </TouchableOpacity>

            <View style={styles.content}>
                <View style={styles.name}>
                    <AppText variant="title">Dein Name</AppText>
                </View>

                <View style={styles.form}>
                    <TextInput
                        placeholder="E-Mail Adresse ändern"
                        style={styles.input}
                    />

                    <TextInput
                        placeholder="Passwort ändern"
                        secureTextEntry
                        style={styles.input}
                    />
                </View>

                {/* spacer */}
                <View style={{ flex: 1 }} />

                <AppButton
                    title="Abmelden"
                    onPress={() => auth.signOut()}
                />
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    back: {
        position: 'absolute',
        top: 12,
        left: 12,
        zIndex: 10,
        padding: 8,
    },
    backText: {
        color: '#007AFF',
        fontSize: 16,
        fontWeight: '500',
    },
    content: {
        flex: 1,
        width: '100%',
        paddingTop: 48,
        alignItems: 'center',
    },
    name: {
        backgroundColor: '#f2f2f2',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 32,
        width: '90%',
    },
    form: {
        width: '90%',
        gap: 16,
    },
    input: {
        backgroundColor: '#f2f2f2',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 12,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#ccc',
    }
});