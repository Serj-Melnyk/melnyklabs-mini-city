import { getLocalizedLocation } from '../data/locations'
import { uiCopy, useLocale } from '../i18n/locale'
import { useCityStore } from '../store/useCityStore'

export function CarStatus() {
  const carStatus = useCityStore((state) => state.carStatus)
  const destination = useCityStore((state) => state.carDestination)
  const { locale } = useLocale()

  if (carStatus === 'idle') return null

  const location = getLocalizedLocation(destination, locale)
  const copy = uiCopy[locale]
  const message = carStatus === 'driving'
    ? copy.carTravelling(location.title)
    : copy.carArrived(location.title)

  return (
    <p className="sr-only" role="status" aria-live="polite">
      {message}
    </p>
  )
}
