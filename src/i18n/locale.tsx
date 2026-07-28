/* The provider intentionally exports its consumer hook and its shared copy. */
/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Locale } from './types'

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const localeStorageKey = 'melnyklabs-locale'

function initialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'

  const fromQuery = new URLSearchParams(window.location.search).get('lang')
  if (fromQuery === 'uk' || fromQuery === 'en') return fromQuery

  const saved = window.localStorage.getItem(localeStorageKey)
  if (saved === 'uk' || saved === 'en') return saved

  return window.navigator.language.toLowerCase().startsWith('uk') ? 'uk' : 'en'
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale)
    window.localStorage.setItem(localeStorageKey, nextLocale)

    const url = new URL(window.location.href)
    url.searchParams.set('lang', nextLocale)
    window.history.replaceState(window.history.state, '', url)
  }

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo(() => ({ locale, setLocale }), [locale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used inside LocaleProvider')
  return context
}

export const uiCopy = {
  en: {
    skipScene: 'Skip the 3D scene',
    sceneLabel: 'Interactive city overview',
    heroTitle: <>Digital products,<br />built with curiosity.</>,
    heroDescription: 'Explore a small city of selected work, experiments and ideas.',
    exploreCity: 'Explore the city',
    menu: 'Menu',
    close: 'Close',
    primaryNavigation: 'Primary navigation',
    language: 'Language',
    switchToEnglish: 'Switch to English',
    switchToUkrainian: 'Switch to Ukrainian',
    routeStops: 'City stops',
    goTo: (title: string) => `Go to ${title}`,
    closePanel: 'Close information panel',
    scrollToZoom: 'Scroll over the city to zoom',
    clickBuildings: 'Click buildings to interact',
    useNavigation: 'Use navigation to explore',
    loading: 'Building the city…',
    fallbackTitle: 'The city is taking a lightweight route.',
    fallbackDescription: 'Your browser could not start WebGL, but every portfolio stop is still available.',
    carTravelling: (title: string) => `Navigation car is travelling to ${title}.`,
    carArrived: (title: string) => `Navigation car arrived at ${title}.`,
    guideWalking: (title: string) => `City guide is walking to a viewpoint for ${title}.`,
    guidePointing: (title: string, label: string) => `City guide points toward ${title}. Use the ${label} navigation button to open it.`,
    carNext: (title: string) => `Next: ${title}`,
    guideNext: (title: string) => `Point to ${title}`,
  },
  uk: {
    skipScene: 'Пропустити 3D-сцену',
    sceneLabel: 'Інтерактивний огляд міста',
    heroTitle: <>Цифрові продукти,<br />створені з цікавістю.</>,
    heroDescription: 'Досліджуйте невелике місто вибраних робіт, експериментів та ідей.',
    exploreCity: 'Дослідити місто',
    menu: 'Меню',
    close: 'Закрити',
    primaryNavigation: 'Основна навігація',
    language: 'Мова',
    switchToEnglish: 'Перемкнути на англійську',
    switchToUkrainian: 'Перемкнути на українську',
    routeStops: 'Зупинки міста',
    goTo: (title: string) => `Перейти до: ${title}`,
    closePanel: 'Закрити інформаційну панель',
    scrollToZoom: 'Колесо над містом — масштаб',
    clickBuildings: 'Натискайте на будівлі для взаємодії',
    useNavigation: 'Користуйтеся навігацією для дослідження',
    loading: 'Будуємо місто…',
    fallbackTitle: 'Місто переходить у полегшений режим.',
    fallbackDescription: 'Браузер не зміг запустити WebGL, але всі розділи портфоліо доступні.',
    carTravelling: (title: string) => `Навігаційне авто їде до: ${title}.`,
    carArrived: (title: string) => `Навігаційне авто прибуло до: ${title}.`,
    guideWalking: (title: string) => `Гід іде до оглядової точки для локації «${title}».`,
    guidePointing: (title: string, label: string) => `Гід показує шлях до «${title}». Відкрийте локацію кнопкою «${label}».`,
    carNext: (title: string) => `Далі: ${title}`,
    guideNext: (title: string) => `Показати: ${title}`,
  },
} as const
