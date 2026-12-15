import { useTranslation } from 'react-i18next'
import ZoomImage from '../components/ZoomImage'
import NewsDate from '../components/NewsDate'
import PageHeader from '../components/PageHeader'
import { articles } from '../config/news'
import type { PageDef } from '../config/pages'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NewsPage({ page }: { page: PageDef }) {
  const { t } = useTranslation()
  const title = t(page.titleKey)
  usePageTitle(title, t('pages.news.intro'))

  return (
    <>
      <PageHeader breadcrumb={t('register.breadcrumb')} title={title} intro={t('pages.news.intro')} />
      <ul className="mx-auto grid max-w-[1440px] gap-5 px-5 py-8 md:grid-cols-2 md:gap-6 md:px-10 md:py-12 lg:grid-cols-3 xl:px-20">
        {articles.map((a, i) => {
          const name = t(`news.items.${a.key}.title`)
          const excerpt = t(`news.items.${a.key}.excerpt`, { defaultValue: '' })
          const featured = i === 0
          return (
            <li key={a.key} className={featured ? 'md:col-span-full' : ''}>
              <article className={`h-full overflow-hidden rounded-lg border border-black/5 bg-white shadow-sm ${featured ? 'lg:grid lg:grid-cols-2' : ''}`}>
                <ZoomImage src={a.image} alt={t('news.imageAlt', { title: name })} label="Image à fournir" priority={featured} sizes={featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'} className={`w-full ${featured ? 'aspect-square lg:aspect-auto lg:h-full' : 'aspect-[3/2]'}`} />
                <div className={featured ? 'p-5 md:p-8' : 'p-5'}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-brand-green px-2 py-0.5 text-[11px] text-white">{t(`news.categories.${a.category}`)}</span>
                    <NewsDate date={a.date} className="text-xs" />
                  </div>
                  <h2 className={`mt-3 font-semibold ${featured ? 'text-lg md:text-2xl' : 'text-base'}`}>{name}</h2>
                  {excerpt && <p className="mt-3 text-sm leading-relaxed text-ink/80">{excerpt}</p>}
                </div>
              </article>
            </li>
          )
        })}
      </ul>
    </>
  )
}
