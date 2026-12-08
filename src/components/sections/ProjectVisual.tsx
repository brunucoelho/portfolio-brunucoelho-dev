import { Fragment } from "react";
import type { Project } from "@/types/content";
import { plain, T } from "@/components/ui/T";

/** Diagramas decorativos dos projetos, descritos no frontmatter (`visual`). */
export function ProjectVisual({ project }: { project: Project }) {
  const v = project.visual;
  return (
    <div className="project-visual" aria-hidden="true">
      <div className="viz-head">
        <span className="label">{project.repoName}</span>
        <span className="label viz-fig">{project.domain}</span>
      </div>

      {v.type === "dag" && (
        <>
          <div className="dag">
            {v.nodes.map((node, i) => (
              <Fragment key={node}>
                {i > 0 && <span className="dag-edge" />}
                <span className={i === v.nodes.length - 1 ? "dag-node dag-node-accent" : "dag-node"}>{node}</span>
              </Fragment>
            ))}
          </div>
          <div className="viz-stats">
            {v.stats.map((stat) => (
              <div key={stat.value}>
                <span className="viz-stat-num">{stat.value}</span>
                <span className="label">
                  <T v={stat.label} />
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      {v.type === "flow" && (
        <ol className="flow">
          {v.steps.map((step, i) => (
            <li className={i === v.steps.length - 1 ? "flow-step flow-step-accent" : "flow-step"} key={step.key}>
              <span className="flow-k">{step.key}</span>
              <span>
                <T v={step.label} />
              </span>
            </li>
          ))}
        </ol>
      )}

      {v.type === "er" && (
        <>
          <div className="er">
            {v.nodes.map((node, i) => (
              <Fragment key={plain(node)}>
                {i > 0 && (
                  <div className="er-edge">
                    <span>1 : N</span>
                  </div>
                )}
                <div className={i === v.highlight ? "er-node er-node-accent" : "er-node"}>
                  <span className="er-name">
                    <T v={node} />
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
          <div className="viz-foot">
            {v.foot.map((step, i) => (
              <Fragment key={step}>
                {i > 0 && <span className="viz-arrow">→</span>}
                <span className={i === v.foot.length - 1 ? "viz-pill viz-pill-accent" : "viz-pill"}>{step}</span>
              </Fragment>
            ))}
          </div>
        </>
      )}

      {v.type === "check" && (
        <pre className="viz-code">
          <code>
            <span className="c-k">{v.title}</span>
            {"\n"}
            <span className="c-dim">────────────────────────────</span>
            {v.items.map((item) => (
              <Fragment key={plain(item)}>
                {"\n"}
                <span className="c-ok">✓</span> <T v={item} />
              </Fragment>
            ))}
          </code>
        </pre>
      )}
    </div>
  );
}
