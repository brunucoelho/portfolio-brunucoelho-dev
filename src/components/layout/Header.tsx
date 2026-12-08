"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Localized, Profile } from "@/types/content";
import { T } from "@/components/ui/T";

type NavItem = { href: string; label: Localized };

/* Duas camadas: núcleo profissional | acervo vivo */
const CORE: NavItem[] = [
  { href: "/projetos/", label: { pt: "Projetos", en: "Projects" } },
  { href: "/sobre/", label: { pt: "Sobre", en: "About" } },
];
const LAB: NavItem[] = [
  { href: "/lab/", label: "Lab" },
  { href: "/brag/", label: "Brag" },
];
const CONTACT: NavItem = { href: "/contato/", label: { pt: "Contato", en: "Contact" } };

export function Header({ cv }: { cv: Profile["cv"] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"pt" | "en">("pt");

  useEffect(() => {
    setLang(document.documentElement.dataset.lang === "en" ? "en" : "pt");
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const save = (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
    } catch {}
  };

  const toggleLang = () => {
    const next = lang === "pt" ? "en" : "pt";
    setLang(next);
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next === "en" ? "en-US" : "pt-BR";
    save("bc-lang", next);
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    save("bc-theme", next);
  };

  const active = (href: string) => pathname.startsWith(href);
  const link = ({ href, label }: NavItem) => (
    <Link href={href} className={active(href) ? "is-active" : undefined} aria-current={active(href) ? "page" : undefined}>
      <T v={label} />
    </Link>
  );

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <nav className="nav container" aria-label="Principal">
        <Link href="/" className="nav-logo" aria-label="Bruno Coelho — início" onClick={() => setOpen(false)}>
          <span className="nav-logo-mark" aria-hidden="true">
            ~/
          </span>
          bruno.coelho
        </Link>

        <ul className="nav-links">
          {CORE.map((item) => (
            <li key={item.href}>{link(item)}</li>
          ))}
          <li className="nav-sep" aria-hidden="true" />
          {LAB.map((item) => (
            <li key={item.href}>{link(item)}</li>
          ))}
        </ul>

        <div className="nav-controls">
          <button
            type="button"
            className="icon-btn lang-toggle"
            onClick={toggleLang}
            aria-label={lang === "pt" ? "Mudar idioma para inglês" : "Switch language to Portuguese"}
          >
            <span className={lang === "pt" ? "is-current" : undefined} data-lang-opt="">
              PT
            </span>
            <span className="lang-sep" aria-hidden="true">
              /
            </span>
            <span className={lang === "en" ? "is-current" : undefined} data-lang-opt="">
              EN
            </span>
          </button>
          <button type="button" className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Alternar tema claro/escuro">
            <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
            </svg>
            <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />
            </svg>
          </button>
          {cv.ready && (
            <a className="btn btn-secondary btn-sm nav-cv" href={lang === "en" ? cv.en : cv.pt} target="_blank" rel="noopener">
              <T v={{ pt: "Currículo", en: "Résumé" }} />
            </a>
          )}
          <Link href={CONTACT.href} className="btn btn-primary btn-sm nav-cta">
            <T v={CONTACT.label} />
          </Link>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="mobileMenu"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className="mobile-menu" id="mobileMenu" hidden={!open}>
        <ul>
          {[...CORE, CONTACT, ...LAB].map((item, i) => (
            <li key={item.href}>
              <Link href={item.href} onClick={() => setOpen(false)}>
                <span className="mm-num">0{i + 1}</span>
                <span>
                  <T v={item.label} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mobile-menu-foot label">brunucoelho.dev</p>
      </div>
    </header>
  );
}
