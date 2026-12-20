# InstagramPost

Post de feed do Instagram, em 1080 × 1350 (4:5), escrito em português. Tem duas variações: foto com título e frase.

- Foto com título: `surface-canvas`, com `MediaFrame` em cima (888 × 520), um chip ativo de categoria, `social-title` de até 3 linhas e rodapé com o handle.
- Frase: `bc-art--espresso`, com `social-hero` de até 3 linhas e uma linha de apoio em `social-body`.
- O grid do perfil mostra o post cortado em 3:4 (1012 de largura), ou seja, perde 34px de cada lado. A margem de 96px já protege o conteúdo.
- O consumidor fornece a foto (ou deixa o placeholder), a categoria, o título e o CTA do rodapé ("Salve →", "Comente ↓").
- Para exportar, renderize a `.bc-art` com `--s:1` (1080 × 1350 px).
- Não faça: texto sobre a foto, mais de um chip, degradê de fundo.
