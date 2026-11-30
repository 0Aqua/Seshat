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
- skill `architecture-projet` : comment ranger un projet pour qu'une nouvelle conversation s'y retrouve en lisant peu.

## Installer

Dans Claude Code :

```
/plugin marketplace add 0Aqua/econome
/plugin install econome@econome
```

Les règles sont dans `plugins/econome/regles/regles.md` : un seul fichier, facile à lire et à modifier.

Vous utilisez Claude sur claude.ai (pas Claude Code) ? Le dossier `skills-claude-ai/` contient les mêmes règles en skills
à importer dans les réglages de Claude.

## Les chiffres (mesurés, pas estimés)

Banc de test dans `banc/` : conversations neuves de Claude Code (modèle Opus 5.5), 9 tâches précises sur 3 projets
(un petit jeu, un outil Python, un gros jeu de 5 600 lignes), 3 essais par tâche. Chaque résultat est vérifié par des
tests cachés et des scripts. Aucun connecteur (Context7, Gmail...) dans les tests.

### Versions finales (81 conversations)

Tableau complet : `banc/resultats/serie-v2/resume.md` et `mesures.csv`.

| | Sans règles | Skills claude.ai (v2) | Plugin Claude Code |
|---|---|---|---|
| Tâches réussies | 18/18 | 18/18 | 18/18 |
| Notes du projet tenues à jour | 5/18 | 14/18 | 15/18 |
| Tests lancés, commit + push | 18/18 | 18/18 | 18/18 |
| Coût des 9 tâches (médiane, prix public) | 1,58 $ | 1,94 $ | 1,91 $ |
| Surcoût moyen par conversation | - | +21,5 % | +21,5 % |
| Étapes par conversation (moyenne) | 3,3 | 4,8 | 4,6 |
| Simple question (« let ou const ? ») | 0,083 $ | 0,087 $ | 0,098 $ |

![Coût par conversation](banc/resultats/serie-v2/graphiques/cout.png)

### Conversations longues (8 tâches à la suite, 1 essai par cas)

Tableau : `banc/resultats/long-v2/resume_long.md`. Les 6 cas finissent avec 8 fonctionnalités sur 8 qui marchent.

| | Sans règles | Skills v2 | Plugin |
|---|---|---|---|
| Une seule conversation | 3,99 $ | 4,93 $ | 4,45 $ |
| Passation après 4 tâches, puis conversation neuve | 3,10 $ | 3,80 $ | 3,64 $ |
| Gain de la passation | -22 % | -23 % | -18 % |

Avec les règles, Claude conseille lui-même la passation (« Conversation longue : passation conseillée ») au bout de
4 à 6 tâches. Sans règles, il ne le fait jamais.

### Ce qu'on a appris, honnêtement

- **Des règles ne rendent pas Claude moins cher sur des tâches bien expliquées.** Elles coûtent environ 20 % de plus
  (30 % pour les premières versions), parce qu'elles font faire plus de vérifications (notes, captures, tests).
- **Elles rendent le travail plus suivi** : les notes du projet sont tenues à jour 3 fois plus souvent, ce qui aide la
  conversation suivante à repartir vite.
- **La passation est le vrai gain** : sur une longue série de tâches, repartir dans une conversation neuve coûte environ
  20 % de moins, et les règles la font conseiller au bon moment. Cela compense le surcoût des règles.
- **Chaque skill ouvert coûte une étape**, et chaque étape relit toute la conversation. Le plugin évite cette étape
  (règles données au démarrage), mais ajoute environ 1 700 tokens à chaque conversation, même pour une simple question.
- **Simple question** : les skills v2 ne sont plus ouverts, le coût est le même que sans règles.

### Premières versions (108 conversations, pour mémoire)

Tableau complet : `resultats/resume.md` et `resultats/mesures.csv`.

| | Sans règles | Skills d'origine | Skills nettoyés | Skills légers |
|---|---|---|---|---|
| Tâches réussies | 18/18 | 18/18 | 18/18 | 18/18 |
| Notes du projet tenues à jour | 6/18 | 12/18 | 15/18 | 13/18 |
| Coût des 9 tâches (médiane, prix public) | 1,60 $ | 2,08 $ | 2,10 $ | 2,07 $ |

## Refaire les mesures

```
cd banc
python3 lancer.py --variantes sans,plugB --rep 3 --nom mesure   # conversations neuves, avec et sans le plugin
python3 analyser.py resultats/mesure                            # tableau + règles vérifiées
python3 graphiques.py resultats/mesure                          # graphiques
python3 long.py --variantes sans,plugB --rep 2                  # conversations longues, avec ou sans passation
python3 analyser_long.py resultats/long                         # tableau du test long
```

Attention : chaque conversation de test consomme votre usage Claude (environ 0,10 à 0,40 $ au prix public).

## Licence

MIT
