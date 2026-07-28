import { getLocalizedVisibleLocations } from '../data/locations'
import { uiCopy, useLocale } from '../i18n/locale'
import { useCityStore } from '../store/useCityStore'

export function WebGLFallback() {
  const setActiveLocation = useCityStore((state) => state.setActiveLocation)
  const { locale } = useLocale()
  const locations = getLocalizedVisibleLocations(locale)
  const copy = uiCopy[locale]

  return (
    <div className="webgl-fallback">
      <div>
        <h2>{copy.fallbackTitle}</h2>
        <p>{copy.fallbackDescription}</p>
        <div className="fallback-links">
          {locations.map((location) => (
            <button key={location.id} type="button" onClick={() => setActiveLocation(location.id)}>
              {location.navLabel}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
