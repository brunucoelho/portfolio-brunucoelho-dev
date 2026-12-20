import type { Metadata } from "next";
import Link from "next/link";
import { FilterList } from "@/components/ui/FilterList";
import { PageHead } from "@/components/ui/PageHead";
import { Tags } from "@/components/ui/Tags";
import { T } from "@/components/ui/T";
import { getProjects } from "@/lib/content";
import { term } from "@/lib/terms";

export const metadata: Metadata = { title: "Projetos", description: "Projetos de engenharia de dados, analytics e modelagem." };

export default function Projects() {
  const items = getProjects().map((p) => ({
    id: p.slug,
    facets: { domain: [p.domain], stack: p.stack },
    node: (
      <article className="bc-card card">
        <p className="bc-label">
          <T v={term(p.domain)} />
          {p.draft && <span className="draft">rascunho</span>}
        </p>
        <h2 className="h3">
          <Link href={`/projetos/${p.slug}/`} className="card-link">
            <T v={p.title} />
          </Link>
        </h2>
        <p>
          <T v={p.summary} />
        </p>
        <Tags items={p.stack} small />
      </article>
    ),
  }));

  return (
    <>
      <PageHead
        eyebrow={{ pt: "Projetos", en: "Projects" }}
        title={{ pt: "Portfólio *técnico*.", en: "Technical *portfolio*." }}
        lead={{ pt: "Pipelines, entrega analítica e modelagem. Filtre por domínio ou tecnologia.", en: "Pipelines, analytical delivery and modeling. Filter by domain or technology." }}
      />
      <div className="container page-body">
        <FilterList
          items={items}
          className="card-grid card-grid-2"
          always
          facets={[
            { key: "domain", label: { pt: "Domínio", en: "Domain" } },
            { key: "stack", label: "Stack" },
          ]}
        />
      </div>
    </>
  );
}
