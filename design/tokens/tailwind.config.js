/** Tailwind (v3/v4 via config) — cores apontam para as variáveis de tokens.css */
module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        surfaceMuted: 'var(--surface-muted)',
        border: 'var(--border)',
        borderStrong: 'var(--border-strong)',
        text: 'var(--text)',
        textMuted: 'var(--text-muted)',
        inverseBg: 'var(--inverse-bg)',
        inverseText: 'var(--inverse-text)',
        inverseMuted: 'var(--inverse-muted)',
        accent: 'var(--accent)',
        accentInk: 'var(--accent-ink)',
        accentSoft: 'var(--accent-soft)',
        accentSoftInk: 'var(--accent-soft-ink)',
        positive: 'var(--positive)',
        negative: 'var(--negative)',
        chartMuted: 'var(--chart-muted)'
      },
      fontFamily: { sans: ['Geist', 'system-ui', 'sans-serif'], mono: ['Geist Mono', 'monospace'] },
      borderRadius: { chip: '99px', button: '25px', input: '30px', cardSm: '16px', card: '22px', cardLg: '26px', sheet: '28px' },
      transitionTimingFunction: { standard: 'cubic-bezier(.2,.9,.3,1)', spring: 'cubic-bezier(.2,1.4,.4,1)' },
    },
  },
};
