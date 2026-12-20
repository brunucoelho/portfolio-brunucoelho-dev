import type { Metadata } from "next";
import Link from "next/link";
import { FilterList } from "@/components/ui/FilterList";
import { PageHead } from "@/components/ui/PageHead";
import { Tabs, type Tab } from "@/components/ui/Tabs";
import { Tags } from "@/components/ui/Tags";
import { plain, T } from "@/components/ui/T";
import { getCreated, getNow, getReading } from "@/lib/content";

export const metadata: Metadata = { title: "Lab", description: "O que estou estudando e construindo, conteúdos e leituras." };

const draftBadge = (draft: boolean) => draft && <span className="draft">rascunho</span>;

export default function Lab() {
  const now = getNow();
  const created = getCreated();
  const reading = getReading();

  const tabs: Tab[] = [
    {
      id: "agora",
      label: { pt: "Agora", en: "Now" },
      content: (
        <>
          <div className="card-grid card-grid-2">
            {now.items.map((item) => (
              <div className="bc-card card" key={plain(item.title)}>
                <p className="bc-label">
                  <T v={item.kind} />
                </p>
                <h2 className="h4">
                  <T v={item.title} />
                </h2>
                <p>
                  <T v={item.note} />
                </p>
              </div>
            ))}
          </div>
          <p className="bc-label updated">
            <T v={{ pt: "Atualizado em", en: "Updated on" }} /> {now.updatedAt.split("-").reverse().join("/")}
          </p>
        </>
      ),
    },
  ];

  // Abas sem nada publicado ficam ocultas, para o Lab nunca parecer abandonado.
  if (created.length) {
    tabs.push({
      id: "conteudos",
      label: { pt: "Conteúdos criados", en: "Content" },
      content: (
        <FilterList
          className="card-grid card-grid-2"
          facets={[
            { key: "type", label: { pt: "Tipo", en: "Type" } },
            { key: "tag", label: "Tag" },
          ]}
          items={created.map((c) => ({
            id: c.id,
            facets: { type: [c.type], tag: c.tags },
            node: (
              <article className="bc-card card">
                <p className="bc-label">
                  {c.type} · {c.platform} · {c.date.slice(0, 4)}
                  {draftBadge(c.draft)}
                </p>
                <h2 className="h4">
                  <a className="card-link" href={c.url} target="_blank" rel="noopener">
                    {c.title} ↗
                  </a>
                </h2>
                <p>{c.summary}</p>
                <Tags items={c.tags} small />
              </article>
            ),
          }))}
        />
      ),
    });
  }

  if (reading.length) {
    tabs.push({
      id: "leituras",
      label: { pt: "Leituras", en: "Reading" },
      content: (
        <FilterList
          className="card-grid card-grid-2"
          facets={[
            { key: "type", label: { pt: "Tipo", en: "Type" } },
            { key: "status", label: "Status" },
            { key: "tag", label: "Tag" },
          ]}
          items={reading.map((r) => ({
            id: r.id,
            facets: { type: [r.type], status: [r.status], tag: r.tags },
            node: (
              <article className="bc-card card">
                <p className="bc-label">
                  {r.type} · {r.status === "lendo" ? "lendo" : "concluído"}
                  {draftBadge(r.draft)}
                </p>
                <h2 className="h4">
                  {r.url ? (
                    <a className="card-link" href={r.url} target="_blank" rel="noopener">
                      {r.title} ↗
                    </a>
                  ) : (
                    r.title
                  )}
                </h2>
                <p className="tl-company">{r.author}</p>
                <p>{r.takeaway}</p>
                <Tags items={r.tags} small />
              </article>
            ),
          }))}
        />
      ),
    });
  }

  return (
    <>
      <PageHead
        eyebrow="Lab"
        title={{ pt: "Acervo *vivo*.", en: "Living *archive*." }}
        lead={{ pt: "Bastidores: o que estou estudando, construindo e transformando em playbook.", en: "Behind the scenes: what I’m studying, building and turning into playbooks." }}
      />
      <div className="container page-body">
        <p className="lab-skills">
          <Link className="bc-btn bc-btn--secondary" href="/lab/skills/">
            <T v={{ pt: "Biblioteca de skills.md", en: "skills.md library" }} />
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </p>
        <Tabs tabs={tabs} />
      </div>
    </>
  );
}
