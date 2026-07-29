import { describe, expect, it } from 'vitest'
import { isPanelDismissSwipe } from './panelGestures'

describe('panel dismissal swipe', () => {
  it('recognizes a deliberate downward swipe', () => {
    expect(isPanelDismissSwipe({
      startX: 200,
      startY: 320,
      endX: 215,
      endY: 410,
    })).toBe(true)
  })

  it('keeps scrolling and horizontal gestures inside the panel', () => {
    expect(isPanelDismissSwipe({
      startX: 200,
      startY: 410,
      endX: 202,
      endY: 320,
    })).toBe(false)
    expect(isPanelDismissSwipe({
      startX: 200,
      startY: 320,
      endX: 280,
      endY: 420,
    })).toBe(false)
  })

  it('recognizes a compact phone swipe without reacting to a tap', () => {
    expect(isPanelDismissSwipe({
      startX: 180,
      startY: 120,
      endX: 192,
      endY: 181,
    })).toBe(true)
    expect(isPanelDismissSwipe({
      startX: 180,
      startY: 120,
      endX: 183,
      endY: 144,
    })).toBe(false)
  })
})
