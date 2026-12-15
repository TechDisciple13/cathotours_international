import { User } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Person } from '../config/people'
import { highlight } from '../utils/highlight'
import ImageSlot from './ImageSlot'

export default function PersonCard({ person, emptyName, emptyRole }: { person: Person; emptyName: string; emptyRole: string }) {
  const { t } = useTranslation()
  return (
    <div className="flex h-full flex-col items-center rounded-lg border border-black/5 bg-white p-4 text-center shadow-sm md:p-6">
      {person.photo ? (
        <ImageSlot src={person.photo} alt={t('people.photoAlt', { name: person.name ?? '' })} label="Photo" sizes="128px" className="size-20 rounded-full md:size-32" />
      ) : (
        <span className="flex size-20 items-center justify-center rounded-full bg-surface text-ink/40 md:size-32" aria-hidden="true">
          <User className="size-8 md:size-12" />
        </span>
      )}
      <p className="mt-3 text-sm font-semibold text-brand-green md:mt-4 md:text-base">{person.name ?? highlight(emptyName)}</p>
      <p className="mt-1 text-xs text-ink/70 md:text-sm">{person.role ?? highlight(emptyRole)}</p>
    </div>
  )
}
