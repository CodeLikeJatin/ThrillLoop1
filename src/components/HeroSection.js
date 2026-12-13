import { h, useEffect, useRef } from "../utils/h.js";
import { renderAdventureFrame } from "../utils/povRenderer.js";

export function HeroSection({ onExplore, onHowItWorks }) {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId = null;
    const start = performance.now();
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      canvas.width = canvas.offsetWidth || 1280;
      canvas.height = canvas.offsetHeight || 720;
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = (now) => {
      if (!document.hidden) {
        const t = (now - start) / 1000;
        renderAdventureFrame(ctx, canvas.width, canvas.height, "hero", t, { isPreview: true });
      }
      if (!reduced) {
        rafId = requestAnimationFrame(loop);
      }
    };
    rafId = requestAnimationFrame(loop);

    const onScroll = () => {
      if (reduced || !heroRef.current) return;
      const y = window.scrollY || 0;
      const ratio = Math.min(1, y / Math.max(window.innerHeight || 700, 1));
      heroRef.current.style.setProperty("--hero-scroll", ratio.toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return h(
    "section",
    { className: "hero-section", ref: heroRef },
    h("canvas", { ref: canvasRef, className: "hero-bg-canvas" }),
    h("video", {
      src: "./assets/videos/paragliding.mp4",
      autoPlay: true,
      loop: true,
      muted: true,
      playsInline: true,
      className: "hero-bg-canvas",
      style: { objectFit: "cover" }
    }),
    h("div", { className: "hero-vignette" }),
    h(
      "div",
      { className: "container hero-content" },
      h("div", { className: "hero-badge" }, "THRILLLOOP · CHOOSE THE THRILL. LIVE THE LOOP."),
      h(
        "h1",
        { className: "hero-title" },
        "THE WORLD IS YOUR ",
        h("span", { className: "highlight" }, "PLAYGROUND.")
      ),
      h(
        "p",
        { className: "hero-subtitle" },
        "Experience extraordinary adventures with your squad. Choose your thrill, personalize your crew, and step into an unforgettable virtual experience."
      ),
      h(
        "div",
        { className: "hero-actions" },
        h(
          "button",
          { className: "btn-primary", onClick: onExplore },
          "EXPLORE ADVENTURES →"
        ),
        h(
          "button",
          { className: "btn-secondary", onClick: onHowItWorks },
          "HOW IT WORKS"
        )
      ),
      h(
        "div",
        { className: "hero-metrics" },
        h("div", null, h("div", { className: "metric-val" }, "5"), h("div", { className: "metric-lbl" }, "POV Adventures")),
        h("div", null, h("div", { className: "metric-val" }, "30s"), h("div", { className: "metric-lbl" }, "6-Scene Cinema")),
        h("div", null, h("div", { className: "metric-val" }, "100%"), h("div", { className: "metric-lbl" }, "Squad Personalized"))
      )
    )
  );
}
