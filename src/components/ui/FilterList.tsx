"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Localized } from "@/types/content";
import { facetValues, FILTER_THRESHOLD, hasValue } from "@/lib/filters";
import { term } from "@/lib/terms";
import { FilterPills } from "./FilterPills";
import { T } from "./T";

export type FilterItem = { id: string; facets: Record<string, string[]>; node: ReactNode };
export type Facet = { key: string; label: Localized };

/** Listagem filtrável. Os cards são renderizados no servidor e só escondidos aqui. */
export function FilterList({
  items,
  facets,
  className,
  always = false,
}: {
  items: FilterItem[];
  facets: Facet[];
  className: string;
  /** Mostra os filtros mesmo com poucos itens. */
  always?: boolean;
}) {
  const [active, setActive] = useState<Record<string, string | null>>({});

  // Permite link direto, ex.: /projetos/?stack=dbt
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setActive(Object.fromEntries(facets.map((f) => [f.key, params.get(f.key)])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shown = items.filter((item) => facets.every((f) => hasValue(item.facets[f.key] ?? [], active[f.key] ?? null)));

  return (
    <>
      {(always || items.length > FILTER_THRESHOLD) && (
        <div className="filters">
          {facets.map((facet) => (
            <FilterPills
              key={facet.key}
              label={facet.label}
              pills={facetValues(items.map((i) => i.facets[facet.key] ?? [])).map((v) => ({ value: v, label: term(v) }))}
              active={active[facet.key] ?? null}
              onChange={(value) => setActive((prev) => ({ ...prev, [facet.key]: value }))}
            />
          ))}
        </div>
      )}
      {shown.length === 0 ? (
        <p className="empty">
          <T v={{ pt: "Nada com essa combinação de filtros.", en: "Nothing matches these filters." }} />
        </p>
      ) : (
        <ul className={className} role="list">
          {shown.map((item) => (
            <li key={item.id}>{item.node}</li>
          ))}
        </ul>
      )}
    </>
  );
}
