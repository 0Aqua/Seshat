# Seshat

**Des règles de travail en français pour coder avec Claude sans perdre le fil, mesurées sur près de 300 conversations.**

[![Licence MIT](https://img.shields.io/badge/licence-MIT-2ea44f)](LICENSE)
![Version](https://img.shields.io/badge/plugin-0.3.0-257de0)
![Langue](https://img.shields.io/badge/langue-fran%C3%A7ais-f47230)

Seshat donne à Claude des règles courtes et claires : parler simplement, vérifier avant de dire « fini », tenir les
notes du projet à jour, livrer proprement, et passer à une conversation neuve au bon moment. Pensé pour les débutants,
utile à tous. Chaque effet annoncé ici est mesuré, y compris ce qu'il coûte.

## En chiffres

Mesuré sur le même banc de test que « sans règles », le même jour (Claude Code, Opus 5.5, prix public).

| | Sans règles | Seshat (plugin) | Seshat (skills claude.ai) |
|---|---|---|---|
| Tâches réussies (tests cachés) | 12/12 | 12/12 | 12/12 |
| Notes du projet tenues à jour | **4/14** | **14/14** | **14/14** |
| Tests lancés avant de dire « fini » | 14/14 | 14/14 | 14/14 |
| Commit et push faits | 12/14 | 14/14 | 14/14 |
| Coût d'une tâche courte | référence | **+8 %** | **+20 %** |
| Journée longue, passation au bon moment (simulation) | référence | -17 à -80 % | -14 à -79 % |

Ce qu'il faut retenir :

- **Sur une tâche courte, Seshat coûte un peu plus**, parce que Claude vérifie et note davantage. Il ne rend pas
  chaque réponse moins chère.
- **Sur une vraie journée, il fait économiser.** Une conversation qui grossit relit tout son historique à chaque
  étape ; passer à une conversation neuve au bon moment coûte beaucoup moins cher. Les gains de 14 à 80 % sont simulés
  à partir des mesures (calage à 2 % près), pas mesurés sur une journée réelle.
- **Le travail reste suivi** : notes à jour à chaque fois, ce qui permet à la conversation suivante de repartir sans
  tout relire.

![Surcoût de toutes les versions](docs/graphiques/surcout.png)

Rapport complet, avec toutes les versions, la méthode et les limites : **[docs/RAPPORT.md](docs/RAPPORT.md)**
(aussi en [PDF](docs/RAPPORT.pdf)).

## Ce que fait Seshat

**Les règles**, données à Claude au début de chaque conversation (environ 1 800 tokens, mesuré) :

| Thème | En pratique |
|---|---|
| Parler | français simple et court, jamais d'emoji, pas de question inutile |
| Économiser | chercher dans les gros fichiers au lieu de tout lire, pas de sous-agent, captures seulement si utiles |
| Avant de coder | lire `CLAUDE.md`, ne jamais toucher aux parties déclarées terminées, suivre exactement une référence |
| Vérifier | lancer les tests, trouver la vraie cause d'un bug, dire honnêtement ce qui n'est pas testé |
| Livrer | commit et push, notes du projet à jour, jamais de force-push |

**La passation**, pour continuer dans une conversation neuve sans rien perdre :

| Vous écrivez | Ce qui se passe |
|---|---|
| `/passation` | fin propre (tests, notes, commit, push), puis message de reprise pour la conversation suivante |
| `/npassation` | pareil, avec un message complet pour une conversation qui ne connaît pas le projet |
| « passation en 2 », « sépare X et Y » | une seule fin propre, puis un message par tâche, chacun limité à sa tâche |
| « ok » après « Conversation longue : passation conseillée » | lance la passation |

Claude conseille la passation de lui-même, en une ligne et une seule fois, quand la conversation est devenue grosse et
que la tâche en cours est livrée. Sur quelques petites tâches, il ne la conseille pas : là, elle coûterait plus cher.

**Le skill `architecture-projet`** : comment ranger un projet pour qu'une nouvelle conversation s'y retrouve en
lisant peu.

## Installer

### Claude Code (recommandé)

Dans Claude Code, une fois par ordinateur :

```
/plugin marketplace add 0Aqua/seshat
/plugin install seshat@seshat
```

Le plugin reste ensuite actif dans toutes les conversations de cet ordinateur. Pour vérifier, demandez dans une
nouvelle conversation : « quelles règles as-tu reçues au démarrage ? ».

### Sessions cloud (claude.ai/code)

Chaque session démarre sur une machine neuve. Pour charger Seshat automatiquement dans un projet, ajoutez ce fichier
`.claude/settings.json` au dépôt :

```json
{
  "extraKnownMarketplaces": { "seshat": { "source": { "source": "github", "repo": "0Aqua/seshat" } } },
  "enabledPlugins": { "seshat@seshat": true }
}
```

Pour toutes les sessions d'un environnement cloud, mettez plutôt ces deux lignes dans son script de démarrage :

```
claude plugin marketplace add 0Aqua/seshat
claude plugin install seshat@seshat
```

### Chat claude.ai

Le chat n'accepte pas les plugins : Seshat y existe en skills. Téléchargez les trois dossiers de
[`skills-claude-ai/v3/`](skills-claude-ai/v3) (`regles-de-travail`, `passation`, `architecture-projet`), faites un zip
de chacun, et importez-les dans la partie Skills des réglages de claude.ai.

Les skills coûtent plus que le plugin sur le code (+20 % contre +8 %) : Claude doit ouvrir le skill, ce qui ajoute
une étape. Sur une simple question, le skill n'est pas ouvert (+5 % environ).

Skills et plugin ensemble ne posent pas de problème : dans Claude Code, le skill de règles reste fermé quand le plugin
a déjà donné les règles (vérifié sur 10 conversations).

## Comment c'est mesuré

Le dossier [`banc/`](banc) lance de vraies conversations Claude Code, neuves, chacune dans une copie neuve d'un projet :

- 10 tâches précises sur 3 projets (un petit jeu, un outil Python, un jeu de 5 600 lignes) : ajouter une fonction,
  corriger un bug, simple question, passation, reprise, passation en 2 ;
- chaque résultat vérifié par des tests cachés et des scripts (notes, commit, push, emoji, langue) ;
- chaque version comparée au « sans règles » du même jour ; coût calculé sur les tokens au prix public ;
- aucun connecteur (Gmail, Context7...) dans les tests.

Toutes les données brutes sont dans [`banc/resultats/`](banc/resultats) et [`resultats/`](resultats).

## Limites, honnêtement

- **2 essais par tâche** pour les versions actuelles (3 pour les anciennes), 1 essai par cas pour les conversations
  longues. Un écart de 2 ou 3 points n'est pas significatif.
- **Un seul modèle testé** : Opus 5.5. Les proportions devraient tenir sur les autres, sans garantie.
- **Les gains sur une journée sont simulés**, pas mesurés de bout en bout. La simulation suppose que Claude juge bien
  le bon moment pour la passation ; il le fait « à l'œil », sans voir le compteur de tokens.
- **Le plugin coûte environ 0,015 $ de plus sur une simple question** : ses règles sont données même quand on ne
  code pas.
- **Windows** : le plugin lit ses règles avec la commande `cat`, normalement disponible dans Claude Code sous Windows
  (Git Bash), mais pas testé sur cette plateforme.

## Structure du dépôt

| Dossier | Contenu |
|---|---|
| [`plugins/seshat/`](plugins/seshat) | le plugin : règles (`regles/regles.md`), hook de démarrage, commandes, skills |
| [`skills-claude-ai/v3/`](skills-claude-ai/v3) | les mêmes règles en skills pour claude.ai (`v2/` gardée pour comparer) |
| [`banc/`](banc) | le banc de test : lancement, analyse, graphiques, simulation |
| [`docs/`](docs) | rapport complet et graphiques |
| [`ANALYSE.md`](ANALYSE.md) | journal des analyses, version par version |

## Refaire les mesures

```
python3 banc/lancer.py --variantes sans,v3,plugB --rep 1 --nom ma-serie    # conversations neuves
python3 banc/analyser.py banc/resultats/ma-serie                           # mesures et règles vérifiées
python3 banc/long.py --variantes sans,plugB --modes continu,passation --rep 1 --nom mon-long
python3 banc/analyser_long.py banc/resultats/mon-long
python3 banc/rapport.py                                                    # graphiques du rapport
python3 banc/simulation.py                                                 # journée simulée, sans conversation
```

Chaque conversation de test consomme votre usage Claude (environ 0,10 à 0,40 $ au prix public) : commencez par
`--rep 1`.

## Pourquoi « Seshat »

Seshat est la déesse égyptienne de l'écriture, des archives et de la mesure. Le plugin fait les trois : il fait
écrire des notes qui gardent la mémoire du projet, il transmet ce qui a été écrit d'une conversation à la suivante,
et il mesure tout ce qu'il annonce.

## Licence

[MIT](LICENSE) : libre d'utiliser, de modifier et de redistribuer, y compris dans un projet commercial, à condition de
garder la mention de licence. Aucune garantie.
