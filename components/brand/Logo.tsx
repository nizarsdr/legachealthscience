import { Mark } from "./Mark";

/**
 * LegaC wordmark + descriptor, paired with the compass mark.
 * Inherits colour from `currentColor`, so it renders navy on light and white on
 * dark automatically. Static SVG exports live in /public/brand.
 */
type Props = {
  descriptor?: string;
  compact?: boolean;
  className?: string;
};

export function Logo({ descriptor = "Health Sciences", compact = false, className = "" }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark size={compact ? 26 : 32} />
      <span className="flex flex-col leading-none">
        <span
          className="font-normal"
          style={{ fontSize: compact ? 19 : 22, letterSpacing: "-0.035em" }}
        >
          LegaC
        </span>{" "}
        <span className="t-label mt-[5px]" style={{ fontSize: 8.5, letterSpacing: "0.22em" }}>
          {descriptor}
        </span>
      </span>
    </span>
  );
}
