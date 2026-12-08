import type { Metadata } from "next";
import Link from "next/link";
import { SkillDomains } from "@/components/sections/SkillDomains";
import { Timeline } from "@/components/sections/Timeline";
import { PageHead, SectionHead } from "@/components/ui/PageHead";
import { plain, T } from "@/components/ui/T";
import { getCertifications, getEducation, getExperiences, getMethod, getProfile, getProjects, getSkillDomains } from "@/lib/content";

export const metadata: Metadata = { title: "Sobre", description: "Trajetória, experiência em dados, hard skills e formação." };

export default function About() {
  const profile = getProfile();
  const experiences = getExperiences();
  const certifications = getCertifications();
  const featured = certifications.filter((c) => c.featured);
  const others = certifications.filter((c) => !c.featured);

  return (
    <>
      <PageHead
        eyebrow={{ pt: "Sobre", en: "About" }}
        title={{ pt: "Do canteiro de obras aos *dados*.", en: "From construction sites to *data*." }}
      />

      <div className="container about-grid">
        <div className="about-text">
          {profile.bio.map((paragraph, i) => (
            <p className={i === 0 ? "body-lg" : undefined} key={i}>
              <T v={paragraph} />
            </p>
          ))}
          <dl className="facts">
            {profile.facts.map((fact) => (
              <div className="fact" key={plain(fact.label)}>
                <dt className="label">
                  <T v={fact.label} />
                </dt>
                <dd>
                  <T v={fact.value} />
                </dd>
              </div>
            ))}
          </dl>
          <p>
            <Link className="text-link" href="/brag/">
              <T v={{ pt: "Ver entregas e impacto no brag document", en: "See deliveries and impact in the brag document" }} /> →
            </Link>
          </p>
        </div>

        <div className="about-side">
          <figure className="code-block">
            <figcaption className="code-file">
              <span className="code-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="label">dim_profile.sql</span>
            </figcaption>
            <pre>
              <code>
                <span className="c-k">select</span>
                {"\n    "}
                <span className="c-s">&apos;{profile.name}&apos;</span> <span className="c-k">as</span> name,
                {"\n    "}
                <span className="c-s">&apos;Goiânia, BR&apos;</span> <span className="c-k">as</span> base,
                {"\n    "}
                <span className="c-s">&apos;SQL · Python · dbt&apos;</span> <span className="c-k">as</span> stack,
                {"\n    "}
                <span className="c-t">{String(profile.availability.open)}</span> <span className="c-k">as</span> open_to_work
              </code>
            </pre>
          </figure>
        </div>
      </div>

      <section className="section" aria-labelledby="exp-title">
        <div className="container">
          <SectionHead n="01" eyebrow={{ pt: "Experiência", en: "Experience" }} title={{ pt: "Onde já gerei impacto.", en: "Where I’ve made an impact." }} id="exp-title" />
          <div className="exp-layout">
            <Timeline experiences={experiences} />
            <aside className="edu reveal" aria-labelledby="edu-title">
              <p className="label" id="edu-title">
                <T v={{ pt: "Formação", en: "Education" }} />
              </p>
              <ul className="edu-list" role="list">
                {getEducation().map((item) => (
                  <li className="edu-item" key={plain(item.title)}>
                    <span className={item.ongoing ? "edu-status edu-status-ongoing label" : "edu-status label"}>
                      <T v={item.status} />
                    </span>
                    <h3 className="edu-name">
                      <T v={item.title} />
                    </h3>
                    <p className="edu-school">
                      <T v={item.school} />
                    </p>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {certifications.length > 0 && (
        <section className="section" aria-labelledby="cert-title">
          <div className="container">
            <SectionHead eyebrow={{ pt: "Certificações", en: "Certifications" }} title={{ pt: "Credenciais.", en: "Credentials." }} id="cert-title" />
            <div className="card-grid">
              {featured.map((cert) => (
                <div className="card" key={cert.title}>
                  <p className="label">
                    {cert.category} · {cert.date.slice(0, 4)}
                    {cert.draft && <span className="draft">rascunho</span>}
                  </p>
                  <h3 className="h4">{cert.title}</h3>
                  <p>{cert.issuer}</p>
                  {cert.credentialUrl && (
                    <a className="text-link" href={cert.credentialUrl} target="_blank" rel="noopener">
                      <T v={{ pt: "Ver credencial", en: "View credential" }} /> ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
            {others.length > 0 && (
              <ul className="compact-list" role="list">
                {others.map((cert) => (
                  <li key={cert.title}>
                    <span className="label">{cert.date.slice(0, 4)}</span>
                    {cert.credentialUrl ? (
                      <a className="text-link" href={cert.credentialUrl} target="_blank" rel="noopener">
                        {cert.title}
                      </a>
                    ) : (
                      <span>{cert.title}</span>
                    )}
                    <span>{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <section className="section section-alt" aria-labelledby="skills-title">
        <div className="container">
          <SectionHead n="02" eyebrow="Hard skills" title={{ pt: "O que uso e onde apliquei.", en: "What I use and where I applied it." }} id="skills-title" />
          <SkillDomains domains={getSkillDomains()} projects={getProjects()} experiences={experiences} detailed />
        </div>
      </section>

      <section className="section" aria-labelledby="metodo-title">
        <div className="container">
          <SectionHead n="03" eyebrow={{ pt: "Como eu trabalho", en: "How I work" }} title={{ pt: "Disciplina antes de ferramenta.", en: "Discipline before tooling." }} id="metodo-title" />
          <ol className="cards-3" role="list">
            {getMethod().map((item, i) => (
              <li className="num-card reveal" key={plain(item.title)}>
                <span className="num-card-n">0{i + 1}</span>
                <h3 className="h4">
                  <T v={item.title} />
                </h3>
                <p>
                  <T v={item.text} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
