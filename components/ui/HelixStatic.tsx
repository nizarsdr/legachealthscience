/**
 * Static dot-helix illustration (SVG). Used as the hero poster before WebGL
 * loads and as the reduced-motion fallback. Deterministic, so it SSRs cleanly.
 */
export function HelixStatic({ className = "" }: { className?: string }) {
  const dots: { x: number; y: number; r: number; o: number }[] = [];
  const turns = 3.2;
  const steps = 150;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * Math.PI * 2 * turns;
    const x = 40 + t * 920;
    for (const phase of [0, Math.PI]) {
      const s = Math.sin(a + phase);
      const z = Math.cos(a + phase); // depth → size/opacity
      dots.push({ x, y: 200 + s * 110, r: 1.1 + (z + 1) * 0.9, o: 0.25 + (z + 1) * 0.35 });
    }
    // base-pair rungs every few steps
    if (i % 5 === 0) {
      const y1 = 200 + Math.sin(a) * 110;
      const y2 = 200 + Math.sin(a + Math.PI) * 110;
      for (let k = 1; k < 6; k++) dots.push({ x, y: y1 + ((y2 - y1) * k) / 6, r: 0.7, o: 0.22 });
    }
  }
  return (
    <svg viewBox="0 0 1000 400" className={className} aria-hidden fill="currentColor">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.r.toFixed(2)} opacity={d.o.toFixed(2)} />
      ))}
    </svg>
  );
}
