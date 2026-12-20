import type { Metadata } from "next";
import { ContactCards } from "@/components/sections/ContactCards";
import { PageHead, SectionHead } from "@/components/ui/PageHead";
import { plain, T } from "@/components/ui/T";
import { getFaq, getProfile } from "@/lib/content";

export const metadata: Metadata = { title: "Contato", description: "E-mail, LinkedIn, GitHub e disponibilidade." };

export default function Contact() {
  const { links, availability, cv } = getProfile();

  return (
    <>
      <PageHead
        eyebrow={{ pt: "Contato", en: "Contact" }}
        title={{ pt: "Vamos conversar sobre *dados*?", en: "Shall we talk about *data*?" }}
        lead={availability.detail}
      />
      <div className="container page-body">
        <ContactCards links={links} />
        <p className="contact-extra">
          <a className="text-link" href={links.github} target="_blank" rel="noopener">GitHub ↗</a>
          {links.instagram && (
            <a className="text-link" href={links.instagram} target="_blank" rel="noopener">Instagram ↗</a>
          )}
          {cv.ready && (
            <>
              <a className="text-link" href={cv.pt} target="_blank" rel="noopener">Currículo (PT) ↓</a>
              <a className="text-link" href={cv.en} target="_blank" rel="noopener">Résumé (EN) ↓</a>
            </>
          )}
        </p>
      </div>

      <section className="section section-alt" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <SectionHead eyebrow="FAQ" title={{ pt: "Perguntas que recrutadores costumam fazer.", en: "Questions recruiters usually ask." }} id="faq-title" />
          <div className="accordion">
            {getFaq().map((item, i) => (
              <details className="acc-item" key={plain(item.q)}>
                <summary className="acc-btn">
                  <span className="acc-n bc-label">0{i + 1}</span>
                  <span>
                    <T v={item.q} />
                  </span>
                  <span className="acc-icon" aria-hidden="true" />
                </summary>
                <div className="acc-inner">
                  <p>
                    <T v={item.a} />
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
