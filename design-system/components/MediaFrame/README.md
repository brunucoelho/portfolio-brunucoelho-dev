# MediaFrame

O card de mídia arredondado leva foto, print ou vídeo. A cor da marca chega por aqui, não pela moldura.

- Markup: `<div class="bc-media" style="aspect-ratio:4/5"><img src="…" alt="…"></div>`. Sem imagem, coloque um `<span class="bc-label">Foto · 4:5</span>` como placeholder honesto.
- O raio é `radius-lg` (22px; 44px nas artes de 1080px). `bc-media--sm` (8px) é para thumbnails.
- O fundo do placeholder é `surface-latte`. Sobre um fundo `surface-latte`, use `bc-media--on-latte` (fundo `surface-canvas`).
- O consumidor fornece a imagem com `alt` e a proporção.
- Não ponha texto sobre a foto nem use sombra.
