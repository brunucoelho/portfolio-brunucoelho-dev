import type { Experience } from "@/types/content";
import { Tags } from "@/components/ui/Tags";
import { T } from "@/components/ui/T";

export function Timeline({ experiences }: { experiences: Experience[] }) {
  return (
    <ol className="timeline" role="list">
      {experiences.map((job) => (
        <li className={job.endDate === "Atual" ? "tl-item tl-current reveal" : "tl-item reveal"} key={job.startDate}>
          <p className="bc-label tl-period">
            <T v={job.period} />
          </p>
          <h3 className="h4 tl-role">
            <T v={job.role} />
          </h3>
          <p className="tl-company">
            {job.company} · {job.location}
          </p>
          <p className="tl-summary">
            <T v={job.summary} />
          </p>
          <ul className="tl-points">
            {job.highlights.map((point, i) => (
              <li key={i}>
                <T v={point} />
              </li>
            ))}
          </ul>
          <Tags items={job.skills} small />
        </li>
      ))}
    </ol>
  );
}
