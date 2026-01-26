import { AnimationType } from '@/constants/Animations';
import { Direction } from '@/constants/Directions';

const allAnimations: AnimationType[] = [
  "walking",
  "running",
  "standing",
];

const horizontalOnly: AnimationType[] = [
  "walking",
  "running",
  "falling",
];

const allDirections: Direction[] = ["down", "up", "left", "right"];
const horizontalDirections: Direction[] = ["left", "right"];

export function getRandomAnimationState(): {
  animation: AnimationType;
  direction: Direction;
} {
  const animation =
    allAnimations[Math.floor(Math.random() * allAnimations.length)];

  const validDirections = horizontalOnly.includes(animation)
    ? horizontalDirections
    : allDirections;

  const direction =
    validDirections[Math.floor(Math.random() * validDirections.length)];

  return { animation, direction };
}
