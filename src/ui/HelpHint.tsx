import { uiCopy, useLocale } from '../i18n/locale'

export function HelpHint({ interactive3d }: { interactive3d: boolean }) {
  const { locale } = useLocale()
  const copy = uiCopy[locale]

  if (!interactive3d) {
    return <p className="help-hint"><span>{copy.useNavigation}</span></p>
  }

  return (
    <p className="help-hint">
      <span>{copy.scrollToZoom}</span>
      <span>{copy.clickBuildings}</span>
    </p>
  )
}
