import React from "react";
import Animation from "./Animation";
import { Direction, directionRowMap } from "@/constants/Directions";
import {
    AnimationType,
    animationConfig,
} from "@/constants/Animations";

// Verwende die vorher skalierten Sprites
const sprites = {
    walking: require("../assets/sprites/walking_spritesheet.png"),
    running: require("../assets/sprites/running_spritesheet.png"),
    jumping: require("../assets/sprites/jumping_spritesheet.png"),
    falling: require("../assets/sprites/falling_spritesheet.png"),
    standing: require("../assets/sprites/standing_spritesheet.png"),
};

interface AvatarProps {
    direction?: Direction;
    animation?: AnimationType;
}

export default function Avatar({ 
    direction = "up", 
    animation = "standing" 
}: AvatarProps) {
    const config = animationConfig[animation];
    const row = directionRowMap[direction];

    return (
        <Animation
            source={sprites[animation]}
            frameCount={config.frameCount}
            rows={config.rows}
            currentRow={row}
            fps={config.fps}
            size={128}
        />
    );
}