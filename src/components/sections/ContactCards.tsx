import type { Profile } from "@/types/content";
import { T } from "@/components/ui/T";

export function ContactCards({ links }: { links: Profile["links"] }) {
  return (
    <div className="cta-grid">
      <a className="cta-card cta-card-primary reveal" href={`mailto:${links.email}`}>
        <span className="bc-label">
          <T v={{ pt: "Tenho uma vaga · canal preferido", en: "I have a role · preferred channel" }} />
        </span>
        <span className="cta-title h3">
          <T v={{ pt: "Me mande um e-mail com a descrição da vaga.", en: "Send me an email with the job description." }} />
        </span>
        <span className="cta-value">
          {links.email}
          <span className="cta-arrow" aria-hidden="true">
            →
          </span>
        </span>
      </a>
      <a className="cta-card reveal" href={links.linkedin} target="_blank" rel="noopener">
        <span className="bc-label">
          <T v={{ pt: "Vamos conectar", en: "Let’s connect" }} />
        </span>
        <span className="cta-title h3">
          <T v={{ pt: "Trocar uma ideia sobre dados ou carreira.", en: "Chat about data or careers." }} />
        </span>
        <span className="cta-value">
          {links.linkedin.replace("https://", "")}
          <span className="cta-arrow" aria-hidden="true">
            ↗
          </span>
        </span>
      </a>
    </div>
  );
}
