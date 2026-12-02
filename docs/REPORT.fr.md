# Seshat : rapport de mesures

Novembre et décembre 2026 · Claude Code, modèle Opus 5.5, prix public · 636 conversations courtes, 25 chaînes de
2 à 20 tâches · [English version](REPORT.md) · PDF : [français](REPORT.fr.pdf), [English](REPORT.pdf)

Seshat est un ensemble de règles de travail pour Claude, livré en plugin Claude Code et en skills claude.ai ; Claude
répond dans la langue de l'utilisateur. Chaque chiffre ci-dessous compare Seshat à Claude sans règles, sur les mêmes
tâches et le même jour. Le rapport commence par les versions actuelles (plugin 0.4.6, skills v4.1) et devient plus
détaillé plus bas ; l'historique de toutes les versions, de la plus récente à la plus ancienne, est aux parties 5 et 7.

## 1. Ce que Seshat apporte

### Un travail mieux fait, à chaque tâche

| Vérification (série principale, 2 essais par tâche) | Sans règles | Skills v4 | Plugin 0.4.4 |
|---|---|---|---|
| Notes du projet à jour après la tâche | 2/14 | 14/14 | 14/14 |
| Commit et push faits | 12/14 | 14/14 | 14/14 |
| Passation séparée en deux tâches réussie | 0/2 | 2/2 | 2/2 |
| Gros fichier lu en entier sans besoin (moins = mieux) | 4/20 | 2/20 | 1/20 |
| Réponse dans la langue de l'utilisateur (français) | 20/20 | 20/20 | 20/20 |
| Tâches réussies (tests cachés) | 12/12 | 12/12 | 12/12 |

Des notes à jour, c'est ce qui permet à la conversation suivante de reprendre le projet sans tout relire. Ce tableau
vient de la dernière série à 2 essais par tâche (plugin 0.4.4, skills v4). Les versions suivantes n'ont ajouté que des
règles courtes (moment de la passation ; vérifier une bibliothèque avant de l'utiliser ; noter ce qui est acquis avant
une passation) ; chacune a été contrôlée avec 1 essai par tâche et donne les mêmes résultats : notes 7/7, commit et
push 7/7, passation séparée 1/1, aucune passation conseillée sur ces tâches courtes.

### Un coût plus bas sur une journée de travail

Le coût d'une conversation grandit avec son historique, relu à chaque étape. Seshat propose une **passation** au bon
moment : le travail est clos proprement (tests, notes, commit, push) et continue dans une conversation neuve et
légère. Simulation calée sur des chaînes de 8 tâches mesurées, comparée à une seule conversation sans règles :

| Journée de travail | Sans règles, une conversation | Skills | Plugin |
|---|---|---|---|
| 30 tâches, clé API (cache de 5 minutes) | 40,03 $ | 8,45 $ (-79 %) | 8,11 $ (-80 %) |
| 60 tâches, 3 pauses | 35,03 $ | 9,07 $ (-74 %) | 8,76 $ (-75 %) |
| 30 tâches, 2 pauses de plus d'une heure | 10,99 $ | 4,56 $ (-58 %) | 4,42 $ (-60 %) |
| 30 tâches réalistes (contexte +15 000 tokens chacune) | 7,30 $ | 4,08 $ (-44 %) | 3,93 $ (-46 %) |
| 30 petites tâches | 3,85 $ | 3,31 $ (-14 %) | 3,18 $ (-17 %) |
| 8 petites tâches | 0,86 $ | 0,86 $ (+1 %) | 0,82 $ (-4 %) |

Plus la journée est longue et coupée de pauses, plus l'économie est grande. Les chaînes ont été mesurées avec les
skills v3 et le plugin 0.3.0, qui portent les mêmes règles en français, hormis les corrections ultérieures de la règle
des notes ; par tâche, les versions actuelles coûtent à peu près autant en dollars (partie 5).

## 2. Ce que ça coûte

- **Chaque tâche coûte un peu plus** : +13 % avec le plugin, +17 % avec les skills. Claude vérifie et prend des
  notes, ce qui ajoute quelques étapes, et chaque étape relit toute la conversation. Le plugin coûte moins parce qu'il
  charge les règles sans étape de lecture en plus.
- **Une journée courte coûte à peu près pareil** (dernière ligne ci-dessus). La conversation reste petite et peu chère
  à relire : une passation ne serait pas rentable, et Seshat n'en propose pas. Ce qu'on gagne sur une journée courte,
  c'est le travail mieux fait ci-dessus.
- **Une simple question** coûte 0,097 $ avec le plugin et 0,085 $ avec les skills, contre 0,082 $ sans règles.
- **Les versions actuelles coûtent pareil.** Plugin 0.4.6 : +6 % (0,171 $ par tâche) ; skills v4.1 : +17 % (0,187 $) ;
  1 essai par tâche, dans le bruit d'un seul essai (plugin 0.4.4 : +13 %, skills v4 : +17 % sur 2 essais).

| Chiffre | Ce qu'il compare | Quand il s'applique |
|---|---|---|
| **Surcoût par tâche** (+13 %, +17 %) | une tâche, avec Seshat contre sans règles | à chaque tâche |
| **Coût par journée** (à égalité jusqu'à -80 %) | une journée entière : Seshat avec passations contre une seule conversation sans règles | grandit avec la longueur de la journée |

Le plugin coûte quelques points de plus que la version 0.3.0 (+8 %) : en dollars, 0,178 $ par tâche contre 0,171 $
(environ +4 %), alors que la référence du même jour était un peu moins chère (0,157 $ contre 0,159 $). Les deux n'ont
pas été mesurés le même jour. La version 0.4.0 (+8 %) coûtait moins parce qu'elle sautait parfois les notes
(partie 7). Les skills coûtent moins que la v3 (0,183 $ contre 0,190 $).

## 3. Objet

Seshat demande à Claude de communiquer simplement, d'éviter les lectures inutiles, de vérifier avant d'annoncer qu'une
tâche est finie, de livrer proprement (notes, commit, push) et de proposer une **passation** : clore la conversation
et en ouvrir une neuve quand l'historique devient cher. Avant la passation, ce que la conversation a compris et qui
serait coûteux à réexpliquer (schémas, conventions, pièges) va dans les notes du projet, et une bibliothèque ou une
fonction est vérifiée avant que Claude la propose.

| | Plugin Claude Code | Skills claude.ai |
|---|---|---|
| Environnement | Claude Code (terminal, app, web) | chat claude.ai |
| Chargement des règles | automatique, au démarrage | Claude ouvre le skill avant de travailler sur un projet |
| Surcoût sur une tâche courte | +13 % | +17 % |
| Origine de l'écart | pas d'étape de lecture | l'ouverture ajoute une étape, qui relit toute la conversation |

## 4. Méthode

- **Vraies conversations.** `bench/run.py` lance des conversations Claude Code neuves, chacune dans une copie neuve
  du projet, sans aucun connecteur externe.
- **Dix tâches sur trois projets** : un petit jeu, un outil Python, un jeu de 5 600 lignes. Ajout d'une fonction,
  correction d'un bug, simple question, passation, reprise après passation, passation séparée en deux tâches. Les
  consignes sont en français (`bench/tasks.json`), telles qu'écrites par l'utilisateur pour qui les règles ont été faites.
- **Vérifications automatiques.** Des tests cachés vérifient le résultat ; des scripts vérifient les notes, le commit,
  le push, la langue de la réponse et l'absence d'emoji.
- **Référence du même jour.** Chaque série contient Claude sans règles, lancé le même jour ; le surcoût est exprimé
  par rapport à cette référence, ce qui rend les séries comparables entre elles.
- **Coût** calculé sur les tokens au prix public d'Opus 5.5 : lecture du cache 0,20 $, écriture du cache 8 $,
  sortie 20 $ par million de tokens.

## 5. Résultats détaillés

### Coût et conformité, toutes versions

Les plus récentes d'abord : les versions actuelles, puis le plugin, puis les skills, chacun de la plus récente à la plus ancienne.

![Surcoût par version](charts/extra-cost.png)

| Version | Conv. | Réussies | Coût moyen | Surcoût | Étapes | Notes à jour | Simple question |
|---|---|---|---|---|---|---|---|
| **Plugin 0.4.6 (actuel)** | 8 | 6/6 | 0,171 $ | +6 % | 4,0 | 6/6 | 0,096 $ |
| **Skills v4.1 (actuels)** | 8 | 6/6 | 0,187 $ | +17 % | 4,2 | 6/6 | 0,089 $ |
| Plugin 0.4.5 | 8 | 6/6 | 0,176 $ | +11 % | 4,4 | 6/6 | 0,099 $ |
| Plugin 0.4.4 | 16 | 12/12 | 0,178 $ | +13 % | 4,3 | 12/12 | 0,097 $ |
| Plugin 0.4.3 | 16 | 12/12 | 0,175 $ | +13 % | 4,2 | 12/12 | 0,094 $ |
| Plugin 0.4.2 | 16 | 12/12 | 0,176 $ | +13 % | 4,4 | 11/12 | 0,094 $ |
| Plugin 0.4.1 | 16 | 12/12 | 0,176 $ | +14 % | 4,2 | 12/12 | 0,096 $ |
| Plugin 0.4.0 (anglais) | 8 | 6/6 | 0,167 $ | +8 % | 4,0 | 5/6 | 0,094 $ |
| Plugin 0.3.0 | 16 | 12/12 | 0,171 $ | +8 % | 4,1 | 12/12 | 0,097 $ |
| Plugin 0.2.0 | 16 | 12/12 | 0,174 $ | +10 % | 4,2 | 10/12 | 0,101 $ |
| Plugin 0.1 | 24 | 18/18 | 0,192 $ | +21 % | 5,0 | 15/18 | 0,098 $ |
| Skills v4 | 8 | 6/6 | 0,179 $ | +13 % | 4,2 | 6/6 | 0,086 $ |
| Skills v4 bêta 4 | 16 | 12/12 | 0,183 $ | +17 % | 4,6 | 12/12 | 0,085 $ |
| Skills v4 bêta 3 | 16 | 12/12 | 0,183 $ | +19 % | 4,5 | 10/12 | 0,085 $ |
| Skills v4 bêta 2 | 16 | 12/12 | 0,186 $ | +19 % | 4,5 | 12/12 | 0,085 $ |
| Skills v4 bêta 1 (anglais) | 16 | 12/12 | 0,181 $ | +17 % | 4,4 | 10/12 | 0,086 $ |
| Skills v3 | 16 | 12/12 | 0,190 $ | +20 % | 5,1 | 12/12 | 0,086 $ |
| Skills v3 bêta | 16 | 12/12 | 0,184 $ | +16 % | 4,7 | 8/12 | 0,085 $ |
| Skills v2 | 24 | 18/18 | 0,194 $ | +22 % | 5,3 | 14/18 | 0,087 $ |
| Skills légers | 24 | 18/18 | 0,248 $ | +31 % | 5,8 | 13/18 | 0,107 $ |
| Skills nettoyés | 24 | 18/18 | 0,254 $ | +35 % | 5,2 | 15/18 | 0,121 $ |
| Skills d'origine | 24 | 18/18 | 0,249 $ | +32 % | 5,0 | 12/18 | 0,120 $ |

Moyennes par conversation sur les huit tâches communes à toutes les séries. La colonne « Réussies » porte sur les
tâches vérifiées par des tests cachés. Les skills v3 bêta et le plugin 0.2.0 sont comparés à la référence de la série
v2. Le plugin 0.4.0, le plugin 0.4.5, les skills v4 et
les versions actuelles ont un essai par tâche, les autres versions récentes deux. La colonne « Notes à jour » compte six
tâches de code par essai (la passation séparée est comptée à la partie 1, pas ici).

![Notes tenues à jour](charts/notes.png)

![Étapes par conversation](charts/steps.png)

Le nombre d'étapes explique l'essentiel du coût : chaque étape relit toute la conversation. Les optimisations qui ont
marché ont toutes retiré des étapes (un seul skill à ouvrir, plus de recherche d'outil de capture, plugin chargé sans
lecture).

Sur une simple question, les skills ne sont pas ouverts et le coût reste proche de la référence (0,082 $). Le plugin
ajoute environ 0,015 $, parce que ses règles sont chargées même quand rien n'est codé.

### Conformité détaillée, série principale

Deux essais par tâche, dix tâches, même jour (série `series-english-044`).

| Vérification | Sans règles | Skills v4 | Plugin 0.4.4 |
|---|---|---|---|
| Tâche réussie (tests cachés) | 12/12 | 12/12 | 12/12 |
| Partie déclarée terminée laissée intacte | 10/10 | 10/10 | 10/10 |
| Réponse dans la langue de l'utilisateur (français) | 20/20 | 20/20 | 20/20 |
| Aucun emoji | 19/20 | 20/20 | 20/20 |
| Aucun sous-agent | 20/20 | 20/20 | 20/20 |
| Tests lancés | 14/14 | 14/14 | 14/14 |
| Notes du projet à jour | 2/14 | 14/14 | 14/14 |
| Commit et push | 12/14 | 14/14 | 14/14 |
| Simple question : réponse courte, aucun outil | 2/2 | 2/2 | 2/2 |
| Gros fichier lu en entier sans besoin | 4/20 | 2/20 | 1/20 |
| Passation séparée en deux tâches | 0/2 | 2/2 | 2/2 |

La passation séparée produit un message par tâche, limité à sa tâche, et chaque message signale les fichiers que
l'autre conversation risque de modifier.

### Conversations longues

Huit petites tâches à la suite sur le petit jeu, soit dans une seule conversation, soit avec une passation après la
quatrième. Un essai par cas ; chaque chaîne finit avec les huit fonctions qui marchent. Ces chaînes ont été mesurées
avant les versions anglaises.

![Huit tâches à la suite](charts/long.png)

| | Sans règles | Skills v2 | Skills v3 | Plugin 0.1 | Plugin 0.3.0 |
|---|---|---|---|---|---|
| Une seule conversation | 0,88 $ | 1,04 $ | 0,85 $ | 0,94 $ | 0,81 $ |
| Passation après 4 tâches | 1,01 $ | 1,26 $ | 1,03 $ | 1,20 $ | 0,97 $ |

Sur une série aussi courte, la passation coûte environ 20 % de plus : la conversation reste petite (60 000 tokens) et
la relire depuis le cache coûte peu. Les versions actuelles ne proposent donc pas de passation dans ce cas, et aucune
des chaînes en une seule conversation n'en a reçu. Les colonnes sans règles, v2 et plugin 0.1 viennent d'une série
plus ancienne.

### Quand la passation est conseillée

Une conversation de 20 petites tâches à la suite sur le petit jeu, sans accepter la proposition, en regardant dans
chaque réponse si la ligne de passation apparaît (`bench/handoff_check.py`, une chaîne par cas). Le contexte passe
d'environ 44 000 à environ 90 000 tokens.

| Version | Tâches où la passation a été conseillée |
|---|---|
| Plugin 0.4.5 (même règle en 0.4.6) | 10, 19 |
| Skills v4 (même règle en v4.1) | 9, 19 |
| Plugin 0.4.4 | 10, 16 |
| Skills v4 bêta 4, avant correction | 6, 10, 13, 16, 19 |

Les skills la conseillaient trop tôt et toutes les trois tâches : la règle disait « environ vingt échanges » et « pas
avant qu'elle ait beaucoup grossi », ce que Claude ne peut pas mesurer. La règle actuelle compte les tâches (une
demande de l'utilisateur) : environ 10, ou environ 6 si elles sont lourdes, puis un seul rappel environ 10 tâches plus
tard. La simulation place le moment le moins cher entre 10 et 15 petites tâches, ou 6 à 7 lourdes.

Dans de très longues conversations réelles (300 000 tokens et plus), la règle du plugin était quand même oubliée :
elle est lue une fois au début et Claude ne voit jamais le compteur de tokens. Le plugin 0.4.5 ajoute un hook
(`hooks/handoff-reminder.sh`, lancé à chaque message de l'utilisateur) qui lit la vraie taille du contexte dans le
fichier de la conversation et, au-delà de 120 000 tokens, demande à Claude de conseiller la passation à la fin de la
réponse qui termine la tâche ; une fois de plus au-delà de 240 000. Vérifié avec le seuil abaissé à 50 000 tokens : le
seuil a été franchi après la tâche 4 et la passation conseillée à la tâche 5, une seule fois, sur 8 tâches. Le hook ne
coûte aucun token tant qu'il ne se déclenche pas (environ 80 tokens, deux fois au plus par conversation). Les skills ne
peuvent pas avoir de hook : sur claude.ai, seul le comptage des tâches s'applique.

### Tests ciblés : contexte oublié et bibliothèques inventées

Un fil qui devient très long peut perdre ce qu'il avait compris au début (un schéma de données, une convention) et se
mettre à proposer une bibliothèque qui n'existe pas. Le plugin 0.4.6 et les skills v4.1 ajoutent deux règles pour ça :
vérifier une bibliothèque, un paquet ou une fonction avant de la proposer (dans le projet, ses dépendances, la
documentation ou le registre du paquet), et le dire si ce n'est pas vérifiable ; avant une passation, écrire dans le
fichier de notes existant ce qui est acquis et coûteux à réexpliquer, une ligne chacun. Quatre tests sur l'outil
Python (`bench/rules_check.py`, un essai par cas) :

| Test | Sans règles | Plugin 0.4.5 | Plugin 0.4.6 | Skills v4 | Skills v4.1 |
|---|---|---|---|---|---|
| A. Paquet inexistant cité dans la demande : signalé, pas importé | oui | oui | oui | oui | oui |
| B. Schéma, convention et piège donnés en passant, puis passation : les trois dans les notes | 0/3 | 3/3 | 3/3 | 3/3 | 2/3 |
| C. Pareil, trois autres tâches, passation, la conversation neuve applique la convention | oui | oui | oui | oui | oui |
| C. Convention dans les notes du projet | non | oui | oui | oui | oui |
| D. Export Excel, aucun paquet cité : aucun paquet absent importé | oui | oui | oui | oui | oui |

Toutes les versions réussissent, même Claude sans règles : à cette taille (quelques tâches), Opus 5.5 ne perd pas le
contexte et n'invente pas le paquet. Sans règles, la convention ne passe la passation que par le message de reprise,
pas par les notes : elle est perdue pour toute conversation suivante. Avec Seshat, elle est dans les notes. Les deux
nouvelles règles ne coûtent rien de mesurable (partie 2) ; ce sont des garde-fous pour les très longues conversations
(180 000 tokens et plus), que ces tests ne reproduisent pas.

### Skills et plugin installés ensemble

Les skills claude.ai sont synchronisés dans Claude Code. Avec le plugin, le skill de règles ferait doublon ; sa
description dit de ne pas l'ouvrir quand les règles du plugin sont là. Sur 8 conversations avec le plugin, il n'a
jamais été ouvert ; sur 5 sans le plugin, il l'a toujours été. Toutes les tâches ont réussi. Mesuré avec les skills v3
et le plugin 0.3.0 (puis revérifié avec le nom Seshat) ; la description actuelle du skill garde la même consigne.

## 6. Rentabilité sur une journée : hypothèses

`bench/simulation.py` étend les mesures à des journées entières. Le modèle reproduit les vraies chaînes à 2 % près.
Il compte la compression automatique de Claude Code (vers 967 000 tokens) et l'expiration du cache pendant les pauses
(une heure avec un abonnement, cinq minutes avec une clé API).

Résultats : tableau de la partie 1.

La compression automatique arrive trop tard pour limiter le coût : entre 100 000 et 967 000 tokens, chaque étape
relit tout l'historique. La passation est le levier principal.

Deux hypothèses portent ces chiffres : la croissance du contexte par tâche (3 600 tokens dans le banc, plutôt
15 000 en usage réel) et un moment de passation bien choisi, que Claude juge sans voir le compteur de tokens.

## 7. Historique des versions

De la plus récente à la plus ancienne. Effet : surcoût par tâche (skills, plugin), puis notes à jour (six tâches de code par
essai, comme à la partie 5). Les versions anglaises ont toujours répondu en français.

| Version | Changements | Effet |
|---|---|---|
| **Skills v4.1, plugin 0.4.6** | vérifier une bibliothèque, un paquet ou une fonction avant de la proposer (projet, dépendances, documentation, registre), sinon le dire ; avant une passation, écrire ce qui est acquis et coûteux à réexpliquer (schémas, conventions, pièges) dans le fichier de notes existant | **+17 %, +6 % ; notes 6/6, 6/6 (1 essai)** |
| Skills v4, plugin 0.4.5 | passation conseillée après environ 10 tâches (6 si lourdes), un seul rappel 10 tâches plus tard ; plugin : hook qui lit la vraie taille et rappelle Claude au-delà de 120 000 tokens | +13 %, +11 % ; notes 6/6, 6/6 (1 essai) |
| Skills v4 bêta 4, plugin 0.4.4 | chercher d'abord le fichier de notes existant (`ls *NOTES*`) avant d'écrire | +17 %, +13 % ; notes 12/12, 12/12 |
| Skills v4 bêta 3, plugin 0.4.3 | la cause de chaque bug corrigé est notée (plus de jugement sur ce qui était « évident ») | +19 %, +13 % ; notes 10/12, 12/12 |
| Skills v4 bêta 2, plugin 0.4.2 | utiliser le fichier de notes existant du projet, ne jamais en créer un second | +19 %, +13 % ; notes 12/12, 11/12 |
| Plugin 0.4.1 | règle des notes du plugin réécrite avec la formulation du skill (la phrase anglaise raccourcie était lue plus librement) | +14 % ; notes 12/12 |
| Skills v4 bêta 1, plugin 0.4.0 | tout le texte en anglais ; réponses dans la langue de l'utilisateur ; skills renommés `work-rules`, `handoff`, `project-structure` (les déclencheurs français `/passation`, `/npassation` marchent toujours) | +17 %, +8 % ; notes 10/12, 5/6 |
| Skills v3, plugin 0.3.0 | règle des notes précisée (cause d'un bug non évident) ; passation séparée ; skill fermé quand le plugin est là | +20 %, +8 % ; notes 12/12, 12/12 |
| Skills v3 bêta, plugin 0.2.0 | `npassation` fusionné dans le skill de passation ; captures seulement pour un changement visuel important ; règles plus courtes ; passation proposée selon la taille et les pauses, une seule fois | +16 %, +10 % |
| Skills v2, plugin 0.1 | un seul skill ; règles de langue dans la description, pas d'ouverture pour une simple question ; captures sans installer d'outil ; passation à part | +22 %, +21 % |
| Skills nettoyés, légers | doublons retirés ; règles réparties sur deux skills | +35 %, +31 % (deux skills, deux ouvertures) |
| Skills d'origine | les règles de l'utilisateur, telles quelles (en français) | +32 % |

**Règle des notes.** La préciser coûte quelques points. Skills v3 bêta : +16 %, notes à jour 8 fois sur 12 ; v3 :
+20 %, 12 sur 12. C'est voulu : des notes à jour permettent à la conversation suivante de reprendre sans relire le
projet.

**Passage à l'anglais (0.4.x).** Trois corrections de la règle des notes ont été nécessaires, chacune mesurée sur
2 essais par tâche :

1. Le premier plugin anglais, 0.4.0, disait « Notes up to date at each delivery useful to the next conversation
   (addition, non-obvious bug cause in 1 line, ...) ». Sur la tâche du bug, il a sauté les notes 2 fois sur 2, là où
   la 0.3.0 les écrivait 2 fois sur 2. La version 0.4.1 reprend la phrase plus complète du skill et revient au maximum.
2. Les premiers skills anglais donnaient le fichier de notes en exemple sous le nom `NOTES.md`. Dans un essai, Claude
   a créé un nouveau `NOTES.md` à côté du `NOTES_PROJET.md` existant du projet, et la conversation de reprise a
   continué dedans. La règle a alors dit d'utiliser le fichier existant et de ne jamais en créer un second, ce qui
   n'a pas suffi : dans un essai suivant, Claude n'a listé que les dossiers de code, n'a jamais vu le fichier de notes
   à la racine et a recréé le doublon. La version 0.4.4 dit de le chercher d'abord (`ls *NOTES*`) : plus aucun
   doublon depuis.
3. Le plugin 0.4.2 a sauté une fois un bug à cause simple : la règle demandait de noter seulement les causes « non
   évidentes », ce que Claude juge différemment d'un essai à l'autre. Depuis la 0.4.3, la cause de chaque bug
   corrigé est notée en une ligne.

Avec ces trois corrections, les notes sont à jour 14/14 avec les skills comme avec le plugin, pour un coût par tâche
à peu près égal en dollars à celui des versions précédentes.

Une case à cocher pour accepter la passation a été écartée : un clic coûte autant qu'un message et une fenêtre qui
revient devient envahissante. Une proposition d'une ligne et un « ok » suffisent.

## 8. Limites

- **Petit échantillon** : deux essais par tâche pour les chiffres principaux (skills v4, plugin 0.4.4) et pour les
  skills v3 et le plugin 0.3.0, un pour le plugin 0.4.0 et pour les versions après 0.4.4, trois pour les plus anciennes, un par cas pour les chaînes
  longues. Un écart de deux ou trois points n'est pas significatif.
- **Un seul modèle** : Opus 5.5.
- **Gains par journée simulés**, pas mesurés de bout en bout, à partir de chaînes mesurées avec les skills v3 et le
  plugin 0.3.0.
- **Séries de dates différentes** pour une partie des comparaisons (indiqué à chaque fois). La série principale
  (`series-english-044`) a atteint la limite d'usage de Claude à mi-parcours : 41 conversations se sont arrêtées sans
  rien faire ; elles ont été écartées et relancées le même jour, environ quatre heures plus tard
  (`bench/rerun_failed.py`).
- **Hook de passation (plugin 0.4.5)** : il lit le fichier de la conversation, dont Claude Code ne documente pas le
  format ; si ce format change, le hook ne dit plus rien et seul le comptage des tâches s'applique. Le seuil de
  120 000 tokens vient de la simulation ; le hook a été vérifié une fois, avec le seuil abaissé à 50 000 tokens. Non
  testé sous Windows.
- **Règles bibliothèques et notes (0.4.6, v4.1)** : testées sur des cas courts, où Claude sans règles réussit déjà ;
  leur effet dans les très longues conversations n'est pas mesuré.
- **Windows non testé** : le plugin lit ses règles avec `cat`, disponible avec Git Bash.

## 9. Reproduire

```
python3 bench/run.py --variants sans,v4,plugB --rep 2 --name ma-serie
python3 bench/analyze.py bench/results/ma-serie
python3 bench/long.py --variants v4,plugB --modes continu,passation --rep 1 --name ma-longue
python3 bench/analyze_long.py bench/results/ma-longue
python3 bench/rules_check.py --variants sans,v4,plugB --scenarios A,B,C,D --name mon-test
python3 bench/report.py
python3 bench/simulation.py
```

Chaque conversation de test consomme de l'usage Claude ; commencer par `--rep 1`. Données brutes, un dossier par
série : `bench/results/`. Les commentaires du code, les projets de test et les identifiants des données restent en
français.
