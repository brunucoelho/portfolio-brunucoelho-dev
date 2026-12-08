import Link from "next/link";
import { BragEntry } from "@/components/sections/BragEntry";
import { ContactCards } from "@/components/sections/ContactCards";
import { ProjectFeature } from "@/components/sections/ProjectFeature";
import { SkillDomains } from "@/components/sections/SkillDomains";
import { SectionHead } from "@/components/ui/PageHead";
import { T } from "@/components/ui/T";
import { getBrag, getExperiences, getPlaybooks, getProfile, getProjects, getSkillDomains } from "@/lib/content";

const MARQUEE = ["SQL", "Python", "dbt", "Airflow", "BigQuery", "Snowflake", "Apache Spark", "Power BI", "ETL / ELT", "PostgreSQL", "MySQL", "Docker"];

export default function Home() {
  const profile = getProfile();
  const projects = getProjects();
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const latestBrag = getBrag()[0];
  const latestPlaybook = getPlaybooks()[0];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            {profile.availability.open && (
              <p className="status-badge">
                <span className="status-dot" aria-hidden="true" />
                <span>
                  <T v={profile.availability.label} />
                </span>
              </p>
            )}
            <p className="label hero-eyebrow">{profile.roles.join(" · ")}</p>
            <h1 className="display" id="hero-title">
              <T v={profile.headline} />
            </h1>
            <p className="hero-sub">
              <T v={profile.subheadline} />
            </p>
            <div className="hero-actions">
              <Link href="/projetos/" className="btn btn-primary">
                <T v={{ pt: "Ver projetos", en: "See projects" }} />
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link href="/sobre/" className="btn btn-secondary">
                <T v={{ pt: "Ver trajetória", en: "See experience" }} />
              </Link>
              <Link href="/contato/" className="btn btn-secondary">
                <T v={{ pt: "Falar comigo", en: "Get in touch" }} />
              </Link>
            </div>
            <ul className="hero-meta" role="list">
              <li>
                <span className="label-inline">Base</span> <T v={profile.location} />
              </li>
              <li>
                <span className="label-inline">
                  <T v={{ pt: "Hoje", en: "Now" }} />
                </span>{" "}
                <T v={profile.current} />
              </li>
            </ul>
          </div>

          <figure className="hero-figure">
            <div className="photo-frame">
              <img src="/images/photo1.png" alt={profile.photoAlt} width="1440" height="1440" fetchPriority="high" />
              <span className="photo-corner label" aria-hidden="true">
                BC—26
              </span>
            </div>
            <figcaption className="fig-caption">
              <span className="label">Fig. 01</span>
              <span>
                <T v={profile.photoCaption} />
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="marquee" aria-label="Tecnologias">
        <div className="marquee-track">
          {[false, true].map((copy) => (
            <ul className="marquee-list" role="list" aria-hidden={copy || undefined} key={String(copy)}>
              {MARQUEE.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="impact container" aria-label="Resumo de impacto">
        <ul className="stats" role="list">
          {profile.impact.map((item) => (
            <li className="stat" key={item.value}>
              <span className="stat-num">{item.value}</span>
              <span className="stat-cap">
                <T v={item.label} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="projetos-title">
        <div className="container">
          <SectionHead n="01" eyebrow={{ pt: "Projetos em destaque", en: "Featured projects" }} title={{ pt: "Prova antes de promessa.", en: "Proof before promises." }} id="projetos-title" />
          <div className="projects">
            {featured.map((project, i) => (
              <ProjectFeature project={project} index={i} total={featured.length} key={project.slug} />
            ))}
          </div>
          <p className="more">
            <Link className="text-link" href="/projetos/">
              <T v={{ pt: "Ver todos os projetos", en: "See all projects" }} /> →
            </Link>
          </p>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="stack-title">
        <div className="container">
          <SectionHead n="02" eyebrow="Stack" title={{ pt: "Da fonte à decisão.", en: "From source to decision." }} id="stack-title" />
          <SkillDomains domains={getSkillDomains()} projects={projects} experiences={getExperiences()} />
        </div>
      </section>

      {(latestBrag || latestPlaybook) && (
        <section className="section" aria-labelledby="lab-title">
          <div className="container">
            <SectionHead n="03" eyebrow={{ pt: "Bastidores", en: "Behind the scenes" }} title={{ pt: "Registro contínuo.", en: "An ongoing record." }} id="lab-title" />
            <div className="card-grid">
              {latestBrag?.entries.slice(0, 2).map((entry, i) => (
                <div className="card" key={i}>
                  <BragEntry entry={entry} />
                  <Link className="text-link" href="/brag/">
                    Brag document →
                  </Link>
                </div>
              ))}
              {latestPlaybook && (
                <div className="card">
                  <p className="label">Playbook · skills.md</p>
                  <h3 className="h4">{latestPlaybook.title}</h3>
                  <p>{latestPlaybook.description}</p>
                  <Link className="text-link" href={`/lab/skills/${latestPlaybook.slug}/`}>
                    <T v={{ pt: "Abrir", en: "Open" }} /> →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="section section-alt" aria-labelledby="contato-title">
        <div className="container">
          <header className="section-head">
            <h2 className="display contact-title" id="contato-title">
              <T v={{ pt: "Vamos conversar sobre *dados*?", en: "Shall we talk about *data*?" }} />
            </h2>
          </header>
          <ContactCards links={profile.links} />
        </div>
      </section>
    </>
  );
}
