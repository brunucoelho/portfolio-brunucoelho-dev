"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Localized, Profile } from "@/types/content";
import { T } from "@/components/ui/T";

type NavItem = { href: string; label: Localized };

const LINKS: NavItem[] = [
  { href: "/projetos/", label: { pt: "Projetos", en: "Projects" } },
  { href: "/sobre/", label: { pt: "Sobre", en: "About" } },
  { href: "/lab/", label: "Lab" },
  { href: "/brag/", label: "Brag" },
];
const CONTACT: NavItem = { href: "/contato/", label: { pt: "Contato", en: "Contact" } };

export function Header({ cv }: { cv: Profile["cv"] }) {
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"pt" | "en">("pt");

  useEffect(() => {
    setLang(document.documentElement.dataset.lang === "en" ? "en" : "pt");
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Menu aberto: o resto da página sai do foco e da rolagem
  useEffect(() => {
    if (!open) return;
    const page = document.querySelectorAll<HTMLElement>("#conteudo, .bc-footer");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };
    page.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      page.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const toggleLang = () => {
    const next = lang === "pt" ? "en" : "pt";
    setLang(next);
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next === "en" ? "en-US" : "pt-BR";
    try {
      localStorage.setItem("bc-lang", next);
    } catch {}
  };

  const link = ({ href, label }: NavItem) => (
    <Link href={href} aria-current={pathname.startsWith(href) ? "page" : undefined} onClick={() => setOpen(false)}>
      <T v={label} />
    </Link>
  );

  return (
    <header className={["bc-nav", scrolled && "is-scrolled", open && "is-open"].filter(Boolean).join(" ")}>
      <nav className="bc-nav__bar container" aria-label={lang === "en" ? "Main" : "Principal"}>
        <Link href="/" className="bc-nav__brand" onClick={() => setOpen(false)}>
          brunucoelho.dev
        </Link>

        <ul className="bc-nav__links" role="list">
          {LINKS.map((item) => (
            <li key={item.href}>{link(item)}</li>
          ))}
        </ul>

        <div className="bc-nav__controls">
          <button
            type="button"
            className="bc-nav__lang"
            onClick={toggleLang}
            aria-label={lang === "pt" ? "PT / EN: mudar idioma para inglês" : "PT / EN: switch language to Portuguese"}
          >
            <span className={lang === "pt" ? "is-current" : undefined}>PT</span>
            <span aria-hidden="true">/</span>
            <span className={lang === "en" ? "is-current" : undefined}>EN</span>
          </button>
          {cv.ready && (
            <a className="bc-btn bc-btn--secondary bc-nav__cv" href={lang === "en" ? cv.en : cv.pt} target="_blank" rel="noopener">
              <T v={{ pt: "Currículo", en: "Résumé" }} />
            </a>
          )}
          <Link href={CONTACT.href} className="bc-btn bc-btn--outline bc-nav__cta" onClick={() => setOpen(false)}>
            <T v={CONTACT.label} />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="bc-nav__toggle"
            aria-expanded={open}
            aria-controls="mobileMenu"
            onClick={() => setOpen((v) => !v)}
          >
            <T v={open ? { pt: "Fechar", en: "Close" } : "Menu"} />
          </button>
        </div>
      </nav>

      <div className="bc-nav__menu" id="mobileMenu" hidden={!open}>
        <ul role="list">
          {[...LINKS, CONTACT].map((item) => (
            <li key={item.href}>{link(item)}</li>
          ))}
        </ul>
      </div>
    </header>
  );
}
