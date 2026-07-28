import { getLocalizedLocation } from '../data/locations'
import { uiCopy, useLocale } from '../i18n/locale'
import { useCityStore } from '../store/useCityStore'

export function GuideStatus() {
  const status = useCityStore((state) => state.guideStatus)
  const target = useCityStore((state) => state.guideTarget)
  const { locale } = useLocale()

  if (status === 'idle') return null

  const location = getLocalizedLocation(target, locale)
  const copy = uiCopy[locale]
  const message = status === 'walking'
    ? copy.guideWalking(location.title)
    : copy.guidePointing(location.title, location.navLabel)

  return (
    <p className="sr-only" role="status" aria-live="polite">
      {message}
    </p>
  )
}
