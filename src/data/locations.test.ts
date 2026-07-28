import { describe, expect, it } from 'vitest'
import { carRouteConfig } from './carRoute'
import {
  buildingLocations,
  getLocation,
  locations,
  supplementalBuildings,
  visibleLocations,
} from './locations'

describe('city locations', () => {
  it('keeps every location identifier unique', () => {
    const ids = locations.map(({ id }) => id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('provides camera and car configuration for every stop', () => {
    for (const location of locations) {
      expect(location.cameraPosition).toHaveLength(3)
      expect(location.cameraTarget).toHaveLength(3)
      expect(location.carStop).toHaveLength(3)
    }
  })

  it('keeps the plaza out of the main navigation', () => {
    expect(visibleLocations).toHaveLength(5)
    expect(getLocation('plaza').title).toBe('Central Plaza')
    expect(getLocation('plaza').cameraPosition).toEqual([0, 14.2, 21.5])
  })

  it('keeps every building beyond the car road with a visible safety gap', () => {
    for (const location of buildingLocations) {
      const buildingRadius = Math.hypot(location.position[0], location.position[2])
      const innerFacadeRadius = buildingRadius - location.size[2] / 2

      expect(innerFacadeRadius).toBeGreaterThan(carRouteConfig.roadOuterRadius + 0.25)
    }
  })

  it('aligns each navigation stop with its building on the circular route', () => {
    for (const location of visibleLocations) {
      const buildingRadius = Math.hypot(location.position[0], location.position[2])
      const stopRadius = Math.hypot(location.carStop[0], location.carStop[2])
      const buildingAngle = Math.atan2(location.position[0], location.position[2])
      const stopAngle = Math.atan2(location.carStop[0], location.carStop[2])

      expect(stopRadius).toBeCloseTo(carRouteConfig.radius, 1)
      expect(Math.abs(buildingAngle - stopAngle)).toBeLessThan(0.02)
      expect(buildingRadius - location.size[2] / 2 - stopRadius).toBeLessThan(2.75)
    }
  })

  it('matches the six-building reference composition without creating extra navigation stops', () => {
    expect(supplementalBuildings).toHaveLength(1)
    expect(supplementalBuildings.every(({ id }) => id === 'projects')).toBe(true)
    expect(buildingLocations).toHaveLength(6)
    expect(buildingLocations.some(({ id }) => id === 'lab')).toBe(true)
  })

  it('locks the approved reference building map around the plaza', () => {
    const byCallout = new Map(
      buildingLocations.map((location) => [location.callout?.title, location.position]),
    )

    expect(byCallout.get('Developer Studio')).toEqual([0, 1.8, -7.5])
    expect(byCallout.get('Project District 1')).toEqual([-6.7, 1.4, -5.55])
    expect(byCallout.get('Project District 3')).toEqual([7, 1.34313, -5.55])
    expect(byCallout.get('Innovation Lab')).toEqual([-7.09369, 1, 4.01707])
    expect(byCallout.get('Service Garage')).toEqual([7.2489, 0.9, 2.68807])
    expect(byCallout.get('Contact Station')).toEqual([1.89323, 0.97, 7.55371])
  })

  it('keeps reference façades facing into the overview', () => {
    const byCallout = new Map(
      buildingLocations.map((location) => [location.callout?.title, location.rotationY]),
    )

    expect(byCallout.get('Developer Studio')).toBeCloseTo(0)
    expect(byCallout.get('Project District 1')).toBeCloseTo(0.88, 1)
    expect(byCallout.get('Innovation Lab')).toBeCloseTo(1.03138, 4)
    expect(byCallout.get('Project District 3')).toBeCloseTo(-0.48, 1)
    expect(byCallout.get('Service Garage')).toBeCloseTo(-0.73055, 4)
    expect(byCallout.get('Contact Station')).toBeCloseTo(-0.78825, 4)
  })

  it('keeps Contact Station seated on its foundation', () => {
    const contact = getLocation('contact')

    expect(contact.modelScaleY).toBeUndefined()
    expect(contact.position[1]).toBeCloseTo(0.97)
  })

  it('provides a complete hover callout for every visible building', () => {
    expect(buildingLocations.every(({ callout }) => (
      Boolean(callout?.title) &&
      Boolean(callout?.description) &&
      callout?.position.length === 3 &&
      (callout?.compactPosition === undefined || callout.compactPosition.length === 3)
    ))).toBe(true)
    expect(new Set(buildingLocations.map(({ callout }) => callout?.title)).size).toBe(6)
  })
})
