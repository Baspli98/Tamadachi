import { useEffect, useRef, useState } from 'react';
import { ImageSourcePropType, StyleSheet, View } from 'react-native';

import AppButton from '@/components/AppButton';
import InteractionModal from '@/components/InteractionModal';
import Avatar from '@/components//Avatar';
import GPSMap from '@/components/GPSMap';

import { Direction } from '@/constants/Directions';
import { AnimationType } from '@/constants/Animations';
import { getRandomAnimationState } from '@/utils/randomizeAnimation';
import InteractionPicker from '@/components/InteractionPicker';
import InteractionList from '@/components/InteractionList';
import CircleButton from '@/components/CircleButton';

export default function Home() {
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [direction, setDirection] = useState<Direction>("down");
  const [animation, setAnimation] = useState<AnimationType>("standing");
  const [pickedInteraction, setPickedInteraction] = useState<ImageSourcePropType | undefined>(undefined);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const triggerRandomAnimation = () => {
    const { animation, direction } = getRandomAnimationState();

    setAnimation(animation);
    setDirection(direction);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      triggerRandomAnimation();
    }, 5000);

    return () => {
      clearInterval(interval);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const onSendInteraction = () => {
    setIsModalVisible(true);
  };

  const onModalClose = () => {
    setIsModalVisible(false);
  };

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
      <View style={styles.avatarWindow}>
        <GPSMap />

        <Avatar
          direction={direction}
          animation={animation}
        />
      </View>



      <InteractionPicker isVisible={isModalVisible} onClose={onModalClose}>
        <InteractionList onSelect={setPickedInteraction} onCloseModal={onModalClose} />
      </InteractionPicker>
      
      <View style={styles.buttonContainer}>
        <CircleButton onPress={onSendInteraction} />
      </View>

      {/* <InteractionModal visible={modalVisible} onClose={() => setModalVisible(false)} /> */}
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
  avatarWindow: {
    flex: 1,
    width: '85%',
    aspectRatio: 1,
    maxWidth: 320,
    backgroundColor: '#9e9e9e',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: '#25292e'
  },
  buttonContainer: {
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
});
