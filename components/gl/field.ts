/**
 * Site-wide particle field: the hero's DNA carries on down the page.
 *
 * One fixed, transparent WebGL canvas above the content (pointer-events: none).
 * Each section declares an empty slot (`[data-figure="…"]`, see ui/Section.tsx).
 * Every frame we find the section crossing the middle of the viewport, read its
 * visible slot's box, and ease the particle cloud there while it morphs into
 * that section's figure:
 *
 *   helix   – Approach, Contact (the DNA from the hero, upright)
 *   pair    – Companies (two bodies linked by a strand: the two companies)
 *   cell    – Science (membrane, nucleus, cytoplasm)
 *   globe   – Presence (latitude and meridian rings)
 *   lineage – Ownership (family office → holding → two companies)
 *   torus   – Footer (closing ring)
 *
 * All figures are precomputed per particle; the vertex shader blends them with
 * six weights the CPU eases toward the active figure. Colour follows the active
 * section's --fg so it reads on white and navy alike.
 */
import { BufferAttribute, BufferGeometry, Color, NormalBlending, OrthographicCamera, Points, Scene, ShaderMaterial, WebGLRenderer } from "three";

const FIGURES = ["helix", "pair", "cell", "globe", "lineage", "torus"] as const;
type FigureName = (typeof FIGURES)[number];

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uPR;
  uniform float uSize;
  uniform float uSpin;
  uniform vec2  uView;   // viewport, css px
  uniform vec3  uRect;   // centre x, centre y, radius (css px)
  uniform vec2  uMouse;
  uniform float uScatter; // phones: 0 = formed, 1 = scattered across the stage
  uniform float uW[6];
  attribute vec3 s1;
  attribute vec3 s2;
  attribute vec3 s3;
  attribute vec3 s4;
  attribute vec3 s5;
  attribute float aSeed;
  attribute vec3 aFar;
  varying float vA;

  mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
  mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }

  void main() {
    vec3 p = position * uW[0] + s1 * uW[1] + s2 * uW[2] + s3 * uW[3] + s4 * uW[4] + s5 * uW[5];
    // particles in transit drift a little off the straight path
    float transit = 1.0 - max(max(max(uW[0], uW[1]), max(uW[2], uW[3])), max(uW[4], uW[5]));
    p += vec3(sin(aSeed * 91.0), cos(aSeed * 57.0), sin(aSeed * 33.0)) * transit * 0.5;
    // breathing
    p += vec3(sin(uTime * 0.7 + aSeed * 40.0), cos(uTime * 0.6 + aSeed * 30.0), sin(uTime * 0.5 + aSeed * 20.0)) * 0.014;

    // flat figures (pair, lineage) sway instead of turning edge-on
    float flatW = clamp(uW[1] + uW[4], 0.0, 1.0);
    float spin = mix(uSpin, sin(uSpin * 1.6) * 0.42, flatW);
    p = rotX(mix(0.32, 0.12, flatW) + uMouse.y * 0.2) * rotY(spin + uMouse.x * 0.35) * p;

    // scroll-scrubbed assembly: each particle flies in on its own schedule,
    // swirling, so the figure builds up from dust as it scrolls into view
    float k = smoothstep(aSeed * 0.55, aSeed * 0.55 + 0.45, uScatter);
    float sw = k * (1.4 + aSeed);
    vec3 far = rotY(sw) * aFar;
    p = mix(p, far, k);

    float persp = 1.0 / (1.0 - p.z * 0.22);
    vec2 px = uRect.xy + vec2(p.x, -p.y) * uRect.z * persp;
    gl_Position = vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);

    float depth = smoothstep(-1.0, 1.0, p.z);
    gl_PointSize = uSize * uPR * (0.65 + depth * 0.7);
    vA = (0.16 + 0.64 * depth) * (1.0 - k * 0.45);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.25, d) * vA * uOpacity);
  }
`;

// ── Figure generators (unit space, radius ≈ 1, y up) ───────────────────────
const rnd = Math.random;
const gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
type V = [number, number, number];
function onSphere(r: number, c: V = [0, 0, 0]): V {
  const u = rnd() * 2 - 1;
  const a = rnd() * Math.PI * 2;
  const s = Math.sqrt(1 - u * u);
  return [c[0] + r * s * Math.cos(a), c[1] + r * u, c[2] + r * s * Math.sin(a)];
}
function inSphere(r: number, c: V = [0, 0, 0]): V {
  const p = onSphere(1);
  const k = r * Math.cbrt(rnd());
  return [c[0] + p[0] * k, c[1] + p[1] * k, c[2] + p[2] * k];
}
function along(a: V, b: V, j = 0.025): V {
  const t = rnd();
  return [a[0] + (b[0] - a[0]) * t + gauss() * j, a[1] + (b[1] - a[1]) * t + gauss() * j, a[2] + (b[2] - a[2]) * t + gauss() * j];
}
const jit = (p: V, j: number): V => [p[0] + gauss() * j, p[1] + gauss() * j, p[2] + gauss() * j];

const make: Record<FigureName, () => V> = {
  helix() {
    const r = rnd();
    const t = rnd();
    const ang = t * 2.6 * Math.PI * 2;
    const y = (t - 0.5) * 2.0;
    const R = 0.42;
    const a: V = [Math.cos(ang) * R, y, Math.sin(ang) * R];
    const b: V = [Math.cos(ang + Math.PI) * R, y, Math.sin(ang + Math.PI) * R];
    if (r < 0.4) return jit(a, 0.02);
    if (r < 0.8) return jit(b, 0.02);
    // rungs at fixed heights
    const tr = (Math.floor(t * 26) + 0.5) / 26;
    const ar = tr * 2.6 * Math.PI * 2;
    const yr = (tr - 0.5) * 2.0;
    return along([Math.cos(ar) * R, yr, Math.sin(ar) * R], [Math.cos(ar + Math.PI) * R, yr, Math.sin(ar + Math.PI) * R], 0.012);
  },
  pair() {
    const r = rnd();
    const A: V = [-0.5, 0.12, 0];
    const B: V = [0.5, -0.12, 0];
    if (r < 0.46) return rnd() < 0.7 ? jit(onSphere(0.36, A), 0.015) : inSphere(0.3, A);
    if (r < 0.92) return rnd() < 0.7 ? jit(onSphere(0.36, B), 0.015) : inSphere(0.3, B);
    // the strand between them, with a slight twist
    const t = rnd();
    const x = -0.14 + t * 0.28;
    return [x, 0.12 - t * 0.24 + Math.sin(t * Math.PI * 4) * 0.03, Math.cos(t * Math.PI * 4) * 0.03];
  },
  cell() {
    const r = rnd();
    if (r < 0.55) return jit(onSphere(0.95), 0.012); // membrane
    if (r < 0.8) return jit(onSphere(0.32, [0.12, 0.05, 0]), 0.012); // nucleus
    return inSphere(0.85); // cytoplasm
  },
  globe() {
    const r = rnd();
    const R = 0.95;
    if (r < 0.5) {
      // latitude rings
      const lat = ((Math.floor(rnd() * 9) + 0.5) / 9 - 0.5) * Math.PI * 0.92;
      const lon = rnd() * Math.PI * 2;
      return jit([R * Math.cos(lat) * Math.cos(lon), R * Math.sin(lat), R * Math.cos(lat) * Math.sin(lon)], 0.006);
    }
    if (r < 0.9) {
      // meridians
      const lon = (Math.floor(rnd() * 12) / 12) * Math.PI * 2;
      const lat = (rnd() - 0.5) * Math.PI;
      return jit([R * Math.cos(lat) * Math.cos(lon), R * Math.sin(lat), R * Math.cos(lat) * Math.sin(lon)], 0.006);
    }
    return jit(onSphere(R), 0.01);
  },
  lineage() {
    // family office → holding → two companies
    const top: V = [0, 0.78, 0];
    const mid: V = [0, 0.02, 0];
    const L: V = [-0.55, -0.72, 0];
    const Rr: V = [0.55, -0.72, 0];
    const r = rnd();
    if (r < 0.2) return jit(onSphere(0.16, top), 0.01);
    if (r < 0.44) return jit(onSphere(0.22, mid), 0.01);
    if (r < 0.6) return jit(onSphere(0.15, L), 0.01);
    if (r < 0.76) return jit(onSphere(0.15, Rr), 0.01);
    if (r < 0.86) return along([0, 0.62, 0], [0, 0.24, 0], 0.012);
    if (r < 0.93) return along([-0.14, -0.15, 0], [-0.45, -0.6, 0], 0.012);
    return along([0.14, -0.15, 0], [0.45, -0.6, 0], 0.012);
  },
  torus() {
    const R = 0.68;
    const rr = 0.24;
    const u = rnd() * Math.PI * 2;
    const v = rnd() * Math.PI * 2;
    return jit([(R + rr * Math.cos(v)) * Math.cos(u), rr * Math.sin(v), (R + rr * Math.cos(v)) * Math.sin(u)], 0.01);
  },
};

export function createField(canvas: HTMLCanvasElement, opts: { reduced: boolean }) {
  const mobile = matchMedia("(max-width: 1023px), (pointer: coarse)").matches;
  const inlineMode = matchMedia("(max-width: 1023px)").matches;
  const COUNT = mobile ? 2600 : 4200;
  const pr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);

  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1); // unused: the shader writes clip space

  const geometry = new BufferGeometry();
  FIGURES.forEach((name, f) => {
    const arr = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) arr.set(make[name](), i * 3);
    geometry.setAttribute(f === 0 ? "position" : `s${f}`, new BufferAttribute(arr, 3));
  });
  const seeds = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) seeds[i] = rnd();
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 1));
  // scattered positions: a wide, shallow cloud filling a full-width stage
  const far = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) far.set([(rnd() * 2 - 1) * 1.6, (rnd() * 2 - 1) * 1.05, (rnd() * 2 - 1) * 0.6], i * 3);
  geometry.setAttribute("aFar", new BufferAttribute(far, 3));

  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uPR: { value: pr },
      uSize: { value: mobile ? 2.2 : 2.6 },
      uSpin: { value: 0 },
      uView: { value: [innerWidth, innerHeight] },
      uRect: { value: [innerWidth * 0.15, innerHeight * 0.5, 100] },
      uMouse: { value: [0, 0] },
      uScatter: { value: 0 },
      uW: { value: [1, 0, 0, 0, 0, 0] },
      uColor: { value: new Color("#141c2b") },
      uOpacity: { value: 0 },
    },
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  // ── Slots ────────────────────────────────────────────────────────────────
  type Slot = { el: HTMLElement; section: HTMLElement; fig: number };
  let slots: Slot[] = [];
  const collect = () => {
    slots = [...document.querySelectorAll<HTMLElement>("[data-figure]")].map((el) => ({
      el,
      section: el.closest("section, footer") as HTMLElement,
      fig: Math.max(0, FIGURES.indexOf(el.dataset.figure as FigureName)),
    }));
  };

  // Two modes, chosen by layout:
  // - rail (≥1024px): one fixed canvas over the page; the cloud travels between
  //   the sticky left-column slots and morphs on the way.
  // - inline (<1024px): the canvas is moved *into* the visible slot, so it
  //   scrolls natively with the content (no lag) and can never cover text.
  //   Between figures it fades out, moves, and re-forms in place. Nothing is
  //   drawn while no slot is on screen.
  const inline = inlineMode;
  const visible = new Map<Element, number>();
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => visible.set(e.target, e.isIntersecting ? e.intersectionRatio : 0)),
    { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
  );
  let host: Slot | null = null;

  function sizeTo(w: number, h: number) {
    renderer.setSize(w, h, false);
    material.uniforms.uView.value = [w, h];
  }

  function layout() {
    collect();
    if (inline) {
      io.disconnect();
      slots.filter((s) => s.el.offsetWidth).forEach((s) => io.observe(s.el));
      if (host) sizeTo(host.el.clientWidth, host.el.clientHeight);
    } else {
      sizeTo(innerWidth, innerHeight);
    }
  }

  function attach(s: Slot) {
    host = s;
    s.el.style.position = "relative";
    s.el.appendChild(canvas);
    Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%", zIndex: "0" });
    const w = s.el.clientWidth;
    const h = s.el.clientHeight;
    sizeTo(w, h);
    rect.x = w / 2;
    rect.y = h / 2;
    rect.r = Math.min(w, h) * 0.42;
    if (!opts.reduced) material.uniforms.uScatter.value = 1; // arrives as dust and assembles with the scroll
    // phones: arrive already formed (no morph through a cloud), just fade in
    for (let i = 0; i < 6; i++) weights[i] = i === s.fig ? 1 : 0;
    setColor(s.section, true);
  }

  function setColor(section: HTMLElement, now = false) {
    if (section === activeSection) return;
    activeSection = section;
    const fg = getComputedStyle(section).getPropertyValue("--fg").trim();
    target.set(fg.startsWith("#") ? fg : "#141c2b");
    if (now) color.copy(target);
  }

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    mouse.tx = (e.clientX / innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / innerHeight) * 2 - 1;
  };
  addEventListener("pointermove", onPointer, { passive: true });
  // phones: the finger tilts the figure while you scroll, and it settles back on release
  const onTouch = (e: TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    mouse.tx = ((t.clientX / innerWidth) * 2 - 1) * 1.6;
    mouse.ty = ((t.clientY / innerHeight) * 2 - 1) * 0.8;
  };
  const onTouchEnd = () => {
    mouse.tx = 0;
    mouse.ty = 0;
  };
  if (inlineMode) {
    addEventListener("touchmove", onTouch, { passive: true });
    addEventListener("touchend", onTouchEnd, { passive: true });
  }
  let lastScroll = scrollY;
  let spinKick = 0;

  let resizeRaf = 0;
  const onResize = () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(layout);
  };
  addEventListener("resize", onResize);

  const color = new Color();
  const target = new Color();
  let activeSection: HTMLElement | null = null;
  let placed = false;
  const rect = { x: 0, y: 0, r: 100 };
  const weights = [1, 0, 0, 0, 0, 0];
  const ease = (rate: number, dt: number) => (opts.reduced ? 1 : 1 - Math.pow(rate, dt));

  /** Rail mode: the section crossing the middle of the viewport owns the cloud. */
  function pickRail(): Slot | null {
    // at the very bottom of the page, the footer wins even if it is short
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const line = atEnd ? innerHeight - 1 : innerHeight * 0.5;
    for (const s of slots) {
      if (!s.el.offsetWidth) continue; // the other breakpoint's slot
      const r = s.section.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) return s;
    }
    return null;
  }

  /** Inline mode: the most visible slot on screen, if any. */
  function pickInline(): Slot | null {
    let best: Slot | null = null;
    let ratio = 0.15;
    for (const s of slots) {
      const v = visible.get(s.el) ?? 0;
      if (v > ratio) {
        ratio = v;
        best = s;
      }
    }
    return best;
  }

  let raf = 0;
  let last = performance.now();
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const u = material.uniforms;
    let opacityTarget = 0;
    let fig = -1;

    if (inline) {
      const want = pickInline();
      if (want && want !== host) {
        // fade the current figure out before moving the canvas
        if (host && u.uOpacity.value > 0.04 && !opts.reduced) opacityTarget = 0;
        else attach(want);
      }
      if (want && want === host) {
        setColor(want.section);
        opacityTarget = 1;
        fig = want.fig;
        rect.r += (Math.min(host.el.clientWidth, host.el.clientHeight) * 0.42 - rect.r) * ease(0.05, dt);
        if (!opts.reduced) {
          // where the stage sits in the viewport: centre fraction, 1 = bottom edge, 0 = top
          const b = host.el.getBoundingClientRect();
          const c = (b.top + b.height / 2) / innerHeight;
          const sm = (a: number, z: number, x: number) => {
            const t = Math.min(1, Math.max(0, (x - a) / (z - a)));
            return t * t * (3 - 2 * t);
          };
          const want = Math.max(sm(0.72, 1.1, c), 1 - sm(-0.1, 0.22, c));
          u.uScatter.value += (want - u.uScatter.value) * ease(0.0005, dt);
        }
      }
      if (!want && u.uOpacity.value < 0.01) return; // idle: nothing on screen
    } else {
      const slot = pickRail();
      if (slot) {
        const b = slot.el.getBoundingClientRect();
        const k = !placed ? 1 : ease(0.0006, dt); // ≈ 0.12 per frame at 60fps
        rect.x += (b.left + b.width / 2 - rect.x) * k;
        rect.y += (b.top + b.height / 2 - rect.y) * k;
        rect.r += (Math.min(b.width, b.height) * 0.44 - rect.r) * k;
        placed = true;
        setColor(slot.section);
        opacityTarget = 1;
        fig = slot.fig;
      } else {
        activeSection = null;
        if (u.uOpacity.value < 0.01) placed = false; // next entry starts in place, not mid-air
      }
    }

    if (fig >= 0) {
      for (let i = 0; i < 6; i++) weights[i] += ((i === fig ? 1 : 0) - weights[i]) * ease(0.02, dt); // ≈ 1s morph
    }
    color.lerp(target, ease(0.01, dt));
    u.uColor.value.copy(color);
    // out faster than in, so a figure never lingers half-formed
    u.uOpacity.value += (opacityTarget - u.uOpacity.value) * ease(opacityTarget ? 0.02 : 0.0002, dt);

    if (!opts.reduced) {
      u.uTime.value += dt;
      // scrolling gives the figure a push, which then coasts out
      const dy = scrollY - lastScroll;
      lastScroll = scrollY;
      if (inline) spinKick += Math.max(-0.08, Math.min(0.08, dy * 0.0025));
      spinKick *= Math.pow(0.04, dt);
      u.uSpin.value += dt * 0.22 + spinKick;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      u.uMouse.value = [mouse.x, mouse.y];
    }
    u.uRect.value = [rect.x, rect.y, rect.r];
    u.uW.value = weights;
    renderer.render(scene, camera);
  }

  // theme switch: re-read the active section's colour
  const themeObserver = new MutationObserver(() => {
    activeSection = null;
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  layout();
  raf = requestAnimationFrame(frame);

  return function dispose() {
    cancelAnimationFrame(raf);
    io.disconnect();
    themeObserver.disconnect();
    removeEventListener("pointermove", onPointer);
    removeEventListener("touchmove", onTouch);
    removeEventListener("touchend", onTouchEnd);
    removeEventListener("resize", onResize);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
