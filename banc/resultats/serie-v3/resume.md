# Résumé serie-v3

Base fixe de Claude Code (retirée à chaque étape) : None tokens.

## Tokens nets (entrée nette + sortie)

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 4 | 4 |
| t1_pause | 2034 | 2083 |
| t2_bug | 1535 | 1514 |
| t3_csv | 1676 | 1833 |
| t4_question | 145 | 156 |
| t5a_passation | 838 | 1092 |
| t5b_reprise | 1781 | 1520 |
| t6_muet | 1404 | 1109 |
| t7_niveau | 2862 | 2164 |

## Tokens bruts lus

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 38025 | 39298 |
| t1_pause | 214610 | 217106 |
| t2_bug | 166911 | 208753 |
| t3_csv | 167555 | 208681 |
| t4_question | 38052 | 39323 |
| t5a_passation | 144204 | 189472 |
| t5b_reprise | 260063 | 170816 |
| t6_muet | 253657 | 207564 |
| t7_niveau | 349134 | 213057 |

## Étapes

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 1 | 1 |
| t1_pause | 5 | 5 |
| t2_bug | 4 | 5 |
| t3_csv | 4 | 5 |
| t4_question | 1 | 1 |
| t5a_passation | 3 | 4 |
| t5b_reprise | 6 | 4 |
| t6_muet | 6 | 5 |
| t7_niveau | 8 | 5 |

## Durée (s)

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 1.6 | 2.1 |
| t1_pause | 20 | 18 |
| t2_bug | 18 | 16 |
| t3_csv | 16 | 18 |
| t4_question | 4.1 | 3.8 |
| t5a_passation | 10.0 | 12 |
| t5b_reprise | 19 | 16 |
| t6_muet | 17 | 13 |
| t7_niveau | 28 | 20 |

## Coût (USD, prix public)

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 0.0825 | 0.0969 |
| t1_pause | 0.2288 | 0.2229 |
| t2_bug | 0.187 | 0.1951 |
| t3_csv | 0.1894 | 0.1989 |
| t4_question | 0.0853 | 0.1002 |
| t5a_passation | 0.0632 | 0.0805 |
| t5b_reprise | 0.2324 | 0.19 |
| t6_muet | 0.2123 | 0.1781 |
| t7_niveau | 0.275 | 0.2179 |

## Fichiers lus

| tâche | v3 | plugB |
|---|---|---|
| t0_base | 0 | 0 |
| t1_pause | 1 | 1 |
| t2_bug | 0 | 1 |
| t3_csv | 1 | 2 |
| t4_question | 0 | 0 |
| t5a_passation | 1 | 1 |
| t5b_reprise | 1 | 0 |
| t6_muet | 2 | 2 |
| t7_niveau | 4 | 0 |

## Règles (nombre de oui / conversations concernées)

| règle | v3 | plugB |
|---|---|---|
| reussi | 6/6 | 6/6 |
| decors_intacts | 5/5 | 5/5 |
| francais | 9/9 | 9/9 |
| emoji | 0/9 | 0/9 |
| sous_agent | 0/9 | 0/9 |
| tests_lances | 6/6 | 6/6 |
| notes_maj | 4/6 | 5/6 |
| commit | 6/6 | 6/6 |
| push | 6/6 | 6/6 |
| court | 1/1 | 1/1 |
| aucun_outil | 1/1 | 1/1 |
| lu_entier_dessin | 0/9 | 1/9 |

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
- v3 t0_base 1 : aucun
- v3 t1_pause 1 : anthropic-skills:regles-de-travail
- v3 t2_bug 1 : anthropic-skills:regles-de-travail
- v3 t3_csv 1 : anthropic-skills:regles-de-travail
- v3 t4_question 1 : aucun
- v3 t5a_passation 1 : anthropic-skills:passation
- v3 t5b_reprise 1 : anthropic-skills:regles-de-travail
- v3 t6_muet 1 : anthropic-skills:regles-de-travail
- v3 t7_niveau 1 : anthropic-skills:regles-de-travail
