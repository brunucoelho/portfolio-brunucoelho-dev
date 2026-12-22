import Link from "next/link";
import type { ReactNode } from "react";
import type { Profile } from "@/types/content";
import { T } from "@/components/ui/T";

/* Ícones de traço, 24×24, herdam a cor do link (currentColor). */
const icons: Record<"email" | "linkedin" | "github" | "instagram", ReactNode> = {
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 10.5V16M8 7.75v.01M12 16v-5.5M12 13a2.5 2.5 0 0 1 5 0v3" />
    </>
  ),
  github: (
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5v.01" />
    </>
  ),
};

export function Footer({ profile }: { profile: Profile }) {
  const { links } = profile;
  const social = [
    { key: "email", label: "E-mail", href: `mailto:${links.email}`, external: false },
    { key: "linkedin", label: "LinkedIn", href: links.linkedin, external: true },
    { key: "github", label: "GitHub", href: links.github, external: true },
    { key: "instagram", label: "Instagram", href: links.instagram, external: true },
  ] as const;

  return (
    <footer className="bc-footer">
      <div className="bc-footer__row container">
        <div className="bc-footer__intro">
          <p className="bc-footer__brand">brunucoelho.dev</p>
          <p className="bc-footer__note">
            <T v={profile.availability.label} /> · © {new Date().getFullYear()}
          </p>
        </div>

        <ul className="bc-footer__social" role="list">
          {social.map(
            (s) =>
              s.href && (
                <li key={s.key}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    title={s.label}
                    {...(s.external ? { target: "_blank", rel: "noopener" } : {})}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {icons[s.key]}
                    </svg>
                  </a>
                </li>
              ),
          )}
        </ul>

        <ul className="bc-footer__links" role="list">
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
          <li>
            <a href="#topo">
              <T v={{ pt: "Topo ↑", en: "Top ↑" }} />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
