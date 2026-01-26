import ScreenLayout from '@/components/ScreenLayout';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useCallback, useState } from 'react';
import { Alert, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

export default function Sensoren() {
    const [gpsEnabled, setGpsEnabled] = useState(false);
    const [cameraEnabled, setCameraEnabled] = useState(false);

    // Lädt App-interne Einstellungen
    const loadSettings = async () => {
        const storedGps = await AsyncStorage.getItem('gpsEnabled');
        const storedCamera = await AsyncStorage.getItem('cameraEnabled');

        setGpsEnabled(storedGps === 'true');
        setCameraEnabled(storedCamera === 'true');
    };

    useEffect(() => {
        loadSettings();
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadSettings();
        }, [])
    );

    const toggleGps = async (value: boolean) => {
        if (value) {
            const { status } = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                Alert.alert(
                    'Berechtigung verweigert',
                    'Bitte erlaube den Zugriff auf den Standort in den Geräteeinstellungen.'
                );
                return;
            }

            await AsyncStorage.setItem('gpsEnabled', 'true');
            setGpsEnabled(true);
        } else {
            await AsyncStorage.setItem('gpsEnabled', 'false');
            setGpsEnabled(false);
            Alert.alert('GPS deaktiviert', 'Die GPS-Nutzung wurde deaktiviert.');
        }
    };

    const toggleCamera = async (value: boolean) => {
        if (value) {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();

            if (status !== 'granted') {
                Alert.alert(
                    'Berechtigung verweigert',
                    'Bitte erlaube den Zugriff auf die Kamera in den Geräteeinstellungen.'
                );
                return;
            }

            await AsyncStorage.setItem('cameraEnabled', 'true');
            setCameraEnabled(true);
        } else {
            await AsyncStorage.setItem('cameraEnabled', 'false');
            setCameraEnabled(false);
            Alert.alert('Kamera deaktiviert', 'Die Kameranutzung wurde deaktiviert.');
        }
    };

    return (
        <ScreenLayout>
            <TouchableOpacity style={styles.back} onPress={() => router.back()}>
                <Text style={styles.backText}>‹ Zurück</Text>
            </TouchableOpacity>

            <View style={styles.content}>
                <View style={styles.sensorContainer}>
                    <Text style={styles.label}>GPS Nutzung</Text>
                    <Switch
                        value={gpsEnabled}
                        onValueChange={toggleGps}
                        thumbColor={gpsEnabled ? '#007AFF' : '#f4f3f4'}
                        trackColor={{ false: '#ccc', true: '#80cfff' }}
                    />
                </View>

                <View style={styles.sensorContainer}>
                    <Text style={styles.label}>Kamera Nutzung</Text>
                    <Switch
                        value={cameraEnabled}
                        onValueChange={toggleCamera}
                        thumbColor={cameraEnabled ? '#007AFF' : '#f4f3f4'}
                        trackColor={{ false: '#ccc', true: '#80cfff' }}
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
    },
    sensorContainer: {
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
