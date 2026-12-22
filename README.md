# brunucoelho.dev

Portfólio de Bruno Coelho — Analytics Engineer. Posicionado para vagas de **Analista de Dados, Analytics Engineer e Engenheiro de Dados**.

Next.js (App Router) + TypeScript + MDX, exportado como site estático e publicado na Vercel.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000 (mostra rascunhos)
npm run build      # gera ./out (sem rascunhos)
```

## Arquitetura

Duas camadas:

| Camada | Rotas |
| --- | --- |
| Núcleo profissional | `/`, `/sobre`, `/projetos`, `/projetos/[slug]`, `/contato` |
| Acervo vivo | `/lab`, `/lab/skills`, `/lab/skills/[slug]`, `/brag` |

```text
content/        fonte única de verdade do conteúdo
src/app/        rotas e estilos (design tokens em design-system/)
src/components/ ui/ · sections/ · layout/ · mdx/
src/lib/        content.ts (leitura e validação) · filters.ts
src/types/      content.ts (schemas Zod → tipos)
public/         imagens, CVs, CNAME
```

## Adicionar conteúdo

Copie um arquivo da mesma coleção e edite. O schema está em `src/types/content.ts`; um campo errado interrompe o build informando o arquivo.

| O quê | Onde | Formato |
| --- | --- | --- |
| Bio, links, disponibilidade, números de impacto | `content/profile/profile.json` | JSON |
| Hard skills por domínio | `content/profile/hard-skills.json` | JSON |
| Experiência | `content/experience/` | JSON |
| Certificação | `content/certifications/` | JSON |
| Projeto | `content/projects/<slug>.mdx` (+ `<slug>.en.mdx` opcional) | MDX |
| Entrega / marco | `content/brag/` | frontmatter |
| Playbook `skills.md` | `content/skills/` | Markdown |
| Artigo, post, talk, vídeo | `content/content-created/` | frontmatter |
| Livro ou artigo lido | `content/reading/` | frontmatter |

- **Rascunho:** `draft: true` aparece só no `npm run dev`. Os arquivos `exemplo.*` são modelos e não são publicados.
- **Abas do Lab e seção de certificações** só aparecem quando há algo publicado.
- **Idiomas:** um texto pode ser `"texto"` ou `{ "pt": "...", "en": "..." }`. O Lab é só em português.
- **Skill ligada a projetos:** os nomes em `match` (hard-skills) precisam bater com `stack` (projetos) ou `skills` (experiência).
- **Currículo:** para atualizar, substitua os PDFs em `public/cv/` mantendo os nomes. `cv.ready` em `profile.json` liga os links.

## Publicação

A Vercel publica cada push na `main` em brunucoelho.dev e gera um preview para as outras branches. O `vercel.json` fixa o framework Next.js. O GitHub Actions só roda o lint (`.github/workflows/lint.yml`).
