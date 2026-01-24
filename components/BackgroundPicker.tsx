import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Image, Modal, StyleSheet, Text, View } from 'react-native';
import AppButton from './AppButton';

type Props = {
    currentBackground?: string;
    onBackgroundChange: (uri: string) => void;
};

export default function BackgroundPicker({ currentBackground, onBackgroundChange }: Props) {
    const [modalVisible, setModalVisible] = useState(false);

    const pickFromCamera = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            alert('Camera permission is required to take a photo.');
            return;
        };

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 1,
        });

        if (!result.canceled) {
            onBackgroundChange(result.assets[0].uri);
            setModalVisible(false);
        }
    };

    const pickFromGallery = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            alert('Media library permission is required to select a photo.');
            return;
        };

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 1,
        });

        if (!result.canceled) {
            onBackgroundChange(result.assets[0].uri);
            setModalVisible(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.preview}>
                {currentBackground ? (
                    <Image source={{ uri: currentBackground }} style={styles.image} />
                ) : (
                    <Text style={styles.placeholder}>Kein Hintergrund ausgewählt</Text>
                )}
            </View>

            <AppButton title="Neues Hintergrundbild auswählen" onPress={() => setModalVisible(true)} />

            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <AppButton title="Aus Galerie wählen" onPress={pickFromGallery} />
                        <AppButton title="Foto aufnehmen" onPress={pickFromCamera} />
                        <AppButton title="Abbrechen" onPress={() => setModalVisible(false)} />
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        width: '100%',
    },
    preview: {
        width: '70%',
        aspectRatio: 9 / 16,
        maxHeight: 320,
        marginBottom: 16,
        borderRadius: 12,
        backgroundColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        color: '#666',
        textAlign: 'center',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: 24,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        alignItems: 'center',
    },
});