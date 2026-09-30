/* i18n.js — PT-BR (padrão, lido do próprio HTML) e EN-US.
   O português é a fonte da verdade: fica escrito no index.html.
   Aqui ficam só as traduções em inglês, com as mesmas chaves de data-i18n. */

const en = {
  "meta.title": "Bruno Coelho — Backend Developer · Java & Spring Boot",
  "meta.description":
    "Bruno Coelho — Analytics Engineer moving into Java backend. Java, Spring Boot and SQL with a focus on APIs, data modeling and data quality.",

  "a11y.skip": "Skip to content",
  "a11y.nav": "Main",
  "a11y.lang": "Switch language to Portuguese",
  "a11y.theme": "Toggle light/dark theme",
  "a11y.menu": "Open menu",
  "a11y.marquee": "Technologies",

  "nav.projects": "Projects",
  "nav.about": "About",
  "nav.stack": "Stack",
  "nav.experience": "Experience",
  "nav.contact": "Contact",
  "nav.cv": "Résumé",

  "hero.status": "Open to opportunities",
  "hero.eyebrow": "Backend Developer · Java",
  "hero.title": "I build <em>Java</em> backends with a data engineer’s mindset.",
  "hero.sub":
    "Analytics Engineer moving into backend. Production-grade Java, Spring Boot and SQL — focused on APIs, data modeling and data quality.",
  "hero.cta.projects": "See projects",
  "hero.cta.contact": "Get in touch",
  "hero.meta.baseLabel": "Based in",
  "hero.meta.remote": "Remote",
  "hero.meta.nowLabel": "Now",
  "hero.meta.now": "Analytics Engineer @ Equatorial Energia",
  "hero.photoAlt": "Portrait of Bruno Coelho in a dark t-shirt, looking to the side",
  "hero.caption": "Bruno Coelho — trained in data, backend by choice.",

  "projects.eyebrow": "Projects",
  "projects.title": "Proof before promises.",
  "projects.lead":
    "Java projects focused on what holds a backend together: data access, transactions and versioned schemas. Each one links to the code on GitHub.",
  "projects.type.java": "Java · Backend",
  "projects.type.bridge": "Data + Engineering",
  "projects.type.data": "Data · Analytics",
  "projects.code": "View code",
  "projects.profile": "View on GitHub",

  "projects.p1.viz.column": "Column",
  "projects.p1.viz.block": "Block",
  "projects.p1.title": "Kanban Task Board with JDBC",
  "projects.p1.problem":
    "How do you move, block and cancel cards across columns without ever leaving the database in an inconsistent state?",
  "projects.p1.d1":
    "Four related entities — Board, Column, Card and Block — persisted with <code>PreparedStatement</code>, no ORM.",
  "projects.p1.d2":
    "Manual transaction control (<code>commit</code>/<code>rollback</code>) around every business rule.",
  "projects.p1.d3": "Schema versioned with Liquibase and MySQL running in Docker.",

  "projects.p2.viz.tx": "Transactions",
  "projects.p2.title": "Plain JDBC CRUD",
  "projects.p2.problem": "Understand what an ORM does under the hood before trusting one.",
  "projects.p2.d1":
    "Full CRUD for two related entities (Producer and Anime) using <code>PreparedStatement</code>.",
  "projects.p2.d2":
    "Hands-on with <code>RowSet</code>, <code>CallableStatement</code>, transactions and database metadata.",
  "projects.p2.d3": "MySQL in Docker, Maven build and logging with Log4j2.",

  "projects.p3.viz.s1": "Sales data",
  "projects.p3.viz.s2": "Python pipeline",
  "projects.p3.viz.s3": "Analytical tables",
  "projects.p3.viz.s4": "Java API · REST",
  "projects.p3.title": "Data Analytics API",
  "projects.p3.problem":
    "Deliver the output of a data pipeline to whoever needs it — through an API, not a spreadsheet.",
  "projects.p3.d1": "Python pipeline processing sales data.",
  "projects.p3.d2": "Java API exposing the analytical results for other systems to consume.",
  "projects.p3.d3": "Bridges both worlds in a single end-to-end solution.",

  "projects.p4.viz.rows": "records/day",
  "projects.p4.viz.time": "refresh time",
  "projects.p4.title": "Data Pipeline with Airflow",
  "projects.p4.problem": "Slow, manual data refreshes feeding day-to-day decisions.",
  "projects.p4.d1": "Automated pipeline processing more than 2 million records per day.",
  "projects.p4.d2": "Orchestrated with Airflow, with dbt transformations on BigQuery.",
  "projects.p4.d3": "Cut Power BI dashboard refresh time by 60%.",

  "method.eyebrow": "How I build",
  "method.title": "Engineering with a data person’s discipline.",
  "method.c1.title": "Understand the layer before the abstraction",
  "method.c1.text":
    "Before JPA, I studied plain JDBC: connections, transactions and <code>PreparedStatement</code>. I know what the ORM generates under the hood — and when it gets in the way.",
  "method.c2.title": "Model first, code second",
  "method.c2.text":
    "Years of data modeling taught me to start from the schema: entities, relationships and integrity. The code comes after — and the schema is versioned.",
  "method.c3.title": "Documentation and traceability",
  "method.c3.text":
    "I’ve written SOPs, standards and metric documentation. In code, that becomes a clear README, recorded decisions and logs that actually help.",

  "about.eyebrow": "About",
  "about.title": "I’m not starting from scratch. I’m changing layers.",
  "about.p1":
    "I started out in civil engineering, where automating spreadsheets and dashboards became my favorite shortcut. Moving into data was a small step: I modeled databases, built pipelines and turned numbers into decisions for the leadership of a power distribution company.",
  "about.p2":
    "Along the way, I noticed that the data problems costing the most time were born in the systems that produced the data. That’s why I’m deliberately moving into backend: with Java and Spring Boot, I want to build those systems right from the source — with the same focus on clarity, integrity and impact I’ve always brought to data.",
  "about.facts.eduLabel": "Education",
  "about.facts.edu":
    "B.S. in Science &amp; Technology and B.S. in Civil Engineering (UFMA) · MBA in Software Engineering (USP/Esalq, in progress)",
  "about.facts.baseLabel": "Based in",
  "about.facts.base": "Goiânia, Brazil — open to remote",
  "about.facts.focusLabel": "Current focus",
  "about.facts.focus": "Java, Spring Boot, REST APIs and relational modeling",
  "about.stat1": "first dashboards and automations, back in civil engineering",
  "about.stat2": "companies — from construction and mining to energy",
  "about.stat3": "degrees: two bachelor’s and an MBA in Software Engineering",

  "stack.eyebrow": "Stack",
  "stack.title": "What I use — and what I’m learning.",
  "stack.legend.used": "used in projects / at work",
  "stack.legend.study": "currently learning",
  "stack.backend.desc": "The Java ecosystem, from data access to the API.",
  "stack.data.title": "Data",
  "stack.data.desc": "Where I have the most mileage: modeling, SQL and pipelines.",
  "stack.infra.title": "Infra &amp; tooling",
  "stack.infra.desc": "What gets the code running and the team moving.",
  "stack.tag.oop": "OOP · Streams",
  "stack.tag.rest": "REST APIs",
  "stack.tag.sql": "Advanced SQL",
  "stack.tag.modeling": "Data modeling",

  "exp.eyebrow": "Experience",
  "exp.title": "From construction sites to the backend.",
  "exp.present": "Present",
  "exp.e1.role": "Analytics Engineer",
  "exp.e1.b1":
    "Led internal analytics projects using Scrum, coordinating deliveries between business and data teams.",
  "exp.e1.b2":
    "Built dashboards and strategic reports for senior leadership, turning complex data into actionable metrics.",
  "exp.e1.b3":
    "Mapped and redesigned workflows (RACI, SIPOC), raising the data maturity of business units.",
  "exp.e1.b4":
    "Structured SOPs, standards and metric documentation, keeping indicators consistent and traceable.",
  "exp.e2.role": "Data Analyst (Mid-level)",
  "exp.e2.b1":
    "Modeled and implemented databases, data collection flows and the integration of primary and secondary sources.",
  "exp.e2.b2":
    "Applied statistical methods to produce progress reports and predictive analyses for decision support.",
  "exp.e2.b3":
    "Extracted and maintained data from TOTVS RM, ensuring business data integrity in a legacy system.",
  "exp.e3.role": "Software Development Intern",
  "exp.e3.b1":
    "Developed RESTful APIs and business-aligned systems, with a focus on testable, scalable code.",
  "exp.e3.b2":
    "Worked in a Scrum team (Planning, Daily, Review) with predictable deliveries and stakeholder alignment.",
  "exp.e3.b3":
    "Automated EHS governance with Power BI, Power Apps, Infield, Forms and SharePoint, reducing manual work across several areas.",
  "exp.e4.role": "Civil Engineer",
  "exp.e4.b1": "Automated manual processes and maintained control dashboards with Power Query and Power BI.",
  "exp.e4.b2":
    "Tracked scope and document control, flagging non-conformities to prevent rework and extra costs.",
  "exp.e4.b3": "Prepared budgets and quantity surveys to plan the construction project portfolio.",

  "edu.title": "Education",
  "edu.ongoing": "In progress · 2027",
  "edu.e1.title": "MBA in Software Engineering",
  "edu.e2.title": "B.S. in Civil Engineering",
  "edu.e3.title": "B.S. in Science and Technology",
  "edu.ufma": "UFMA — Federal University of Maranhão",

  "faq.title": "Questions recruiters usually ask.",
  "faq.lead": "Straight answers — no fluff.",
  "faq.q1": "Why move from data to backend?",
  "faq.a1":
    "Because the data problems that cost me the most time were born in the systems that produced the data: fragile schemas, integrations without contracts, business rules scattered everywhere. I want to build those systems right from the source — and Java with Spring Boot is the ecosystem I chose to do it in.",
  "faq.q2": "Do you have production Java experience?",
  "faq.a2":
    "My first professional software development experience was my internship at Alcoa, building RESTful APIs in a Scrum team. Since then I’ve been studying Java in a structured way — the projects above show JDBC, transactions and versioned schemas — and I’m moving on to Spring Boot. I won’t claim years of backend experience I don’t have: I’ll show what the projects prove.",
  "faq.q3": "What does your data background bring to a backend team?",
  "faq.a3":
    "Modeling, real SQL and business context. I can design a schema that supports reporting without hacks, write queries that don’t bring the database down, and ask who will consume a piece of data before exposing an endpoint.",
  "faq.q4": "What is your English level?",
  "faq.a4":
    "I read technical documentation and content in English every day. My spoken English is improving through continuous study — the English version of this site is part of that process.",
  "faq.q5": "Do you work remotely?",
  "faq.a5":
    "Yes. I live in Goiânia, Brazil, and I’m open to remote and hybrid roles. Relocation can be discussed depending on the opportunity.",

  "contact.eyebrow": "Contact",
  "contact.title": "Shall we build something <em>together</em>?",
  "contact.c1.label": "I have a role",
  "contact.c1.title": "Send me an email with the job description.",
  "contact.c2.label": "Let’s connect",
  "contact.c2.title": "Chat about Java, data or careers.",

  "footer.note": "Handmade with HTML, CSS and JS — no frameworks.",
  "footer.top": "Back to top ↑",
};

/* ── Motor ── */
const I18N_ATTRS = [
  ["data-i18n", "innerHTML"],
  ["data-i18n-aria", "aria-label"],
  ["data-i18n-alt", "alt"],
];

const ptCache = new Map();

function cachePortuguese() {
  I18N_ATTRS.forEach(([attr, target]) => {
    document.querySelectorAll(`[${attr}]`).forEach((el) => {
      const key = el.getAttribute(attr);
      if (ptCache.has(key)) return;
      ptCache.set(key, target === "innerHTML" ? el.innerHTML.trim() : el.getAttribute(target));
    });
  });
  ptCache.set("meta.title", document.title);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) ptCache.set("meta.description", desc.getAttribute("content"));
}

function t(key, lang) {
  return lang === "en" ? en[key] ?? ptCache.get(key) : ptCache.get(key);
}

function applyTranslations(lang) {
  I18N_ATTRS.forEach(([attr, target]) => {
    document.querySelectorAll(`[${attr}]`).forEach((el) => {
      const text = t(el.getAttribute(attr), lang);
      if (text == null) return;
      if (target === "innerHTML") el.innerHTML = text;
      else el.setAttribute(target, text);
    });
  });

  document.documentElement.lang = lang === "en" ? "en-US" : "pt-BR";
  document.title = t("meta.title", lang);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t("meta.description", lang));

  document.querySelectorAll("[data-lang-opt]").forEach((el) => {
    el.classList.toggle("is-current", el.dataset.langOpt === lang);
  });

  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

function detectLang() {
  const param = new URLSearchParams(location.search).get("lang");
  if (param === "en" || param === "pt") return param;
  try {
    const saved = localStorage.getItem("bc-lang");
    if (saved === "en" || saved === "pt") return saved;
  } catch (e) {}
  return (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
}

window.currentLang = "pt";

document.addEventListener("DOMContentLoaded", () => {
  cachePortuguese();
  window.currentLang = detectLang();
  applyTranslations(window.currentLang);

  const btn = document.getElementById("langToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    window.currentLang = window.currentLang === "pt" ? "en" : "pt";
    try {
      localStorage.setItem("bc-lang", window.currentLang);
    } catch (e) {}
    applyTranslations(window.currentLang);
  });
});
