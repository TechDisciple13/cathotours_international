import { ArrowRight, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Infoline from '../components/Infoline'
import PageHeader from '../components/PageHeader'
import RichText from '../components/RichText'
import WestAfricaMap from '../components/WestAfricaMap'
import { editions } from '../config/editions'
import type { PageDef } from '../config/pages'
import { usePageTitle } from '../hooks/usePageTitle'

const legend = [
  { key: 'base', tone: 'bg-brand-green' },
  { key: 'visited', tone: 'bg-[#8FBFA7]' },
  { key: 'upcoming', tone: 'bg-brand-orange' },
]

export default function WhereWeAre({ page }: { page: PageDef }) {
  const { t } = useTranslation()
  const title = t(page.titleKey)
  usePageTitle(title, t('pages.whereWeAre.intro'))

  return (
    <>
      <PageHeader breadcrumb={t('register.breadcrumb')} title={title} intro={t('pages.whereWeAre.intro')} />
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-8 md:px-10 md:py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10 xl:px-20">
        <div>
          <WestAfricaMap />
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs md:text-sm">
            {legend.map((l) => (
              <li key={l.key} className="flex items-center gap-2">
                <span className={`size-3 rounded-full ${l.tone}`} aria-hidden="true" />
                {t(`pages.whereWeAre.${l.key}`)}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <section className="rounded-lg border border-black/5 bg-white p-5 shadow-sm md:p-6">
            <h2 className="flex items-center gap-2 text-base font-semibold text-brand-green md:text-lg">
              <MapPin className="size-5 text-brand-orange" aria-hidden="true" />
              {t('pages.whereWeAre.baseTitle')}
            </h2>
            <div className="text-sm leading-relaxed"><RichText text={t('pages.whereWeAre.baseText')} /></div>
            <Infoline className="mt-4" />
            <Link to="/contact" className="mt-5 inline-block rounded-full bg-brand-orange px-6 py-2.5 text-[13px] font-medium text-white hover:brightness-90">{t('pages.whereWeAre.contact')}</Link>
          </section>

          <section>
            <h2 className="text-base font-semibold text-brand-green md:text-lg">{t('pages.whereWeAre.listTitle')}</h2>
            <ul className="mt-2 divide-y divide-black/5">
              {editions.map((e) => (
                <li key={e.key}>
                  <Link to={e.path} className="group flex items-center justify-between gap-3 py-3 text-sm">
                    <span>
                      <span className="font-semibold">{t(`editions.items.${e.key}`)}</span>
                      {e.soon && <span className="ml-2 rounded-full bg-brand-orange px-2.5 py-0.5 text-[10px] font-medium text-white">{t('editions.soon')}</span>}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-brand-green group-hover:underline">
                      {t('pages.whereWeAre.see')}
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  )
}
