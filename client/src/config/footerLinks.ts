export interface FooterLink { key: string; href?: string }

export const discoverLinks: FooterLink[] = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/#about' },
  { key: 'editions', href: '/editions' },
  { key: 'partners', href: '/partenaires' },
  { key: 'contact', href: '/contact' },
]
export const activityLinks: FooterLink[] = [
  { key: 'aftercatho', href: '/activites/aftercatho' },
  { key: 'universel', href: '/activites/universel' },
  { key: 'peleVelo', href: '/activites/pele-velo' },
]
export const legalLinks: FooterLink[] = [{ key: 'privacy', href: '/politique-de-confidentialite' }, { key: 'notices', href: '/mentions-legales' }]
export const contactEmail = 'photo26.cathoursinternational@gmail.com'
// Infoline (affiche officielle 2026). Le numéro français de l'affiche est incomplet (8 chiffres) : à ajouter une fois confirmé,
// par exemple { iso: 'FR', number: '+33 ...' }
export const infoline = [
  { iso: 'TG', number: '+228 91 91 01 45' },
  { iso: 'CI', number: '+225 07 49 61 46 81' },
]
