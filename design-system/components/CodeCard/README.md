# CodeCard

O painel escuro de código é a prova técnica da marca. Mostra um trecho curto de Java, SQL ou YAML de dbt com nome de arquivo e status.

- Markup: `<div class="bc-code"><div class="bc-code__head"><span class="bc-code__file">OrderService.java</span><span class="bc-code__status">compila</span></div><pre>…</pre></div>`.
- O realce é manual, com spans: `.k` para palavra-chave (`brand-orange`), `.a` para anotação (`brand-orange-soft`), `.s` para string (`surface-pale-blue`) e `.c` para comentário (`text-on-dark-muted`).
- O fundo é `brand-black`, com raio `radius-sm` e padding `space-xl`. Sobre `brand-espresso`, ele continua `brand-black`.
- O consumidor fornece código real e curto, com no máximo 8 linhas numa arte. Nada de saída inventada.
- Não adicione os três pontinhos de janela nem sombra.
