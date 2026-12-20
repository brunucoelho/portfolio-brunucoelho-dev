import Link from "next/link";
import type { Project } from "@/types/content";
import { Tags } from "@/components/ui/Tags";
import { T } from "@/components/ui/T";
import { term } from "@/lib/terms";
import { ProjectVisual } from "./ProjectVisual";

/** Bloco grande da Home, alternando o lado do diagrama. */
export function ProjectFeature({ project, index, total }: { project: Project; index: number; total: number }) {
  return (
    <article className={index % 2 ? "project project-flip reveal" : "project reveal"}>
      <ProjectVisual project={project} />
      <div className="project-body">
        <p className="bc-label project-kicker">
          <span>
            0{index + 1} / 0{total}
          </span>{" "}
          · <T v={term(project.domain)} />
        </p>
        <h3 className="h3">
          <Link href={`/projetos/${project.slug}/`}>
            <T v={project.title} />
          </Link>
        </h3>
        <p className="project-problem">
          <T v={project.summary} />
        </p>
        <ul className="project-points">
          {project.highlights.map((point, i) => (
            <li key={i}>
              <T v={point} />
            </li>
          ))}
        </ul>
        <Tags items={project.stack} />
        <div className="project-links">
          <Link className="text-link" href={`/projetos/${project.slug}/`}>
            <T v={{ pt: "Ler estudo de caso", en: "Read case study" }} /> →
          </Link>
          {project.repoUrl && (
            <a className="text-link" href={project.repoUrl} target="_blank" rel="noopener">
              <T v={{ pt: "Ver código", en: "View code" }} /> ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
