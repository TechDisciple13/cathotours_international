import { img } from './images'

export type Article = {
  key: string
  category: 'news' | 'testimonials'
  image: string
  /** Date de publication au format AAAA-MM-JJ, ou null si elle n'est pas encore connue (rien n'est alors affiché). */
  date: string | null
}

// Données de démonstration : à remplacer par les actualités officielles.
export const articles: Article[] = [
  { key: 'n1', category: 'news', image: img.news(1), date: null },
  { key: 'n2', category: 'news', image: img.news(2), date: null },
  { key: 'n3', category: 'testimonials', image: img.news(3), date: null },
  { key: 'n4', category: 'news', image: img.news(4), date: null },
]
