import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import BackgroundPicker from '@/components/BackgroundPicker';
import ScreenLayout from '@/components/ScreenLayout';

export default function Background() {
    const [background, setBackground] = useState<string | undefined>(undefined);

    return (
        <ScreenLayout>

            <View style={styles.container}>
                <TouchableOpacity style={styles.back} onPress ={() => router.back()}>
                    <Text style={styles.backText}>‹ Zurück</Text>
                </TouchableOpacity>
            
                <BackgroundPicker
                    currentBackground={background}
                    onBackgroundChange={setBackground}
                />
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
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