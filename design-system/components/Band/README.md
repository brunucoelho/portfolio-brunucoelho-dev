# Band

A faixa escura de largura total é onde a página muda de tom: capacidades, projetos e destaques.

- Markup: `<section class="bc-band"><span class="bc-label bc-label--accent">…</span><h2 class="bc-band__title section-heading">…</h2><p class="bc-band__text body-large">…</p></section>`.
- `bc-band` usa `brand-espresso` (Java, código, carreira) e `bc-band--navy` usa `brand-navy` (dados, SQL, cloud).
- O raio é `radius-lg` e o padding é `space-section` (80px). O texto é `text-on-dark`, com apoio em `text-on-dark-muted`.
- O consumidor fornece rótulo, título e um parágrafo. Cards dentro dela ficam `brand-black`.
- Use no máximo uma banda por composição, e nunca as duas cores escuras lado a lado.
