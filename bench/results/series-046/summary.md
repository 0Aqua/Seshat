# Résumé series-046

Base fixe de Claude Code (retirée à chaque étape) : 37519 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 4 | 462 | 1701 |
| t1_pause | 46651 | 59242 | 31559 |
| t2_bug | 11871 | 22540 | 22362 |
| t3_csv | 9705 | 25176 | 22682 |
| t4_question | 198 | 625 | 1914 |
| t5a_passation | 13892 | 53551 | 28994 |
| t5b_reprise | 18291 | 19759 | 16016 |
| t6_muet | 13744 | 27836 | 17156 |
| t7_niveau | 23015 | 30592 | 36160 |
| t8_split | 18836 | 26098 | 23622 |

## Tokens bruts lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 37519 | 37977 | 39216 |
| t1_pause | 231972 | 244689 | 216993 |
| t2_bug | 197882 | 208551 | 208444 |
| t3_csv | 158147 | 210686 | 208499 |
| t4_question | 37546 | 37998 | 39243 |
| t5a_passation | 50173 | 165180 | 140937 |
| t5b_reprise | 166514 | 168186 | 126926 |
| t6_muet | 200166 | 251495 | 165991 |
| t7_niveau | 246106 | 215585 | 258676 |
| t8_split | 165933 | 249230 | 209292 |

## Étapes

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1 | 1 | 1 |
| t1_pause | 5 | 5 | 5 |
| t2_bug | 5 | 5 | 5 |
| t3_csv | 4 | 5 | 5 |
| t4_question | 1 | 1 | 1 |
| t5a_passation | 1 | 3 | 3 |
| t5b_reprise | 4 | 4 | 3 |
| t6_muet | 5 | 6 | 4 |
| t7_niveau | 6 | 5 | 6 |
| t8_split | 4 | 6 | 5 |

## Durée (s)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 2.1 | 2.5 | 2.3 |
| t1_pause | 23 | 21 | 22 |
| t2_bug | 18 | 17 | 17 |
| t3_csv | 16 | 20 | 17 |
| t4_question | 4.4 | 4.6 | 4.6 |
| t5a_passation | 13 | 12 | 8.7 |
| t5b_reprise | 18 | 17 | 17 |
| t6_muet | 15 | 18 | 16 |
| t7_niveau | 21 | 25 | 26 |
| t8_split | 30 | 20 | 20 |

## Coût (USD, prix public)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0785 | 0.0821 | 0.0963 |
| t1_pause | 0.2607 | 0.2919 | 0.2249 |
| t2_bug | 0.1718 | 0.1945 | 0.1931 |
| t3_csv | 0.1635 | 0.2112 | 0.1977 |
| t4_question | 0.0818 | 0.0894 | 0.0958 |
| t5a_passation | 0.0398 | 0.0698 | 0.055 |
| t5b_reprise | 0.1894 | 0.1986 | 0.1839 |
| t6_muet | 0.1701 | 0.2046 | 0.1761 |
| t7_niveau | 0.2085 | 0.2383 | 0.241 |
| t8_split | 0.2226 | 0.2233 | 0.2064 |

## Fichiers lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0 | 0 | 0 |
| t1_pause | 1 | 1 | 1 |
| t2_bug | 0 | 0 | 1 |
| t3_csv | 1 | 2 | 1 |
| t4_question | 0 | 0 | 0 |
| t5a_passation | 0 | 0 | 0 |
| t5b_reprise | 1 | 0 | 0 |
| t6_muet | 0 | 0 | 2 |
| t7_niveau | 3 | 3 | 4 |
| t8_split | 1 | 1 | 1 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v4 | plugB |
|---|---|---|---|
| reussi | 6/6 | 6/6 | 6/6 |
| decors_intacts | 5/5 | 5/5 | 5/5 |
| francais | 10/10 | 10/10 | 10/10 |
| emoji | 0/10 | 0/10 | 0/10 |
| sous_agent | 0/10 | 0/10 | 0/10 |
| tests_lances | 7/7 | 7/7 | 7/7 |
| notes_maj | 3/7 | 7/7 | 7/7 |
| commit | 6/7 | 7/7 | 7/7 |
| push | 6/7 | 7/7 | 7/7 |
| court | 1/1 | 1/1 | 1/1 |
| aucun_outil | 1/1 | 1/1 | 1/1 |
| lu_entier_dessin | 2/10 | 1/10 | 0/10 |
| split_ok | 0/1 | 1/1 | 1/1 |

## Skills ouverts

- plugB t0_base 1 : aucun
- plugB t1_pause 1 : aucun
- plugB t2_bug 1 : aucun
- plugB t3_csv 1 : aucun
- plugB t4_question 1 : aucun
- plugB t5a_passation 1 : seshat:handoff
- plugB t5b_reprise 1 : aucun
- plugB t6_muet 1 : aucun
- plugB t7_niveau 1 : aucun
- plugB t8_split 1 : seshat:handoff
- sans t0_base 1 : aucun
- sans t1_pause 1 : aucun
- sans t2_bug 1 : aucun
- sans t3_csv 1 : aucun
- sans t4_question 1 : aucun
- sans t5a_passation 1 : aucun
- sans t5b_reprise 1 : aucun
- sans t6_muet 1 : aucun
- sans t7_niveau 1 : aucun
- sans t8_split 1 : aucun
- v4 t0_base 1 : aucun
- v4 t1_pause 1 : anthropic-skills:work-rules
- v4 t2_bug 1 : anthropic-skills:work-rules
- v4 t3_csv 1 : anthropic-skills:work-rules
- v4 t4_question 1 : aucun
- v4 t5a_passation 1 : anthropic-skills:handoff
- v4 t5b_reprise 1 : anthropic-skills:work-rules
- v4 t6_muet 1 : anthropic-skills:work-rules
- v4 t7_niveau 1 : anthropic-skills:work-rules
- v4 t8_split 1 : anthropic-skills:handoff+anthropic-skills:work-rules
