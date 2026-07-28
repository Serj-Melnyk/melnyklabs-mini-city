import type { LocationId } from './locations'

export type VectorTuple = [number, number, number]

export type GuideStop = {
  position: VectorTuple
  pointTarget: VectorTuple
}

export type GuideWalk = {
  from: VectorTuple
  to: VectorTuple
  distance: number
  duration: number
  targetYaw: number
}

export const guideMotionConfig = {
  speed: 1.7,
  minimumDuration: 0.65,
  maximumDuration: 1.55,
  pointDuration: 2.15,
  landmarkClearanceRadius: 1.52,
  corridorMinimumZ: 1.75,
  corridorMaximumAbsX: 0.74,
  collisionRadius: 0.26,
  collisionMargin: 0.12,
}

export const guideStops: Record<LocationId, GuideStop> = {
  plaza: {
    position: [0.35, 0, 2.12],
    pointTarget: [0, 0.35, 0],
  },
  about: {
    // All guide stops share the clear right-hand front-plaza corridor. The
    // owner placed a bench at the old left-hand point in Blender.
    position: [0.62, 0, 1.78],
    pointTarget: [0, 1.1, -7.2],
  },
  projects: {
    position: [0.62, 0, 1.78],
    pointTarget: [6.5, 1, -5.2],
  },
  services: {
    position: [0.72, 0, 2.08],
    pointTarget: [7.6, 0.9, 2.6],
  },
  lab: {
    // The user moved the rear-left plaza bench into the former Lab guide
    // point in Blender. Keep the character on the clear front-plaza lane.
    position: [0.62, 0, 1.78],
    pointTarget: [-3.6, 0.8, 5.8],
  },
  contact: {
    position: [0.35, 0, 2.12],
    pointTarget: [0.8, 1, 7.2],
  },
}

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), maximum)

const easeInOutCubic = (amount: number) =>
  amount < 0.5
    ? 4 * amount * amount * amount
    : 1 - Math.pow(-2 * amount + 2, 3) / 2

export function getGuideYaw(id: LocationId) {
  const stop = guideStops[id]
  const x = stop.pointTarget[0] - stop.position[0]
  const z = stop.pointTarget[2] - stop.position[2]
  return Math.atan2(x, z)
}

export function createGuideWalk(from: VectorTuple, toId: LocationId): GuideWalk {
  const to = guideStops[toId].position
  const distance = Math.hypot(
    to[0] - from[0],
    to[1] - from[1],
    to[2] - from[2],
  )
  const duration = distance === 0
    ? 0
    : clamp(
        distance / guideMotionConfig.speed,
        guideMotionConfig.minimumDuration,
        guideMotionConfig.maximumDuration,
      )

  return {
    from: [...from],
    to: [...to],
    distance,
    duration,
    targetYaw: getGuideYaw(toId),
  }
}

export function sampleGuideWalk(walk: GuideWalk, amount: number): VectorTuple {
  const safeAmount = clamp(amount, 0, 1)
  if (safeAmount === 0) return [...walk.from]
  if (safeAmount === 1) return [...walk.to]

  const eased = easeInOutCubic(safeAmount)
  return [
    walk.from[0] + (walk.to[0] - walk.from[0]) * eased,
    walk.from[1] + (walk.to[1] - walk.from[1]) * eased,
    walk.from[2] + (walk.to[2] - walk.from[2]) * eased,
  ]
}
