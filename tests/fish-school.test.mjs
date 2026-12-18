import assert from 'node:assert/strict'
import test from 'node:test'
import { OFFICIAL_FISH_PROFILE, fishLevelForLength } from '../src/client/fish-profile.js'
import { FISH_SKINS, skinForLevel, mythicTuning } from '../src/client/fish-skins.js'
import {
  advanceFishSchool,
  canEat,
  createFishStates,
  createFishWorld,
  createOfficialFishSchool,
  createQualityGovernor,
  fishLevelOf,
} from '../src/client/fish-school.js'
import {
  drawFishCorpse,
  drawFishSkinSample,
  drawOfficialFish,
  drawShrimp,
  fishBodyHalfDepth,
  fishVisualPose,
  resolveFishSkin,
} from '../src/client/fish-drawing.js'
import { createOfficialInteractionSources } from '../src/client/interaction-sources.js'

const W = 1000
const H = 700
const fixedRandom = () => 0.5

function quietProfile(overrides = {}) {
  const base = OFFICIAL_FISH_PROFILE
  return {
    ...base,
    shrimp: { ...base.shrimp, maxCount: 0 },
    population: { ...base.population, l1Max: 0 },
    ...overrides,
  }
}

function quietWorld(profile = quietProfile()) {
  const world = createFishWorld(W, H, fixedRandom, profile)
  world.shrimps.length = 0
  return world
}

function makeFish(overrides = {}) {
  const length = overrides.length ?? 30
  const speed = overrides.speed ?? 35
  const heading = overrides.heading ?? 0
  return {
    id: overrides.id ?? 'test-fish',
    group: overrides.group ?? 'school',
    length,
    baseLength: length,
    speed,
    cruiseSpeed: speed,
    maxTurnRate: overrides.maxTurnRate ?? 2.5,
    tailFrequency: 3,
    swimAmplitude: 0.086,
    variant: overrides.variant ?? 0,
    x: overrides.x ?? 500,
    y: overrides.y ?? 350,
    heading,
    targetHeading: heading,
    vx: Math.cos(heading) * speed,
    vy: Math.sin(heading) * speed,
    turnRate: 0,
    tailPhase: 0,
    hungerElapsed: overrides.hungerElapsed ?? 0,
    panic: 0,
    startle: 0,
    sprintElapsed: 0,
    sprintRest: 0,
    gulp: 0,
    biteCooldown: 0,
    wanderRemaining: 999,
    protectedRemaining: overrides.protectedRemaining ?? 0,
    threatNear: false,
    fade: 1,
    alive: true,
    eaten: false,
    dead: false,
    renderSimple: false,
    active: false,
    ...overrides,
  }
}

function makeShrimp(x, y, size = 14) {
  return { id: 'shrimp-test', size, baseHeading: 0, heading: 0, phase: 0, alive: true, x, y }
}

function step(fishes, world, profile = quietProfile(), pointer = { active: false }, delta = 1 / 30) {
  return advanceFishSchool(fishes, pointer, W, H, delta, fixedRandom, profile, [], world)
}

test('profile keeps the level-based ecosystem roster and core numbers', () => {
  const fishes = createFishStates(W, H, fixedRandom)
  const world = createFishWorld(W, H, fixedRandom)
  assert.equal(fishes.length, 12)
  assert.equal(world.shrimps.length, 7)
  assert.equal(fishes.filter((fish) => fishLevelForLength(fish.length) === 1).length, 9)
  assert.equal(fishes.filter((fish) => fishLevelForLength(fish.length) === 2).length, 2)
  assert.equal(fishes.filter((fish) => fishLevelForLength(fish.length) === 3).length, 1)
  assert.equal(new Set(fishes.map((fish) => fish.length)).size >= 6, true)
  assert.equal(fishes.every((fish) => fish.hungerElapsed === 0 && fish.alive), true)
  assert.equal(OFFICIAL_FISH_PROFILE.frameInterval, 1000 / 30)
  assert.equal(OFFICIAL_FISH_PROFILE.starvation.seconds, 60)
  assert.equal(OFFICIAL_FISH_PROFILE.growth.perShrimp, 2.0)
  assert.equal(OFFICIAL_FISH_PROFILE.hunting.satietySeconds, 25)
  assert.equal(OFFICIAL_FISH_PROFILE.population.totalFishCap, 28)
  assert.equal(OFFICIAL_FISH_PROFILE.carrying.comfort, 8)
  assert.equal(OFFICIAL_FISH_PROFILE.carrying.emergency, 12)
  assert.equal(OFFICIAL_FISH_PROFILE.speed.levelGain, 0.15)
  assert.equal(OFFICIAL_FISH_PROFILE.schooling.panicCohesionScale, 0.25)
  assert.equal(OFFICIAL_FISH_PROFILE.levels.maxLength, Infinity)
  assert.equal(fishes.find((fish) => fish.id === 'pair-1').variant, 1)
})

test('level formula extends without an upper bound', () => {
  const cases = [[10, 1], [26, 1], [35.9, 1], [36, 2], [55.9, 2], [56, 3], [68, 3], [76, 4], [96, 5], [116, 6], [136, 7], [336, 17]]
  for (const [length, level] of cases) assert.equal(fishLevelForLength(length), level, `length ${length}`)
})

test('predation rights come from the level comparison only', () => {
  const L1 = makeFish({ id: 'l1', length: 30 })
  const L2 = makeFish({ id: 'l2', length: 44 })
  const L3 = makeFish({ id: 'l3', length: 68, group: 'solitary' })
  const L3b = makeFish({ id: 'l3b', length: 70, group: 'solitary' })
  assert.equal(canEat(L3, L1), true)
  assert.equal(canEat(L3, L2), true)
  assert.equal(canEat(L3, L3b), false)
  assert.equal(canEat(L2, L1), true)
  assert.equal(canEat(L1, L2), false)
  assert.equal(canEat(L1, L1), false)
  assert.equal(canEat(L2, L3), false)
})

test('L1 only eats shrimp; never fish or corpses', () => {
  const profile = quietProfile()
  const world = quietWorld(profile)
  const shrimp = makeShrimp(512, 350)
  world.shrimps.push(shrimp)
  const fish = makeFish({ id: 'l1', length: 30, x: 500, y: 350, speed: 35 })
  const other = makeFish({ id: 'other-l1', length: 20, x: 518, y: 350, speed: 35 })
  world.corpses.push({ x: 520, y: 350, heading: 0, length: 40, level: 2, variant: 0, biomass: 2, maxBiomass: 2, phase: 0, age: 0 })

  advanceFishSchool([fish, other], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)

  assert.equal(shrimp.alive, false)
  assert.equal(world.shrimps.length, 0)
  assert.ok(Math.abs(fish.length - 32) < 1e-9, 'eating a shrimp adds 2.0')
  assert.equal(fish.hungerElapsed, 0)
  assert.equal(other.alive, true)
  assert.equal(world.corpses[0].biomass, 2, 'L1 never bites a corpse')

  /* Repeated contact with fish/corpse while hungry still never feeds L1. */
  const hungry = makeFish({ id: 'hungry-l1', length: 30, x: 500, y: 350, speed: 35, hungerElapsed: 10 })
  const bait = makeFish({ id: 'bait', length: 20, x: 520, y: 350, speed: 35 })
  for (let i = 0; i < 30; i += 1) {
    hungry.x = 500; hungry.y = 350; bait.x = 520; bait.y = 350
    advanceFishSchool([hungry, bait], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  }
  assert.equal(bait.alive, true)
  assert.equal(hungry.length, 30)
  assert.equal(world.corpses[0].biomass, 2)
})

test('L2+ ignores shrimp, prefers live prey over corpses, and grows by prey size', () => {
  const profile = quietProfile()
  const world = quietWorld(profile)
  const shrimp = makeShrimp(512, 350)
  world.shrimps.push(shrimp)
  const hunter = makeFish({ id: 'l2', length: 40, x: 500, y: 350, speed: 34 })
  for (let i = 0; i < 30; i += 1) {
    hunter.x = 500; hunter.y = 350
    advanceFishSchool([hunter], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  }
  assert.equal(shrimp.alive, true, 'L2 never eats shrimp')
  assert.equal(hunter.length, 40)

  /* Live prey: bite succeeds, no corpse appears, growth = max(2, 0.25 * prey.length). */
  const world2 = quietWorld(profile)
  const predator = makeFish({ id: 'l2', length: 40, x: 500, y: 350, speed: 34 })
  const prey = makeFish({ id: 'l1', length: 30, x: 520, y: 350, speed: 35 })
  advanceFishSchool([predator, prey], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world2)
  assert.equal(prey.alive, false)
  assert.equal(prey.eaten, true)
  assert.equal(world2.corpses.length, 0)
  assert.ok(Math.abs(predator.length - 47.5) < 1e-9, `expected 40 + 7.5, got ${predator.length}`)
  assert.equal(predator.hungerElapsed, 0)
  assert.equal(predator.satiety, 25, 'a live-prey meal starts the 25s handling period')
  assert.equal(world2.events.eatenTotal, 1)

  /* While handling, L2+ ignores a fresh meal but hunger still accumulates. */
  const nextPrey = makeFish({ id: 'next-l1', length: 30, x: 522, y: 350, speed: 35 })
  for (let i = 0; i < 30; i += 1) {
    predator.x = 500; predator.y = 350; predator.heading = 0; predator.targetHeading = 0
    nextPrey.x = 522; nextPrey.y = 350
    advanceFishSchool([predator, nextPrey], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world2)
  }
  assert.equal(nextPrey.alive, true, 'no hunting during the handling period')
  assert.ok(predator.hungerElapsed > 0.9 && predator.hungerElapsed < 1.1, 'hunger still counts during handling')
  predator.satiety = 0
  predator.x = 500; predator.y = 350; predator.heading = 0; predator.targetHeading = 0
  nextPrey.x = 522; nextPrey.y = 350
  advanceFishSchool([predator, nextPrey], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world2)
  assert.equal(nextPrey.alive, false, 'hunting resumes once handling ends')

  /* Corpse only: bite consumes one biomass, +1 growth, cooldown 0.6, resets hunger. */
  const world3 = quietWorld(profile)
  world3.corpses.push({ x: 518, y: 350, heading: 0, length: 40, level: 2, variant: 0, biomass: 2, maxBiomass: 2, phase: 0, age: 0 })
  const scavenger = makeFish({ id: 'l2', length: 40, x: 500, y: 350, speed: 34, hungerElapsed: 20 })
  advanceFishSchool([scavenger], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world3)
  assert.equal(world3.corpses[0].biomass, 1)
  assert.ok(Math.abs(scavenger.length - 41) < 1e-9)
  assert.equal(scavenger.hungerElapsed, 0)
  assert.ok(scavenger.biteCooldown > 0.5)

  /* Live prey wins over a corpse that is also in range. */
  const world4 = quietWorld(profile)
  world4.corpses.push({ x: 508, y: 350, heading: 0, length: 40, level: 2, variant: 0, biomass: 2, maxBiomass: 2, phase: 0, age: 0 })
  const chooser = makeFish({ id: 'l2', length: 40, x: 500, y: 350, speed: 34 })
  const nearbyPrey = makeFish({ id: 'l1', length: 30, x: 522, y: 350, speed: 35 })
  advanceFishSchool([chooser, nearbyPrey], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world4)
  assert.equal(nearbyPrey.alive, false)
  assert.equal(world4.corpses[0].biomass, 2, 'corpse is untouched while live prey is chosen')
})

test('same-level fish never eat each other and multiple fish of one level may coexist', () => {
  const profile = quietProfile()
  const world = quietWorld(profile)
  const a = makeFish({ id: 'a', length: 68, group: 'solitary', x: 500, y: 350, speed: 50 })
  const b = makeFish({ id: 'b', length: 70, group: 'solitary', x: 512, y: 350, speed: 50 })
  const prey = makeFish({ id: 'prey', length: 44, x: 530, y: 350, speed: 34 })
  /* One frame: both L3 fish can hunt the L2 prey; only one bite resolves, both stay alive. */
  a.x = 500; a.y = 350; b.x = 512; b.y = 350; prey.x = 530; prey.y = 350
  advanceFishSchool([a, b, prey], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  assert.equal(a.alive, true)
  assert.equal(b.alive, true)
  assert.equal(prey.alive, false, 'both L3 fish can hunt the L2 prey')
  assert.equal(a.length + b.length, 68 + 70 + 11, 'exactly one predator received the meal growth')
})

test('growth has no cap and levels extend as the fish grows', () => {
  const profile = quietProfile()
  const world = quietWorld(profile)
  const fish = makeFish({ id: 'grower', length: 40, x: 500, y: 350, speed: 34 })
  for (let i = 0; i < 16; i += 1) {
    const prey = makeFish({ id: `prey-${i}`, length: 30, x: 500 + fish.length * 0.42 + 6, y: 350, speed: 35 })
    fish.x = 500; fish.y = 350; fish.heading = 0; fish.targetHeading = 0; fish.satiety = 0
    advanceFishSchool([fish, prey], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  }
  assert.ok(fish.length > 136, `expected growth beyond 136, got ${fish.length}`)
  assert.equal(fishLevelOf(fish), 2 + Math.floor((fish.length - 36) / 20))
  assert.ok(fishLevelOf(fish) >= 7)
  assert.ok(world.events.evolvedTotal >= 1, 'crossing thresholds increments evolvedTotal')
})

test('a fish starves after 60s without eating, and eating first saves it', () => {
  const profile = quietProfile()
  const world = quietWorld(profile)
  const fish = makeFish({ id: 'starver', length: 30, x: 500, y: 350 })
  const fishes = [fish]
  for (let i = 0; i < 1770; i += 1) {
    fish.x = 500; fish.y = 350; fish.heading = 0; fish.targetHeading = 0
    advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  }
  assert.equal(fish.alive, true, 'still alive at 59s')
  for (let i = 0; i < 45; i += 1) {
    fish.x = 500; fish.y = 350; fish.heading = 0; fish.targetHeading = 0
    advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  }
  assert.equal(fish.alive, false)
  assert.equal(fishes.length, 0)
  assert.equal(world.events.starvedTotal, 1)
  assert.equal(world.corpses.length, 1)
  assert.equal(world.corpses[0].biomass, 6)
  assert.equal(world.corpses[0].level, 1)

  /* Eat at 59.9s: timer resets and the fish survives. */
  const world2 = quietWorld(profile)
  const saved = makeFish({ id: 'saved', length: 30, x: 500, y: 350, hungerElapsed: 59.9 })
  world2.shrimps.push(makeShrimp(510, 350))
  advanceFishSchool([saved], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world2)
  assert.equal(saved.alive, true)
  assert.equal(saved.hungerElapsed, 0)
  assert.equal(saved.alive && saved.dead, false)
})

test('corpses decay after 60s normally and after 30s under emergency pressure', () => {
  const profile = quietProfile()
  const world = quietWorld(profile)
  world.corpses.push({ x: 500, y: 350, heading: 0, length: 68, level: 3, variant: 0, biomass: 11, maxBiomass: 11, phase: 0, age: 59.4 })
  for (let i = 0; i < 15; i += 1) advanceFishSchool([], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  assert.equal(world.corpses.length, 1, 'normally still present at ~59.9s')
  for (let i = 0; i < 6; i += 1) advanceFishSchool([], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  assert.equal(world.corpses.length, 0, 'removed once 60s elapsed')

  /* Emergency: high-level count >= 12 drives the state machine into emergency, decay 30s. */
  const pressureProfile = quietProfile({ carrying: OFFICIAL_FISH_PROFILE.carrying })
  const world2 = quietWorld(pressureProfile)
  const high = Array.from({ length: 12 }, (_, index) => makeFish({ id: `high-${index}`, length: 70, group: 'solitary', x: 100 + (index % 4) * 60, y: 100 + Math.floor(index / 4) * 60 }))
  world2.corpses.push({ x: 500, y: 350, heading: 0, length: 68, level: 3, variant: 0, biomass: 11, maxBiomass: 11, phase: 0, age: 29.5 })
  for (let i = 0; i < 3; i += 1) advanceFishSchool(high, { active: false }, W, H, 1 / 30, fixedRandom, pressureProfile, [], world2)
  assert.equal(world2.pressureState, 'emergency')
  assert.equal(world2.corpses.length, 1)
  for (let i = 0; i < 15; i += 1) advanceFishSchool(high, { active: false }, W, H, 1 / 30, fixedRandom, pressureProfile, [], world2)
  assert.equal(world2.corpses.length, 0, 'emergency decays corpses at 30s')
})

test('threat panic only fires when a higher-level fish enters the flee radius', () => {
  const profile = quietProfile()
  const world = quietWorld(profile)
  const prey = makeFish({ id: 'prey', length: 30, x: 500, y: 350, speed: 35 })
  const hunter = makeFish({ id: 'hunter', length: 44, x: 300, y: 350, speed: 34, group: 'pair' })
  const fishes = [prey, hunter]
  /* Keep both fish pinned 200px apart (inside 220px flee radius, outside immediate bite). */
  const pin = () => { prey.x = 500; prey.y = 350; prey.heading = 0; prey.targetHeading = 0; hunter.x = 300; hunter.y = 350; hunter.heading = 0; hunter.targetHeading = 0 }
  for (let i = 0; i < 3; i += 1) { pin(); advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world) }
  assert.ok(prey.panic > 0)
  assert.ok(prey.startle > 0)
  assert.equal(prey.threatNear, true)
  for (let i = 0; i < 80; i += 1) { pin(); advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world) }
  assert.equal(prey.panic, 0, 'panic expires and is not refreshed while the threat stays inside')
  assert.equal(prey.alive, true)

  /* Leave and re-enter -> a fresh startle burst. */
  hunter.x = 900; hunter.y = 350
  advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  assert.equal(prey.threatNear, false)
  pin()
  advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  assert.ok(prey.panic > 0)
})

test('new L1 spawns are protected, fade in, and enter away from every L2+ fish', () => {
  const base = OFFICIAL_FISH_PROFILE
  const profile = { ...base, shrimp: { ...base.shrimp, maxCount: 0 } }
  const world = createFishWorld(W, H, fixedRandom, profile)
  world.shrimps.length = 0
  const high = makeFish({ id: 'big', length: 68, group: 'solitary', x: 500, y: 20, speed: 50 })
  const fishes = [high]
  world.l1SpawnTimer = 0.001
  advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  assert.equal(fishes.length, 2)
  const spawned = fishes.find((fish) => fish.id.startsWith('l1-'))
  assert.ok(spawned)
  assert.equal(fishLevelOf(spawned), 1)
  assert.ok(spawned.length >= 26 && spawned.length <= 35)
  assert.ok(spawned.speed >= 35 && spawned.speed <= 42)
  assert.ok(spawned.y > 500, `should choose the bottom edge far from the big fish, got ${spawned.x},${spawned.y}`)
  assert.ok(Math.hypot(spawned.x - high.x, spawned.y - high.y) > 500)
  assert.ok(spawned.protectedRemaining > 1.9 && spawned.protectedRemaining <= 2)
  assert.ok(spawned.fade >= 0 && spawned.fade < 0.1, 'starts almost transparent and fades in')
  assert.ok(spawned.hungerElapsed < 0.05, 'fresh L1 starts with a full 60s window')
  assert.equal(world.events.spawnedL1Total, 1)
  assert.equal(spawned.group, 'school')

  /* Protected prey cannot be chosen or bitten. */
  const protectedPrey = makeFish({ id: 'protected', length: 30, x: 502, y: 350, speed: 35, protectedRemaining: 2 })
  const hunter = makeFish({ id: 'hunter', length: 44, x: 500, y: 350, speed: 34, group: 'pair' })
  for (let i = 0; i < 10; i += 1) {
    protectedPrey.x = 502; protectedPrey.y = 350; hunter.x = 500; hunter.y = 350
    advanceFishSchool([hunter, protectedPrey], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  }
  assert.equal(protectedPrey.alive, true)
  assert.ok(protectedPrey.protectedRemaining > 0)
})

test('L1 spawner runs on its interval, ignores high-level count, and pauses at the ceiling', () => {
  const base = OFFICIAL_FISH_PROFILE
  const profile = { ...base, shrimp: { ...base.shrimp, maxCount: 0 } }

  /* Emergency: no L1 -> 3-5s (fixed random 0.5 => 4s). */
  const world = createFishWorld(W, H, fixedRandom, profile)
  world.shrimps.length = 0
  const fishes = []
  let spawnedAt = null
  for (let frame = 1; frame <= 90; frame += 1) {
    advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
    if (fishes.length > 0) { spawnedAt = frame; break }
  }
  assert.ok(spawnedAt !== null)
  const seconds = spawnedAt / 30
  assert.ok(seconds >= 1.1 && seconds <= 1.2, `emergency spawn should fire at ~1.15s, got ${seconds}`)

  /* Normal band (6-10): 7 L1 -> 6-10s (fixed random 0.5 => 8s). */
  const world2 = createFishWorld(W, H, fixedRandom, profile)
  world2.shrimps.length = 0
  const l1s = Array.from({ length: 7 }, (_, index) => makeFish({ id: `l1-${index}`, length: 30, x: 150 + index * 25, y: 350, speed: 35 }))
  let normalSpawnFrame = null
  for (let frame = 1; frame <= 140; frame += 1) {
    advanceFishSchool(l1s, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world2)
    if (l1s.length > 7) { normalSpawnFrame = frame; break }
  }
  assert.ok(normalSpawnFrame !== null)
  const normalSeconds = normalSpawnFrame / 30
  assert.ok(normalSeconds >= 2.2 && normalSeconds <= 2.3, `normal spawn should fire at ~2.25s, got ${normalSeconds}`)

  /* Ceiling: 10 L1 pauses the spawner. */
  const world3 = createFishWorld(W, H, fixedRandom, profile)
  world3.shrimps.length = 0
  const tens = Array.from({ length: 10 }, (_, index) => makeFish({ id: `ten-${index}`, length: 30, x: 120 + index * 30, y: 350, speed: 35 }))
  advanceFishSchool(tens, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world3)
  assert.equal(world3.l1SpawnTimer, null)
  assert.equal(tens.length, 10)
})

test('carrying state machine tightens L1 supply when L2+ counts rise', () => {
  const base = OFFICIAL_FISH_PROFILE
  const profile = { ...base, shrimp: { ...base.shrimp, maxCount: 0 } }
  const make = (count, length) => Array.from({ length: count }, (_, index) => makeFish({ id: `f-${length}-${index}`, length, group: 'solitary', x: 100 + (index % 6) * 80, y: 100 + Math.floor(index / 6) * 80, speed: 35 }))
  const l1s = () => make(7, 30)

  const world = createFishWorld(W, H, fixedRandom, profile)
  world.shrimps.length = 0
  const pressureFishes = [...l1s(), ...make(8, 70)]
  advanceFishSchool(pressureFishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  assert.equal(world.pressureState, 'pressure')
  assert.equal(world.pressureFactor, 1.5)
  assert.ok(world.l1SpawnTimer > 3.3 && world.l1SpawnTimer <= 3.45, `expected 2.25s * 1.5, got ${world.l1SpawnTimer}`)

  const emergencyWorld = createFishWorld(W, H, fixedRandom, profile)
  emergencyWorld.shrimps.length = 0
  const emergencyFishes = [...l1s(), ...make(12, 70)]
  advanceFishSchool(emergencyFishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], emergencyWorld)
  emergencyWorld.l1SpawnTimer = null
  advanceFishSchool(emergencyFishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], emergencyWorld)
  assert.equal(emergencyWorld.pressureState, 'emergency')
  assert.equal(emergencyWorld.pressureFactor, 2)
  assert.ok(emergencyWorld.l1SpawnTimer > 4.4 && emergencyWorld.l1SpawnTimer <= 4.6, `expected 2.25s * 2, got ${emergencyWorld.l1SpawnTimer}`)

  /* Drop to 9 -> emergency exits to pressure; drop to 6 -> normal. */
  const recovering = [...l1s(), ...make(9, 70)]
  emergencyWorld.l1SpawnTimer = null
  advanceFishSchool(recovering, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], emergencyWorld)
  assert.equal(emergencyWorld.pressureState, 'pressure')
  const calm = [...l1s(), ...make(6, 70)]
  emergencyWorld.l1SpawnTimer = null
  advanceFishSchool(calm, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], emergencyWorld)
  assert.equal(emergencyWorld.pressureState, 'normal')
  assert.equal(emergencyWorld.pressureFactor, 1)
})

test('shrimp spawner uses 2-3s / 4-6s intervals and stops at 10', () => {
  const base = OFFICIAL_FISH_PROFILE
  const profile = { ...base, population: { ...base.population, l1Max: 0 } }

  const world = createFishWorld(W, H, fixedRandom, profile)
  world.shrimps.length = 0
  const fishes = []
  let spawnedAt = null
  for (let frame = 1; frame <= 60; frame += 1) {
    advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
    if (world.shrimps.length > 0) { spawnedAt = frame; break }
  }
  assert.ok(spawnedAt !== null)
  const seconds = spawnedAt / 30
  assert.ok(seconds >= 1.45 && seconds <= 1.55, `expected 1.5s emergency spawn, got ${seconds}`)

  /* Normal band (6-9): fixed random => 5s. */
  const world2 = createFishWorld(W, H, fixedRandom, profile)
  world2.shrimps.length = 0
  for (let i = 0; i < 6; i += 1) world2.shrimps.push(makeShrimp(100 + i * 40, 500))
  let normalFrame = null
  for (let frame = 1; frame <= 150; frame += 1) {
    advanceFishSchool([], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world2)
    if (world2.shrimps.length > 6) { normalFrame = frame; break }
  }
  assert.ok(normalFrame !== null)
  assert.ok(Math.abs(normalFrame / 30 - 3) < 0.1, `expected 3s, got ${normalFrame / 30}`)

  /* At 10 shrimp the spawner pauses. */
  const world3 = createFishWorld(W, H, fixedRandom, profile)
  world3.shrimps.length = 0
  for (let i = 0; i < 10; i += 1) world3.shrimps.push(makeShrimp(80 + i * 30, 400))
  advanceFishSchool([], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world3)
  assert.equal(world3.shrimpSpawnTimer, null)
  assert.equal(world3.shrimps.length, 10)
})

test('level speed gain accelerates higher-level fish', () => {
  const profile = quietProfile()
  const world = quietWorld(profile)
  const L1 = makeFish({ id: 'slow', length: 30, speed: 40 })
  const L3 = makeFish({ id: 'fast', length: 70, speed: 40, group: 'solitary' })
  for (let i = 0; i < 90; i += 1) {
    L1.x = 300; L1.y = 200; L1.heading = Math.PI / 2; L1.targetHeading = Math.PI / 2; L1.vx = 0; L1.vy = 40
    L3.x = 700; L3.y = 200; L3.heading = Math.PI / 2; L3.targetHeading = Math.PI / 2; L3.vx = 0; L3.vy = 40
    advanceFishSchool([L1, L3], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
  }
  assert.ok(Math.abs(L1.speed - 40) < 2, `L1 speed should settle around 40, got ${L1.speed}`)
  assert.ok(Math.abs(L3.speed - 52) < 2, `L3 speed should settle around 40 * 1.3 = 52, got ${L3.speed}`)
})

test('quality governor degrades after sustained slow frames and recovers', () => {
  const gov = createQualityGovernor(OFFICIAL_FISH_PROFILE)
  assert.equal(gov.level, 0)
  assert.equal(gov.fps, 30)
  assert.equal(gov.maxPixelRatio, 2)
  assert.equal(gov.simplified, false)

  for (let i = 0; i < 900; i += 1) gov.record(20, 1 / 30)
  assert.equal(gov.level, 3, 'sustained slow frames drop to Q3')
  assert.equal(gov.simplified, true)
  assert.equal(gov.fps, 20)
  assert.equal(gov.maxPixelRatio, 1)
  const slowDiag = gov.diagnostics()
  assert.equal(slowDiag.qualityLevel, 3)
  assert.equal(slowDiag.effectiveFps, 20)
  assert.ok(slowDiag.frameCostAvgMs > 0)
  assert.ok(slowDiag.frameCostP95Ms >= slowDiag.frameCostAvgMs * 0.9)

  for (let i = 0; i < 1800; i += 1) gov.record(4, 1 / 30)
  assert.equal(gov.level, 0, 'sustained fast frames recover back to Q0')
  assert.equal(gov.simplified, false)
})

test('threat-free long tick keeps the ecosystem bounded without NaN', () => {
  const fishes = createFishStates(W, H, Math.random)
  const world = createFishWorld(W, H, Math.random)
  for (let i = 0; i < 300; i += 1) {
    advanceFishSchool(fishes, { active: false }, W, H, 1 / 30, Math.random, OFFICIAL_FISH_PROFILE, [], world)
    assert.ok(fishes.length <= OFFICIAL_FISH_PROFILE.population.totalFishCap)
    for (const fish of fishes) {
      assert.ok(Number.isFinite(fish.x) && Number.isFinite(fish.y))
      assert.ok(fish.x >= 0 && fish.x <= W && fish.y >= 0 && fish.y <= H)
      assert.ok(fish.hungerElapsed >= 0)
    }
    assert.ok(world.corpses.length <= OFFICIAL_FISH_PROFILE.corpse.maxCount)
    assert.ok(world.shrimps.length <= OFFICIAL_FISH_PROFILE.shrimp.maxCount)
  }
})

test('an 8 minute seeded simulation keeps the ecosystem balanced', () => {
  const seeded = (seed) => () => {
    seed |= 0
    seed = (seed + 0x6D2B79F5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const random = seeded(20261217)
  const width = 1440
  const height = 900
  const fishes = createFishStates(width, height, random)
  const world = createFishWorld(width, height, random)
  const stats = { l1: [], high: [], total: [], shrimp: [] }
  let sameLevelSeen = false
  let maxHigh = 0
  let maxTotal = 0
  let maxCorpses = 0
  for (let step = 0; step < 30 * 480; step += 1) {
    advanceFishSchool(fishes, { active: false }, width, height, 1 / 30, random, OFFICIAL_FISH_PROFILE, [], world)
    if (step >= 30 * 120 && step % 30 === 0) {
      const levels = {}
      let l1 = 0
      let high = 0
      for (const fish of fishes) {
        const level = fishLevelForLength(fish.length)
        levels[level] = (levels[level] ?? 0) + 1
        if (level === 1) l1 += 1
        else high += 1
      }
      stats.l1.push(l1)
      stats.high.push(high)
      stats.total.push(fishes.length)
      stats.shrimp.push(world.shrimps.length)
      if (Object.entries(levels).some(([level, count]) => Number(level) >= 2 && count >= 2)) sameLevelSeen = true
      maxHigh = Math.max(maxHigh, high)
      maxTotal = Math.max(maxTotal, fishes.length)
      maxCorpses = Math.max(maxCorpses, world.corpses.length)
    }
  }
  const pct = (values, predicate) => Math.round(100 * values.filter(predicate).length / values.length)
  assert.ok(pct(stats.l1, (v) => v >= 6 && v <= 10) >= 90, 'L1 stays in its 6-10 band')
  assert.ok(pct(stats.high, (v) => v >= 4 && v <= 8) >= 75, 'L2+ stays mostly in the 4-8 band')
  assert.ok(pct(stats.total, (v) => v >= 10 && v <= 18) >= 95, 'total fish stays in 10-18')
  assert.ok(pct(stats.shrimp, (v) => v >= 6 && v <= 10) >= 80, 'shrimp stays in 6-10')
  assert.equal(sameLevelSeen, true, 'multiple same-level big fish coexist at some point')
  assert.ok(maxHigh <= 12)
  assert.ok(maxTotal <= OFFICIAL_FISH_PROFILE.population.totalFishCap)
  assert.ok(maxCorpses <= OFFICIAL_FISH_PROFILE.corpse.maxCount)
  assert.ok(world.events.evolvedTotal >= 1)
  assert.ok(world.events.starvedTotal >= 1)
  assert.ok(world.events.eatenTotal >= 1)
})

test('oversize fish are clamped to the viewport centre instead of bouncing outside', () => {
  const profile = quietProfile()
  const world = quietWorld(profile)
  const giant = makeFish({ id: 'giant', length: 1200, x: 100, y: 100, heading: 0, speed: 50, group: 'solitary' })
  for (let i = 0; i < 60; i += 1) {
    advanceFishSchool([giant], { active: false }, W, H, 1 / 30, fixedRandom, profile, [], world)
    assert.ok(giant.x >= 0 && giant.x <= W, `x ${giant.x}`)
    assert.ok(giant.y >= 0 && giant.y <= H, `y ${giant.y}`)
    assert.ok(Number.isFinite(giant.x) && Number.isFinite(giant.y))
  }
})

test('every level has a distinct frozen skin with variants and mythic tuning', () => {
  assert.equal(FISH_SKINS.length, 6)
  assert.deepEqual(FISH_SKINS.map((pair) => pair[0].name), ['星点灯鱼', '流线银梭', '赤金鲈', '翡翠龙鱼', '紫渊鲲', '太虚鲲'])
  const geometry = new Set()
  for (let level = 1; level <= 6; level += 1) {
    const main = skinForLevel(level, 0)
    const alt = skinForLevel(level, 1)
    assert.equal(Object.isFrozen(main), true)
    assert.equal(Object.isFrozen(main.palette), true)
    assert.equal(main.variant, 0)
    assert.equal(alt.variant, 1)
    assert.notDeepEqual(main.palette, alt.palette)
    assert.equal(main.name, alt.name)
    geometry.add(`${main.top}:${main.bot}:${main.tail}:${main.dorsal}:${main.pattern}`)
    assert.ok(main.palette.back && main.palette.belly && main.palette.fin && main.palette.accent)
  }
  assert.equal(geometry.size, 6, 'each level has its own silhouette/pattern signature')
  assert.equal(skinForLevel(3, 0).pattern, 'bars')
  assert.equal(skinForLevel(5, 0).whiskers, 2)
  assert.equal(skinForLevel(4, 0).tail, 'veil')
  assert.equal(skinForLevel(6, 0).halo, true)
  assert.equal(skinForLevel(99, 0).name, '太虚鲲')

  const mythic = mythicTuning(7, skinForLevel(7, 0))
  assert.equal(mythic.tier, 1)
  assert.ok(Math.abs(mythic.aura - 0.77) < 1e-9)
  assert.equal(mythic.starCount, 14)
  assert.equal(mythic.haloRings, 2)
  const apex = mythicTuning(50, skinForLevel(50, 0))
  assert.equal(apex.aura, 1)
  assert.equal(apex.starCount, 24)
  assert.equal(apex.haloRings, 2)
})

test('drawing helper keeps fish silhouette, pose and renders every level without throwing', () => {
  const deepest = fishBodyHalfDepth(0.42)
  assert.ok(deepest > 0.08 && deepest < 0.13)
  assert.ok(fishBodyHalfDepth(0.02) < deepest * 0.35)
  assert.ok(fishBodyHalfDepth(0.98) < deepest * 0.3)
  assert.equal(fishBodyHalfDepth(-4), fishBodyHalfDepth(0))
  assert.equal(fishBodyHalfDepth(4), fishBodyHalfDepth(1))

  for (const heading of [0, 0.3, Math.PI / 2, 2.2, Math.PI, 3.9, -Math.PI / 2, -2.4, -0.8, 5.9]) {
    const pose = fishVisualPose(heading)
    const noseX = pose.mirrored ? -Math.cos(pose.rotation) : Math.cos(pose.rotation)
    const noseY = pose.mirrored ? -Math.sin(pose.rotation) : Math.sin(pose.rotation)
    assert.ok(Math.abs(noseX - Math.cos(heading)) < 1e-9)
    assert.ok(Math.abs(noseY - Math.sin(heading)) < 1e-9)
    assert.ok(Math.abs(pose.rotation) <= Math.PI / 2 + 1e-9)
    assert.equal(pose.mirrored, Math.cos(heading) < 0)
  }

  const noop = () => {}
  const gradient = { addColorStop: noop }
  const context = new Proxy({}, {
    get: (target, key) => target[key] ?? (key.startsWith('create') ? () => gradient : noop),
    set: (target, key, value) => { target[key] = value; return true },
  })
  for (let level = 1; level <= 9; level += 1) {
    for (const variant of [0, 1]) {
      const skin = skinForLevel(level, variant)
      const fish = makeFish({ x: 100, y: 100, length: Math.max(30, 30 + level * 12), variant, level })
      drawFishSkinSample(context, skin, { level, x: 100, y: 100, length: 80 })
      drawFishSkinSample(context, skin, { level, x: 100, y: 100, length: 80, simple: true })
      assert.equal(resolveFishSkin(fish).name, skin.name)
    }
  }
  const sampleFish = makeFish({ length: 68, x: 50, y: 50 })
  drawOfficialFish(context, { ...sampleFish, bellyUp: false })
  drawOfficialFish(context, { ...sampleFish, renderSimple: true, gulp: 0.8, turnRate: 2 })
  drawOfficialFish(context, { ...sampleFish, fade: 0 })
  drawFishCorpse(context, { x: 40, y: 40, heading: 1, length: 68, level: 3, variant: 0, biomass: 5, maxBiomass: 11, phase: 0.4 })
  drawFishCorpse(context, { x: 40, y: 40, heading: 1, length: 300, level: 8, variant: 1, biomass: 5, maxBiomass: 11, phase: 0.4 }, true)
  drawShrimp(context, { x: 20, y: 20, heading: 0, size: 14 }, OFFICIAL_FISH_PROFILE.shrimp.palette)
})

test('every fish drawing path balances canvas save and restore', () => {
  const noop = () => {}
  const gradient = { addColorStop: noop }
  const makeContext = () => {
    const state = { depth: 0, minDepth: 0, saves: 0, restores: 0 }
    const context = new Proxy({}, {
      get: (target, key) => {
        if (key === 'save') return () => { state.depth += 1; state.saves += 1 }
        if (key === 'restore') return () => { state.depth -= 1; state.restores += 1; state.minDepth = Math.min(state.minDepth, state.depth) }
        return target[key] ?? (key.startsWith('create') ? () => gradient : noop)
      },
      set: (target, key, value) => { target[key] = value; return true },
    })
    return { context, state }
  }
  const drawAndCheck = (label, draw) => {
    const { context, state } = makeContext()
    draw(context)
    assert.equal(state.depth, 0, `${label} must not leak canvas state (save ${state.saves} / restore ${state.restores})`)
    assert.equal(state.minDepth, 0, `${label} must not call restore without a matching save`)
  }
  for (let level = 1; level <= 8; level += 1) {
    for (const variant of [0, 1]) {
      const skin = skinForLevel(level, variant)
      drawAndCheck(`sample L${level}v${variant}`, (ctx) => drawFishSkinSample(ctx, skin, { level, x: 100, y: 100, length: 80 }))
      drawAndCheck(`sample simple L${level}v${variant}`, (ctx) => drawFishSkinSample(ctx, skin, { level, x: 100, y: 100, length: 80, simple: true }))
      const fish = { ...makeFish({ x: 120, y: 90, length: Math.max(30, 30 + level * 12), variant, level }), tailPhase: 1.7, turnRate: 0.8, gulp: 0.3, fade: 1, opacity: 1 }
      drawAndCheck(`fish L${level}v${variant}`, (ctx) => drawOfficialFish(ctx, fish))
      drawAndCheck(`fish bellyUp L${level}v${variant}`, (ctx) => drawOfficialFish(ctx, { ...fish, bellyUp: true }))
      drawAndCheck(`fish simple L${level}v${variant}`, (ctx) => drawOfficialFish(ctx, { ...fish, renderSimple: true }))
    }
  }
  drawAndCheck('corpse', (ctx) => drawFishCorpse(ctx, { x: 40, y: 40, heading: 1, length: 68, level: 3, variant: 0, biomass: 5, maxBiomass: 11, phase: 0.4 }))
  drawAndCheck('corpse simple', (ctx) => drawFishCorpse(ctx, { x: 40, y: 40, heading: 1, length: 300, level: 8, variant: 1, biomass: 5, maxBiomass: 11, phase: 0.4 }, true))
  drawAndCheck('shrimp', (ctx) => drawShrimp(ctx, { x: 20, y: 20, heading: 0, size: 14 }, OFFICIAL_FISH_PROFILE.shrimp.palette))
})

test('fish school renderer wires canvas, diagnostics, quality and cleanup', (t) => {
  const noop = () => {}
  const gradient = { addColorStop: noop }
  const context = new Proxy({}, {
    get: (target, key) => target[key] ?? (key.startsWith('create') ? () => gradient : noop),
    set: (target, key, value) => { target[key] = value; return true },
  })
  const canvas = {
    style: {},
    dataset: {},
    getContext: () => context,
    setAttribute: noop,
    toggleAttribute: noop,
    remove: noop,
  }
  let nextFrame
  const window = Object.assign(new EventTarget(), {
    innerWidth: W,
    innerHeight: H,
    devicePixelRatio: 1,
    clearTimeout: noop,
    setTimeout: noop,
    matchMedia: () => ({ matches: true, addEventListener: noop, removeEventListener: noop }),
    requestAnimationFrame: (callback) => { nextFrame = callback; return 1 },
    cancelAnimationFrame: () => { nextFrame = undefined },
  })
  const document = Object.assign(new EventTarget(), {
    visibilityState: 'visible',
    documentElement: new EventTarget(),
    body: { appendChild: noop },
    createElement: () => canvas,
  })
  globalThis.window = window
  globalThis.document = document
  const sources = createOfficialInteractionSources(false)
  const fishSchool = createOfficialFishSchool(false, sources, OFFICIAL_FISH_PROFILE, fixedRandom)
  t.after(() => {
    fishSchool.destroy()
    sources.destroy()
    delete globalThis.window
    delete globalThis.document
  })

  const initial = fishSchool.getDiagnostics()
  assert.equal(initial.enabled, false)
  assert.equal(initial.fishCount, 12)
  assert.equal(initial.l1Count, 9)
  assert.equal(initial.highLevelCount, 3)
  assert.equal(initial.l1Count + initial.highLevelCount, initial.fishCount)
  assert.equal(initial.shrimpCount, 7)
  assert.equal(initial.levelHistogram[1], 9)
  assert.equal(initial.levelHistogram[2], 2)
  assert.equal(initial.levelHistogram[3], 1)
  assert.equal(initial.qualityLevel, 0)
  assert.equal(typeof initial.perf.frameCostAvgMs, 'number')
  assert.equal(initial.pressureState, 'normal')
  assert.equal(initial.pressureFactor, 1)
  assert.equal(initial.spawnerTimers.l1, null)

  fishSchool.setEnabled(true)
  assert.equal(fishSchool.getDiagnostics().enabled, true)
  const firstFrame = nextFrame
  assert.equal(typeof firstFrame, 'function')
  firstFrame(40)
  const afterOne = fishSchool.getDiagnostics()
  assert.ok(afterOne.renderedFrames >= 1)
  assert.ok(afterOne.fishCount <= OFFICIAL_FISH_PROFILE.population.totalFishCap)
  assert.equal(afterOne.fishCount, afterOne.l1Count + afterOne.highLevelCount)

  fishSchool.setEnabled(false)
  const stopped = fishSchool.getDiagnostics()
  assert.equal(stopped.enabled, false)
  assert.equal(stopped.running, false)
  assert.equal(stopped.activeEmitterCount, 0)
})
