/**
 * Clamp a number between min and max.
 */
export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Format seconds as MM:SS.
 */
export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

/**
 * Compute normalized progress [0..1] within a time window [start, end].
 */
export function getWindowProgress(time, start, end) {
  if (end <= start) return 1;
  return clamp((time - start) / (end - start), 0, 1);
}
