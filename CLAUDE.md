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

- Le mot REED est l’entrée du site : le R porte le roseau, E, E et D mènent à trois projets. Le reste est calme.
- Ne pas redessiner ni arrondir les tracés du logo (`src/lib/lettres.ts`, `src/assets/logo/`).
- Quatre couleurs, dans `src/styles/global.css` : `#22392F`, `#EEF1EC`, `#4F6B5C`, `#C5D1C6`. Les autres viennent des images.
- Barlow Condensed 700 pour les titres, Barlow 400 et 600 pour le texte.
- La classe `.colonnes` reprend les colonnes du mot : R, E, E, D.
- Chaque projet porte un cartouche à filets fins, comme sur un plan.
- À éviter : cartes arrondies avec ombre, dégradés, étiquettes en capitales, numéros 01 02 03, fondus au défilement, emojis, images de banque ou générées.
- Ni JavaScript inutile, ni script externe, ni cookie, ni formulaire. Premier écran sous 300 Ko.

## Contenus

- `src/content/reed/reed.md` : signature, principe, définition, e-mail, WhatsApp, LinkedIn.
- `src/content/equipe/` : un fichier par personne. Une photo du même nom s’affiche toute seule (`ligth-ngalula.md`, `ligth-ngalula.jpg`).
- `src/content/projets/` : un dossier par projet, avec `index.md` et ses images, affichées dans l’ordre de leurs noms.
- Au-delà de trois projets, les lettres prennent les trois fiches marquées `vedette: true`.
- Le schéma des fiches est dans `src/content.config.ts`.

## Étape en cours

Étape 1 sur 4 : socle et accueil. Ensuite : les autres pages, les finitions, la mise en ligne.
En attendant les fiches projet, les lettres mènent aux projets de la page d’accueil.
