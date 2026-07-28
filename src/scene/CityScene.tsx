import { useEffect } from 'react'
import {
  getLocalizedLocations,
  getLocalizedSupplementalBuildings,
} from '../data/locations'
import { useLocale } from '../i18n/locale'
import { projectAnnexAssetPaths } from '../data/cityAssets'
import { Building } from '../world/Building'
import { CityGround } from '../world/CityGround'
import { CityDetails } from '../world/CityDetails'
import { NavigationCar } from '../world/NavigationCar'
import { GuideCharacter } from '../world/GuideCharacter'
import { Lighting } from './Lighting'
import type { QualityMode } from '../data/quality'

type CitySceneProps = {
  onReady: () => void
  qualityMode: QualityMode
  reducedMotion: boolean
}

export function CityScene({ onReady, qualityMode, reducedMotion }: CitySceneProps) {
  const { locale } = useLocale()
  const locations = getLocalizedLocations(locale)
  const supplementalBuildings = getLocalizedSupplementalBuildings(locale)

  useEffect(() => {
    onReady()
  }, [onReady])

  return (
    <>
      <fog attach="fog" args={['#091325', 40, 56]} />
      <Lighting qualityMode={qualityMode} />
      <group position={[0, -0.5, 0]}>
        <CityGround />
        {locations.map((location) => (
          <Building key={location.id} location={location} />
        ))}
        {supplementalBuildings.map((location, index) => (
          <Building
            key={`project-annex-${index}`}
            assetPath={projectAnnexAssetPaths[index]}
            location={location}
          />
        ))}
        <CityDetails qualityMode={qualityMode} />
        <NavigationCar qualityMode={qualityMode} reducedMotion={reducedMotion} />
        {qualityMode === 'full' && <GuideCharacter reducedMotion={reducedMotion} />}
      </group>
    </>
  )
}
