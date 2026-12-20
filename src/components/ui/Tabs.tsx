"use client";

import { useState, type ReactNode } from "react";
import type { Localized } from "@/types/content";
import { T } from "./T";

export type Tab = { id: string; label: Localized; content: ReactNode };

export function Tabs({ tabs }: { tabs: Tab[] }) {
  const [current, setCurrent] = useState(tabs[0]?.id);

  if (tabs.length < 2) return <>{tabs[0]?.content}</>;

  return (
    <>
      <div className="tabs" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            className="bc-btn bc-btn--outline"
            aria-selected={current === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setCurrent(tab.id)}
          >
            <T v={tab.label} />
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.id} id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} hidden={current !== tab.id}>
          {tab.content}
        </div>
      ))}
    </>
  );
}
