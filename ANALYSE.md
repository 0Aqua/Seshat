# Analyse des tests

(Les deux premières parties analysent les 108 premières conversations ; la dernière mesure les versions v2 et plugin.)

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

## Mesure des versions v2 et plugin (novembre 2026)

Données : `banc/resultats/serie-v2/` (sans / v2 / plugin, 9 tâches x 3 essais = 81 conversations, toutes valides :
skills et hook vérifiés dans flux.jsonl) et `banc/resultats/long-v2/` (8 tâches à la suite, 1 essai par cas).

| moyenne par conversation | sans | v2 | plugin |
|---|---|---|---|
| coût | 0,177 $ | 0,216 $ (+21,5 %) | 0,216 $ (+21,5 %) |
| étapes | 3,3 | 4,8 | 4,6 |
| ouvertures de skill | 0 | 0,9 | 0,2 |
| notes tenues à jour (tâches de code) | 5/18 | 14/18 | 15/18 |

Les 4 changements de la v2 ont marché :

- surcoût ramené de +30 % (skills d'origine) à +21,5 % ;
- simple question : le skill n'est plus ouvert (0,087 $ contre 0,083 $ sans règles ; avant : 0,12 $) ;
- notes à jour aussi souvent qu'avant (14 à 15 sur 18), tests, commit et push toujours faits.

Ce qui coûte encore :

1. **`/npassation` ouvre 2 skills** (npassation puis passation) : 1 étape de trop à chaque passation, en v2 comme
   dans le plugin. Piste : un seul skill passation qui gère aussi la variante « nouvelle ».
2. **Captures sur t1_pause** (texte « Pause » ajouté à l'écran) : 3 essais sur 3 en v2 et en plugin, environ 3 étapes
   et une image en plus ; c'est la plus grosse part du doublement de tokens sur cette tâche. C'est la règle « rendu
   visuel modifié : capture » qui s'applique ; à garder ou à réserver aux changements visuels importants.
3. **Plugin : environ 1 700 tokens ajoutés à chaque conversation** (hook), même pour une simple question
   (0,098 $ contre 0,083 $). Il évite en échange l'étape d'ouverture du skill sur les tâches de code.
4. **v2 : le skill de règles est rouvert dans chaque conversation neuve** (dont celle qui suit une passation) :
   c'est voulu, 1 étape par conversation de code.

Conversations longues (coût total des 8 tâches) :

| | sans | v2 | plugin |
|---|---|---|---|
| une seule conversation | 3,99 $ | 4,93 $ | 4,45 $ |
| passation après la tâche 4 | 3,10 $ | 3,80 $ | 3,64 $ |

La passation fait gagner 18 à 23 % dans tous les cas, et les règles la font conseiller par Claude (au bout de 4 à
6 tâches ; jamais sans règles). Avec la passation conseillée et suivie, v2 (3,80 $) et plugin (3,64 $) coûtent moins
qu'une conversation continue sans règles (3,99 $). Limite : 1 seul essai par cas, à confirmer.
