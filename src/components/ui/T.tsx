import type { ReactNode } from "react";
import type { Localized } from "@/types/content";

/** `*destaque*` vira <em> e `código` vira <code>. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*[^*]+\*|`[^`]+`)/g).map((part, i) => {
    if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    if (/^`[^`]+`$/.test(part)) return <code key={i}>{part.slice(1, -1)}</code>;
    return part;
  });
}

/** Texto bilíngue: os dois idiomas vão no HTML e o CSS mostra o ativo. */
export function T({ v }: { v: Localized }) {
  if (typeof v === "string") return <>{inline(v)}</>;
  return (
    <>
      <span data-l="pt">{inline(v.pt)}</span>
      <span data-l="en" lang="en">
        {inline(v.en)}
      </span>
    </>
  );
}

export const plain = (v: Localized) => (typeof v === "string" ? v : v.pt).replace(/[*`]/g, "");
