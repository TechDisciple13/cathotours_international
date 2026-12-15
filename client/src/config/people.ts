// Équipe, membres et associés. Les lignes vides sont des emplacements neutres à remplacer.
// Pour une vraie personne : { name: 'Prénom Nom', role: 'Fonction', photo: '/assets/images/people/nom.webp' }
// (déposer nom.jpg dans client/public/assets/images/people/ puis lancer `npm run images`)
export interface Person {
  name?: string
  role?: string
  photo?: string
}

const empty = (n: number): Person[] => Array.from({ length: n }, () => ({}))

export const team: Person[] = empty(8)
export const members: Person[] = empty(4)
export const associates: Person[] = empty(4)
