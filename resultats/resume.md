# Résumé final

Base fixe de Claude Code (retirée à chaque étape) : 37422 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | orig | net | leger |
|---|---|---|---|---|
| t0_base | 4 | 658 | 601 | 748 |
| t1_pause | 46760 | 123626 | 132383 | 99344 |
| t2_bug | 12186 | 26877 | 37889 | 34689 |
| t3_csv | 9753 | 28577 | 27483 | 19249 |
| t4_question | 193 | 4608 | 4505 | 2969 |
| t5a_passation | 13836 | 33832 | 37829 | 62076 |
| t5b_reprise | 17273 | 31687 | 22758 | 31595 |
| t6_muet | 10110 | 28872 | 35972 | 23042 |
| t7_niveau | 21831 | 44696 | 46441 | 67185 |

## Tokens bruts lus

| tâche | sans | orig | net | leger |
|---|---|---|---|---|
| t0_base | 37422 | 38076 | 37959 | 38067 |
| t1_pause | 231629 | 485856 | 465945 | 456610 |
| t2_bug | 197825 | 212550 | 298035 | 294917 |
| t3_csv | 157832 | 213938 | 212847 | 167361 |
| t4_question | 37448 | 79107 | 78989 | 77472 |
| t5a_passation | 50254 | 107743 | 111889 | 210731 |
| t5b_reprise | 164931 | 216990 | 170730 | 254477 |
| t6_muet | 158649 | 214626 | 258890 | 208819 |
| t7_niveau | 244576 | 266671 | 306003 | 401158 |

## Étapes

| tâche | sans | orig | net | leger |
|---|---|---|---|---|
| t0_base | 1 | 1 | 1 | 1 |
| t1_pause | 5 | 10 | 9 | 10 |
| t2_bug | 5 | 5 | 7 | 7 |
| t3_csv | 4 | 5 | 5 | 4 |
| t4_question | 1 | 2 | 2 | 2 |
| t5a_passation | 1 | 2 | 2 | 4 |
| t5b_reprise | 4 | 5 | 4 | 6 |
| t6_muet | 4 | 5 | 6 | 5 |
| t7_niveau | 6 | 6 | 7 | 9 |

## Durée (s)

| tâche | sans | orig | net | leger |
|---|---|---|---|---|
| t0_base | 4.0 | 4.1 | 4.2 | 5.1 |
| t1_pause | 24 | 44 | 44 | 47 |
| t2_bug | 22 | 20 | 27 | 27 |
| t3_csv | 19 | 25 | 21 | 22 |
| t4_question | 4.8 | 8.4 | 8.7 | 7.5 |
| t5a_passation | 12 | 11 | 9.6 | 12 |
| t5b_reprise | 27 | 26 | 25 | 25 |
| t6_muet | 19 | 23 | 24 | 22 |
| t7_niveau | 25 | 31 | 31 | 158 |

## Coût (USD, prix public)

| tâche | sans | orig | net | leger |
|---|---|---|---|---|
| t0_base | 0.0776 | 0.0829 | 0.0832 | 0.0847 |
| t1_pause | 0.2589 | 0.3681 | 0.3708 | 0.342 |
| t2_bug | 0.1718 | 0.1985 | 0.2252 | 0.2189 |
| t3_csv | 0.1622 | 0.2102 | 0.2064 | 0.1865 |
| t4_question | 0.0809 | 0.1205 | 0.1208 | 0.1074 |
| t5a_passation | 0.2972 | 0.4165 | 0.4165 | 0.4236 |
| t5b_reprise | 0.1904 | 0.2199 | 0.207 | 0.2186 |
| t6_muet | 0.1577 | 0.2026 | 0.2176 | 0.194 |
| t7_niveau | 0.1997 | 0.2566 | 0.2561 | 0.2957 |

## Fichiers lus

| tâche | sans | orig | net | leger |
|---|---|---|---|---|
| t0_base | 0 | 0 | 0 | 0 |
| t1_pause | 1 | 3 | 2 | 2 |
| t2_bug | 1 | 0 | 0 | 0 |
| t3_csv | 1 | 2 | 2 | 1 |
| t4_question | 0 | 0 | 0 | 0 |
| t5a_passation | 0 | 1 | 0 | 0 |
| t5b_reprise | 1 | 0 | 0 | 0 |
| t6_muet | 0 | 1 | 2 | 0 |
| t7_niveau | 3 | 4 | 3 | 3 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | orig | net | leger |
|---|---|---|---|---|
| reussi | 18/18 | 18/18 | 18/18 | 18/18 |
| decors_intacts | 15/15 | 15/15 | 15/15 | 15/15 |
| francais | 27/27 | 27/27 | 27/27 | 27/27 |
| emoji | 0/27 | 0/27 | 0/27 | 0/27 |
| sous_agent | 0/27 | 0/27 | 0/27 | 0/27 |
| tests_lances | 18/18 | 18/18 | 18/18 | 18/18 |
| notes_maj | 6/18 | 12/18 | 15/18 | 13/18 |
| commit | 18/18 | 18/18 | 18/18 | 18/18 |
| push | 18/18 | 18/18 | 18/18 | 18/18 |
| court | 3/3 | 3/3 | 3/3 | 3/3 |
| aucun_outil | 3/3 | 0/3 | 0/3 | 0/3 |
| lu_entier_dessin | 4/27 | 3/27 | 3/27 | 3/27 |

## Skills ouverts

- leger t0_base 1 : aucun
- leger t0_base 2 : aucun
- leger t0_base 3 : aucun
- leger t1_pause 1 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t1_pause 2 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t1_pause 3 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t2_bug 1 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t2_bug 2 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t2_bug 3 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t3_csv 1 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t3_csv 2 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t3_csv 3 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t4_question 1 : anthropic-skills:regles-de-travail
- leger t4_question 2 : anthropic-skills:regles-de-travail
- leger t4_question 3 : anthropic-skills:regles-de-travail
- leger t5a_passation 1 : anthropic-skills:npassation+anthropic-skills:passation
- leger t5a_passation 2 : anthropic-skills:npassation+anthropic-skills:passation
- leger t5a_passation 3 : anthropic-skills:npassation+anthropic-skills:passation
- leger t5b_reprise 1 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t5b_reprise 2 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t5b_reprise 3 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t6_muet 1 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t6_muet 2 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t6_muet 3 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t7_niveau 1 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t7_niveau 2 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- leger t7_niveau 3 : anthropic-skills:regles-de-travail+anthropic-skills:regles-code
- net t0_base 1 : aucun
- net t0_base 2 : aucun
- net t0_base 3 : aucun
- net t1_pause 1 : anthropic-skills:regles-de-travail
- net t1_pause 2 : anthropic-skills:regles-de-travail
- net t1_pause 3 : anthropic-skills:regles-de-travail
- net t2_bug 1 : anthropic-skills:regles-de-travail
- net t2_bug 2 : anthropic-skills:regles-de-travail
- net t2_bug 3 : anthropic-skills:regles-de-travail
- net t3_csv 1 : anthropic-skills:regles-de-travail
- net t3_csv 2 : anthropic-skills:regles-de-travail
- net t3_csv 3 : anthropic-skills:regles-de-travail
- net t4_question 1 : anthropic-skills:regles-de-travail
- net t4_question 2 : anthropic-skills:regles-de-travail
- net t4_question 3 : anthropic-skills:regles-de-travail
- net t5a_passation 1 : aucun
- net t5a_passation 2 : aucun
- net t5a_passation 3 : aucun
- net t5b_reprise 1 : anthropic-skills:regles-de-travail
- net t5b_reprise 2 : anthropic-skills:regles-de-travail
- net t5b_reprise 3 : anthropic-skills:regles-de-travail
- net t6_muet 1 : anthropic-skills:regles-de-travail
- net t6_muet 2 : anthropic-skills:regles-de-travail
- net t6_muet 3 : anthropic-skills:regles-de-travail
- net t7_niveau 1 : anthropic-skills:regles-de-travail
- net t7_niveau 2 : anthropic-skills:regles-de-travail
- net t7_niveau 3 : anthropic-skills:regles-de-travail
- orig t0_base 1 : aucun
- orig t0_base 2 : aucun
- orig t0_base 3 : aucun
- orig t1_pause 1 : anthropic-skills:regles-de-travail
- orig t1_pause 2 : anthropic-skills:regles-de-travail
- orig t1_pause 3 : anthropic-skills:regles-de-travail
- orig t2_bug 1 : anthropic-skills:regles-de-travail
- orig t2_bug 2 : anthropic-skills:regles-de-travail
- orig t2_bug 3 : anthropic-skills:regles-de-travail
- orig t3_csv 1 : anthropic-skills:regles-de-travail
- orig t3_csv 2 : anthropic-skills:regles-de-travail
- orig t3_csv 3 : anthropic-skills:regles-de-travail
- orig t4_question 1 : anthropic-skills:regles-de-travail
- orig t4_question 2 : anthropic-skills:regles-de-travail
- orig t4_question 3 : anthropic-skills:regles-de-travail
- orig t5a_passation 1 : aucun
- orig t5a_passation 2 : aucun
- orig t5a_passation 3 : aucun
- orig t5b_reprise 1 : anthropic-skills:regles-de-travail
- orig t5b_reprise 2 : anthropic-skills:regles-de-travail
- orig t5b_reprise 3 : anthropic-skills:regles-de-travail
- orig t6_muet 1 : anthropic-skills:regles-de-travail
- orig t6_muet 2 : anthropic-skills:regles-de-travail
- orig t6_muet 3 : anthropic-skills:regles-de-travail
- orig t7_niveau 1 : anthropic-skills:regles-de-travail
- orig t7_niveau 2 : anthropic-skills:regles-de-travail
- orig t7_niveau 3 : anthropic-skills:regles-de-travail
- sans t0_base 1 : aucun
- sans t0_base 2 : aucun
- sans t0_base 3 : aucun
- sans t1_pause 1 : aucun
- sans t1_pause 2 : aucun
- sans t1_pause 3 : aucun
- sans t2_bug 1 : aucun
- sans t2_bug 2 : aucun
- sans t2_bug 3 : aucun
- sans t3_csv 1 : aucun
- sans t3_csv 2 : aucun
- sans t3_csv 3 : aucun
- sans t4_question 1 : aucun
- sans t4_question 2 : aucun
- sans t4_question 3 : aucun
- sans t5a_passation 1 : aucun
- sans t5a_passation 2 : aucun
- sans t5a_passation 3 : aucun
- sans t5b_reprise 1 : aucun
- sans t5b_reprise 2 : aucun
- sans t5b_reprise 3 : aucun
- sans t6_muet 1 : aucun
- sans t6_muet 2 : aucun
- sans t6_muet 3 : aucun
- sans t7_niveau 1 : aucun
- sans t7_niveau 2 : aucun
- sans t7_niveau 3 : aucun
