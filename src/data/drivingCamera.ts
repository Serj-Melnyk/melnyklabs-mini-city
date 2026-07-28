export const drivingCameraConfig = {
  // A fixed, high three-quarter view keeps the entire circular road in frame.
  // The car moves through the shot; the camera never circles or chases it.
  position: [0, 14.2, 21.5],
  target: [0, 0.1, 0],
  // Lower damping gives the establishing move a calm, cinematic ease-in.
  damping: 1.7,
} as const
