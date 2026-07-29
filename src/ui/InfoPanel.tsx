import { useEffect, useRef, type PointerEvent } from 'react'
import { getPanelContent, type PanelLocationId } from '../data/panelContent'
import { getLocalizedLocation } from '../data/locations'
import { uiCopy, useLocale } from '../i18n/locale'
import { useCityStore } from '../store/useCityStore'
import { ContactForm } from './ContactForm'
import { isPanelDismissSwipe } from './panelGestures'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
      <path d="M3 9h11M10 5l4 4-4 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
    </svg>
  )
}

export function InfoPanel() {
  const activeLocation = useCityStore((state) => state.activeLocation)
  const isPanelOpen = useCityStore((state) => state.isPanelOpen)
  const navigationSequence = useCityStore((state) => state.navigationSequence)
  const closePanel = useCityStore((state) => state.closePanel)
  const setActiveLocation = useCityStore((state) => state.setActiveLocation)
  const { locale } = useLocale()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const swipeStart = useRef<{ pointerId: number; x: number; y: number } | null>(null)
  const location = getLocalizedLocation(activeLocation, locale)
  const content = activeLocation === 'plaza'
    ? null
    : getPanelContent(locale, activeLocation as PanelLocationId)
  const copy = uiCopy[locale]

  useEffect(() => {
    if (!isPanelOpen) return
    const frame = window.requestAnimationFrame(() => headingRef.current?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [isPanelOpen, navigationSequence])

  useEffect(() => {
    if (!isPanelOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePanel()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [closePanel, isPanelOpen])

  const beginDismissSwipe = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return

    const target = event.target as HTMLElement
    if (target.closest('button, a, input, select, textarea')) return

    swipeStart.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const endDismissSwipe = (event: PointerEvent<HTMLElement>) => {
    const start = swipeStart.current
    swipeStart.current = null

    if (!start || start.pointerId !== event.pointerId) return

    if (isPanelDismissSwipe({
      startX: start.x,
      startY: start.y,
      endX: event.clientX,
      endY: event.clientY,
    })) {
      closePanel()
    }
  }

  if (!content) return null

  return (
    <>
      {isPanelOpen && (
        <div
          className="panel-dismiss-layer"
          aria-hidden="true"
          onPointerDown={closePanel}
        />
      )}
      <aside
        className={`info-panel ${isPanelOpen ? 'is-open' : ''}`}
        aria-hidden={!isPanelOpen}
        aria-labelledby="panel-title"
        aria-describedby="panel-introduction"
        inert={!isPanelOpen}
        role="dialog"
      >
      <button className="panel-close" type="button" aria-label={copy.closePanel} onClick={closePanel}>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
        </svg>
      </button>

      <div
        className="panel-header"
        onPointerDown={beginDismissSwipe}
        onPointerUp={endDismissSwipe}
        onPointerCancel={() => { swipeStart.current = null }}
      >
        <p className="panel-index">{String(locationsIndex(activeLocation)).padStart(2, '0')} / 05</p>
        <p className="panel-kicker">{content.eyebrow}</p>
        <h2 id="panel-title" ref={headingRef} tabIndex={-1}>{location.title}</h2>
        <p className="panel-introduction" id="panel-introduction">{content.introduction}</p>
      </div>

      <div className="panel-scroll">
        <div className="panel-items">
          {content.items.map((item, index) => (
            <article className="panel-item" key={item.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{item.title}</h3>
                {item.meta && <p className="panel-meta">{item.meta}</p>}
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {activeLocation === 'contact' && <ContactForm />}

        <div className="panel-actions">
          {content.nextLocation && content.nextLabel && (
            <button className="text-action" type="button" onClick={() => setActiveLocation(content.nextLocation!)}>
              {content.nextLabel}
              <ArrowIcon />
            </button>
          )}
          {content.links?.map((link) => (
            <a
              className="text-action"
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              key={link.href}
            >
              {link.label}
              <ArrowIcon />
            </a>
          ))}
        </div>
      </div>
      </aside>
    </>
  )
}

function locationsIndex(id: string) {
  const order = ['plaza', 'about', 'projects', 'services', 'lab', 'contact']
  return Math.max(1, order.indexOf(id))
}
