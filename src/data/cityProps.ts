export type CityPropPosition = [number, number, number]

export type CrosswalkPose = {
  id: string
  /** Local Blender anchor for an editable zebra crossing. */
  position: CityPropPosition
  rotationY: number
}

// The owner removed pedestrian crossings from this version of the diorama.
// Keep the data contract empty so CityGround renders no zebra geometry while
// preserving a straightforward place to configure it in a later revision.
export const crosswalks: CrosswalkPose[] = []

export const crosswalkConfig = {
  // The stripe depth is 0.14, so the 0.2 spacing leaves a clear 0.06 gap.
  // This makes the zebra pattern legible without shortening its road span.
  stripeOffsets: [-0.5, -0.3, -0.1, 0.1, 0.3, 0.5],
  // Each stripe spans the complete 3.35–5.25 road band, from inner curb to
  // outer curb, rather than leaving short marks in its centre.
  stripeSize: [1.9, 0.025, 0.14] as const,
}

export const treePoses = [
  { position: [-2.35, 0, -1.55] as CityPropPosition, rotation: 0 },
  { position: [2.35, 0, -1.57659] as CityPropPosition, rotation: 0.7 },
  { position: [-2.55, 0, 1.05] as CityPropPosition, rotation: 1.4 },
  { position: [2.55, 0, 1.05] as CityPropPosition, rotation: 2.1 },
  { position: [-9.31726, 0, -3.64085] as CityPropPosition, rotation: 2.8 },
  { position: [-4.79267, 0.10276, -8.15983] as CityPropPosition, rotation: 3.5 },
  { position: [4.39897, 0.19313, -7.68439] as CityPropPosition, rotation: 4.2 },
  { position: [8.68006, 0, -1.94456] as CityPropPosition, rotation: 4.9 },
  { position: [-9, 0, 1.55] as CityPropPosition, rotation: 5.6 },
  { position: [-8.55, 0, -1.85] as CityPropPosition, rotation: 6.3 },
  { position: [9.15555, 0, -0.22495] as CityPropPosition, rotation: 6.14945 },
  { position: [7.11805, 0, 5.96346] as CityPropPosition, rotation: 6.84945 },
  { position: [-5.29252, 0, 7.52511] as CityPropPosition, rotation: 8.4 },
  { position: [-2.48134, 0, 8.15] as CityPropPosition, rotation: 9.1 },
  { position: [4.76778, 0, 8.31663] as CityPropPosition, rotation: 9.8 },
  { position: [-4.08187, 0, -7.46869] as CityPropPosition, rotation: 10.5 },
  { position: [3.71903, 0, -6.45] as CityPropPosition, rotation: 11.2 },
  { position: [-6.56115, 0.07095, 7.63448] as CityPropPosition, rotation: 12.15138 },
  { position: [9.89566, 0.07253, 3.40512] as CityPropPosition, rotation: 12.6 },
]

export const treePositions = treePoses.map(({ position }) => position)

export const lampPositions: CityPropPosition[] = [
  [-1.45, 0, -2.25], [0, 0, -2.75], [1.45, 0, -2.25],
  [-2.75, 0, -0.45], [2.75, 0, -0.45], [-2.35, 0, 1.85],
  [-1.55, 0, 2.5], [1.55, 0, 2.5],
]

export const benchPoses = [
  { position: [-0.67421, 0.22, -2.47902] as CityPropPosition, rotation: 0.28113 },
  { position: [0.72925, 0.22, -2.53942] as CityPropPosition, rotation: -0.18852 },
  { position: [-0.70556, 0.22, 2.48307] as CityPropPosition, rotation: -3.43186 },
  { position: [2.31671, 0.22, 0.01414] as CityPropPosition, rotation: -1.56496 },
  { position: [-2.32404, 0.20064, 0.01334] as CityPropPosition, rotation: 1.57956 },
  { position: [1.88072, 0.22, 1.85] as CityPropPosition, rotation: -2.33111 },
]

export const miniCityDetails = {
  playground: { position: [5.55, 0, 5.8] as CityPropPosition, rotation: -0.32 },
  swing: { position: [-7.25, 0, -2.7] as CityPropPosition, rotation: 0.35 },
  dog: { position: [4.6, 0, 6.85] as CityPropPosition, rotation: -1.85 },
}

export const shrubPositions: CityPropPosition[] = [
  [-6.85, 0, -6.15], [-5.8, 0, -5.9], [5.75, 0, -5.95], [6.9, 0, -5.75],
  [-9.15, 0, 1.15], [-9.2, 0, 3.25], [8.7, 0, 0.75], [8.7, 0, 2.65],
  [-5.6, 0, 6.9], [-3.1, 0, 7.75], [-0.7, 0, 7.6], [2.2, 0, 7.6],
  // Compact road-facing planting groups keep the six façades rooted in their
  // pads, echoing the reference without turning the vehicle ring into a hedge.
  [-1.55, 0, -5.6], [-0.55, 0, -5.75], [0.55, 0, -5.75], [1.55, 0, -5.6],
  [-5.35, 0, -4.45], [5.8, 0, -4.15], [7.25, 0, -4.0],
  [7.95, 0, 3.9], [1.5, 0, 8.5],
]
