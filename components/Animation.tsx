import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Image } from "expo-image";

interface AnimationProps {
  source: any;
  frameCount: number;
  rows?: number;
  currentRow?: number;
  fps: number;
  size?: number;
  loop?: boolean;
  autoPlay?: boolean;
  onAnimationComplete?: () => void;
}

/**
 * Universelle Sprite-Animation Component
 * 
 * @param source - Die Spritesheet-Quelle
 * @param frameCount - Anzahl der Frames pro Reihe
 * @param rows - Anzahl der Reihen im Spritesheet (default: 1)
 * @param currentRow - Aktuelle Reihe die abgespielt werden soll (0-basiert)
 * @param fps - Frames pro Sekunde
 * @param size - Größe eines einzelnen Frames in Pixeln
 * @param loop - Soll die Animation loopen? (default: true)
 * @param autoPlay - Startet Animation automatisch (default: true)
 * @param onAnimationComplete - Callback wenn Animation endet (nur bei loop=false)
 */
export default function Animation({
  source,
  frameCount,
  rows = 1,
  currentRow = 0,
  fps,
  size = 128,
  loop = true,
  autoPlay = true,
  onAnimationComplete,
}: AnimationProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  useEffect(() => {
    // Reset bei Reihen-Wechsel
    setFrameIndex(0);
  }, [currentRow]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setFrameIndex((prev) => {
        const nextFrame = prev + 1;

        // Animation beendet?
        if (nextFrame >= frameCount) {
          if (loop) {
            return 0; // Von vorne beginnen
          } else {
            setIsPlaying(false);
            if (onAnimationComplete) {
              onAnimationComplete();
            }
            return prev; // Letzter Frame bleibt stehen
          }
        }

        return nextFrame;
      });
    }, 1000 / fps);

    return () => clearInterval(interval);
  }, [isPlaying, fps, frameCount, loop, onAnimationComplete]);

  const offsetX = frameIndex * size;
  const offsetY = currentRow * size;

  return (
    <View
      style={{
        width: size,
        height: size,
        overflow: "hidden",
      }}
    >
      <Image
        source={source}
        contentFit="fill"
        transition={0}
        style={{
          width: frameCount * size,
          height: rows * size,
          position: "absolute",
          left: -offsetX,
          top: -offsetY,
        }}
        cachePolicy="memory-disk"
      />
    </View>
  );
}