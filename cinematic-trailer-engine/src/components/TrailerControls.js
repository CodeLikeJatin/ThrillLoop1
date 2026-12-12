import { formatTrailerClock } from "./TrailerPreview.js";

export function TrailerControls({
  isPlaying,
  currentTime,
  duration,
  scenes,
  activeSceneIndex,
  showScenePills = false,
  muted,
  volume,
  isExporting,
  exportSupported,
  downloadInfo,
  accentColor = "#FF762B",
  onTogglePlay,
  onRestart,
  onSeek,
  onToggleMute,
  onVolumeChange,
  onFullscreen,
  onExport
}) {
  const h = window.React.createElement;
  const pct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const handleTrackClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio * duration);
  };

  return h(
    "div",
    {
      style: {
        padding: "16px 20px",
        background: "#101218",
        borderTop: "1px solid rgba(255,255,255,0.12)"
      }
    },
    h(
      "div",
      {
        onClick: handleTrackClick,
        role: "slider",
        "aria-label": "Trailer timeline",
        "aria-valuemin": 0,
        "aria-valuemax": duration,
        "aria-valuenow": Math.round(currentTime),
        style: {
          height: "8px",
          borderRadius: "999px",
          background: "rgba(255,255,255,0.14)",
          cursor: "pointer",
          marginBottom: "12px",
          overflow: "hidden"
        }
      },
      h("div", {
        style: {
          height: "100%",
          width: `${pct}%`,
          background: accentColor,
          borderRadius: "999px"
        }
      })
    ),
    showScenePills &&
      h(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: `repeat(${Math.max(1, scenes.length)}, minmax(0, 1fr))`,
            gap: "6px",
            marginBottom: "14px"
          }
        },
        scenes.map((scene, idx) =>
          h(
            "button",
            {
              key: scene.id || idx,
              onClick: () => onSeek(scene.start),
              style: {
                padding: "6px 8px",
                borderRadius: "6px",
                background: idx === activeSceneIndex ? "rgba(255,118,43,0.18)" : "rgba(255,255,255,0.05)",
                border: idx === activeSceneIndex ? `1px solid ${accentColor}` : "1px solid transparent",
                color: idx === activeSceneIndex ? "#fff" : "#A0A0A0",
                fontSize: "0.72rem",
                textAlign: "left",
                cursor: "pointer"
              }
            },
            h("div", { style: { fontWeight: 700, color: idx === activeSceneIndex ? accentColor : "#fff" } }, `S${idx + 1} · ${Math.round(scene.start)}–${Math.round(scene.end)}s`),
            h("div", { style: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, scene.label)
          )
        )
      ),
    h(
      "div",
      {
        style: {
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px"
        }
      },
      h(
        "div",
        { style: { display: "flex", alignItems: "center", gap: "10px" } },
        h(
          "button",
          {
            className: "ctrl-btn primary",
            style: { background: accentColor },
            onClick: onTogglePlay
          },
          isPlaying ? "⏸ Pause" : currentTime >= duration ? "↻ Replay" : "▶ Play"
        ),
        h("button", { className: "ctrl-btn", onClick: onRestart }, "↺ Restart"),
        h(
          "span",
          { style: { fontSize: "0.86rem", color: "#A0A0A0", fontVariantNumeric: "tabular-nums" } },
          formatTrailerClock(currentTime, duration)
        )
      ),
      h(
        "div",
        { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" } },
        h("button", { className: "ctrl-btn", onClick: onToggleMute }, muted ? "🔇 Unmute" : "🔊 Mute"),
        h("input", {
          type: "range",
          min: 0,
          max: 1,
          step: 0.05,
          value: muted ? 0 : volume,
          onChange: (e) => onVolumeChange(parseFloat(e.target.value)),
          "aria-label": "Trailer volume",
          style: { width: "86px", accentColor }
        }),
        exportSupported &&
          h(
            "button",
            {
              className: "ctrl-btn",
              disabled: isExporting,
              onClick: onExport
            },
            isExporting ? "⏺ Rendering..." : "⬇ Export Video"
          ),
        downloadInfo &&
          h(
            "a",
            {
              href: downloadInfo.url,
              download: downloadInfo.filename,
              className: "ctrl-btn primary",
              style: { background: accentColor }
            },
            `Save .${downloadInfo.extension.toUpperCase()}`
          ),
        h("button", { className: "ctrl-btn", onClick: onFullscreen }, "⛶ Fullscreen")
      )
    )
  );
}
