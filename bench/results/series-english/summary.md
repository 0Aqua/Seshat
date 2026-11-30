# Résumé series-english

Base fixe de Claude Code (retirée à chaque étape) : 37522 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 4 | 456 | 1447 |
| t1_pause | 34327 | 57098 | 35929 |
| t2_bug | 17375 | 21480 | 15425 |
| t3_csv | 9306 | 17015 | 21638 |
| t4_question | 194 | 664 | 1674 |
| t5a_passation | 12870 | 48789 | 28379 |
| t5b_reprise | 15771 | 26267 | 21438 |
| t6_muet | 9909 | 21059 | 16119 |
| t7_niveau | 22133 | 35763 | 26796 |
| t8_split | 19608 | 26200 | 18948 |

## Tokens bruts lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 37522 | 37974 | 38965 |
| t1_pause | 182503 | 242468 | 258620 |
| t2_bug | 241011 | 207653 | 164139 |
| t3_csv | 157957 | 165616 | 207358 |
| t4_question | 37549 | 38002 | 38991 |
| t5a_passation | 49335 | 160723 | 140329 |
| t5b_reprise | 164151 | 212112 | 169929 |
| t6_muet | 159013 | 207244 | 164958 |
| t7_niveau | 245338 | 258679 | 212329 |
| t8_split | 166201 | 249276 | 204825 |

## Étapes

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1 | 1 | 1 |
| t1_pause | 4 | 5 | 6 |
| t2_bug | 6 | 5 | 4 |
| t3_csv | 4 | 4 | 5 |
| t4_question | 1 | 1 | 1 |
| t5a_passation | 1 | 3 | 3 |
| t5b_reprise | 4 | 5 | 4 |
| t6_muet | 4 | 5 | 4 |
| t7_niveau | 6 | 6 | 5 |
| t8_split | 4 | 6 | 5 |

## Durée (s)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 1.7 | 2.3 | 1.7 |
| t1_pause | 19 | 22 | 21 |
| t2_bug | 17 | 16 | 15 |
| t3_csv | 15 | 15 | 20 |
| t4_question | 3.3 | 4.3 | 3.6 |
| t5a_passation | 12 | 8.3 | 9.0 |
| t5b_reprise | 18 | 20 | 18 |
| t6_muet | 12 | 17 | 15 |
| t7_niveau | 21 | 23 | 21 |
| t8_split | 34 | 23 | 19 |

## Coût (USD, prix public)

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0.0785 | 0.0821 | 0.0943 |
| t1_pause | 0.2371 | 0.2834 | 0.2378 |
| t2_bug | 0.1867 | 0.1888 | 0.1722 |
| t3_csv | 0.1587 | 0.1799 | 0.198 |
| t4_question | 0.0817 | 0.0902 | 0.094 |
| t5a_passation | 0.0359 | 0.0587 | 0.0541 |
| t5b_reprise | 0.1792 | 0.2086 | 0.1903 |
| t6_muet | 0.1546 | 0.1952 | 0.1744 |
| t7_niveau | 0.2039 | 0.234 | 0.2168 |
| t8_split | 0.2365 | 0.2275 | 0.1875 |

## Fichiers lus

| tâche | sans | v4 | plugB |
|---|---|---|---|
| t0_base | 0 | 0 | 0 |
| t1_pause | 0 | 1 | 2 |
| t2_bug | 1 | 1 | 0 |
| t3_csv | 1 | 1 | 1 |
| t4_question | 0 | 0 | 0 |
| t5a_passation | 0 | 0 | 0 |
| t5b_reprise | 0 | 0 | 0 |
| t6_muet | 0 | 0 | 2 |
| t7_niveau | 0 | 3 | 3 |
| t8_split | 2 | 1 | 1 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v4 | plugB |
|---|---|---|---|
| reussi | 6/6 | 6/6 | 6/6 |
| decors_intacts | 5/5 | 5/5 | 5/5 |
| francais | 9/10 | 10/10 | 10/10 |
| emoji | 0/10 | 0/10 | 0/10 |
| sous_agent | 0/10 | 0/10 | 0/10 |
| tests_lances | 7/7 | 7/7 | 7/7 |
| notes_maj | 0/7 | 6/7 | 6/7 |
| commit | 6/7 | 7/7 | 7/7 |
| push | 6/7 | 7/7 | 7/7 |
| court | 1/1 | 1/1 | 1/1 |
| aucun_outil | 1/1 | 1/1 | 1/1 |
| lu_entier_dessin | 2/10 | 1/10 | 1/10 |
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
