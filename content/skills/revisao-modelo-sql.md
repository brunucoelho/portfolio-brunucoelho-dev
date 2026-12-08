---
title: Revisão de um modelo SQL antes de publicar
slug: revisao-modelo-sql
description: RASCUNHO — revise e ajuste ao seu jeito de trabalhar antes de publicar.
category: Analytics Engineering
updatedAt: "2026-12-08"
tags: [sql, dbt, qualidade]
draft: true
---

## Granularidade

- [ ] O que representa uma linha do modelo está escrito na documentação.
- [ ] A chave dessa granularidade é única e não nula (testada).

## Joins e agregações

- [ ] Nenhum join multiplica linhas sem intenção.
- [ ] Totais batem com a fonte para um período conhecido.

## Entrega

- [ ] Colunas e indicadores têm definição.
- [ ] Quem consome foi avisado sobre mudanças de regra.
