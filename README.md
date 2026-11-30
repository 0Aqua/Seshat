# Seshat

Seshat donne à Claude une méthode de travail en français : vérifier avant d'annoncer qu'une tâche est finie, tenir les
notes du projet à jour, livrer proprement, et passer à une conversation neuve au moment où elle coûte moins cher. Un
plugin pour Claude Code, des skills pour claude.ai, et un banc de test qui mesure chaque effet annoncé, coûts compris.

[![Licence MIT](https://img.shields.io/badge/licence-MIT-2ea44f)](LICENSE)
![Version](https://img.shields.io/badge/plugin-0.3.0-257de0)
![Langue](https://img.shields.io/badge/langue-fran%C3%A7ais-f47230)
![Mesures](https://img.shields.io/badge/mesur%C3%A9-295%20conversations-6b6b6b)

| Notes du projet à jour | Commit et push faits | Surcoût d'une tâche courte |
|---|---|---|
| **14/14** avec Seshat, 4/14 sans | **14/14** avec Seshat, 12/14 sans | **+8 %** (plugin), +20 % (skills) |

## Installation

**Claude Code**, une fois par ordinateur :

```
/plugin marketplace add 0Aqua/seshat
/plugin install seshat@seshat
```

Le plugin reste actif dans toutes les conversations. Pour vérifier, demander dans une conversation neuve : « quelles
règles as-tu reçues au démarrage ? » La réponse doit citer les « Règles de travail Seshat ».

<details>
<summary>Sessions cloud (claude.ai/code)</summary>

Chaque session démarre sur une machine neuve. Pour un projet, ajouter au dépôt un fichier `.claude/settings.json` :

```json
{
  "extraKnownMarketplaces": { "seshat": { "source": { "source": "github", "repo": "0Aqua/seshat" } } },
  "enabledPlugins": { "seshat@seshat": true }
}
```

Pour toutes les sessions d'un environnement, placer plutôt ces deux lignes dans son script de démarrage :

```
claude plugin marketplace add 0Aqua/seshat
claude plugin install seshat@seshat
```

</details>

<details>
<summary>Chat claude.ai (skills)</summary>

Le chat n'accepte pas les plugins. Compresser séparément les trois dossiers de
[`skills-claude-ai/v3/`](skills-claude-ai/v3) (`regles-de-travail`, `passation`, `architecture-projet`) et les importer
dans la partie Skills des réglages de claude.ai.

Les skills sont synchronisés dans Claude Code. Avec le plugin installé, le skill de règles reste fermé : les règles
sont déjà données (vérifié : jamais ouvert sur 8 conversations avec le plugin, toujours ouvert sans).

</details>

## Fonctionnement

Au démarrage de chaque conversation, le plugin donne à Claude un texte de règles d'environ 1 800 tokens, sans étape
de lecture supplémentaire.

| Domaine | Règles |
|---|---|
| Communication | français simple et court, pas d'emoji, une question seulement en cas de vrai blocage |
| Économie | recherche ciblée dans les gros fichiers, pas de sous-agent, captures seulement pour un changement visuel |
| Avant de coder | lecture de `CLAUDE.md`, parties terminées intouchables, référence suivie à l'identique |
| Vérification | tests lancés, cause réelle d'un bug, compte rendu exact de ce qui est testé ou non |
| Livraison | commit et push, notes du projet à jour, jamais de force-push |

La **passation** clôt une conversation proprement (tests, notes, commit, push) et prépare la suivante :

| Commande | Effet |
|---|---|
| `/passation` | clôture, puis message de reprise pour la conversation suivante |
| `/npassation` | clôture, puis message complet pour une conversation qui ne connaît pas le projet |
| « passation en 2 » | clôture unique, puis un message par tâche quand le travail se sépare en deux |

Claude propose la passation de lui-même, en une ligne et une seule fois, lorsque la conversation est devenue lourde et
que la tâche en cours est livrée. Un « ok » suffit pour la lancer. Sur une série de petites tâches, il ne la propose
pas : elle coûterait plus qu'elle ne rapporte.

Le skill `architecture-projet` complète l'ensemble : il décrit comment ranger un projet pour qu'une conversation neuve
le comprenne en lisant peu.

## Résultats

Chaque version est comparée à Claude sans règles, sur les mêmes tâches et le même jour (Claude Code, Opus 5.5, coût
calculé au prix public).

| Mesure | Sans règles | Plugin 0.3.0 | Skills v3 |
|---|---|---|---|
| Tâches réussies (tests cachés) | 12/12 | 12/12 | 12/12 |
| Notes du projet tenues à jour | 4/14 | 14/14 | 14/14 |
| Tests lancés avant de conclure | 14/14 | 14/14 | 14/14 |
| Commit et push | 12/14 | 14/14 | 14/14 |
| Passation en deux tâches réussie | 0/2 | 2/2 | 2/2 |
| Coût moyen d'une tâche courte | 0,159 $ | 0,171 $ (+8 %) | 0,190 $ (+20 %) |
| Simple question | 0,082 $ | 0,097 $ | 0,086 $ |

![Surcoût de chaque version](docs/graphiques/surcout.png)

**Sur une tâche courte, Seshat coûte plus cher.** Claude vérifie et note davantage. Le plugin limite ce surcoût à 8 %
parce qu'il évite l'étape d'ouverture d'un skill ; chaque étape relit l'ensemble de la conversation.

**Sur une journée de travail, il fait économiser.** Le coût d'une conversation grandit avec son historique, relu à
chaque étape. Une passation au bon moment repart d'un contexte léger :

| Journée simulée | Sans règles, une seule conversation | Plugin 0.3.0 | Skills v3 |
|---|---|---|---|
| 8 petites tâches | 0,86 $ | 0,82 $ (-4 %) | 0,86 $ (+1 %) |
| 30 petites tâches | 3,85 $ | 3,18 $ (-17 %) | 3,31 $ (-14 %) |
| 30 tâches, contexte +15 000 tokens chacune | 7,30 $ | 3,93 $ (-46 %) | 4,08 $ (-44 %) |
| idem, avec 2 pauses de plus d'une heure | 10,99 $ | 4,42 $ (-60 %) | 4,56 $ (-58 %) |
| 60 tâches, 3 pauses | 35,03 $ | 8,76 $ (-75 %) | 9,07 $ (-74 %) |

Ces journées sont simulées par [`banc/simulation.py`](banc/simulation.py), calé sur des chaînes réelles de 8 tâches
(écart de 2 % au plus). Elles supposent une passation faite au bon moment.

Le [rapport complet](docs/RAPPORT.md) ([PDF](docs/RAPPORT.pdf)) détaille toutes les versions mesurées, la méthode et
les résultats par tâche.

## Limites

- Deux essais par tâche pour les versions actuelles, un seul par cas pour les chaînes longues. Un écart de deux ou
  trois points n'est pas significatif.
- Un seul modèle mesuré, Opus 5.5.
- Les gains sur une journée sont simulés, non mesurés de bout en bout. Claude juge le moment de la passation sans voir
  le compteur de tokens ; la simulation suppose qu'il le juge bien.
- Le plugin ajoute environ 0,015 $ à une simple question : ses règles sont chargées même quand rien n'est codé.
- Le plugin lit ses règles avec `cat`, disponible sous Windows via Git Bash. Non testé sous Windows.

## Méthode

[`banc/`](banc) lance de vraies conversations Claude Code, chacune dans une copie neuve d'un projet : un petit jeu, un
outil Python et un jeu de 5 600 lignes. Dix tâches précises couvrent l'ajout d'une fonction, la correction d'un bug,
une simple question, la passation, la reprise et la passation en deux. Des tests cachés et des scripts vérifient chaque
résultat (fonctionnement, notes, commit, push, langue, emoji). Aucun connecteur externe n'est actif pendant les tests.
Les données brutes sont publiées dans [`banc/resultats/`](banc/resultats) et [`resultats/`](resultats).

Reproduire une mesure (chaque conversation consomme de l'usage Claude, environ 0,10 à 0,40 $) :

```
python3 banc/lancer.py --variantes sans,v3,plugB --rep 1 --nom ma-serie
python3 banc/analyser.py banc/resultats/ma-serie
python3 banc/long.py --variantes sans,plugB --modes continu,passation --rep 1 --nom mon-long
python3 banc/analyser_long.py banc/resultats/mon-long
python3 banc/rapport.py
python3 banc/simulation.py
```

## Structure du dépôt

| Chemin | Contenu |
|---|---|
| [`plugins/seshat/`](plugins/seshat) | plugin Claude Code : règles, hook de démarrage, commandes, skills |
| [`skills-claude-ai/v3/`](skills-claude-ai/v3) | skills pour claude.ai ; `v2/` est conservée pour comparaison |
| [`banc/`](banc) | banc de test : lancement, analyse, graphiques, simulation |
| [`docs/`](docs) | rapport complet et graphiques |
| [`ANALYSE.md`](ANALYSE.md) | journal des analyses, version par version |

## Nom

Seshat est la déesse égyptienne de l'écriture, des archives et de la mesure : les notes qui gardent la mémoire d'un
projet, la passation qui la transmet, et le banc qui mesure.

## Licence

[MIT](LICENSE).
