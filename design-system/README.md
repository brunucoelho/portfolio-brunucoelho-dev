brunucoelho.dev é a marca pessoal de Bruno Coelho: analytics engineer há mais de 6 anos (SQL, dbt, Snowflake, Python, Power BI), em transição para engenharia de software back-end com Java. O sistema é controlado e editorial. A base é uma tela branca e silenciosa, interrompida por faixas escuras de café (`brand-espresso`) e de dados (`brand-navy`). O laranja do Java (`brand-orange`) é o único acento quente. A cor vem das fotos e dos blocos de código, não da moldura.

## Conteúdo e voz

- Escreva direto, em primeira pessoa ("eu"), com frases curtas. Nada de hype, superlativo ou urgência ("incrível", "você precisa", "🚀").
- Use sentence case em títulos e botões: "Ver portfólio", não "Ver Portfólio".
- No LinkedIn, escreva em inglês (público internacional). No Instagram e no TikTok, em português. Termos técnicos ficam em inglês nos dois casos: deploy, pipeline, upsert, Spring Boot.
- Escreva números com algarismos ("6 anos", "3 erros", "01/07").
- Cada arte tem uma ideia. O título carrega a ideia, o texto de apoio tem no máximo 3 linhas e o rodapé traz nome ou handle.
- Não use emoji como decoração. Setas e pontos médios (→ ·) servem como sinais em rótulos mono.
- Exemplos reais da marca: "What six years of data pipelines taught me about backend." · "Rode duas vezes. Mesmo resultado." · "3 erros que cometi estudando Java".

## Cor

- Use `surface-canvas` como superfície padrão. `brand-espresso` e `brand-navy` entram como bandas inteiras ou artes inteiras, nunca como fundo de um pedaço pequeno.
- `brand-espresso` é para Java, código e carreira. `brand-navy` é para dados, SQL e cloud. Não misture as duas na mesma arte.
- Texto sobre fundos claros: `text-ink` para conteúdo, `text-secondary` para apoio e `text-meta` para metadados. Sobre fundos escuros: `text-on-dark` e `text-on-dark-muted`.
- `brand-orange` é acento, não superfície. Use em chips de categoria, rótulos mono e números de destaque. Como texto, só sobre fundos escuros ou com 24px ou mais sobre `surface-canvas`. Nunca sobre `surface-latte` ou `surface-pale-orange` (contraste abaixo de 3:1). Texto sobre um preenchimento laranja é `text-on-orange`.
- `surface-latte` é a superfície neutra quente para cards e capas claras. `surface-pale-orange` e `surface-pale-blue` são lavagens de seção, sempre com cards ou conteúdo `text-ink` por cima.
- Links são `state-link` sublinhados. Erro é `state-error`, sempre acompanhado de uma palavra.
- Não use degradê como fundo de interface. Degradês e cor intensa só aparecem dentro de fotos e mídias.

## Tipografia

- Três famílias, carregadas do Google Fonts: `display` (Space Grotesk) para títulos grandes, `body` (Geist) para interface e texto, `mono` (JetBrains Mono) para rótulos técnicos e código.
- Um título enorme por tela (`hero-display` na web, `social-hero` nas artes). Depois disso, assente em `body` e `feature-heading`.
- Títulos de display são apertados: entrelinha 1 e tracking negativo, como nos estilos. Não afrouxe.
- A hierarquia vem de tamanho, espaço e contraste de superfície, não de peso. Use peso 400 em tudo, e 500 só em `button`.
- `mono-label` e `social-label` vão sempre em CAIXA ALTA, para categoria, contador e sistema ("JAVA · SPRING BOOT", "01/07").
- Nas artes de 1080px, use o grupo "Social": `social-hero` 120px na capa, `social-title` 88px em slides internos, `social-body` 36px no apoio e `social-meta` 28px no rodapé.

## Espaço e layout

- A grade é de 8px. Respiro generoso é sinal de confiança: separe a declaração, a prova e o CTA com `space-section`.
- Nas artes de 1080px a margem externa é `social-margin` (96px) e o gap entre blocos é `social-gap` (40px). Nas artes 9:16, quem manda é a área segura da plataforma (ver "Templates sociais").
- Nem tudo é card. Use linhas sem moldura com réguas `line-hairline` (`RuleList`) para listas e conteúdo denso.

## Formas e profundidade

- `radius-lg` (22px) é o raio assinatura: cards de mídia, bandas escuras e placeholders. `radius-sm` (8px) é para chips, cards de conteúdo e cards de código. Mídia grande nunca fica abaixo de 8px.
- Botão primário é pill (`radius-pill`). Filtro com contorno é `radius-xl`.
- A marca é plana. Não há sombra de elevação. A profundidade vem da alternância `surface-canvas` → `brand-espresso`/`brand-navy` e de bordas finas.
- O foco do teclado é o token `focus-ring`: 2px de folga branca e 2px sólidos de `state-focus`, com 3:1 ou mais em todas as superfícies.

## Imagens

- As fotos ficam em `MediaFrame` com cantos visíveis (`radius-lg`). Não coloque texto sobre foto, exceto em capa com faixa escura.
- Enquanto não houver foto, use o placeholder `surface-latte` com um rótulo mono de proporção ("FOTO · 4:5"). Placeholder honesto é melhor que conteúdo inventado.

## Iconografia e marca

- Ainda não há logo. A marca é o nome em texto: "brunucoelho.dev" em `display`, cor `text-ink` sobre claros e `text-on-dark` sobre escuros. Não desenhe um símbolo para ela.
- Também não há conjunto de ícones. Use rótulos mono e os sinais → · ✓ (o check de `Card` é desenhado em CSS). Se um ícone for necessário, use traço fino geométrico, 1.5px, de uma cor só.

## Componentes

Os componentes são classes CSS em `components/bundle.css` (prefixo `bc-`), sem JavaScript: `Button`, `Chip`, `MonoLabel`, `MediaFrame`, `CodeCard`, `Band`, `Card` e `RuleList`. Cada um tem um README com o markup que se espera.

## Templates sociais

Cada template é desenhado no tamanho real, em px (classe `bc-art` com `--w` e `--h`), e mostrado em escala (`--s`). Para exportar, renderize a `.bc-art` com `--s: 1`.

| Template | Rede | Tamanho | Área segura / recorte |
|---|---|---|---|
| `LinkedInPost` | LinkedIn | 1080 × 1350 (4:5) | margem `social-margin` |
| `LinkedInCarousel` | LinkedIn (PDF) | 1080 × 1350 por slide | margem `social-margin`; capa, conteúdo e CTA |
| `LinkedInBanner` | LinkedIn | 1584 × 396 | foto de perfil cobre o canto inferior esquerdo (aprox.); texto à direita |
| `InstagramPost` | Instagram | 1080 × 1350 (4:5) | o grid do perfil corta para 3:4 (34px de cada lado) |
| `InstagramCarousel` | Instagram | 1080 × 1350 por slide | igual ao post |
| `InstagramStory` | Instagram | 1080 × 1920 (9:16) | livre: 250px no topo, 340px na base e 64px nas laterais |
| `TikTokCover` | TikTok | 1080 × 1920 (9:16) | livre: 240px no topo, 660px na base, 120px nas laterais e 300px à direita abaixo de y=840 |
| `TikTokOverlay` | TikTok | 1080 × 1920 (9:16) | igual à capa; o vídeo ocupa o quadro inteiro |

- Rodapé padrão das artes 4:5: nome ou handle à esquerda e contador mono à direita, separados do corpo por `line-hairline`.
- Num carrossel, a capa é escura (`brand-navy` para dados, `brand-espresso` para Java e carreira) ou `surface-latte`, os slides internos são `surface-canvas` e o slide final é `brand-black` com botão pill branco.

## Faça / não faça

- Faça: tela branca como padrão; uma faixa escura por composição; laranja só como marcador; réguas finas em vez de caixas; um único CTA pill por arte.
- Não faça: laranja ou azul como fundo de seção; sombras; degradês na interface; mais de uma família de display; texto fora da área segura nos formatos 9:16; dados ou métricas inventados nas artes.
