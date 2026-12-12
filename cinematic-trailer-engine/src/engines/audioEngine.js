/**
 * Synchronizes background music and scene-triggered sound effects with the master clock.
 */
export class TrailerAudioEngine {
  constructor({ musicSrc = "", soundEffects = {} } = {}) {
    this.music = musicSrc ? new Audio(musicSrc) : null;
    if (this.music) {
      this.music.preload = "auto";
      this.music.loop = true;
    }

    this.sfx = {};
    Object.entries(soundEffects || {}).forEach(([key, src]) => {
      if (!src) return;
      const a = new Audio(src);
      a.preload = "auto";
      this.sfx[key] = a;
    });

    this.volume = 0.8;
    this.muted = false;
  }

  setVolume(volume, muted) {
    this.volume = volume;
    this.muted = muted;
    const effective = muted ? 0 : volume;
    if (this.music) {
      this.music.volume = effective;
      this.music.muted = muted;
    }
    Object.values(this.sfx).forEach((a) => {
      a.volume = Math.min(1, effective * 0.85);
      a.muted = muted;
    });
  }

  play(currentTime = 0) {
    if (!this.music) return;
    if (Math.abs(this.music.currentTime - currentTime) > 0.35) {
      try {
        this.music.currentTime = currentTime % (this.music.duration || 30);
      } catch {
        // Ignore if metadata not loaded
      }
    }
    const p = this.music.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }

  pause() {
    if (this.music) this.music.pause();
  }

  seek(time) {
    if (!this.music) return;
    try {
      this.music.currentTime = Math.max(0, time % (this.music.duration || 30));
    } catch {
      // Ignore if metadata not loaded
    }
  }

  triggerSfx(key) {
    if (this.muted) return;
    const clip = this.sfx[key] || this.sfx.transition;
    if (!clip) return;
    try {
      clip.currentTime = 0;
      const p = clip.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch {
      // Ignore autoplay errors
    }
  }

  dispose() {
    if (this.music) {
      this.music.pause();
      this.music.src = "";
    }
    Object.values(this.sfx).forEach((a) => {
      a.pause();
      a.src = "";
    });
  }
}
