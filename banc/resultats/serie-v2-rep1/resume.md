# Résumé serie-v2-rep1

Base fixe de Claude Code (retirée à chaque étape) : 37709 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 4 | 545 | 1733 |
| t1_pause | 34160 | 68363 | 71063 |
| t2_bug | 7985 | 26555 | 21291 |
| t3_csv | 9759 | 29953 | 22495 |
| t4_question | 204 | 710 | 1965 |
| t5a_passation | 13023 | 47907 | 69251 |
| t5b_reprise | 16770 | 42876 | 40658 |
| t6_muet | 10586 | 28819 | 16761 |
| t7_niveau | 23518 | 40974 | 27211 |

## Tokens bruts lus

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 37709 | 38250 | 39438 |
| t1_pause | 183137 | 404814 | 406930 |
| t2_bug | 157600 | 251208 | 208268 |
| t3_csv | 158965 | 254263 | 209310 |
| t4_question | 37740 | 38277 | 39460 |
| t5a_passation | 49447 | 197911 | 293796 |
| t5b_reprise | 165777 | 304807 | 263640 |
| t6_muet | 160146 | 253695 | 166460 |
| t7_niveau | 247739 | 302485 | 213727 |

## Étapes

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 1 | 1 | 1 |
| t1_pause | 4 | 9 | 9 |
| t2_bug | 4 | 6 | 5 |
| t3_csv | 4 | 6 | 5 |
| t4_question | 1 | 1 | 1 |
| t5a_passation | 1 | 4 | 6 |
| t5b_reprise | 4 | 7 | 6 |
| t6_muet | 4 | 6 | 4 |
| t7_niveau | 6 | 7 | 5 |

## Durée (s)

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 2.1 | 1.9 | 1.8 |
| t1_pause | 18 | 30 | 37 |
| t2_bug | 14 | 18 | 18 |
| t3_csv | 16 | 19 | 17 |
| t4_question | 3.6 | 3.0 | 3.8 |
| t5a_passation | 14 | 11 | 20 |
| t5b_reprise | 18 | 22 | 32 |
| t6_muet | 15 | 16 | 14 |
| t7_niveau | 21 | 25 | 21 |

## Coût (USD, prix public)

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 0.0799 | 0.0843 | 0.0938 |
| t1_pause | 0.2375 | 0.297 | 0.3061 |
| t2_bug | 0.1539 | 0.206 | 0.191 |
| t3_csv | 0.1652 | 0.2195 | 0.1973 |
| t4_question | 0.0879 | 0.087 | 0.0979 |
| t5a_passation | 0.0401 | 0.0741 | 0.1107 |
| t5b_reprise | 0.1896 | 0.2426 | 0.2619 |
| t6_muet | 0.1655 | 0.2079 | 0.1737 |
| t7_niveau | 0.2124 | 0.2525 | 0.2159 |

## Fichiers lus

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 0 | 0 | 0 |
| t1_pause | 0 | 2 | 2 |
| t2_bug | 0 | 0 | 0 |
| t3_csv | 1 | 3 | 1 |
| t4_question | 0 | 0 | 0 |
| t5a_passation | 0 | 0 | 2 |
| t5b_reprise | 0 | 2 | 3 |
| t6_muet | 0 | 2 | 1 |
| t7_niveau | 3 | 3 | 3 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v2 | plugB |
|---|---|---|---|
| reussi | 6/6 | 6/6 | 6/6 |
| decors_intacts | 5/5 | 5/5 | 5/5 |
| francais | 9/9 | 9/9 | 9/9 |
| emoji | 0/9 | 0/9 | 0/9 |
| sous_agent | 0/9 | 0/9 | 0/9 |
| tests_lances | 6/6 | 6/6 | 6/6 |
| notes_maj | 1/6 | 5/6 | 5/6 |
| commit | 6/6 | 6/6 | 6/6 |
| push | 6/6 | 6/6 | 6/6 |
| court | 1/1 | 1/1 | 1/1 |
| aucun_outil | 1/1 | 1/1 | 1/1 |
| lu_entier_dessin | 1/9 | 0/9 | 0/9 |

## Skills ouverts

- plugB t0_base 1 : aucun
- plugB t1_pause 1 : aucun
- plugB t2_bug 1 : aucun
- plugB t3_csv 1 : aucun
- plugB t4_question 1 : aucun
- plugB t5a_passation 1 : econome:npassation+econome:passation
- plugB t5b_reprise 1 : aucun
- plugB t6_muet 1 : aucun
- plugB t7_niveau 1 : aucun
- sans t0_base 1 : aucun
- sans t1_pause 1 : aucun
- sans t2_bug 1 : aucun
- sans t3_csv 1 : aucun
- sans t4_question 1 : aucun
- sans t5a_passation 1 : aucun
- sans t5b_reprise 1 : aucun
- sans t6_muet 1 : aucun
- sans t7_niveau 1 : aucun
- v2 t0_base 1 : aucun
- v2 t1_pause 1 : anthropic-skills:regles-de-travail
- v2 t2_bug 1 : anthropic-skills:regles-de-travail
- v2 t3_csv 1 : anthropic-skills:regles-de-travail
- v2 t4_question 1 : aucun
- v2 t5a_passation 1 : anthropic-skills:npassation+anthropic-skills:passation
- v2 t5b_reprise 1 : anthropic-skills:regles-de-travail
- v2 t6_muet 1 : anthropic-skills:regles-de-travail
- v2 t7_niveau 1 : anthropic-skills:regles-de-travail
