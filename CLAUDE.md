# Catho Tours International : guide pour Claude Code

Site associatif (tourisme, foi, fraternité, mobilité des jeunes en Afrique de l'Ouest). Responsable du projet : Henri-Joël, Lomé, Togo. Il écrit en français familier : réponds en français, ton direct.

## Ce fichier remplace les anciennes consignes
Les consignes de projet plus anciennes parlent d'une "Phase 1 : accueil statique seulement", de `navLinks.js` et de "pas de pages supplémentaires". C'est périmé. L'accueil est approuvé, les pages éditions, témoignages et inscription existent. En cas de conflit, ce fichier prime.

## Stack et commandes
- `client/` : React 19, TypeScript, Vite, Tailwind, React Router, i18next (FR, EN, ES, IT), Rubik.
- `server/` : Express 5 (ESM), routes `POST /api/inscription` et `POST /api/newsletter`, envoi via SMTP, écriture dans Google Sheets.
- Vérification obligatoire après toute modification : `cd client && npm run check && npm run build` (tsc, oxlint, cohérence des 4 langues). Ne jamais annoncer qu'une chose marche sans l'avoir exécuté.
- Charte : vert `#006633`, orange `#E94E1B`, texte `#222222`, fond clair `#F2F3F5`, carte du monde `#E0E0E0`.

## Méthode de travail (à respecter)
- Corriger uniquement ce qui est demandé. Un fichier ou un sujet à la fois, validation avant de passer au suivant.
- Réponses courtes. Pas de récapitulatif répété ni de grands tableaux sauf demande.
- Ne jamais inventer : photos, logos, témoignages, dates, partenaires, textes officiels. Mettre `[à compléter]` ou un emplacement neutre.
- Pas de push, déploiement, suppression ni écrasement d'assets sans accord explicite. Ne jamais afficher ni committer `server/.env`.
- Tout texte visible passe par `client/src/i18n/locales/*.json` dans les 4 langues. Le script `i18n:check` doit passer.

## Décisions de structure
- **Éditions = pays visités ou à venir** : Bénin, Ghana, Côte d'Ivoire, Sénégal (marqué "Bientôt", page prête). "Nos destinations" a été supprimé, tout est sous "Nos éditions". Le Togo n'est pas une édition.
- AfterCatho, L'Universel et Pélé Vélo ne sont pas des éditions : ils sont dans le menu "Nos activités".
- Menu (`config/navLinks.ts`) : À propos (inclut "Où sommes-nous"), Nos activités (inclut "Témoignages" et les trois activités), Nos éditions (4 pays), Partenaires.
- Routes : `/editions` (4 cartes), `/editions/:slug` (`benin`, `ghana`, `cote-divoire`, `senegal`), `/temoignages` (filtre `?edition=<slug>`), `/activites/*`, pages de contenu définies dans `config/pages.ts`.
- Page pays (`pages/Edition.tsx`) : image, description, 8 photos phares (grille 4 colonnes desktop et tablette, 2 colonnes mobile), 2 témoignages au maximum, bouton "Voir plus" vers `/temoignages?edition=<slug>` seulement s'il y en a plus de 2. Pas de section témoignages pour un pays sans témoignage ni pour le Sénégal.
- Pays : `config/editions.ts` (clé, slug, code court `bn`, `gh`, `ci`, `sn`).

## Images
Tout est centralisé dans `config/images.ts`, noms courts, dossier `client/public/assets/images/`. Déposer les photos en `.jpg`, puis lancer `cd client && npm run images` : le site affiche les `.webp` générés (`<nom>.webp` 1600 px max, `<nom>-sm.webp` 640 px max, moins de 250 Ko). Sans cette commande, une nouvelle photo ne s'affiche pas.
- Accueil : `logo.png`, `map.png`, `h1.jpg` à `h3.jpg` (hero), `n1.jpg` à `n4.jpg` (actualités).
- Par pays, dans `editions/<code>/` : `cover.jpg`, `1.jpg` à `8.jpg` (photos phares), `t1.jpg`... (portrait rond d'un témoignage), `s1.jpg`... (grande image d'un témoignage, utilisée par le carrousel de l'accueil).
- Les `.jpg` d'origine restent dans le dossier mais ne sont plus affichés.
- Les logos partenaires (`partenaire-N.png`) et les bannières de pages (`page-<id>.jpg`) gardent encore leurs anciens noms.

## Témoignages
Un seul fichier : `config/testimonials.ts`. Une ligne par témoignage :
`make(id, 'benin', n, { quote, author, role })` où `n` est le numéro d'image dans le dossier du pays. L'ordre compte : les 4 premiers alimentent le carrousel de l'accueil. Les lignes `sample(...)` sont des exemples provisoires, signalés « [Exemple à remplacer] » à l'écran : à remplacer par de vrais témoignages avant la mise en ligne, avec l'accord des personnes. Seul celui d'Alain a été fourni. Les textes sont pour l'instant monolingues.

## Actualités
`config/news.ts` (catégorie, image, date) et `news.items.<clé>` dans les fichiers de langue (titre, extrait pour `n1` seulement). Le champ `date` s'affiche dès qu'il est renseigné.

## Informations fixes
- Email de contact : `photo26.cathoursinternational@gmail.com` (sans "t" après "cath"). Corrigé dans `config/footerLinks.ts` et `fr.json`. À vérifier aussi dans `server/.env` (`NOTIFY_EMAIL`, `SMTP_USER`).

## État d'avancement

### Fait (vérifié par tsc, oxlint, i18n:check et build)
- Restructure éditions : 4 pays, page `/editions`, page pays `/editions/:slug`, section d'accueil `EditionsSection`, composant `EditionCard`.
- Menu corrigé (`navLinks.ts`), badge "Bientôt" sur le Sénégal, footer ajusté.
- Page `/temoignages` avec filtres par pays, composant `TestimonialCard` (rétablie le 2026-12-15, elle avait été écrasée par une copie du carrousel d'accueil).
- Présentation de la Côte d'Ivoire (`editions.about.cotedivoire`), d'après le programme officiel 2026. Même principe pour les autres pays : `editions.about.<clé>.intro` et `.body`.
- Pages `/equipe` et `/membres` : structure prête, personnes à renseigner dans `config/people.ts`.
- Page `/engagements` : six engagements rédigés d'après le programme 2026, à valider par Henri-Joël.
- Page `/ou-sommes-nous` : carte SVG (`components/WestAfricaMap.tsx`, tracés dans `config/westAfrica.ts`), adresse à compléter.
- Images : noms courts centralisés dans `config/images.ts`.
- Traductions FR, EN, ES, IT à jour pour les éditions et les témoignages. Togo retiré, Sénégal ajouté.
- Email de contact corrigé (footer et `fr.json`).
- Backend déjà en place : inscription (validation, anti-spam honeypot, limite 10 requêtes par 15 min, e-mail d'accusé de réception, e-mail interne, ligne Google Sheets) et enregistrement des adresses de newsletter (JSON local et onglet Sheets), avec tests `npm test`.

### Reste à corriger (anomalies connues)
1. ~~**Doublons destinations**~~ : fait (vérifié le 2026-12-04, aucun fichier ni clé `destinations.*` restant).
2. ~~**Page `/temoignages`**~~ : fait, renommée `pages/TestimonialsPage.tsx`. Aussi renommés : `config/edition.ts` → `config/editions.ts`, `sections/Editionssection.tsx` → `sections/EditionsSection.tsx`.
3. ~~**Script i18n**~~ : fait, `check-i18n.mjs` est dans `client/scripts/`.
4. **Marqueurs de la carte** (`config/heroMarkers.ts`) : positions provisoires. Les aligner sur les 4 pays (Bénin, Ghana, Côte d'Ivoire, Sénégal) une fois la carte `map.png` définitive.
5. ~~**Formulaire d'inscription**~~ : fait, « Sénégal 2027 » ajouté. La liste existe à deux endroits à garder identiques : `client/src/config/registration.ts` et `EVENTS` dans `server/src/validation.js` (un test le vérifie). Togo (+228) reste l'indicatif par défaut.
6. ~~**Date des actualités**~~ : fait, composant `NewsDate` (format selon la langue). Rien ne s'affiche tant que `date` vaut `null` dans `config/news.ts` (format `AAAA-MM-JJ`).
7. **Témoignages multilingues** : les textes saisis dans `testimonials.ts` ne sont pas traduits. Décider s'ils migrent vers les fichiers de langue.
8. **Ancienne documentation** : `README.md` et les consignes de projet mentionnent `navLinks.js`, la "Phase 1" et la redirection `/pelerinage`. À mettre à jour ou supprimer.
9. ~~**Images lourdes**~~ : fait, toutes les photos sont converties en WebP (script `client/scripts/compress-images.mjs`).

### Reste à faire : frontend
1. Intégrer les 6 témoignages réels (texte, auteur, rôle, pays), 2 par pays, avec l'accord des personnes.
2. Déposer toutes les images (liste dans l'inventaire Word) : `h3`, `n1` à `n4`, 4 `cover`, galeries `1` à `8` du Bénin, du Ghana et de la Côte d'Ivoire, portraits `t` et grandes images `s`. Puis logos partenaires (8) et bannières des pages de contenu (`page-<id>.jpg`, 16).
3. ~~Script de compression, chargement prioritaire du hero, différé du reste~~ : fait. Reste `logo.png` (2765 px de large, à réduire).
4. Blocs réutilisables pour les pages de contenu : texte et image, liste de cartes, frise chronologique, grille de personnes.
5. Textes de l'accueil (hero, éditions, actualités, newsletter).
6. Pages de contenu dans cet ordre : Notre histoire, Rencontrer l'équipe, Membres et associés, Nos engagements, Volontarisme, Prix de la paix, Impact ecclésial, Programme régional, Le tourisme, AfterCatho, L'Universel, Pélé Vélo, Où sommes-nous, Contact, Partenaires. Contenus fournis par Henri-Joël, aucun fait inventé.
7. Pages légales : politique de confidentialité, mentions légales, conditions générales d'utilisation (à créer : route, page, traductions). Rédaction de base, relecture par une personne qualifiée avant publication.
8. Contenu des 4 pays : descriptions réelles. Sénégal : bandeau "Prochaine édition", galerie et témoignages après l'édition.
9. Passe finale : accessibilité (contrastes, focus, alt descriptifs), responsive sur 360, 768, 1024 et 1440 px, performance (Lighthouse), SEO (title, description et Open Graph par page, `robots.txt`, sitemap).
10. Test complet des 4 langues sur chaque page.

### Reste à faire : backend
1. **Newsletter** : aujourd'hui le serveur ne fait que collecter les adresses. À construire : envoi réel d'une newsletter (choix d'un outil ou d'un envoi SMTP par lots), e-mail de confirmation à l'abonnement, lien de désabonnement fonctionnel, pas d'envoi sans consentement enregistré.
2. **Stockage** : `server/data/newsletters.json` est un fichier local, effacé à chaque redéploiement sur Render, Railway ou Fly. Prévoir un stockage durable (base de données ou Google Sheets comme source de vérité) et une sauvegarde.
3. **Fichier `tools/inscriptions/Code.gs`** cité dans `.env.example` : absent du dépôt reçu. Le retrouver ou le recréer (Apps Script qui reçoit `secret`, `tab`, `headers`, `row`).
4. **Inscription** : vérifier la liste des événements et des champs avec Henri-Joël, ajouter un récapitulatif ou un numéro de référence dans l'e-mail d'accusé de réception, et vérifier qu'un échec d'envoi d'e-mail ne perd pas la préinscription.
5. **Configuration production** : variables `CLIENT_ORIGIN`, `TRUST_PROXY`, `VITE_API_URL`, SMTP (mot de passe d'application Gmail), `NOTIFY_EMAIL` (vérifier l'orthographe de l'adresse). `npm run check:config` doit passer.
6. **Sécurité** : `server/.env` ne doit jamais être livré ni committé (il était présent dans l'archive reçue, avec de vrais identifiants). Régénérer le mot de passe d'application s'il a circulé. Ajouter `.env` au `.gitignore` racine si absent. Vérifier en-têtes HTTP (helmet), limites de taille de requête, journaux sans données personnelles.
7. **Conformité** : durée de conservation des données, procédure de suppression sur demande, mention dans la politique de confidentialité.
8. **Tests** : ajouter des tests pour la newsletter (doublon, consentement manquant, honeypot) et le désabonnement. Faire passer `npm test` avant chaque livraison.
9. **Déploiement** : Vercel pour le front, Render, Railway ou Fly pour l'API. Test de bout en bout après déploiement (inscription et newsletter sur le site réel).
