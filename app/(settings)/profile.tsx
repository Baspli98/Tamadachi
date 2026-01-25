import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

import AppButton from '@/components/AppButton';
import { auth } from '@/FirebaseConfig';

export default function Profile() {
    return (
        <View style={styles.container}>
            <AppButton
                title={'Abmelden'}
                onPress={() => auth.signOut()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#25292e',
        justifyContent: 'center',
        alignItems: 'center',
    },

    button: {
        fontSize: 20,
        textDecorationLine: 'underline',
        color: '#fff',
    },
});