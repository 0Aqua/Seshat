# Résumé series-045

Base fixe de Claude Code (retirée à chaque étape) : 37523 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 4 | 460 | 1550 |
| t1_pause | 34162 | 43383 | 37382 |
| t2_bug | 11552 | 19271 | 21940 |
| t3_csv | 9803 | 26996 | 21495 |
| t4_question | 192 | 694 | 1759 |
| t5a_passation | 12893 | 47304 | 32337 |
| t5b_reprise | 17309 | 26295 | 21905 |
| t6_muet | 17775 | 20274 | 26670 |
| t7_niveau | 22398 | 27642 | 27151 |
| t8_split | 10584 | 23811 | 19588 |

## Tokens bruts lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 37523 | 37979 | 39069 |
| t1_pause | 182394 | 191227 | 260330 |
| t2_bug | 197780 | 205455 | 207933 |
| t3_csv | 158267 | 250144 | 207369 |
| t4_question | 37554 | 38006 | 39095 |
| t5a_passation | 49255 | 159259 | 143944 |
| t5b_reprise | 165398 | 212158 | 170362 |
| t6_muet | 241535 | 206549 | 250304 |
| t7_niveau | 245618 | 213190 | 212597 |
| t8_split | 120941 | 247142 | 205424 |

## Étapes

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1 | 1 | 1 |
| t1_pause | 4 | 4 | 6 |
| t2_bug | 5 | 5 | 5 |
| t3_csv | 4 | 6 | 5 |
| t4_question | 1 | 1 | 1 |
| t5a_passation | 1 | 3 | 3 |
| t5b_reprise | 4 | 5 | 4 |
| t6_muet | 6 | 5 | 6 |
| t7_niveau | 6 | 5 | 5 |
| t8_split | 3 | 6 | 5 |

## Durée (s)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 2.2 | 2.1 | 2.0 |
| t1_pause | 19 | 21 | 21 |
| t2_bug | 16 | 16 | 18 |
| t3_csv | 17 | 20 | 18 |
| t4_question | 3.9 | 4.0 | 3.5 |
| t5a_passation | 14 | 8.3 | 11 |
| t5b_reprise | 20 | 18 | 17 |
| t6_muet | 17 | 16 | 17 |
| t7_niveau | 19 | 20 | 21 |
| t8_split | 23 | 19 | 18 |

## Coût (USD, prix public)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0785 | 0.0821 | 0.0951 |
| t1_pause | 0.2357 | 0.2695 | 0.2422 |
| t2_bug | 0.1672 | 0.1884 | 0.1956 |
| t3_csv | 0.1641 | 0.2159 | 0.1941 |
| t4_question | 0.0816 | 0.0863 | 0.099 |
| t5a_passation | 0.0378 | 0.0584 | 0.0637 |
| t5b_reprise | 0.1894 | 0.2085 | 0.1922 |
| t6_muet | 0.1846 | 0.1884 | 0.2006 |
| t7_niveau | 0.2045 | 0.2177 | 0.2171 |
| t8_split | 0.1812 | 0.2045 | 0.1882 |

## Fichiers lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0 | 0 | 0 |
| t1_pause | 0 | 1 | 2 |
| t2_bug | 0 | 0 | 1 |
| t3_csv | 1 | 1 | 1 |
| t4_question | 0 | 0 | 0 |
| t5a_passation | 0 | 0 | 0 |
| t5b_reprise | 1 | 0 | 0 |
| t6_muet | 2 | 0 | 1 |
| t7_niveau | 3 | 3 | 3 |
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
