import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/mdx/Markdown";
import { CopyButton } from "@/components/ui/CopyButton";
import { PageHead } from "@/components/ui/PageHead";
import { Tabs } from "@/components/ui/Tabs";
import { Tags } from "@/components/ui/Tags";
import { T } from "@/components/ui/T";
import { getPlaybooks } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPlaybooks().map((p) => ({ slug: p.slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return getPlaybooks().find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const playbook = await find(props);
  return { title: playbook.title, description: playbook.description };
}

export default async function PlaybookPage(props: Props) {
  const playbook = await find(props);

  return (
    <>
      <PageHead eyebrow={playbook.category} title={playbook.title} lead={playbook.description} />
      <div className="container page-body playbook">
        <div className="playbook-bar">
          <CopyButton text={playbook.raw} />
          <span className="label">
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
                  <Markdown source={playbook.body} format="md" />
                </article>
              ),
            },
            {
              id: "raw",
              label: "Raw",
              content: (
                <pre className="raw" tabIndex={0}>
                  <code>{playbook.raw}</code>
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
