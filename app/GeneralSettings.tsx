import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import AppButton from '@/components/AppButton';
import AppText from '@/components/AppText';

export default function GeneralSettings() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <AppText variant='title'>
        Under Construction
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end', // Button immer unten
    alignItems: 'center',
    paddingVertical: 32, // Abstand oben/unten
  },
  middle: {
    flex: 1,                 // nimmt den ganzen restlichen Platz ein
    justifyContent: 'center', // Text vertikal mittig
    alignItems: 'center',     // Text horizontal zentriert
    width: '100%',
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
  },
});
