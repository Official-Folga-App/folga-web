# folga-web: instruções para agentes

Papel: `web`. **Este repositório é público.** Nunca commite segredos, dados internos nem conteúdo de outros repositórios.

- Stack proposta: Astro (output estático) + Tailwind usando `design/tokens/tailwind.config.js`.
- Deploy: `.github/workflows/deploy.yml` (GitHub Pages via Actions). Ele está em modo manual até o
  site existir; ao criar o projeto, habilite o gatilho `push` na `main`.
- Sem backend: formulário que colete dados e analytics exigem revisão de privacidade (LGPD) e um serviço
  externo decidido em ADR.
- Texto da página: só o que é verdadeiro hoje. Sem preço, data de lançamento, loja, selo, "marca registrada" nem
  dado de empresa que não exista. Marcadores de preenchimento (entre colchetes) nunca vão ao ar.
- Sem recurso externo na página (fontes, scripts, imagens de terceiros): fonte do sistema ou própria.
