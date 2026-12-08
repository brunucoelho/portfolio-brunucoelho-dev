import Link from "next/link";
import type { Profile } from "@/types/content";
import { T } from "@/components/ui/T";

export function Footer({ profile }: { profile: Profile }) {
  const { links } = profile;
  return (
    <footer className="site-footer">
      <div className="container footer-cta">
        <p className="h3">
          <T v={profile.availability.label} />.
        </p>
        <Link href="/contato/" className="btn btn-primary">
          <T v={{ pt: "Falar comigo", en: "Get in touch" }} />
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
      <div className="container footer-grid">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-note">{profile.roles.join(" · ")}</p>
        </div>
        <ul className="footer-links" role="list">
          <li><a className="text-link" href={links.github} target="_blank" rel="noopener">GitHub ↗</a></li>
          <li><a className="text-link" href={links.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a></li>
          {links.instagram && <li><a className="text-link" href={links.instagram} target="_blank" rel="noopener">Instagram ↗</a></li>}
          <li><a className="text-link" href={`mailto:${links.email}`}>E-mail</a></li>
        </ul>
        <p className="footer-copy label">© {new Date().getFullYear()} · brunucoelho.dev</p>
        <a className="footer-top label" href="#topo">
          <T v={{ pt: "Voltar ao topo ↑", en: "Back to top ↑" }} />
        </a>
      </div>
    </footer>
  );
}
