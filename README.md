# brunucoelho.dev

Portfólio de Bruno Coelho: Analytics Engineer em transição para backend Java.

Site estático em HTML, CSS e JS puros, sem frameworks e sem build. Pode ser publicado direto no GitHub Pages (o domínio está em `CNAME`).

## Estrutura

```text
├── index.html          # conteúdo em PT-BR (fonte da verdade)
├── css/
│   ├── variables.css   # design tokens (cores, tipografia, espaçamento, motion), light + dark
│   ├── style.css       # componentes e seções, só usando os tokens
│   └── src/photo1.png
├── js/
│   ├── i18n.js         # traduções EN-US (o PT é lido do próprio HTML)
│   └── main.js         # tema, navbar, menu mobile, scroll-spy, FAQ, reveal
└── cv/                 # (opcional) PDFs do currículo
```

## Seções

Navbar → Hero → faixa de stack → Projetos → Como eu construo → Sobre → Stack → Experiência + Formação → FAQ → Contato → Rodapé.

## Design system

- **Paleta papel + tinta**: fundo `#F5F2E9`, texto `#0A1428`, azul `#1B3BFF` usado só como acento (≤5% da tela).
- **Tipografia**: Funnel Display (títulos), Funnel Sans (texto), JetBrains Mono (rótulos e código).
- **Tokens semânticos** (`--color-bg`, `--color-text`…): o dark mode só troca valores em `variables.css`.
- Tema segue `prefers-color-scheme` na primeira visita, depois fica salvo, sem flash no carregamento.

## Como editar

- **Texto em português**: edite direto no `index.html`.
- **Texto em inglês**: edite a chave correspondente (`data-i18n="..."`) em `js/i18n.js`.
- **Tag de stack "em estudo"**: adicione a classe `tag-study` (borda tracejada). Remova quando a tecnologia aparecer em um projeto.
- **Botão "Currículo"**: coloque `cv/bruno-coelho-cv-pt.pdf` e `cv/bruno-coelho-cv-en.pdf` e troque `data-ready="false"` para `"true"` no link `#cvLink` do `index.html`.
- **Idioma via URL**: `?lang=en` ou `?lang=pt`.

## Rodar localmente

```bash
python -m http.server 5173
```

Depois, é só abrir `http://localhost:5173`.
