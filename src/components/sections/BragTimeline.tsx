"use client";

import { useState } from "react";
import { bragAxes, type Brag } from "@/types/content";
import { FilterPills } from "@/components/ui/FilterPills";
import { T } from "@/components/ui/T";
import { AXIS_LABELS, BragEntry } from "./BragEntry";

/** Linha do tempo por período, filtrável por eixo de impacto. */
export function BragTimeline({ periods }: { periods: Brag[] }) {
  const [axis, setAxis] = useState<string | null>(null);

  const used = bragAxes.filter((a) => periods.some((p) => p.entries.some((e) => e.axis === a)));
  const shown = periods
    .map((p) => ({ ...p, entries: p.entries.filter((e) => !axis || e.axis === axis) }))
    .filter((p) => p.entries.length > 0);

  return (
    <>
      <div className="filters">
        <FilterPills
          label={{ pt: "Eixo", en: "Area" }}
          pills={used.map((a) => ({ value: a, label: AXIS_LABELS[a] }))}
          active={axis}
          onChange={setAxis}
        />
      </div>
      <ol className="timeline" role="list">
        {shown.map((period) => (
          <li className="tl-item" key={period.id}>
            <p className="bc-label tl-period">
              <T v={period.period} />
            </p>
            <h2 className="h4">
              <T v={period.focusArea} />
            </h2>
            <div className="brag-grid">
              {period.entries.map((entry, i) => (
                <BragEntry entry={entry} key={i} />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
