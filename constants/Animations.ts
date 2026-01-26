export type AnimationType =
  | "walking"
  | "running"
  | "jumping"
  | "falling"
  | "standing";

export const animationConfig = {
  walking: { frameCount: 4, rows: 4, fps: 6 },
  running: { frameCount: 4, rows: 4, fps: 10 },
  jumping: { frameCount: 4, rows: 4, fps: 8 },
  falling: { frameCount: 4, rows: 4, fps: 8 },
  standing: { frameCount: 4, rows: 5, fps: 4 },
};
