# Seshat : rapport de mesures

Novembre 2026 · Claude Code, modèle Opus 5.5, prix public · 295 conversations courtes, 10 chaînes de 8 tâches.
Version anglaise : [RAPPORT.md](RAPPORT.md).
Projet anciennement nommé econome.

## Résumé

Seshat est un ensemble de règles de travail pour Claude, livré sous forme de plugin Claude Code et de skills
claude.ai. Claude répond dans la langue de l'utilisateur. Les chiffres ci-dessous ont été mesurés avec les versions
françaises (plugin 0.3.0, skills v3) ; les versions anglaises (plugin 0.4.0, skills v4) portent les mêmes règles et
restent à mesurer. Ce rapport compare toutes ses versions à Claude sans règles, sur les mêmes tâches et le même jour.

Trois résultats principaux :

1. **Les règles sont suivies systématiquement.** Avec les versions actuelles, les notes du projet sont à jour après
   14 tâches sur 14, contre 4 sur 14 sans règles ; commit et push sont faits 14 fois sur 14, contre 12. Aucune tâche
   n'échoue, dans aucune version.
2. **Le surcoût sur une tâche courte est passé de 32 % à 8 % pour le plugin** (0.3.0) et à 20 % pour les skills
   (v3). Le plugin coûte moins car il charge les règles sans étape de lecture en plus.
3. **Le surcoût n'est remboursé que lorsque la conversation devient longue.** Les règles (vérifications, notes,
   commits) coûtent un peu à chaque tâche ; la passation ne fait économiser que lorsque l'historique a grossi.
   Simulation calée sur les mesures (skills v3 / plugin 0.3.0, contre une seule conversation sans règles) :

   | Journée | Résultat |
   |---|---|
   | 8 petites tâches | à peu près pareil : +1 % / -4 % ; aucune passation proposée, à raison |
   | 30 petites tâches | -14 % / -17 % |
   | 30 tâches réalistes (contexte +15 000 tokens chacune) | -44 % / -46 % |
   | idem, avec 2 pauses de plus d'une heure | -58 % / -60 % |
   | 60 tâches, 3 pauses | -74 % / -75 % |

## Lire les chiffres

Deux sortes de chiffres apparaissent dans ce rapport ; elles répondent à des questions différentes.

| Chiffre | Ce qu'il mesure | Quand il s'applique |
|---|---|---|
| **Surcoût** (+8 % plugin, +20 % skills) | une tâche, avec Seshat contre sans règles, même jour | à chaque tâche : vérifications, notes et commits ajoutent quelques étapes |
| **Économie sur une journée** (à peu près pareil à -75 %) | une journée simulée entière : Seshat avec passations contre une seule conversation sans règles | seulement quand la conversation a grossi : l'économie vient de la passation |

En bref : sur une session courte, Seshat coûte à peu près pareil ou un peu plus, pour un travail mieux fait (notes,
commits, tests). Sur une session longue, il coûte moins. Seshat ne propose la passation que lorsque la conversation est
grosse : il ne la propose donc pas quand elle ne serait pas rentable.

## Objet

Seshat demande à Claude de communiquer simplement, de limiter les lectures inutiles, de vérifier avant d'annoncer
qu'une tâche est finie, de livrer proprement (notes, commit, push) et de proposer une **passation** : clore la
conversation et en ouvrir une neuve quand l'historique devient coûteux.

| | Plugin Claude Code | Skills claude.ai |
|---|---|---|
| Environnement | Claude Code (terminal, application, web) | chat claude.ai |
| Chargement des règles | automatique, au démarrage | Claude ouvre le skill avant de travailler sur un projet |
| Surcoût sur une tâche courte | +8 % | +20 % |
| Origine de l'écart | aucune étape de lecture | l'ouverture ajoute une étape, qui relit toute la conversation |

## Méthode

- **Conversations réelles.** `banc/lancer.py` lance des conversations Claude Code neuves, chacune dans une copie
  neuve du projet, sans connecteur externe.
- **Dix tâches sur trois projets** : un petit jeu, un outil Python, un jeu de 5 600 lignes. Ajout de fonction,
  correction de bug, simple question, passation, reprise après passation, passation en deux tâches.
- **Vérification automatique.** Des tests cachés contrôlent le résultat ; des scripts contrôlent les notes, le commit,
  le push, la langue et l'absence d'emoji.
- **Référence du même jour.** Chaque série inclut Claude sans règles, lancé le même jour ; le surcoût est exprimé
  par rapport à cette référence, ce qui rend les séries comparables entre elles.
- **Coût** calculé sur les tokens au prix public d'Opus 5.5 : lecture du cache 0,20 $, écriture 8 $, réponse 20 $
  par million de tokens.

## Résultats

### Coût et conformité, toutes versions

![Surcoût par version](graphiques/surcout.png)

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

Moyennes par conversation sur les huit tâches communes à toutes les séries. La colonne « Réussies » porte sur les
tâches vérifiées par tests cachés. Les skills v3 bêta et le plugin 0.2.0 sont comparés à la référence de la série v2.

![Notes à jour](graphiques/notes.png)

![Étapes par conversation](graphiques/etapes.png)

Le nombre d'étapes explique l'essentiel du coût : chaque étape relit l'ensemble de la conversation. Les optimisations
efficaces ont toutes retiré des étapes (un seul skill à ouvrir, plus de recherche d'outil de capture, plugin chargé
sans lecture).

Sur une simple question, les skills v3 ne sont pas ouverts et le coût rejoint celui de la référence (0,082 $). Le
plugin ajoute environ 0,015 $, car ses règles sont chargées même quand rien n'est codé.

### Conformité détaillée, série finale

Deux essais par tâche, dix tâches, même jour.

| Contrôle | Sans règles | Skills v3 | Plugin 0.3.0 |
|---|---|---|---|
| Tâche réussie (tests cachés) | 12/12 | 12/12 | 12/12 |
| Partie déclarée terminée laissée intacte | 10/10 | 10/10 | 10/10 |
| Réponse dans la langue de l'utilisateur (français) | 20/20 | 20/20 | 20/20 |
| Aucun emoji | 20/20 | 20/20 | 20/20 |
| Aucun sous-agent | 20/20 | 20/20 | 20/20 |
| Tests lancés | 14/14 | 14/14 | 14/14 |
| Notes du projet à jour | 4/14 | 14/14 | 14/14 |
| Commit et push | 12/14 | 14/14 | 14/14 |
| Simple question : réponse courte, sans outil | 2/2 | 2/2 | 2/2 |
| Gros fichier lu en entier sans nécessité | 3/20 | 1/20 | 0/20 |
| Passation en deux tâches réussie | 0/2 | 2/2 | 2/2 |

La passation en deux tâches produit un message par tâche, limité à sa tâche, et chaque message signale les fichiers
que l'autre conversation risque de modifier.

### Conversations longues

Huit petites tâches à la suite sur le petit jeu, soit dans une seule conversation, soit avec une passation après la
quatrième. Un essai par cas ; chaque chaîne se termine avec les huit fonctionnalités opérationnelles.

![Huit tâches à la suite](graphiques/long.png)

| | Sans règles | Skills v2 | Skills v3 | Plugin 0.1 | Plugin 0.3.0 |
|---|---|---|---|---|---|
| Une seule conversation | 0,88 $ | 1,04 $ | 0,85 $ | 0,94 $ | 0,81 $ |
| Passation après 4 tâches | 1,01 $ | 1,26 $ | 1,03 $ | 1,20 $ | 0,97 $ |

Sur une série aussi courte, la passation coûte environ 20 % de plus : la conversation reste petite (60 000 tokens) et
sa relecture depuis le cache est bon marché. Les versions actuelles ne proposent donc pas de passation dans ce cas,
et aucune des chaînes continues n'en a reçu. Les colonnes sans règles, v2 et plugin 0.1 proviennent d'une série plus
ancienne.

### Skills et plugin installés ensemble

Les skills claude.ai sont synchronisés dans Claude Code. Avec le plugin, le skill de règles ferait double emploi ; sa
description indique de ne pas l'ouvrir lorsque les règles du plugin sont présentes. Sur 8 conversations avec le
plugin, il n'a jamais été ouvert ; sur 5 sans le plugin, il l'a toujours été. Toutes les tâches ont réussi.

## Rentabilité sur une journée

`banc/simulation.py` prolonge les mesures à des journées complètes. Le modèle reproduit les chaînes réelles à 2 % près.
Il intègre la compression automatique de Claude Code (vers 967 000 tokens) et l'expiration du cache pendant les
pauses (une heure avec un abonnement, cinq minutes avec une clé API).

| Journée | Sans règles, une conversation | Skills v3 | Écart | Plugin 0.3.0 | Écart |
|---|---|---|---|---|---|
| 8 petites tâches | 0,86 $ | 0,86 $ | +1 % | 0,82 $ | -4 % |
| 30 petites tâches | 3,85 $ | 3,31 $ | -14 % | 3,18 $ | -17 % |
| 30 tâches, +15 000 tokens chacune | 7,30 $ | 4,08 $ | -44 % | 3,93 $ | -46 % |
| idem, 2 pauses de plus d'une heure | 10,99 $ | 4,56 $ | -58 % | 4,42 $ | -60 % |
| 60 tâches, 3 pauses | 35,03 $ | 9,07 $ | -74 % | 8,76 $ | -75 % |
| 30 tâches, clé API (cache de 5 min) | 40,03 $ | 8,45 $ | -79 % | 8,11 $ | -80 % |

La compression automatique intervient trop tard pour limiter le coût : entre 100 000 et 967 000 tokens, chaque étape
relit l'historique complet. La passation est le levier principal.

Deux hypothèses portent ces chiffres : la croissance du contexte à chaque tâche (3 600 tokens dans le banc, plutôt
15 000 en usage réel) et un choix juste du moment de la passation, que Claude fait sans voir le compteur de tokens.

## Historique des versions

| Version | Changements | Effet |
|---|---|---|
| Skills d'origine | règles de l'utilisateur, telles quelles | +32 % |
| Skills nettoyés, légers | doublons retirés ; règles réparties sur deux skills | +35 %, +31 % ; deux skills impliquent deux ouvertures |
| Skills v2, plugin 0.1 | un seul skill ; règles de langue dans la description, sans ouverture pour une simple question ; captures sans installation d'outil ; passation séparée | +22 %, +21 % |
| Skills v3 bêta, plugin 0.2.0 | `npassation` intégré à `passation` ; captures réservées aux changements visuels importants ; règles raccourcies ; passation proposée selon la taille et les pauses, une seule fois | +16 %, +10 % |
| **Skills v3, plugin 0.3.0** | règle des notes précisée (cause d'un bug non évident) ; passation en deux tâches ; skill fermé quand le plugin est présent | **+20 %, +8 %** ; notes à jour 14/14 |
| Skills v4, plugin 0.4.0 | tout le texte en anglais ; réponses dans la langue de l'utilisateur ; skills renommés `work-rules`, `handoff`, `project-structure` (`/passation` et `/npassation` marchent toujours) | à mesurer (courte série prévue) |

La précision de la règle des notes coûte environ quatre points sur les skills (v3 bêta : +16 %, notes à jour 8 fois
sur 12 ; v3 : +20 %, 12 sur 12). Ce choix est volontaire : des notes à jour permettent à la conversation suivante de
reprendre sans relire le projet.

Une case à cocher pour accepter la passation a été écartée : un clic coûte autant qu'un message et une fenêtre
répétée devient intrusive. Une ligne de proposition et un « ok » suffisent.

## Limites

- **Échantillon réduit** : deux essais par tâche pour les versions actuelles, trois pour les anciennes, un par cas
  pour les chaînes longues. Un écart de deux ou trois points n'est pas significatif.
- **Un seul modèle** : Opus 5.5.
- **Gains journaliers simulés**, non mesurés de bout en bout.
- **Séries de dates différentes** pour une partie des comparaisons (indiqué à chaque fois).
- **Windows non testé** : le plugin lit ses règles avec `cat`, disponible via Git Bash.

## Reproduire

```
python3 banc/lancer.py --variantes sans,v4,plugB --rep 2 --nom ma-serie
python3 banc/analyser.py banc/resultats/ma-serie
python3 banc/long.py --variantes v4,plugB --modes continu,passation --rep 1 --nom mon-long
python3 banc/analyser_long.py banc/resultats/mon-long
python3 banc/rapport.py
python3 banc/simulation.py
```

Chaque conversation de test consomme de l'usage Claude ; commencer par `--rep 1`. Données brutes :
`banc/resultats/` et `resultats/`.
