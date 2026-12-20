# RuleList

A lista separada por réguas finas, sem cards, serve para posts, artigos e estudos. O título fica à esquerda, o chip no centro e a data à direita.

- Markup: `<ul class="bc-rules"><li><span class="bc-rules__title">…</span><span class="bc-chip bc-chip--sm">…</span><span class="bc-rules__date">…</span></li></ul>`.
- As réguas são `line-hairline` e as linhas têm padding `space-xl`. A data vai em mono `text-meta`.
- O consumidor fornece título, uma categoria e a data por item.
- Em telas estreitas, deixe chip e data abaixo do título. Nunca transforme as linhas em cards.
