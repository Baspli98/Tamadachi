import { Modal, StyleSheet, View } from 'react-native';
import AppButton from './AppButton';
import AppText from './AppText';

type InteractionModalProps = {
  visible: boolean;
  onClose: () => void;
};

export default function InteractionModal({ visible, onClose }: InteractionModalProps) {
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <AppText variant="title" style={styles.modalTitle}>
                        Interaktionen
                    </AppText>

                    {/* todo benutzerinteraktionen hinzufügen*/}

                    <AppButton title="Schließen" onPress={onClose} />
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: 24,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        width: '100%',
        alignItems: 'center',
    },
    modalTitle: {
        marginBottom: 24,
        textAlign: 'center',
    },
});