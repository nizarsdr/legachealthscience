/**
 * Fine line illustrations for the six research areas (120×120, 1px strokes).
 * Every path has pathLength=1 so it can be drawn with stroke-dashoffset.
 */
const glyphs: Record<string, React.ReactNode> = {
  cell: (
    <>
      <circle cx="60" cy="60" r="44" />
      <circle cx="60" cy="60" r="40" strokeOpacity=".4" />
      <circle cx="54" cy="56" r="14" />
      <circle cx="54" cy="56" r="4" />
      <ellipse cx="82" cy="74" rx="7" ry="4" transform="rotate(-25 82 74)" />
      <ellipse cx="40" cy="84" rx="6" ry="3.5" transform="rotate(20 40 84)" />
      <path d="M74 40c4 2 8 6 9 11M30 60c0-6 2-12 6-16" />
    </>
  ),
  telomere: (
    <>
      <path d="M38 16C52 40 52 80 38 104M82 16C68 40 68 80 82 104" />
      <path d="M50 58h20" />
      {[16, 20, 24, 96, 100, 104].map((y) => (
        <g key={y}>
          <path d={`M${y < 60 ? 33 : 33} ${y}h10`} strokeOpacity=".6" />
          <path d={`M77 ${y}h10`} strokeOpacity=".6" />
        </g>
      ))}
    </>
  ),
  mitochondria: (
    <>
      <rect x="14" y="36" width="92" height="48" rx="24" />
      <rect x="19" y="41" width="82" height="38" rx="19" strokeOpacity=".4" />
      <path d="M30 79V54a6 6 0 0112 0v12a6 6 0 0012 0V54a6 6 0 0112 0v12a6 6 0 0012 0V54a6 6 0 0112 0v18" />
    </>
  ),
  microbiome: (
    <>
      <rect x="22" y="30" width="30" height="12" rx="6" transform="rotate(-20 37 36)" />
      <rect x="62" y="22" width="34" height="12" rx="6" transform="rotate(15 79 28)" />
      <rect x="54" y="72" width="38" height="12" rx="6" transform="rotate(-35 73 78)" />
      <circle cx="34" cy="78" r="9" />
      <circle cx="50" cy="56" r="5" />
      <circle cx="88" cy="56" r="5" />
      <circle cx="28" cy="100" r="3" />
      <circle cx="98" cy="96" r="3" />
    </>
  ),
  cardio: (
    <>
      <path d="M6 64h28l6-10 6 10h6l6-38 8 66 6-28h8l6-8 6 8h26" />
      <path d="M6 96h108" strokeOpacity=".35" />
      <path d="M6 32h108" strokeOpacity=".35" />
    </>
  ),
  cognitive: (
    <>
      <circle cx="60" cy="58" r="9" />
      <path d="M60 67v20l-10 18M60 87l12 16M66 51l18-16 14 2M84 35l2-14M54 51L38 34 24 36M38 34l-4-14M51 60H28l-12 8M69 62h22l12 10" />
      {[
        [98, 37], [86, 21], [24, 36], [34, 20], [16, 68], [103, 72], [50, 105], [72, 103],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />
      ))}
    </>
  ),
};

export function ScienceGlyph({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1" className={className} aria-hidden>
      <g vectorEffect="non-scaling-stroke">{glyphs[id]}</g>
    </svg>
  );
}
