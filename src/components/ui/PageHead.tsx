import type { Localized } from "@/types/content";
import { T } from "./T";

export function PageHead({ eyebrow, title, lead }: { eyebrow: Localized; title: Localized; lead?: Localized }) {
  return (
    <header className="page-head container">
      <p className="bc-label">
        <T v={eyebrow} />
      </p>
      <h1 className="display page-title">
        <T v={title} />
      </h1>
      {lead && (
        <p className="section-lead">
          <T v={lead} />
        </p>
      )}
    </header>
  );
}

export function SectionHead({ n, eyebrow, title, id }: { n?: string; eyebrow: Localized; title: Localized; id?: string }) {
  return (
    <header className="section-head">
      <p className="bc-label eyebrow">
        {n && (
          <>
            <span>{n}</span> —{" "}
          </>
        )}
        <span>
          <T v={eyebrow} />
        </span>
      </p>
      <h2 className="h2" id={id}>
        <T v={title} />
      </h2>
    </header>
  );
}
