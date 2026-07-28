import { describe, expect, it } from 'vitest'
import { carRouteConfig } from './carRoute'
import {
  benchPoses,
  crosswalkConfig,
  crosswalks,
  lampPositions,
  shrubPositions,
  treePositions,
} from './cityProps'

const radialDistance = ([x, , z]: [number, number, number]) => Math.hypot(x, z)

describe('reference streetscape placement', () => {
  it('keeps trees out of the one-way road corridor', () => {
    for (const tree of treePositions) {
      const radius = radialDistance(tree)
      expect(
        radius < 3.05 || radius > carRouteConfig.roadOuterRadius + 0.45,
      ).toBe(true)
    }
  })

  it('keeps pedestrian furniture inside the central plaza', () => {
    for (const position of lampPositions) {
      expect(radialDistance(position)).toBeLessThan(3.05)
    }

    for (const bench of benchPoses) {
      expect(radialDistance(bench.position)).toBeLessThan(3.05)
    }
  })

  it('keeps shrub clusters beyond the vehicle ring', () => {
    for (const shrub of shrubPositions) {
      expect(radialDistance(shrub)).toBeGreaterThan(carRouteConfig.roadOuterRadius + 0.25)
    }
  })

  it('renders no pedestrian crossings in the current diorama', () => {
    expect(crosswalks).toEqual([])
    expect(crosswalkConfig.stripeOffsets).toEqual([-0.5, -0.3, -0.1, 0.1, 0.3, 0.5])
  })
})
