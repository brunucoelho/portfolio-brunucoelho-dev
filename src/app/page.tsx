import Link from "next/link";
import { ExperienceList } from "@/components/sections/ExperienceList";
import { ProjectFeature } from "@/components/sections/ProjectFeature";
import { SkillDomains } from "@/components/sections/SkillDomains";
import { SectionHead } from "@/components/ui/PageHead";
import { T } from "@/components/ui/T";
import { getExperiences, getProfile, getProjects, getSkillDomains } from "@/lib/content";

const TECH = ["SQL", "Python", "dbt", "Snowflake", "Microsoft Fabric", "Power BI", "Power Automate", "ETL / ELT", "Git", "GitLab", "MySQL", "Docker"];

export default function Home() {
  const profile = getProfile();
  const projects = getProjects();
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const experiences = getExperiences();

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
            <p className="bc-label hero-eyebrow">{profile.roles.join(" · ")}</p>
            <h1 className="display" id="hero-title">
              <T v={profile.headline} />
            </h1>
            <p className="hero-sub">
              <T v={profile.subheadline} />
            </p>
            <div className="hero-actions">
              <Link href="/projetos/" className="bc-btn bc-btn--primary">
                <T v={{ pt: "Ver projetos", en: "See projects" }} />
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link href="/contato/" className="bc-btn bc-btn--secondary">
                <T v={{ pt: "Falar comigo", en: "Get in touch" }} />
              </Link>
            </div>
            <ul className="hero-meta" role="list">
              <li>
                <span className="bc-label label-inline">Base</span> <T v={profile.location} />
              </li>
              <li>
                <span className="bc-label label-inline">
                  <T v={{ pt: "Hoje", en: "Now" }} />
                </span>{" "}
                <T v={profile.current} />
              </li>
            </ul>
          </div>

          <figure className="hero-figure">
            <div className="bc-media photo-frame">
              <img src="/images/photo1.png" alt={profile.photoAlt} width="1440" height="1440" fetchPriority="high" />
            </div>
            <figcaption className="fig-caption">
              <span className="bc-label">Fig. 01</span>
              <span>
                <T v={profile.photoCaption} />
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="tech container" aria-labelledby="tech-title">
        <h2 className="bc-label" id="tech-title">
          <T v={{ pt: "Tecnologias", en: "Technologies" }} />
        </h2>
        <ul className="tech-list" role="list">
          {TECH.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>

      <section className="impact container" aria-labelledby="impacto-title">
        <h2 className="sr-only" id="impacto-title">
          <T v={{ pt: "Resumo de impacto", en: "Impact summary" }} />
        </h2>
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
          <SkillDomains domains={getSkillDomains()} projects={projects} experiences={experiences} />
        </div>
      </section>

      <section className="section" aria-labelledby="exp-title">
        <div className="container">
          <SectionHead n="03" eyebrow={{ pt: "Experiência", en: "Experience" }} title={{ pt: "Por onde passei.", en: "Where I’ve worked." }} id="exp-title" />
          <ExperienceList experiences={experiences} />
          <p className="more">
            <Link className="text-link" href="/sobre/">
              <T v={{ pt: "Ver trajetória completa", en: "See full background" }} /> →
            </Link>
          </p>
        </div>
      </section>

      <section className="bc-band bc-band--navy bc-band--full" aria-labelledby="contato-title">
        <div className="container">
          <p className="bc-label bc-label--accent">
            <T v={{ pt: "Contato", en: "Contact" }} />
          </p>
          <h2 className="h2 bc-band__title" id="contato-title">
            <T v={{ pt: "Vamos conversar sobre *dados*?", en: "Shall we talk about *data*?" }} />
          </h2>
          <p className="bc-band__text">
            <T v={profile.availability.detail} />
          </p>
          <div className="hero-actions">
            <a className="bc-btn bc-btn--primary bc-btn--on-dark" href={`mailto:${profile.links.email}`}>
              <T v={{ pt: "Enviar e-mail", en: "Send an email" }} />
            </a>
            <a className="bc-btn bc-btn--secondary bc-btn--on-dark" href={profile.links.linkedin} target="_blank" rel="noopener">
              <T v={{ pt: "Conectar no LinkedIn", en: "Connect on LinkedIn" }} /> ↗
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
