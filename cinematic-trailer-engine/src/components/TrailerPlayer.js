import { clamp } from "../utils/timing.js";
import { normalizeCharacters } from "../engines/characterEngine.js";
import { interpolateLine, resolveScript } from "../engines/scriptEngine.js";
import { getSceneState } from "../engines/sceneEngine.js";
import { TrailerAudioEngine } from "../engines/audioEngine.js";
import { resolveActiveClip, renderTrailerFrame } from "../engines/videoEngine.js";
import { TrailerExportEngine } from "../engines/exportEngine.js";
import { TrailerPreview } from "./TrailerPreview.js";
import { TrailerControls } from "./TrailerControls.js";

export function TrailerPlayer({
  projectName = "Studio",
  members = [],
  selectedTheme = {},
  videoClips = [],
  script = null,
  music = "",
  soundEffects = {},
  title = "The Trailer",
  callToAction = "Watch Now",
  duration = 15,
  autoPlay = true,
  showOverlays = true,
  showScenePills = false,
  className = "",
  style = {},
  overlayChildren = null,
  externalPause = false,
  onTimeUpdate,
  onSceneChange,
  onExportComplete,
  onComplete
}) {
  const { useState, useEffect, useRef, useMemo } = window.React;
  const h = window.React.createElement;

  const totalDuration = Number(duration) > 0 ? Number(duration) : 15;
  const characters = useMemo(() => normalizeCharacters(members), [members]);
  const scenes = useMemo(() => resolveScript(script, totalDuration), [script, totalDuration]);

  const [isPlaying, setIsPlaying] = useState(Boolean(autoPlay));
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [downloadInfo, setDownloadInfo] = useState(null);

  const shellRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const clockRef = useRef(0);
  const lastFrameRef = useRef(performance.now());
  const audioRef = useRef(null);
  const exportRef = useRef(null);
  const prevSceneIdRef = useRef(null);

  useEffect(() => {
    exportRef.current = new TrailerExportEngine();
    return () => {
      if (downloadInfo?.url) URL.revokeObjectURL(downloadInfo.url);
    };
  }, []);

  useEffect(() => {
    const engine = new TrailerAudioEngine({ musicSrc: music, soundEffects });
    audioRef.current = engine;
    return () => engine.dispose();
  }, [music, soundEffects]);

  useEffect(() => {
    audioRef.current?.setVolume(volume, muted);
  }, [volume, muted]);

  useEffect(() => {
    if (externalPause && isPlaying) {
      setIsPlaying(false);
    }
  }, [externalPause]);

  const sceneState = useMemo(
    () => getSceneState(scenes, currentTime, totalDuration),
    [scenes, currentTime, totalDuration]
  );

  const activeClip = useMemo(
    () => resolveActiveClip(videoClips, currentTime, totalDuration),
    [videoClips, currentTime, totalDuration]
  );

  const interpolated = useMemo(() => {
    const ctx = {
      projectName,
      title,
      themeName: selectedTheme.name || "Feature",
      callToAction,
      characters
    };
    return {
      headline: interpolateLine(sceneState.scene.headline, ctx),
      subline: interpolateLine(sceneState.scene.subline, ctx),
      dialogue: interpolateLine(sceneState.scene.dialogue, ctx),
      memeCaption: interpolateLine(sceneState.scene.memeCaption, ctx)
    };
  }, [projectName, title, selectedTheme.name, callToAction, characters, sceneState.scene]);

  // Sync audio & scene-change SFX
  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play(clockRef.current);
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (prevSceneIdRef.current !== sceneState.scene.id) {
      prevSceneIdRef.current = sceneState.scene.id;
      if (isPlaying) {
        audioRef.current?.triggerSfx(sceneState.scene.id === "climax" ? "climax" : "transition");
      }
      onSceneChange && onSceneChange(sceneState);
    }
  }, [sceneState.scene.id, isPlaying]);

  // Sync underlying HTML5 video element to active clip & trim window
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !activeClip?.src) return;
    const rate = sceneState.scene.slowMotion ? 0.5 : activeClip.playbackRate || 1;
    vid.playbackRate = rate;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying, activeClip?.src, sceneState.scene.slowMotion]);

  // Master playback clock + Canvas compositing
  useEffect(() => {
    let rafId = null;
    lastFrameRef.current = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.1, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      if (isPlaying) {
        let next = clockRef.current + dt;
        if (next >= totalDuration) {
          next = totalDuration;
          clockRef.current = next;
          setCurrentTime(next);
          setIsPlaying(false);
          if (isExporting && exportRef.current) {
            exportRef.current.stop(`${projectName.toLowerCase().replace(/\s+/g, "-")}-trailer`)
              .then((res) => {
                setDownloadInfo(res);
                setIsExporting(false);
                onExportComplete && onExportComplete(res);
              })
              .catch(() => setIsExporting(false));
          }
          onComplete && onComplete();
        } else {
          clockRef.current = next;
          setCurrentTime(next);
          onTimeUpdate && onTimeUpdate(next);
        }
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        const liveState = getSceneState(scenes, clockRef.current, totalDuration);
        const liveClip = resolveActiveClip(videoClips, clockRef.current, totalDuration);
        const templateCtx = {
          projectName,
          title,
          themeName: selectedTheme.name || "Feature",
          callToAction,
          characters
        };
        renderTrailerFrame({
          ctx,
          width: canvas.width,
          height: canvas.height,
          videoEl: videoRef.current,
          currentTime: clockRef.current,
          totalDuration,
          sceneState: liveState,
          characters,
          interpolated: {
            headline: interpolateLine(liveState.scene.headline, templateCtx),
            subline: interpolateLine(liveState.scene.subline, templateCtx),
            dialogue: interpolateLine(liveState.scene.dialogue, templateCtx),
            memeCaption: interpolateLine(liveState.scene.memeCaption, templateCtx)
          },
          theme: selectedTheme,
          showOverlays,
          activeClip: {
            ...liveClip,
            playbackRate: liveState.scene.slowMotion ? 0.5 : liveClip?.playbackRate || 1
          }
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, totalDuration, scenes, videoClips, characters, projectName, title, selectedTheme, callToAction, isExporting, showOverlays]);

  const handleSeek = (t) => {
    const clamped = clamp(t, 0, totalDuration);
    clockRef.current = clamped;
    setCurrentTime(clamped);
    audioRef.current?.seek(clamped);
    onTimeUpdate && onTimeUpdate(clamped);

    const vid = videoRef.current;
    const clip = resolveActiveClip(videoClips, clamped, totalDuration);
    if (vid && clip && vid.duration) {
      const trimStart = clip.trimStart || 0;
      const trimEnd = clip.trimEnd ? Math.min(clip.trimEnd, vid.duration) : vid.duration;
      const offset = Math.max(0, clamped - (clip.startAt || 0));
      vid.currentTime = trimStart + (offset % Math.max(0.5, trimEnd - trimStart));
    }
  };

  const handleRestart = () => {
    handleSeek(0);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (currentTime >= totalDuration) {
      handleRestart();
      return;
    }
    setIsPlaying((p) => !p);
  };

  const handleFullscreen = () => {
    const el = shellRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen && el.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen && document.exitFullscreen().catch(() => {});
    }
  };

  const handleExport = () => {
    if (!canvasRef.current || !exportRef.current?.isSupported(canvasRef.current)) return;
    if (downloadInfo?.url) URL.revokeObjectURL(downloadInfo.url);
    setDownloadInfo(null);
    handleSeek(0);
    exportRef.current.start(canvasRef.current, 30);
    setIsExporting(true);
    setIsPlaying(true);
  };

  return h(
    "div",
    {
      ref: shellRef,
      className: `trailer-player-shell ${className}`,
      style: {
        width: "100%",
        maxWidth: "100%",
        borderRadius: "18px",
        overflow: "hidden",
        background: "#050505",
        border: "1px solid rgba(255,255,255,0.14)",
        ...style
      }
    },
    h(
      TrailerPreview,
      {
        canvasRef,
        videoRef,
        activeClipSrc: activeClip?.src || "",
        autoPlay: isPlaying,
        showVideoDirectly: !showOverlays && !isExporting,
        onVideoLoaded: () => {
          const vid = videoRef.current;
          const trimStart = activeClip?.trimStart || 0;
          if (vid && trimStart > 0 && vid.currentTime < trimStart) {
            vid.currentTime = Math.min(trimStart, vid.duration || trimStart);
          }
          if (vid && isPlaying) {
            vid.play().catch(() => {});
          }
        },
        onVideoCanPlay: () => {
          const vid = videoRef.current;
          const trimStart = activeClip?.trimStart || 0;
          if (vid && trimStart > 0 && vid.currentTime < trimStart - 0.25) {
            vid.currentTime = Math.min(trimStart, vid.duration || trimStart);
          }
          if (vid && isPlaying && vid.paused) {
            vid.play().catch(() => {});
          }
        },
        onVideoTimeUpdate: () => {
          const vid = videoRef.current;
          if (!vid) return;
          const trimStart = activeClip?.trimStart || 0;
          const trimEnd = activeClip?.trimEnd || (trimStart + totalDuration);
          if (trimStart > 0 && vid.currentTime < trimStart - 0.25) {
            vid.currentTime = Math.min(trimStart, vid.duration || trimStart);
          } else if (trimEnd > trimStart && vid.currentTime >= trimEnd) {
            vid.currentTime = trimStart;
          }
        }
      },
      overlayChildren
    ),
    h(TrailerControls, {
      isPlaying,
      currentTime,
      duration: totalDuration,
      scenes,
      activeSceneIndex: sceneState.index,
      showScenePills,
      muted,
      volume,
      isExporting,
      exportSupported: Boolean(exportRef.current?.isSupported?.(canvasRef.current)),
      downloadInfo,
      accentColor: selectedTheme.accentColor || "#FF762B",
      onTogglePlay: handleTogglePlay,
      onRestart: handleRestart,
      onSeek: handleSeek,
      onToggleMute: () => setMuted((m) => !m),
      onVolumeChange: (v) => {
        setMuted(false);
        setVolume(v);
      },
      onFullscreen: handleFullscreen,
      onExport: handleExport
    })
  );
}
