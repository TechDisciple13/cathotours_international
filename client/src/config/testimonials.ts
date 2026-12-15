// Témoignages. Chaque témoignage appartient à une édition (un pays) et à un numéro dans cette édition :
//   make(id, 'benin', 1) utilise editions/bn/t1.jpg (portrait rond) et editions/bn/s1.jpg (grande image)
// Pour afficher un vrai témoignage validé, renseigner quote, author et role, par exemple :
//   make(1, 'benin', 1, { quote: '...', author: 'Prénom', role: 'Participant, édition du Bénin' })
// Les lignes sample(...) sont des EXEMPLES provisoires, signalés comme tels à l'écran : à remplacer par de vrais témoignages.
// Les 4 premiers passent sur l'accueil.
import { editions, type Edition } from './editions'
import { img } from './images'

export interface Testimonial {
  id: number
  edition: Edition['key']
  avatar: string
  image: string
  quote?: string
  author?: string
  role?: string
}

type Extra = Pick<Testimonial, 'quote' | 'author' | 'role'>

const make = (id: number, edition: Edition['key'], n: number, extra: Extra = {}): Testimonial => {
  const code = editions.find((e) => e.key === edition)?.code ?? ''
  return { id, edition, avatar: img.testimonialPortrait(code, n), image: img.testimonialScene(code, n), ...extra }
}

// Exemple provisoire : couverture du pays en portrait, photo `photo` de la galerie en grande image.
const sample = (id: number, edition: Edition['key'], photo: number, role: string, text: string): Testimonial => {
  const code = editions.find((e) => e.key === edition)?.code ?? ''
  return { id, edition, avatar: img.editionCover(code), image: img.editionPhoto(code, photo), quote: `[Exemple à remplacer] ${text}`, author: '[Prénom]', role }
}

export const testimonials: Testimonial[] = [
  {
    ...make(1, 'benin', 1, { quote: 'Grâce à CathoTours j’ai rencontré des personnes incroyables et bienveillantes. J’ai pu élargir mon réseau dans différents pays de la sous-région ouest-africaine et à l’international. Catho Tours International est une porte ouverte sur le monde. Je ne raterai aucune expérience de Catho Tours International.', author: 'Alain', role: 'Père Promoteur' }),
    image: img.editionPhoto('bn', 1), // à retirer une fois editions/bn/s1.jpg déposée
  },
  sample(2, 'ghana', 5, 'Édition du Ghana', 'Ce voyage m’a permis de découvrir le Ghana autrement, entre prière, nature et amitié. Je suis rentré avec une nouvelle famille.'),
  sample(3, 'cotedivoire', 1, 'Édition de la Côte d’Ivoire', 'D’Abidjan à Yamoussoukro, chaque journée avait un sens. J’ai compris que la paix se construit dans les gestes simples.'),
  sample(4, 'benin', 5, 'Édition du Bénin', 'Marcher ensemble sur ces lieux de mémoire m’a profondément touché. Nous venions de pays différents, mais nous avancions unis.'),
  sample(5, 'ghana', 3, 'Édition du Ghana', 'J’ai dépassé mes peurs et partagé des moments de joie que je n’oublierai pas. La fraternité se vit, elle ne s’explique pas.'),
  sample(6, 'cotedivoire', 2, 'Édition de la Côte d’Ivoire', 'La journée de solidarité reste mon plus beau souvenir. Donner un peu de son temps change aussi celui qui donne.'),
]
