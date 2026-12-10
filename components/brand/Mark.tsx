/**
 * LegaC compass mark, Health Sciences variant.
 * PLACEHOLDER geometry: drawn from scratch to echo the LegaC Capital compass.
 * Replace paths with the master compass artwork once supplied; keep the helix
 * strands as the science variation.
 *
 * Structure (48×48): hairline ring, cardinal axis, north needle (filled),
 * south needle (stroked), and two helix strands woven through the vertical axis.
 * Every stroke has pathLength=1 so the preloader can draw it with dashoffset.
 */
type Props = { size?: number; className?: string; title?: string };

export function Mark({ size = 32, className, title }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <circle data-stroke cx="24" cy="24" r="17" pathLength={1} />
        <path data-stroke d="M24 1.5V46.5" pathLength={1} />
        <path data-stroke d="M1.5 24H46.5" pathLength={1} strokeOpacity="0.55" />
        {/* helix: two counter-phase strands around the vertical axis */}
        <path data-stroke d="M24 7C31 11 31 15 24 19S17 27 24 31S31 37 24 41" pathLength={1} />
        <path data-stroke d="M24 7C17 11 17 15 24 19S31 27 24 31S17 37 24 41" pathLength={1} strokeOpacity="0.55" />
        {/* south needle */}
        <path data-stroke d="M21.6 24L24 38L26.4 24" pathLength={1} />
      </g>
      {/* north needle */}
      <path data-fill d="M24 10L26.4 24H21.6Z" fill="currentColor" />
    </svg>
  );
}
