import { clamp } from "../utils/timing.js";

/**
 * Select and trim the active video clip for a given timeline timestamp.
 * Each clip supports: { src, trimStart = 0, trimEnd, startAt, endAt, playbackRate = 1 }
 */
export function resolveActiveClip(videoClips = [], currentTime = 0, totalDuration = 15) {
  if (!videoClips.length) return null;

  // Explicit timeline window match first
  const windowed = videoClips.find(
    (c) => typeof c.startAt === "number" && typeof c.endAt === "number" && currentTime >= c.startAt && currentTime < c.endAt
  );
  if (windowed) return windowed;

  // Otherwise distribute clips evenly across totalDuration
  const seg = totalDuration / videoClips.length;
  const idx = Math.min(videoClips.length - 1, Math.floor(clamp(currentTime, 0, totalDuration) / seg));
  const clip = videoClips[idx];
  return {
    ...clip,
    startAt: idx * seg,
    endAt: (idx + 1) * seg
  };
}

/**
 * Render a composited trailer frame (video + theme backdrop + transitions + cast + dialogue + meme caption)
 * onto a 2D canvas so both live preview and MediaRecorder export share the exact same visuals.
 */
export function renderTrailerFrame({
  ctx,
  width,
  height,
  videoEl,
  currentTime,
  totalDuration,
  sceneState,
  characters,
  interpolated,
  theme = {},
  activeClip,
  showOverlays = true
}) {
  const accent = theme.accentColor || "#FF762B";
  const bg = theme.backgroundColor || "#0B0D14";
  const textColor = theme.textColor || "#FFFFFF";

  ctx.save();
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // 1. Draw real video clip frame if ready, else animated gradient backdrop
  const hasVideo = videoEl && videoEl.readyState >= 2 && videoEl.videoWidth > 0;
  if (hasVideo) {
    const scale = sceneState.scene.id === "action" || sceneState.scene.id === "climax"
      ? 1.04 + Math.sin(currentTime * 1.5) * 0.02
      : 1.0;
    const vw = videoEl.videoWidth;
    const vh = videoEl.videoHeight;
    const containScale = Math.min(width / vw, height / vh) * scale;
    const dw = vw * containScale;
    const dh = vh * containScale;
    const dx = (width - dw) / 2;
    const dy = (height - dh) / 2;
    ctx.globalAlpha = showOverlays && sceneState.scene.id === "intro" ? 0.35 : 1;
    ctx.drawImage(videoEl, dx, dy, dw, dh);
    ctx.globalAlpha = 1;
  } else {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, bg);
    grad.addColorStop(1, "#1b2234");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  if (!showOverlays) {
    ctx.restore();
    return;
  }

  // 2. Cinematic vignette & transition flash/fade
  const vig = ctx.createRadialGradient(width / 2, height / 2, width * 0.2, width / 2, height / 2, width * 0.72);
  vig.addColorStop(0, "rgba(0,0,0,0.08)");
  vig.addColorStop(1, "rgba(0,0,0,0.72)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  if (sceneState.inTransition) {
    const alpha = (1 - sceneState.transitionProgress) * 0.45;
    ctx.fillStyle = sceneState.scene.transition === "flash" ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    ctx.fillRect(0, 0, width, height);
  }

  // 3. Top scene pill & progress bar
  ctx.fillStyle = "rgba(0,0,0,0.65)";
  ctx.beginPath();
  ctx.roundRect(24, 20, 220, 30, 15);
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.font = "700 13px Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`SCENE ${sceneState.index + 1} · ${sceneState.scene.label.toUpperCase()}`, 38, 35);

  if (activeClip?.playbackRate && activeClip.playbackRate < 1) {
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(width - 150, 20, 126, 28, 14);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText("SLOW MOTION", width - 87, 34);
  }

  // 4. Center Headline & Subline
  const slideOffset = (1 - sceneState.transitionProgress) * 18;
  ctx.textAlign = "center";
  ctx.fillStyle = accent;
  ctx.font = "800 18px Outfit, sans-serif";
  ctx.fillText(interpolated.headline || "", width / 2, height * 0.34 + slideOffset);

  ctx.fillStyle = textColor;
  ctx.font = "900 44px Outfit, sans-serif";
  ctx.shadowColor = "rgba(0,0,0,0.85)";
  ctx.shadowBlur = 14;
  ctx.fillText(interpolated.subline || "", width / 2, height * 0.44 + slideOffset);
  ctx.shadowBlur = 0;

  // 5. Dynamic Character Badges (with names & roles)
  if (characters.length > 0 && (sceneState.scene.id === "squad" || sceneState.scene.id === "outro")) {
    const list = characters.slice(0, 5);
    const spacing = width / (list.length + 1);
    list.forEach((char, idx) => {
      const cx = spacing * (idx + 1);
      const cy = height * 0.64;
      ctx.fillStyle = "rgba(10,12,18,0.84)";
      ctx.strokeStyle = char.accentColor || accent;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cx - 72, cy - 28, 144, 56, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = textColor;
      ctx.font = "800 15px Outfit, sans-serif";
      ctx.fillText(char.name, cx, cy - 7);
      ctx.fillStyle = "#B8C0CC";
      ctx.font = "600 11px Inter, sans-serif";
      ctx.fillText(char.role, cx, cy + 13);
    });
  }

  // 6. Personalized Dialogue & Meme Caption Bar
  if (interpolated.dialogue) {
    ctx.fillStyle = "rgba(0,0,0,0.72)";
    ctx.beginPath();
    ctx.roundRect(width * 0.14, height * 0.77, width * 0.72, 36, 10);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 17px Inter, sans-serif";
    ctx.fillText(interpolated.dialogue, width / 2, height * 0.77 + 18);
  }

  if (interpolated.memeCaption) {
    ctx.fillStyle = accent;
    ctx.font = "800 15px Outfit, sans-serif";
    ctx.fillText(interpolated.memeCaption, width / 2, height * 0.88);
  }

  // 7. Subtle timeline bar at bottom edge
  const pct = totalDuration > 0 ? currentTime / totalDuration : 0;
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.fillRect(0, height - 4, width, 4);
  ctx.fillStyle = accent;
  ctx.fillRect(0, height - 4, width * clamp(pct, 0, 1), 4);

  ctx.restore();
}
