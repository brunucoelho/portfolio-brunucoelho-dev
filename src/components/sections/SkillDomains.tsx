import Link from "next/link";
import type { Experience, Project, SkillDomain } from "@/types/content";
import { plain, T } from "@/components/ui/T";
import { usesSkill } from "@/lib/filters";

/**
 * Hard skills por domínio, ligadas a onde foram aplicadas.
 * `detailed` lista empresas e projetos; sem ele, a tag leva aos projetos filtrados.
 */
export function SkillDomains({
  domains,
  projects,
  experiences,
  detailed = false,
}: {
  domains: SkillDomain[];
  projects: Project[];
  experiences: Experience[];
  detailed?: boolean;
}) {
  return (
    <div className="stack-grid">
      {domains.map((group, i) => (
        <div className="stack-group reveal" key={plain(group.domain)}>
          <p className="label stack-n">{String.fromCharCode(65 + i)}</p>
          <h3 className="h4">
            <T v={group.domain} />
          </h3>
          <p className="stack-desc">
            <T v={group.description} />
          </p>
          <ul className={detailed ? "skill-rows" : "tags"} role="list">
            {group.skills.map((skill) => {
              const inProjects = projects.filter((p) => usesSkill(p.stack, skill.match));
              const inJobs = experiences.filter((e) => usesSkill(e.skills, skill.match));
              const tagClass = skill.studying ? "tag tag-study" : "tag";
              const usedStack = inProjects[0]?.stack.find((s) => usesSkill([s], skill.match));

              return (
                <li key={plain(skill.name)}>
                  {!detailed && usedStack ? (
                    <Link className={`${tagClass} tag-link`} href={`/projetos/?stack=${encodeURIComponent(usedStack)}`}>
                      <T v={skill.name} />
                    </Link>
                  ) : (
                    <span className={tagClass}>
                      <T v={skill.name} />
                    </span>
                  )}
                  {detailed && (inJobs.length > 0 || inProjects.length > 0) && (
                    <span className="skill-where">
                      {inJobs.map((job) => (
                        <span key={job.company}>{job.company}</span>
                      ))}
                      {inProjects.map((p) => (
                        <Link className="text-link" key={p.slug} href={`/projetos/${p.slug}/`}>
                          <T v={p.title} />
                        </Link>
                      ))}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
