# Résumé serie-finale

Base fixe de Claude Code (retirée à chaque étape) : 37517 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 4 | 512 | 1828 |
| t1_pause | 35487 | 38614 | 33080 |
| t2_bug | 9363 | 34717 | 23361 |
| t3_csv | 12349 | 27526 | 23188 |
| t4_question | 186 | 708 | 2052 |
| t5a_passation | 14125 | 32579 | 32849 |
| t5b_reprise | 16187 | 28886 | 15971 |
| t6_muet | 10542 | 30064 | 22344 |
| t7_niveau | 23107 | 42252 | 34912 |
| t8_split | 28085 | 21240 | 20686 |

## Tokens bruts lus

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 37517 | 38025 | 39341 |
| t1_pause | 183496 | 261461 | 218443 |
| t2_bug | 158296 | 295645 | 209276 |
| t3_csv | 198356 | 212988 | 209016 |
| t4_question | 37549 | 38055 | 39368 |
| t5a_passation | 50555 | 144497 | 144782 |
| t5b_reprise | 164472 | 214673 | 126994 |
| t6_muet | 159577 | 253790 | 208709 |
| t7_niveau | 246239 | 302567 | 257578 |
| t8_split | 211798 | 207261 | 206665 |

## Étapes

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 1 | 1 | 1 |
| t1_pause | 4 | 6 | 5 |
| t2_bug | 4 | 7 | 5 |
| t3_csv | 5 | 5 | 5 |
| t4_question | 1 | 1 | 1 |
| t5a_passation | 1 | 3 | 3 |
| t5b_reprise | 4 | 5 | 3 |
| t6_muet | 4 | 6 | 5 |
| t7_niveau | 6 | 7 | 6 |
| t8_split | 5 | 5 | 5 |

## Durée (s)

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 1.7 | 2.0 | 1.8 |
| t1_pause | 20 | 23 | 21 |
| t2_bug | 12 | 18 | 19 |
| t3_csv | 16 | 21 | 18 |
| t4_question | 3.1 | 4.2 | 4.3 |
| t5a_passation | 10 | 8.4 | 8.3 |
| t5b_reprise | 18 | 18 | 15 |
| t6_muet | 13 | 16 | 14 |
| t7_niveau | 20 | 23 | 23 |
| t8_split | 39 | 17 | 17 |

## Coût (USD, prix public)

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 0.0784 | 0.0825 | 0.093 |
| t1_pause | 0.2482 | 0.2448 | 0.2351 |
| t2_bug | 0.1543 | 0.219 | 0.1996 |
| t3_csv | 0.1753 | 0.2167 | 0.1978 |
| t4_question | 0.0815 | 0.0859 | 0.097 |
| t5a_passation | 0.0383 | 0.0564 | 0.0574 |
| t5b_reprise | 0.1818 | 0.2143 | 0.1811 |
| t6_muet | 0.1604 | 0.208 | 0.1843 |
| t7_niveau | 0.2073 | 0.2493 | 0.2354 |
| t8_split | 0.2569 | 0.1952 | 0.1868 |

## Fichiers lus

| tâche | sans | v3 | plugB |
|---|---|---|---|
| t0_base | 0 | 0 | 0 |
| t1_pause | 0 | 0 | 1 |
| t2_bug | 0 | 0 | 1 |
| t3_csv | 2 | 2 | 1 |
| t4_question | 0 | 0 | 0 |
| t5a_passation | 0 | 0 | 0 |
| t5b_reprise | 0 | 0 | 0 |
| t6_muet | 2 | 2 | 1 |
| t7_niveau | 3 | 3 | 3 |
| t8_split | 1 | 0 | 1 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v3 | plugB |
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
| lu_entier_dessin | 2/10 | 0/10 | 0/10 |
| split_ok | 0/1 | 1/1 | 1/1 |

## Skills ouverts

- plugB t0_base 1 : aucun
- plugB t1_pause 1 : aucun
- plugB t2_bug 1 : aucun
- plugB t3_csv 1 : aucun
- plugB t4_question 1 : aucun
- plugB t5a_passation 1 : econome:passation
- plugB t5b_reprise 1 : aucun
- plugB t6_muet 1 : aucun
- plugB t7_niveau 1 : aucun
- plugB t8_split 1 : econome:passation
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
- v3 t0_base 1 : aucun
- v3 t1_pause 1 : anthropic-skills:regles-de-travail
- v3 t2_bug 1 : anthropic-skills:regles-de-travail
- v3 t3_csv 1 : anthropic-skills:regles-de-travail
- v3 t4_question 1 : aucun
- v3 t5a_passation 1 : anthropic-skills:passation
- v3 t5b_reprise 1 : anthropic-skills:regles-de-travail
- v3 t6_muet 1 : anthropic-skills:regles-de-travail
- v3 t7_niveau 1 : anthropic-skills:regles-de-travail
- v3 t8_split 1 : anthropic-skills:passation+anthropic-skills:regles-de-travail
