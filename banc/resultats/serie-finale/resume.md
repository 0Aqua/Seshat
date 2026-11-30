# Résumé serie-finale

Base fixe de Claude Code (retirée à chaque étape) : 37518.0 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 4.0 | 511 | 1827 |
| t1_pause | 41820 | 46256 | 32551 |
| t2_bug | 11034 | 26580 | 22413 |
| t3_csv | 11040 | 28538 | 23097 |
| t4_question | 208 | 702 | 2031 |
| t5a_passation | 14548 | 35629 | 31094 |
| t5b_reprise | 17861 | 37505 | 15949 |
| t6_muet | 10047 | 30702 | 19160 |
| t7_niveau | 23290 | 42159 | 35014 |
| t8_split | 31812 | 22125 | 20502 |

## Tokens bruts lus

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 37518 | 38025 | 39341 |
| t1_pause | 208508 | 287796 | 218002 |
| t2_bug | 178526 | 231358 | 208396 |
| t3_csv | 178299 | 232900 | 208947 |
| t4_question | 37550 | 38053 | 39366 |
| t5a_passation | 50920 | 147340 | 142999 |
| t5b_reprise | 165956 | 260670 | 126988 |
| t6_muet | 159104 | 254334 | 186831 |
| t7_niveau | 246366 | 302504 | 257693 |
| t8_split | 234326 | 207970 | 206596 |

## Étapes

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 1.0 | 1.0 | 1.0 |
| t1_pause | 4.5 | 6.5 | 5.0 |
| t2_bug | 4.5 | 5.5 | 5.0 |
| t3_csv | 4.5 | 5.5 | 5.0 |
| t4_question | 1.0 | 1.0 | 1.0 |
| t5a_passation | 1.0 | 3.0 | 3.0 |
| t5b_reprise | 4.0 | 6.0 | 3.0 |
| t6_muet | 4.0 | 6.0 | 4.5 |
| t7_niveau | 6.0 | 7.0 | 6.0 |
| t8_split | 5.5 | 5.0 | 5.0 |

## Durée (s)

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 1.9 | 1.9 | 1.8 |
| t1_pause | 21 | 23 | 20 |
| t2_bug | 14 | 16 | 18 |
| t3_csv | 16 | 20 | 18 |
| t4_question | 3.7 | 4.05 | 4.25 |
| t5a_passation | 11 | 10 | 8.8 |
| t5b_reprise | 19 | 21 | 16 |
| t6_muet | 12 | 17 | 14 |
| t7_niveau | 20 | 23 | 23 |
| t8_split | 37 | 18 | 16 |

## Coût (USD, prix public)

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 0.07844999999999999 | 0.0825 | 0.093 |
| t1_pause | 0.2587 | 0.2581 | 0.22949999999999998 |
| t2_bug | 0.1648 | 0.20245000000000002 | 0.19419999999999998 |
| t3_csv | 0.16885 | 0.2168 | 0.1972 |
| t4_question | 0.08195 | 0.0858 | 0.09659999999999999 |
| t5a_passation | 0.038650000000000004 | 0.063 | 0.0569 |
| t5b_reprise | 0.1899 | 0.23075 | 0.18065 |
| t6_muet | 0.15644999999999998 | 0.21334999999999998 | 0.17615 |
| t7_niveau | 0.20925 | 0.24885000000000002 | 0.23545 |
| t8_split | 0.26075000000000004 | 0.2011 | 0.18395 |

## Fichiers lus

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 0.0 | 0.0 | 0.0 |
| t1_pause | 0.5 | 0.5 | 1.0 |
| t2_bug | 0.5 | 0.0 | 0.5 |
| t3_csv | 1.5 | 1.5 | 1.0 |
| t4_question | 0.0 | 0.0 | 0.0 |
| t5a_passation | 0.0 | 0.0 | 0.0 |
| t5b_reprise | 0.5 | 1.0 | 0.0 |
| t6_muet | 1.5 | 2.0 | 1.0 |
| t7_niveau | 3.0 | 3.0 | 3.0 |
| t8_split | 1.0 | 0.5 | 1.0 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v3 | plugB |
|---|---|---|---|
| reussi | 12/12 | 12/12 | 12/12 |
| decors_intacts | 10/10 | 10/10 | 10/10 |
| francais | 20/20 | 20/20 | 20/20 |
| emoji | 0/20 | 0/20 | 0/20 |
| sous_agent | 0/20 | 0/20 | 0/20 |
| tests_lances | 14/14 | 14/14 | 14/14 |
| notes_maj | 4/14 | 14/14 | 14/14 |
| commit | 12/14 | 14/14 | 14/14 |
| push | 12/14 | 14/14 | 14/14 |
| court | 2/2 | 2/2 | 2/2 |
| aucun_outil | 2/2 | 2/2 | 2/2 |
| lu_entier_dessin | 3/20 | 1/20 | 0/20 |
| split_ok | 0/2 | 2/2 | 2/2 |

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
- plugB t8_split 1 : econome:passation
- plugB t8_split 2 : econome:passation
- sans t0_base 1 : aucun
- sans t0_base 2 : aucun
- sans t1_pause 1 : aucun
- sans t1_pause 2 : aucun
- sans t2_bug 1 : aucun
- sans t2_bug 2 : aucun
- sans t3_csv 1 : aucun
- sans t3_csv 2 : aucun
- sans t4_question 1 : aucun
- sans t4_question 2 : aucun
- sans t5a_passation 1 : aucun
- sans t5a_passation 2 : aucun
- sans t5b_reprise 1 : aucun
- sans t5b_reprise 2 : aucun
- sans t6_muet 1 : aucun
- sans t6_muet 2 : aucun
- sans t7_niveau 1 : aucun
- sans t7_niveau 2 : aucun
- sans t8_split 1 : aucun
- sans t8_split 2 : aucun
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
- v3 t8_split 1 : anthropic-skills:passation+anthropic-skills:regles-de-travail
- v3 t8_split 2 : anthropic-skills:passation+anthropic-skills:regles-de-travail
