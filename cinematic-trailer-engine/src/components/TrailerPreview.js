import { formatTime } from "../utils/timing.js";

export function TrailerPreview({
  canvasRef,
  videoRef,
  activeClipSrc,
  autoPlay = true,
  showVideoDirectly = false,
  onVideoLoaded,
  onVideoCanPlay,
  onVideoTimeUpdate,
  children
}) {
  const h = window.React.createElement;

  return h(
    "div",
    {
      style: {
        position: "relative",
        width: "100%",
        maxWidth: "100%",
        aspectRatio: "16 / 9",
        maxHeight: "75vh",
        background: "#000",
        overflow: "hidden"
      }
    },
    h("video", {
      ref: videoRef,
      src: activeClipSrc || undefined,
      autoPlay,
      loop: true,
      muted: true,
      playsInline: true,
      onLoadedMetadata: onVideoLoaded,
      onCanPlay: onVideoCanPlay,
      onTimeUpdate: onVideoTimeUpdate,
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "contain",
        zIndex: 1,
        opacity: showVideoDirectly ? 1 : 0,
        display: "block",
        pointerEvents: "none"
      }
    }),
    h("canvas", {
      ref: canvasRef,
      width: 1280,
      height: 720,
      style: {
        position: "relative",
        zIndex: 2,
        width: "100%",
        height: "100%",
        objectFit: "contain",
        display: showVideoDirectly ? "none" : "block",
        pointerEvents: "none"
      }
    }),
    children
  );
}

export function formatTrailerClock(currentTime, duration) {
  return `${formatTime(currentTime)} / ${formatTime(duration)}`;
}
