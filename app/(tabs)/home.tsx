import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import AppButton from '@/components/AppButton';
import AppText from '@/components/AppText';
import InteractionModal from '@/components/InteractionModal';

export default function Home() {
  const [modalVisible, setModalVisible] = useState(false);

  // <TODO>If user !isPaired return this view</TODO>
  // return (
  //   <View style={styles.container}>
  //     <AppText variant="subtitle" style={styles.title}>
  //       Du siehst einsam aus...
  //     </AppText>
  //     <Link href="/CodeGenerator" push asChild>
  //       <AppButton
  //         title="Lade jemanden ein!"
  //       />
  //     </Link>
  //   </View>
  // );

  return (
    <View style={styles.container}>

      {/* Platzhalter für Benutzerinteraktionen */}
      <View style={styles.animationContainer}>
        <AppText variant="subtitle">
          Hier Animation
        </AppText>
      </View>

      <View style={styles.buttonContainer}>
        <AppButton title="Interaktionen" onPress={() => setModalVisible(true)} />
      </View>

        <InteractionModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  animationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    marginBottom: 16,
  },
});
