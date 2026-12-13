import { h, useEffect, useRef } from "../utils/h.js";

/**
 * Ambient 3D Three.js WebGL backdrop with floating wireframe rings,
 * depth particles, and scroll/pointer parallax.
 */
export function ThreeBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const THREE = window.THREE;
    if (!canvas || !THREE) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power"
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      120
    );
    camera.position.set(0, 0, 22);

    const group = new THREE.Group();
    scene.add(group);

    // Orbital wireframe rings
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x86af99,
      wireframe: true,
      transparent: true,
      opacity: 0.12
    });
    const ringGeo1 = new THREE.TorusGeometry(9.5, 0.14, 10, 72);
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.34;
    ring1.rotation.y = Math.PI * 0.15;
    group.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xc5b097,
      wireframe: true,
      transparent: true,
      opacity: 0.09
    });
    const ringGeo2 = new THREE.TorusGeometry(6.4, 0.1, 8, 56);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    group.add(ring2);

    // Wireframe polyhedron core
    const icoGeo = new THREE.IcosahedronGeometry(3.4, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x86af99,
      wireframe: true,
      transparent: true,
      opacity: 0.08
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    group.add(icoMesh);

    // 3D depth particle field
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 44;
      positions[i3 + 1] = (Math.random() - 0.5) * 32;
      positions[i3 + 2] = (Math.random() - 0.5) * 28;
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: 0x86af99,
      size: 0.14,
      transparent: true,
      opacity: 0.45
    });
    const particles = new THREE.Points(ptsGeo, ptsMat);
    scene.add(particles);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let smoothScroll = window.scrollY || 0;
    let rafId = null;

    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    const start = performance.now();
    const renderFrame = (now) => {
      const t = (now - start) / 1000;
      const scrollY = window.scrollY || 0;

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.05;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.05;
      smoothScroll += (scrollY - smoothScroll) * 0.08;

      const scrollFactor = smoothScroll * 0.0014;

      if (!reduced) {
        ring1.rotation.z = t * 0.06 + scrollFactor * 1.4;
        ring1.rotation.y = Math.PI * 0.15 + smoothMouseX * 0.18;
        ring2.rotation.z = -t * 0.08 - scrollFactor * 1.1;
        ring2.rotation.x = -Math.PI * 0.28 + smoothMouseY * 0.16;
        icoMesh.rotation.y = t * 0.12 + scrollFactor;
        icoMesh.rotation.x = t * 0.07 + smoothMouseY * 0.2;
        particles.rotation.y = t * 0.02 + smoothMouseX * 0.08;
        particles.rotation.x = scrollFactor * 0.35 + smoothMouseY * 0.06;
      }

      group.position.x = smoothMouseX * 0.9;
      group.position.y = -smoothMouseY * 0.65 - (smoothScroll % 2000) * 0.0015;

      renderer.render(scene, camera);
      if (!reduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer.dispose();
    };
  }, []);

  return h("canvas", {
    ref: canvasRef,
    className: "three-backdrop-canvas",
    "aria-hidden": "true"
  });
}
