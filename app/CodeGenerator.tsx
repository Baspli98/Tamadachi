import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

import AppButton from '@/components/AppButton';

export default function CodeGenerator() {

  return (
    <View style={styles.container}>
      {/* Button unten */}
      <Link href="/FinalHome" push asChild>
        <AppButton
          title="Weiter"
        />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 32,
  },
  title: {
    fontSize: 24,
  },
});
