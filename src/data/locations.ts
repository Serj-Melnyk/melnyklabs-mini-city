import type { Locale } from '../i18n/types'

export type LocationId =
  | 'plaza'
  | 'about'
  | 'projects'
  | 'services'
  | 'lab'
  | 'contact'

export type CityLocation = {
  id: LocationId
  navLabel: string
  title: string
  shortTitle: string
  description: string
  action: string
  color: string
  position: [number, number, number]
  size: [number, number, number]
  rotationY: number
  modelScale?: number
  modelScaleY?: number
  cameraPosition: [number, number, number]
  cameraTarget: [number, number, number]
  carStop: [number, number, number]
  callout?: {
    title: string
    description: string
    position: [number, number, number]
    compactPosition?: [number, number, number]
    accent?: string
  }
}

type LocalizedLocationCopy = Pick<
  CityLocation,
  'navLabel' | 'title' | 'shortTitle' | 'description' | 'action'
> & {
  callout?: Pick<NonNullable<CityLocation['callout']>, 'title' | 'description'>
}

const carStopRadius = 4.7

function referencePlacement(x: number, y: number, z: number) {
  const roadAngle = Math.atan2(x, z)

  return {
    position: [x, y, z] as [number, number, number],
    rotationY: Math.atan2(-x, -z),
    carStop: [
      Math.sin(roadAngle) * carStopRadius,
      0.38,
      Math.cos(roadAngle) * carStopRadius,
    ] as [number, number, number],
  }
}

export const locations: CityLocation[] = [
  {
    id: 'plaza',
    navLabel: 'Home',
    title: 'Central Plaza',
    shortTitle: 'Plaza',
    description: 'The starting point for a small city of selected work and ideas.',
    action: 'Explore the city',
    color: '#f4c97b',
    position: [0, 0.35, 0],
    size: [2.3, 2.6, 2.3],
    rotationY: 0,
    // The overview needs enough distance to frame the complete six-building
    // tabletop at 1440×900, while retaining the shallow isometric perspective
    // of the approved scene reference.
    cameraPosition: [0, 14.2, 21.5],
    cameraTarget: [0, 0.1, 0],
    // The reference opens with the car on the front-left arc, rather than in
    // the exact centre of the foreground edge.
    carStop: [-2.15, 0.38, 4.18],
  },
  {
    id: 'about',
    navLabel: 'About',
    title: 'Developer Studio',
    shortTitle: 'Studio',
    description: 'Frontend development, React, AI and interactive product work.',
    action: 'About me',
    color: '#6ed8c5',
    // Reference: the Studio is the visual anchor of the back row, directly
    // behind the monument. Keep this coordinate independent from the camera.
    ...referencePlacement(0, 1.8, -7.5),
    size: [4.3, 3.8, 2.9],
    modelScale: 1.18,
    cameraPosition: [6.5, 6.1, 2.8],
    cameraTarget: [0, 1.35, -7.5],
    callout: {
      title: 'Developer Studio',
      description: 'Build. Code. Innovate.',
      position: [0, 3.3, 0],
    },
  },
  {
    id: 'projects',
    navLabel: 'Projects',
    title: 'Project District',
    shortTitle: 'Projects',
    description: 'Selected apps, Telegram games and experiments built to be used.',
    action: 'View projects',
    color: '#e4ad52',
    ...referencePlacement(7.0, 1.34313, -5.55),
    // The reference presents the storefront toward the overview camera rather
    // than directly along the radial car approach.
    rotationY: -0.48,
    size: [3.2, 2.3, 3.7],
    modelScale: 1.16,
    cameraPosition: [14, 7.2, 1.25],
    cameraTarget: [7, 1.19, -5.55],
    callout: {
      title: 'Project District 3',
      description: 'Dream. Plan. Create.',
      position: [0.15, 3.1, 0],
      compactPosition: [-1.25, 2.55, 0],
    },
  },
  {
    id: 'services',
    navLabel: 'Services',
    title: 'Service Garage',
    shortTitle: 'Services',
    description: 'Landing pages, React interfaces, UI prototypes and AI integrations.',
    action: 'See services',
    color: '#8f91ad',
    ...referencePlacement(7.2489, 0.9, 2.68807),
    // Garage door and sign remain legible from the fixed isometric overview.
    rotationY: -0.73055,
    size: [3, 1.9, 2.4],
    modelScale: 0.9,
    cameraPosition: [12.5, 6.8, 9.9],
    cameraTarget: [7.2489, 0.75, 2.68807],
    callout: {
      title: 'Service Garage',
      description: 'Support. Maintain. Improve.',
      position: [0.2, 2.55, 0],
      compactPosition: [-1.4, 2.25, 0],
    },
  },
  {
    id: 'lab',
    navLabel: 'Lab',
    title: 'Innovation Lab',
    shortTitle: 'Lab',
    description: 'A home for AI tools, micro-SaaS ideas and unfinished concepts.',
    action: 'Enter the lab',
    color: '#70bcb5',
    // Ref.png places Innovation Lab in the lower-left sector. It replaces the
    // former Project District 2 asset instead of adding a seventh building.
    ...referencePlacement(-7.09369, 1, 4.01707),
    rotationY: 1.03138,
    size: [3.4, 1.7, 2.4],
    modelScale: 0.95,
    cameraPosition: [-9.9, 7.6, 13.4],
    cameraTarget: [-7.09369, 0.7, 4.01707],
    callout: {
      title: 'Innovation Lab',
      description: 'Experiment. Learn. Ship.',
      position: [-0.2, 2.05, 0],
      compactPosition: [1.4, 2.05, 0],
    },
  },
  {
    id: 'contact',
    navLabel: 'Contact',
    title: 'Contact Station',
    shortTitle: 'Contact',
    description: 'The final stop for project ideas, collaborations and hello messages.',
    action: 'Start a conversation',
    color: '#f2866e',
    ...referencePlacement(1.89323, 0.97, 7.55371),
    // Contact's awning and station sign face the visitor in the reference.
    rotationY: -0.78825,
    size: [2.85, 1.8, 2.35],
    modelScale: 0.76,
    cameraPosition: [6.4, 6.8, 15.1],
    cameraTarget: [1.89323, 0.95, 7.55371],
    callout: {
      title: 'Contact Station',
      description: "Let's connect.",
      position: [0, 2.2, 0],
      accent: '#8f91d8',
    },
  },
]

export const visibleLocations = locations.filter(({ id }) => id !== 'plaza')

const projectsLocation = locations.find(({ id }) => id === 'projects')!

export const supplementalBuildings: CityLocation[] = [
  {
    ...projectsLocation,
    title: 'Project District 1',
    shortTitle: 'Project 1',
    ...referencePlacement(-6.7, 1.4, -5.55),
    size: [3, 2.8, 2.4],
    modelScale: 1.04,
    callout: {
      title: 'Project District 1',
      description: 'Ideas take shape.',
      position: [-0.15, 3.2, 0],
      accent: '#f28a43',
    },
  },
]

const locationCopy: Record<Locale, Record<LocationId, LocalizedLocationCopy>> = {
  en: Object.fromEntries(locations.map((location) => [
    location.id,
    {
      navLabel: location.navLabel,
      title: location.title,
      shortTitle: location.shortTitle,
      description: location.description,
      action: location.action,
      callout: location.callout && {
        title: location.callout.title,
        description: location.callout.description,
      },
    },
  ])) as Record<LocationId, LocalizedLocationCopy>,
  uk: {
    plaza: {
      navLabel: 'Головна',
      title: 'Центральна площа',
      shortTitle: 'Площа',
      description: 'Відправна точка для міста вибраних робіт та ідей.',
      action: 'Дослідити місто',
    },
    about: {
      navLabel: 'Про мене',
      title: 'Студія розробки',
      shortTitle: 'Студія',
      description: 'Фронтенд-розробка, React, AI та інтерактивні цифрові продукти.',
      action: 'Про мене',
      callout: { title: 'Студія розробки', description: 'Створюю. Пишу код. Втілюю.' },
    },
    projects: {
      navLabel: 'Проєкти',
      title: 'Район проєктів',
      shortTitle: 'Проєкти',
      description: 'Вибрані застосунки, Telegram-ігри та експерименти для реального використання.',
      action: 'Переглянути проєкти',
      callout: { title: 'Район проєктів 3', description: 'Мрій. Плануй. Створюй.' },
    },
    services: {
      navLabel: 'Послуги',
      title: 'Сервісний гараж',
      shortTitle: 'Послуги',
      description: 'Лендінги, React-інтерфейси, UI-прототипи та AI-інтеграції.',
      action: 'Переглянути послуги',
      callout: { title: 'Сервісний гараж', description: 'Підтримка. Розвиток. Вдосконалення.' },
    },
    lab: {
      navLabel: 'Лабораторія',
      title: 'Лабораторія інновацій',
      shortTitle: 'Лабораторія',
      description: 'Простір для AI-інструментів, micro-SaaS ідей та незавершених концепцій.',
      action: 'Увійти до лабораторії',
      callout: { title: 'Лабораторія інновацій', description: 'Експериментуй. Вчися. Запускай.' },
    },
    contact: {
      navLabel: 'Контакти',
      title: 'Контактна станція',
      shortTitle: 'Контакти',
      description: 'Фінальна зупинка для ідей проєктів, співпраці та знайомства.',
      action: 'Почати розмову',
      callout: { title: 'Контактна станція', description: 'Будьмо на зв’язку.' },
    },
  },
}

function localizeLocation(location: CityLocation, locale: Locale): CityLocation {
  const copy = locationCopy[locale][location.id]

  return {
    ...location,
    ...copy,
    callout: location.callout && {
      ...location.callout,
      ...copy.callout,
    },
  }
}

export function getLocalizedLocations(locale: Locale) {
  return locations.map((location) => localizeLocation(location, locale))
}

export function getLocalizedVisibleLocations(locale: Locale) {
  return getLocalizedLocations(locale).filter(({ id }) => id !== 'plaza')
}

export function getLocalizedSupplementalBuildings(locale: Locale) {
  return supplementalBuildings.map((location) => {
    const originalCopy = locationCopy[locale].projects
    const annexCopy = locale === 'uk'
      ? {
          ...originalCopy,
          title: 'Район проєктів 1',
          shortTitle: 'Проєкт 1',
          callout: { title: 'Район проєктів 1', description: 'Тут народжуються ідеї.' },
        }
      : {
          ...originalCopy,
          title: location.title,
          shortTitle: location.shortTitle,
          callout: location.callout && {
            title: location.callout.title,
            description: location.callout.description,
          },
        }

    return {
      ...location,
      ...annexCopy,
      callout: location.callout && {
        ...location.callout,
        ...annexCopy.callout,
      },
    }
  })
}

// Ref.png has six physical buildings: Developer Studio, Project Districts 1
// and 3, Innovation Lab, Service Garage, and Contact Station.
export const buildingLocations = [...visibleLocations, ...supplementalBuildings]

export function getLocation(id: LocationId) {
  return locations.find((location) => location.id === id) ?? locations[0]
}

export function getLocalizedLocation(id: LocationId, locale: Locale) {
  return localizeLocation(getLocation(id), locale)
}
