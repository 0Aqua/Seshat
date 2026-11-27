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
/plugin marketplace add VOTRE-NOM/econome
/plugin install econome@econome
```

Les règles sont dans `plugins/econome/regles/regles.md` : un seul fichier, facile à lire et à modifier.

Vous utilisez Claude sur claude.ai (pas Claude Code) ? Le dossier `skills-claude-ai/` contient les mêmes règles en skills
à importer dans les réglages de Claude.

## Les chiffres (mesurés, pas estimés)

Banc de test dans `banc/` : 108 conversations neuves de Claude Code (modèle Opus 5.5), 9 tâches précises sur 3 projets
(un petit jeu, un outil Python, un gros jeu de 5 600 lignes), 3 essais par tâche, 4 versions des règles.
Chaque résultat est vérifié par des tests cachés et des scripts. Tableau complet : `resultats/resume.md` et `resultats/mesures.csv`.

| | Sans règles | Skills d'origine | Skills nettoyés | Skills légers |
|---|---|---|---|---|
| Tâches réussies | 18/18 | 18/18 | 18/18 | 18/18 |
| Notes du projet tenues à jour | 6/18 | 12/18 | 15/18 | 13/18 |
| Coût des 9 tâches (médiane, prix public) | 1,60 $ | 2,08 $ | 2,10 $ | 2,07 $ |

![Coût par conversation](resultats/graphiques/cout.png)

Ce qu'on a appris, honnêtement :

- **Des règles ne rendent pas Claude moins cher sur des tâches bien expliquées.** Elles coûtent environ 30 % de plus,
  parce qu'elles font faire plus de vérifications (notes, captures, tests).
- **Elles rendent le travail plus suivi** : les notes du projet sont tenues à jour 2 fois plus souvent, ce qui aide la
  conversation suivante à repartir vite.
- **Chaque skill ouvert coûte une étape**, et chaque étape relit toute la conversation. C'est pourquoi ce plugin donne
  les règles au démarrage (hook) au lieu de les mettre dans un skill à ouvrir.
- **Les tokens « relus » viennent surtout du cache** (environ 10 fois moins cher). La passation reste utile pour les
  conversations longues ou reprises après une pause, pas après chaque petite tâche.

Pas encore mesuré : la version finale du plugin (règles par hook) sur les 9 tâches, et les conversations longues
(`banc/long.py` est prêt). Pour le faire : voir ci-dessous.

## Refaire les mesures

```
cd banc
python3 lancer.py --variantes sans,plugB --rep 3 --nom mesure   # conversations neuves, avec et sans le plugin
python3 analyser.py resultats/mesure                            # tableau + règles vérifiées
python3 graphiques.py resultats/mesure                          # graphiques
python3 long.py --variantes sans,plugB --rep 2                  # conversations longues, avec ou sans passation
```

Attention : chaque conversation de test consomme votre usage Claude (environ 0,10 à 0,40 $ au prix public).

## Licence

MIT
