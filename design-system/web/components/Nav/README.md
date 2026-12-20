# Nav

Navegação do site em três zonas: marca, links e ações (Cohere, "Grid & Container").

- Markup: `<header class="bc-nav"><nav class="bc-nav__bar container">…</nav><div class="bc-nav__menu" hidden>…</div></header>`.
- Zonas: `bc-nav__brand` ("brunucoelho.dev" em texto), `bc-nav__links` e `bc-nav__controls`.
- Estados: `is-scrolled` e `is-open` mostram a régua `line-hairline`. Não há sombra nem blur. A página atual usa `aria-current="page"`.
- Abaixo de 1024px os links somem e entra `bc-nav__toggle`, um botão em texto ("Menu" / "Fechar") com `aria-expanded`.
- Com o menu aberto, o conteúdo da página fica `inert`. Escape fecha e devolve o foco ao botão.
- A ação da direita é `bc-btn--outline`. O pill primário fica reservado para a página.
