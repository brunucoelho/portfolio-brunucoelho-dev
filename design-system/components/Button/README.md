# Button

São três ações: `primary` é o pill quase-preto (`brand-black`) para a única ação principal da tela, `secondary` é texto sublinhado para a ação que o acompanha e `outline` é um pill com contorno para filtros e tags.

- Markup: `<a class="bc-btn bc-btn--primary" href="…">Ver portfólio</a>`. Troque o modificador por `bc-btn--secondary` ou `bc-btn--outline`.
- Sobre `brand-espresso`, `brand-navy` ou `brand-black`, acrescente `bc-btn--on-dark`. O primário vira pill `surface-canvas` com texto `brand-black`.
- O consumidor fornece o rótulo e o `href` ou o handler. O rótulo começa com verbo, em sentence case ("Seguir no LinkedIn").
- Use no máximo um primário por tela ou por arte. O botão nunca é laranja.
- Nas artes (`.bc-art`), o primário cresce para 32px e o padding fica em 26/52px automaticamente.
