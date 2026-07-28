import { useGLTF } from '@react-three/drei'
import { useEffect, useMemo } from 'react'
import { Color } from 'three'
import {
  cityAssetPaths,
  dracoDecoderPath,
  projectAnnexAssetPaths,
} from '../data/cityAssets'
import type { CityLocation } from '../data/locations'
import { InteractiveObject } from './InteractiveObject'
import { cloneModel, forEachStandardMaterial } from './modelUtils'

type BuildingProps = {
  assetPath?: string
  location: CityLocation
}

const materialColorOverrides: Record<string, string> = {
  'Studio navy': '#29324a',
  'Studio teal': '#4db8aa',
  'Studio code background': '#09182b',
  'Studio code mark': '#4be3ca',
  'Studio glass': '#183047',
  'Cream trim': '#dec8b3',
  'District one coral': '#ca5d48',
  'District one highlight': '#e98267',
  'District one cream': '#e0cbb7',
  'District one glass': '#263044',
  'District two teal': '#559f99',
  'District two sign': '#20283b',
  'District two cream': '#dbc9b8',
  'District two glass': '#233046',
  'Project mustard': '#b88739',
  'Project shadow': '#765033',
  'Project cream': '#dfcbb6',
  'Project glass': '#263044',
  'Garage lavender': '#596077',
  'Garage dark': '#272c40',
  'Garage trim': '#d8c8b9',
  'Contact cream': '#d9ccbe',
  'Contact dark': '#252c3d',
  'Contact coral': '#d66a52',
  Planter: '#67483b',
  'Planter leaves': '#596a3f',
  'District one planters': '#67483b',
  'District one plants': '#596a3f',
  'District two planters': '#67483b',
  'District two plants': '#596a3f',
  'Project planters': '#67483b',
  'Project plants': '#596a3f',
}

const isWindowGlass = (materialName: string) =>
  materialName.toLowerCase().includes('glass')

export function Building({ assetPath, location }: BuildingProps) {
  const modelPath = assetPath ?? cityAssetPaths[location.id]
  const { scene } = useGLTF(modelPath, dracoDecoderPath)
  const model = useMemo(() => {
    const clone = cloneModel(scene)

    forEachStandardMaterial(clone, (material) => {
      const override = materialColorOverrides[material.name]
      if (override) material.color.set(override)
    })

    return clone
  }, [scene])

  return (
    <InteractiveObject location={location}>
      {({ isActive, isHovered }) => (
        <ProductionBuildingModel
          active={isActive}
          hovered={isHovered}
          model={model}
          scale={location.modelScale ?? 1}
          scaleY={location.modelScaleY ?? location.modelScale ?? 1}
        />
      )}
    </InteractiveObject>
  )
}

function ProductionBuildingModel({
  active,
  hovered,
  model,
  scale,
  scaleY,
}: {
  active: boolean
  hovered: boolean
  model: ReturnType<typeof cloneModel>
  scale: number
  scaleY: number
}) {
  useEffect(() => {
    forEachStandardMaterial(model, (material) => {
      if (!material.userData.baseEmissive) {
        material.userData.baseEmissive = material.emissive.getHex()
        material.userData.baseEmissiveIntensity = material.emissiveIntensity
      }

      const highlighted = active || hovered
      const preserveWindowColor = isWindowGlass(material.name)

      // Window glazing is already authored in the city palette. Keeping its
      // base emissive state stable prevents the Studio and Lab turquoise from
      // dimming when their interactive wrapper is hovered or focused.
      material.emissive = !preserveWindowColor && highlighted
        ? new Color(material.color).multiplyScalar(0.72)
        : new Color(material.userData.baseEmissive)
      material.emissiveIntensity = !preserveWindowColor && highlighted
        ? 0.18
        : material.userData.baseEmissiveIntensity
      material.needsUpdate = true
    })
  }, [active, hovered, model])

  return (
    <group scale={[scale, scaleY, scale]}>
      <primitive object={model} />
    </group>
  )
}

Object.values(cityAssetPaths).forEach((path) => useGLTF.preload(path, dracoDecoderPath))
projectAnnexAssetPaths.forEach((path) => useGLTF.preload(path, dracoDecoderPath))
