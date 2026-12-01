# Résumé series-english-043

Base fixe de Claude Code (retirée à chaque étape) : 37526.0 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 4.0 | 460 | 1467 |
| t1_pause | 40992 | 56390 | 45111 |
| t2_bug | 8358 | 22533 | 23528 |
| t3_csv | 10824 | 24134 | 21156 |
| t4_question | 205 | 644 | 1698 |
| t5a_passation | 13843 | 48228 | 37732 |
| t5b_reprise | 17281 | 22022 | 23916 |
| t6_muet | 10362 | 22720 | 16372 |
| t7_niveau | 17923 | 38416 | 30006 |
| t8_split | 27581 | 17060 | 19574 |

## Tokens bruts lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 37526 | 37982 | 38989 |
| t1_pause | 207740 | 241788 | 249322 |
| t2_bug | 157172 | 227412 | 228202 |
| t3_csv | 159315 | 209884 | 206986 |
| t4_question | 37552 | 38006 | 39014 |
| t5a_passation | 50319 | 160033 | 149708 |
| t5b_reprise | 165446 | 189308 | 191032 |
| t6_muet | 159398 | 227717 | 165182 |
| t7_niveau | 203800 | 279878 | 234023 |
| t8_split | 211570 | 202946 | 205562 |

## Étapes

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1.0 | 1.0 | 1.0 |
| t1_pause | 4.5 | 5.0 | 5.5 |
| t2_bug | 4.0 | 5.5 | 5.5 |
| t3_csv | 4.0 | 5.0 | 5.0 |
| t4_question | 1.0 | 1.0 | 1.0 |
| t5a_passation | 1.0 | 3.0 | 3.0 |
| t5b_reprise | 4.0 | 4.5 | 4.5 |
| t6_muet | 4.0 | 5.5 | 4.0 |
| t7_niveau | 5.0 | 6.5 | 5.5 |
| t8_split | 5.0 | 5.0 | 5.0 |

## Durée (s)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 2.35 | 2.15 | 2.5 |
| t1_pause | 19 | 22 | 21 |
| t2_bug | 14 | 19 | 19 |
| t3_csv | 16 | 19 | 18 |
| t4_question | 4.25 | 4.1 | 4.3 |
| t5a_passation | 11 | 9.8 | 8.45 |
| t5b_reprise | 20 | 16 | 18 |
| t6_muet | 13 | 16 | 15 |
| t7_niveau | 19 | 25 | 23 |
| t8_split | 36 | 18 | 18 |

## Coût (USD, prix public)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0785 | 0.08215 | 0.0902 |
| t1_pause | 0.25325 | 0.2808 | 0.2555 |
| t2_bug | 0.1557 | 0.19585 | 0.19879999999999998 |
| t3_csv | 0.16785 | 0.20515 | 0.19440000000000002 |
| t4_question | 0.082 | 0.08535000000000001 | 0.0943 |
| t5a_passation | 0.036750000000000005 | 0.0628 | 0.055150000000000005 |
| t5b_reprise | 0.1884 | 0.1984 | 0.198 |
| t6_muet | 0.1597 | 0.19435 | 0.17595 |
| t7_niveau | 0.1922 | 0.24509999999999998 | 0.22665000000000002 |
| t8_split | 0.25139999999999996 | 0.18669999999999998 | 0.18735000000000002 |

## Fichiers lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0 | 0.0 | 0.0 |
| t1_pause | 0.5 | 1.0 | 1.0 |
| t2_bug | 0.0 | 0.5 | 0.5 |
| t3_csv | 1.0 | 2.0 | 1.0 |
| t4_question | 0.0 | 0.0 | 0.0 |
| t5a_passation | 0.0 | 0.5 | 0.0 |
| t5b_reprise | 1.0 | 0.0 | 0.5 |
| t6_muet | 1.0 | 0.0 | 0.5 |
| t7_niveau | 1.5 | 1.5 | 1.5 |
| t8_split | 1.0 | 1.0 | 1.0 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v4 | plugB |
|---|---|---|---|
| reussi | 12/12 | 12/12 | 12/12 |
| decors_intacts | 10/10 | 10/10 | 10/10 |
| francais | 20/20 | 20/20 | 20/20 |
| emoji | 2/20 | 0/20 | 0/20 |
| sous_agent | 0/20 | 0/20 | 0/20 |
| tests_lances | 14/14 | 14/14 | 14/14 |
| notes_maj | 3/14 | 12/14 | 14/14 |
| commit | 12/14 | 14/14 | 14/14 |
| push | 12/14 | 14/14 | 14/14 |
| court | 2/2 | 2/2 | 2/2 |
| aucun_outil | 2/2 | 2/2 | 2/2 |
| lu_entier_dessin | 4/20 | 2/20 | 2/20 |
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
- plugB t5a_passation 1 : seshat:handoff
- plugB t5a_passation 2 : seshat:handoff
- plugB t5b_reprise 1 : aucun
- plugB t5b_reprise 2 : aucun
- plugB t6_muet 1 : aucun
- plugB t6_muet 2 : aucun
- plugB t7_niveau 1 : aucun
- plugB t7_niveau 2 : aucun
- plugB t8_split 1 : seshat:handoff
- plugB t8_split 2 : seshat:handoff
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
- v4 t0_base 1 : aucun
- v4 t0_base 2 : aucun
- v4 t1_pause 1 : anthropic-skills:work-rules
- v4 t1_pause 2 : anthropic-skills:work-rules
- v4 t2_bug 1 : anthropic-skills:work-rules
- v4 t2_bug 2 : anthropic-skills:work-rules
- v4 t3_csv 1 : anthropic-skills:work-rules
- v4 t3_csv 2 : anthropic-skills:work-rules
- v4 t4_question 1 : aucun
- v4 t4_question 2 : aucun
- v4 t5a_passation 1 : anthropic-skills:handoff
- v4 t5a_passation 2 : anthropic-skills:handoff
- v4 t5b_reprise 1 : anthropic-skills:work-rules
- v4 t5b_reprise 2 : anthropic-skills:work-rules
- v4 t6_muet 1 : anthropic-skills:work-rules
- v4 t6_muet 2 : anthropic-skills:work-rules
- v4 t7_niveau 1 : anthropic-skills:work-rules
- v4 t7_niveau 2 : anthropic-skills:work-rules
- v4 t8_split 1 : anthropic-skills:handoff
- v4 t8_split 2 : anthropic-skills:handoff+anthropic-skills:work-rules
