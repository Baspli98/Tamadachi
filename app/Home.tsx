import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

import AppButton from '@/components/AppButton';
import AppText from '@/components/AppText';

export default function Home() {

  return (
    <View style={styles.container}>
      {/* Titel oben */}
      <AppText variant="title" style={styles.title}>
        Herzlich Willkommen!
      </AppText>

      {/* Button unten */}
      <Link href="/Login" push asChild>
        <AppButton
          title="Starte mit der Einrichtung"
        />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    justifyContent: 'space-between', // Titel oben, Button unten
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
});
