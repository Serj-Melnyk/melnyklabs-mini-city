import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { CityScene } from './CityScene'
import { CameraController } from './CameraController'
import type { QualityMode } from '../data/quality'

type CityCanvasProps = {
  onReady: () => void
  qualityMode: QualityMode
  reducedMotion: boolean
}

export function CityCanvas({ onReady, qualityMode, reducedMotion }: CityCanvasProps) {
  const lightweight = qualityMode === 'light'

  return (
    <Canvas
      dpr={lightweight ? 1 : [1, 1.5]}
      frameloop="demand"
      shadows={lightweight ? false : 'basic'}
      // The Ref.png city occupies nearly the full 1440×900 overview while its
      // foreground station still clears the lower tabletop edge. This lens
      // retains the complete six-building composition without the distant,
      // under-scaled look of the previous 40° framing.
      camera={{ position: [7.3, 9, 18.9], fov: 34, near: 0.1, far: 100 }}
      gl={{ antialias: !lightweight, alpha: true, powerPreference: 'high-performance' }}
      style={{ touchAction: 'pan-y' }}
    >
      <CameraController reducedMotion={reducedMotion} />
      <Suspense fallback={null}>
        <CityScene
          onReady={onReady}
          qualityMode={qualityMode}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  )
}
