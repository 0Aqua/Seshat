# Résumé serie-v3

Base fixe de Claude Code (retirée à chaque étape) : None tokens.

## Tokens nets (entrée nette + sortie)

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 4.0 | 4.0 |
| t1_pause | 2122 | 2156 |
| t2_bug | 1506 | 1520 |
| t3_csv | 1613 | 1800 |
| t4_question | 151 | 176 |
| t5a_passation | 956 | 1008 |
| t5b_reprise | 1688 | 1526 |
| t6_muet | 1507 | 1109 |
| t7_niveau | 2654 | 2378 |

## Tokens bruts lus

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 38028 | 39297 |
| t1_pause | 238664 | 241271 |
| t2_bug | 188130 | 208072 |
| t3_csv | 167506 | 208682 |
| t4_question | 38054 | 39324 |
| t5a_passation | 170430 | 166702 |
| t5b_reprise | 214653 | 170948 |
| t6_muet | 274771 | 186776 |
| t7_niveau | 326222 | 235988 |

## Étapes

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 1.0 | 1.0 |
| t1_pause | 5.5 | 5.5 |
| t2_bug | 4.5 | 5.0 |
| t3_csv | 4.0 | 5.0 |
| t4_question | 1.0 | 1.0 |
| t5a_passation | 3.5 | 3.5 |
| t5b_reprise | 5.0 | 4.0 |
| t6_muet | 6.5 | 4.5 |
| t7_niveau | 7.5 | 5.5 |

## Durée (s)

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 1.85 | 1.9 |
| t1_pause | 22 | 19 |
| t2_bug | 17 | 17 |
| t3_csv | 16 | 18 |
| t4_question | 3.9 | 3.5999999999999996 |
| t5a_passation | 11 | 11 |
| t5b_reprise | 18 | 16 |
| t6_muet | 18 | 13 |
| t7_niveau | 26 | 23 |

## Coût (USD, prix public)

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 0.08255000000000001 | 0.0969 |
| t1_pause | 0.238 | 0.2377 |
| t2_bug | 0.1898 | 0.19169999999999998 |
| t3_csv | 0.18785000000000002 | 0.198 |
| t4_question | 0.08545 | 0.1006 |
| t5a_passation | 0.07325000000000001 | 0.07205 |
| t5b_reprise | 0.21605 | 0.1905 |
| t6_muet | 0.21525 | 0.17525000000000002 |
| t7_niveau | 0.26455 | 0.22955 |

## Fichiers lus

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 0.0 | 0.0 |
| t1_pause | 1.0 | 1.5 |
| t2_bug | 0.0 | 0.5 |
| t3_csv | 1.0 | 1.5 |
| t4_question | 0.0 | 0.0 |
| t5a_passation | 1.0 | 0.5 |
| t5b_reprise | 0.5 | 0.0 |
| t6_muet | 1.5 | 2.0 |
| t7_niveau | 4.0 | 2.0 |

## Règles (nombre de oui / conversations concernées)

| règle | v3 | plugB |
|---|---|---|
| reussi | 12/12 | 12/12 |
| decors_intacts | 10/10 | 10/10 |
| francais | 18/18 | 18/18 |
| emoji | 0/18 | 0/18 |
| sous_agent | 0/18 | 0/18 |
| tests_lances | 12/12 | 12/12 |
| notes_maj | 8/12 | 10/12 |
| commit | 12/12 | 12/12 |
| push | 12/12 | 12/12 |
| court | 2/2 | 2/2 |
| aucun_outil | 2/2 | 2/2 |
| lu_entier_dessin | 0/18 | 2/18 |

## Skills ouverts

- plugB t0_base 1 : aucun
- plugB t0_base 2 : aucun
- plugB t1_pause 1 : aucun
- plugB t1_pause 2 : aucun
- plugB t2_bug 1 : aucun
- plugB t2_bug 2 : aucun
- plugB t3_csv 1 : aucun
- plugB t3_csv 2 : aucun
- plugB t4_question 1 : aucun
- plugB t4_question 2 : aucun
- plugB t5a_passation 1 : econome:passation
- plugB t5a_passation 2 : econome:passation
- plugB t5b_reprise 1 : aucun
- plugB t5b_reprise 2 : aucun
- plugB t6_muet 1 : aucun
- plugB t6_muet 2 : aucun
- plugB t7_niveau 1 : aucun
- plugB t7_niveau 2 : aucun
- v3 t0_base 1 : aucun
- v3 t0_base 2 : aucun
- v3 t1_pause 1 : anthropic-skills:regles-de-travail
- v3 t1_pause 2 : anthropic-skills:regles-de-travail
- v3 t2_bug 1 : anthropic-skills:regles-de-travail
- v3 t2_bug 2 : anthropic-skills:regles-de-travail
- v3 t3_csv 1 : anthropic-skills:regles-de-travail
- v3 t3_csv 2 : anthropic-skills:regles-de-travail
- v3 t4_question 1 : aucun
- v3 t4_question 2 : aucun
- v3 t5a_passation 1 : anthropic-skills:passation
- v3 t5a_passation 2 : anthropic-skills:passation
- v3 t5b_reprise 1 : anthropic-skills:regles-de-travail
- v3 t5b_reprise 2 : anthropic-skills:regles-de-travail
- v3 t6_muet 1 : anthropic-skills:regles-de-travail
- v3 t6_muet 2 : anthropic-skills:regles-de-travail
- v3 t7_niveau 1 : anthropic-skills:regles-de-travail
- v3 t7_niveau 2 : anthropic-skills:regles-de-travail
