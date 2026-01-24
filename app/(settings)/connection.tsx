import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Connection() {
    return (
        <View style={styles.container}>
            <Link href="./" style={styles.button}>
                Reload Home Screen
            </Link>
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