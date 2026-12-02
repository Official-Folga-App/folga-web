// Tema para React Native / Expo. Espelho de tokens.json (fonte única); atualize junto.
export const theme = {
  "light": {
    "bg": "#F5F6F2",
    "surface": "#FFFFFF",
    "surfaceMuted": "#EEF0EB",
    "border": "#E4E7E0",
    "borderStrong": "#D5DAD1",
    "text": "#111411",
    "textMuted": "#59615A",
    "inverseBg": "#111411",
    "inverseText": "#F2F4EF",
    "inverseMuted": "#A9B1AA",
    "accent": "#7A5A1E",
    "accentInk": "#F2F4EF",
    "accentSoft": "#F1E8D3",
    "accentSoftInk": "#5B4210",
    "accentOnInverse": "#C9A86A",
    "accentOnInverseInk": "#111411",
    "positive": "#1F6F4A",
    "negative": "#B6460F",
    "chartMuted": "#E6E9E2",
    "iconMuted": "#8A928B"
  },
  "dark": {
    "bg": "#0B0D0B",
    "surface": "#151815",
    "surfaceMuted": "#1E221E",
    "border": "#262B26",
    "borderStrong": "#343A34",
    "text": "#F2F4EF",
    "textMuted": "#A3ABA4",
    "inverseBg": "#1A1E1A",
    "inverseText": "#F2F4EF",
    "inverseMuted": "#A9B1AA",
    "accent": "#C9A86A",
    "accentInk": "#111411",
    "accentSoft": "#2B2412",
    "accentSoftInk": "#E5CF9F",
    "accentOnInverse": "#C9A86A",
    "accentOnInverseInk": "#111411",
    "positive": "#7FD6A4",
    "negative": "#FF9A66",
    "chartMuted": "#2E342E",
    "iconMuted": "#8A928B"
  },
  "brand": {
    "color": {
      "ink": "#111411",
      "paper": "#F2F4EF",
      "brass": "#C9A86A",
      "bronze": "#7A5A1E",
      "tileOnDark": "#1A1E1A"
    },
    "rule": "latão só sobre ink, tileOnDark ou fundo escuro; bronze sobre claro; nunca latão sobre claro nem bronze sobre escuro; acento sobre bloco escuro: accentOnInverse",
    "minSize": {
      "symbol": 16,
      "lockupHeight": 24
    },
    "clearSpace": "metade da altura do símbolo (H/2) em volta; no ícone com tile, o próprio tile",
    "assets": "arquivos da marca: ver a pasta de marca de cada repositório"
  },
  "radius": {
    "chip": 99,
    "toast": 18,
    "button": 25,
    "input": 30,
    "cardSm": 16,
    "card": 22,
    "cardLg": 26,
    "sheet": 28
  },
  "space": {
    "screenX": 22,
    "gap1": 4,
    "gap2": 8,
    "gap3": 10,
    "gap4": 12,
    "gap5": 14,
    "gap6": 18,
    "gap7": 22,
    "section": 28
  },
  "size": {
    "touchMin": 44,
    "buttonH": 50,
    "buttonPadX": 20,
    "chipH": 36,
    "choiceChipH": 40,
    "iconButton": 44,
    "icon": 22,
    "iconSm": 18,
    "navH": 70,
    "navMarginX": 16,
    "navMarginTop": 22,
    "navMarginBottom": 20,
    "captureButton": 68,
    "captureRing": 3,
    "captureOverlap": 36,
    "captureHero": 128,
    "captureHeroRing": 4,
    "toastW": 330,
    "toastTop": 14,
    "toastPadX": 16,
    "toastPadY": 12,
    "toastIcon": 24,
    "phoneW": 390
  },
  "shadow": {
    "card": "0 10px 30px rgba(17,20,17,0.06)",
    "float": "0 12px 28px rgba(17,20,17,0.22)",
    "toast": "0 14px 34px rgba(17,20,17,0.25)",
    "input": "0 8px 24px rgba(17,20,17,0.06)",
    "captureHero": "0 18px 40px rgba(17,20,17,0.18)",
    "sheet": "0 -10px 30px rgba(17,20,17,0.10)",
    "thumb": "0 1px 3px rgba(17,20,17,0.25)"
  },
  "font": {
    "family": {
      "sans": "Geist, system-ui, sans-serif",
      "mono": "Geist Mono, ui-monospace, monospace"
    },
    "features": "ss01 + tnum em todo texto, como nas telas aprovadas (ss01 = \"a\" sem espora na Geist e na Geist Mono; tnum = algarismos tabulares). Dinheiro nunca sem tnum.",
    "featureSettings": {
      "base": [
        "ss01",
        "tnum"
      ],
      "money": [
        "ss01",
        "tnum"
      ]
    },
    "size": {
      "caption": 11,
      "label": 12,
      "small": 13,
      "bodySm": 14,
      "body": 15,
      "quote": 16,
      "bodyLg": 17,
      "titleSm": 18,
      "section": 19,
      "title": 20,
      "titleLg": 22,
      "h2": 24,
      "valueMd": 26,
      "screenTitle": 28,
      "valueLg": 30,
      "h1": 32,
      "hero": 36,
      "valueXl": 38,
      "display": 40,
      "valueHero": 48
    },
    "lineHeight": {
      "tight": 1,
      "heading": 1.08,
      "snug": 1.22,
      "compact": 1.42,
      "body": 1.5
    },
    "weight": {
      "regular": 400,
      "medium": 500,
      "semibold": 600,
      "bold": 700
    },
    "letterSpacing": {
      "valueHero": "-1.2px",
      "display": "-1px",
      "h1": "-0.8px",
      "valueLg": "-0.6px",
      "titleLg": "-0.5px",
      "title": "-0.4px",
      "label": "0.4px"
    }
  },
  "capture": {
    "ring": {
      "fromDeg": 200,
      "heroFromDeg": 120,
      "stops": [
        "#9AA19B",
        "#FFFFFF",
        "#B5BBB6",
        "#E9ECE6",
        "#9AA19B"
      ]
    },
    "inner": {
      "light": "#111411",
      "dark": "#1A1E1A"
    },
    "glyph": "#C9A86A",
    "note": "Anel metálico (conic-gradient) igual nos dois temas: botão da barra (size.captureButton, fromDeg, size.captureOverlap = margin-top negativo do CSS; numa linha centralizada o botão sobe captureOverlap/2 = 18) e botão grande da tela Capturar (size.captureHero, heroFromDeg). O botão fica parado (mobile#188)."
  },
  "motion": {
    "easing": {
      "standard": "cubic-bezier(.2,.9,.3,1)",
      "spring": "cubic-bezier(.2,1.15,.4,1)",
      "exit": "cubic-bezier(.3,0,1,1)"
    },
    "duration": {
      "press": 140,
      "cardEnter": 360,
      "cardExit": 320,
      "pop": 280,
      "toast": 400,
      "toastExit": 300,
      "fade": 240,
      "toastVisible": 2600,
      "countUp": 1100,
      "bars": 560,
      "barStagger": 40,
      "progress": 960,
      "skeleton": 600,
      "spin": 900,
      "slider": 360,
      "switch": 280,
      "typeChar": 30,
      "navTabOut": 80,
      "navTabIn": 160,
      "navForward": 300,
      "navBack": 250,
      "navTaskOpen": 300,
      "navTaskClose": 250
    },
    "scale": {
      "press": 0.97
    }
  }
};
