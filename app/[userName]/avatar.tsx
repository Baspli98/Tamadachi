import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import AppButton from '@/components/AppButton';

//TODO: if user comes from settings load settings view, otherwise insert init view (link to code generator)
export default function Avatar() {
  const router = useRouter();
  const params = useLocalSearchParams<{ userName: string }>();
  const userName = params.userName;

  return (
    <View style={styles.container}>
      {/* Button unten */}
      <AppButton title="Weiter" onPress={() => router.push({ pathname: '/[userName]/codeGenerator', params: { userName, mode: 'setup' } })} />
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
});
