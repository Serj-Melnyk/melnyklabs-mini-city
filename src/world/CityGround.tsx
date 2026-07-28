import { carRouteConfig, sampleCarRoute } from '../data/carRoute'
import { crosswalkConfig, crosswalks } from '../data/cityProps'
import { buildingLocations } from '../data/locations'
import { Shape } from 'three'
import type { CityLocation } from '../data/locations'

const roadMarkers = Array.from({ length: 32 }, (_, index) =>
  sampleCarRoute(index / 32),
)

const roadOuterRadius = carRouteConfig.roadOuterRadius

const paverApproaches = buildingLocations.flatMap((location, locationIndex) => {
  const [x, , z] = location.position
  const buildingRadius = Math.hypot(x, z)
  const angle = Math.atan2(x, z)
  const pathStartRadius = roadOuterRadius + 0.18
  const platformReach = Math.max(location.size[0], location.size[2]) / 2 + 0.26
  const pathEndRadius = buildingRadius - platformReach
  const pathLength = Math.max(0, pathEndRadius - pathStartRadius)
  const tileGap = 0.035
  const tileCount = Math.max(0, Math.ceil(pathLength / 0.38))
  const tileLength = tileCount === 0
    ? 0
    : (pathLength - tileGap * (tileCount - 1)) / tileCount

  return Array.from({ length: tileCount }, (_, tileIndex) => {
    const tileRadius = pathStartRadius
      + tileLength / 2
      + tileIndex * (tileLength + tileGap)

    return {
      id: `${location.id}-${locationIndex}-${tileIndex}`,
      position: [
        Math.sin(angle) * tileRadius,
        0.075,
        Math.cos(angle) * tileRadius,
      ] as [number, number, number],
      rotationY: angle,
      length: tileLength,
      color: tileIndex % 2 === 0 ? '#b4a59a' : '#a99a91',
    }
  })
})

// The city is a tabletop object rather than a perfect circle. The twelve
// chamfered edges mirror the cut-corner silhouette in the approved reference
// while still leaving even clearance around every configured building.
const dioramaFootprintScale = 1.2

// The editable city pads now reach farther into the six outer sectors. Grow
// the tabletop evenly, retaining its approved cut-corner silhouette while
// leaving a visible ground margin around every building platform.
const dioramaFootprint: [number, number][] = [
  [-10.9, -3.3], [-9.2, -7.4], [-4.5, -10.15], [3.35, -10.15],
  [8.65, -7.2], [10.7, -3.05], [10.7, 3.8], [8.35, 7.7],
  [3.1, 9.85], [-4.3, 9.85], [-9.15, 7.1], [-10.85, 2.7],
].map(([x, z]) => [
  x * dioramaFootprintScale,
  z * dioramaFootprintScale,
] as [number, number])

const dioramaShape = new Shape()
dioramaFootprint.forEach(([x, z], index) => {
  if (index === 0) dioramaShape.moveTo(x, -z)
  else dioramaShape.lineTo(x, -z)
})
dioramaShape.closePath()

const platformGeometry = {
  lower: { depth: 0.44, bevelEnabled: false },
  middle: { depth: 0.28, bevelEnabled: false },
  upper: { depth: 0.36, bevelEnabled: false },
} as const

const plazaPaverSpokes = Array.from({ length: 12 }, (_, index) => {
  const angle = (index / 12) * Math.PI * 2
  const radius = 2.3

  return {
    position: [Math.sin(angle) * radius, 0.092, Math.cos(angle) * radius] as [number, number, number],
    rotationY: angle - Math.PI / 2,
  }
})

// A few deliberately irregular, low-profile grass facets break up the broad
// green tabletop without needing a raster texture or competing with the road.
// They stay in the open outer sectors so the circular vehicle lane and all
// building platforms remain crisp.
const grassTexturePatches = [
  { position: [-10.2, 0.027, -1.8] as [number, number, number], scale: [1.25, 0.78], rotation: 0.22, color: '#576941' },
  { position: [-8.45, 0.027, 4.65] as [number, number, number], scale: [1.5, 0.72], rotation: -0.4, color: '#718150' },
  { position: [-5.2, 0.027, 8.3] as [number, number, number], scale: [1.7, 0.82], rotation: 0.55, color: '#52643f' },
  { position: [-1.2, 0.027, 9.35] as [number, number, number], scale: [1.35, 0.62], rotation: -0.1, color: '#718150' },
  { position: [3.65, 0.027, 9.1] as [number, number, number], scale: [1.6, 0.78], rotation: 0.38, color: '#50613e' },
  { position: [8.2, 0.027, 6.15] as [number, number, number], scale: [1.42, 0.66], rotation: -0.62, color: '#718150' },
  { position: [10.25, 0.027, 1.05] as [number, number, number], scale: [1.48, 0.74], rotation: 0.1, color: '#536640' },
  { position: [9.75, 0.027, -3.55] as [number, number, number], scale: [1.24, 0.65], rotation: 0.7, color: '#718150' },
  { position: [5.3, 0.027, -8.25] as [number, number, number], scale: [1.7, 0.74], rotation: -0.25, color: '#536640' },
  { position: [-0.6, 0.027, -8.85] as [number, number, number], scale: [1.4, 0.62], rotation: 0.48, color: '#718150' },
  { position: [-5.05, 0.027, -8.0] as [number, number, number], scale: [1.6, 0.75], rotation: -0.58, color: '#52643f' },
  { position: [-8.85, 0.027, -5.3] as [number, number, number], scale: [1.35, 0.68], rotation: 0.3, color: '#718150' },
] as const

function FoundationCurb({ location }: { location: CityLocation }) {
  const [width, , depth] = location.size
  const curbWidth = width + 0.66
  const curbDepth = depth + 0.66
  const curbThickness = 0.12

  return (
    <group
      position={[location.position[0], 0.13, location.position[2]]}
      rotation={[0, location.rotationY, 0]}
    >
      <mesh receiveShadow position={[0, 0, curbDepth / 2]}>
        <boxGeometry args={[curbWidth, 0.04, curbThickness]} />
        <meshStandardMaterial color="#c0b2aa" roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[0, 0, -curbDepth / 2]}>
        <boxGeometry args={[curbWidth, 0.04, curbThickness]} />
        <meshStandardMaterial color="#c0b2aa" roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[curbWidth / 2, 0, 0]}>
        <boxGeometry args={[curbThickness, 0.04, curbDepth]} />
        <meshStandardMaterial color="#b7aaa5" roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[-curbWidth / 2, 0, 0]}>
        <boxGeometry args={[curbThickness, 0.04, curbDepth]} />
        <meshStandardMaterial color="#b7aaa5" roughness={0.95} />
      </mesh>
    </group>
  )
}

export function CityGround() {
  return (
    <group>
      <mesh receiveShadow position={[0, -0.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <extrudeGeometry args={[dioramaShape, platformGeometry.lower]} />
        <meshStandardMaterial color="#20273a" roughness={0.97} />
      </mesh>
      <mesh
        receiveShadow
        position={[0, -0.48, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[0.992, 1, 0.992]}
      >
        <extrudeGeometry args={[dioramaShape, platformGeometry.middle]} />
        <meshStandardMaterial color="#363b53" roughness={0.96} />
      </mesh>
      <mesh
        receiveShadow
        position={[0, -0.38, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[0.975, 1, 0.975]}
      >
        <extrudeGeometry args={[dioramaShape, platformGeometry.upper]} />
        <meshStandardMaterial color="#62734f" roughness={0.98} />
      </mesh>
      {grassTexturePatches.map((patch, index) => (
        <mesh
          key={`grass-texture-${index}`}
          receiveShadow
          position={patch.position}
          rotation={[-Math.PI / 2, 0, patch.rotation]}
          scale={[patch.scale[0], patch.scale[1], 1]}
        >
          <circleGeometry args={[0.78, index % 2 === 0 ? 6 : 7]} />
          <meshStandardMaterial color={patch.color} roughness={1} />
        </mesh>
      ))}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[3.35, roadOuterRadius, 64]} />
        <meshStandardMaterial color="#454b60" roughness={0.94} />
      </mesh>
      <mesh receiveShadow position={[0, 0.035, 0]}>
        <cylinderGeometry args={[3.05, 3.05, 0.09, 12]} />
        <meshStandardMaterial color="#938b94" roughness={0.96} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.09, 0]}>
        <ringGeometry args={[2.4, 2.46, 12]} />
        <meshStandardMaterial color="#b5a9a8" roughness={0.98} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.092, 0]}>
        <ringGeometry args={[1.77, 1.82, 12]} />
        <meshStandardMaterial color="#b5a9a8" roughness={0.98} />
      </mesh>
      {plazaPaverSpokes.map((spoke, index) => (
        <mesh
          key={`plaza-paver-spoke-${index}`}
          receiveShadow
          position={spoke.position}
          rotation={[0, spoke.rotationY, 0]}
        >
          <boxGeometry args={[1.14, 0.012, 0.035]} />
          <meshStandardMaterial color="#847d8b" roughness={0.99} />
        </mesh>
      ))}
      <mesh receiveShadow position={[0, 0.13, 0]}>
        <cylinderGeometry args={[1.48, 1.72, 0.12, 8]} />
        <meshStandardMaterial color="#79768a" roughness={0.94} />
      </mesh>
      <mesh receiveShadow position={[0, 0.235, 0]}>
        <cylinderGeometry args={[1.13, 1.46, 0.11, 8]} />
        <meshStandardMaterial color="#b9aaa4" roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[0, 0.33, 0]}>
        <cylinderGeometry args={[0.8, 1.1, 0.1, 8]} />
        <meshStandardMaterial color="#d8cabd" roughness={0.96} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.055, 0]}>
        <ringGeometry args={[3.12, 3.34, 12]} />
        <meshStandardMaterial color="#c1b2a8" roughness={0.96} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.052, 0]}>
        <ringGeometry args={[roadOuterRadius, 5.47, 48]} />
        <meshStandardMaterial color="#c1b2a8" roughness={0.96} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.09, 0]}>
        <ringGeometry args={[1.18, 1.62, 12]} />
        <meshStandardMaterial color="#c8b8ac" roughness={0.97} />
      </mesh>
      {paverApproaches.map((tile) => (
        <mesh
          key={`paver-approach-${tile.id}`}
          receiveShadow
          position={tile.position}
          rotation={[0, tile.rotationY, 0]}
        >
          <boxGeometry args={[1.08, 0.035, tile.length]} />
          <meshStandardMaterial color={tile.color} roughness={0.97} />
        </mesh>
      ))}
      {buildingLocations.map((location, index) => (
        <mesh
          key={`green-bed-${location.id}-${index}`}
          receiveShadow
          position={[location.position[0], 0.025, location.position[2]]}
          rotation={[0, location.rotationY, 0]}
        >
          <boxGeometry args={[location.size[0] + 0.92, 0.08, location.size[2] + 0.92]} />
          <meshStandardMaterial color="#657052" roughness={0.99} />
        </mesh>
      ))}
      {buildingLocations.map((location, index) => (
        <mesh
          key={`sidewalk-${location.id}-${index}`}
          receiveShadow
          position={[location.position[0], 0.055, location.position[2]]}
          rotation={[0, location.rotationY, 0]}
        >
          <boxGeometry args={[location.size[0] + 0.48, 0.11, location.size[2] + 0.48]} />
          <meshStandardMaterial color="#928b96" roughness={0.98} />
        </mesh>
      ))}
      {buildingLocations.map((location, index) => (
        <FoundationCurb key={`foundation-curb-${location.id}-${index}`} location={location} />
      ))}
      {roadMarkers.map((pose, index) => (
        <mesh
          key={index}
          receiveShadow
          position={[pose.position[0], 0.065, pose.position[2]]}
          rotation={[0, pose.rotationY, 0]}
        >
          <boxGeometry args={[0.46, 0.025, 0.055]} />
          <meshStandardMaterial color="#d9d0c5" roughness={0.95} />
        </mesh>
      ))}
      {crosswalks.map((crosswalk) => (
        <group
          key={`crosswalk-${crosswalk.id}`}
          position={crosswalk.position}
          rotation={[0, crosswalk.rotationY, 0]}
        >
          {crosswalkConfig.stripeOffsets.map((offset, index) => (
            <mesh key={index} receiveShadow position={[0, 0.095, offset]}>
              <boxGeometry args={crosswalkConfig.stripeSize} />
              <meshStandardMaterial color="#e3d9ce" roughness={0.96} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}
