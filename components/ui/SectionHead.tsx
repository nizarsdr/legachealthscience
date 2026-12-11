/** Section label: one small uppercase word over a single hairline. */
export function SectionHead({ label }: { label: string }) {
  return (
    <div className="border-b border-[var(--rule)] pb-4">
      <span className="t-label muted">{label}</span>
    </div>
  );
}
