/* eslint-disable react-hooks/immutability -- R3F cameras are intentionally mutated inside useFrame. */
import { useEffect, useLayoutEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, Spherical, Vector3 } from 'three'
import { sampleCameraRoute } from '../data/cameraRoute'
import { drivingCameraConfig } from '../data/drivingCamera'
import { useCityStore } from '../store/useCityStore'

type CameraControllerProps = {
  reducedMotion: boolean
}

// Keep the guided isometric route readable while giving desktop visitors a
// little more room to inspect façades and the streetscape with the pointer.
const horizontalLookLimit = MathUtils.degToRad(16)
const verticalLookLimit = MathUtils.degToRad(8)

export function CameraController({ reducedMotion }: CameraControllerProps) {
  const { camera, invalidate, size } = useThree()
  const lookTarget = useRef(new Vector3())
  const desiredPosition = useRef(new Vector3())
  const desiredTarget = useRef(new Vector3())
  const offset = useRef(new Vector3())
  const spherical = useRef(new Spherical())
  // Pointer input is intentionally split into a raw target and a damped
  // camera value. High-frequency mouse events otherwise make the desired
  // camera position jump by a few pixels each frame, which reads as jitter.
  const pointer = useRef({ x: 0, y: 0 })
  const pointerTarget = useRef({ x: 0, y: 0 })
  const viewportAspect = size.width / Math.max(size.height, 1)
  const responsiveDistance = viewportAspect > 1.65
    ? 0.88
    : viewportAspect < 0.9
      ? 1.18
      : 1

  useLayoutEffect(() => {
    const initial = sampleCameraRoute(useCityStore.getState().scrollProgress)
    camera.position.set(...initial.position)
    lookTarget.current.set(...initial.target)
    camera.lookAt(lookTarget.current)
    invalidate()
  }, [camera, invalidate])

  useEffect(
    () =>
      useCityStore.subscribe((state, previousState) => {
        if (
          state.scrollProgress !== previousState.scrollProgress ||
          state.carStatus !== previousState.carStatus
        ) {
          invalidate()
        }
      }),
    [invalidate],
  )

  useEffect(() => {
    const updatePointer = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== 'mouse') return
      if (!(event.target instanceof HTMLCanvasElement)) {
        pointerTarget.current.x = 0
        pointerTarget.current.y = 0
        invalidate()
        return
      }

      pointerTarget.current.x = MathUtils.clamp(
        (event.clientX / window.innerWidth) * 2 - 1,
        -1,
        1,
      )
      pointerTarget.current.y = MathUtils.clamp(
        -((event.clientY / window.innerHeight) * 2 - 1),
        -1,
        1,
      )
      invalidate()
    }

    const resetPointer = () => {
      pointerTarget.current.x = 0
      pointerTarget.current.y = 0
      invalidate()
    }

    window.addEventListener('pointermove', updatePointer, { passive: true })
    document.documentElement.addEventListener('mouseleave', resetPointer)

    return () => {
      window.removeEventListener('pointermove', updatePointer)
      document.documentElement.removeEventListener('mouseleave', resetPointer)
    }
  }, [invalidate, reducedMotion])

  useEffect(() => {
    const handleWheelZoom = (event: WheelEvent) => {
      // The canvas owns wheel zoom. Scrolling elsewhere keeps the native city
      // route available, and browser-level zoom shortcuts stay untouched.
      if (
        event.ctrlKey
        || event.metaKey
        || !(event.target instanceof HTMLCanvasElement)
      ) return

      event.preventDefault()
      const wheelDelta = Math.abs(event.deltaY) >= Math.abs(event.deltaX)
        ? event.deltaY
        : event.deltaX
      useCityStore.getState().adjustViewDistance(
        MathUtils.clamp(wheelDelta, -180, 180),
      )
      invalidate()
    }

    window.addEventListener('wheel', handleWheelZoom, { passive: false })
    return () => window.removeEventListener('wheel', handleWheelZoom)
  }, [invalidate])

  useFrame((_, delta) => {
    const cityState = useCityStore.getState()
    const isDrivingShot = !reducedMotion
      && cityState.carStatus === 'driving'

    pointer.current.x = MathUtils.damp(
      pointer.current.x,
      pointerTarget.current.x,
      reducedMotion ? 1000 : 3.4,
      delta,
    )
    pointer.current.y = MathUtils.damp(
      pointer.current.y,
      pointerTarget.current.y,
      reducedMotion ? 1000 : 3.4,
      delta,
    )

    if (isDrivingShot) {
      // The driving shot is an anchored orbital overview rather than a
      // following camera. The city and the upcoming road stay stable, so the
      // car supplies the motion without making the visitor feel spun around.
      desiredPosition.current.set(...drivingCameraConfig.position)
      desiredTarget.current.set(...drivingCameraConfig.target)

      // Zoom remains available during the established driving view. The
      // camera continues to damp toward the scaled position instead of
      // snapping when the visitor turns the wheel mid-journey.
      offset.current.copy(desiredPosition.current).sub(desiredTarget.current)
      offset.current.multiplyScalar(cityState.viewDistance * responsiveDistance)
      desiredPosition.current.copy(desiredTarget.current).add(offset.current)
    } else {
      const route = sampleCameraRoute(cityState.scrollProgress)
      desiredTarget.current.set(...route.target)
      desiredPosition.current.set(...route.position)

      offset.current.copy(desiredPosition.current).sub(desiredTarget.current)
      spherical.current.setFromVector3(offset.current)

      if (!reducedMotion) {
        spherical.current.theta += pointer.current.x * horizontalLookLimit
        spherical.current.phi = MathUtils.clamp(
          spherical.current.phi - pointer.current.y * verticalLookLimit,
          0.2,
          Math.PI - 0.2,
        )
      }

      offset.current.setFromSpherical(spherical.current)
      offset.current.multiplyScalar(cityState.viewDistance * responsiveDistance)
      desiredPosition.current.copy(desiredTarget.current).add(offset.current)
    }

    const damping = reducedMotion
      ? 1000
      : isDrivingShot
        ? drivingCameraConfig.damping
        : 4.7
    camera.position.x = MathUtils.damp(
      camera.position.x,
      desiredPosition.current.x,
      damping,
      delta,
    )
    camera.position.y = MathUtils.damp(
      camera.position.y,
      desiredPosition.current.y,
      damping,
      delta,
    )
    camera.position.z = MathUtils.damp(
      camera.position.z,
      desiredPosition.current.z,
      damping,
      delta,
    )
    lookTarget.current.x = MathUtils.damp(
      lookTarget.current.x,
      desiredTarget.current.x,
      damping,
      delta,
    )
    lookTarget.current.y = MathUtils.damp(
      lookTarget.current.y,
      desiredTarget.current.y,
      damping,
      delta,
    )
    lookTarget.current.z = MathUtils.damp(
      lookTarget.current.z,
      desiredTarget.current.z,
      damping,
      delta,
    )
    camera.lookAt(lookTarget.current)

    const positionDistance = camera.position.distanceTo(desiredPosition.current)
    const targetDistance = lookTarget.current.distanceTo(desiredTarget.current)

    if (!reducedMotion && positionDistance + targetDistance > 0.002) {
      invalidate()
    }
  })

  return null
}
