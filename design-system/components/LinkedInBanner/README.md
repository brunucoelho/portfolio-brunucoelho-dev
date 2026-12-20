# LinkedInBanner

Capa do perfil do LinkedIn, em 1584 × 396 (4:1). Fundo `brand-espresso`, texto alinhado à direita e grade de pontos `brand-orange` no canto superior esquerdo.

- Estrutura: `.bc-art.bc-art--espresso.bc-art--banner` (com `--w:1584; --h:396`), seguida de `.bc-dots` (6 × 3 pontos, passo de 48px) e `.bc-banner__text` (980px, com stack em `social-label`, título em `social-heading` e domínio).
- A foto de perfil cobre o canto inferior esquerdo. A área marcada no preview é aproximada e muda entre desktop e celular. Mantenha qualquer texto à direita de x ≈ 560.
- O consumidor fornece uma frase de posicionamento de até 2 linhas e a stack em uma linha.
- Para exportar, renderize a `.bc-art` com `--s:1` (1584 × 396 px).
- Não faça: foto no fundo, texto à esquerda, mais de 6 itens na stack.
