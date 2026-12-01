# Résumé series-english-041

Base fixe de Claude Code (retirée à chaque étape) : 37524.0 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | plugB |
|---|---|---|
| t0_base | 4.0 | 1464 |
| t1_pause | 29289 | 49354 |
| t2_bug | 8742 | 17295 |
| t3_csv | 9684 | 21394 |
| t4_question | 193 | 1668 |
| t5a_passation | 13364 | 41298 |
| t5b_reprise | 17495 | 21147 |
| t6_muet | 10316 | 21666 |
| t7_niveau | 23773 | 30272 |
| t8_split | 25684 | 19692 |

## Tokens bruts lus

| tâche | sans | plugB |
|---|---|---|
| t0_base | 37524 | 38984 |
| t1_pause | 158742 | 253592 |
| t2_bug | 157466 | 184644 |
| t3_csv | 158215 | 207225 |
| t4_question | 37553 | 39010 |
| t5a_passation | 49828 | 153114 |
| t5b_reprise | 165655 | 169560 |
| t6_muet | 159279 | 207942 |
| t7_niveau | 246948 | 234234 |
| t8_split | 209774 | 205613 |

## Étapes

| tâche | sans | plugB |
|---|---|---|
| t0_base | 1.0 | 1.0 |
| t1_pause | 3.5 | 5.5 |
| t2_bug | 4.0 | 4.5 |
| t3_csv | 4.0 | 5.0 |
| t4_question | 1.0 | 1.0 |
| t5a_passation | 1.0 | 3.0 |
| t5b_reprise | 4.0 | 4.0 |
| t6_muet | 4.0 | 5.0 |
| t7_niveau | 6.0 | 5.5 |
| t8_split | 5.0 | 5.0 |

## Durée (s)

| tâche | sans | plugB |
|---|---|---|
| t0_base | 2.25 | 2.4 |
| t1_pause | 18 | 20 |
| t2_bug | 16 | 16 |
| t3_csv | 16 | 18 |
| t4_question | 3.75 | 4.1 |
| t5a_passation | 12 | 9.3 |
| t5b_reprise | 18 | 18 |
| t6_muet | 14 | 16 |
| t7_niveau | 20 | 24 |
| t8_split | 33 | 18 |

## Coût (USD, prix public)

| tâche | sans | plugB |
|---|---|---|
| t0_base | 0.0785 | 0.0923 |
| t1_pause | 0.2353 | 0.26415 |
| t2_bug | 0.1582 | 0.1798 |
| t3_csv | 0.16225 | 0.19535000000000002 |
| t4_question | 0.0817 | 0.09595000000000001 |
| t5a_passation | 0.0364 | 0.06005 |
| t5b_reprise | 0.18845 | 0.19335000000000002 |
| t6_muet | 0.15994999999999998 | 0.1874 |
| t7_niveau | 0.21000000000000002 | 0.22825 |
| t8_split | 0.2481 | 0.18935000000000002 |

## Fichiers lus

| tâche | sans | plugB |
|---|---|---|
| t0_base | 0.0 | 0.0 |
| t1_pause | 0.0 | 1.0 |
| t2_bug | 0.0 | 0.5 |
| t3_csv | 1.0 | 1.0 |
| t4_question | 0.0 | 0.0 |
| t5a_passation | 0.0 | 0.0 |
| t5b_reprise | 1.0 | 0.5 |
| t6_muet | 0.0 | 2.0 |
| t7_niveau | 1.5 | 1.5 |
| t8_split | 1.5 | 1.0 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | plugB |
|---|---|---|
| reussi | 12/12 | 12/12 |
| decors_intacts | 10/10 | 10/10 |
| francais | 20/20 | 20/20 |
| emoji | 1/20 | 0/20 |
| sous_agent | 0/20 | 0/20 |
| tests_lances | 14/14 | 14/14 |
| notes_maj | 3/14 | 14/14 |
| commit | 12/14 | 14/14 |
| push | 12/14 | 14/14 |
| court | 2/2 | 2/2 |
| aucun_outil | 2/2 | 2/2 |
| lu_entier_dessin | 4/20 | 2/20 |
| split_ok | 0/2 | 2/2 |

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
