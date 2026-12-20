# Chip

O chip de categoria é grande de propósito: a taxonomia ("Carreira", "Java", "Dados", "Inglês") funciona como controle de destaque.

- Ativo: `<span class="bc-chip bc-chip--active">Java</span>`, com preenchimento `brand-orange` e texto `text-on-orange`.
- Inativo: `<span class="bc-chip">Dados</span>`, com contorno `brand-orange` sobre `surface-canvas` e texto `text-ink`.
- `bc-chip--sm` é a versão de 14px para listas (`RuleList`) e cards. Sobre fundos escuros, use `bc-chip--on-dark`.
- O consumidor fornece uma ou duas palavras. Não leva ícone nem emoji.
- Não use `surface-pale-orange` nem `surface-latte` como fundo do chip inativo, porque o contorno laranja cai abaixo de 3:1.
