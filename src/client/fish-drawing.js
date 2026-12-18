import { fishLevelForLength } from './fish-profile.js'
import { skinForLevel, mythicTuning } from './fish-skins.js'

const TAU = Math.PI * 2
const SNOUT_X = 0.5
const PEDUNCLE_X = -0.44
const BODY_SAMPLES = 36

/* Kept as a stable silhouette metric for tooling/tests; drawing uses per-level skin depth. */
const BODY_DEPTH_PROFILE = Object.freeze([
  [0, 0.007], [0.02, 0.022], [0.06, 0.054], [0.12, 0.081], [0.2, 0.097],
  [0.3, 0.107], [0.42, 0.112], [0.55, 0.106], [0.66, 0.095], [0.77, 0.076],
  [0.86, 0.059], [0.93, 0.042], [1, 0.029],
])

function cubicHermite(start, startSlope, end, endSlope, t) {
  const squared = t * t
  const cubed = squared * t
  return (2 * cubed - 3 * squared + 1) * start
    + (cubed - 2 * squared + t) * startSlope
    + (-2 * cubed + 3 * squared) * end
    + (cubed - squared) * endSlope
}

/** Half body depth (as a fraction of body length) at `progress` from snout to peduncle. */
export function fishBodyHalfDepth(progress) {
  const anchored = Math.min(1, Math.max(0, progress))
  const keys = BODY_DEPTH_PROFILE
  let index = 0
  while (index < keys.length - 2 && anchored > keys[index + 1][0]) index += 1
  const start = keys[index]
  const end = keys[index + 1]
  const span = end[0] - start[0]
  const previous = keys[Math.max(0, index - 1)]
  const next = keys[Math.min(keys.length - 1, index + 2)]
  const local = span === 0 ? 0 : (anchored - start[0]) / span
  const startSlope = index === 0 ? 0 : ((end[1] - previous[1]) / (end[0] - previous[0])) * span
  const endSlope = index + 1 === keys.length - 1
    ? 0
    : ((next[1] - start[1]) / (next[0] - start[0])) * span
  const depth = cubicHermite(start[1], startSlope, end[1], endSlope, local)
  return Math.min(0.13, Math.max(0.005, depth))
}

function wrapAngle(angle) {
  let wrapped = angle
  while (wrapped > Math.PI) wrapped -= TAU
  while (wrapped < -Math.PI) wrapped += TAU
  return wrapped
}

/** Maps a travel heading onto the visible pose of a side-view sprite. */
export function fishVisualPose(heading) {
  const normalized = wrapAngle(heading)
  const mirrored = Math.cos(normalized) < 0
  return {
    mirrored,
    rotation: mirrored ? wrapAngle(normalized - Math.PI) : normalized,
  }
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function hexToRgba(hex, alpha) {
  const value = parseInt(hex.slice(1), 16)
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`
}

function mixHex(hex, target, amount) {
  const a = parseInt(hex.slice(1), 16)
  const b = parseInt(target.slice(1), 16)
  const mix = (shift) => {
    const ca = (a >> shift) & 255
    const cb = (b >> shift) & 255
    return Math.round(ca + (cb - ca) * amount)
  }
  return `#${[16, 8, 0].map((shift) => mix(shift).toString(16).padStart(2, '0')).join('')}`
}

const mutedSkins = new WeakMap()
function mutedSkin(skin) {
  let muted = mutedSkins.get(skin)
  if (muted !== undefined) return muted
  const palette = {}
  for (const [key, value] of Object.entries(skin.palette)) {
    palette[key] = typeof value === 'string' && value.startsWith('#') ? mixHex(value, '#8e98a4', 0.58) : value
  }
  muted = Object.freeze({ ...skin, aura: 0, halo: false, haloRings: 0, palette: Object.freeze(palette) })
  mutedSkins.set(skin, muted)
  return muted
}

export function resolveFishSkin(fish) {
  const level = Number.isFinite(fish.level) ? fish.level : fishLevelForLength(fish.length)
  return skinForLevel(level, fish.variant ?? 0)
}

/* -------------------------------- shapes -------------------------------- */

function bodyShape(ctx, L, skin) {
  const top = skin.top * L
  const bot = skin.bot * L
  const ped = skin.ped * L
  const nx = L * 0.5
  const tx = -L * 0.4
  ctx.beginPath()
  ctx.moveTo(nx, -L * 0.004)
  ctx.bezierCurveTo(L * 0.43, -top * 0.62, L * 0.25, -top, L * 0.04, -top * 0.98)
  ctx.bezierCurveTo(-L * 0.14, -top * 0.98, -L * 0.3, -top * 0.44, tx, -ped)
  ctx.quadraticCurveTo(tx - L * 0.024, 0, tx, ped)
  ctx.bezierCurveTo(-L * 0.3, bot * 0.46, -L * 0.14, bot * 0.96, L * 0.04, bot * 0.98)
  ctx.bezierCurveTo(L * 0.25, bot * 1.02, L * 0.43, bot * 0.66, nx, L * 0.004)
  ctx.closePath()
}

function topEdge(ctx, L, skin) {
  const top = skin.top * L
  ctx.beginPath()
  ctx.moveTo(L * 0.49, -L * 0.004)
  ctx.bezierCurveTo(L * 0.43, -top * 0.62, L * 0.25, -top, L * 0.04, -top * 0.98)
  ctx.bezierCurveTo(-L * 0.14, -top * 0.98, -L * 0.3, -top * 0.44, -L * 0.4, -skin.ped * L)
}

function finFill(ctx, L, skin, alpha = 0.9) {
  const palette = skin.palette
  const g = ctx.createLinearGradient(L * 0.1, 0, -L * 0.45, 0)
  g.addColorStop(0, hexToRgba(palette.fin, alpha))
  g.addColorStop(0.55, hexToRgba(palette.fin, alpha * 0.72))
  g.addColorStop(1, hexToRgba(palette.finEdge, 0.5))
  return g
}

function drawTail(ctx, L, skin) {
  const palette = skin.palette
  const tx = -L * 0.39
  const ped = skin.ped * L
  ctx.save()
  ctx.fillStyle = finFill(ctx, L, skin)
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.35)
  ctx.lineWidth = Math.max(0.7, L * 0.006)
  if (skin.tail === 'fan') {
    ctx.beginPath()
    ctx.moveTo(tx, -ped)
    ctx.bezierCurveTo(tx - L * 0.1, -L * 0.13, tx - L * 0.21, -L * 0.2, tx - L * 0.29, -L * 0.165)
    ctx.quadraticCurveTo(tx - L * 0.2, -L * 0.055, tx - L * 0.17, 0)
    ctx.quadraticCurveTo(tx - L * 0.2, L * 0.055, tx - L * 0.29, L * 0.165)
    ctx.bezierCurveTo(tx - L * 0.21, L * 0.2, tx - L * 0.1, L * 0.13, tx, ped)
    ctx.closePath()
    ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.35
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.005)
    for (const k of [-0.5, -0.17, 0.17, 0.5]) {
      ctx.beginPath()
      ctx.moveTo(tx + L * 0.005, k * ped)
      ctx.quadraticCurveTo(tx - L * 0.1, k * L * 0.1, tx - L * 0.22, k * L * 0.17)
      ctx.stroke()
    }
    ctx.restore()
  } else if (skin.tail === 'crescent') {
    ctx.beginPath()
    ctx.moveTo(tx, -ped)
    ctx.bezierCurveTo(tx - L * 0.09, -L * 0.07, tx - L * 0.19, -L * 0.19, tx - L * 0.33, -L * 0.235)
    ctx.bezierCurveTo(tx - L * 0.24, -L * 0.12, tx - L * 0.15, -L * 0.035, tx - L * 0.185, 0)
    ctx.bezierCurveTo(tx - L * 0.15, L * 0.035, tx - L * 0.24, L * 0.13, tx - L * 0.33, L * 0.225)
    ctx.bezierCurveTo(tx - L * 0.19, L * 0.18, tx - L * 0.09, L * 0.07, tx, ped)
    ctx.closePath()
    ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.4
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.005)
    for (const k of [-0.55, -0.2, 0.2, 0.55]) {
      ctx.beginPath()
      ctx.moveTo(tx, k * ped)
      ctx.quadraticCurveTo(tx - L * 0.12, k * L * 0.1, tx - L * 0.28, k * L * 0.19)
      ctx.stroke()
    }
    ctx.restore()
  } else if (skin.tail === 'broad') {
    ctx.beginPath()
    ctx.moveTo(tx, -ped)
    ctx.bezierCurveTo(tx - L * 0.1, -L * 0.09, tx - L * 0.2, -L * 0.19, tx - L * 0.27, -L * 0.2)
    ctx.quadraticCurveTo(tx - L * 0.23, -L * 0.09, tx - L * 0.2, -L * 0.02)
    ctx.lineTo(tx - L * 0.195, L * 0.02)
    ctx.quadraticCurveTo(tx - L * 0.23, L * 0.09, tx - L * 0.27, L * 0.2)
    ctx.bezierCurveTo(tx - L * 0.2, L * 0.19, tx - L * 0.1, L * 0.09, tx, ped)
    ctx.closePath()
    ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.45
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.95)
    ctx.lineWidth = Math.max(0.6, L * 0.006)
    for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
      ctx.beginPath()
      ctx.moveTo(tx, k * ped)
      ctx.quadraticCurveTo(tx - L * 0.12, k * L * 0.11, tx - L * 0.25, k * L * 0.2)
      ctx.stroke()
    }
    ctx.restore()
  } else {
    const ribbons = skin.tail === 'veil'
      ? [[-0.1, -0.28, 0.3], [0.1, 0.26, -0.28]]
      : [[-0.12, -0.3, 0.42], [0.12, 0.28, -0.4], [0, 0.02, 0.22]]
    for (const [sy, amp, reach] of ribbons) {
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(tx, sy * ped)
      ctx.bezierCurveTo(tx - L * 0.1, sy * L * 0.06, tx - L * 0.19 + reach * L * 0.35, (sy * 0.55 + amp) * L * 0.55, tx - L * 0.4, (sy * 0.5 + amp) * L * 0.74)
      ctx.quadraticCurveTo(tx - L * 0.33, (sy * 0.6 + amp * 0.45) * L * 0.55, tx - L * 0.23, sy * L * 0.075)
      ctx.quadraticCurveTo(tx - L * 0.21, sy * L * 0.03, tx, sy * ped)
      ctx.closePath()
      const g = ctx.createLinearGradient(tx, 0, tx - L * 0.42, 0)
      g.addColorStop(0, hexToRgba(palette.fin, 0.82))
      g.addColorStop(0.6, hexToRgba(palette.fin, 0.5))
      g.addColorStop(1, hexToRgba(palette.finEdge, 0.22))
      ctx.fillStyle = g
      ctx.fill(); ctx.stroke()
      ctx.save()
      ctx.globalAlpha *= 0.35
      ctx.strokeStyle = hexToRgba(palette.finEdge, 0.85)
      ctx.lineWidth = Math.max(0.5, L * 0.004)
      ctx.beginPath()
      ctx.moveTo(tx - L * 0.02, sy * L * 0.02)
      ctx.quadraticCurveTo(tx - L * 0.17, (sy * 0.8 + amp * 0.5) * L * 0.4, tx - L * 0.35, (sy * 0.55 + amp) * L * 0.6)
      ctx.stroke()
      ctx.restore()
      ctx.restore()
    }
  }
  ctx.restore()
}

function drawDorsal(ctx, L, skin) {
  const palette = skin.palette
  const top = skin.top * L
  ctx.save()
  ctx.fillStyle = finFill(ctx, L, skin)
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.38)
  ctx.lineWidth = Math.max(0.6, L * 0.006)
  if (skin.dorsal === 'tiny') {
    ctx.beginPath()
    ctx.moveTo(L * 0.02, -top * 0.96)
    ctx.bezierCurveTo(-L * 0.01, -top * 1.55, -L * 0.07, -top * 1.42, -L * 0.095, -top * 0.9)
    ctx.closePath(); ctx.fill(); ctx.stroke()
  } else if (skin.dorsal === 'swept') {
    ctx.beginPath()
    ctx.moveTo(L * 0.1, -top * 0.84)
    ctx.bezierCurveTo(L * 0.06, -top * 1.9, -L * 0.02, -top * 2.05, -L * 0.11, -top * 1.9)
    ctx.quadraticCurveTo(-L * 0.075, -top * 1.18, -L * 0.12, -top * 0.86)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.4
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.004)
    for (const k of [0.02, -0.04, -0.095]) {
      ctx.beginPath()
      ctx.moveTo(k * L + L * 0.015, -top * 0.86)
      ctx.quadraticCurveTo(k * L - L * 0.005, -top * 1.35, k * L - L * 0.03, -top * 1.85)
      ctx.stroke()
    }
    ctx.restore()
  } else if (skin.dorsal === 'spiny') {
    ctx.beginPath()
    ctx.moveTo(L * 0.14, -top * 0.82)
    ctx.bezierCurveTo(L * 0.08, -top * 1.55, L * 0, -top * 1.95, -L * 0.09, -top * 2.02)
    ctx.quadraticCurveTo(-L * 0.09, -top * 1.55, -L * 0.14, -top * 1.45)
    ctx.quadraticCurveTo(-L * 0.135, -top * 1.12, -L * 0.19, -top * 1.02)
    ctx.lineTo(-L * 0.185, -top * 0.86)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    const spikes = [
      [0.115, 0.84, 0.072, 1.62], [0.045, 0.86, 0.012, 1.78], [-0.025, 0.88, -0.052, 1.8],
      [-0.09, 0.86, -0.118, 1.68], [-0.15, 0.85, -0.188, 1.36], [-0.19, 0.84, -0.238, 1.08],
    ]
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.92)
    ctx.lineWidth = Math.max(1, L * 0.012)
    ctx.lineCap = 'round'
    for (const [x0, y0, x1, y1] of spikes) {
      ctx.beginPath()
      ctx.moveTo(x0 * L, -top * y0)
      ctx.lineTo(x1 * L, -top * y1)
      ctx.stroke()
    }
  } else {
    const h = skin.dorsal === 'sail' ? 2.5 : 1.75
    const end = skin.dorsal === 'sail' ? -L * 0.3 : -L * 0.34
    ctx.beginPath()
    ctx.moveTo(L * 0.09, -top * 0.86)
    ctx.bezierCurveTo(L * 0.03, -top * h * 0.72, -L * 0.04, -top * h, -L * 0.12, -top * h * 0.92)
    ctx.bezierCurveTo(-L * 0.18, -top * h * 0.72, end + L * 0.05, -top * 1.6, end, -top * 0.95)
    ctx.quadraticCurveTo(-L * 0.25, -top * 1.12, -L * 0.19, -top * 0.9)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.36
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.004)
    for (let i = 1; i <= 4; i += 1) {
      const t = i / 5
      ctx.beginPath()
      ctx.moveTo(L * (0.07 - 0.16 * t), -top * 0.9)
      ctx.quadraticCurveTo(L * (-0.06 - 0.1 * t), -top * (1.5 + 0.5 * (1 - t)), end * (0.55 + 0.45 * t), -top * (1.3 + 0.5 * (1 - t)))
      ctx.stroke()
    }
    ctx.restore()
  }
  ctx.restore()
}

function drawAnal(ctx, L, skin) {
  const palette = skin.palette
  const bot = skin.bot * L
  ctx.save()
  ctx.fillStyle = finFill(ctx, L, skin)
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.32)
  ctx.lineWidth = Math.max(0.6, L * 0.006)
  if (skin.anal === 'tiny') {
    ctx.beginPath()
    ctx.moveTo(-L * 0.06, bot * 0.9)
    ctx.bezierCurveTo(-L * 0.11, bot * 1.5, -L * 0.17, bot * 1.38, -L * 0.19, bot * 0.62)
    ctx.closePath(); ctx.fill(); ctx.stroke()
  } else if (skin.anal === 'swept' || skin.anal === 'spinySmall') {
    const h = skin.anal === 'spinySmall' ? 1.4 : 1.55
    ctx.beginPath()
    ctx.moveTo(L * 0.005, bot * 0.88)
    ctx.bezierCurveTo(-L * 0.02, bot * h, -L * 0.09, bot * h, -L * 0.13, bot * 0.9)
    ctx.lineTo(-L * 0.13, bot * 0.86)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    if (skin.anal === 'spinySmall') {
      ctx.strokeStyle = hexToRgba(palette.finEdge, 0.8)
      ctx.lineWidth = Math.max(0.8, L * 0.009)
      ctx.lineCap = 'round'
      for (const [x0, x1] of [[-0.015, -0.045], [-0.06, -0.095]]) {
        ctx.beginPath()
        ctx.moveTo(x0 * L, bot * 0.88)
        ctx.lineTo(x1 * L, bot * h * 0.98)
        ctx.stroke()
      }
    }
  } else {
    ctx.beginPath()
    ctx.moveTo(-L * 0.02, bot * 0.9)
    ctx.bezierCurveTo(-L * 0.07, bot * 1.85, -L * 0.22, bot * 2.35, -L * 0.35, bot * 2.05)
    ctx.quadraticCurveTo(-L * 0.25, bot * 1.35, -L * 0.24, bot * 0.72)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.34
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.004)
    for (let i = 0; i < 4; i += 1) {
      const t = i / 3
      ctx.beginPath()
      ctx.moveTo((-0.035 - 0.05 * t) * L, bot * 0.9)
      ctx.quadraticCurveTo((-0.12 - 0.06 * t) * L, bot * 1.5, (-0.22 - 0.1 * t) * L, bot * (1.5 + 0.45 * t))
      ctx.stroke()
    }
    ctx.restore()
  }
  ctx.restore()
}

function drawPelvic(ctx, L, skin) {
  const bot = skin.bot * L
  ctx.save()
  ctx.fillStyle = finFill(ctx, L, skin, 0.8)
  ctx.strokeStyle = hexToRgba(skin.palette.finEdge, 0.3)
  ctx.lineWidth = Math.max(0.5, L * 0.005)
  if (skin.pelvic === 'filament') {
    ctx.beginPath()
    ctx.moveTo(L * 0.06, bot * 0.92)
    ctx.bezierCurveTo(0, bot * 1.9, -L * 0.12, bot * 2.45, -L * 0.27, bot * 2.25)
    ctx.bezierCurveTo(-L * 0.14, bot * 1.75, -L * 0.03, bot * 1.28, L * 0.03, bot * 0.94)
    ctx.closePath(); ctx.fill(); ctx.stroke()
  } else {
    ctx.beginPath()
    ctx.moveTo(L * 0.07, bot * 0.9)
    ctx.quadraticCurveTo(0, bot * 1.55, -L * 0.09, bot * 1.42)
    ctx.quadraticCurveTo(-L * 0.04, bot * 1.1, L * 0.02, bot * 0.9)
    ctx.closePath(); ctx.fill(); ctx.stroke()
  }
  ctx.restore()
}

function drawCrest(ctx, L, skin) {
  if (!skin.crest) return
  const top = skin.top * L
  ctx.save()
  const g = ctx.createLinearGradient(0, -top * 2.2, 0, -top * 0.8)
  g.addColorStop(0, hexToRgba('#fff3cf', 0.95))
  g.addColorStop(0.6, hexToRgba(skin.palette.accent, 0.9))
  g.addColorStop(1, hexToRgba(skin.palette.accent, 0.2))
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.moveTo(L * 0.16, -top * 0.9)
  ctx.bezierCurveTo(L * 0.13, -top * 1.55, L * 0.06, -top * 2, -L * 0.015, -top * 2.25)
  ctx.bezierCurveTo(L * 0.01, -top * 1.8, -L * 0.005, -top * 1.5, -L * 0.05, -top * 1.35)
  ctx.bezierCurveTo(-L * 0.005, -top * 1.32, L * 0.025, -top * 1.15, L * 0.03, -top * 0.9)
  ctx.closePath(); ctx.fill()
  ctx.restore()
}

function drawPattern(ctx, L, skin, tuning) {
  const palette = skin.palette
  const top = skin.top * L
  const bot = skin.bot * L
  ctx.save()
  bodyShape(ctx, L, skin)
  ctx.clip()
  if (skin.pattern === 'neon') {
    const g = ctx.createLinearGradient(L * 0.42, 0, -L * 0.4, 0)
    g.addColorStop(0, hexToRgba(palette.accent, 0.12))
    g.addColorStop(0.2, hexToRgba(palette.accent, 0.95))
    g.addColorStop(0.8, hexToRgba(palette.accent, 0.9))
    g.addColorStop(1, hexToRgba(palette.accent, 0.2))
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(L * 0.42, -L * 0.012)
    ctx.bezierCurveTo(L * 0.2, -L * 0.055, -L * 0.1, -L * 0.045, -L * 0.37, -L * 0.01)
    ctx.lineTo(-L * 0.37, L * 0.022)
    ctx.bezierCurveTo(-L * 0.1, L * 0.03, L * 0.2, L * 0.03, L * 0.42, L * 0.02)
    ctx.closePath(); ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.85)'
    for (const [x, y, r] of [[0.26, -0.075, 0.012], [0.12, 0.07, 0.01], [-0.04, -0.08, 0.013], [-0.19, 0.06, 0.011], [-0.29, -0.06, 0.009]]) {
      ctx.beginPath(); ctx.arc(x * L, y * L, Math.max(1, r * L), 0, TAU); ctx.fill()
    }
  } else if (skin.pattern === 'iridescent') {
    const g = ctx.createLinearGradient(L * 0.38, 0, -L * 0.36, 0)
    g.addColorStop(0, 'rgba(255,255,255,0)')
    g.addColorStop(0.22, hexToRgba('#ff9ed8', 0.78))
    g.addColorStop(0.5, hexToRgba('#b8f2ff', 0.75))
    g.addColorStop(0.78, hexToRgba(palette.accent, 0.68))
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(L * 0.4, L * 0.01)
    ctx.bezierCurveTo(L * 0.15, -L * 0.06, -L * 0.12, -L * 0.05, -L * 0.38, -L * 0.005)
    ctx.lineTo(-L * 0.38, L * 0.035)
    ctx.bezierCurveTo(-L * 0.12, L * 0.045, L * 0.15, L * 0.04, L * 0.4, L * 0.03)
    ctx.closePath(); ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.9)'
    for (const [x, y, r] of [[0.2, -0.05, 0.008], [0.03, 0.04, 0.007], [-0.13, -0.04, 0.008], [-0.26, 0.03, 0.006]]) {
      ctx.beginPath(); ctx.arc(x * L, y * L, Math.max(0.8, r * L), 0, TAU); ctx.fill()
    }
  } else if (skin.pattern === 'bars') {
    ctx.fillStyle = hexToRgba(palette.bar, 0.72)
    for (const bx of [0.255, 0.135, 0.015, -0.105, -0.225, -0.325]) {
      const w = 0.038
      ctx.beginPath()
      ctx.moveTo(bx * L, -top * 1.02)
      ctx.bezierCurveTo((bx + w * 0.35) * L, -top * 0.35, (bx + w * 0.35) * L, bot * 0.35, bx * L, bot * 1.02)
      ctx.lineTo((bx - w) * L, bot * 1.02)
      ctx.bezierCurveTo((bx - w * 0.7) * L, bot * 0.3, (bx - w * 0.7) * L, -top * 0.3, (bx - w) * L, -top * 1.02)
      ctx.closePath(); ctx.fill()
    }
    ctx.fillStyle = hexToRgba(palette.bar, 0.38)
    ctx.beginPath(); ctx.ellipse(L * 0.32, -top * 0.16, L * 0.1, L * 0.045, -0.15, 0, TAU); ctx.fill()
  } else if (skin.pattern === 'scales') {
    ctx.strokeStyle = hexToRgba(palette.sheen, 0.28)
    ctx.lineWidth = Math.max(0.7, L * 0.006)
    const stepX = L * 0.062
    const stepY = L * 0.055
    for (let row = -2; row <= 2; row += 1) {
      for (let col = 0; col < 11; col += 1) {
        const cx = L * (0.2 - col * 0.052) + (row % 2 ? stepX * 0.5 : 0)
        const cy = row * stepY + L * 0.02
        ctx.beginPath()
        ctx.arc(cx - L * 0.02, cy, stepY * 0.72, -1.15, 1.15)
        ctx.stroke()
      }
    }
    const g = ctx.createLinearGradient(L * 0.4, 0, -L * 0.38, 0)
    g.addColorStop(0, 'rgba(255,255,255,0)')
    g.addColorStop(0.25, hexToRgba(palette.accent, 0.78))
    g.addColorStop(0.85, hexToRgba(palette.accent, 0.5))
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(-L * 0.4, -L * 0.004, L * 0.82, L * 0.02)
  } else if (skin.pattern === 'stars') {
    const patch = ctx.createRadialGradient(L * 0.16, -top * 0.42, 0, L * 0.16, -top * 0.42, L * 0.28)
    patch.addColorStop(0, hexToRgba(palette.accent, 0.55))
    patch.addColorStop(0.55, hexToRgba(palette.accent, 0.18))
    patch.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = patch
    ctx.beginPath(); ctx.ellipse(L * 0.14, -top * 0.35, L * 0.24, L * 0.12, -0.2, 0, TAU); ctx.fill()
    ctx.strokeStyle = hexToRgba(palette.accent, 0.55)
    ctx.lineWidth = Math.max(0.8, L * 0.005)
    ctx.beginPath()
    ctx.moveTo(L * 0.34, -top * 0.05); ctx.lineTo(L * 0.12, -top * 0.22); ctx.lineTo(-L * 0.06, -top * 0.08); ctx.lineTo(-L * 0.24, -top * 0.2)
    ctx.stroke()
    const baseStars = [
      [0.34, -0.1, 0.01], [0.12, -0.25, 0.013], [-0.06, -0.11, 0.009], [-0.24, -0.23, 0.012],
      [0.24, 0.12, 0.01], [0.04, 0.14, 0.009], [-0.14, 0.1, 0.011], [-0.3, -0.02, 0.008],
      [0.4, 0.02, 0.007], [-0.02, -0.3, 0.007], [0.2, -0.02, 0.006], [-0.2, 0.18, 0.006],
    ]
    const count = Math.max(0, Math.min(24, tuning.starCount || baseStars.length))
    ctx.fillStyle = hexToRgba('#fff6dc', 0.95)
    for (let i = 0; i < count; i += 1) {
      const [x, y, r] = baseStars[i % baseStars.length]
      const offset = i >= baseStars.length ? ((i * 0.37) % 0.12) - 0.06 : 0
      ctx.beginPath()
      ctx.arc((x + offset) * L, (y + offset * 0.7) * L, Math.max(0.9, r * L), 0, TAU)
      ctx.fill()
    }
  }
  ctx.restore()
}

function drawBody(ctx, L, skin) {
  const palette = skin.palette
  const top = skin.top * L
  const bot = skin.bot * L
  ctx.save()
  bodyShape(ctx, L, skin)
  const g = ctx.createLinearGradient(0, -top * 1.06, 0, bot * 1.06)
  g.addColorStop(0, palette.back)
  g.addColorStop(0.26, palette.upper)
  g.addColorStop(0.58, palette.flank)
  g.addColorStop(0.84, palette.sheen)
  g.addColorStop(1, palette.belly)
  ctx.fillStyle = g
  ctx.fill()
  ctx.strokeStyle = hexToRgba(palette.detail, 0.35)
  ctx.lineWidth = Math.max(0.8, L * 0.009)
  ctx.stroke()

  ctx.save()
  bodyShape(ctx, L, skin)
  ctx.clip()
  const sheen = ctx.createRadialGradient(L * 0.1, -top * 0.5, 0, L * 0.1, -top * 0.5, L * 0.42)
  sheen.addColorStop(0, hexToRgba(palette.rim, 0.34))
  sheen.addColorStop(0.5, hexToRgba(palette.sheen, 0.12))
  sheen.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = sheen
  ctx.fillRect(-L * 0.55, -L * 0.6, L * 1.2, L * 1.2)
  const belly = ctx.createLinearGradient(0, bot * 0.1, 0, bot * 1.1)
  belly.addColorStop(0, hexToRgba(palette.detail, 0))
  belly.addColorStop(1, hexToRgba(palette.detail, 0.22))
  ctx.fillStyle = belly
  ctx.fillRect(-L * 0.55, -L * 0.6, L * 1.2, L * 1.2)
  ctx.restore()

  ctx.save()
  topEdge(ctx, L, skin)
  ctx.strokeStyle = hexToRgba(palette.rim, 0.55)
  ctx.lineWidth = Math.max(1, L * 0.012)
  ctx.lineCap = 'round'
  ctx.stroke()
  ctx.restore()

  ctx.save()
  ctx.strokeStyle = hexToRgba(palette.detail, 0.36)
  ctx.lineWidth = Math.max(0.8, L * 0.007)
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(L * 0.215, -top * 0.66)
  ctx.quadraticCurveTo(L * 0.27, 0, L * 0.195, bot * 0.56)
  ctx.stroke()
  ctx.strokeStyle = hexToRgba(palette.rim, 0.3)
  ctx.lineWidth = Math.max(0.6, L * 0.005)
  ctx.beginPath()
  ctx.moveTo(L * 0.235, -top * 0.56)
  ctx.quadraticCurveTo(L * 0.285, 0, L * 0.215, bot * 0.46)
  ctx.stroke()
  ctx.restore()

  ctx.save()
  ctx.strokeStyle = hexToRgba(palette.detail, 0.55)
  ctx.lineWidth = Math.max(0.9, L * 0.008)
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(L * 0.495, L * 0.004)
  ctx.quadraticCurveTo(L * 0.47, L * 0.028, L * 0.445, L * 0.02)
  ctx.stroke()
  ctx.restore()

  ctx.restore()
}

function drawPectoral(ctx, L, skin) {
  const palette = skin.palette
  const top = skin.top * L
  ctx.save()
  ctx.translate(L * 0.175, top * 0.22)
  ctx.rotate(0.32)
  ctx.fillStyle = finFill(ctx, L, skin, 0.78)
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.34)
  ctx.lineWidth = Math.max(0.5, L * 0.005)
  ctx.beginPath()
  ctx.moveTo(0, 0)
  if (skin.pectoral === 'wing') {
    ctx.bezierCurveTo(-L * 0.04, L * 0.07, -L * 0.17, L * 0.17, -L * 0.25, L * 0.21)
    ctx.quadraticCurveTo(-L * 0.14, L * 0.1, -L * 0.11, L * 0.02)
  } else if (skin.pectoral === 'slim') {
    ctx.bezierCurveTo(-L * 0.03, L * 0.04, -L * 0.13, L * 0.09, -L * 0.19, L * 0.1)
    ctx.quadraticCurveTo(-L * 0.09, L * 0.05, -L * 0.07, L * 0.005)
  } else {
    ctx.bezierCurveTo(-L * 0.03, L * 0.055, -L * 0.115, L * 0.125, -L * 0.165, L * 0.145)
    ctx.quadraticCurveTo(-L * 0.085, L * 0.07, -L * 0.075, L * 0.012)
  }
  ctx.closePath(); ctx.fill(); ctx.stroke()
  ctx.save()
  ctx.globalAlpha *= 0.35
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.85)
  ctx.lineWidth = Math.max(0.5, L * 0.004)
  const reach = skin.pectoral === 'wing' ? 0.21 : 0.13
  ctx.beginPath()
  ctx.moveTo(-L * 0.015, L * 0.008)
  ctx.quadraticCurveTo(-L * 0.06, L * reach * 0.62, -L * reach * 0.9, L * reach * 0.85)
  ctx.stroke()
  ctx.restore()
  ctx.restore()
}

function drawWhiskers(ctx, L, skin, sway) {
  if (!skin.whiskers) return
  const palette = skin.palette
  const bot = skin.bot * L
  ctx.save()
  ctx.lineCap = 'round'
  ctx.strokeStyle = hexToRgba(palette.accent, 0.85)
  ctx.lineWidth = Math.max(1, L * 0.009)
  ctx.beginPath()
  ctx.moveTo(L * 0.43, bot * 0.24)
  ctx.bezierCurveTo(L * 0.46, bot * 0.75, L * 0.34 + sway * L * 0.03, bot * 1.05, L * 0.24 + sway * L * 0.05, bot * 1.2)
  ctx.stroke()
  ctx.save()
  ctx.globalAlpha *= 0.7
  ctx.beginPath()
  ctx.moveTo(L * 0.445, bot * 0.2)
  ctx.bezierCurveTo(L * 0.52, bot * 0.6, L * 0.46 + sway * L * 0.03, bot * 0.92, L * 0.38 + sway * L * 0.04, bot * 1.04)
  ctx.stroke()
  ctx.restore()
  ctx.restore()
}

function drawEye(ctx, L, skin) {
  const palette = skin.palette
  const top = skin.top * L
  const ex = L * 0.325
  const ey = -top * skin.eyeY
  const R = L * skin.eyeR
  ctx.save()
  const glow = ctx.createRadialGradient(ex, ey, R * 0.4, ex, ey, R * 2.4)
  glow.addColorStop(0, hexToRgba(palette.glow, 0.34))
  glow.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = glow
  ctx.beginPath(); ctx.arc(ex, ey, R * 2.4, 0, TAU); ctx.fill()

  ctx.fillStyle = hexToRgba(palette.detail, 0.55)
  ctx.beginPath(); ctx.arc(ex, ey, R * 1.22, 0, TAU); ctx.fill()
  const iris = ctx.createRadialGradient(ex - R * 0.2, ey - R * 0.25, R * 0.1, ex, ey, R)
  iris.addColorStop(0, '#ffffff')
  iris.addColorStop(0.35, palette.iris)
  iris.addColorStop(1, hexToRgba(palette.detail, 0.95))
  ctx.fillStyle = iris
  ctx.beginPath(); ctx.arc(ex, ey, R, 0, TAU); ctx.fill()
  ctx.fillStyle = '#050b14'
  ctx.beginPath(); ctx.arc(ex + R * 0.06, ey + R * 0.02, R * 0.56, 0, TAU); ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,0.92)'
  ctx.beginPath(); ctx.arc(ex - R * 0.22, ey - R * 0.28, Math.max(0.8, R * 0.24), 0, TAU); ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  ctx.beginPath(); ctx.arc(ex + R * 0.3, ey + R * 0.36, Math.max(0.5, R * 0.12), 0, TAU); ctx.fill()
  ctx.restore()
}

function drawAura(ctx, L, skin, tuning) {
  if (tuning.aura <= 0.02) return
  ctx.save()
  const palette = skin.palette
  const R = L * 0.62
  const g = ctx.createRadialGradient(0, 0, R * 0.15, 0, 0, R * 1.25)
  g.addColorStop(0, hexToRgba(palette.glow, tuning.aura * 0.55))
  g.addColorStop(0.55, hexToRgba(palette.glow, tuning.aura * 0.2))
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.beginPath(); ctx.ellipse(0, 0, R * 1.35, R * 0.9, 0, 0, TAU); ctx.fill()

  if (skin.halo && tuning.haloRings > 0) {
    ctx.save()
    ctx.strokeStyle = hexToRgba('#ffe3a6', 0.55)
    ctx.lineWidth = Math.max(1, L * 0.008)
    ctx.beginPath()
    ctx.ellipse(-L * 0.02, -L * 0.01, L * 0.58, L * 0.36, -0.12, 0.35, TAU - 0.55)
    ctx.stroke()
    if (tuning.haloRings > 1) {
      ctx.save()
      ctx.globalAlpha *= 0.45
      ctx.beginPath()
      ctx.ellipse(-L * 0.02, -L * 0.01, L * 0.68, L * 0.43, 0.1, 0.6, Math.PI * 1.85)
      ctx.stroke()
      ctx.restore()
    }
    ctx.restore()
  }
  ctx.restore()
}

/* Q3 simplified rendering: flat shapes, no gradients/aura/pattern detail. */
function drawFlatFish(ctx, L, skin, tailPhase) {
  const palette = skin.palette
  const top = skin.top * L
  const bot = skin.bot * L
  ctx.save()
  ctx.rotate(Math.sin(tailPhase) * 0.02)
  ctx.fillStyle = palette.fin
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.5)
  ctx.lineWidth = Math.max(0.8, L * 0.008)
  const tailLen = skin.tail === 'veil' || skin.tail === 'doubleVeil' ? 0.52 : skin.tail === 'crescent' ? 0.34 : 0.27
  ctx.beginPath()
  ctx.moveTo(-L * 0.39, -L * skin.ped)
  ctx.lineTo(-L * 0.39 - L * tailLen, -L * skin.ped * 5.5)
  ctx.lineTo(-L * 0.39 - L * tailLen * 0.82, 0)
  ctx.lineTo(-L * 0.39 - L * tailLen, L * skin.ped * 5.5)
  ctx.lineTo(-L * 0.39, L * skin.ped)
  ctx.closePath(); ctx.fill(); ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(L * 0.08, -top * 0.85)
  ctx.lineTo(-L * 0.05, -top * (skin.dorsal === 'sail' ? 2.3 : 1.8))
  ctx.lineTo(-L * 0.18, -top * 0.88)
  ctx.closePath(); ctx.fill(); ctx.stroke()

  bodyShape(ctx, L, skin)
  ctx.fillStyle = palette.flank
  ctx.fill()
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.55)
  ctx.lineWidth = Math.max(0.8, L * 0.008)
  ctx.stroke()
  ctx.save()
  bodyShape(ctx, L, skin)
  ctx.clip()
  ctx.fillStyle = palette.belly
  ctx.globalAlpha *= 0.55
  ctx.beginPath()
  ctx.ellipse(-L * 0.02, bot * 0.72, L * 0.34, bot * 0.45, 0, 0, TAU)
  ctx.fill()
  ctx.restore()

  ctx.fillStyle = hexToRgba(palette.detail, 0.72)
  ctx.beginPath(); ctx.arc(L * 0.325, -top * skin.eyeY, L * skin.eyeR, 0, TAU); ctx.fill()
  ctx.restore()
}

/* ------------------------------ fish entry ------------------------------ */

function drawFishBody(ctx, fish, skin, tuning, simple) {
  const L = fish.length
  ctx.save()
  ctx.translate(fish.x, fish.y)
  const pose = fishVisualPose(fish.heading)
  const tailPhase = fish.tailPhase ?? 0
  ctx.rotate(pose.rotation + Math.sin(tailPhase - 0.7) * 0.03)
  if (pose.mirrored) ctx.scale(-1, 1)
  if (fish.bellyUp) ctx.scale(1, -1)

  const bank = clampNumber((fish.turnRate ?? 0) * 0.11, -0.6, 0.6)
  if (bank !== 0) ctx.scale(1, 1 - Math.abs(bank) * 0.18)
  const gulp = fish.gulp ?? 0
  if (gulp > 0.01) ctx.scale(1 + gulp * 0.06, 1 - gulp * 0.05)
  ctx.translate(0, Math.sin(tailPhase + 0.9) * L * 0.006)

  if (simple) {
    drawFlatFish(ctx, L, skin, tailPhase)
    ctx.restore()
    return
  }

  const alpha = clampNumber(fish.fade ?? 1, 0, 1) * (fish.opacity ?? 1)
  ctx.globalAlpha *= alpha
  const sway = Math.sin(tailPhase - 0.5)
  drawAura(ctx, L, skin, tuning)

  ctx.save()
  ctx.translate(-L * 0.39, 0)
  ctx.rotate(sway * 0.13)
  ctx.translate(L * 0.39, 0)
  drawTail(ctx, L, skin)
  ctx.restore()

  ctx.save()
  ctx.rotate(sway * 0.025)
  drawDorsal(ctx, L, skin)
  drawAnal(ctx, L, skin)
  ctx.restore()

  drawPelvic(ctx, L, skin)
  drawCrest(ctx, L, skin)
  drawBody(ctx, L, skin)
  drawPattern(ctx, L, skin, tuning)
  drawPectoral(ctx, L, skin)
  drawWhiskers(ctx, L, skin, sway)
  drawEye(ctx, L, skin)
  ctx.restore()
}

/** Draws one lit, anatomically shaded fish in local screen coordinates. */
export function drawOfficialFish(context, fish) {
  const fade = fish.fade ?? 1
  if (fade <= 0.01) return
  const level = Number.isFinite(fish.level) ? fish.level : fishLevelForLength(fish.length)
  const skin = fish.skinOverride ?? skinForLevel(level, fish.variant ?? 0)
  const tuning = mythicTuning(level, skin)
  drawFishBody(context, fish, skin, tuning, fish.renderSimple === true)
}

/** Level-aware preview helper used by documentation/design checks. */
export function drawFishSkinSample(context, skin, options = {}) {
  const level = options.level ?? 1
  const tuning = mythicTuning(level, skin)
  drawFishBody(context, {
    x: options.x ?? 0,
    y: options.y ?? 0,
    heading: options.heading ?? 0,
    length: options.length ?? 120,
    turnRate: 0,
    gulp: 0,
    fade: 1,
    opacity: 1,
    tailPhase: options.tailPhase ?? 0,
    renderSimple: options.simple === true,
  }, skin, tuning, options.simple === true)
}

/** A belly-up carcass drawn with the deceased fish's skin, desaturated and without aura. */
export function drawFishCorpse(context, corpse, simple = false) {
  const ratio = corpse.maxBiomass > 0 ? clampNumber(corpse.biomass / corpse.maxBiomass, 0, 1) : 0
  const level = corpse.level ?? fishLevelForLength(corpse.length)
  const baseSkin = skinForLevel(level, corpse.variant ?? 0)
  const skin = mutedSkin(baseSkin)
  const tuning = { ...mythicTuning(level, baseSkin), aura: 0, haloRings: 0, starCount: 0 }
  const length = corpse.length * (0.62 + 0.38 * ratio)
  const phase = corpse.phase ?? 0
  drawFishBody(context, {
    x: corpse.x,
    y: corpse.y + Math.sin(phase) * 1.2,
    heading: corpse.heading + Math.sin(phase * 0.7) * 0.04,
    length,
    level,
    variant: corpse.variant ?? 0,
    skinOverride: skin,
    turnRate: 0,
    gulp: 0,
    tailPhase: 0,
    bellyUp: true,
    fade: 0.55 + 0.35 * ratio,
    opacity: 1,
    renderSimple: simple,
  }, skin, tuning, simple)
}

/** Small drifting prawn: curved shell, tail fan and long antennae. */
export function drawShrimp(context, shrimp, palette) {
  const length = shrimp.size
  context.save()
  context.translate(shrimp.x, shrimp.y)
  context.rotate(shrimp.heading)

  context.globalAlpha = 0.9
  context.fillStyle = palette.body
  context.beginPath()
  context.moveTo(length * 0.4, -length * 0.06)
  context.bezierCurveTo(length * 0.34, -length * 0.22, length * 0.08, -length * 0.26, -length * 0.12, -length * 0.18)
  context.bezierCurveTo(-length * 0.32, -length * 0.1, -length * 0.42, -length * 0.02, -length * 0.42, length * 0.04)
  context.bezierCurveTo(-length * 0.24, length * 0.16, length * 0.04, length * 0.22, length * 0.22, length * 0.1)
  context.bezierCurveTo(length * 0.34, length * 0.04, length * 0.42, -length * 0.02, length * 0.4, -length * 0.06)
  context.closePath()
  context.fill()
  context.strokeStyle = palette.shell
  context.globalAlpha = 0.35
  context.lineWidth = Math.max(0.3, length * 0.02)
  context.stroke()

  context.globalAlpha = 0.7
  context.fillStyle = palette.shell
  context.beginPath()
  context.moveTo(-length * 0.38, length * 0.02)
  context.lineTo(-length * 0.68, -length * 0.16)
  context.lineTo(-length * 0.6, length * 0.02)
  context.lineTo(-length * 0.66, length * 0.16)
  context.closePath()
  context.fill()

  context.globalAlpha = 0.55
  context.strokeStyle = palette.detail
  context.lineWidth = Math.max(0.3, length * 0.018)
  for (let leg = 0; leg < 3; leg += 1) {
    const x = length * (0.14 - leg * 0.13)
    context.beginPath()
    context.moveTo(x, length * 0.15)
    context.lineTo(x - length * 0.05, length * 0.36)
    context.stroke()
  }

  context.globalAlpha = 0.6
  context.strokeStyle = palette.shell
  context.lineWidth = Math.max(0.3, length * 0.02)
  context.beginPath()
  context.moveTo(length * 0.36, -length * 0.04)
  context.quadraticCurveTo(length * 0.7, -length * 0.3, length * 0.82, -length * 0.08)
  context.moveTo(length * 0.36, length * 0.02)
  context.quadraticCurveTo(length * 0.62, length * 0.26, length * 0.5, length * 0.34)
  context.stroke()

  context.globalAlpha = 0.95
  context.fillStyle = palette.eye
  context.beginPath()
  context.arc(length * 0.28, -length * 0.05, Math.max(0.55, length * 0.075), 0, TAU)
  context.fill()
  context.globalAlpha = 0.8
  context.fillStyle = palette.shell
  context.beginPath()
  context.arc(length * 0.305, -length * 0.075, Math.max(0.2, length * 0.024), 0, TAU)
  context.fill()
  context.restore()
}
