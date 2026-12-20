"use client";

import type { Localized } from "@/types/content";
import { T } from "./T";

export type Pill = { value: string; label: Localized };

export function FilterPills({
  label,
  pills,
  active,
  onChange,
}: {
  label: Localized;
  pills: Pill[];
  active: string | null;
  onChange: (value: string | null) => void;
}) {
  const all: { value: string | null; label: Localized }[] = [{ value: null, label: { pt: "Todos", en: "All" } }, ...pills];
  return (
    <div className="filter-row" role="group">
      <span className="bc-label">
        <T v={label} />
      </span>
      {all.map((pill) => (
        <button
          key={pill.value ?? "*"}
          type="button"
          className="bc-btn bc-btn--outline"
          aria-pressed={active === pill.value}
          onClick={() => onChange(pill.value)}
        >
          <T v={pill.label} />
        </button>
      ))}
    </div>
  );
}
