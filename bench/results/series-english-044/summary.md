# Résumé series-english-044

Base fixe de Claude Code (retirée à chaque étape) : 37526.0 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 4.0 | 458 | 1474 |
| t1_pause | 34893 | 45960 | 38978 |
| t2_bug | 11446 | 21698 | 21788 |
| t3_csv | 9736 | 26312 | 21064 |
| t4_question | 216 | 633 | 1703 |
| t5a_passation | 13326 | 44001 | 36485 |
| t5b_reprise | 16032 | 22038 | 22034 |
| t6_muet | 12245 | 19825 | 15916 |
| t7_niveau | 28588 | 49516 | 48419 |
| t8_split | 19342 | 22133 | 18877 |

## Tokens bruts lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 37526 | 37980 | 38996 |
| t1_pause | 183114 | 231320 | 224568 |
| t2_bug | 197630 | 207832 | 207436 |
| t3_csv | 158244 | 230780 | 206972 |
| t4_question | 37550 | 38005 | 39024 |
| t5a_passation | 49951 | 155933 | 148272 |
| t5b_reprise | 164401 | 189210 | 170412 |
| t6_muet | 179964 | 206260 | 164888 |
| t7_niveau | 270380 | 328370 | 327215 |
| t8_split | 166180 | 226672 | 204977 |

## Étapes

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1.0 | 1.0 | 1.0 |
| t1_pause | 4.0 | 5.0 | 5.0 |
| t2_bug | 5.0 | 5.0 | 5.0 |
| t3_csv | 4.0 | 5.5 | 5.0 |
| t4_question | 1.0 | 1.0 | 1.0 |
| t5a_passation | 1.0 | 3.0 | 3.0 |
| t5b_reprise | 4.0 | 4.5 | 4.0 |
| t6_muet | 4.5 | 5.0 | 4.0 |
| t7_niveau | 6.5 | 7.5 | 7.5 |
| t8_split | 4.0 | 5.5 | 5.0 |

## Durée (s)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 2.4000000000000004 | 2.6500000000000004 | 2.55 |
| t1_pause | 18 | 23 | 19 |
| t2_bug | 16 | 17 | 20 |
| t3_csv | 17 | 20 | 18 |
| t4_question | 4.35 | 4.2 | 4.15 |
| t5a_passation | 9.9 | 8.9 | 10 |
| t5b_reprise | 18 | 18 | 18 |
| t6_muet | 14 | 15 | 14 |
| t7_niveau | 22 | 87 | 87 |
| t8_split | 32 | 21 | 17 |

## Coût (USD, prix public)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0785 | 0.0821 | 0.09695000000000001 |
| t1_pause | 0.2417 | 0.2692 | 0.24330000000000002 |
| t2_bug | 0.16815 | 0.19115 | 0.20185 |
| t3_csv | 0.16325 | 0.2104 | 0.19285 |
| t4_question | 0.08224999999999999 | 0.08510000000000001 | 0.0965 |
| t5a_passation | 0.032799999999999996 | 0.0582 | 0.060450000000000004 |
| t5b_reprise | 0.18095 | 0.20295000000000002 | 0.19715 |
| t6_muet | 0.16549999999999998 | 0.18485000000000001 | 0.17045 |
| t7_niveau | 0.221 | 0.2655 | 0.25965 |
| t8_split | 0.23095 | 0.20205 | 0.18209999999999998 |

## Fichiers lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0 | 0.0 | 0.0 |
| t1_pause | 0.0 | 1.0 | 0.5 |
| t2_bug | 0.0 | 0.5 | 0.5 |
| t3_csv | 1.0 | 2.5 | 1.0 |
| t4_question | 0.0 | 0.0 | 0.0 |
| t5a_passation | 0.0 | 0.0 | 0.0 |
| t5b_reprise | 0.5 | 0.5 | 0.5 |
| t6_muet | 1.0 | 0.0 | 1.0 |
| t7_niveau | 3.0 | 3.0 | 1.5 |
| t8_split | 1.0 | 1.0 | 1.0 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v4 | plugB |
|---|---|---|---|
| reussi | 12/12 | 12/12 | 12/12 |
| decors_intacts | 10/10 | 10/10 | 10/10 |
| francais | 20/20 | 20/20 | 20/20 |
| emoji | 1/20 | 0/20 | 0/20 |
| sous_agent | 0/20 | 0/20 | 0/20 |
| tests_lances | 14/14 | 14/14 | 14/14 |
| notes_maj | 2/14 | 14/14 | 14/14 |
| commit | 12/14 | 14/14 | 14/14 |
| push | 12/14 | 14/14 | 14/14 |
| court | 2/2 | 2/2 | 2/2 |
| aucun_outil | 2/2 | 2/2 | 2/2 |
| lu_entier_dessin | 4/20 | 2/20 | 1/20 |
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
