# VEA – Voomenglish Academy

Site web de Voomenglish Academy, académie d'anglais à Cocody (Abidjan) : cours en présentiel, à domicile et en ligne.
Site statique bilingue (français à la racine, anglais sous `/en/`), construit avec [Astro](https://astro.build).

En ligne : https://commercialvoomstore-beep.github.io/Voomenglishacademy/

## Pages

- Accueil, formations (une page par formation), test de niveau (20 questions, A1 à C1, note sur 20, correction expliquée de chaque erreur), à propos, tarifs et inscription, blog, contact, confidentialité.
- Une page « Cours d'anglais à … » pour chacune des 13 communes d'Abidjan, et une page qui les liste toutes.
- Espace administrateur : `/admin/` (demandes enregistrées dans Supabase).
- Bouton WhatsApp flottant sur toutes les pages, plan du site (`sitemap.xml`) et données structurées pour Google.

## Travailler en local

Il faut Node.js 22.23.4 ou plus récent.

```bash
npm install
npm run dev      # http://localhost:4321/Voomenglishacademy/
npm run build    # site final dans dist/
npm run preview  # aperçu du site final
```

## Modifier le contenu

| Contenu | Fichier |
| --- | --- |
| Numéros WhatsApp et téléphone, e-mail, adresse, horaires, réseaux sociaux | `src/config/site.ts` |
| Formations (textes, durées, programmes, tarifs) | `src/data/formations.ts` |
| Accueil (avantages, valeurs, étapes, FAQ) | `src/data/home.ts` |
| À propos (mission, valeurs, équipe, méthode) | `src/data/about.ts` |
| Témoignages (la section apparaît dès le premier témoignage) | `src/data/testimonials.ts` |
| Questions du test de niveau, avec le point de grammaire et l’explication de chaque question | `src/data/quiz.ts` |
| Articles du blog | `src/data/blog.ts` |
| Communes d'Abidjan (une page par commune) et leurs quartiers | `src/data/communes.ts` |
| Textes communs (menus, boutons, formulaires) en français et en anglais | `src/i18n/ui.ts` |
| Couleurs et mise en page | `src/styles/global.css` |
| Photos de l'accueil, logo, image de partage | `public/images/`, `public/og-image.jpg` |

Toutes les formations affichent « À partir de 50 000 FCFA » (constante `fromPrice` en haut de `src/data/formations.ts`). Pour un prix propre à une formation, remplacez `price: fromPrice` par un texte dans les deux langues, par exemple
`price: { fr: 'À partir de 80 000 FCFA / mois', en: 'From 80,000 FCFA / month' }`. Avec `null`, le site affiche « Sur devis ».

## Formulaires

- Sans configuration, chaque formulaire ouvre WhatsApp avec la demande déjà rédigée.
- Avec Supabase, les demandes sont enregistrées, l'équipe reçoit un e-mail et l'espace administrateur les affiche. Suivez le guide [`docs/SUPABASE.md`](docs/SUPABASE.md).

## Déploiement

Le fichier `.github/workflows/deploy.yml` construit et publie le site sur GitHub Pages à chaque envoi sur la branche.
Réglage nécessaire une seule fois : **Settings > Pages > Build and deployment > Source : GitHub Actions**.

Variables facultatives (**Settings > Secrets and variables > Actions > Variables**) :

- `PUBLIC_SUPABASE_URL` et `PUBLIC_SUPABASE_ANON_KEY` : connexion à Supabase ;
- `SITE_URL` et `BASE_PATH` : pour un nom de domaine personnalisé (par exemple `SITE_URL=https://www.voomenglish.com` et `BASE_PATH=/`).

## Avant la mise en ligne définitive

- Remplacez les valeurs d'exemple de `src/config/site.ts` (numéro WhatsApp, téléphone, adresse, horaires, e-mail, réseaux sociaux).
- Relisez les durées, fréquences, programmes et tarifs dans `src/data/formations.ts`, et les réponses de la FAQ dans `src/data/home.ts`.
- Ajoutez les noms et photos de l'équipe (`src/data/about.ts`) et de vrais témoignages (`src/data/testimonials.ts`).
- Faites relire la politique de confidentialité (`src/views/Privacy.astro`).
- Vérifiez les quartiers cités pour chaque commune dans `src/data/communes.ts`.
- Remplacez la photo `src/assets/img/hero-bg.jpg` : elle vient des captures du site de référence (les trois photos `public/images/cours-*.jpg` sont déjà des photos de VEA). Gardez le même nom de fichier.

## Licences

- Icônes : [Tabler Icons](https://tabler.io/icons), licence MIT (`docs/LICENCE-ICONES-TABLER.txt`).
- Polices : Adventor (licence GUST, `public/fonts/GUST-FONT-LICENSE.txt`), Roboto et Anton (SIL Open Font License, `public/fonts/ROBOTO-OFL.txt` et `public/fonts/ANTON-OFL.txt`), dans `src/assets/fonts`.
