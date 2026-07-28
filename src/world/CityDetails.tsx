import { Instance, Instances } from '@react-three/drei'
import {
  benchPoses,
  lampPositions,
  miniCityDetails,
  shrubPositions,
  treePoses,
} from '../data/cityProps'
import type { QualityMode } from '../data/quality'

export function CityDetails({ qualityMode }: { qualityMode: QualityMode }) {
  const visibleTrees = qualityMode === 'light' ? treePoses.slice(0, 4) : treePoses

  return (
    <group>
      <Instances limit={visibleTrees.length}>
        <cylinderGeometry args={[0.085, 0.12, 0.96, 8]} />
        <meshStandardMaterial color="#735041" roughness={1} />
        {visibleTrees.map(({ position }) => (
          <Instance
            key={`trunk-${position.join('-')}`}
            position={[position[0], position[1] + 0.48, position[2]]}
          />
        ))}
      </Instances>

      <Instances limit={visibleTrees.length}>
        <dodecahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial color="#788954" roughness={0.96} />
        {visibleTrees.map(({ position, rotation }, index) => (
          <Instance
            key={`crown-${position.join('-')}`}
            position={[position[0], position[1] + 1.16, position[2]]}
            scale={index < 4 ? 0.68 + (index % 3) * 0.04 : 0.56 + (index % 3) * 0.04}
            rotation={[0, rotation, 0]}
          />
        ))}
      </Instances>

      {qualityMode === 'full' && <Instances limit={lampPositions.length}>
        <cylinderGeometry args={[0.11, 0.13, 0.05, 8]} />
        <meshStandardMaterial color="#2a3048" roughness={0.86} />
        {lampPositions.map((position) => (
          <Instance
            key={`lamp-base-${position.join('-')}`}
            position={[position[0], 0.025, position[2]]}
          />
        ))}
      </Instances>}

      {qualityMode === 'full' && <Instances limit={lampPositions.length}>
        <cylinderGeometry args={[0.035, 0.055, 1.18, 8]} />
        <meshStandardMaterial color="#243454" roughness={0.76} />
        {lampPositions.map((position) => (
          <Instance
            key={`lamp-${position.join('-')}`}
            position={[position[0], 0.59, position[2]]}
          />
        ))}
      </Instances>}

      {qualityMode === 'full' && <Instances limit={lampPositions.length}>
        <sphereGeometry args={[0.105, 10, 8]} />
        <meshStandardMaterial
          color="#ffda99"
          emissive="#ffcb78"
          emissiveIntensity={0.68}
          roughness={0.48}
        />
        {lampPositions.map((position) => (
          <Instance
            key={`light-${position.join('-')}`}
            position={[position[0], 1.22, position[2]]}
          />
        ))}
      </Instances>}

      {qualityMode === 'full' && <Instances limit={benchPoses.length}>
        <boxGeometry args={[1.0, 0.12, 0.38]} />
        <meshStandardMaterial color="#8b5c42" roughness={0.9} />
        {benchPoses.map(({ position, rotation }) => (
          <Instance
            key={`bench-seat-${position.join('-')}`}
            position={position}
            rotation={[0, rotation, 0]}
          />
        ))}
      </Instances>}

      {qualityMode === 'full' && <Instances limit={benchPoses.length}>
        <boxGeometry args={[1.0, 0.42, 0.1]} />
        <meshStandardMaterial color="#735041" roughness={0.92} />
        {benchPoses.map(({ position, rotation }) => (
          <Instance
            key={`bench-back-${position.join('-')}`}
            position={[
              position[0] - Math.sin(rotation) * 0.18,
              position[1] + 0.23,
              position[2] - Math.cos(rotation) * 0.18,
            ]}
            rotation={[0, rotation, 0]}
          />
        ))}
      </Instances>}

      {qualityMode === 'full' && <Instances limit={benchPoses.length * 2}>
        <boxGeometry args={[0.08, 0.32, 0.24]} />
        <meshStandardMaterial color="#2b3042" roughness={0.9} />
        {benchPoses.flatMap(({ position, rotation }) => {
          const offsetX = Math.cos(rotation) * 0.34
          const offsetZ = -Math.sin(rotation) * 0.34

          return [-1, 1].map((direction) => (
            <Instance
              key={`bench-leg-${position.join('-')}-${direction}`}
              position={[
                position[0] + offsetX * direction,
                position[1] - 0.08,
                position[2] + offsetZ * direction,
              ]}
              rotation={[0, rotation, 0]}
            />
          ))
        })}
      </Instances>}

      {qualityMode === 'full' && <Instances limit={shrubPositions.length}>
        <dodecahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#536540" roughness={0.98} />
        {shrubPositions.map((position, index) => (
          <Instance
            key={`shrub-${position.join('-')}`}
            position={[position[0], 0.2, position[2]]}
            rotation={[0, index * 0.7, 0]}
            scale={0.8 + (index % 3) * 0.12}
          />
        ))}
      </Instances>}

      {qualityMode === 'full' && <Playground />}
      {qualityMode === 'full' && <SwingSet />}
      {qualityMode === 'full' && <SmallDog />}
    </group>
  )
}

function Playground() {
  const { position, rotation } = miniCityDetails.playground

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh receiveShadow position={[0, 0.025, 0]}>
        <boxGeometry args={[1.5, 0.05, 1.2]} />
        <meshStandardMaterial color="#d7c7aa" roughness={0.98} />
      </mesh>
      <mesh castShadow position={[-0.28, 0.56, 0]} rotation={[0, 0, -0.28]}>
        <boxGeometry args={[0.09, 1.18, 0.09]} />
        <meshStandardMaterial color="#6ed8c5" roughness={0.86} />
      </mesh>
      <mesh castShadow position={[0.23, 0.56, 0]} rotation={[0, 0, 0.28]}>
        <boxGeometry args={[0.09, 1.18, 0.09]} />
        <meshStandardMaterial color="#6ed8c5" roughness={0.86} />
      </mesh>
      <mesh castShadow position={[0.08, 1.02, 0]}>
        <boxGeometry args={[0.7, 0.1, 0.11]} />
        <meshStandardMaterial color="#e4ad52" roughness={0.86} />
      </mesh>
      <mesh castShadow position={[0.48, 0.24, 0]} rotation={[0, 0, -0.62]}>
        <boxGeometry args={[0.48, 0.12, 0.36]} />
        <meshStandardMaterial color="#f2866e" roughness={0.83} />
      </mesh>
    </group>
  )
}

function SwingSet() {
  const { position, rotation } = miniCityDetails.swing

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow position={[0, 1.12, 0]}>
        <boxGeometry args={[1.38, 0.1, 0.1]} />
        <meshStandardMaterial color="#8f91ad" roughness={0.84} />
      </mesh>
      {[-0.56, 0.56].flatMap((x) => [-1, 1].map((direction) => (
        <mesh
          key={`${x}-${direction}`}
          castShadow
          position={[x, 0.56, direction * 0.32]}
          rotation={[-direction * 0.42, 0, 0]}
        >
          <boxGeometry args={[0.09, 1.18, 0.09]} />
          <meshStandardMaterial color="#8f91ad" roughness={0.84} />
        </mesh>
      )))}
      {[-0.22, 0.22].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 0.73, 0]}>
            <boxGeometry args={[0.018, 0.7, 0.018]} />
            <meshStandardMaterial color="#f7f3e8" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.38, 0]}>
            <boxGeometry args={[0.32, 0.06, 0.18]} />
            <meshStandardMaterial color="#e4ad52" roughness={0.84} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function SmallDog() {
  const { position, rotation } = miniCityDetails.dog
  const furColor = '#b67a4c'
  const darkFurColor = '#6b4936'

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh castShadow position={[0, 0.2, 0]} scale={[1.25, 0.74, 0.72]}>
        <dodecahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color={furColor} roughness={0.9} />
      </mesh>

      <mesh castShadow position={[0.25, 0.3, 0]} scale={[0.76, 0.95, 0.8]}>
        <dodecahedronGeometry args={[0.13, 0]} />
        <meshStandardMaterial color={furColor} roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0.375, 0.27, 0]}>
        <boxGeometry args={[0.16, 0.105, 0.13]} />
        <meshStandardMaterial color="#c58a58" roughness={0.92} />
      </mesh>
      <mesh castShadow position={[0.465, 0.275, 0]}>
        <dodecahedronGeometry args={[0.045, 0]} />
        <meshStandardMaterial color="#332a2a" roughness={0.82} />
      </mesh>

      {[-1, 1].map((direction) => (
        <group key={`dog-face-${direction}`}>
          <mesh
            castShadow
            position={[0.22, 0.395, direction * 0.082]}
            rotation={[direction * 0.18, 0, direction * 0.18]}
          >
            <coneGeometry args={[0.06, 0.14, 4]} />
            <meshStandardMaterial color={darkFurColor} roughness={0.94} />
          </mesh>
          <mesh position={[0.325, 0.325, direction * 0.09]}>
            <sphereGeometry args={[0.018, 6, 4]} />
            <meshStandardMaterial color="#17171c" roughness={0.72} />
          </mesh>
        </group>
      ))}

      <mesh position={[0.38, 0.225, 0]}>
        <boxGeometry args={[0.075, 0.018, 0.075]} />
        <meshStandardMaterial color="#5c372b" roughness={0.9} />
      </mesh>

      {[-0.12, 0.12].flatMap((x) => [-0.1, 0.1].map((z) => (
        <mesh key={`${x}-${z}`} castShadow position={[x, 0.08, z]}>
          <cylinderGeometry args={[0.035, 0.04, 0.16, 6]} />
          <meshStandardMaterial color={darkFurColor} roughness={0.94} />
        </mesh>
      )))}
      <mesh castShadow position={[-0.26, 0.29, 0]} rotation={[0, 0, -0.8]}>
        <boxGeometry args={[0.08, 0.24, 0.06]} />
        <meshStandardMaterial color={furColor} roughness={0.9} />
      </mesh>
    </group>
  )
}
