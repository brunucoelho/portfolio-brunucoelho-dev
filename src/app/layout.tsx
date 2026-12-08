import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Reveal } from "@/components/layout/Reveal";
import { T } from "@/components/ui/T";
import { getProfile } from "@/lib/content";
import "./variables.css";
import "./style.css";
import "./pages.css";

const profile = getProfile();

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: profile.seoTitle, template: `%s · ${profile.name}` },
  description: profile.seoDescription,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: profile.seoTitle,
    description: profile.seoDescription,
    images: ["/images/photo1.png"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F2E9" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1116" },
  ],
};

/* Tema e idioma antes do primeiro paint: evita flash do estado errado. */
const BOOT = `(function () {
  var d = document.documentElement;
  d.classList.add("js");
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var t = get("bc-theme");
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  d.setAttribute("data-theme", t);
  var l = new URLSearchParams(location.search).get("lang") || get("bc-lang") || ((navigator.language || "pt").toLowerCase().indexOf("pt") === 0 ? "pt" : "en");
  if (l === "en") { d.dataset.lang = "en"; d.lang = "en-US"; }
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@600;700&family=Funnel+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="topo">
        <a className="skip-link" href="#conteudo">
          <T v={{ pt: "Pular para o conteúdo", en: "Skip to content" }} />
        </a>
        <Header cv={profile.cv} />
        <main id="conteudo">{children}</main>
        <Footer profile={profile} />
        <Reveal />
      </body>
    </html>
  );
}
