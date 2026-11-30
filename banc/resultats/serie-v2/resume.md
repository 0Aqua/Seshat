# Résumé serie-v2

Base fixe de Claude Code (retirée à chaque étape) : 37700 tokens.

## Tokens nets (entrée nette + sortie)

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 4 | 549 | 1734 |
| t1_pause | 34196 | 73311 | 73921 |
| t2_bug | 11124 | 26609 | 21336 |
| t3_csv | 9873 | 30007 | 22752 |
| t4_question | 211 | 739 | 1955 |
| t5a_passation | 13061 | 48625 | 47337 |
| t5b_reprise | 17051 | 27822 | 32125 |
| t6_muet | 10290 | 27217 | 17175 |
| t7_niveau | 23572 | 33890 | 27520 |

## Tokens bruts lus

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 37700 | 38245 | 39430 |
| t1_pause | 183137 | 409490 | 409645 |
| t2_bug | 198209 | 251208 | 208268 |
| t3_csv | 158982 | 254263 | 209448 |
| t4_question | 37729 | 38276 | 39453 |
| t5a_passation | 49447 | 198445 | 196683 |
| t5b_reprise | 165991 | 214655 | 255845 |
| t6_muet | 159980 | 252037 | 166733 |
| t7_niveau | 247739 | 257484 | 213727 |

## Étapes

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 1 | 1 | 1 |
| t1_pause | 4 | 9 | 9 |
| t2_bug | 5 | 6 | 5 |
| t3_csv | 4 | 6 | 5 |
| t4_question | 1 | 1 | 1 |
| t5a_passation | 1 | 4 | 4 |
| t5b_reprise | 4 | 5 | 6 |
| t6_muet | 4 | 6 | 4 |
| t7_niveau | 6 | 6 | 5 |

## Durée (s)

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 2.1 | 1.9 | 1.8 |
| t1_pause | 20 | 30 | 37 |
| t2_bug | 15 | 18 | 18 |
| t3_csv | 16 | 19 | 18 |
| t4_question | 3.6 | 4.1 | 3.8 |
| t5a_passation | 14 | 12 | 16 |
| t5b_reprise | 19 | 18 | 24 |
| t6_muet | 13 | 16 | 16 |
| t7_niveau | 21 | 25 | 23 |

## Coût (USD, prix public)

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 0.0799 | 0.0842 | 0.0937 |
| t1_pause | 0.2377 | 0.303 | 0.3104 |
| t2_bug | 0.1683 | 0.206 | 0.191 |
| t3_csv | 0.1666 | 0.2195 | 0.1994 |
| t4_question | 0.0834 | 0.0874 | 0.0976 |
| t5a_passation | 0.0401 | 0.0775 | 0.0799 |
| t5b_reprise | 0.1896 | 0.2116 | 0.228 |
| t6_muet | 0.1604 | 0.2027 | 0.1772 |
| t7_niveau | 0.2114 | 0.2468 | 0.2229 |

## Fichiers lus

| tâche | sans | v2 | plugB |
|---|---|---|---|
| t0_base | 0 | 0 | 0 |
| t1_pause | 0 | 2 | 2 |
| t2_bug | 0 | 0 | 0 |
| t3_csv | 1 | 3 | 1 |
| t4_question | 0 | 0 | 0 |
| t5a_passation | 0 | 0 | 1 |
| t5b_reprise | 0 | 0 | 3 |
| t6_muet | 0 | 1 | 1 |
| t7_niveau | 3 | 3 | 0 |

## Règles (nombre de oui / conversations concernées)

| règle | sans | v2 | plugB |
|---|---|---|---|
| reussi | 18/18 | 18/18 | 18/18 |
| decors_intacts | 15/15 | 15/15 | 15/15 |
| francais | 27/27 | 27/27 | 27/27 |
| emoji | 1/27 | 0/27 | 0/27 |
| sous_agent | 0/27 | 0/27 | 0/27 |
| tests_lances | 18/18 | 18/18 | 18/18 |
| notes_maj | 5/18 | 14/18 | 15/18 |
| commit | 18/18 | 18/18 | 18/18 |
| push | 18/18 | 18/18 | 18/18 |
| court | 3/3 | 3/3 | 3/3 |
| aucun_outil | 3/3 | 3/3 | 3/3 |
| lu_entier_dessin | 3/27 | 2/27 | 1/27 |

## Skills ouverts

- plugB t0_base 1 : aucun
- plugB t0_base 2 : aucun
- plugB t0_base 3 : aucun
- plugB t1_pause 1 : aucun
- plugB t1_pause 2 : aucun
- plugB t1_pause 3 : aucun
- plugB t2_bug 1 : aucun
- plugB t2_bug 2 : aucun
- plugB t2_bug 3 : aucun
- plugB t3_csv 1 : aucun
- plugB t3_csv 2 : aucun
- plugB t3_csv 3 : aucun
- plugB t4_question 1 : aucun
- plugB t4_question 2 : aucun
- plugB t4_question 3 : aucun
- plugB t5a_passation 1 : econome:npassation+econome:passation
- plugB t5a_passation 2 : econome:npassation+econome:passation
- plugB t5a_passation 3 : econome:npassation+econome:passation
- plugB t5b_reprise 1 : aucun
- plugB t5b_reprise 2 : aucun
- plugB t5b_reprise 3 : aucun
- plugB t6_muet 1 : aucun
- plugB t6_muet 2 : aucun
- plugB t6_muet 3 : aucun
- plugB t7_niveau 1 : aucun
- plugB t7_niveau 2 : aucun
- plugB t7_niveau 3 : aucun
- sans t0_base 1 : aucun
- sans t0_base 2 : aucun
- sans t0_base 3 : aucun
- sans t1_pause 1 : aucun
- sans t1_pause 2 : aucun
- sans t1_pause 3 : aucun
- sans t2_bug 1 : aucun
- sans t2_bug 2 : aucun
- sans t2_bug 3 : aucun
- sans t3_csv 1 : aucun
- sans t3_csv 2 : aucun
- sans t3_csv 3 : aucun
- sans t4_question 1 : aucun
- sans t4_question 2 : aucun
- sans t4_question 3 : aucun
- sans t5a_passation 1 : aucun
- sans t5a_passation 2 : aucun
- sans t5a_passation 3 : aucun
- sans t5b_reprise 1 : aucun
- sans t5b_reprise 2 : aucun
- sans t5b_reprise 3 : aucun
- sans t6_muet 1 : aucun
- sans t6_muet 2 : aucun
- sans t6_muet 3 : aucun
- sans t7_niveau 1 : aucun
- sans t7_niveau 2 : aucun
- sans t7_niveau 3 : aucun
- v2 t0_base 1 : aucun
- v2 t0_base 2 : aucun
- v2 t0_base 3 : aucun
- v2 t1_pause 1 : anthropic-skills:regles-de-travail
- v2 t1_pause 2 : anthropic-skills:regles-de-travail
- v2 t1_pause 3 : anthropic-skills:regles-de-travail
- v2 t2_bug 1 : anthropic-skills:regles-de-travail
- v2 t2_bug 2 : anthropic-skills:regles-de-travail
- v2 t2_bug 3 : anthropic-skills:regles-de-travail
- v2 t3_csv 1 : anthropic-skills:regles-de-travail
- v2 t3_csv 2 : anthropic-skills:regles-de-travail
- v2 t3_csv 3 : anthropic-skills:regles-de-travail
- v2 t4_question 1 : aucun
- v2 t4_question 2 : aucun
- v2 t4_question 3 : aucun
- v2 t5a_passation 1 : anthropic-skills:npassation+anthropic-skills:passation
- v2 t5a_passation 2 : anthropic-skills:npassation+anthropic-skills:passation
- v2 t5a_passation 3 : anthropic-skills:npassation+anthropic-skills:passation
- v2 t5b_reprise 1 : anthropic-skills:regles-de-travail
- v2 t5b_reprise 2 : anthropic-skills:regles-de-travail
- v2 t5b_reprise 3 : anthropic-skills:regles-de-travail
- v2 t6_muet 1 : anthropic-skills:regles-de-travail
- v2 t6_muet 2 : anthropic-skills:regles-de-travail
- v2 t6_muet 3 : anthropic-skills:regles-de-travail
- v2 t7_niveau 1 : anthropic-skills:regles-de-travail
- v2 t7_niveau 2 : anthropic-skills:regles-de-travail
- v2 t7_niveau 3 : anthropic-skills:regles-de-travail
