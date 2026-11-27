# Notes du projet Serpent

## État
- Jeu jouable : déplacement, pommes, score, 12 décors (touche T).
- Reste : pause, écran de départ, meilleur score.

## Carte du code
- `jeu/logique.js` : état du jeu ; creerEtat, changerDirection, placerPomme, mangePomme, avancer.
- `jeu/dessin.js` : dessin ; DECORS (12 thèmes), dessinerSerpent, dessinerPomme, dessinerTout.
- `jeu/main.js` : clavier, boucle (requestAnimationFrame), changement de thème.
- `tests/run.js` : tests de la logique.

## Décisions
- Pas de bibliothèque externe.
- Vitesse fixe : un pas toutes les 120 ms.

## Pièges
- Le demi-tour doit rester interdit (sinon le serpent se mord tout de suite).
