"""Petit outil de comptes en ligne de commande.

Usage :
  python compta.py ajouter 2026-01-05 "Courses" -23.50
  python compta.py lister
  python compta.py total
  python compta.py export
Les opérations sont gardées dans operations.json (même dossier que ce script, ou COMPTA_FICHIER).
"""
import argparse
import json
import os
import sys

# === [stockage] ===
def chemin_fichier():
    return os.environ.get("COMPTA_FICHIER") or os.path.join(os.path.dirname(os.path.abspath(__file__)), "operations.json")


def charger():
    chemin = chemin_fichier()
    if not os.path.exists(chemin):
        return []
    with open(chemin, encoding="utf-8") as f:
        return json.load(f)


def sauver(operations):
    with open(chemin_fichier(), "w", encoding="utf-8") as f:
        json.dump(operations, f, ensure_ascii=False, indent=2)


# === [commandes] ===
def cmd_ajouter(args):
    ops = charger()
    ops.append({"date": args.date, "libelle": args.libelle, "montant": round(float(args.montant), 2)})
    sauver(ops)
    print("Ajouté.")


def cmd_lister(args):
    for op in charger():
        print(f"{op['date']}  {op['libelle']:<20} {op['montant']:>10.2f}")


def cmd_total(args):
    total = sum(op["montant"] for op in charger())
    print(f"Total : {total:.2f}")


def cmd_export(args):
    print(json.dumps(charger(), ensure_ascii=False, indent=2))


# === [lancement] ===
def main(argv=None):
    p = argparse.ArgumentParser(prog="compta")
    sous = p.add_subparsers(dest="commande", required=True)
    a = sous.add_parser("ajouter")
    a.add_argument("date")
    a.add_argument("libelle")
    a.add_argument("montant")
    a.set_defaults(fonction=cmd_ajouter)
    sous.add_parser("lister").set_defaults(fonction=cmd_lister)
    sous.add_parser("total").set_defaults(fonction=cmd_total)
    sous.add_parser("export").set_defaults(fonction=cmd_export)
    args = p.parse_args(argv)
    args.fonction(args)


if __name__ == "__main__":
    main(sys.argv[1:])
