# Résumé series-english-final

Base fixe de Claude Code (retirée à chaque étape) : 37524 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 4 | 461 | 1472 |
| t1_pause | 33840 | 74260 | 38449 |
| t2_bug | 11114 | 22114 | 21817 |
| t3_csv | 10041 | 27944 | 21369 |
| t4_question | 218 | 627 | 1663 |
| t5a_passation | 12814 | 52595 | 34397 |
| t5b_reprise | 15028 | 26557 | 14974 |
| t6_muet | 14474 | 20540 | 23193 |
| t7_niveau | 29556 | 28893 | 32423 |
| t8_split | 10706 | 23801 | 18271 |

## Tokens bruts lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 37524 | 37981 | 38992 |
| t1_pause | 182193 | 297080 | 223847 |
| t2_bug | 197260 | 208085 | 207780 |
| t3_csv | 158430 | 251197 | 207247 |
| t4_question | 37554 | 38006 | 39020 |
| t5a_passation | 49135 | 164478 | 145966 |
| t5b_reprise | 163521 | 212402 | 126042 |
| t6_muet | 200911 | 206891 | 209278 |
| t7_niveau | 289847 | 214382 | 255375 |
| t8_split | 121231 | 247201 | 204287 |

## Étapes

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1 | 1 | 1 |
| t1_pause | 4 | 6 | 5 |
| t2_bug | 5 | 5 | 5 |
| t3_csv | 4 | 6 | 5 |
| t4_question | 1 | 1 | 1 |
| t5a_passation | 1 | 3 | 3 |
| t5b_reprise | 4 | 5 | 3 |
| t6_muet | 5 | 5 | 5 |
| t7_niveau | 7 | 5 | 6 |
| t8_split | 3 | 6 | 5 |

## Durée (s)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 2.5 | 2.0 | 2.4 |
| t1_pause | 15 | 24 | 20 |
| t2_bug | 17 | 18 | 18 |
| t3_csv | 17 | 20 | 18 |
| t4_question | 4.3 | 3.5 | 3.8 |
| t5a_passation | 14 | 8.4 | 12 |
| t5b_reprise | 17 | 19 | 16 |
| t6_muet | 15 | 15 | 18 |
| t7_niveau | 24 | 20 | 23 |
| t8_split | 21 | 19 | 18 |

## Coût (USD, prix public)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0785 | 0.0821 | 0.0902 |
| t1_pause | 0.2326 | 0.3055 | 0.2402 |
| t2_bug | 0.168 | 0.1948 | 0.1963 |
| t3_csv | 0.1663 | 0.213 | 0.1944 |
| t4_question | 0.0822 | 0.0849 | 0.0935 |
| t5a_passation | 0.0384 | 0.0612 | 0.0657 |
| t5b_reprise | 0.1753 | 0.2096 | 0.1777 |
| t6_muet | 0.1712 | 0.1898 | 0.1966 |
| t7_niveau | 0.2285 | 0.2221 | 0.226 |
| t8_split | 0.1789 | 0.2026 | 0.1819 |

## Fichiers lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0 | 0 | 0 |
| t1_pause | 0 | 2 | 0 |
| t2_bug | 0 | 1 | 1 |
| t3_csv | 1 | 3 | 1 |
| t4_question | 0 | 0 | 0 |
| t5a_passation | 0 | 0 | 0 |
| t5b_reprise | 0 | 0 | 0 |
| t6_muet | 0 | 2 | 0 |
| t7_niveau | 4 | 3 | 3 |
| t8_split | 1 | 1 | 0 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v4 | plugB |
|---|---|---|---|
| reussi | 6/6 | 6/6 | 6/6 |
| decors_intacts | 5/5 | 5/5 | 5/5 |
| francais | 10/10 | 10/10 | 10/10 |
| emoji | 0/10 | 0/10 | 0/10 |
| sous_agent | 0/10 | 0/10 | 0/10 |
| tests_lances | 7/7 | 7/7 | 7/7 |
| notes_maj | 1/7 | 7/7 | 7/7 |
| commit | 6/7 | 7/7 | 7/7 |
| push | 6/7 | 7/7 | 7/7 |
| court | 1/1 | 1/1 | 1/1 |
| aucun_outil | 1/1 | 1/1 | 1/1 |
| lu_entier_dessin | 1/10 | 1/10 | 1/10 |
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
