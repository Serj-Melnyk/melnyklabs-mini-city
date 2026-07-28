import { uiCopy, useLocale } from '../i18n/locale'

type LoadingScreenProps = {
  visible: boolean
}

export function LoadingScreen({ visible }: LoadingScreenProps) {
  const { locale } = useLocale()
  return (
    <div className={`loading-screen ${visible ? '' : 'is-hidden'}`} role="status" aria-live="polite">
      <strong>MelnykLabs</strong>
      <div className="loading-line" aria-hidden="true"><span /></div>
      <p>{uiCopy[locale].loading}</p>
    </div>
  )
}
