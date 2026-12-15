import { Bird, Church, HandHeart, Handshake, Map, MessagesSquare } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import CtaBanner from '../components/CtaBanner'
import ZoomImage from '../components/ZoomImage'
import PageHeader from '../components/PageHeader'
import { img } from '../config/images'
import type { PageDef } from '../config/pages'
import { usePageTitle } from '../hooks/usePageTitle'

const items = [
  { key: 'peace', Icon: Bird },
  { key: 'fraternity', Icon: Handshake },
  { key: 'faith', Icon: Church },
  { key: 'dialogue', Icon: MessagesSquare },
  { key: 'solidarity', Icon: HandHeart },
  { key: 'tourism', Icon: Map },
]

export default function Commitments({ page }: { page: PageDef }) {
  const { t } = useTranslation()
  const title = t(page.titleKey)
  usePageTitle(title, t('pages.commitments.intro'))

  return (
    <>
      <PageHeader breadcrumb={t('register.breadcrumb')} title={title} intro={t('pages.commitments.intro')} />
      <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-12 xl:px-20">
        <ZoomImage src={img.editionPhoto('ci', 2)} alt={t('pages.commitments.imageAlt')} label="Image à fournir" priority sizes="100vw" className="aspect-[16/9] w-full rounded-lg md:aspect-[21/8]" />
        <ul className="mt-6 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {items.map(({ key, Icon }) => (
            <li key={key} className="rounded-lg border border-black/5 bg-white p-5 shadow-sm md:p-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-brand-green/10 text-brand-green" aria-hidden="true"><Icon className="size-5" /></span>
              <h2 className="mt-4 text-base font-semibold text-brand-green md:text-lg">{t(`pages.commitments.items.${key}.title`)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{t(`pages.commitments.items.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </div>
      <CtaBanner title={t('pages.commitments.ctaTitle')} text={t('pages.commitments.ctaText')} button={t('pages.commitments.cta')} to="/editions" />
    </>
  )
}
