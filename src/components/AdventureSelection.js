import { h, useState, useEffect, useRef } from "../utils/h.js";
import { ADVENTURES } from "../data/adventures.js";
import { AdventureCard } from "./AdventureCard.js";

const STEP_ANGLE = 360 / ADVENTURES.length; // 72 deg per adventure

function normalizeIndex(angle) {
  const raw = Math.round(-angle / STEP_ANGLE);
  return ((raw % ADVENTURES.length) + ADVENTURES.length) % ADVENTURES.length;
}

export function AdventureSelection({ onLearnMore, onExperience, onWatchRealPov, onShareTrip, compact = false }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startAngle: 0, moved: false });
  const manualOffsetRef = useRef(0);
  const scrollOffsetRef = useRef(0);
  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);

  const [displayAngle, setDisplayAngle] = useState(0);
  const [radius, setRadius] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? 250 : 410
  );

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      setRadius(w < 540 ? 220 : w < 900 ? 310 : 420);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Scroll-linked circling rotation + smooth lerp loop
  useEffect(() => {
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = null;

    const updateScrollTarget = () => {
      const el = sectionRef.current;
      if (!el || reduced) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Progress from 0 when section enters bottom to 1 when it leaves top
      const total = vh + rect.height;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / Math.max(total, 1)));
      // Circling visual scroll across the 5 adventures
      scrollOffsetRef.current = -progress * 288;
      targetAngleRef.current = manualOffsetRef.current + scrollOffsetRef.current;
    };

    const tick = () => {
      if (!dragRef.current.active) {
        const diff = targetAngleRef.current - currentAngleRef.current;
        if (Math.abs(diff) > 0.04) {
          currentAngleRef.current += diff * 0.1;
          setDisplayAngle(currentAngleRef.current);
        }
      }
      if (!reduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    if (!reduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollTarget);
    };
  }, []);

  const rotateBy = (deltaSteps) => {
    manualOffsetRef.current += deltaSteps * STEP_ANGLE;
    targetAngleRef.current = manualOffsetRef.current + scrollOffsetRef.current;
  };

  const rotateToIndex = (index) => {
    const currentIdx = normalizeIndex(targetAngleRef.current);
    let diff = index - currentIdx;
    if (diff > ADVENTURES.length / 2) diff -= ADVENTURES.length;
    if (diff < -ADVENTURES.length / 2) diff += ADVENTURES.length;
    manualOffsetRef.current -= diff * STEP_ANGLE;
    targetAngleRef.current = manualOffsetRef.current + scrollOffsetRef.current;
  };

  const handlePointerDown = (e) => {
    if (e.target.closest("button")) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startAngle: currentAngleRef.current,
      moved: false
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    const nextAngle = dragRef.current.startAngle + dx * 0.32;
    currentAngleRef.current = nextAngle;
    manualOffsetRef.current = nextAngle - scrollOffsetRef.current;
    targetAngleRef.current = nextAngle;
    setDisplayAngle(nextAngle);
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    // Snap to nearest adventure slot after manual drag
    const snapped = Math.round(currentAngleRef.current / STEP_ANGLE) * STEP_ANGLE;
    manualOffsetRef.current = snapped - scrollOffsetRef.current;
    targetAngleRef.current = snapped;
  };

  const activeIdx = normalizeIndex(displayAngle);
  const ringText =
    "THRILLLOOP • WHITE WATER RAFTING • BUNGEE JUMPING • PARAGLIDING • ZIP LINING • HOT AIR BALLOON • ";

  return h(
    "section",
    {
      ref: sectionRef,
      className: compact ? "section scroll-reveal" : "page-wrap scroll-reveal",
      id: "adventures-section"
    },
    h(
      "div",
      { className: "container" },
      h(
        "div",
        { className: "section-header scroll-reveal" },
        h(
          "div",
          null,
          h("div", { className: "section-kicker" }, "CHOOSE YOUR THRILL"),
          h("h2", { className: "section-title text-blend-title" }, "Five Signature POV Adventures")
        ),
        h(
          "p",
          { className: "text-wrap-pretty", style: { color: "#AAA79F", maxWidth: "420px", fontSize: "0.94rem" } },
          "Select an adventure to inspect its safety gear, thrill ratings, and launch your personalized squad movie."
        )
      ),
      h(
        "div",
        {
          ref: stageRef,
          className: "adventure-orbit-stage scroll-reveal",
          onPointerDown: handlePointerDown,
          onPointerMove: handlePointerMove,
          onPointerUp: handlePointerUp,
          onPointerCancel: handlePointerUp,
          onPointerLeave: handlePointerUp
        },
        // Curved SVG text-wrap ring behind the 3D circle
        h(
          "svg",
          {
            className: "orbit-text-ring",
            viewBox: "0 0 500 500",
            "aria-hidden": "true",
            style: { transform: `translate(-50%, -50%) rotate(${displayAngle * 0.45}deg)` }
          },
          h(
            "defs",
            null,
            h("path", {
              id: "thrillloop-orbit-path",
              d: "M 250, 250 m -212, 0 a 212,212 0 1,1 424,0 a 212,212 0 1,1 -424,0"
            })
          ),
          h(
            "text",
            { className: "orbit-svg-text" },
            h("textPath", { href: "#thrillloop-orbit-path", startOffset: "0%" }, ringText)
          )
        ),
        h(
          "div",
          {
            className: "adventure-orbit-ring",
            style: {
              transform: `translateZ(-${radius}px) rotateY(${displayAngle}deg)`
            }
          },
          ADVENTURES.map((adv, idx) => {
            const slotAngle = idx * STEP_ANGLE;
            const relRad = ((slotAngle + displayAngle) * Math.PI) / 180;
            const depth = Math.cos(relRad); // 1 = front, -1 = back
            const isFront = idx === activeIdx;
            const scale = 0.78 + ((depth + 1) / 2) * 0.22;
            const opacity = 0.28 + ((depth + 1) / 2) * 0.72;

            return h(
              "div",
              {
                key: adv.id,
                className: `orbit-card-slot ${isFront ? "is-front" : ""}`,
                style: {
                  transform: `rotateY(${slotAngle}deg) translateZ(${radius}px) scale(${scale.toFixed(3)})`,
                  opacity: opacity.toFixed(3),
                  zIndex: Math.round((depth + 1) * 50)
                },
                onClickCapture: (e) => {
                  if (dragRef.current.moved) {
                    e.stopPropagation();
                    return;
                  }
                  if (!isFront) {
                    e.stopPropagation();
                    rotateToIndex(idx);
                  }
                }
              },
              h(AdventureCard, {
                adventure: adv,
                onLearnMore,
                onExperience,
                onWatchRealPov,
                onShareTrip
              })
            );
          })
        )
      ),
      h(
        "div",
        { className: "orbit-controls" },
        h(
          "button",
          {
            type: "button",
            className: "btn-secondary btn-sm",
            onClick: () => rotateBy(1),
            "aria-label": "Previous adventure"
          },
          "←"
        ),
        h(
          "div",
          { className: "orbit-dots" },
          ADVENTURES.map((adv, idx) =>
            h(
              "button",
              {
                key: adv.id,
                type: "button",
                className: `orbit-dot ${idx === activeIdx ? "active" : ""}`,
                onClick: () => rotateToIndex(idx),
                title: adv.name
              },
              adv.name
            )
          )
        ),
        h(
          "button",
          {
            type: "button",
            className: "btn-secondary btn-sm",
            onClick: () => rotateBy(-1),
            "aria-label": "Next adventure"
          },
          "→"
        )
      )
    )
  );
}
