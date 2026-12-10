/**
 * Section header row: tabular index number, uppercase label and a hairline.
 * Sits on the 12-col grid: index in col 1, label from col 2 (desktop).
 */
export function SectionHead({ index, label, aside }: { index: string; label: string; aside?: string }) {
  return (
    <div className="grid12 items-baseline border-b border-[var(--rule)] pb-4">
      <span className="t-mono col-span-2 md:col-span-1 muted">{index}</span>
      <span className="t-label col-span-6 md:col-span-7">{label}</span>
      {aside && <span className="t-mono col-span-4 text-right muted">{aside}</span>}
    </div>
  );
}
