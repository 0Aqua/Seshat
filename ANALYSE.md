# Analyse des tests déjà faits (sans nouveau test)

Données : 108 conversations valides (4 versions x 9 tâches x 3 essais) + 34 conversations « plugin » dont le hook
ne s'est pas chargé (fichier vide) : elles comptent comme « sans règles + skill passation », pas comme le plugin.
Connecteurs (Context7, Gmail...) exclus de tous les tests.

## D'où vient le surcoût des skills (moyenne par conversation)

| | sans | origine | nettoyés | légers |
|---|---|---|---|---|
| étapes | 3,4 | 4,6 | 4,8 | 5,3 |
| ouvertures de skill | 0 | 0,8 | 0,8 | 1,7 |
| étapes pour une capture | 0 | 0,3 | 0,5 | 0,3 |
| captures réellement obtenues | 0 | 0,11 | 0,11 | 0,11 |
| écritures dans les notes | 0,2 | 0,7 | 0,7 | 0,7 |

Une étape en plus relit toute la conversation : c'est le premier coût, avant la taille du texte des règles.
Surcoût moyen des skills d'origine : environ +0,05 $ par conversation (+30 %), pour environ +1,1 étape.

## Ce qui est optimisable, du plus rentable au moins rentable

1. **Ne jamais ouvrir 2 skills de règles.** Couper en 2 (version « légère ») a coûté plus cher sur les tâches de code
   (1,7 ouverture au lieu de 0,8). Un seul skill de règles à ouvrir.
2. **Captures : ne plus chercher ni installer d'outil.** Environ 0,3 à 0,5 étape par conversation part à chercher un
   navigateur, pour 0,11 capture obtenue. Règle ajoutée : utiliser l'outil déjà installé, sinon le dire.
3. **Simple question : ne pas ouvrir le skill.** Les 3 règles de langue sont mises dans la description (toujours chargée),
   et la description dit de n'ouvrir le skill que pour agir dans un projet. Gain mesuré dans un cas proche : 4 400 -> ~1 800
   tokens nets sur une question (1 essai).
4. **Passation hors du skill principal.** La partie 8 (passation) n'est plus relue à chaque étape ; elle est dans le skill
   passation, ouvert seulement quand on en fait une.

Ce qui ne doit pas bouger : les notes du projet (2 fois plus souvent à jour avec les règles), les tests lancés,
le commit + push. C'est ce que les règles apportent vraiment.

Ces 4 changements sont appliqués dans `skills-claude-ai/v2/`. Non mesurés : gain attendu environ 0,5 à 1 étape par
conversation de code et 1 étape sur une simple question. À vérifier avec `banc/lancer.py` (variante à ajouter : v2).
