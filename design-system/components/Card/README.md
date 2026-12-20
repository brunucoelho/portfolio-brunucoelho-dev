# Card

O card neutro quente (`surface-latte`) serve para resumo de projeto, dica ou serviço. Tem título, texto, divisor e itens com check.

- Markup: `<article class="bc-card"><h3 class="bc-card__title feature-heading">…</h3><p class="bc-card__text">…</p><hr><ul class="bc-checks"><li>…</li></ul></article>`.
- O raio é `radius-sm` e o padding é `space-xxl`. O texto é `text-ink`, com apoio em `text-secondary`. O divisor é `line-hairline`.
- O check é desenhado em CSS, sem ícone nem emoji.
- O consumidor fornece título, até 2 linhas de texto, de 2 a 4 itens e, se quiser, um botão `outline`.
- Em grade, use 3 colunas no desktop. Não crie card dentro de card.
