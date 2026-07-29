export type PanelSwipe = {
  startX: number
  startY: number
  endX: number
  endY: number
}

const DISMISS_DISTANCE = 56
const HORIZONTAL_TOLERANCE = 56

export function isPanelDismissSwipe({ startX, startY, endX, endY }: PanelSwipe) {
  const verticalDistance = endY - startY
  const horizontalDistance = Math.abs(endX - startX)

  return (
    verticalDistance >= DISMISS_DISTANCE &&
    horizontalDistance <= HORIZONTAL_TOLERANCE &&
    verticalDistance > horizontalDistance
  )
}
