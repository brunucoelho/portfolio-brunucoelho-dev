"use client";

import { useState } from "react";
import { T } from "./T";

export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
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
    <button type="button" className="btn btn-primary btn-sm" onClick={copy} aria-live="polite">
      <T v={label} />
    </button>
  );
}
