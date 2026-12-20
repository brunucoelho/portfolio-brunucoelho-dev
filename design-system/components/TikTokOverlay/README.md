# TikTokOverlay

Camadas de texto sobre vídeo para TikTok (e Reels), em 1080 × 1920: uma caixa de gancho no topo e um destaque no meio. Exporte em PNG transparente e coloque sobre o vídeo no editor.

- Gancho: `.bc-hook`, com fundo `brand-black`, raio 16px, `social-label` em laranja e `social-heading` de até 2 linhas. Fica em top 280, x de 120 a 960.
- Destaque: `.bc-callout`, com fundo `surface-canvas`, rótulo mono e `social-body` de até 3 linhas. Fica entre y 1020 e 1260, com no máximo 600px de largura, para não encostar na coluna de botões.
- Use a mesma área segura do `TikTokCover`: 240 no topo, 660 na base, 120 nas laterais e 300 à direita abaixo de y = 840.
- O consumidor fornece o gancho, a parte da série e um destaque por trecho do vídeo. O vídeo é dele; o quadro `surface-latte` do preview só marca o lugar.
- Para exportar, renderize sem o `.bc-video` e com fundo transparente, em `--s:1`.
- Não faça: legenda automática dentro da faixa de base, mais de duas caixas ao mesmo tempo.
