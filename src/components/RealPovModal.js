import { h, useEffect, useRef } from "../utils/h.js";

export function RealPovModal({ adventure, onClose }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, [onClose]);

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen && el.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen && document.exitFullscreen().catch(() => {});
    }
  };

  if (!adventure) return null;

  return h(
    "div",
    {
      ref: containerRef,
      style: {
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100dvh",
        zIndex: 300,
        background: "#050505",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden"
      }
    },
    h(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "14px 22px",
          background: "rgba(15, 15, 15, 0.92)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.12)"
        }
      },
      h(
        "div",
        null,
        h("span", { className: "pill-thrill", style: { marginRight: "12px" } }, "REAL-LIFE POV"),
        h("strong", { style: { fontSize: "1.08rem" } }, adventure.name)
      ),
      h(
        "div",
        { style: { display: "flex", gap: "10px" } },
        h("button", { className: "ctrl-btn", onClick: handleFullscreen }, "⛶ Fullscreen"),
        h("button", { className: "ctrl-btn primary", onClick: onClose }, "✕ Close")
      )
    ),
    h(
      "div",
      { style: { flex: 1, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000", overflow: "hidden" } },
      h("video", {
        ref: videoRef,
        src: adventure.videoSrc,
        controls: true,
        autoPlay: true,
        playsInline: true,
        onTimeUpdate: (e) => {
          if (adventure.clipMaxSeconds && e.currentTarget.currentTime >= adventure.clipMaxSeconds) {
            e.currentTarget.currentTime = 0;
          }
        },
        style: { width: "100%", height: "100%", objectFit: "cover", display: "block" }
      })
    )
  );
}
