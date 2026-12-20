# Extensões web

O que o site precisa e a marca não define. Os valores ficam em `tokens.web.css` e os componentes em `bundle.web.css`. Os originais de `design-system/` não mudam.

## Tokens

| Token | Motivo | Origem |
|---|---|---|
| `--container` | Largura máxima do conteúdo | Decisão nova (valor que o site já usava) |
| `--measure` | Largura de leitura de parágrafos | Decisão nova (valor que o site já usava) |
| `--gutter` | Margem lateral fluida, até `space-xxl` | Decisão nova |
| `--section-y` | Respiro vertical que chega a `space-section` e encolhe no celular | Cohere, "Whitespace Philosophy" e "Responsive Behavior" |
| `--type-hero`, `--type-product`, `--type-section-display`, `--type-section-heading`, `--type-card-heading` | Versão fluida dos estilos da marca. O máximo é o valor original | Marca (`tokens.json`) + Cohere, "Breakpoints" (título menor no celular) |
| `--type-feature`, `--type-lead`, `--type-body`, `--type-caption`, `--type-micro` | `tokens.css` só expõe tamanhos como classes. Aqui viram variáveis, com o mesmo valor | Marca (`tokens.json`) |
| `--leading-*`, `--tracking-*` | Entrelinha e tracking da marca como variáveis. O tracking está em `em` para acompanhar o tamanho fluido | Marca (`tokens.json`) |
| `--line-width`, `--line-width-strong` | Espessura de réguas, contornos e marcadores | Cohere, "Elevation & Depth" (1px) e decisão nova (2px) |
| `--header-height` | Altura do menu e compensação das âncoras | Decisão nova (valor que o site já usava) |
| `--touch-target` | Altura mínima de controles no toque | Cohere, "Touch Targets"; 44px é decisão nova |
| `--size-dot`, `--size-dash`, `--size-ring` | Marcadores de lista, de timeline e anéis de ícone | Decisão nova |
| `--size-media-min`, `--size-portrait-max` | Altura mínima dos diagramas e largura máxima do retrato | Decisão nova |
| `--hover-primary` | Hover do botão primário. A marca não define hover | Decisão nova, derivada de `brand-black` |
| `--hover-surface` | Hover de controles com contorno | Decisão nova, aponta para `surface-latte` |
| `--ease-*`, `--dur-*`, `--shift-reveal` | Motion | Decisão nova (valores que o site já usava) |
| `--z-nav`, `--z-skip` | Ordem das camadas | Decisão nova |

## Breakpoints

Media query não aceita `var()`. Os valores ficam literais no CSS e só estes são permitidos: **640px**, **768px** e **1024px** (Cohere, "Breakpoints").

## Componentes

| Componente | Motivo | Origem |
|---|---|---|
| `bc-nav` | A marca não tem navegação | Cohere, "Grid & Container" e "Collapsing Strategy" |
| `bc-footer` | A marca não tem rodapé web, mas reserva `brand-black` para ele | Marca (`tokens.json`) + Cohere, `footer-newsletter` |
| Estados de `bc-btn` | Hover, selecionado e área de toque | Decisão nova |
| `bc-band--full` | A banda ocupa a largura toda, sem raio, com padding `--section-y` e conteúdo no container | Regra do projeto + Cohere, `dark-feature-band` |
| `bc-rules--period` e `bc-rules__text` | Linha com título, texto de apoio e período, sem chip. Usada na experiência | Marca (`RuleList`) |
| Colapso de `bc-rules` | Abaixo de 640px, chip e data descem para baixo do título | Marca (`RuleList`) + Cohere, "Collapsing Strategy" |

## Decisões

- **Só tema claro.** `tokens.json` define um tema. O tema escuro do site saiu.
- **Sem verde de sucesso.** A marca não tem essa cor. Disponibilidade, cargo atual e etapas do pipeline usam `brand-orange` como marcador, sempre com texto ao lado.
- **`themeColor`** em `src/app/layout.tsx` é o único valor literal no código: a meta tag não lê variáveis CSS. Ele repete `surface-canvas`.
