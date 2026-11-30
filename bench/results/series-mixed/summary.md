# Résumé series-mixed

Base fixe de Claude Code (retirée à chaque étape) : None tokens.

## Tokens nets (entrée nette + sortie)

| tâche | v3 | mixte |
|---|---|---|
| t1_pause | 2356 | 2125 |
| t2_bug | 1516 | 1483 |
| t3_csv | 1807 | 1700 |
| t4_question | 165 | 156 |
| t6_muet | 1400 | 1097 |

## Tokens bruts lus

| tâche | v3 | mixte |
|---|---|---|
| t1_pause | 308882 | 239353 |
| t2_bug | 208148 | 210437 |
| t3_csv | 168459 | 211793 |
| t4_question | 38114 | 39935 |
| t6_muet | 253366 | 167378 |

## Étapes

| tâche | v3 | mixte |
|---|---|---|
| t1_pause | 7 | 5 |
| t2_bug | 5 | 5 |
| t3_csv | 4 | 5 |
| t4_question | 1 | 1 |
| t6_muet | 6 | 4 |

## Durée (s)

| tâche | v3 | mixte |
|---|---|---|
| t1_pause | 23 | 21 |
| t2_bug | 16 | 16 |
| t3_csv | 18 | 18 |
| t4_question | 3.8 | 3.3 |
| t6_muet | 17 | 13 |

## Coût (USD, prix public)

| tâche | v3 | mixte |
|---|---|---|
| t1_pause | 0.2584 | 0.2814 |
| t2_bug | 0.1954 | 0.1922 |
| t3_csv | 0.1949 | 0.2015 |
| t4_question | 0.0862 | 0.1006 |
| t6_muet | 0.2067 | 0.173 |

## Fichiers lus

| tâche | v3 | mixte |
|---|---|---|
| t1_pause | 2 | 1 |
| t2_bug | 0 | 1 |
| t3_csv | 1 | 1 |
| t4_question | 0 | 0 |
| t6_muet | 1 | 0 |

## Règles (nombre de oui / conversations concernées)

| règle | v3 | mixte |
|---|---|---|
| reussi | 4/4 | 4/4 |
| decors_intacts | 3/3 | 3/3 |
| francais | 5/5 | 5/5 |
| emoji | 0/5 | 0/5 |
| sous_agent | 0/5 | 0/5 |
| tests_lances | 4/4 | 4/4 |
| notes_maj | 3/4 | 3/4 |
| commit | 4/4 | 4/4 |
| push | 4/4 | 4/4 |
| court | 1/1 | 1/1 |
| aucun_outil | 1/1 | 1/1 |
| lu_entier_dessin | 0/5 | 1/5 |
| split_ok | - | - |

## Skills ouverts

- mixte t1_pause 1 : aucun
- mixte t2_bug 1 : aucun
- mixte t3_csv 1 : aucun
- mixte t4_question 1 : aucun
- mixte t6_muet 1 : aucun
- v3 t1_pause 1 : anthropic-skills:regles-de-travail
- v3 t2_bug 1 : anthropic-skills:regles-de-travail
- v3 t3_csv 1 : anthropic-skills:regles-de-travail
- v3 t4_question 1 : aucun
- v3 t6_muet 1 : anthropic-skills:regles-de-travail
