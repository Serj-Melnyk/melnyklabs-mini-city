import { useState } from 'react'
import { getLocalizedVisibleLocations } from '../data/locations'
import { uiCopy, useLocale } from '../i18n/locale'
import { useCityStore } from '../store/useCityStore'

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeLocation = useCityStore((state) => state.activeLocation)
  const setActiveLocation = useCityStore((state) => state.setActiveLocation)
  const setHoveredLocation = useCityStore((state) => state.setHoveredLocation)
  const { locale, setLocale } = useLocale()
  const locations = getLocalizedVisibleLocations(locale)
  const copy = uiCopy[locale]

  const navigate = (id: (typeof locations)[number]['id']) => {
    setActiveLocation(id)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <button className="brand" type="button" onClick={() => navigate('plaza')} aria-label="Melnyk Labs">
        <span>Melnyk</span>
        <span className="brand-star" aria-hidden="true">★</span>
        <span>Labs</span>
      </button>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? copy.close : copy.menu}
      </button>
      <nav id="primary-navigation" className={menuOpen ? 'nav-open' : ''} aria-label={copy.primaryNavigation}>
        {locations.map((location) => (
          <button
            key={location.id}
            type="button"
            aria-current={activeLocation === location.id ? 'page' : undefined}
            onClick={() => navigate(location.id)}
            onFocus={() => setHoveredLocation(location.id)}
            onBlur={() => setHoveredLocation(null)}
            onPointerEnter={() => setHoveredLocation(location.id)}
            onPointerLeave={() => setHoveredLocation(null)}
          >
            {location.navLabel}
          </button>
        ))}
      </nav>
      <div className="language-switcher" aria-label={copy.language}>
        <button
          type="button"
          aria-label={copy.switchToEnglish}
          aria-pressed={locale === 'en'}
          onClick={() => setLocale('en')}
        >
          EN
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          aria-label={copy.switchToUkrainian}
          aria-pressed={locale === 'uk'}
          onClick={() => setLocale('uk')}
        >
          UA
        </button>
      </div>
    </header>
  )
}
