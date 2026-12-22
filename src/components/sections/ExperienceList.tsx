import type { Experience } from "@/types/content";
import { T } from "@/components/ui/T";

/** Resumo da trajetória em réguas. Os detalhes ficam em /sobre/. */
export function ExperienceList({ experiences }: { experiences: Experience[] }) {
  return (
    <ul className="bc-rules bc-rules--period" role="list">
      {experiences.map((job) => (
        <li key={job.startDate}>
          <div>
            <h3 className="bc-rules__title">
              <T v={job.role} /> · {job.company}
            </h3>
            <p className="bc-rules__text">
              <T v={job.summary} />
            </p>
          </div>
          <p className="bc-rules__date">
            <T v={job.period} />
          </p>
        </li>
      ))}
    </ul>
  );
}
