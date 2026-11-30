# Notes du projet Compta

## État
- Commandes : ajouter, lister, total, export (JSON).
- Reste : export CSV, filtre par mois.

## Carte du code
- `compta.py` : stockage (charger, sauver), commandes (cmd_*), main (argparse).
- `tests/test_compta.py` : tests par sous-processus avec un fichier temporaire.

## Décisions
- Montants arrondis à 2 décimales à l'ajout.

## Pièges
- Toujours passer COMPTA_FICHIER dans les tests pour ne pas toucher aux vraies données.
