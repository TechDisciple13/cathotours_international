import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { editions } from '../config/editions'
import { countryShapes, MAP_HEIGHT, MAP_WIDTH, neighbours } from '../config/westAfrica'

// Position des noms. Togo et Bénin sont trop étroits : nom sous la côte, relié par un trait.
const labels = {
  senegal: { x: 136, y: 118 },
  cotedivoire: { x: 433, y: 345 },
  ghana: { x: 577, y: 330 },
  benin: { x: 752, y: 462, from: [698, 384], to: [740, 436] },
  togo: { x: 662, y: 462, from: [661, 396], to: [661, 436] },
} as const

const LOME = { x: 661, y: 391 }
const text = 'pointer-events-none text-[26px] font-semibold md:text-[22px]'

/** Carte décorative pour les lecteurs d'écran : les mêmes liens existent dans la liste des pays de la page. */
export default function WestAfricaMap() {
  const { t } = useTranslation()
  const leader = (key: 'togo' | 'benin') => {
    const { from, to } = labels[key]
    return <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} className="stroke-ink" strokeWidth="1.5" />
  }

  return (
    <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} role="img" aria-label={t('pages.whereWeAre.mapLabel')} className="h-auto w-full rounded-lg bg-surface">
      <path d={neighbours} className="fill-map stroke-white" strokeWidth="1.5" />
      {editions.map((e) => (
        <Link key={e.key} to={e.path} tabIndex={-1} aria-hidden="true">
          <path d={countryShapes[e.key]} strokeWidth="1.5" className={`stroke-white transition-opacity hover:opacity-80 ${e.soon ? 'fill-brand-orange' : 'fill-[#8FBFA7]'}`} />
        </Link>
      ))}
      <path d={countryShapes.togo} strokeWidth="1.5" className="fill-brand-green stroke-white" />
      {leader('togo')}
      {leader('benin')}
      {editions.map((e) => (
        <text key={e.key} x={labels[e.key].x} y={labels[e.key].y} textAnchor="middle" className={`${text} ${e.soon ? 'fill-white' : 'fill-ink'}`}>{t(`editions.items.${e.key}`)}</text>
      ))}
      <text x={labels.togo.x} y={labels.togo.y} textAnchor="middle" className={`${text} fill-brand-green`}>{t('pages.whereWeAre.togo')}</text>
      <circle cx={LOME.x} cy={LOME.y} r="9" className="fill-brand-orange stroke-white" strokeWidth="3" />
    </svg>
  )
}
