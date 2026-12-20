import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/mdx/Markdown";
import { ProjectVisual } from "@/components/sections/ProjectVisual";
import { PageHead } from "@/components/ui/PageHead";
import { Tags } from "@/components/ui/Tags";
import { plain, T } from "@/components/ui/T";
import { getProjects } from "@/lib/content";
import { term } from "@/lib/terms";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map((p) => ({ slug: p.slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return getProjects().find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = await find(props);
  return { title: plain(project.title), description: plain(project.summary) };
}

export default async function CaseStudy(props: Props) {
  const project = await find(props);

  return (
    <>
      <PageHead eyebrow={term(project.domain)} title={project.title} lead={project.summary} />
      <div className="container page-body case">
        <article className="prose">
          <div data-l={project.bodyEn ? "pt" : undefined}>
            <Markdown source={project.body} />
          </div>
          {project.bodyEn && (
            <div data-l="en" lang="en">
              <Markdown source={project.bodyEn} />
            </div>
          )}
        </article>

        <aside className="case-side">
          <ProjectVisual project={project} />
          <dl className="facts">
            {project.role && (
              <div className="fact">
                <dt className="bc-label">
                  <T v={{ pt: "Papel", en: "Role" }} />
                </dt>
                <dd>
                  <T v={project.role} />
                </dd>
              </div>
            )}
            {project.period && (
              <div className="fact">
                <dt className="bc-label">
                  <T v={{ pt: "Período", en: "Period" }} />
                </dt>
                <dd>{project.period}</dd>
              </div>
            )}
            <div className="fact">
              <dt className="bc-label">Stack</dt>
              <dd>
                <Tags items={project.stack} small />
              </dd>
            </div>
          </dl>
          <div className="project-links">
            {project.repoUrl && (
              <a className="text-link" href={project.repoUrl} target="_blank" rel="noopener">
                <T v={{ pt: "Ver código", en: "View code" }} /> ↗
              </a>
            )}
            {project.liveUrl && (
              <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener">
                Demo ↗
              </a>
            )}
            <Link className="text-link" href="/projetos/">
              ← <T v={{ pt: "Todos os projetos", en: "All projects" }} />
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
