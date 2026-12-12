import { clamp, getWindowProgress } from "../utils/timing.js";

/**
 * Determine active scene, next scene, and transition progress for a given timestamp.
 */
export function getSceneState(scenes, currentTime, totalDuration = 15) {
  const t = clamp(currentTime, 0, totalDuration);
  const activeIndex = scenes.findIndex((s) => t >= s.start && t < s.end);
  const index = activeIndex >= 0 ? activeIndex : scenes.length - 1;
  const active = scenes[index];
  const progress = getWindowProgress(t, active.start, active.end);

  // Subtle transition window in the first 0.45s of each scene
  const transitionDuration = Math.min(0.45, (active.end - active.start) * 0.35);
  const inTransition = t - active.start < transitionDuration;
  const transitionProgress = inTransition ? clamp((t - active.start) / transitionDuration, 0, 1) : 1;

  return {
    index,
    scene: active,
    progress,
    inTransition,
    transitionProgress
  };
}
