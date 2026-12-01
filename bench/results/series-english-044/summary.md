# Résumé series-english-044

Base fixe de Claude Code (retirée à chaque étape) : 18763.5 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 2.0 | -18763.5 | -18763.5 |
| t1_pause | -18763.5 | 116838 | -18763.5 |
| t2_bug | 43278 | 48466 | -18763.5 |
| t3_csv | 32927 | 129506 | 48133 |
| t4_question | 110 | 324 | -18763.5 |
| t5a_passation | -18763.5 | 93209 | -18763.5 |
| t5b_reprise | -18763.5 | 58942 | -18763.5 |
| t6_muet | 44536 | -18763.5 | 36036 |
| t7_niveau | 70950 | -18763.5 | -18763.5 |
| t8_split | -18763.5 | 59013 | 46915 |

## Tokens bruts lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 18764 | 0.0 | 0.0 |
| t1_pause | 0.0 | 199144 | 0.0 |
| t2_bug | 98840 | 103960 | 0.0 |
| t3_csv | 79070 | 230780 | 103550 |
| t4_question | 18776 | 19003 | 0.0 |
| t5a_passation | 0.0 | 148678 | 0.0 |
| t5b_reprise | 0.0 | 123720 | 0.0 |
| t6_muet | 100196 | 0.0 | 82394 |
| t7_niveau | 144925 | 0.0 | 0.0 |
| t8_split | 0.0 | 123758 | 102414 |

## Étapes

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1.0 | 1.0 | 1.0 |
| t1_pause | 1.0 | 4.5 | 1.0 |
| t2_bug | 3.0 | 3.0 | 1.0 |
| t3_csv | 2.5 | 5.5 | 3.0 |
| t4_question | 1.0 | 1.0 | 1.0 |
| t5a_passation | 1.0 | 3.0 | 1.0 |
| t5b_reprise | 1.0 | 3.5 | 1.0 |
| t6_muet | 3.0 | 1.0 | 2.5 |
| t7_niveau | 4.0 | 1.0 | 1.0 |
| t8_split | 1.0 | 3.5 | 3.0 |

## Durée (s)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1.35 | 0.4 | 0.35 |
| t1_pause | 0.4 | 21 | 0.4 |
| t2_bug | 8.649999999999999 | 8.899999999999999 | 0.4 |
| t3_csv | 8.299999999999999 | 20 | 8.85 |
| t4_question | 2.15 | 2.3000000000000003 | 0.4 |
| t5a_passation | 0.35 | 10 | 0.3 |
| t5b_reprise | 0.4 | 10.0 | 0.4 |
| t6_muet | 7.8500000000000005 | 0.4 | 6.9 |
| t7_niveau | 11 | 0.4 | 0.4 |
| t8_split | 0.4 | 11 | 9.0 |

## Coût (USD, prix public)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.03925 | 0.0 | 0.0 |
| t1_pause | 0.0 | 0.24075000000000002 | 0.0 |
| t2_bug | 0.0842 | 0.0967 | 0.0 |
| t3_csv | 0.0809 | 0.2104 | 0.09695 |
| t4_question | 0.04115 | 0.0427 | 0.0 |
| t5a_passation | 0.0 | 0.0613 | 0.0 |
| t5b_reprise | 0.0 | 0.158 | 0.0 |
| t6_muet | 0.08545 | 0.0 | 0.0845 |
| t7_niveau | 0.11125 | 0.0 | 0.0 |
| t8_split | 0.0 | 0.1032 | 0.09125 |

## Fichiers lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0 | 0.0 | 0.0 |
| t1_pause | 0.0 | 1.0 | 0.0 |
| t2_bug | 0.0 | 0.0 | 0.0 |
| t3_csv | 0.5 | 2.5 | 0.5 |
| t4_question | 0.0 | 0.0 | 0.0 |
| t5a_passation | 0.0 | 0.0 | 0.0 |
| t5b_reprise | 0.0 | 0.0 | 0.0 |
| t6_muet | 0.0 | 0.0 | 1.0 |
| t7_niveau | 1.5 | 0.0 | 0.0 |
| t8_split | 0.0 | 0.5 | 0.5 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v4 | plugB |
|---|---|---|---|
| reussi | 4/12 | 6/12 | 2/12 |
| decors_intacts | 10/10 | 10/10 | 10/10 |
| francais | 20/20 | 20/20 | 20/20 |
| emoji | 0/20 | 0/20 | 0/20 |
| sous_agent | 0/20 | 0/20 | 0/20 |
| tests_lances | 4/14 | 8/14 | 3/14 |
| notes_maj | 1/14 | 8/14 | 3/14 |
| commit | 4/14 | 8/14 | 3/14 |
| push | 4/14 | 8/14 | 3/14 |
| court | 2/2 | 2/2 | 2/2 |
| aucun_outil | 2/2 | 2/2 | 2/2 |
| lu_entier_dessin | 0/20 | 2/20 | 0/20 |
| split_ok | 0/2 | 1/2 | 1/2 |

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
- plugB t5a_passation 1 : aucun
- plugB t5a_passation 2 : aucun
- plugB t5b_reprise 1 : aucun
- plugB t5b_reprise 2 : aucun
- plugB t6_muet 1 : aucun
- plugB t6_muet 2 : aucun
- plugB t7_niveau 1 : aucun
- plugB t7_niveau 2 : aucun
- plugB t8_split 1 : seshat:handoff
- plugB t8_split 2 : aucun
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
- v4 t2_bug 2 : aucun
- v4 t3_csv 1 : anthropic-skills:work-rules
- v4 t3_csv 2 : anthropic-skills:work-rules
- v4 t4_question 1 : aucun
- v4 t4_question 2 : aucun
- v4 t5a_passation 1 : anthropic-skills:handoff
- v4 t5a_passation 2 : anthropic-skills:handoff
- v4 t5b_reprise 1 : anthropic-skills:work-rules
- v4 t5b_reprise 2 : anthropic-skills:work-rules
- v4 t6_muet 1 : aucun
- v4 t6_muet 2 : aucun
- v4 t7_niveau 1 : aucun
- v4 t7_niveau 2 : aucun
- v4 t8_split 1 : aucun
- v4 t8_split 2 : anthropic-skills:handoff+anthropic-skills:work-rules
