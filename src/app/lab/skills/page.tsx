import type { Metadata } from "next";
import Link from "next/link";
import { FilterList } from "@/components/ui/FilterList";
import { PageHead } from "@/components/ui/PageHead";
import { Tags } from "@/components/ui/Tags";
import { getPlaybooks } from "@/lib/content";

export const metadata: Metadata = { title: "skills.md", description: "Playbooks reutilizáveis em Markdown." };

export default function Playbooks() {
  const items = getPlaybooks().map((p) => ({
    id: p.slug,
    facets: { category: [p.category], tag: p.tags },
    node: (
      <article className="card">
        <p className="label">
          {p.category}
          {p.draft && <span className="draft">rascunho</span>}
        </p>
        <h2 className="h4">
          <Link className="card-link" href={`/lab/skills/${p.slug}/`}>
            {p.title}
          </Link>
        </h2>
        <p>{p.description}</p>
        <Tags items={p.tags} small />
      </article>
    ),
  }));

  return (
    <>
      <PageHead
        eyebrow="Lab · skills.md"
        title={{ pt: "Playbooks *reutilizáveis*.", en: "Reusable *playbooks*." }}
        lead={{ pt: "Leia formatado ou copie o Markdown bruto para usar com o seu time ou agente de IA.", en: "Read it rendered or copy the raw Markdown for your team or AI agent." }}
      />
      <div className="container page-body">
        <FilterList
          items={items}
          className="card-grid card-grid-2"
          facets={[
            { key: "category", label: { pt: "Categoria", en: "Category" } },
            { key: "tag", label: "Tag" },
          ]}
        />
      </div>
    </>
  );
}
