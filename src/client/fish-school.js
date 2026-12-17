import { OFFICIAL_FISH_PROFILE, fishLevelForLength } from './fish-profile.js'
import { drawOfficialFish, drawShrimp, drawFishCorpse } from './fish-drawing.js'

const FULL_TURN = Math.PI * 2

function clampFish(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function normalizeAngle(angle) {
  let normalized = angle
  while (normalized > Math.PI) normalized -= FULL_TURN
  while (normalized < -Math.PI) normalized += FULL_TURN
  return normalized
}

function steerAngle(current, target, maxStep) {
  return current + clampFish(normalizeAngle(target - current), -maxStep, maxStep)
}

function randomBetween(random, min, max) {
  return min + random() * (max - min)
}

function randomWanderSeconds(random, profile) {
  return randomBetween(random, profile.wanderMinSeconds, profile.wanderMaxSeconds)
}

function avoidanceScale(distance, radius, weight) {
  if (distance >= radius || distance <= 0.001) return 0
  return (1 - distance / radius) * weight / distance
}

function isAlive(fish) {
  return fish.alive !== false
}

export function fishLevelOf(fish) {
  return fishLevelForLength(fish.length)
}

export function canEat(eater, target) {
  return isAlive(eater) && isAlive(target) && fishLevelForLength(eater.length) > fishLevelForLength(target.length)
}

export function createFishStates(width, height, random = Math.random, profile = OFFICIAL_FISH_PROFILE) {
  return profile.fish.map((specification, index) => ({
    ...specification,
    baseLength: specification.length,
    x: width * specification.initialX,
    y: height * specification.initialY,
    vx: Math.cos(specification.initialHeading) * specification.speed,
    vy: Math.sin(specification.initialHeading) * specification.speed,
    heading: specification.initialHeading,
    targetHeading: specification.initialHeading,
    turnRate: 0,
    tailPhase: index * Math.PI * 0.7,
    cruiseSpeed: specification.speed,
    speed: specification.speed,
    variant: specification.variant ?? 0,
    hungerElapsed: 0,
    panic: 0,
    startle: 0,
    sprintElapsed: 0,
    sprintRest: 0,
    gulp: 0,
    biteCooldown: 0,
    satiety: 0,
    wanderRemaining: randomWanderSeconds(random, profile),
    protectedRemaining: 0,
    threatNear: false,
    fade: 1,
    alive: true,
    eaten: false,
    dead: false,
    renderSimple: false,
    active: false,
  }))
}

function spawnShrimp(world, width, height, random, profile, countEvent = true) {
  const margin = profile.shrimp.margin
  const shrimp = {
    id: `shrimp-${world.nextShrimpId}`,
    size: profile.shrimp.length * (0.8 + random() * 0.4),
    baseHeading: random() * FULL_TURN,
    heading: 0,
    phase: random() * FULL_TURN,
    alive: true,
    x: margin + random() * Math.max(1, width - margin * 2),
    y: margin + random() * Math.max(1, height - margin * 2),
  }
  world.nextShrimpId += 1
  shrimp.heading = shrimp.baseHeading + Math.sin(shrimp.phase) * 0.6
  world.shrimps.push(shrimp)
  if (countEvent) world.events.spawnedShrimpTotal += 1
  return shrimp
}

export function createFishWorld(width, height, random = Math.random, profile = OFFICIAL_FISH_PROFILE) {
  const world = {
    shrimps: [],
    corpses: [],
    l1SpawnTimer: null,
    shrimpSpawnTimer: null,
    pressureState: 'normal',
    pressureFactor: 1,
    nextL1Id: 1,
    nextShrimpId: 1,
    events: {
      evolvedTotal: 0,
      eatenTotal: 0,
      starvedTotal: 0,
      spawnedL1Total: 0,
      spawnedShrimpTotal: 0,
    },
  }
  for (let index = 0; index < profile.shrimp.count; index += 1) {
    spawnShrimp(world, width, height, random, profile, false)
  }
  return world
}

function collectGroups(fishes) {
  const groups = new Map()
  for (const fish of fishes) {
    if (!isAlive(fish) || fish.group === 'solitary') continue
    let stats = groups.get(fish.group)
    if (stats === undefined) {
      stats = { x: 0, y: 0, cos: 0, sin: 0, count: 0 }
      groups.set(fish.group, stats)
    }
    stats.x += fish.x
    stats.y += fish.y
    stats.cos += Math.cos(fish.heading)
    stats.sin += Math.sin(fish.heading)
    stats.count += 1
  }
  for (const stats of groups.values()) {
    stats.x /= stats.count
    stats.y /= stats.count
    const magnitude = Math.hypot(stats.cos, stats.sin)
    if (magnitude > 0.0001) {
      stats.cos /= magnitude
      stats.sin /= magnitude
    } else {
      stats.cos = 1
      stats.sin = 0
    }
  }
  return groups
}

function nearestThreat(fish, fishes, radius) {
  const level = fishLevelForLength(fish.length)
  let nearest = null
  let nearestDistance = radius
  for (const other of fishes) {
    if (other === fish || !isAlive(other)) continue
    if (fishLevelForLength(other.length) <= level) continue
    const distance = Math.hypot(other.x - fish.x, other.y - fish.y)
    if (distance < nearestDistance) {
      nearest = other
      nearestDistance = distance
    }
  }
  return nearest
}

function nearestPrey(fish, fishes, radius) {
  const level = fishLevelForLength(fish.length)
  let nearest = null
  let nearestDistance = radius
  for (const other of fishes) {
    if (other === fish || !isAlive(other)) continue
    if (other.protectedRemaining > 0) continue
    if (fishLevelForLength(other.length) >= level) continue
    const distance = Math.hypot(other.x - fish.x, other.y - fish.y)
    if (distance < nearestDistance) {
      nearest = other
      nearestDistance = distance
    }
  }
  return nearest
}

function nearestShrimp(fish, shrimps, radius) {
  let nearest = null
  let nearestDistance = radius
  for (const shrimp of shrimps) {
    if (!shrimp.alive) continue
    const distance = Math.hypot(shrimp.x - fish.x, shrimp.y - fish.y)
    if (distance < nearestDistance) {
      nearest = shrimp
      nearestDistance = distance
    }
  }
  return nearest
}

function nearestCorpse(fish, corpses, radius) {
  let nearest = null
  let nearestDistance = radius
  for (const corpse of corpses) {
    if (corpse.biomass <= 0) continue
    const distance = Math.hypot(corpse.x - fish.x, corpse.y - fish.y)
    if (distance < nearestDistance) {
      nearest = corpse
      nearestDistance = distance
    }
  }
  return nearest
}

function countHighLevel(fishes) {
  let count = 0
  for (const fish of fishes) {
    if (isAlive(fish) && fishLevelForLength(fish.length) >= 2) count += 1
  }
  return count
}

function countLowLevel(fishes) {
  let count = 0
  for (const fish of fishes) {
    if (isAlive(fish) && fishLevelForLength(fish.length) === 1) count += 1
  }
  return count
}

function updatePressure(world, fishes, profile) {
  const high = countHighLevel(fishes)
  const carrying = profile.carrying
  let state = world.pressureState
  if (state === 'normal') {
    if (high >= carrying.comfort) state = 'pressure'
  } else if (state === 'pressure') {
    if (high >= carrying.emergency) state = 'emergency'
    else if (high <= carrying.release) state = 'normal'
  } else if (high <= carrying.recover) {
    state = high <= carrying.release ? 'normal' : 'pressure'
  }
  world.pressureState = state
  world.pressureFactor = state === 'normal' ? 1 : state === 'pressure' ? carrying.pressureFactor : carrying.emergencyFactor
  return high
}

function pickEdgeSpawn(fishes, world, width, height, random, profile) {
  const candidatesPerEdge = profile.population.spawnEdgeCandidates
  const pad = 20
  const candidates = []
  for (let edge = 0; edge < 4; edge += 1) {
    for (let k = 0; k < candidatesPerEdge; k += 1) {
      const t = random()
      let x
      let y
      if (edge === 0) { x = pad + t * Math.max(1, width - pad * 2); y = pad }
      else if (edge === 1) { x = width - pad; y = pad + t * Math.max(1, height - pad * 2) }
      else if (edge === 2) { x = pad + t * Math.max(1, width - pad * 2); y = height - pad }
      else { x = pad; y = pad + t * Math.max(1, height - pad * 2) }
      let higherMin = 2000
      let mateMin = 2000
      for (const fish of fishes) {
        if (!isAlive(fish)) continue
        const distance = Math.hypot(x - fish.x, y - fish.y)
        if (fishLevelForLength(fish.length) >= 2 && distance < higherMin) higherMin = distance
        if (fish.group === 'school' && distance < mateMin) mateMin = distance
      }
      let shrimpMin = 2000
      for (const shrimp of world.shrimps) {
        if (!shrimp.alive) continue
        const distance = Math.hypot(x - shrimp.x, y - shrimp.y)
        if (distance < shrimpMin) shrimpMin = distance
      }
      candidates.push({
        edge, x, y,
        higherMin,
        shrimpMin,
        mateMin,
        centerDist: Math.hypot(x - width * 0.5, y - height * 0.5),
      })
    }
  }
  let best = candidates[0]
  for (let index = 1; index < candidates.length; index += 1) {
    const candidate = candidates[index]
    const higherDelta = candidate.higherMin - best.higherMin
    if (higherDelta > 1e-9) best = candidate
    else if (Math.abs(higherDelta) <= 1e-9) {
      if (candidate.shrimpMin < best.shrimpMin - 1e-9) best = candidate
      else if (Math.abs(candidate.shrimpMin - best.shrimpMin) <= 1e-9) {
        if (candidate.mateMin < best.mateMin - 1e-9) best = candidate
        else if (Math.abs(candidate.mateMin - best.mateMin) <= 1e-9 && candidate.centerDist < best.centerDist) best = candidate
      }
    }
  }
  return best
}

function spawnL1(world, fishes, width, height, random, profile) {
  const population = profile.population
  const spawn = pickEdgeSpawn(fishes, world, width, height, random, profile)
  const headingByEdge = [Math.PI / 2, Math.PI, -Math.PI / 2, 0]
  const heading = normalizeAngle(headingByEdge[spawn.edge] + (random() - 0.5) * 0.3)
  const length = randomBetween(random, population.l1MinLength, population.l1MaxLength)
  const speed = randomBetween(random, population.l1MinSpeed, population.l1MaxSpeed)
  const fish = {
    id: `l1-${world.nextL1Id}`,
    group: 'school',
    length,
    baseLength: length,
    speed,
    maxTurnRate: population.l1TurnRate,
    tailFrequency: randomBetween(random, population.l1TailMin, population.l1TailMax),
    swimAmplitude: randomBetween(random, population.l1SwimMin, population.l1SwimMax),
    variant: random() < 0.5 ? 0 : 1,
    x: spawn.x,
    y: spawn.y,
    heading,
    targetHeading: heading,
    vx: Math.cos(heading) * speed,
    vy: Math.sin(heading) * speed,
    turnRate: 0,
    tailPhase: random() * FULL_TURN,
    cruiseSpeed: speed,
    hungerElapsed: 0,
    panic: 0,
    startle: 0,
    sprintElapsed: 0,
    sprintRest: 0,
    gulp: 0,
    biteCooldown: 0,
    satiety: 0,
    wanderRemaining: randomWanderSeconds(random, profile),
    protectedRemaining: population.spawnProtectionSeconds,
    threatNear: false,
    fade: 0,
    alive: true,
    eaten: false,
    dead: false,
    renderSimple: false,
    active: false,
  }
  world.nextL1Id += 1
  fishes.push(fish)
  world.events.spawnedL1Total += 1
  return fish
}

function tickSpawners(world, fishes, width, height, delta, random, profile) {
  const population = profile.population
  const l1Count = countLowLevel(fishes)
  if (l1Count >= population.l1Max || fishes.length >= population.totalFishCap) {
    world.l1SpawnTimer = null
  } else if (world.l1SpawnTimer === null) {
    const raw = l1Count < population.l1Min ? population.l1EmergencyInterval : population.l1NormalInterval
    world.l1SpawnTimer = randomBetween(random, raw[0], raw[1]) * world.pressureFactor
  } else {
    world.l1SpawnTimer -= delta
    if (world.l1SpawnTimer <= 0) {
      spawnL1(world, fishes, width, height, random, profile)
      world.l1SpawnTimer = null
    }
  }

  const shrimp = profile.shrimp
  if (world.shrimps.length >= shrimp.maxCount) {
    world.shrimpSpawnTimer = null
  } else if (world.shrimpSpawnTimer === null) {
    const raw = world.shrimps.length < shrimp.minCount ? shrimp.emergencyInterval : shrimp.normalInterval
    world.shrimpSpawnTimer = randomBetween(random, raw[0], raw[1])
  } else {
    world.shrimpSpawnTimer -= delta
    if (world.shrimpSpawnTimer <= 0) {
      spawnShrimp(world, width, height, random, profile)
      world.shrimpSpawnTimer = null
    }
  }
}

function advanceWorld(world, fishes, width, height, delta, random, profile) {
  updatePressure(world, fishes, profile)
  const decay = world.pressureState === 'emergency'
    ? profile.corpse.emergencyDecaySeconds
    : profile.corpse.decaySeconds
  for (let index = world.corpses.length - 1; index >= 0; index -= 1) {
    const corpse = world.corpses[index]
    corpse.age = (corpse.age ?? 0) + delta
    corpse.phase += delta * 0.6
    if (corpse.age >= decay) world.corpses.splice(index, 1)
  }
  const margin = profile.shrimp.margin
  const maxX = Math.max(margin, width - margin)
  const maxY = Math.max(margin, height - margin)
  for (const shrimp of world.shrimps) {
    shrimp.phase += delta * 1.6
    shrimp.heading = shrimp.baseHeading + Math.sin(shrimp.phase) * 0.6
    shrimp.x += Math.cos(shrimp.heading) * profile.shrimp.speed * delta
    shrimp.y += Math.sin(shrimp.heading) * profile.shrimp.speed * delta
    if (shrimp.x < margin || shrimp.x > maxX) {
      shrimp.baseHeading = Math.PI - shrimp.baseHeading
      shrimp.x = clampFish(shrimp.x, Math.min(margin, maxX), maxX)
    }
    if (shrimp.y < margin || shrimp.y > maxY) {
      shrimp.baseHeading = -shrimp.baseHeading
      shrimp.y = clampFish(shrimp.y, Math.min(margin, maxY), maxY)
    }
  }
  tickSpawners(world, fishes, width, height, delta, random, profile)
}

function isOversize(fish, width, height, profile) {
  return fish.length >= Math.min(width, height) - 2 * profile.boundaryPadding
}

function applyBoundary(fish, width, height, profile) {
  if (isOversize(fish, width, height, profile)) {
    fish.x = clampFish(fish.x, 0, width)
    fish.y = clampFish(fish.y, 0, height)
    return
  }
  const margin = fish.length * 0.5 + profile.boundaryPadding
  const maxX = Math.max(margin, width - margin)
  const maxY = Math.max(margin, height - margin)
  if (fish.x < margin) {
    fish.x = margin + (margin - fish.x)
    fish.heading = Math.PI - fish.heading
    fish.targetHeading = fish.heading
  } else if (fish.x > maxX) {
    fish.x = maxX - (fish.x - maxX)
    fish.heading = Math.PI - fish.heading
    fish.targetHeading = fish.heading
  }
  if (fish.y < margin) {
    fish.y = margin + (margin - fish.y)
    fish.heading = -fish.heading
    fish.targetHeading = fish.heading
  } else if (fish.y > maxY) {
    fish.y = maxY - (fish.y - maxY)
    fish.heading = -fish.heading
    fish.targetHeading = fish.heading
  }
  fish.heading = normalizeAngle(fish.heading)
  fish.targetHeading = normalizeAngle(fish.targetHeading)
}

function pushEffect(effects, profile, effect) {
  if (effects === null) return
  if (effects.length >= profile.effects.maxBites) effects.shift()
  effects.push(effect)
}

function eatPrey(predator, prey, world, profile, effects) {
  const beforeLevel = fishLevelForLength(predator.length)
  prey.alive = false
  prey.eaten = true
  const gain = Math.max(profile.growth.minFromPrey, profile.growth.fromPreyFactor * prey.length)
  predator.length += gain
  predator.hungerElapsed = 0
  predator.satiety = profile.hunting.satietySeconds ?? 0
  predator.gulp = 1
  predator.sprintElapsed = 0
  predator.sprintRest = 0
  predator.ateThisFrame = true
  if (world !== null) {
    world.events.eatenTotal += 1
    if (fishLevelForLength(predator.length) > beforeLevel) world.events.evolvedTotal += 1
  }
  pushEffect(effects, profile, {
    x: prey.x, y: prey.y, life: 0, maxLife: profile.effects.biteSeconds, size: prey.length * 0.32,
  })
}

function eatShrimp(fish, shrimp, world, profile) {
  if (!shrimp || !shrimp.alive) return
  const beforeLevel = fishLevelForLength(fish.length)
  shrimp.alive = false
  fish.length += profile.growth.perShrimp
  fish.hungerElapsed = 0
  fish.gulp = 1
  fish.ateThisFrame = true
  if (world !== null) {
    const index = world.shrimps.indexOf(shrimp)
    if (index !== -1) world.shrimps.splice(index, 1)
    if (fishLevelForLength(fish.length) > beforeLevel) world.events.evolvedTotal += 1
  }
}

function biteCorpse(fish, corpse, world, profile) {
  if (!corpse || corpse.biomass <= 0) return
  const beforeLevel = fishLevelForLength(fish.length)
  corpse.biomass -= 1
  fish.length += profile.growth.perCorpseBite
  fish.hungerElapsed = 0
  fish.gulp = 1
  fish.satiety = profile.hunting.satietySeconds ?? 0
  fish.biteCooldown = profile.feeding.corpseBiteCooldown
  fish.ateThisFrame = true
  if (world !== null) {
    if (corpse.biomass <= 0) {
      const index = world.corpses.indexOf(corpse)
      if (index !== -1) world.corpses.splice(index, 1)
    }
    if (fishLevelForLength(fish.length) > beforeLevel) world.events.evolvedTotal += 1
  }
}

function starveFish(fish, world, random, profile, effects) {
  fish.alive = false
  fish.dead = true
  if (world !== null) {
    world.events.starvedTotal += 1
    const biomass = Math.max(profile.corpse.biomassMin, Math.round(fish.length * profile.corpse.biomassFactor))
    world.corpses.push({
      x: fish.x,
      y: fish.y,
      heading: fish.heading,
      length: fish.length,
      level: fishLevelForLength(fish.length),
      variant: fish.variant ?? 0,
      biomass,
      maxBiomass: biomass,
      phase: random() * FULL_TURN,
      age: 0,
    })
    if (world.corpses.length > profile.corpse.maxCount) {
      let oldest = 0
      for (let index = 1; index < world.corpses.length; index += 1) {
        if ((world.corpses[index].age ?? 0) > (world.corpses[oldest].age ?? 0)) oldest = index
      }
      world.corpses.splice(oldest, 1)
    }
  }
  pushEffect(effects, profile, {
    x: fish.x, y: fish.y, life: 0, maxLife: profile.effects.deathSeconds, size: fish.length * 0.45,
  })
}

function lookupFood(level, fish, fishes, world, profile) {
  let prey = null
  let preyDistance = 0
  let corpse = null
  let shrimp = null
  let food = null
  if (level === 1) {
    if (world !== null) {
      shrimp = nearestShrimp(fish, world.shrimps, profile.feeding.shrimpDetectRadius)
      if (shrimp !== null) {
        food = { kind: 'shrimp', entity: shrimp, distance: Math.hypot(shrimp.x - fish.x, shrimp.y - fish.y) }
      }
    }
  } else if ((fish.satiety ?? 0) > 0) {
    return { prey: null, preyDistance: 0, corpse: null, shrimp: null, food: null }
  } else {
    prey = nearestPrey(fish, fishes, profile.hunting.huntRadius)
    if (prey !== null) {
      preyDistance = Math.hypot(prey.x - fish.x, prey.y - fish.y)
    } else if (world !== null) {
      corpse = nearestCorpse(fish, world.corpses, profile.feeding.corpseDetectRadius)
      if (corpse !== null) {
        food = { kind: 'corpse', entity: corpse, distance: Math.hypot(corpse.x - fish.x, corpse.y - fish.y) }
      }
    }
  }
  return { prey, preyDistance, corpse, shrimp, food }
}

export function advanceFishSchool(
  fishes,
  pointer,
  width,
  height,
  deltaSeconds,
  random = Math.random,
  profile = OFFICIAL_FISH_PROFILE,
  effects = null,
  world = null,
) {
  const delta = clampFish(deltaSeconds, 0, 0.05)
  const schooling = profile.schooling
  const huntingProfile = profile.hunting
  const feeding = profile.feeding

  if (effects !== null) {
    for (let index = effects.length - 1; index >= 0; index -= 1) {
      effects[index].life += delta
      if (effects[index].life >= effects[index].maxLife) effects.splice(index, 1)
    }
  }

  if (world !== null) {
    advanceWorld(world, fishes, width, height, delta, random, profile)
  }

  const groups = collectGroups(fishes)
  let pointerScare = false
  if (pointer?.active === true) {
    const school = groups.get('school')
    pointerScare = school !== undefined
      && Math.hypot(pointer.x - school.x, pointer.y - school.y) < schooling.pointerScareRadius
  }

  for (let index = 0; index < fishes.length; index += 1) {
    const fish = fishes[index]
    if (!isAlive(fish)) continue
    fish.ateThisFrame = false
    const level = fishLevelForLength(fish.length)

    fish.fade = Math.min(1, fish.fade + delta / profile.population.fadeSeconds)
    fish.protectedRemaining = Math.max(0, fish.protectedRemaining - delta)
    fish.gulp = Math.max(0, fish.gulp - delta * 1.4)
    fish.biteCooldown = Math.max(0, fish.biteCooldown - delta)
    fish.satiety = Math.max(0, (fish.satiety ?? 0) - delta)
    fish.hungerElapsed += delta
    fish.wanderRemaining -= delta
    if (fish.wanderRemaining <= 0) {
      fish.targetHeading = normalizeAngle(fish.heading + (random() - 0.5) * profile.wanderAngle)
      fish.wanderRemaining = randomWanderSeconds(random, profile)
    }

    /* Threat: any strictly higher-level living fish entering the flee radius. */
    const threat = nearestThreat(fish, fishes, schooling.fleeRadius)
    const threatNear = threat !== null
    if (threatNear && !fish.threatNear) {
      fish.panic = schooling.panicSeconds
      fish.startle = schooling.startleSeconds
    }
    fish.threatNear = threatNear

    const pointerDistance = pointer?.active === true
      ? Math.hypot(fish.x - pointer.x, fish.y - pointer.y)
      : Infinity
    const pointerFleeing = pointerDistance < schooling.pointerFleeRadius
    const pointerScared = pointerScare && fish.group === 'school'
    if (pointerFleeing || pointerScared) {
      fish.startle = Math.max(fish.startle, schooling.startleSeconds)
      fish.panic = Math.max(fish.panic, schooling.pointerPanicSeconds)
    }
    fish.panic = Math.max(0, fish.panic - delta)
    fish.startle = Math.max(0, fish.startle - delta)

    const targets = lookupFood(level, fish, fishes, world, profile)
    const prey = targets.prey
    const hunting = prey !== null
    const food = targets.food
    const targetDistance = targets.preyDistance

    let desiredX = Math.cos(fish.targetHeading)
    let desiredY = Math.sin(fish.targetHeading)
    desiredX += (Math.cos(fish.heading) < 0 ? -1 : 1)
      * schooling.horizontalBias
      * (hunting ? 0.6 : 1)

    if (hunting) {
      const distance = Math.max(0.001, targetDistance)
      desiredX = ((prey.x - fish.x) / distance) * huntingProfile.chaseDesire
      desiredY = ((prey.y - fish.y) / distance) * huntingProfile.chaseDesire
    }

    /* Group cohesion & alignment. */
    const panicScale = fish.panic > 0 ? schooling.panicCohesionScale : 1
    const stats = groups.get(fish.group)
    const paired = fish.group === 'pair'
    const alignmentWeight = (paired ? schooling.pairAlignmentWeight : schooling.alignmentWeight) * panicScale
    const cohesionWeight = (paired ? schooling.pairCohesionWeight : schooling.cohesionWeight) * panicScale
    if (stats !== undefined && stats.count > 1) {
      desiredX += stats.cos * alignmentWeight
      desiredY += stats.sin * alignmentWeight
      const toCentreX = stats.x - fish.x
      const toCentreY = stats.y - fish.y
      const centreDistance = Math.hypot(toCentreX, toCentreY)
      if (centreDistance > 1) {
        const cohesionScale = Math.max(0.15, Math.min(2.2, centreDistance / 70))
        desiredX += (toCentreX / centreDistance) * cohesionWeight * cohesionScale
        desiredY += (toCentreY / centreDistance) * cohesionWeight * cohesionScale
      }
    }

    /* Separation from every other living fish. */
    for (const other of fishes) {
      if (other === fish || !isAlive(other)) continue
      const dx = fish.x - other.x
      const dy = fish.y - other.y
      const distance = Math.hypot(dx, dy)
      if (distance <= 0.001) continue
      const personalSpace = Math.max(
        12,
        (fish.length + other.length) * 0.5 * schooling.personalSpaceFactor,
      )
      let weight = 0
      if (distance < personalSpace) {
        weight = (personalSpace / distance - 1) * schooling.separationStrength
      } else if (distance < schooling.separationRadius) {
        weight = (1 - distance / schooling.separationRadius) * schooling.separationWeight * 2
      }
      if (weight > 0) {
        desiredX += (dx / distance) * weight
        desiredY += (dy / distance) * weight
      }
    }

    if (threat !== null) {
      const dx = fish.x - threat.x
      const dy = fish.y - threat.y
      const distance = Math.max(0.001, Math.hypot(dx, dy))
      const weight = (1 - distance / schooling.fleeRadius) ** 2 * schooling.fleeWeight / distance
      desiredX += dx * weight
      desiredY += dy * weight
    }

    if (food !== null && !hunting) {
      const entity = food.entity
      const distance = Math.max(0.001, food.distance)
      desiredX += ((entity.x - fish.x) / distance) * feeding.foodWeight
      desiredY += ((entity.y - fish.y) / distance) * feeding.foodWeight
    }

    const oversize = isOversize(fish, width, height, profile)
    if (!oversize) {
      const margin = fish.length * 0.5 + profile.boundaryPadding
      const lookAhead = profile.boundaryLookAhead
      if (fish.x < margin + lookAhead) {
        desiredX += (1 - (fish.x - margin) / lookAhead) * profile.boundaryWeight
      } else if (fish.x > width - margin - lookAhead) {
        desiredX -= (1 - (width - margin - fish.x) / lookAhead) * profile.boundaryWeight
      }
      if (fish.y < margin + lookAhead) {
        desiredY += (1 - (fish.y - margin) / lookAhead) * profile.boundaryWeight
      } else if (fish.y > height - margin - lookAhead) {
        desiredY -= (1 - (height - margin - fish.y) / lookAhead) * profile.boundaryWeight
      }
    }

    if (pointer?.active === true) {
      const dx = fish.x - pointer.x
      const dy = fish.y - pointer.y
      const distance = Math.max(0.001, Math.hypot(dx, dy))
      if (distance < schooling.pointerFleeRadius) {
        const weight = (1 - distance / schooling.pointerFleeRadius) ** 2 * schooling.pointerFleeWeight / distance
        desiredX += dx * weight
        desiredY += dy * weight
      }
      if (pointerScare && fish.group === 'school') {
        desiredX += (dx / distance) * schooling.pointerEscapeWeight
        desiredY += (dy / distance) * schooling.pointerEscapeWeight
      }
      const scale = avoidanceScale(distance, profile.mouseAvoidRadius, profile.mouseAvoidWeight)
      desiredX += dx * scale
      desiredY += dy * scale
    }

    const desiredHeading = Math.atan2(desiredY, desiredX)
    const previousHeading = fish.heading
    const turnLimit = (fish.maxTurnRate ?? profile.maxTurnRate)
      * (fish.panic > 0 ? schooling.fleeTurnBoost : 1)
    fish.heading = steerAngle(fish.heading, desiredHeading, turnLimit * delta)
    fish.turnRate = clampFish(
      normalizeAngle(fish.heading - previousHeading) / Math.max(delta, 1 / 240),
      -8,
      8,
    )

    const effectiveCruise = fish.cruiseSpeed * (1 + profile.speed.levelGain * (level - 1))
    let targetSpeed = effectiveCruise
    let acceleration = 3
    const preyStillValid = hunting && prey !== null && isAlive(prey) && prey.protectedRemaining <= 0
      && fishLevelForLength(fish.length) > fishLevelForLength(prey.length)
    if (level > 1 && preyStillValid) {
      if (targetDistance < huntingProfile.sprintRadius) {
        if (fish.sprintRest > 0) {
          fish.sprintRest = Math.max(0, fish.sprintRest - delta)
        } else {
          targetSpeed = effectiveCruise * huntingProfile.sprintSpeed
          acceleration = huntingProfile.sprintAcceleration
          fish.sprintElapsed += delta
          if (fish.sprintElapsed >= huntingProfile.sprintStaminaSeconds) {
            fish.sprintElapsed = 0
            fish.sprintRest = huntingProfile.sprintRecoverySeconds
          }
        }
      } else {
        fish.sprintElapsed = Math.max(0, fish.sprintElapsed - delta * 0.7)
        fish.sprintRest = Math.max(0, fish.sprintRest - delta)
      }
    } else if (fish.panic > 0) {
      targetSpeed = effectiveCruise
        * (fish.startle > 0 ? schooling.startleSpeedBoost : schooling.panicSpeedBoost)
      acceleration = fish.startle > 0 ? 8 : 4
      fish.sprintElapsed = Math.max(0, fish.sprintElapsed - delta * 0.7)
      fish.sprintRest = Math.max(0, fish.sprintRest - delta)
    } else if (food !== null) {
      targetSpeed = effectiveCruise * feeding.rushSpeed
      fish.sprintElapsed = Math.max(0, fish.sprintElapsed - delta * 0.7)
      fish.sprintRest = Math.max(0, fish.sprintRest - delta)
    } else {
      fish.sprintElapsed = Math.max(0, fish.sprintElapsed - delta * 0.7)
      fish.sprintRest = Math.max(0, fish.sprintRest - delta)
    }

    fish.speed += (targetSpeed - fish.speed) * Math.min(1, delta * acceleration)
    fish.vx = Math.cos(fish.heading) * fish.speed
    fish.vy = Math.sin(fish.heading) * fish.speed
    fish.x += fish.vx * delta
    fish.y += fish.vy * delta
    applyBoundary(fish, width, height, profile)
    fish.vx = Math.cos(fish.heading) * fish.speed
    fish.vy = Math.sin(fish.heading) * fish.speed
    fish.tailPhase += delta * fish.tailFrequency * FULL_TURN
      * (0.9 + 0.25 * (fish.speed / Math.max(1, effectiveCruise)))

    /* Interactions after movement. */
    if (level > 1 && preyStillValid && prey.alive && prey.protectedRemaining <= 0
      && fishLevelForLength(fish.length) > fishLevelForLength(prey.length)) {
      const biteDistance = huntingProfile.biteRadius + prey.length * huntingProfile.biteLengthFactor
      const mouthX = fish.x + Math.cos(fish.heading) * fish.length * huntingProfile.mouthLengthFactor
      const mouthY = fish.y + Math.sin(fish.heading) * fish.length * huntingProfile.mouthLengthFactor
      if (Math.hypot(prey.x - mouthX, prey.y - mouthY) <= biteDistance) {
        eatPrey(fish, prey, world, profile, effects)
      }
    } else if (food !== null && world !== null) {
      const entity = food.entity
      if (food.kind === 'shrimp' && fishLevelForLength(fish.length) === 1) {
        if (entity.alive) {
          const distance = Math.hypot(entity.x - fish.x, entity.y - fish.y)
          const eatDistance = fish.length * feeding.shrimpEatLengthFactor + entity.size
          if (distance <= eatDistance) eatShrimp(fish, entity, world, profile)
        }
      } else if (food.kind === 'corpse' && fishLevelForLength(fish.length) > 1
        && entity.biomass > 0 && fish.biteCooldown <= 0) {
        const distance = Math.hypot(entity.x - fish.x, entity.y - fish.y)
        const biteDistance = entity.length * feeding.corpseBiteRadiusFactor + fish.length * 0.25
        if (distance <= biteDistance) biteCorpse(fish, entity, world, profile)
      }
    }

    if (fish.alive && fish.hungerElapsed >= profile.starvation.seconds) {
      starveFish(fish, world, random, profile, effects)
    }
  }

  for (let index = fishes.length - 1; index >= 0; index -= 1) {
    if (!isAlive(fishes[index])) fishes.splice(index, 1)
  }
  return fishes
}

/* ---------------------- performance quality governor ---------------------- */

export function createQualityGovernor(profile = OFFICIAL_FISH_PROFILE) {
  const config = profile.performance
  const samples = []
  let level = 0
  let degradeHold = 0
  let recoverHold = 0
  let cooldown = 0

  const metrics = () => {
    if (samples.length === 0) return { avg: 0, p95: 0 }
    let sum = 0
    for (const value of samples) sum += value
    const sorted = samples.slice().sort((a, b) => a - b)
    const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil(sorted.length * 0.95) - 1))
    return { avg: sum / samples.length, p95: sorted[index] }
  }

  return {
    get level() { return level },
    get fps() { return config.qualityLevels[level].fps },
    get maxPixelRatio() { return config.qualityLevels[level].maxPixelRatio },
    get simplified() { return config.qualityLevels[level].simplified },
    record(costMs, deltaSeconds = 1 / 30) {
      const delta = clampFish(deltaSeconds, 0, 0.05)
      samples.push(costMs)
      if (samples.length > config.sampleCount) samples.shift()
      if (cooldown > 0) {
        cooldown = Math.max(0, cooldown - delta)
        return level
      }
      if (samples.length < config.minSamples) return level
      const { avg, p95 } = metrics()
      const bad = avg > config.degradeAvgMs || p95 > config.degradeP95Ms
      const good = avg < config.recoverAvgMs
      if (bad) {
        recoverHold = 0
        if (level >= config.qualityLevels.length - 1) {
          degradeHold = 0
        } else {
          degradeHold += delta
          if (degradeHold >= config.degradeHoldSeconds) {
            level += 1
            degradeHold = 0
            cooldown = config.cooldownSeconds
            samples.length = 0
          }
        }
      } else if (good) {
        degradeHold = 0
        if (level <= 0) {
          recoverHold = 0
        } else {
          recoverHold += delta
          if (recoverHold >= config.recoverHoldSeconds) {
            level -= 1
            recoverHold = 0
            cooldown = config.cooldownSeconds
            samples.length = 0
          }
        }
      } else {
        degradeHold = 0
        recoverHold = 0
      }
      return level
    },
    diagnostics() {
      const { avg, p95 } = metrics()
      const entry = config.qualityLevels[level]
      return {
        frameCostAvgMs: Math.round(avg * 100) / 100,
        frameCostP95Ms: Math.round(p95 * 100) / 100,
        effectiveFps: entry.fps,
        qualityLevel: level,
      }
    },
    reset() {
      level = 0
      degradeHold = 0
      recoverHold = 0
      cooldown = 0
      samples.length = 0
    },
  }
}

/* -------------------------- official fish school -------------------------- */

function drawBiteEffects(context, effects) {
  for (const effect of effects) {
    const progress = Math.min(1, effect.life / effect.maxLife)
    const radius = effect.size + progress * 20
    context.globalAlpha = (1 - progress) * 0.55
    context.strokeStyle = '#dff2ff'
    context.lineWidth = 1.1
    context.beginPath()
    context.arc(effect.x, effect.y, radius, 0, FULL_TURN)
    context.stroke()
    context.beginPath()
    context.arc(effect.x, effect.y, radius * 0.55, 0, FULL_TURN)
    context.stroke()
  }
  context.globalAlpha = 1
}

function makeFishCanvas() {
  const canvas = document.createElement('canvas')
  canvas.className = 'dsh-harness-official-fish'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.appendChild(canvas)
  return canvas
}

export function createOfficialFishSchool(
  reducedMotion,
  interactionSources,
  profile = OFFICIAL_FISH_PROFILE,
  random = Math.random,
) {
  const canvas = makeFishCanvas()
  const context = canvas.getContext('2d')
  if (context === null) {
    canvas.remove()
    return {
      setEnabled() {},
      getDiagnostics: () => ({
        activeEmitterCount: interactionSources.getActiveCount(),
        fishCount: 0,
        l1Count: 0,
        highLevelCount: 0,
        shrimpCount: 0,
        corpseCount: 0,
        levelHistogram: {},
        fishes: [],
        renderer: 'none',
        enabled: false,
        qualityLevel: 0,
        pressureState: 'normal',
        pressureFactor: 1,
        perf: { frameCostAvgMs: 0, frameCostP95Ms: 0, effectiveFps: 0, qualityLevel: 0 },
      }),
      destroy() {},
    }
  }

  const governor = createQualityGovernor(profile)
  const finePointerQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)')
  let fishes = []
  let world = null
  let bites = []
  let width = 0
  let height = 0
  let pixelRatio = 1
  let enabled = false
  let visible = true
  let pageVisible = document.visibilityState === 'visible'
  let frame = 0
  let resizeTimer = 0
  let lastFrameTime = 0
  let renderedFrames = 0
  const pointer = { x: 0, y: 0, active: false }
  const nowMs = () => (typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now())

  const canShow = () => (
    enabled
    && width >= profile.minWidth
    && finePointerQuery?.matches !== false
  )
  const canAnimate = () => canShow() && visible && pageVisible && !reducedMotion

  const draw = () => {
    context.clearRect(0, 0, width, height)
    if (!canShow()) return
    const simple = governor.simplified
    if (world !== null) {
      for (const shrimp of world.shrimps) {
        if (shrimp.alive) drawShrimp(context, shrimp, profile.shrimp.palette)
      }
      for (const corpse of world.corpses) drawFishCorpse(context, corpse, simple)
    }
    for (const fish of fishes) {
      if (!fish.alive) continue
      fish.renderSimple = simple
      drawOfficialFish(context, fish)
    }
    drawBiteEffects(context, bites)
  }

  const publish = (active) => {
    let largest = null
    let fishCount = 0
    let centreX = 0
    let centreY = 0
    let velocityX = 0
    let velocityY = 0

    for (const fish of fishes) {
      const alive = active && fish.alive !== false
      fish.active = alive
      if (!alive) continue
      fishCount += 1
      centreX += fish.x
      centreY += fish.y
      velocityX += fish.vx
      velocityY += fish.vy
      if (largest === null || fish.length > largest.length) largest = fish
    }

    interactionSources.updateFishSource(0, largest ?? {
      x: width * 0.5,
      y: height * 0.5,
      vx: 0,
      vy: 0,
      active: false,
    }, width, height)
    interactionSources.updateFishSource(1, {
      x: fishCount > 0 ? centreX / fishCount : width * 0.5,
      y: fishCount > 0 ? centreY / fishCount : height * 0.5,
      vx: fishCount > 0 ? velocityX / fishCount : 0,
      vy: fishCount > 0 ? velocityY / fishCount : 0,
      active: active && fishCount > 0,
    }, width, height)
    interactionSources.commitFishSources()
  }

  const stopSources = () => {
    for (const fish of fishes) fish.active = false
    bites.length = 0
    interactionSources.clearFishSources()
  }

  const rebuild = () => {
    const nextWidth = Math.max(1, window.innerWidth)
    const nextHeight = Math.max(1, window.innerHeight)
    const nextPixelRatio = Math.min(
      window.devicePixelRatio || 1,
      governor.maxPixelRatio,
      profile.maxPixelRatio,
    )
    if (nextWidth === width && nextHeight === height && nextPixelRatio === pixelRatio) return false
    const sizeChanged = nextWidth !== width || nextHeight !== height
    width = nextWidth
    height = nextHeight
    pixelRatio = nextPixelRatio
    if (sizeChanged) governor.reset()
    canvas.width = Math.round(width * pixelRatio)
    canvas.height = Math.round(height * pixelRatio)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    if (fishes.length === 0) fishes = createFishStates(width, height, random, profile)
    if (world === null) world = createFishWorld(width, height, random, profile)
    const shortSide = Math.min(width, height)
    const pad = profile.boundaryPadding
    for (const fish of fishes) {
      if (!fish.alive) continue
      if (fish.length >= shortSide - 2 * pad) {
        fish.x = clampFish(fish.x, 0, width)
        fish.y = clampFish(fish.y, 0, height)
      } else {
        const margin = fish.length * 0.5 + pad
        fish.x = clampFish(fish.x, margin, Math.max(margin, width - margin))
        fish.y = clampFish(fish.y, margin, Math.max(margin, height - margin))
      }
    }
    for (const shrimp of world.shrimps) {
      shrimp.x = clampFish(shrimp.x, 16, Math.max(16, width - 16))
      shrimp.y = clampFish(shrimp.y, 16, Math.max(16, height - 16))
    }
    for (const corpse of world.corpses) {
      corpse.x = clampFish(corpse.x, 16, Math.max(16, width - 16))
      corpse.y = clampFish(corpse.y, 16, Math.max(16, height - 16))
    }
    canvas.dataset.pixelRatio = String(pixelRatio)
    draw()
    return true
  }

  const schedule = () => {
    if (canAnimate() && frame === 0) frame = window.requestAnimationFrame(render)
  }

  function render(time) {
    frame = 0
    if (!canAnimate()) return
    const interval = 1000 / governor.fps
    if (time - lastFrameTime < interval) {
      schedule()
      return
    }
    const deltaSeconds = lastFrameTime === 0 ? interval / 1000 : (time - lastFrameTime) / 1000
    lastFrameTime = time - ((time - lastFrameTime) % interval)

    const desiredRatio = Math.min(
      window.devicePixelRatio || 1,
      governor.maxPixelRatio,
      profile.maxPixelRatio,
    )
    if (desiredRatio !== pixelRatio) rebuild()

    const started = nowMs()
    const pointerSource = interactionSources.getSources()[0]
    pointer.x = pointerSource.x * width
    pointer.y = pointerSource.y * height
    pointer.active = pointerSource.active
    advanceFishSchool(fishes, pointer, width, height, deltaSeconds, random, profile, bites, world)
    publish(true)
    draw()
    const cost = Math.max(0, nowMs() - started)
    governor.record(cost, deltaSeconds)
    renderedFrames += 1
    schedule()
  }

  const onResize = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      resizeTimer = 0
      if (rebuild()) {
        if (canAnimate()) publish(true)
        else stopSources()
      }
      schedule()
    }, profile.resizeDelay)
  }
  const onVisibilityChange = () => {
    pageVisible = document.visibilityState === 'visible'
    if (!pageVisible) {
      window.cancelAnimationFrame(frame)
      frame = 0
      stopSources()
    } else schedule()
  }
  const onPointerCapabilityChange = () => {
    if (!canShow()) stopSources()
    draw()
    schedule()
  }
  const observer = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting !== false
      if (!visible) {
        window.cancelAnimationFrame(frame)
        frame = 0
        stopSources()
      } else schedule()
    })
    : null

  rebuild()
  observer?.observe(canvas)
  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange, { passive: true })
  finePointerQuery?.addEventListener?.('change', onPointerCapabilityChange)

  const summarize = () => {
    const histogram = {}
    let l1Count = 0
    let highLevelCount = 0
    for (const fish of fishes) {
      if (!fish.alive) continue
      const level = fishLevelForLength(fish.length)
      histogram[level] = (histogram[level] ?? 0) + 1
      if (level === 1) l1Count += 1
      else highLevelCount += 1
    }
    return { histogram, l1Count, highLevelCount }
  }

  return {
    setEnabled: (value) => {
      enabled = value === true
      canvas.toggleAttribute('data-disabled', !enabled)
      if (canShow()) {
        if (enabled) {
          governor.reset()
          lastFrameTime = 0
        }
        draw()
        if (reducedMotion) stopSources()
        else schedule()
      } else {
        window.cancelAnimationFrame(frame)
        frame = 0
        stopSources()
        context.clearRect(0, 0, width, height)
      }
    },
    getDiagnostics: () => {
      const { histogram, l1Count, highLevelCount } = summarize()
      const events = world?.events ?? {
        evolvedTotal: 0, eatenTotal: 0, starvedTotal: 0, spawnedL1Total: 0, spawnedShrimpTotal: 0,
      }
      return {
        activeEmitterCount: interactionSources.getActiveCount(),
        enabled,
        fishCount: fishes.filter(isAlive).length,
        l1Count,
        highLevelCount,
        shrimpCount: world === null ? 0 : world.shrimps.filter((shrimp) => shrimp.alive).length,
        corpseCount: world === null ? 0 : world.corpses.length,
        levelHistogram: histogram,
        fishes: fishes.filter(isAlive).map((fish) => ({
          id: fish.id,
          group: fish.group,
          level: fishLevelForLength(fish.length),
          length: Math.round(fish.length * 10) / 10,
          x: Math.round(fish.x * 10) / 10,
          y: Math.round(fish.y * 10) / 10,
          vx: Math.round(fish.vx * 10) / 10,
          vy: Math.round(fish.vy * 10) / 10,
          speed: Math.round(fish.speed * 10) / 10,
          hungerElapsed: Math.round(fish.hungerElapsed * 10) / 10,
          protected: fish.protectedRemaining > 0,
          dead: fish.dead,
          eaten: fish.eaten,
        })),
        evolvedTotal: events.evolvedTotal,
        eatenTotal: events.eatenTotal,
        starvedTotal: events.starvedTotal,
        spawnedL1Total: events.spawnedL1Total,
        spawnedShrimpTotal: events.spawnedShrimpTotal,
        spawnerTimers: {
          l1: world === null || world.l1SpawnTimer === null ? null : Math.round(world.l1SpawnTimer * 100) / 100,
          shrimp: world === null || world.shrimpSpawnTimer === null ? null : Math.round(world.shrimpSpawnTimer * 100) / 100,
        },
        pressureState: world === null ? 'normal' : world.pressureState,
        pressureFactor: world === null ? 1 : world.pressureFactor,
        qualityLevel: governor.level,
        perf: governor.diagnostics(),
        mobileHidden: width < profile.minWidth || finePointerQuery?.matches === false,
        pixelRatio,
        reducedMotion,
        renderedFrames,
        renderer: 'canvas2d',
        running: frame !== 0,
        visible: visible && pageVisible,
      }
    },
    destroy: () => {
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      finePointerQuery?.removeEventListener?.('change', onPointerCapabilityChange)
      observer?.disconnect()
      window.clearTimeout(resizeTimer)
      window.cancelAnimationFrame(frame)
      stopSources()
      bites = []
      world = null
      canvas.remove()
    },
  }
}
