import { View, StyleSheet } from 'react-native';

import AppButton from '@/components/AppButton';
import AppText from '@/components/AppText';
import { Link } from 'expo-router';

export default function FinalHome() {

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
      {/* platzhalter interaktionen */}
      <AppButton title="1" onPress={() => { }} />
      <AppButton title="2" onPress={() => { }} />
      <AppButton title="3" onPress={() => { }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 72,
    marginTop: 500,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
});
