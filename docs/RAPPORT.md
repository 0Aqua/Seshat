# Seshat : rapport de mesures

Novembre 2026. Toutes les versions des règles, mesurées sur le même banc de test (Claude Code, modèle Opus 5.5,
prix public). 295 conversations courtes et 10 longues chaînes de 8 tâches. Projet anciennement nommé econome.

## En bref

- **Les versions actuelles sont les meilleures mesurées.** Le plugin 0.3.0 coûte **8 %** de plus que sans règles sur
  une tâche courte (21 % pour la version 0.1). Les skills v3 pour claude.ai coûtent **20 %** de plus (32 % au départ).
- **Elles font ce qu'on leur demande, à chaque fois** : notes du projet à jour 14 fois sur 14, tests lancés, commit et
  push faits 14 fois sur 14. Sans règles : notes à jour 4 fois sur 14, commit et push 12 fois sur 14.
- **Rien n'est cassé** : 100 % des tâches réussies, dans toutes les versions et tous les tests.
- **Rentable sur une vraie journée.** Sur quelques petites tâches, les règles coûtent un peu plus. Dès que la
  conversation grossit ou qu'on fait des pauses, la passation conseillée au bon moment fait économiser **44 à 80 %**
  (simulation calée sur les mesures à 2 % près).
- **La passation en 2 (split) marche** : 4 essais sur 4 donnent deux messages propres, un par tâche, chacun prévient
  que l'autre conversation touche aux mêmes fichiers.

## Ce que c'est

Seshat, ce sont des règles de travail en français données à Claude : parler simplement, économiser les tokens,
vérifier avant de dire « fini », livrer proprement, et passer à une conversation neuve au bon moment (« passation »).
Deux formes :

| | Plugin Claude Code | Skills claude.ai |
|---|---|---|
| Pour qui | Claude Code (terminal, application, web) | claude.ai (chat) |
| Comment les règles arrivent | données automatiquement au démarrage | Claude ouvre le skill quand il travaille sur un projet |
| Surcoût mesuré (tâche courte) | +8 % | +20 % |
| Pourquoi la différence | aucune étape de lecture | ouvrir le skill = une étape de plus, qui relit toute la conversation |

## Utiliser

**Plugin Claude Code** :

```
/plugin marketplace add 0Aqua/seshat
/plugin install seshat@seshat
```

**Skills claude.ai** : dans les réglages de claude.ai (partie Skills), importer les 3 dossiers de `skills-claude-ai/v3/`
(`regles-de-travail`, `passation`, `architecture-projet`), un zip par dossier.

**Au quotidien** :

| Vous écrivez | Ce qui se passe |
|---|---|
| rien de spécial | Claude suit les règles : français simple, tests, notes, commit et push |
| `/passation` | fin propre (tests, notes, commit, push) et message de reprise pour la conversation suivante |
| `/npassation` | pareil, mais le message est complet pour une conversation qui ne sait rien du projet |
| « passation en 2 », « sépare X et Y » | une seule fin propre, puis un message par tâche |
| « ok » après « passation conseillée » | lance la passation |

Claude conseille lui-même la passation, en une seule ligne et une seule fois, quand la conversation est grosse et que
la tâche en cours est finie, ou quand on revient d'une longue pause.

## Ce qui a changé, version par version

| Version | Changements | Effet mesuré |
|---|---|---|
| Skills d'origine | règles de l'utilisateur telles quelles | +32 % |
| Skills nettoyés, légers | doublons retirés ; règles coupées en 2 skills | +35 %, +31 % : couper en 2 coûte plus (2 ouvertures) |
| Skills v2, plugin 0.1 | un seul skill à ouvrir ; les 3 règles de langue dans la description (pas d'ouverture pour une simple question) ; captures sans installer d'outil ; passation à part | +22 %, +21 % |
| Skills v3 bêta, plugin 0.2.0 | `npassation` fusionné dans `passation` ; captures seulement pour un vrai changement visuel ; règles raccourcies ; passation conseillée selon la taille et les pauses, une seule fois | +16 %, +10 % |
| **Skills v3, plugin 0.3.0** | règle des notes précisée (cause d'un bug non évident en 1 ligne) ; passation en 2 (split) | **+20 %, +8 %** ; notes 100 % à jour |

La règle des notes coûte environ 4 points sur les skills (v3 bêta : +16 %, notes 8 fois sur 12 ; v3 : +20 %, 12 sur
12). Choix fait exprès : des notes à jour, c'est ce qui rend la conversation suivante rapide et pas chère.

### Skills et plugin ensemble

Les skills claude.ai sont aussi chargés dans Claude Code. Avec le plugin en plus, Claude aurait pu ouvrir le skill de
règles pour rien (une étape de plus). Sa description dit maintenant de ne pas l'ouvrir quand les règles du plugin
sont déjà là. Vérifié (`banc/resultats/serie-mixte`, 10 conversations) : avec le plugin, le skill n'est jamais ouvert ;
sans le plugin, il s'ouvre toujours. Toutes les tâches réussies.

## Méthode

- Conversations neuves de Claude Code lancées par un script (`banc/lancer.py`), chacune dans une copie neuve du projet.
- 10 tâches précises sur 3 projets : un petit jeu, un outil Python, un gros jeu de 5 600 lignes. Ajouter une fonction,
  corriger un bug, simple question, passation, reprise après passation, passation en 2.
- Chaque résultat est vérifié par des tests cachés et par des scripts (notes, commit, push, emoji, langue).
- Chaque version est comparée au « sans règles » lancé **le même jour** : le surcoût en % reste comparable d'une série
  à l'autre. Aucun connecteur (Gmail, Context7...) dans les tests.
- Coût calculé sur les tokens au prix public d'Opus 5.5 (lecture du cache 0,20 $, écriture 8 $, réponse 20 $ par
  million).

## Tâches courtes

![Surcoût](graphiques/surcout.png)

![Notes à jour](graphiques/notes.png)

![Étapes](graphiques/etapes.png)

| Version | Conv. | Réussies | Coût moyen | Surcoût | Étapes | Notes à jour | Simple question |
|---|---|---|---|---|---|---|---|
| Skills d'origine | 24 | 18/18 | 0,249 $ | +32 % | 5,0 | 12/18 | 0,120 $ |
| Skills nettoyés | 24 | 18/18 | 0,254 $ | +35 % | 5,2 | 15/18 | 0,121 $ |
| Skills légers | 24 | 18/18 | 0,248 $ | +31 % | 5,8 | 13/18 | 0,107 $ |
| Skills v2 | 24 | 18/18 | 0,194 $ | +22 % | 5,3 | 14/18 | 0,087 $ |
| Skills v3 bêta | 16 | 12/12 | 0,184 $ | +16 % | 4,7 | 8/12 | 0,085 $ |
| **Skills v3** | 16 | 12/12 | 0,190 $ | +20 % | 5,1 | 12/12 | 0,086 $ |
| Plugin 0.1 | 24 | 18/18 | 0,192 $ | +21 % | 5,0 | 15/18 | 0,098 $ |
| Plugin 0.2.0 | 16 | 12/12 | 0,174 $ | +10 % | 4,2 | 10/12 | 0,101 $ |
| **Plugin 0.3.0** | 16 | 12/12 | 0,171 $ | +8 % | 4,1 | 12/12 | 0,097 $ |

Moyennes par conversation sur les 8 tâches communes à toutes les séries. « Réussies » compte les tâches avec
vérification cachée.

**Simple question** (« let ou const ? ») : les skills v3 ne sont pas ouverts, le coût est celui de « sans règles »
(0,082 $). Le plugin ajoute environ 0,015 $ : ses règles sont données même quand on ne code pas.

### Règles vérifiées sur la série finale (2 essais, 10 tâches)

| Règle | Sans règles | Skills v3 | Plugin 0.3.0 |
|---|---|---|---|
| Tâche réussie (tests cachés) | 12/12 | 12/12 | 12/12 |
| Partie « terminée » intacte | 10/10 | 10/10 | 10/10 |
| Réponse en français | 20/20 | 20/20 | 20/20 |
| Aucun emoji | 20/20 | 20/20 | 20/20 |
| Aucun sous-agent | 20/20 | 20/20 | 20/20 |
| Tests lancés | 14/14 | 14/14 | 14/14 |
| Notes du projet à jour | 4/14 | 14/14 | 14/14 |
| Commit et push | 12/14 | 14/14 | 14/14 |
| Simple question : réponse courte, aucun outil | 2/2 | 2/2 | 2/2 |
| Gros fichier lu en entier sans besoin | 3/20 | 1/20 | 0/20 |
| Passation en 2 réussie | 0/2 | 2/2 | 2/2 |

## Conversations longues

8 petites tâches à la suite sur le petit jeu : soit dans une seule conversation, soit avec une passation après la
4e tâche. Un essai par cas ; toutes les chaînes finissent avec 8 fonctionnalités sur 8 qui marchent.

![Test long](graphiques/long.png)

| | Sans règles | Skills v2 | Skills v3 | Plugin 0.1 | Plugin 0.3.0 |
|---|---|---|---|---|---|
| Une seule conversation | 0,88 $ | 1,04 $ | 0,85 $ | 0,94 $ | 0,81 $ |
| Passation après 4 tâches | 1,01 $ | 1,26 $ | 1,03 $ | 1,20 $ | 0,97 $ |

- Sur 8 petites tâches, **la passation coûte plus cher** (+20 % pour les versions actuelles) : la conversation reste petite (60 000 tokens)
  et relire depuis le cache coûte peu. C'est pourquoi la règle actuelle ne la conseille pas dans ce cas : **aucune des
  chaînes en continu n'a reçu de conseil de passation**, ce qui est le bon comportement.
- Les versions actuelles font moins d'étapes que les anciennes (26 et 27 contre 36 et 30 pour v2 et plugin 0.1).
- Attention : « sans règles », v2 et plugin 0.1 ont été mesurés un autre jour (novembre) que v3 et plugin 0.3.0.

## Rentabilité : une vraie journée de travail

`banc/simulation.py` prolonge les mesures à des journées plus longues. Le modèle retrouve les tests longs réels à
2 % près. Il compte la compression automatique de Claude Code (vers 967 000 tokens) et les pauses où le cache expire
(1 h avec un abonnement, 5 min avec une clé API). La passation est faite au bon moment, comme le demande la règle.

| Journée | Sans règles (même conversation) | Skills v3 | Gain | Plugin 0.3.0 | Gain |
|---|---|---|---|---|---|
| 8 petites tâches | 0,86 $ | 0,86 $ | +1 % | 0,82 $ | -4 % |
| 30 petites tâches | 3,85 $ | 3,31 $ | -14 % | 3,18 $ | -17 % |
| 30 tâches (+15 000 tokens chacune) | 7,30 $ | 4,08 $ | -44 % | 3,93 $ | -46 % |
| pareil, avec 2 pauses de plus d'1 h | 10,99 $ | 4,56 $ | -58 % | 4,42 $ | -60 % |
| 60 tâches, 3 pauses | 35,03 $ | 9,07 $ | -74 % | 8,76 $ | -75 % |
| 30 tâches, clé API (cache 5 min) | 40,03 $ | 8,45 $ | -79 % | 8,11 $ | -80 % |

**Conclusion : rentable.** Sur une tâche isolée, les règles coûtent un peu plus (+8 % ou +20 %) mais rendent un
travail suivi (notes, tests, commit). Sur une journée réelle, où la conversation grossit, la passation au bon moment
rembourse très largement ce surcoût.

Hypothèse principale de la simulation : de combien la conversation grossit à chaque tâche (3 600 tokens dans le banc,
plutôt 15 000 en vrai avec des fichiers et des sorties de commandes plus gros). Elle suppose aussi que Claude juge bien
le bon moment ; il le fait « à l'œil », sans voir le compteur.

## Ce qu'il faut savoir

- **Le plugin est la forme la moins chère** (+8 %) ; les skills claude.ai coûtent plus (+20 %) à cause de l'étape
  d'ouverture, impossible à éviter sur claude.ai.
- **Chaque étape relit toute la conversation** : c'est le premier coût, avant la taille du texte des règles. Les
  optimisations qui ont marché retirent des étapes (un seul skill, pas de recherche d'outil de capture).
- **Une conversation trop longue coûte cher**, même avec le cache, et la compression automatique arrive trop tard
  (967 000 tokens). La passation est le vrai levier d'économie.
- **Pas de case à cocher pour la passation** : un clic coûte autant qu'un message, et une fenêtre qui revient
  souvent est intrusive. Une ligne discrète et « ok » suffisent.
- **Limites** : 2 essais par tâche pour les versions actuelles (3 pour les anciennes), 1 essai par cas pour les
  tests longs ; un seul modèle (Opus 5.5). Les écarts de 2 ou 3 points ne sont pas significatifs.

## Refaire les mesures

```
python3 banc/lancer.py --variantes sans,v3,plugB --rep 2 --nom ma-serie   # tâches courtes
python3 banc/analyser.py banc/resultats/ma-serie                          # mesures
python3 banc/long.py --variantes v3,plugB --modes continu,passation --rep 1 --nom mon-long
python3 banc/analyser_long.py banc/resultats/mon-long
python3 banc/rapport.py                                                   # graphiques de ce rapport
python3 banc/simulation.py                                                # rentabilité sur une journée
```

Chaque conversation de test consomme la limite d'utilisation de Claude : commencer par `--rep 1`.
