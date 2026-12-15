import { Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { infoline } from '../config/footerLinks'

export default function Infoline({ className = '' }: { className?: string }) {
  const { t, i18n } = useTranslation()
  const country = new Intl.DisplayNames([i18n.language], { type: 'region' })
  return (
    <div className={className}>
      <p className="text-sm font-semibold">{t('common.infoline')}</p>
      <ul className="mt-1">
        {infoline.map((p) => (
          <li key={p.iso}>
            <a href={`tel:${p.number.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 py-1.5 text-sm hover:text-brand-green hover:underline">
              <Phone className="size-4 shrink-0 text-brand-green" aria-hidden="true" />
              <span><span className="text-ink/70">{country.of(p.iso)} : </span><span className="whitespace-nowrap font-medium">{p.number}</span></span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
