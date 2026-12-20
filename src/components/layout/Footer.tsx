import Link from "next/link";
import type { Profile } from "@/types/content";
import { T } from "@/components/ui/T";

export function Footer({ profile }: { profile: Profile }) {
  const { links } = profile;
  return (
    <footer className="bc-footer">
      <div className="bc-footer__grid container">
        <div className="bc-footer__intro">
          <p className="bc-footer__brand">brunucoelho.dev</p>
          <p>
            <T v={profile.availability.label} />.
          </p>
        </div>
        <div className="bc-footer__col">
          <p className="bc-label bc-label--on-dark">Site</p>
          <ul role="list">
            <li>
              <Link href="/projetos/">
                <T v={{ pt: "Projetos", en: "Projects" }} />
              </Link>
            </li>
            <li>
              <Link href="/sobre/">
                <T v={{ pt: "Sobre", en: "About" }} />
              </Link>
            </li>
            <li>
              <Link href="/lab/">Lab</Link>
            </li>
            <li>
              <Link href="/brag/">Brag</Link>
            </li>
          </ul>
        </div>
        <div className="bc-footer__col">
          <p className="bc-label bc-label--on-dark">
            <T v={{ pt: "Contato", en: "Contact" }} />
          </p>
          <ul role="list">
            <li><a href={`mailto:${links.email}`}>E-mail</a></li>
            <li><a href={links.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a></li>
            <li><a href={links.github} target="_blank" rel="noopener">GitHub ↗</a></li>
            {links.instagram && <li><a href={links.instagram} target="_blank" rel="noopener">Instagram ↗</a></li>}
          </ul>
        </div>
      </div>
      <div className="container">
        <div className="bc-footer__base">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#topo">
            <T v={{ pt: "Voltar ao topo ↑", en: "Back to top ↑" }} />
          </a>
        </div>
      </div>
    </footer>
  );
}
