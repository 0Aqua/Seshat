# Notes du projet Aventure

## État
- 12 niveaux jouables, ennemis, pièces, sons, menus, sauvegarde.
- Reste : niveau 13, meilleur temps par niveau.

## Carte du code
- `moteur/physique.js` : gravité, deplacer, sauter.
- `moteur/collisions.js` : seTouchent.
- `moteur/camera.js` : suivre. `moteur/boucle.js` : pas.
- `entites/joueur.js` : creerJoueur, perdreVie. `entites/ennemis.js` : TYPES, creerEnnemi. `entites/pieces.js` : ramasser.
- `audio/sons.js` : creerAudio, basculerMuet (touche M), jouerSon, regleVolume.
- `interface/menus.js`, `interface/hud.js`, `interface/sauvegarde.js` : menus, affichage, sauvegarde.
- `niveaux/_modele.js` : modèle à copier. `niveaux/index.js` : ordre des niveaux. `niveaux/<nom>.js` : 12 niveaux.
- `tests/run.js` : tests.
- Chaque module finit par une section `[réglages fins]` (petits calculs, rarement utile à lire).

## Décisions
- Pas de bibliothèque externe.
- Les niveaux sont des données pures (aucune fonction dedans).

## Pièges
- Toujours ajouter un nouveau niveau dans `niveaux/index.js`, sinon il n'apparaît pas.
