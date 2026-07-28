export type ContactPayload = {
  name: string
  email: string
  projectType: string
  message: string
}

export function formatContactMessage(payload: ContactPayload, locale: Locale = 'en') {
  const labels = locale === 'uk'
    ? {
        heading: 'Запит щодо проєкту MelnykLabs',
        name: 'Ім’я',
        email: 'Email',
        projectType: 'Тип проєкту',
        message: 'Повідомлення',
      }
    : {
        heading: 'MelnykLabs project inquiry',
        name: 'Name',
        email: 'Email',
        projectType: 'Project type',
        message: 'Message',
      }

  return [
    labels.heading,
    '',
    `${labels.name}: ${payload.name}`,
    `${labels.email}: ${payload.email}`,
    `${labels.projectType}: ${payload.projectType}`,
    '',
    `${labels.message}:`,
    payload.message,
  ].join('\n')
}
import type { Locale } from '../i18n/types'
