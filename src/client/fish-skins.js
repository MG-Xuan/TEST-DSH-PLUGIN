/* Level-driven fish skins: "Deep-sea luminous spirits".
   Appearance is chosen by level only (plus an optional colour variant);
   numeric behaviour never reads from this module. */

const SKIN_DEFINITIONS = [
  {
    name: '星点灯鱼',
    top: 0.158,
    bot: 0.168,
    ped: 0.04,
    eyeR: 0.06,
    eyeY: 0.3,
    tail: 'fan',
    dorsal: 'tiny',
    anal: 'tiny',
    pectoral: 'leaf',
    pelvic: 'tiny',
    pattern: 'neon',
    whiskers: 0,
    crest: false,
    aura: 0.18,
    halo: false,
    haloRings: 0,
    starCount: 5,
    palette: {
      back: '#082238', upper: '#0f4a72', flank: '#248fbc', sheen: '#8fe8ff', belly: '#e9fbff',
      fin: '#4fc7ea', finEdge: '#b9f5ff', rim: '#e2fbff', detail: '#04131f', iris: '#8ff3ff',
      accent: '#9bf7ff', glow: '#6fe6ff',
    },
    variant: {
      back: '#3b1a12', upper: '#7c3b2c', flank: '#e08a5c', sheen: '#ffd7c2', belly: '#fff1e6',
      fin: '#f0a27a', finEdge: '#ffe0c8', rim: '#fff0e6', detail: '#2a0f09', iris: '#ffe0b8',
      accent: '#ffb27a', glow: '#ffb98a',
    },
  },
  {
    name: '流线银梭',
    top: 0.118,
    bot: 0.108,
    ped: 0.03,
    eyeR: 0.048,
    eyeY: 0.26,
    tail: 'crescent',
    dorsal: 'swept',
    anal: 'swept',
    pectoral: 'slim',
    pelvic: 'slim',
    pattern: 'iridescent',
    whiskers: 0,
    crest: false,
    aura: 0.16,
    halo: false,
    haloRings: 0,
    starCount: 4,
    palette: {
      back: '#142a55', upper: '#33528f', flank: '#8aa8dd', sheen: '#eef4ff', belly: '#ffffff',
      fin: '#8ea8e2', finEdge: '#e3edff', rim: '#f8fbff', detail: '#0c1830', iris: '#d8e3ff',
      accent: '#ff9ed8', glow: '#b9cfff',
    },
    variant: {
      back: '#3e2d12', upper: '#8a6a2c', flank: '#e3c47a', sheen: '#fff6dd', belly: '#fffaf0',
      fin: '#c8a458', finEdge: '#ffedbc', rim: '#fff7e6', detail: '#2e1f08', iris: '#ffeab0',
      accent: '#ffe3a1', glow: '#ffe1a8',
    },
  },
  {
    name: '赤金鲈',
    top: 0.166,
    bot: 0.176,
    ped: 0.038,
    eyeR: 0.048,
    eyeY: 0.28,
    tail: 'broad',
    dorsal: 'spiny',
    anal: 'spinySmall',
    pectoral: 'leaf',
    pelvic: 'leaf',
    pattern: 'bars',
    whiskers: 0,
    crest: false,
    aura: 0.14,
    halo: false,
    haloRings: 0,
    starCount: 0,
    palette: {
      back: '#40190e', upper: '#92451d', flank: '#e08a45', sheen: '#ffd291', belly: '#fff1d8',
      fin: '#bf5c29', finEdge: '#ffd58f', rim: '#ffe9c4', detail: '#240c05', iris: '#ffd479',
      accent: '#ffbe58', glow: '#ffb46b', bar: '#591a0c',
    },
    variant: {
      back: '#0f2b2a', upper: '#1f5a52', flank: '#3f9c8c', sheen: '#b8f0dd', belly: '#f0fff9',
      fin: '#2c8a7c', finEdge: '#a8f0dc', rim: '#e8fff8', detail: '#071a18', iris: '#ffe08a',
      accent: '#ffd27a', glow: '#7be8d0', bar: '#16332f',
    },
  },
  {
    name: '翡翠龙鱼',
    top: 0.1,
    bot: 0.104,
    ped: 0.028,
    eyeR: 0.045,
    eyeY: 0.24,
    tail: 'veil',
    dorsal: 'ribbon',
    anal: 'ribbon',
    pectoral: 'wing',
    pelvic: 'filament',
    pattern: 'scales',
    whiskers: 2,
    crest: false,
    aura: 0.3,
    halo: false,
    haloRings: 0,
    starCount: 0,
    palette: {
      back: '#052c27', upper: '#0e5c50', flank: '#2aa889', sheen: '#c9fff1', belly: '#f2fffb',
      fin: '#2a9c86', finEdge: '#a4ffe4', rim: '#ecfff9', detail: '#031b18', iris: '#ffd77a',
      accent: '#ffd166', glow: '#8affdf',
    },
    variant: {
      back: '#1a2c44', upper: '#3a6288', flank: '#9cc4e0', sheen: '#f0fbff', belly: '#ffffff',
      fin: '#6fa8cc', finEdge: '#e0f6ff', rim: '#f6fdff', detail: '#0c1c2c', iris: '#ffd77a',
      accent: '#ffe0a0', glow: '#bfeaff',
    },
  },
  {
    name: '紫渊鲲',
    top: 0.132,
    bot: 0.128,
    ped: 0.03,
    eyeR: 0.047,
    eyeY: 0.25,
    tail: 'doubleVeil',
    dorsal: 'sail',
    anal: 'sail',
    pectoral: 'wing',
    pelvic: 'filament',
    pattern: 'stars',
    whiskers: 2,
    crest: true,
    aura: 0.46,
    halo: false,
    haloRings: 0,
    starCount: 12,
    palette: {
      back: '#100b32', upper: '#2f2377', flank: '#6a50cf', sheen: '#e6d8ff', belly: '#f7f0ff',
      fin: '#8163ea', finEdge: '#ffd9f2', rim: '#f8eeff', detail: '#07041a', iris: '#ffd56a',
      accent: '#ffd56a', glow: '#b38cff',
    },
    variant: {
      back: '#331018', upper: '#7a2638', flank: '#d1607a', sheen: '#ffd7dc', belly: '#fff5f2',
      fin: '#c95a78', finEdge: '#ffe2b8', rim: '#fff0e8', detail: '#1f0710', iris: '#ffd56a',
      accent: '#ffd08a', glow: '#ff9ab8',
    },
  },
  {
    name: '太虚鲲',
    top: 0.136,
    bot: 0.132,
    ped: 0.03,
    eyeR: 0.049,
    eyeY: 0.25,
    tail: 'doubleVeil',
    dorsal: 'sail',
    anal: 'sail',
    pectoral: 'wing',
    pelvic: 'filament',
    pattern: 'stars',
    whiskers: 2,
    crest: true,
    aura: 0.62,
    halo: true,
    haloRings: 2,
    starCount: 12,
    palette: {
      back: '#130a34', upper: '#3b2488', flank: '#8a63e6', sheen: '#f6e9ff', belly: '#fff8ff',
      fin: '#b183ff', finEdge: '#ffe1a6', rim: '#fff3d6', detail: '#080316', iris: '#ffe08a',
      accent: '#ffd98a', glow: '#e3b8ff',
    },
    variant: {
      back: '#1c0a3e', upper: '#5b2a9c', flank: '#b06be6', sheen: '#ffe9ff', belly: '#fff7ff',
      fin: '#d98aff', finEdge: '#ffd9b8', rim: '#ffeedd', detail: '#0d0420', iris: '#ffe08a',
      accent: '#ffd9a0', glow: '#f0b0ff',
    },
  },
]

function buildResolved(definition) {
  const main = Object.freeze({ ...definition.palette })
  const alt = Object.freeze({ ...definition.palette, ...definition.variant })
  const base = {
    name: definition.name,
    top: definition.top,
    bot: definition.bot,
    ped: definition.ped,
    eyeR: definition.eyeR,
    eyeY: definition.eyeY,
    tail: definition.tail,
    dorsal: definition.dorsal,
    anal: definition.anal,
    pectoral: definition.pectoral,
    pelvic: definition.pelvic,
    pattern: definition.pattern,
    whiskers: definition.whiskers,
    crest: definition.crest,
    aura: definition.aura,
    halo: definition.halo,
    haloRings: definition.haloRings,
    starCount: definition.starCount,
  }
  return Object.freeze([
    Object.freeze({ ...base, variant: 0, palette: main }),
    Object.freeze({ ...base, variant: 1, palette: alt }),
  ])
}

export const FISH_SKINS = Object.freeze(SKIN_DEFINITIONS.map(buildResolved))

/** Returns the frozen skin for a level (1..), variant 0 = main, 1 = colour variant. */
export function skinForLevel(level, variant = 0) {
  const numeric = Number.isFinite(level) ? Math.floor(level) : 1
  const index = Math.max(0, Math.min(FISH_SKINS.length - 1, numeric - 1))
  return FISH_SKINS[index][variant === 1 ? 1 : 0]
}

/** Extra aura / star budget for levels beyond 6. Never mutates the frozen skin. */
export function mythicTuning(level, skin) {
  const tier = Number.isFinite(level) ? Math.max(0, Math.floor(level) - 6) : 0
  return {
    tier,
    aura: Math.min(1, skin.aura + tier * 0.15),
    starCount: Math.min(24, skin.starCount + tier * 2),
    haloRings: skin.halo ? Math.min(2, skin.haloRings) : 0,
  }
}
