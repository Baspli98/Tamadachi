import AppText from '@/components/AppText';
import ScreenLayout from '@/components/ScreenLayout';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Impressum() {
    return (
        <ScreenLayout>
            <TouchableOpacity style={styles.back} onPress ={() => router.back()}>
                <Text style={styles.backText}>‹ Zurück</Text>
            </TouchableOpacity>

            <View style={styles.content}>
                <AppText style={styles.text}>
                    Angaben gemäß § 5 TMG:
                </AppText>

                <AppText style={styles.text}>
                    Leon Klümper{"\n"}
                    Marieke Naß {"\n"}
                    Lützowstraße 5 {"\n"}
                    46236 Bottrop {"\n"}
                    Deutschland
                </AppText>

                <AppText style={styles.text}>
                    Kontakt:{"\n"}
                    E-Mail: leon.kluemper@stud.hs-ruhrwest.de{"\n"}
                    E-Mail: marieke.nass@stud.hs-ruhrwest.de
                </AppText>

                <AppText style={styles.text}>
                    Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:{"\n"}
                    Leon Klümper {"\n"}
                    Marieke Naß
                </AppText>
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    content: {
        paddingBottom: 32,
        marginTop: 40,
    },
    text: {
        marginBottom: 16,
        lineHeight: 22,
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