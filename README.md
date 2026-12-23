# Site de REED

Le site présente REED, son équipe et ses projets. Vous pouvez tout modifier depuis GitHub, sans rien installer. Quand vous enregistrez un changement sur `main`, Vercel met le site à jour tout seul, en une ou deux minutes.

## Avant de commencer

- Les textes sont des fichiers qui finissent par `.md`. En haut de chaque fichier, entre deux lignes `---`, il y a des champs : `nom: Ligth Ngalula`.
- Écrivez après les deux-points et gardez une espace. Ne changez pas le mot qui est avant.
- Un champ laissé vide ne s’affiche pas sur le site.
- Si votre texte contient deux-points suivis d’une espace, mettez-le entre guillemets droits : `reponse: "Un outil simple : il guide."`
- Pour les noms de fichiers : des minuscules, sans accent, avec des tirets à la place des espaces.

## Ajouter un membre

1. Ouvrez le dossier [`src/content/equipe`](src/content/equipe).
2. Cliquez sur **Add file**, puis **Create new file**.
3. Donnez un nom au fichier, par exemple `prenom-nom.md`.
4. Collez ce modèle et remplacez les valeurs :

   ```
   ---
   nom: Prénom Nom
   role: Membre
   ordre: 9
   projets:
     - nhill
   linkedin:
   ---
   ```

5. Cliquez sur **Commit changes**, puis encore sur **Commit changes**.

`ordre` règle la place sur la page : le plus petit nombre passe en premier. Sous `projets`, écrivez le nom du dossier du projet : `nhill`, `motoculteur-electrique` ou `elikya`. Pour plusieurs projets, mettez une ligne par projet. Sans projet, effacez la ligne `projets:` et celles du dessous. La personne s’ajoute alors toute seule dans l’équipe indiquée sur la fiche du projet. La page Équipe ne précise pas les projets.

## Modifier une fiche

1. Ouvrez le fichier, par exemple [`src/content/equipe/esperant.md`](src/content/equipe/esperant.md).
2. Cliquez sur le crayon, en haut à droite.
3. Changez le texte, puis cliquez sur **Commit changes**.

## Ajouter la photo d’un membre

1. Sur votre ordinateur, donnez à la photo le même nom que la fiche. Pour `ligth-ngalula.md`, la photo s’appelle `ligth-ngalula.jpg`.
2. Ouvrez le dossier [`src/content/equipe`](src/content/equipe).
3. Cliquez sur **Add file**, puis **Upload files**.
4. Glissez la photo dans la page, puis cliquez sur **Commit changes**.

La photo s’affiche dans un cercle, en noir et blanc, et reprend ses couleurs quand on passe la souris dessus. Prenez une photo d’au moins 800 pixels de large, avec le visage au centre, un peu vers le haut. Sans photo, le cercle montre les initiales. Les formats acceptés sont JPG, PNG, WebP et AVIF. Les photos HEIC d’un iPhone doivent d’abord être converties en JPG. Le site réduit le poids des photos tout seul.

## Ajouter une image à un projet

1. Ouvrez le dossier du projet, par exemple [`src/content/projets/elikya`](src/content/projets/elikya).
2. Cliquez sur **Add file**, puis **Upload files**.
3. Glissez vos images, puis cliquez sur **Commit changes**.
4. Ouvrez `index.md` dans le même dossier et cliquez sur le crayon.
5. Décrivez chaque image pour les personnes qui ne la voient pas, juste avant le dernier `---` :

   ```
   descriptions:
     atelier.jpg: Le motoculteur sur l’établi, vu de côté.
   ```

6. Cliquez sur **Commit changes**.

Les images s’affichent dans l’ordre de leurs noms : `1-atelier.jpg` passe avant `2-essai.jpg`. L’accueil montre la première. Si le projet a des images en hauteur, comme des écrans de téléphone, l’accueil montre les quatre premières d’entre elles. Le champ `legende` ajoute une phrase courte sous les images.

Le motoculteur est montré par un dessin. Dès que vous ajoutez une image dans son dossier, elle remplace ce dessin légendé.

## Ajouter un projet

1. Ouvrez le dossier [`src/content/projets`](src/content/projets).
2. Cliquez sur **Add file**, puis **Create new file**.
3. Dans le nom, tapez `mon-projet/index.md`. Le `/` crée le dossier.
4. Collez ce modèle et remplacez les valeurs :

   ```
   ---
   nom: Nom du projet
   nature: Ce que c’est, en quelques mots
   ordre: 4
   vedette: false
   probleme: Le problème, en une ou deux phrases.
   reponse: Ce que nous construisons, en une ou deux phrases.
   pourQui: Les personnes concernées
   objectif:
   stade: Étude
   site:
   ---
   ```

5. Cliquez sur **Commit changes**, puis encore sur **Commit changes**.

Le haut de l’accueil montre trois projets. Au-delà de trois, il montre les fiches marquées `vedette: true`. Pour changer un projet sur l’accueil, mettez `vedette: false` sur l’ancien et `vedette: true` sur le nouveau. Un nouveau projet a un fond de couleur unie tant qu’aucune scène n’est dessinée pour lui.

## Changer l’e-mail, le WhatsApp ou la présentation

Ouvrez [`src/content/reed/reed.md`](src/content/reed/reed.md) et cliquez sur le crayon. Dès que l’e-mail est rempli, tous les boutons de contact ouvrent un e-mail dont l’objet est déjà écrit. Écrivez le numéro WhatsApp entre guillemets et avec l’indicatif : `whatsapp: "+243 …"`.

## Si le changement n’apparaît pas

1. Attendez deux minutes, puis rechargez la page.
2. Sur la page d’accueil du dépôt, regardez le signe à côté du dernier changement. Une coche verte veut dire que le site est à jour. Une croix rouge veut dire qu’une fiche contient une erreur.
3. Avec une croix rouge, l’ancienne version du site reste en ligne. Cliquez sur la croix, puis sur **Details**, pour lire le nom du fichier et du champ à corriger.

Pour revenir en arrière, ouvrez le fichier, cliquez sur **History**, ouvrez une ancienne version et recopiez son contenu.
