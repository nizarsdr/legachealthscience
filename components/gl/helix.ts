/**
 * Hero WebGL field: a slowly turning double helix of particles that reacts to
 * the pointer with parallax and disperses into a flat dot grid as the hero
 * scrolls away. Imperative Three.js (no React) so it can be imported lazily
 * after first paint.
 *
 * Particle kinds (aP.y): 0 strand A · 1 strand B · 2 base-pair rung · 3 ambient dust.
 * All helix motion happens in the vertex shader; the CPU only updates uniforms.
 */
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  NormalBlending,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

export type HelixOptions = {
  /** Element whose scroll progress drives the dispersal (usually the hero). */
  scrollTarget: HTMLElement;
  /** Called after the first frame renders (to cross-fade the static poster). */
  onFirstFrame?: () => void;
};

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uScatter;
  uniform float uPR;
  uniform float uSize;
  uniform float uLen;
  uniform float uRad;
  uniform float uTurns;
  uniform float uTilt;
  uniform float uLift;
  uniform vec2  uMouse;
  attribute vec4 aP;     // t, kind, rungLerp, seed
  attribute vec3 aR;     // gaussian-ish jitter
  attribute vec3 aGrid;  // target on the dot grid
  varying float vA;

  mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
  mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
  mat3 rotZ(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }

  void main() {
    float t = aP.x;
    float kind = aP.y;
    float seed = aP.w;
    float ang = t * uTurns * 6.2831853 + uTime * 0.16;
    float x = (t - 0.5) * uLen;
    vec3 a = vec3(x, sin(ang) * uRad, cos(ang) * uRad);
    vec3 b = vec3(x, sin(ang + 3.14159265) * uRad, cos(ang + 3.14159265) * uRad);

    vec3 p;
    if (kind < 0.5) p = a;
    else if (kind < 1.5) p = b;
    else if (kind < 2.5) p = mix(a, b, aP.z);
    else p = aR * vec3(uLen * 0.55, uRad * 3.2, uRad * 2.4);

    if (kind < 2.5) {
      p += aR * 0.045;
      p += vec3(0.0, sin(uTime * 0.6 + seed * 40.0), cos(uTime * 0.5 + seed * 30.0)) * 0.012;
    } else {
      p += vec3(sin(uTime * 0.08 + seed * 10.0) * 0.12, cos(uTime * 0.11 + seed * 7.0) * 0.06, 0.0);
    }

    // depth before parallax: used for shading the strands front/back
    float depth = smoothstep(-uRad, uRad, p.z);

    // composition tilt + pointer parallax (helix only; the grid stays flat)
    p = rotZ(uTilt) * rotY(uMouse.x * 0.28) * rotX(-uMouse.y * 0.18) * p;
    p.y += uLift;

    // staggered dispersal into the grid
    float d = seed * 0.3;
    float s = smoothstep(d, d + 0.7, uScatter);
    vec3 pos = mix(p, aGrid, s);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float base = kind > 2.5 ? 0.55 : (kind > 1.5 ? 0.7 : 1.0);
    gl_PointSize = uSize * base * mix(0.75 + depth * 0.5, 0.8, s) * uPR * (6.0 / -mv.z);

    // quiet by design: front strand ≤ 0.62, back strand ~0.14
    float alpha = kind > 2.5 ? 0.16 : (kind > 1.5 ? 0.2 : 0.14 + 0.48 * depth);
    vA = mix(alpha, 0.2, s);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.28, d);
    gl_FragColor = vec4(uColor, a * vA * uOpacity);
  }
`;

export function createHelix(canvas: HTMLCanvasElement, opts: HelixOptions) {
  const mobile = matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const COUNT = mobile ? 3200 : 9000;
  const pr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);

  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 0, 6);

  // ── Geometry ─────────────────────────────────────────────────────────────
  const aP = new Float32Array(COUNT * 4);
  const aR = new Float32Array(COUNT * 3);
  const aGrid = new Float32Array(COUNT * 3);
  const position = new Float32Array(COUNT * 3); // unused by shader, required by three
  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  const RUNGS = 46;
  for (let i = 0; i < COUNT; i++) {
    const r = Math.random();
    const kind = r < 0.38 ? 0 : r < 0.76 ? 1 : r < 0.92 ? 2 : 3;
    const t = kind === 2 ? (Math.floor(Math.random() * RUNGS) + 0.5) / RUNGS : Math.random();
    aP.set([t, kind, Math.random(), Math.random()], i * 4);
    aR.set(kind === 3 ? [Math.random() * 2 - 1, gauss(), gauss()] : [gauss(), gauss(), gauss()], i * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(position, 3));
  geometry.setAttribute("aP", new BufferAttribute(aP, 4));
  geometry.setAttribute("aR", new BufferAttribute(aR, 3));
  const gridAttr = new BufferAttribute(aGrid, 3);
  geometry.setAttribute("aGrid", gridAttr);

  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uScatter: { value: 0 },
      uPR: { value: pr },
      uSize: { value: mobile ? 2.6 : 3 },
      uLen: { value: 6 },
      uRad: { value: 0.55 },
      uTurns: { value: 3.2 },
      uTilt: { value: -0.12 },
      uLift: { value: 0.3 },
      uMouse: { value: [0, 0] },
      uColor: { value: new Color("#141c2b") },
      uOpacity: { value: 0 },
    },
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  // ── Layout: size, helix proportions and the grid it disperses into ───────
  function layout() {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    const visH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
    const visW = visH * camera.aspect;
    const portrait = camera.aspect < 0.9;
    const u = material.uniforms;
    // Helix lives in the open band between the nav and the headline.
    u.uLen.value = visW * (portrait ? 1.25 : 1.12);
    u.uRad.value = visH * 0.1;
    u.uTilt.value = portrait ? 0 : -0.03;
    u.uLift.value = visH * 0.19;
    u.uTurns.value = portrait ? 2.4 : 3.6;
    if (portrait) {
      // phones: measure the free band above the headline and fit the helix in
      // it, level and fully clear of the text
      const title = document.getElementById("hero-title");
      const top = canvas.getBoundingClientRect().top;
      const navH = 64;
      const bandTop = navH + 12;
      const bandBottom = title ? title.getBoundingClientRect().top - top - 16 : h * 0.35;
      const band = Math.max(60, bandBottom - bandTop);
      const pxPerUnit = h / visH;
      u.uRad.value = Math.min(visW * 0.16, (band * 0.32) / pxPerUnit);
      u.uLift.value = (h / 2 - (bandTop + band / 2)) / pxPerUnit;
    }

    // Dot grid: spacing tuned to ~22px on screen
    const pxPerUnit = h / visH;
    const step = 22 / pxPerUnit;
    const cols = Math.floor(visW / step);
    const rows = Math.floor(visH / step);
    const ox = -((cols - 1) * step) / 2;
    const oy = -((rows - 1) * step) / 2;
    const cells = cols * rows;
    // every cell receives particles (shuffled offset), so the grid reads complete
    const offset = Math.floor(Math.random() * cells);
    for (let i = 0; i < COUNT; i++) {
      const c = (i * 7919 + offset) % cells;
      aGrid[i * 3] = ox + (c % cols) * step;
      aGrid[i * 3 + 1] = oy + Math.floor(c / cols) * step;
      aGrid[i * 3 + 2] = 0;
    }
    gridAttr.needsUpdate = true;
  }

  // ── Colour follows the theme (reads --fg) ────────────────────────────────
  function syncColor() {
    const fg = getComputedStyle(canvas).getPropertyValue("--fg").trim() || "#141c2b";
    material.uniforms.uColor.value.set(fg.startsWith("#") ? fg : "#141c2b");
  }
  const themeObserver = new MutationObserver(syncColor);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // ── Input ────────────────────────────────────────────────────────────────
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    mouse.tx = (e.clientX / innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / innerHeight) * 2 - 1;
  };
  addEventListener("pointermove", onPointer, { passive: true });

  let scatterTarget = 0;
  const onScroll = () => {
    const rect = opts.scrollTarget.getBoundingClientRect();
    scatterTarget = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.75)));
  };
  addEventListener("scroll", onScroll, { passive: true });

  let resizeRaf = 0;
  const onResize = () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(layout);
  };
  addEventListener("resize", onResize);

  // ── Loop: runs only while the hero is on screen and the tab is visible ───
  let visible = true;
  let raf = 0;
  let last = performance.now();
  let first = true;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(frame);
  });
  io.observe(canvas);

  function frame(now: number) {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const u = material.uniforms;
    u.uTime.value += dt;
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    u.uMouse.value = [mouse.x, mouse.y];
    u.uScatter.value += (scatterTarget - u.uScatter.value) * 0.08;
    u.uOpacity.value = Math.min(1, u.uOpacity.value + dt / 1.4);
    renderer.render(scene, camera);
    if (first) {
      first = false;
      opts.onFirstFrame?.();
    }
    raf = requestAnimationFrame(frame);
  }
  const onVis = () => {
    if (!document.hidden && visible && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener("visibilitychange", onVis);

  layout();
  document.fonts?.ready.then(layout); // the headline moves once fonts load
  syncColor();
  onScroll();
  raf = requestAnimationFrame(frame);

  return function dispose() {
    cancelAnimationFrame(raf);
    io.disconnect();
    themeObserver.disconnect();
    removeEventListener("pointermove", onPointer);
    removeEventListener("scroll", onScroll);
    removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVis);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
