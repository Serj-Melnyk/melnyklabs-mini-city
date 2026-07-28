import { beforeEach, describe, expect, it } from 'vitest'
import { useCityStore } from './useCityStore'

describe('navigation car state', () => {
  beforeEach(() => {
    useCityStore.setState({
      activeLocation: 'plaza',
      hoveredLocation: null,
      isPanelOpen: false,
      scrollProgress: 0,
      viewDistance: 1,
      navigationSequence: 0,
      navigationRequest: null,
      carStatus: 'idle',
      carDestination: 'plaza',
      carEnabled: true,
      guideStatus: 'idle',
      guideTarget: 'plaza',
    })
  })

  it('adjusts and safely clamps the camera view distance', () => {
    const store = useCityStore.getState()

    store.adjustViewDistance(300)
    expect(useCityStore.getState().viewDistance).toBeGreaterThan(1)

    useCityStore.getState().adjustViewDistance(10_000)
    expect(useCityStore.getState().viewDistance).toBe(1.45)

    useCityStore.getState().adjustViewDistance(-10_000)
    expect(useCityStore.getState().viewDistance).toBe(0.72)
  })

  it('reveals destination content only after the car arrives', () => {
    const store = useCityStore.getState()
    store.setActiveLocation('projects')

    expect(useCityStore.getState().carStatus).toBe('driving')
    expect(useCityStore.getState().isPanelOpen).toBe(false)

    useCityStore.getState().completeCarTrip('projects')
    expect(useCityStore.getState().carStatus).toBe('arrived')
    expect(useCityStore.getState().isPanelOpen).toBe(true)
  })

  it('keeps fallback navigation immediate when the car is unavailable', () => {
    useCityStore.getState().setCarEnabled(false)
    useCityStore.getState().setActiveLocation('contact')

    expect(useCityStore.getState().carStatus).toBe('arrived')
    expect(useCityStore.getState().isPanelOpen).toBe(true)
  })

  it('publishes guide phases without changing navigation state', () => {
    useCityStore.getState().setGuideState('walking', 'lab')
    expect(useCityStore.getState().guideStatus).toBe('walking')
    expect(useCityStore.getState().guideTarget).toBe('lab')
    expect(useCityStore.getState().activeLocation).toBe('plaza')

    useCityStore.getState().setGuideState('pointing', 'lab')
    expect(useCityStore.getState().guideStatus).toBe('pointing')
  })
})
