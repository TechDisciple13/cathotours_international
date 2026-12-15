import { useTranslation } from 'react-i18next'
import PageHeader from '../components/PageHeader'
import PersonCard from '../components/PersonCard'
import type { PageDef } from '../config/pages'
import { team } from '../config/people'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Team({ page }: { page: PageDef }) {
  const { t } = useTranslation()
  const title = t(page.titleKey)
  usePageTitle(title, t('pages.team.intro'))

  return (
    <>
      <PageHeader breadcrumb={t('register.breadcrumb')} title={title} intro={t('pages.team.intro')} />
      <section className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-12 xl:px-20">
        <h2 className="text-lg font-semibold text-brand-green md:text-2xl">{t('pages.team.listTitle')}</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {team.map((p, i) => <li key={i}><PersonCard person={p} emptyName={t('people.name')} emptyRole={t('people.role')} /></li>)}
        </ul>
      </section>
    </>
  )
}
