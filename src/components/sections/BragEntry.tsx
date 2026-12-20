import type { Brag, BragAxis, Localized } from "@/types/content";
import { T } from "@/components/ui/T";

export const AXIS_LABELS: Record<BragAxis, Localized> = {
  entregas: { pt: "Entregas técnicas", en: "Technical delivery" },
  eficiencia: { pt: "Eficiência & automação", en: "Efficiency & automation" },
  arquitetura: { pt: "Arquitetura & dados", en: "Architecture & data" },
  conhecimento: { pt: "Compartilhamento de conhecimento", en: "Knowledge sharing" },
};

export function BragEntry({ entry }: { entry: Brag["entries"][number] }) {
  return (
    <div className="brag-entry">
      <p className="bc-label">
        <T v={AXIS_LABELS[entry.axis]} />
      </p>
      <p className="brag-action">
        <T v={entry.action} />
      </p>
      <p className="brag-result">
        → <T v={entry.result} />
      </p>
    </div>
  );
}
