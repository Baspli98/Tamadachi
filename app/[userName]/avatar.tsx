import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

import AppButton from '@/components/AppButton';

//TODO: if user comes from settings load settings view, otherwise insert init view (link to code generator)
export default function Avatar() {

  return (
    <View style={styles.container}>
      {/* Button unten */}
      <Link href="./codeGenerator" push asChild>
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
