# 0001. Site estático no GitHub Pages

- Status: proposto
- Data: 2026-11-19

## Decisão
Astro com output estático e Tailwind (o design de referência sugere Next.js ou Astro). Astro gera HTML puro sem
runtime JS por padrão, o que casa com Pages (só arquivos estáticos) e com o HTML do design de referência, que
vira componentes quase diretamente. Repositório público, porque o GitHub Pages gratuito exige isso.

## Fontes
- https://docs.astro.build/en/guides/deploy/github/
- https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages
