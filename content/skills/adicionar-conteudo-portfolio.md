---
title: Adicionar conteúdo a um portfólio content-as-data
slug: adicionar-conteudo-portfolio
description: Playbook para um agente de IA registrar projetos, entregas e leituras sem inventar informação.
category: IA & Automação
updatedAt: "2026-12-08"
tags: [agentes, documentação, conteúdo]
---

## Quando usar

Ao pedir para um agente adicionar ou atualizar conteúdo neste repositório.

## Regras

1. **Não invente.** Sem número, data ou resultado informado, deixe o campo de fora ou marque `draft: true`.
2. **Conteúdo fica em `content/`.** Componentes em `src/` não recebem texto editorial.
3. **Ação + resultado.** Toda entrada de brag diz o que foi feito e o que mudou.
4. **Curadoria.** Leitura sem aprendizado próprio não entra.

## Passos

1. Identifique a coleção: `projects`, `experience`, `certifications`, `brag`, `skills`, `content-created` ou `reading`.
2. Copie um arquivo existente da mesma coleção como modelo.
3. Preencha os campos; o schema está em `src/types/content.ts`.
4. Rode `npm run build`. Um campo inválido interrompe o build e informa o arquivo.

## Checklist final

- [ ] Nenhuma informação foi presumida.
- [ ] Textos em `pt` e `en` dizem a mesma coisa.
- [ ] O build passou.
