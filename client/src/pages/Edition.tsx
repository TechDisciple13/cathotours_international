import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import ZoomImage from '../components/ZoomImage'
import PageHeader from '../components/PageHeader'
import RichText from '../components/RichText'
import TestimonialCard from '../components/TestimonialCard'
import { editions, PHOTOS_PER_EDITION } from '../config/editions'
import { img } from '../config/images'
import { testimonials } from '../config/testimonials'
import { usePageTitle } from '../hooks/usePageTitle'
import { highlight } from '../utils/highlight'
import NotFound from './NotFound'

export default function Edition() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const edition = editions.find((e) => e.slug === slug)
  const name = edition ? t(`editions.items.${edition.key}`) : ''
  usePageTitle(name)
  if (!edition) return <NotFound />
  const own = testimonials.filter((x) => x.edition === edition.key)
  const shown = own.slice(0, 2)
  const photos = Array.from({ length: PHOTOS_PER_EDITION }, (_, i) => ({ src: img.editionPhoto(edition.code, i + 1), alt: t('editions.photoAlt', { name, n: i + 1 }) }))
  // Présentation propre au pays si elle existe (editions.about.<clé>), sinon texte générique
  const intro = t(`editions.about.${edition.key}.intro`, { defaultValue: t('editions.intro', { name }) })
  const about = t(`editions.about.${edition.key}.body`, { defaultValue: '' })

  return (
    <>
      <PageHeader breadcrumb={t('register.breadcrumb')} title={name} intro={highlight(intro)} />
      <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-12 xl:px-20">
        <div className="relative">
          <ZoomImage src={edition.image} alt={t('editions.imageAlt', { name })} label="Image à fournir" priority sizes="100vw" className="aspect-[16/9] w-full rounded-lg md:aspect-[21/8]" />
          {edition.soon && <span className="absolute left-3 top-3 rounded-full bg-brand-orange px-3 py-1 text-xs font-medium text-white">{t('editions.soon')}</span>}
        </div>

        {about && <section className="max-w-3xl text-sm leading-relaxed md:text-base"><RichText text={about} /></section>}

        {edition.soon && (
          <aside className="mt-6 rounded-lg border border-brand-green/20 bg-surface p-4 md:p-6">
            <h2 className="text-base font-semibold text-brand-green md:text-lg">{t('editions.soonTitle')}</h2>
            <p className="mt-1 text-sm text-ink/80">{t('editions.soonText')}</p>
            {edition.event && (
              <Link to={`/inscription?event=${encodeURIComponent(edition.event)}`} className="mt-4 inline-block rounded-full bg-brand-orange px-7 py-3 text-sm font-medium text-white hover:brightness-90">{t('nav.register')}</Link>
            )}
          </aside>
        )}

        <section className="mt-8 md:mt-12">
          <h2 className="text-lg font-semibold text-brand-green md:text-2xl">{t('editions.gallery')}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:grid-cols-4 md:gap-5">
            {photos.map((p, i) => (
              <li key={p.src}>
                <ZoomImage src={p.src} alt={p.alt} group={photos} index={i} label={t('editions.photoLabel')} sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[4/3] w-full rounded-lg" />
              </li>
            ))}
          </ul>
        </section>

        {!edition.soon && shown.length > 0 && (
          <section className="mt-8 md:mt-12">
            <h2 className="text-lg font-semibold text-brand-green md:text-2xl">{t('editions.testimonials')}</h2>
            <ul className="mt-4 grid gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
              {shown.map((item) => <li key={item.id}><TestimonialCard item={item} /></li>)}
            </ul>
            {own.length > 2 && <Link to={`/temoignages?edition=${edition.slug}`} className="mt-6 inline-block rounded-full border border-brand-green px-6 py-2.5 text-[13px] font-medium text-brand-green hover:bg-brand-green hover:text-white">{t('editions.seeMore')}</Link>}
          </section>
        )}

        {!edition.soon && (
          <Link to="/inscription" className="mt-10 inline-block rounded-full bg-brand-orange px-7 py-3 text-sm font-medium text-white hover:brightness-90">{t('nav.register')}</Link>
        )}
      </div>
    </>
  )
}