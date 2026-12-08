import type { Metadata } from "next";
import { BragTimeline } from "@/components/sections/BragTimeline";
import { PageHead } from "@/components/ui/PageHead";
import { getBrag } from "@/lib/content";

export const metadata: Metadata = { title: "Brag document", description: "Entregas, melhorias e impacto por período." };

export default function BragPage() {
  return (
    <>
      <PageHead
        eyebrow="Brag document"
        title={{ pt: "Entregas e *impacto*.", en: "Delivery and *impact*." }}
        lead={{ pt: "O que fiz e o que mudou, por período. Entradas curtas: ação e resultado.", en: "What I did and what changed, by period. Short entries: action and result." }}
      />
      <div className="container page-body">
        <BragTimeline periods={getBrag()} />
      </div>
    </>
  );
}
