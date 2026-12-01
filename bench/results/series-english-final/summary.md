# Résumé series-english-final

Base fixe de Claude Code (retirée à chaque étape) : 37525.5 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 4.0 | 460 | 1472 |
| t1_pause | 34058 | 73201 | 34220 |
| t2_bug | 11195 | 21846 | 26249 |
| t3_csv | 9871 | 25737 | 21408 |
| t4_question | 206 | 626 | 1674 |
| t5a_passation | 12864 | 53239 | 36477 |
| t5b_reprise | 17174 | 22881 | 18116 |
| t6_muet | 12126 | 23881 | 24932 |
| t7_niveau | 23508 | 30294 | 32800 |
| t8_split | 18744 | 22177 | 18650 |

## Tokens bruts lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 37526 | 37982 | 38994 |
| t1_pause | 182396 | 295944 | 219696 |
| t2_bug | 197336 | 207938 | 249626 |
| t3_csv | 158340 | 230324 | 207232 |
| t4_question | 37554 | 38008 | 39022 |
| t5a_passation | 49282 | 164982 | 166824 |
| t5b_reprise | 165544 | 190076 | 147850 |
| t6_muet | 179880 | 228844 | 229810 |
| t7_niveau | 246559 | 234521 | 255578 |
| t8_split | 166070 | 226694 | 204582 |

## Étapes

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1.0 | 1.0 | 1.0 |
| t1_pause | 4.0 | 6.0 | 5.0 |
| t2_bug | 5.0 | 5.0 | 6.0 |
| t3_csv | 4.0 | 5.5 | 5.0 |
| t4_question | 1.0 | 1.0 | 1.0 |
| t5a_passation | 1.0 | 3.0 | 3.5 |
| t5b_reprise | 4.0 | 4.5 | 3.5 |
| t6_muet | 4.5 | 5.5 | 5.5 |
| t7_niveau | 6.0 | 5.5 | 6.0 |
| t8_split | 4.0 | 5.5 | 5.0 |

## Durée (s)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 2.3 | 2.65 | 2.2 |
| t1_pause | 15 | 25 | 19 |
| t2_bug | 17 | 17 | 19 |
| t3_csv | 17 | 18 | 19 |
| t4_question | 3.95 | 3.4 | 3.9 |
| t5a_passation | 13 | 10 | 12 |
| t5b_reprise | 17 | 18 | 17 |
| t6_muet | 14 | 16 | 18 |
| t7_niveau | 22 | 21 | 24 |
| t8_split | 27 | 20 | 18 |

## Coût (USD, prix public)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0785 | 0.0821 | 0.0902 |
| t1_pause | 0.2343 | 0.3077 | 0.23020000000000002 |
| t2_bug | 0.16815000000000002 | 0.19185000000000002 | 0.2051 |
| t3_csv | 0.1644 | 0.20634999999999998 | 0.19574999999999998 |
| t4_question | 0.08195 | 0.0849 | 0.0937 |
| t5a_passation | 0.0364 | 0.06545 | 0.0711 |
| t5b_reprise | 0.18505 | 0.20245000000000002 | 0.1848 |
| t6_muet | 0.16315 | 0.1983 | 0.19735 |
| t7_niveau | 0.2111 | 0.22715 | 0.2306 |
| t8_split | 0.21255000000000002 | 0.2023 | 0.1852 |

## Fichiers lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0 | 0.0 | 0.0 |
| t1_pause | 0.0 | 1.5 | 0.5 |
| t2_bug | 0.0 | 0.5 | 0.5 |
| t3_csv | 1.0 | 2.5 | 1.0 |
| t4_question | 0.0 | 0.0 | 0.0 |
| t5a_passation | 0.0 | 0.0 | 0.0 |
| t5b_reprise | 0.5 | 0.0 | 0.0 |
| t6_muet | 0.0 | 2.0 | 1.0 |
| t7_niveau | 3.5 | 1.5 | 3.0 |
| t8_split | 1.0 | 1.0 | 0.5 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v4 | plugB |
|---|---|---|---|
| reussi | 12/12 | 12/12 | 12/12 |
| decors_intacts | 10/10 | 10/10 | 10/10 |
| francais | 20/20 | 20/20 | 20/20 |
| emoji | 0/20 | 0/20 | 0/20 |
| sous_agent | 0/20 | 0/20 | 0/20 |
| tests_lances | 14/14 | 14/14 | 14/14 |
| notes_maj | 1/14 | 14/14 | 13/14 |
| commit | 12/14 | 14/14 | 14/14 |
| push | 12/14 | 14/14 | 14/14 |
| court | 2/2 | 2/2 | 2/2 |
| aucun_outil | 2/2 | 2/2 | 2/2 |
| lu_entier_dessin | 3/20 | 2/20 | 1/20 |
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
- v4 t8_split 1 : anthropic-skills:handoff+anthropic-skills:work-rules
- v4 t8_split 2 : anthropic-skills:handoff+anthropic-skills:work-rules
