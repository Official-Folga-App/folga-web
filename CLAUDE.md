# folga-web: instruções para agentes

Papel: `web` (`../folga-agents/org/roles/web.md`). **Este repo é público.** Nunca commite segredos,
dados internos, conteúdo de outros repos nem textos de `folga-agents`.

- Stack proposta: Astro (output estático) + Tailwind usando `design/tokens/tailwind.config.js`.
- Deploy: `.github/workflows/deploy.yml` (GitHub Pages via Actions). Ele está em modo manual até o
  site existir; ao criar o projeto, habilite o gatilho `push` na `main`.
- Sem backend: lista de espera e analytics exigem `gate:compliance` (LGPD) e um serviço externo
  decidido em ADR.
- Placeholders `[PREÇO]`, `[CNPJ]`, `[RAZÃO SOCIAL]`, `[DATA DE LANÇAMENTO]` não vão para produção
  sem os valores reais vindos do fundador.
