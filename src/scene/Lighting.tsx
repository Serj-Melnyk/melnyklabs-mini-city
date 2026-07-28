import type { QualityMode } from '../data/quality'

export function Lighting({ qualityMode }: { qualityMode: QualityMode }) {
  const fullQuality = qualityMode === 'full'

  return (
    <>
      <hemisphereLight args={['#91b7e4', '#121827', 1.05]} />
      <ambientLight color="#a9b6d0" intensity={0.12} />
      <directionalLight
        castShadow={fullQuality}
        color="#ffdda9"
        intensity={2.85}
        position={[-9, 14, 10]}
        shadow-mapSize-width={fullQuality ? 1024 : 512}
        shadow-mapSize-height={fullQuality ? 1024 : 512}
        shadow-camera-near={1}
        shadow-camera-far={35}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.00015}
        shadow-normalBias={0.04}
      />
    </>
  )
}
