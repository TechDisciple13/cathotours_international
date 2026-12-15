import { useTranslation } from 'react-i18next'
import CtaBanner from '../components/CtaBanner'
import PageHeader from '../components/PageHeader'
import PersonCard from '../components/PersonCard'
import type { PageDef } from '../config/pages'
import { associates, members } from '../config/people'
import { usePageTitle } from '../hooks/usePageTitle'
import { highlight } from '../utils/highlight'

export default function Members({ page }: { page: PageDef }) {
  const { t } = useTranslation()
  const title = t(page.titleKey)
  usePageTitle(title, t('pages.members.intro'))
  const groups = [
    { id: 'members', list: members, emptyName: t('people.memberName') },
    { id: 'associates', list: associates, emptyName: t('people.associateName') },
  ]

  return (
    <>
      <PageHeader breadcrumb={t('register.breadcrumb')} title={title} intro={t('pages.members.intro')} />
      <div className="mx-auto max-w-[1440px] space-y-10 px-5 py-8 md:space-y-14 md:px-10 md:py-12 xl:px-20">
        {groups.map((g) => (
          <section key={g.id}>
            <h2 className="text-lg font-semibold text-brand-green md:text-2xl">{t(`pages.members.${g.id}Title`)}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed md:text-base">{highlight(t(`pages.members.${g.id}Text`))}</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:gap-5 lg:grid-cols-4">
              {g.list.map((p, i) => <li key={i}><PersonCard person={p} emptyName={g.emptyName} emptyRole={t('people.country')} /></li>)}
            </ul>
          </section>
        ))}
      </div>
      <CtaBanner title={t('pages.members.joinTitle')} text={t('pages.members.joinText')} button={t('pages.members.joinButton')} to="/contact" />
    </>
  )
}
