import { describe, expect, it } from 'vitest'
import { getLocalizedLocation } from '../data/locations'
import { getPanelContent } from '../data/panelContent'
import { formatContactMessage } from '../data/contact'

describe('Ukrainian content', () => {
  it('localizes visible location names without changing their identifiers', () => {
    const location = getLocalizedLocation('contact', 'uk')

    expect(location.id).toBe('contact')
    expect(location.title).toBe('Контактна станція')
    expect(location.callout?.title).toBe('Контактна станція')
  })

  it('keeps the Project District motto aligned in both languages', () => {
    expect(getLocalizedLocation('projects', 'uk').callout?.description)
      .toBe('Мрій. Плануй. Створюй.')
    expect(getLocalizedLocation('projects', 'en').callout?.description)
      .toBe('Dream. Plan. Create.')
  })

  it('provides Ukrainian panel content and portable contact copy', () => {
    expect(getPanelContent('uk', 'services').nextLabel).toBe('Відвідати лабораторію')

    const message = formatContactMessage({
      name: 'Сергій',
      email: 'serhii@example.com',
      projectType: 'Інтерактивний сайт',
      message: 'Хочу обговорити сайт-місто.',
    }, 'uk')

    expect(message).toContain('Запит щодо проєкту MelnykLabs')
    expect(message).toContain('Тип проєкту')
    expect(getPanelContent('uk', 'contact').links).toContainEqual({
      label: 'Написати на melnyklabs@gmail.com',
      href: 'mailto:melnyklabs@gmail.com',
    })
  })
})
