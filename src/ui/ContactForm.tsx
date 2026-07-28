import { useRef, useState, type FormEvent } from 'react'
import { formatContactMessage, type ContactPayload } from '../data/contact'
import { useLocale } from '../i18n/locale'

type SubmissionState = 'idle' | 'working' | 'sent' | 'copied' | 'error'

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }

  const field = document.createElement('textarea')
  field.value = value
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.append(field)
  field.select()
  const copied = document.execCommand('copy')
  field.remove()

  if (!copied) throw new Error('Copy was not available')
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle')
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
  const { locale } = useLocale()
  const isUkrainian = locale === 'uk'

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const payload: ContactPayload = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      projectType: String(formData.get('projectType') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    }

    setSubmissionState('working')

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, source: window.location.href }),
        })

        if (!response.ok) throw new Error('Contact endpoint rejected the request')
        setSubmissionState('sent')
      } else {
        await copyText(formatContactMessage(payload, locale))
        setSubmissionState('copied')
      }

      formRef.current?.reset()
    } catch {
      setSubmissionState('error')
    }
  }

  return (
    <form className="contact-form" ref={formRef} onSubmit={submit}>
      <div className="contact-form-heading">
        <h3>{isUkrainian ? 'Почнімо з короткого брифу' : 'Start with a short brief'}</h3>
        <p>
          {endpoint
            ? isUkrainian
              ? 'Ваші дані буде надіслано лише після подання форми.'
              : 'Your details are sent only when you submit this form.'
            : isUkrainian
              ? 'Ця версія копіює запит локально — дані форми не залишають сторінку.'
              : 'This version copies your inquiry locally; no form data leaves the page.'}
        </p>
      </div>

      <div className="contact-field-row">
        <label>
          <span>{isUkrainian ? 'Ім’я' : 'Name'}</span>
          <input name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={160} />
        </label>
      </div>

      <label>
        <span>{isUkrainian ? 'Тип проєкту' : 'Project type'}</span>
        <select name="projectType" defaultValue="" required>
          <option value="" disabled>{isUkrainian ? 'Оберіть варіант' : 'Select one'}</option>
          <option>{isUkrainian ? 'Інтерактивний сайт' : 'Interactive website'}</option>
          <option>{isUkrainian ? 'React-продукт' : 'React product'}</option>
          <option>{isUkrainian ? 'Telegram-досвід' : 'Telegram experience'}</option>
          <option>{isUkrainian ? 'AI-інтеграція' : 'AI integration'}</option>
          <option>{isUkrainian ? 'Щось незвичне' : 'Something unusual'}</option>
        </select>
      </label>

      <label>
        <span>{isUkrainian ? 'Що варто створити?' : 'What should we build?'}</span>
        <textarea name="message" rows={4} required minLength={20} maxLength={1200} />
      </label>

      <button type="submit" disabled={submissionState === 'working'}>
        {submissionState === 'working'
          ? isUkrainian ? 'Готуємо…' : 'Preparing…'
          : endpoint
            ? isUkrainian ? 'Надіслати запит' : 'Send inquiry'
            : isUkrainian ? 'Копіювати запит' : 'Copy inquiry'}
      </button>

      <p className="contact-form-status" role="status" aria-live="polite">
        {submissionState === 'sent' && (isUkrainian ? 'Дякую — ваш запит надіслано.' : 'Thanks — your inquiry has been sent.')}
        {submissionState === 'copied' && (isUkrainian ? 'Запит скопійовано. Вставте його у зручний канал зв’язку.' : 'Inquiry copied. Paste it into your preferred message channel.')}
        {submissionState === 'error' && (isUkrainian ? 'Не вдалося виконати дію. Скористайтеся посиланням на GitHub нижче.' : 'That did not work. Please use the GitHub link below.')}
      </p>
    </form>
  )
}
