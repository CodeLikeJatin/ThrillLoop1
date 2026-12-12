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

    const resize = () => {
      canvas.width = canvas.offsetWidth || 1280;
      canvas.height = canvas.offsetHeight || 720;
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = (now) => {
      const t = (now - start) / 1000;
      renderAdventureFrame(ctx, canvas.width, canvas.height, "hero", t, { isPreview: true });
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    if (!window.gsap || !heroRef.current) return;
    const ctx = window.gsap.context(() => {
      window.gsap.from(".hero-anim", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out"
      });
    }, heroRef);
    return () => ctx.revert();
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
      h("div", { className: "hero-badge hero-anim" }, "THRILLLOOP · CHOOSE THE THRILL. LIVE THE LOOP."),
      h(
        "h1",
        { className: "hero-title hero-anim" },
        "THE WORLD IS YOUR ",
        h("span", { className: "highlight" }, "PLAYGROUND.")
      ),
      h(
        "p",
        { className: "hero-subtitle hero-anim" },
        "Experience extraordinary adventures with your squad. Choose your thrill, personalize your crew, and step into an unforgettable virtual experience."
      ),
      h(
        "div",
        { className: "hero-actions hero-anim" },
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
        { className: "hero-metrics hero-anim" },
        h("div", null, h("div", { className: "metric-val" }, "5"), h("div", { className: "metric-lbl" }, "POV Adventures")),
        h("div", null, h("div", { className: "metric-val" }, "30s"), h("div", { className: "metric-lbl" }, "6-Scene Cinema")),
        h("div", null, h("div", { className: "metric-val" }, "100%"), h("div", { className: "metric-lbl" }, "Squad Personalized"))
      )
    )
  );
}
