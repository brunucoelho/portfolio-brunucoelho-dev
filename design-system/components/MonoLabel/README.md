# MonoLabel

O rótulo técnico em JetBrains Mono, sempre em CAIXA ALTA, marca categoria, sistema, contador ou formato.

- Markup: `<span class="bc-label">Java · Spring Boot</span>`. O CSS aplica a caixa alta.
- `bc-label` usa `text-secondary` sobre fundos claros. `bc-label--accent` usa `brand-orange` e só vai sobre fundos escuros. `bc-label--on-dark` usa `text-on-dark-muted`.
- O consumidor fornece de 1 a 4 palavras curtas separadas por " · " ou "→".
- Use no máximo um rótulo por bloco. Não sirva como título.
