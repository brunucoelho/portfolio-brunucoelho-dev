# TikTokCover

Capa ou primeiro quadro de vídeo do TikTok, em 1080 × 1920 (9:16), escrito em português. Fundo `brand-espresso`, gancho em `social-hero` e grade de pontos `brand-orange`.

- Área segura (modelo In-Feed do TikTok): deixe 240px livres no topo, 660px na base (legenda e som), 120px nas laterais e uma coluna de 300px à direita a partir de y = 840 (botões). A `.bc-zone` padrão vai de top 300 a bottom 680, com x de 120 a 960. Abaixo de y = 840, nada passa de x = 780.
- Estrutura: rótulo da série, chip com o episódio, `social-hero` de até 3 linhas, `.bc-dots` (8 × 2) e handle.
- Para série de Java ou carreira, use `brand-espresso`. Para série de dados, use `bc-art--navy`.
- O consumidor fornece o nome da série, o episódio e um gancho de até 35 caracteres.
- Para exportar, renderize a `.bc-art` com `--s:1` (1080 × 1920 px) e use como capa ou primeiro quadro.
- Não faça: texto no terço de baixo, gancho com mais de 3 linhas, emoji no título.
