const LEVEL_BASE_THRESHOLD = 36
const LEVEL_STEP = 20

export function fishLevelForLength(length) {
  if (!(length >= LEVEL_BASE_THRESHOLD)) return 1
  return 2 + Math.floor((length - LEVEL_BASE_THRESHOLD) / LEVEL_STEP)
}

const freezeFishSpec = (spec) => Object.freeze({ ...spec })

export const OFFICIAL_FISH_PROFILE = Object.freeze({
  frameInterval: 1000 / 30,
  maxPixelRatio: 2,
  minWidth: 768,
  resizeDelay: 150,
  boundaryPadding: 12,
  boundaryLookAhead: 72,
  boundaryWeight: 2.8,
  mouseAvoidRadius: 150,
  mouseAvoidWeight: 2.4,
  maxTurnRate: 1.9,
  wanderAngle: Math.PI * 0.55,
  wanderMinSeconds: 1.4,
  wanderMaxSeconds: 3.4,
  tailFrequency: 2.2,
  fluidRadius: 0.065,
  fluidStrength: 0.55,

  levels: Object.freeze({
    baseThreshold: LEVEL_BASE_THRESHOLD,
    step: LEVEL_STEP,
    maxLength: Infinity,
  }),

  growth: Object.freeze({
    perShrimp: 2.0,
    fromPreyFactor: 0.25,
    minFromPrey: 2,
    perCorpseBite: 1,
  }),

  starvation: Object.freeze({
    seconds: 60,
  }),

  schooling: Object.freeze({
    separationRadius: 38,
    separationWeight: 1,
    personalSpaceFactor: 0.72,
    separationStrength: 8,
    alignmentWeight: 1.2,
    cohesionWeight: 0.9,
    pairAlignmentWeight: 1.35,
    pairCohesionWeight: 1,
    horizontalBias: 0.4,
    fleeRadius: 220,
    fleeWeight: 4.6,
    panicSeconds: 2.2,
    panicSpeedBoost: 1.5,
    startleSeconds: 0.6,
    startleSpeedBoost: 2.0,
    fleeTurnBoost: 1.7,
    pointerScareRadius: 260,
    pointerFleeRadius: 170,
    pointerFleeWeight: 8,
    pointerEscapeWeight: 4,
    pointerPanicSeconds: 1.8,
    panicCohesionScale: 0.25,
  }),

  speed: Object.freeze({
    levelGain: 0.15,
  }),

  hunting: Object.freeze({
    huntRadius: 340,
    sprintRadius: 280,
    sprintSpeed: 2.0,
    sprintAcceleration: 6,
    sprintStaminaSeconds: 1.15,
    sprintRecoverySeconds: 2.2,
    satietySeconds: 25,
    biteRadius: 15,
    biteLengthFactor: 0.16,
    mouthLengthFactor: 0.42,
    chaseDesire: 3.4,
  }),

  feeding: Object.freeze({
    foodWeight: 1.8,
    rushSpeed: 1.45,
    shrimpDetectRadius: 150,
    shrimpEatLengthFactor: 0.3,
    corpseDetectRadius: 900,
    corpseBiteRadiusFactor: 0.35,
    corpseBiteCooldown: 0.6,
  }),

  corpse: Object.freeze({
    decaySeconds: 60,
    emergencyDecaySeconds: 30,
    maxCount: 6,
    biomassMin: 6,
    biomassFactor: 0.16,
  }),

  shrimp: Object.freeze({
    count: 7,
    length: 14,
    speed: 9,
    minCount: 6,
    maxCount: 10,
    emergencyInterval: Object.freeze([1, 2]),
    normalInterval: Object.freeze([2, 4]),
    margin: 16,
    palette: Object.freeze({
      body: '#e2bd94',
      shell: '#f6e2c4',
      detail: '#4a321c',
      eye: '#1a1008',
    }),
  }),

  population: Object.freeze({
    l1Min: 6,
    l1Max: 10,
    l1EmergencyInterval: Object.freeze([0.8, 1.5]),
    l1NormalInterval: Object.freeze([1.5, 3]),
    totalFishCap: 28,
    spawnProtectionSeconds: 2,
    fadeSeconds: 0.8,
    spawnEdgeCandidates: 2,
    l1MinLength: 26,
    l1MaxLength: 35,
    l1MinSpeed: 35,
    l1MaxSpeed: 42,
    l1TailMin: 2.85,
    l1TailMax: 3.35,
    l1SwimMin: 0.082,
    l1SwimMax: 0.096,
    l1TurnRate: 2.5,
  }),

  carrying: Object.freeze({
    comfort: 8,
    release: 6,
    emergency: 12,
    recover: 9,
    pressureFactor: 1.5,
    emergencyFactor: 2.0,
  }),

  effects: Object.freeze({
    biteSeconds: 0.55,
    deathSeconds: 0.9,
    maxBites: 8,
  }),

  performance: Object.freeze({
    sampleCount: 60,
    minSamples: 3,
    degradeAvgMs: 14,
    degradeP95Ms: 24,
    recoverAvgMs: 8,
    degradeHoldSeconds: 2,
    recoverHoldSeconds: 10,
    cooldownSeconds: 2,
    qualityLevels: Object.freeze([
      Object.freeze({ fps: 30, maxPixelRatio: 2, simplified: false }),
      Object.freeze({ fps: 24, maxPixelRatio: 1.5, simplified: false }),
      Object.freeze({ fps: 20, maxPixelRatio: 1, simplified: false }),
      Object.freeze({ fps: 20, maxPixelRatio: 1, simplified: true }),
    ]),
  }),

  fish: Object.freeze([
    freezeFishSpec({
      id: 'predator',
      group: 'solitary',
      length: 68,
      speed: 50,
      maxTurnRate: 2.35,
      tailFrequency: 1.7,
      swimAmplitude: 0.045,
      variant: 0,
      initialX: 0.62,
      initialY: 0.32,
      initialHeading: 2.6,
    }),

    freezeFishSpec({ id: 'school-1', group: 'school', length: 30, speed: 38, maxTurnRate: 2.5, tailFrequency: 3.0, swimAmplitude: 0.088, variant: 0, initialX: 0.30, initialY: 0.50, initialHeading: 0.2 }),
    freezeFishSpec({ id: 'school-2', group: 'school', length: 28, speed: 41, maxTurnRate: 2.5, tailFrequency: 3.25, swimAmplitude: 0.094, variant: 1, initialX: 0.34, initialY: 0.44, initialHeading: 0.8 }),
    freezeFishSpec({ id: 'school-3', group: 'school', length: 33, speed: 36, maxTurnRate: 2.5, tailFrequency: 2.9, swimAmplitude: 0.084, variant: 0, initialX: 0.27, initialY: 0.57, initialHeading: -0.4 }),
    freezeFishSpec({ id: 'school-4', group: 'school', length: 27, speed: 42, maxTurnRate: 2.5, tailFrequency: 3.35, swimAmplitude: 0.096, variant: 1, initialX: 0.37, initialY: 0.55, initialHeading: 1.2 }),
    freezeFishSpec({ id: 'school-5', group: 'school', length: 35, speed: 35, maxTurnRate: 2.5, tailFrequency: 2.85, swimAmplitude: 0.082, variant: 0, initialX: 0.24, initialY: 0.43, initialHeading: -0.8 }),
    freezeFishSpec({ id: 'school-6', group: 'school', length: 29, speed: 40, maxTurnRate: 2.5, tailFrequency: 3.15, swimAmplitude: 0.09, variant: 1, initialX: 0.32, initialY: 0.63, initialHeading: 0.5 }),
    freezeFishSpec({ id: 'school-7', group: 'school', length: 32, speed: 37, maxTurnRate: 2.5, tailFrequency: 3.05, swimAmplitude: 0.086, variant: 0, initialX: 0.29, initialY: 0.36, initialHeading: -0.2 }),
    freezeFishSpec({ id: 'school-8', group: 'school', length: 26, speed: 40, maxTurnRate: 2.5, tailFrequency: 3.2, swimAmplitude: 0.092, variant: 1, initialX: 0.35, initialY: 0.60, initialHeading: 1.0 }),
    freezeFishSpec({ id: 'school-9', group: 'school', length: 34, speed: 35, maxTurnRate: 2.5, tailFrequency: 2.95, swimAmplitude: 0.084, variant: 0, initialX: 0.39, initialY: 0.48, initialHeading: 0.4 }),

    freezeFishSpec({ id: 'pair-1', group: 'pair', length: 44, speed: 34, maxTurnRate: 2.05, tailFrequency: 2.3, swimAmplitude: 0.07, variant: 1, initialX: 0.72, initialY: 0.64, initialHeading: 2.9 }),
    freezeFishSpec({ id: 'pair-2', group: 'pair', length: 39, speed: 36, maxTurnRate: 2.05, tailFrequency: 2.4, swimAmplitude: 0.072, variant: 1, initialX: 0.77, initialY: 0.70, initialHeading: 3.2 }),
  ]),
})
