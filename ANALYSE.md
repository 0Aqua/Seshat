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
| coût | 0,150 $ | 0,182 $ (+21 %) | 0,181 $ (+21 %) |
| étapes | 3,3 | 4,8 | 4,6 |
| ouvertures de skill | 0 | 0,9 | 0,2 |
| notes tenues à jour (tâches de code) | 5/18 | 14/18 | 15/18 |

Les 4 changements de la v2 ont marché :

- surcoût ramené de +29 % (skills d'origine) à +21 % ;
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

Conversations longues (coût total des 8 tâches, corrigé) :

| | sans | v2 | plugin |
|---|---|---|---|
| une seule conversation | 0,88 $ | 1,04 $ | 0,94 $ |
| passation après la tâche 4 | 1,01 $ | 1,26 $ | 1,20 $ |

Erreur corrigée (30 nov. 2026) : `total_cost_usd` de Claude Code est cumulé depuis le début de la session ; après
`--resume`, il compte aussi les tâches d'avant. `analyser.py` et `analyser_long.py` recalculent maintenant le coût sur
les tokens de chaque invocation (formule vérifiée égale à `total_cost_usd` sur les conversations non reprises). Effet :
t5a_passation était compté avec t1 dans toutes les séries (les surcoûts en % bougent de moins d'1 point) ; le test
long était faux (3,99 $ annoncé au lieu de 0,88 $), et sa conclusion s'inverse : sur 8 petites tâches, la passation
coûte 14 à 29 % de plus.

Claude conseille la passation au bout de 4 à 6 tâches (v2 et plugin ; jamais sans règles), même quand la conversation
ne fait que 55 000 tokens : trop tôt pour des tâches aussi petites.

## Simulation d'une journée (banc/simulation.py)

Modèle calé sur le test long (écart de 7 % au plus sur les 4 cas mesurés). Prix Opus 5.5 : cache lu 0,20 $/M, cache
écrit 8 $/M (cache 1 h des abonnements ; 5 $/M avec le cache 5 min des clés API), sortie 20 $/M. Compression
automatique vers 967 000 tokens (doc Claude Code, modèles 1M). Hypothèses : taille du résumé de compression 8 000
tokens ; croissance par tâche 3 600 (banc) à 40 000 tokens.

| journée | A : même conversation | B : passation seule | gain brut | C : Seshat | gain net |
|---|---|---|---|---|---|
| 8 tâches, +3 600 | 0,86 $ | 0,86 $ | 0 % | 1,18 $ | -38 % |
| 30 tâches, +3 600 | 3,85 $ | 3,37 $ | 13 % | 4,37 $ | -13 % |
| 30 tâches, +15 000 | 7,30 $ | 4,04 $ | 45 % | 4,88 $ | 33 % |
| 30 tâches, +15 000, 2 pauses > 1 h | 10,99 $ | 4,61 $ | 58 % | 6,28 $ | 43 % |
| 60 tâches, +15 000, 3 pauses | 35,03 $ | 9,02 $ | 74 % | 11,94 $ | 66 % |
| 30 tâches, +40 000, 2 pauses (1 compression) | 20,73 $ | 5,06 $ | 76 % | 8,58 $ | 59 % |
| 30 tâches, +15 000, clé API (cache 5 min) | 40,03 $ | 7,60 $ | 81 % | 12,18 $ | 70 % |

Gain brut = passation au meilleur moment, sans règles. Gain net = règles Seshat + passation toutes les 5 tâches,
comparé à quelqu'un qui garde toujours la même conversation jusqu'à la compression automatique.

À retenir :
- le coût d'une étape grandit avec la conversation ; la compression automatique arrive trop tard pour l'éviter ;
- une pause plus longue que le cache fait réécrire toute la conversation (8 $/M) : c'est le pire moment pour continuer
  une grosse conversation, et le meilleur pour faire une passation ;
- meilleur moment de passation : environ toutes les 10 tâches si elles sont petites (+3 600), toutes les 4 à 5 si la
  conversation grossit de 15 000 par tâche, toutes les 2 à 3 au-delà ou avec beaucoup de pauses.

## Améliorations faites après ces mesures (v3 et plugin 0.2.0)

1. `/npassation` fusionné dans le skill passation (claude.ai : `skills-claude-ai/v3/`, plus de skill npassation ;
   plugin : commandes marquées `disable-model-invocation`, Claude ne les ouvre plus comme skill).
2. Captures réservées aux changements visuels importants (nouvel écran, mise en page, dessin, référence) ; pas pour un
   petit ajout comme un texte ou une couleur.
3. Règles du plugin raccourcies (3 515 -> 3 149 caractères), toutes gardées.

4. Règle 7 : passation conseillée seulement si la conversation est grosse ET à un bon moment (ou au retour d'une
   longue pause), en une seule ligne dite une seule fois ; « ok » suffit. Variante split (« passation en 2 »).

Mesure (banc/resultats/serie-v3, 36 conversations, 2 essais) : tout réussi, aucune règle cassée. Coût moyen par
conversation : v3 0,184 $ (v2 : 0,194 $), plugin 0.2.0 0,174 $ (0.1 : 0,192 $) ; surcoût contre « sans » : +16 % et
+9 % (avant : +22 % et +21 %). Moins d'étapes (4,7 et 4,2 contre 5,3 et 5,0). Notes à jour : v3 8/12, plugin 10/12.
Aucune passation conseillée à tort sur ces conversations courtes. Détail : `serie-v3/comparaison-v2.md`.

## Série finale (skills v3, plugin 0.3.0)

Changements depuis la v3 bêta : règle des notes précisée (cause d'un bug non évident en 1 ligne), passation en 2.
Résultat (banc/resultats/serie-finale, 60 conv., avec son propre « sans ») : tout réussi ; notes 14/14 (sans : 4/14) ;
commit + push 14/14 ; split 2/2 ; surcoût +20 % (v3) et +8 % (plugin). La règle des notes coûte environ 4 points sur
les skills (bêta +16 %, notes 8/12). Test long (long-finale) : 0,85 $ et 0,81 $ en continu, aucun conseil de passation
sur 8 petites tâches (correct). Simulation recalée (profils v3 et plugin) : -44 à -80 % sur une vraie journée.
Rapport complet : docs/RAPPORT.md et docs/RAPPORT.pdf.

## Renommage (Seshat)

Projet renommé econome -> Seshat. Seul l'en-tête des règles du plugin change (« Règles de travail Seshat (plugin) »),
repris dans la description du skill. Revérifié (serie-mixte-seshat, 3 conversations) : règles chargées, skill fermé avec
le plugin, tâches réussies.
