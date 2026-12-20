import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/mdx/Markdown";
import { CopyButton } from "@/components/ui/CopyButton";
import { PageHead } from "@/components/ui/PageHead";
import { Tabs } from "@/components/ui/Tabs";
import { Tags } from "@/components/ui/Tags";
import { plain, T } from "@/components/ui/T";
import { getPlaybooks } from "@/lib/content";
import { term } from "@/lib/terms";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPlaybooks().map((p) => ({ slug: p.slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return getPlaybooks().find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const playbook = await find(props);
  return { title: plain(playbook.title), description: plain(playbook.description) };
}

export default async function PlaybookPage(props: Props) {
  const playbook = await find(props);

  return (
    <>
      <PageHead eyebrow={term(playbook.category)} title={playbook.title} lead={playbook.description} />
      <div className="container page-body playbook">
        <div className="playbook-bar">
          <CopyButton text={playbook.raw} textEn={playbook.bodyEn} />
          <span className="bc-label">
            <T v={{ pt: "Atualizado em", en: "Updated on" }} /> {playbook.updatedAt.split("-").reverse().join("/")}
          </span>
          <Tags items={playbook.tags} small />
        </div>
        <Tabs
          tabs={[
            {
              id: "formatado",
              label: { pt: "Formatado", en: "Rendered" },
              content: (
                <article className="prose">
                  <div data-l={playbook.bodyEn ? "pt" : undefined}>
                    <Markdown source={playbook.body} format="md" />
                  </div>
                  {playbook.bodyEn && (
                    <div data-l="en" lang="en">
                      <Markdown source={playbook.bodyEn} format="md" />
                    </div>
                  )}
                </article>
              ),
            },
            {
              id: "raw",
              label: "Raw",
              content: (
                <pre className="raw" tabIndex={0}>
                  <code data-l={playbook.bodyEn ? "pt" : undefined}>{playbook.raw}</code>
                  {playbook.bodyEn && (
                    <code data-l="en" lang="en">
                      {playbook.bodyEn}
                    </code>
                  )}
                </pre>
              ),
            },
          ]}
        />
        <p className="more">
          <Link className="text-link" href="/lab/skills/">
            ← <T v={{ pt: "Todos os playbooks", en: "All playbooks" }} />
          </Link>
        </p>
      </div>
    </>
  );
}
