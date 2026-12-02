# Marca (símbolo, nome, favicon)

Arquivos da marca para o site. Só a **marca visível** (símbolo, nome desenhado, favicon e cores); os textos da landing ainda não mudaram.

| Arquivo | Uso |
|---|---|
| `symbol.svg` | símbolo com tile escuro (ícone) |
| `symbol-tile-dark.svg` | o mesmo, para fundo escuro |
| `symbol-light.svg` / `symbol-dark.svg` | só os dois T, sem tile, para fundo claro e escuro |
| `small*.svg` | versões para 16 a 32 px |
| `wordmark-light.svg` / `wordmark-dark.svg` | o nome (traço desenhado, sem fonte) |
| `lockup-light.svg` / `lockup-dark.svg` | símbolo e nome juntos |
| `mono-black.svg` / `mono-white.svg` | uma cor |
| `favicon/` | `favicon.svg`, `favicon-16/32/48.png`, `favicon.ico` |
| `png/symbol-192.png`, `png/symbol-512.png` | ícone em PNG (apple-touch-icon e manifesto) |

## Cores

Em `../tokens/` (`tokens.json` é a fonte; `tokens.css`, `theme.ts` e `tailwind.config.js` espelham).

- **Latão** `#C9A86A` só sobre fundo escuro; **bronze** `#7A5A1E` sobre fundo claro. Nunca latão sobre claro (2,04:1) nem bronze sobre escuro (2,92:1).
- Texto do preenchimento de bronze é papel `#F2F4EF`; do preenchimento de latão é tinta `#111411`.
- Acento sobre bloco escuro (cartão de tinta, em qualquer tema): `accentOnInverse`.
- Mínimos: símbolo com tile 16 px (use `small*.svg` até 32 px); conjunto (símbolo e nome) com 24 px de altura.
