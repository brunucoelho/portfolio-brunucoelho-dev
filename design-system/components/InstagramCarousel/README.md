# InstagramCarousel

Carrossel do Instagram, em 1080 × 1350 por slide, escrito em português. O padrão é capa `surface-latte`, slides `surface-canvas` numerados e CTA `brand-espresso`.

- Capa: `bc-art--latte`, com chip ativo de categoria e contador no topo, `social-hero` de até 4 linhas embaixo e "Arraste →" no rodapé.
- Conteúdo: `surface-canvas`, com o número grande `.bc-num` em `brand-orange` (200px, só sobre `surface-canvas`), um `social-title` e até 2 linhas de `social-body`.
- CTA: `bc-art--espresso`, com `social-title` e um botão pill branco.
- O consumidor fornece o tema, de 3 a 8 itens (um por slide) e o CTA.
- Todos os slides têm a mesma proporção. O grid corta 34px de cada lado da capa, e a margem já protege.
- Para exportar, renderize cada `.bc-art` com `--s:1` e suba as imagens na ordem.
- Não faça: número laranja sobre `surface-latte` (contraste abaixo de 3:1), lista com mais de um item por slide.
