# econome

Plugin Claude Code **en français** pour coder avec l'IA sans perdre le fil ni gaspiller de tokens.
Pensé pour les débutants : il donne à Claude des règles de travail claires, et il les mesure.

## Ce que fait le plugin

Au démarrage de chaque conversation, il donne à Claude des règles courtes (environ 900 tokens), sans étape de lecture en plus :

- **Parler** : français simple, réponses courtes, jamais d'emoji, pas de questions inutiles.
- **Économiser** : chercher dans les gros fichiers au lieu de tout lire, pas de sous-agents, captures seulement si utiles.
- **Avant de coder** : lire `CLAUDE.md`, respecter les parties « terminées », noter les décisions dans les notes du projet.
- **Vérifier avant de dire « fini »** : lancer les tests, trouver la vraie cause d'un bug, dire honnêtement ce qui n'est pas testé.
- **Livrer** : commit + push, jamais de force-push.

Et en plus :

- `/passation` : finit proprement (tests, notes, commit) et prépare la conversation suivante.
- `/npassation` : pareil, mais donne un prompt à coller dans une conversation toute neuve.
- « passation en 2 » : une seule fin propre, puis un message par tâche pour séparer deux travaux.
- skill `architecture-projet` : comment ranger un projet pour qu'une nouvelle conversation s'y retrouve en lisant peu.

## Installer

Dans Claude Code :

```
/plugin marketplace add 0Aqua/econome
/plugin install econome@econome
```

Les règles sont dans `plugins/econome/regles/regles.md` : un seul fichier, facile à lire et à modifier.

Une fois par ordinateur : le plugin reste ensuite actif dans toutes les conversations. Pour les sessions cloud
(claude.ai/code), qui démarrent sur une machine neuve, déclarer le plugin dans le `.claude/settings.json` du projet :

```json
{
  "extraKnownMarketplaces": { "econome": { "source": { "source": "github", "repo": "0Aqua/econome" } } },
  "enabledPlugins": { "econome@econome": true }
}
```

Skills claude.ai et plugin en même temps : pas de souci, le skill `regles-de-travail` reste fermé quand le plugin a
déjà donné les règles (vérifié).

Vous utilisez Claude sur claude.ai (pas Claude Code) ? Le dossier `skills-claude-ai/v3/` contient les mêmes règles en skills
à importer dans les réglages de Claude.

## Les chiffres (mesurés, pas estimés)

Banc de test dans `banc/` : conversations neuves de Claude Code (modèle Opus 5.5), 9 tâches précises sur 3 projets
(un petit jeu, un outil Python, un gros jeu de 5 600 lignes), 3 essais par tâche. Chaque résultat est vérifié par des
tests cachés et des scripts. Aucun connecteur (Context7, Gmail...) dans les tests.

### Versions v2 et plugin 0.1 (81 conversations)

Tableau complet : `banc/resultats/serie-v2/resume.md` et `mesures.csv`.

| | Sans règles | Skills claude.ai (v2) | Plugin Claude Code |
|---|---|---|---|
| Tâches réussies | 18/18 | 18/18 | 18/18 |
| Notes du projet tenues à jour | 5/18 | 14/18 | 15/18 |
| Tests lancés, commit + push | 18/18 | 18/18 | 18/18 |
| Coût des 9 tâches (médiane, prix public) | 1,34 $ | 1,64 $ | 1,60 $ |
| Surcoût moyen par conversation | - | +21 % | +21 % |
| Étapes par conversation (moyenne) | 3,3 | 4,8 | 4,6 |
| Simple question (« let ou const ? ») | 0,083 $ | 0,087 $ | 0,098 $ |

![Coût par conversation](banc/resultats/serie-v2/graphiques/cout.png)

### Versions actuelles : skills v3 et plugin 0.3.0

**Rapport complet avec graphiques : [docs/RAPPORT.md](docs/RAPPORT.md) (aussi en [PDF](docs/RAPPORT.pdf)).**
Série finale : `banc/resultats/serie-finale` (60 conversations, même jour que leur « sans règles ») et
`banc/resultats/long-finale`.

| | Sans règles | Skills v3 | Plugin 0.3.0 |
|---|---|---|---|
| Tâches réussies | 12/12 | 12/12 | 12/12 |
| Notes du projet tenues à jour | 4/14 | 14/14 | 14/14 |
| Commit + push | 12/14 | 14/14 | 14/14 |
| Passation en 2 (split) réussie | - | 2/2 | 2/2 |
| Surcoût par conversation | - | +20 % | +8 % |
| 8 tâches à la suite, une conversation | 0,88 $ (nov.) | 0,85 $ | 0,81 $ |

![Surcoût de toutes les versions](docs/graphiques/surcout.png)

### Conversations longues (8 tâches à la suite, 1 essai par cas)

Tableau : `banc/resultats/long-v2/resume_long.md`. Les 6 cas finissent avec 8 fonctionnalités sur 8 qui marchent.

| | Sans règles | Skills v2 | Plugin |
|---|---|---|---|
| Une seule conversation | 0,88 $ | 1,04 $ | 0,94 $ |
| Passation après 4 tâches, puis conversation neuve | 1,01 $ | 1,26 $ | 1,20 $ |

Sur 8 petites tâches, **la passation coûte plus cher** (+14 à +29 %) : la conversation reste petite (60 000 tokens) et
relire depuis le cache coûte très peu (0,20 $ par million de tokens), alors qu'une conversation neuve doit tout
redécouvrir. Depuis la v3, Claude ne conseille la passation que si la conversation est grosse : aucun conseil sur ces
8 petites tâches (vérifié).

### Simulation : une vraie journée de travail

`banc/simulation.py` prolonge ces mesures (calé sur elles à 7 % près) à des journées plus longues, avec la compression
automatique de Claude Code (vers 967 000 tokens sur Opus 5.5) et les pauses où le cache expire (1 h avec un abonnement,
5 min avec une clé API). Hypothèse principale : de combien la conversation grossit à chaque tâche (3 600 tokens dans le
banc ; plutôt 15 000 avec des fichiers et des sorties de commandes plus gros).

| journée | toujours la même conversation | passation seule (gain brut) | règles + passation (gain net) |
|---|---|---|---|
| 30 petites tâches (+3 600 tokens chacune) | 3,85 $ | 3,37 $ (-13 %) | 4,37 $ (+13 %) |
| 30 tâches (+15 000), sans pause | 7,30 $ | 4,04 $ (-45 %) | 4,88 $ (-33 %) |
| 30 tâches (+15 000), 2 pauses de plus d'1 h | 10,99 $ | 4,61 $ (-58 %) | 6,28 $ (-43 %) |
| 60 tâches (+15 000), 3 pauses | 35,03 $ | 9,02 $ (-74 %) | 11,94 $ (-66 %) |
| 30 tâches (+15 000), clé API (cache 5 min) | 40,03 $ | 7,60 $ (-81 %) | 12,18 $ (-70 %) |

- **Gain brut** : ce que la passation seule fait gagner, sans le coût des règles.
- **Gain net** : ce que gagne quelqu'un qui utilise econome (règles + passation conseillée) par rapport à quelqu'un qui
  garde toujours la même conversation et laisse la compression automatique faire. Le surcoût des règles est compté.
- **Attendre la compression automatique ne sauve pas** : elle arrive vers 967 000 tokens, quand la conversation coûte
  déjà très cher à chaque étape. Entre 100 000 et 967 000 tokens, chaque étape relit tout.
- Ce sont des estimations : les tâches réelles ne grossissent pas toutes de la même façon. Le calcul est dans
  `banc/simulation.py`, facile à refaire avec d'autres hypothèses.

### Ce qu'on a appris, honnêtement

- **Des règles ne rendent pas Claude moins cher sur des tâches courtes et bien expliquées.** Elles coûtent 8 % (plugin 0.3.0) à 20 %
  (skills v3) de plus, contre 32 % pour les premières versions, parce qu'elles font faire plus de vérifications (notes, captures, tests).
- **Elles rendent le travail plus suivi** : les notes du projet sont tenues à jour 3 fois plus souvent, ce qui aide la
  conversation suivante à repartir vite.
- **La passation ne rapporte que sur les longues journées** : rien sur quelques petites tâches, mais 45 à 80 % de moins
  quand la conversation grossit vite ou qu'on fait des pauses. C'est là que les règles se remboursent.
- **Chaque skill ouvert coûte une étape**, et chaque étape relit toute la conversation. Le plugin évite cette étape
  (règles données au démarrage), mais ajoute environ 1 700 tokens à chaque conversation, même pour une simple question.
- **Simple question** : les skills v2 ne sont plus ouverts, le coût est le même que sans règles.

### Premières versions (108 conversations, pour mémoire)

Tableau complet : `resultats/resume.md` et `resultats/mesures.csv`.

| | Sans règles | Skills d'origine | Skills nettoyés | Skills légers |
|---|---|---|---|---|
| Tâches réussies | 18/18 | 18/18 | 18/18 | 18/18 |
| Notes du projet tenues à jour | 6/18 | 12/18 | 15/18 | 13/18 |
| Coût des 9 tâches (médiane, prix public) | 1,33 $ | 1,71 $ | 1,73 $ | 1,73 $ |

## Refaire les mesures

```
cd banc
python3 lancer.py --variantes sans,plugB --rep 3 --nom mesure   # conversations neuves, avec et sans le plugin
python3 analyser.py resultats/mesure                            # tableau + règles vérifiées
python3 graphiques.py resultats/mesure                          # graphiques
python3 long.py --variantes sans,plugB --rep 2                  # conversations longues, avec ou sans passation
python3 analyser_long.py resultats/long                         # tableau du test long
python3 simulation.py                                           # simulation d'une journée (aucune conversation lancée)
```

Attention : chaque conversation de test consomme votre usage Claude (environ 0,10 à 0,40 $ au prix public).

## Licence

MIT
