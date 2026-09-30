/* main.js — tema, navbar, menu mobile, scroll-spy, acordeão, reveal e CV */

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── TEMA ── (o valor inicial já foi aplicado no <head>) */
  const themeToggle = document.getElementById("themeToggle");
  const themeMeta = document.querySelectorAll('meta[name="theme-color"]');

  const syncThemeColor = (theme) => {
    const color = theme === "dark" ? "#0E1116" : "#F5F2E9";
    themeMeta.forEach((m) => m.setAttribute("content", color));
  };

  syncThemeColor(root.getAttribute("data-theme"));

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    syncThemeColor(next);
    try {
      localStorage.setItem("bc-theme", next);
    } catch (e) {}
  });

  // Enquanto o usuário não escolher, acompanha o sistema
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try {
      saved = localStorage.getItem("bc-theme");
    } catch (err) {}
    if (saved) return;
    const theme = e.matches ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    syncThemeColor(theme);
  });

  /* ── NAVBAR: vira pill flutuante ao rolar ── */
  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ── MENU MOBILE ── */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  const setMenu = (open) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  };

  menuBtn?.addEventListener("click", () => {
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });

  mobileMenu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuBtn.focus();
    }
  });

  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });

  /* ── SCROLL-SPY ── */
  const navLinks = document.querySelectorAll(".nav-links a");
  const spyTargets = [...navLinks]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          const active = a.getAttribute("href") === "#" + entry.target.id;
          a.classList.toggle("is-active", active);
          if (active) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  spyTargets.forEach((s) => spy.observe(s));

  /* ── ACORDEÃO (FAQ) ── */
  document.querySelectorAll(".acc-btn").forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("is-open", open);
    });
  });

  /* ── REVEAL AO ROLAR ── */
  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* ── CURRÍCULO ──
     Coloque os PDFs em /cv e troque data-ready para "true" no index.html */
  const cvLink = document.getElementById("cvLink");
  const updateCv = (lang) => {
    if (!cvLink || cvLink.dataset.ready !== "true") return;
    cvLink.href = lang === "en" ? cvLink.dataset.cvEn : cvLink.dataset.cvPt;
    cvLink.hidden = false;
  };
  updateCv(window.currentLang);
  document.addEventListener("langchange", (e) => updateCv(e.detail.lang));

  /* ── ANO NO RODAPÉ ── */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
