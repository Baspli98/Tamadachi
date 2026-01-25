import ScreenLayout from '@/components/ScreenLayout';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function Sensoren() {
    const [gpsEnabled, setGpsEnabled] = useState(false);
    const [cameraEnabled, setCameraEnabled] = useState(false);

    useEffect(() => {
        (async () => {
            const { status } = await Location.getForegroundPermissionsAsync();
            setGpsEnabled(status === 'granted');
        })();
    }, []);

    useEffect(() => {
        (async () => {
            const { status } = await ImagePicker.getCameraPermissionsAsync();
            setCameraEnabled(status === 'granted');
        })();
    }, []);

    const toggleGps = async (value: boolean) => {
        if(value) {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if(status !== 'granted') {
                Alert.alert('Berechtigung verweigert', 'Bitte erlaube den Zugriff auf den Standort in den Einstellungen.');
                return;
            }
            setGpsEnabled(true);
        } else {
            setGpsEnabled(false);
            Alert.alert('GPS deaktiviert', 'Die GPS-Nutzung wurde deaktiviert.');
        }
    };

    const toggleCamera = async (value: boolean) => {
        if(value) {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if(status !== 'granted') {
                Alert.alert('Berechtigung verweigert', 'Bitte erlaube den Zugriff auf die Kamera in den Einstellungen.');
                return;
            }
            setCameraEnabled(true);
        } else {
            setCameraEnabled(false);
            Alert.alert('Kamera deaktiviert', 'Die Kameranutzung wurde deaktiviert.');
        }
    };

    return (
        <ScreenLayout>
            <TouchableOpacity style={styles.back} onPress ={() => router.back()}>
                <Text style={styles.backText}>‹ Zurück</Text>
            </TouchableOpacity>

            <View style={styles.content}>
                <View style={styles.gpsContainer}>
                    <Text style={styles.label}>GPS Nutzung</Text>
                    <Switch
                        value={gpsEnabled}
                        onValueChange={toggleGps}
                        thumbColor={gpsEnabled ? '#007AFF' : '#f4f3f4'}
                        trackColor={{ false: '#ccc', true: '#80cfff'}}
                    />
                </View>

                <View style={styles.gpsContainer}>
                    <Text style={styles.label}>Kamera Nutzung</Text>
                    <Switch
                        value={cameraEnabled}
                        onValueChange={toggleCamera}
                        thumbColor={cameraEnabled ? '#007AFF' : '#f4f3f4'}
                        trackColor={{ false: '#ccc', true: '#80cfff'}}
                    />
                </View>
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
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
    content: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 24,
        width: '100%',
        gap: 16,
    },
    label: {
        fontSize: 18,
        marginBottom: 8,
    },
    gpsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 12,
        width: '90%',
    },
});