/**
 * Minimal, shared Three.js 3D card interaction engine.
 * Drives subtle perspective tilt, 3D lift, media depth, and a single shared
 * WebGL scissor-clipped specular sheen over the active card preview—without
 * creating per-card WebGL contexts, GSAP, or CSS keyframe animations.
 */

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function isReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(REDUCED_QUERY).matches
  );
}

function checkWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (c.getContext("webgl2") || c.getContext("webgl") || c.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

class SharedThreeCardEngine {
  constructor() {
    this.cards = new Map();
    this.rafId = null;
    this.lastTime = performance.now();
    this.reduced = isReducedMotion();
    this.webglReady = false;
    this.webglFailed = false;

    this.overlayCanvas = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.planeGeo = null;
    this.planeMat = null;
    this.planeMesh = null;
    this.pointLight = null;
    this.ambientLight = null;

    this.onResize = this.handleResize.bind(this);
    this.onReducedChange = this.handleReducedChange.bind(this);
    this.tick = this.loop.bind(this);

    this.mql =
      typeof window !== "undefined" && typeof window.matchMedia === "function"
        ? window.matchMedia(REDUCED_QUERY)
        : null;
  }

  ensureListeners() {
    if (this.listenersAttached) return;
    this.listenersAttached = true;
    window.addEventListener("resize", this.onResize, { passive: true });
    if (this.mql) {
      if (this.mql.addEventListener) {
        this.mql.addEventListener("change", this.onReducedChange);
      } else if (this.mql.addListener) {
        this.mql.addListener(this.onReducedChange);
      }
    }
  }

  initSharedWebGL() {
    if (this.webglReady || this.webglFailed || this.reduced) return;
    const THREE = window.THREE;
    if (!THREE || !checkWebGL()) {
      this.webglFailed = true;
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      canvas.className = "three-card-overlay";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      renderer.setClearColor(0x000000, 0);
      renderer.setScissorTest(true);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
      camera.position.set(0, 0, 4);

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.25);
      scene.add(ambientLight);

      const pointLight = new THREE.PointLight(0xffffff, 0.65, 9);
      pointLight.position.set(0, 0, 2.4);
      scene.add(pointLight);

      const planeGeo = new THREE.PlaneGeometry(3.2, 2.2);
      const planeMat = new THREE.MeshStandardMaterial({
        color: 0x86af99,
        roughness: 0.34,
        metalness: 0.22,
        transparent: true,
        opacity: 0.12
      });
      const planeMesh = new THREE.Mesh(planeGeo, planeMat);
      scene.add(planeMesh);

      this.overlayCanvas = canvas;
      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.planeGeo = planeGeo;
      this.planeMat = planeMat;
      this.planeMesh = planeMesh;
      this.pointLight = pointLight;
      this.ambientLight = ambientLight;
      this.webglReady = true;
    } catch {
      this.webglFailed = true;
      this.disposeWebGL();
    }
  }

  disposeWebGL() {
    if (this.planeGeo) {
      this.planeGeo.dispose();
      this.planeGeo = null;
    }
    if (this.planeMat) {
      this.planeMat.dispose();
      this.planeMat = null;
    }
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }
    if (this.overlayCanvas && this.overlayCanvas.parentNode) {
      this.overlayCanvas.parentNode.removeChild(this.overlayCanvas);
      this.overlayCanvas = null;
    }
    this.scene = null;
    this.camera = null;
    this.planeMesh = null;
    this.pointLight = null;
    this.ambientLight = null;
    this.webglReady = false;
  }

  handleResize() {
    if (this.renderer) {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    }
  }

  handleReducedChange(e) {
    this.reduced = Boolean(e.matches);
    if (this.reduced) {
      this.stopLoop();
      this.cards.forEach((entry) => this.resetCardInstant(entry));
      if (this.renderer) {
        this.renderer.setScissorTest(false);
        this.renderer.clear();
        this.renderer.setScissorTest(true);
      }
    }
  }

  resetCardInstant(entry) {
    entry.targetRx = 0;
    entry.targetRy = 0;
    entry.targetLift = 0;
    entry.targetDepth = 0;
    entry.rx = 0;
    entry.ry = 0;
    entry.lift = 0;
    entry.depth = 0;
    entry.nx = 0;
    entry.ny = 0;
    entry.cardEl.style.transform = "";
    entry.cardEl.style.boxShadow = "";
    entry.cardEl.style.willChange = "";
    if (entry.mediaEl) {
      entry.mediaEl.style.transform = "";
      entry.mediaEl.style.willChange = "";
    }
  }

  register(cardEl, mediaEl) {
    if (!cardEl) return () => {};
    this.ensureListeners();

    const THREE = window.THREE;
    const node = THREE ? new THREE.Object3D() : null;

    const entry = {
      cardEl,
      mediaEl,
      node,
      nx: 0,
      ny: 0,
      rx: 0,
      ry: 0,
      lift: 0,
      depth: 0,
      targetRx: 0,
      targetRy: 0,
      targetLift: 0,
      targetDepth: 0,
      hovered: false
    };

    const maxTiltRad = THREE ? THREE.MathUtils.degToRad(4.2) : 0.073;

    const applyPointerCoords = (clientX, clientY, scaleFactor = 1) => {
      if (this.reduced) return;
      const rect = cardEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));

      entry.nx = nx;
      entry.ny = ny;
      entry.targetRx = -ny * maxTiltRad * scaleFactor;
      entry.targetRy = nx * maxTiltRad * scaleFactor;
      entry.targetLift = 7 * scaleFactor;
      entry.targetDepth = 1 * scaleFactor;
      entry.hovered = true;

      if (!this.webglReady && !this.webglFailed && scaleFactor === 1) {
        this.initSharedWebGL();
      }
      this.startLoop();
    };

    const onPointerMove = (e) => {
      if (e.pointerType === "touch") return;
      applyPointerCoords(e.clientX, e.clientY, 1);
    };

    const onPointerLeave = () => {
      entry.hovered = false;
      entry.targetRx = 0;
      entry.targetRy = 0;
      entry.targetLift = 0;
      entry.targetDepth = 0;
      this.startLoop();
    };

    const onTouchStart = (e) => {
      if (this.reduced || !e.touches || !e.touches[0]) return;
      applyPointerCoords(e.touches[0].clientX, e.touches[0].clientY, 0.55);
    };

    const onTouchEnd = () => {
      onPointerLeave();
    };

    cardEl.addEventListener("pointermove", onPointerMove, { passive: true });
    cardEl.addEventListener("pointerleave", onPointerLeave, { passive: true });
    cardEl.addEventListener("pointercancel", onPointerLeave, { passive: true });
    cardEl.addEventListener("touchstart", onTouchStart, { passive: true });
    cardEl.addEventListener("touchend", onTouchEnd, { passive: true });
    cardEl.addEventListener("touchcancel", onTouchEnd, { passive: true });

    this.cards.set(cardEl, entry);

    return () => {
      cardEl.removeEventListener("pointermove", onPointerMove);
      cardEl.removeEventListener("pointerleave", onPointerLeave);
      cardEl.removeEventListener("pointercancel", onPointerLeave);
      cardEl.removeEventListener("touchstart", onTouchStart);
      cardEl.removeEventListener("touchend", onTouchEnd);
      cardEl.removeEventListener("touchcancel", onTouchEnd);
      this.resetCardInstant(entry);
      this.cards.delete(cardEl);

      if (this.cards.size === 0) {
        this.stopLoop();
        this.disposeWebGL();
        if (this.listenersAttached) {
          window.removeEventListener("resize", this.onResize);
          if (this.mql) {
            if (this.mql.removeEventListener) {
              this.mql.removeEventListener("change", this.onReducedChange);
            } else if (this.mql.removeListener) {
              this.mql.removeListener(this.onReducedChange);
            }
          }
          this.listenersAttached = false;
        }
      }
    };
  }

  startLoop() {
    if (this.rafId !== null || this.reduced) return;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  stopLoop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    if (this.reduced || document.hidden) {
      this.stopLoop();
      return;
    }

    const THREE = window.THREE;
    const lerpFactor = 1 - Math.exp(-10 * dt);
    const lerp = THREE
      ? THREE.MathUtils.lerp
      : (a, b, t) => a + (b - a) * t;

    let anyActive = false;

    // Clear full WebGL buffer once before scissor-rendering active previews
    if (this.webglReady && this.renderer) {
      this.renderer.setScissorTest(false);
      this.renderer.clear();
      this.renderer.setScissorTest(true);
    }

    this.cards.forEach((entry) => {
      entry.rx = lerp(entry.rx, entry.targetRx, lerpFactor);
      entry.ry = lerp(entry.ry, entry.targetRy, lerpFactor);
      entry.lift = lerp(entry.lift, entry.targetLift, lerpFactor);
      entry.depth = lerp(entry.depth, entry.targetDepth, lerpFactor);

      const settled =
        !entry.hovered &&
        Math.abs(entry.rx) < 0.0004 &&
        Math.abs(entry.ry) < 0.0004 &&
        Math.abs(entry.lift) < 0.02 &&
        Math.abs(entry.depth) < 0.003;

      if (settled) {
        this.resetCardInstant(entry);
        return;
      }

      anyActive = true;

      if (entry.node) {
        entry.node.rotation.set(entry.rx, entry.ry, 0);
        entry.node.position.set(0, -entry.lift * 0.45, entry.lift);
        entry.node.updateMatrix();
      }

      entry.cardEl.style.willChange = "transform";
      entry.cardEl.style.transform = `perspective(960px) translate3d(0, ${(-entry.lift * 0.45).toFixed(2)}px, ${entry.lift.toFixed(2)}px) rotateX(${entry.rx.toFixed(4)}rad) rotateY(${entry.ry.toFixed(4)}rad)`;

      const shadowAlpha = (0.34 + entry.depth * 0.28).toFixed(3);
      const shadowBlur = (26 + entry.lift * 2.5).toFixed(1);
      const shadowY = (14 + entry.lift * 1.4).toFixed(1);
      entry.cardEl.style.boxShadow = `0 ${shadowY}px ${shadowBlur}px rgba(0, 0, 0, ${shadowAlpha})`;

      if (entry.mediaEl) {
        const scale = (1 + entry.depth * 0.032).toFixed(4);
        const shiftX = (-entry.nx * entry.depth * 4.5).toFixed(2);
        const shiftY = (-entry.ny * entry.depth * 4.5).toFixed(2);
        entry.mediaEl.style.willChange = "transform";
        entry.mediaEl.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0) scale(${scale})`;
      }

      // Render subtle Three.js 3D specular highlight over the card preview via scissor test
      if (this.webglReady && this.renderer && entry.mediaEl && entry.depth > 0.01) {
        const rect = entry.mediaEl.getBoundingClientRect();
        const winH = window.innerHeight;
        if (rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < winH) {
          const scissorY = winH - rect.bottom;
          this.renderer.setViewport(rect.left, scissorY, rect.width, rect.height);
          this.renderer.setScissor(rect.left, scissorY, rect.width, rect.height);

          this.camera.aspect = rect.width / rect.height;
          this.camera.updateProjectionMatrix();

          this.planeMesh.rotation.set(entry.rx * 1.4, entry.ry * 1.4, 0);
          this.pointLight.position.set(entry.nx * 1.8, -entry.ny * 1.4, 2.2);
          this.planeMat.opacity = 0.14 * entry.depth;

          this.renderer.render(this.scene, this.camera);
        }
      }
    });

    if (anyActive) {
      this.rafId = requestAnimationFrame(this.tick);
    } else {
      this.stopLoop();
    }
  }
}

const sharedEngine = new SharedThreeCardEngine();

/**
 * Registers an AdventureCard DOM element and its preview media container
 * with the shared Three.js 3D card animation engine.
 */
export function registerThreeCard(cardEl, mediaEl) {
  return sharedEngine.register(cardEl, mediaEl);
}
