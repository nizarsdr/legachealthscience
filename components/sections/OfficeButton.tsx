"use client";

/** City name in the office table: opens the matching office panel on the map. */
export function OfficeButton({ id, label, hint }: { id: string; label: string; hint: string }) {
  return (
    <button
      type="button"
      onClick={() => dispatchEvent(new CustomEvent("lhs:office", { detail: id }))}
      className="link-wipe min-h-6 text-left"
      aria-label={`${label}: ${hint}`}
    >
      {label}
    </button>
  );
}
