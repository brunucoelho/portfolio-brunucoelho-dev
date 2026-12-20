# LinkedInCarousel

Carrossel de documento (PDF) para o LinkedIn, em 1080 × 1350 por slide, escrito em inglês. O padrão é capa escura, de 3 a 6 slides de conteúdo e um CTA final.

- Capa: `bc-art--navy` para dados ou `bc-art--espresso` para Java e carreira. Leva `social-hero` de até 4 linhas, alinhado embaixo (`bc-art__body--end`), e "Swipe →" no rodapé.
- Conteúdo: `surface-canvas`, com um `social-title` e uma lista `bc-art-rules` de até 3 linhas (rótulo mono à esquerda e `social-body` à direita), ou um `CodeCard`.
- CTA: `bc-art--primary`, com um `social-title` e um único botão pill `bc-btn--primary bc-btn--on-dark`.
- Todo slide tem contador mono "NN/TT" no canto superior direito.
- O consumidor fornece o tema, uma ideia por slide e o texto do CTA.
- Para exportar, renderize cada `.bc-art` com `--s:1`, junte num PDF de 1080 × 1350 por página e suba como documento.
- Não faça: mais de 10 slides, duas cores escuras no mesmo carrossel, texto corrido longo.
