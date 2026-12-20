# InstagramStory

Story do Instagram, em 1080 × 1920 (9:16), escrito em português. Todo o conteúdo fica numa `.bc-zone` dentro da área segura.

- Área segura: deixe 250px livres no topo (perfil e barra de progresso), 340px na base (campo de resposta) e 64px nas laterais. A `.bc-zone` padrão vai de top 290 a bottom 380, com 96px de margem lateral.
- Estrutura: rótulo e handle, `social-title` de até 3 linhas, `MediaFrame` ocupando o espaço restante e uma linha de `social-body`.
- O fundo é `surface-canvas`. Use `bc-art--espresso` para anúncios ("Novo post no LinkedIn").
- O consumidor fornece o rótulo, o título, a foto ou o vídeo e uma linha de contexto. Figurinhas (enquete, link) entram no app, dentro da zona.
- Para exportar, renderize a `.bc-art` com `--s:1` (1080 × 1920 px).
- Não faça: texto nas faixas do topo ou da base, mais de um título.
