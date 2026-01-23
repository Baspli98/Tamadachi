import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import AppButton from '@/components/AppButton';
import AppText from '@/components/AppText';
import ScreenLayout from '@/components/ScreenLayout';

export default function Welcome() {
  return (
    <ScreenLayout>
      <View style={styles.content}>
        {/* Titel oben */}
        <View style={styles.top}>
          <AppText variant="title" style={styles.title}>
            Herzlich Willkommen!
          </AppText>
        </View>

        <View style={styles.middle}>    
          <AppText variant="body" style={styles.tamadachi}>
            Tamadachi
          </AppText>
        </View>  

        {/* Button unten */}
        <View style={styles.bottom}>
          <Link href="./login" push asChild>
            <AppButton
              title="Starte mit der Einrichtung"
            />
          </Link>
        </View>
      </View>
    </ScreenLayout>  
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  top: {
    alignItems: 'center',
    marginTop: 40,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  middle: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tamadachi: {
    fontSize: 32,
    fontWeight: '600',
    textAlign: 'center',
    color: '#339EBE',   
  },
  bottom: {
    width: '100%',
  }
});
