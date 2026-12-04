import { useTranslation } from 'react-i18next'

/** Affiche une date AAAA-MM-JJ dans la langue active ; n'affiche rien si la date est absente ou invalide. */
export default function NewsDate({ date, className = '' }: { date: string | null; className?: string }) {
  const { i18n } = useTranslation()
  if (!date) return null
  const d = new Date(`${date}T12:00:00`)
  if (Number.isNaN(d.getTime())) return null
  const label = new Intl.DateTimeFormat(i18n.language, { day: 'numeric', month: 'long', year: 'numeric' }).format(d)
  return (
    <time dateTime={date} className={`text-ink/60 ${className}`}>
      {label}
    </time>
  )
}
