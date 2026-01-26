import * as ImagePicker from 'expo-image-picker';
import { useRef, useState } from 'react';
import { Image, Modal, StyleSheet, Text, View } from 'react-native';

import AppButton from '@/components/AppButton';
import CircleButton from '@/components/CircleButton';
import ImageViewer from '@/components/ImageViewer';
type Props = {
    currentBackground?: string;
    onBackgroundChange: (uri: string) => void;
};

const PlaceholderImage = require('@/assets/images/background-image.png');


export default function BackgroundPicker() {
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
    const imageRef = useRef<View>(null);

    const pickFromCamera = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            alert('Camera permission is required to take a photo.');
            return;
        };

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setSelectedImage(result.assets[0].uri);
            setIsModalVisible(false);
        }
    };

    const pickImageAsync = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setSelectedImage(result.assets[0].uri);
        } else {
            alert('You did not select any image.');
        }
    };

    const onAddImage = () => {
        setIsModalVisible(true);
    };

    const onModalClose = () => {
        setIsModalVisible(false);
    };

    const pickFromGallery = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            alert('Media library permission is required to select a photo.');
            return;
        };

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setSelectedImage(result.assets[0].uri);
            setIsModalVisible(false);
        }
    };

    return (
        <View style={styles.container}>
            <View ref={imageRef} collapsable={false} style={styles.preview}>
                <ImageViewer imgSource={PlaceholderImage} selectedImage={selectedImage} />
            </View>
            {/* <View style={styles.preview}>
                {currentBackground ? (
                    <Image source={{ uri: currentBackground }} style={styles.image} />
                ) : (
                    <Text style={styles.placeholder}>Kein Hintergrund ausgewählt</Text>
                )}
            </View> */}

            <CircleButton onPress={onAddImage} />

            <Modal visible={isModalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <AppButton title="Aus Galerie wählen" onPress={pickFromGallery} />
                        <AppButton title="Foto aufnehmen" onPress={pickFromCamera} />
                        <AppButton title="Abbrechen" onPress={onModalClose} />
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
        marginBottom: 50,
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