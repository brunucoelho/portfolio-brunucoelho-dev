"use client";

import { useState } from "react";
import { T } from "./T";

export function CopyButton({ text, textEn }: { text: string; textEn?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");

  const copy = async () => {
    try {
      const en = document.documentElement.dataset.lang === "en";
      await navigator.clipboard.writeText((en && textEn) || text);
      setState("ok");
    } catch {
      setState("error");
    }
    setTimeout(() => setState("idle"), 2500);
  };

  const label = {
    idle: { pt: "Copiar Markdown bruto", en: "Copy raw Markdown" },
    ok: { pt: "Copiado ✓", en: "Copied ✓" },
    error: { pt: "Falhou — selecione o texto", en: "Failed — select the text" },
  }[state];

  return (
    <button type="button" className="bc-btn bc-btn--primary" onClick={copy} aria-live="polite">
      <T v={label} />
    </button>
  );
}
