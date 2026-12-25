# Site de REED

Site statique en Astro et TypeScript, hébergé sur Vercel. Tout est en français.

## Règles

- Une étape, une branche, une pull request. Ne jamais pousser sur `main`, ne jamais fusionner : le propriétaire fusionne.
- Il travaille seulement sur GitHub et sur les aperçus Vercel. Ne rien lui demander de lancer.
- Avant de montrer une étape : `npm run build` sans erreur, puis chaque page regardée en 360, 768 et 1440 px.
- Publier seulement les faits écrits dans `src/content/`. Ne jamais inventer un fait, un chiffre, un rôle ou un partenaire.
- Un champ vide ne s’affiche pas. Ne pas mettre de texte de remplissage.
- Ce dépôt est public : n’y écrire ni secret, ni note de travail.
- Écrire à la première personne du pluriel, en phrases courtes et simples.

## Design

- L’accueil s’ouvre sur trois scènes dessinées, une par projet : une quincaillerie, un champ, une table d’étude. Le même sol brun passe sous les trois. Le reste est calme.
- Le logo reste à sa taille normale, dans l’en-tête et le pied de page. Pas de très grand mot REED. Ne pas redessiner ses tracés (`src/assets/logo/`).
- Les scènes sont dans `src/components/scenes/`, reliées aux projets dans `src/components/Scene.astro`. Leur repère fait 480 × 350, le sol est à y = 350, les contours sont en `#22392F`.
- Couleurs dans `src/styles/global.css`, et le fond de chaque projet dans `src/lib/couleurs.ts`.
- Alegreya Sans : 800 pour les titres, 500 pour les phrases fortes, 400 pour le texte.
- L’équipe est centrée : un titre sur deux lignes (400 puis 800), puis des cercles. Sans photo, les initiales sont posées sur le sol. Ne pas y préciser les projets de chacun : ils sont sur les fiches des projets.
- Un dessin doit se voir comme un dessin. Celui du motoculteur porte la mention « Dessin de principe ».
- À éviter : cartes arrondies avec ombre, dégradés, étiquettes en capitales, numéros 01 02 03, fondus au défilement, emojis, images de banque ou générées.
- Seule animation : une scène réagit quand on la survole ou qu’on l’atteint au clavier.
- Ni JavaScript inutile, ni script externe, ni cookie, ni formulaire. Premier écran sous 300 Ko.

## Contenus

- `src/content/reed/reed.md` : signature, principe, définition, e-mail, WhatsApp, LinkedIn.
- `src/content/equipe/` : un fichier par personne. Une photo du même nom s’affiche toute seule (`ligth-ngalula.md`, `ligth-ngalula.jpg`).
- `src/content/projets/` : un dossier par projet, avec `index.md` et ses images, affichées dans l’ordre de leurs noms.
- Au-delà de trois projets, l’accueil met en scène les trois fiches marquées `vedette: true`.
- Le schéma des fiches est dans `src/content.config.ts`.

## Partage

- Chaque page donne à `Page.astro` le nom de son image de 1200 × 630 px, dessinée à la construction par `src/pages/partage/[nom].png.ts`.
- L’adresse du site est écrite dans `astro.config.mjs`. Ne la changer que si la nouvelle est déjà rattachée au projet dans Vercel.

## Étape en cours

Le site est en ligne : https://reed.vercel.app. Chaque changement passe par une pull request.
