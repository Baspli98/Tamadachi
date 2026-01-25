import { StyleSheet, Text, View } from "react-native";

export default function PendingBadge() {
    return (
        <View style={styles.container}>
        <Text style={styles.text}>Pending...</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#000',
        borderColor: 'red',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 16,
        alignSelf: 'flex-start',
    },
    text: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
    },
});