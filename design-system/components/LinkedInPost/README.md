# LinkedInPost

Post de imagem única para o LinkedIn, em 1080 × 1350 (4:5), escrito em inglês. Tem duas variações: texto claro e código escuro.

- Estrutura: `.bc-art` (com `--w:1080; --h:1350`), seguida de `.bc-art__top` (rótulo mono e número), `.bc-art__body` (título e apoio, ou título e `CodeCard`) e `.bc-art__foot` (nome e domínio).
- A variação clara usa `surface-canvas` e `social-hero`, com no máximo 5 linhas. A variação de código usa `bc-art--espresso`, `social-title` e um `CodeCard` de até 8 linhas e 44 caracteres por linha.
- O consumidor fornece rótulo, título, uma frase de apoio ou um trecho de código real.
- A margem é `social-margin` (96px). Nada encosta na borda.
- Para exportar, renderize a `.bc-art` com `--s:1` (1080 × 1350 px) e salve em PNG.
- Não faça: dois títulos, laranja como fundo, métricas inventadas ("+300% de alcance").
