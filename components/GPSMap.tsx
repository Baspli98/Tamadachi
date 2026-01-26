import { useEffect, useState, useCallback } from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function GPSMap() {
    const [region, setRegion] = useState<Region | null>(null);
    const [visible, setVisible] = useState(false);
    const [loading, setLoading] = useState(true);

    const checkPermissions = async () => {
        setLoading(true);

        // 1️⃣ App-interne Freigabe prüfen
        const stored = await AsyncStorage.getItem('gpsEnabled');
        if (stored !== 'true') {
            setVisible(false);
            setRegion(null);
            setLoading(false);
            return;
        }

        // 2️⃣ System-Permission prüfen
        const { status } = await Location.getForegroundPermissionsAsync();
        if (status !== 'granted') {
            setVisible(false);
            setRegion(null);
            setLoading(false);
            return;
        }

        // 3️⃣ Position holen
        const location = await Location.getCurrentPositionAsync({});

        setRegion({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        });

        setVisible(true);
        setLoading(false);
    };

    // Beim ersten Mount
    useEffect(() => {
        checkPermissions();
    }, []);

    // Wenn Screen wieder fokussiert wird
    useFocusEffect(
        useCallback(() => {
            checkPermissions();
        }, [])
    );

    if (!visible) return null;

    return (
        <View style={styles.container}>
            {loading && (
                <ActivityIndicator
                    style={StyleSheet.absoluteFill}
                    size="large"
                />
            )}

            {region && (
                <MapView
                    style={styles.map}
                    region={region}
                    scrollEnabled={false}
                    zoomEnabled={false}
                    rotateEnabled={false}
                    pitchEnabled={false}
                    toolbarEnabled={false}
                    showsUserLocation={false}
                    showsMyLocationButton={false}
                >
                    <Marker coordinate={region} />
                </MapView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
});
