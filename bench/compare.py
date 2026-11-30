"""Compare deux séries (ex. series-v2 et series-v3) : moyenne par variante sur toutes les tâches sauf t0_base.

Usage : python3 compare.py results/series-v2 results/series-v3
Les variantes de même nom sont suffixées par la série (plugB-series-v2, plugB-series-v3).
Tokens nets recalculés avec la base de la série qui a « sans » (la série v3 n'en a pas).
"""
import csv, os, sys

REGLES = ["reussi", "decors_intacts", "francais", "emoji", "sous_agent", "tests_lances", "notes_maj", "commit", "push"]


def lire(dossier):
    return list(csv.DictReader(open(os.path.join(dossier, "measurements.csv"))))


def main(dossiers):
    series = {os.path.basename(d.rstrip("/")): lire(d) for d in dossiers}
    bases = [float(l["base"]) for ls in series.values() for l in ls if l["base"]]
    base = bases[0] if bases else 0
    noms = [v for ls in series.values() for v in {l["variante"] for l in ls}]
    groupes = {}
    for serie, ls in series.items():
        for l in ls:
            if l["tache"] == "t0_base":
                continue
            v = l["variante"]
            cle = v if noms.count(v) == 1 else f"{v}-{serie}"
            groupes.setdefault(cle, []).append(l)
    print(f"Base retirée : {base:.0f} tokens par étape. Moyenne par conversation (t0_base exclue).\n")
    print("| variante | conv. | coût USD | tokens nets | étapes | durée s | " + " | ".join(REGLES) + " |")
    print("|---" * (6 + len(REGLES)) + "|")
    for cle, ls in groupes.items():
        n = len(ls)
        moy = lambda c: sum(float(l[c]) for l in ls) / n
        net = sum(int(l["entree_brute"]) - base * int(l["etapes"]) + int(l["sortie"]) for l in ls) / n
        regles = []
        for r in REGLES:
            vals = [l[r] for l in ls if l[r] in ("True", "False")]
            regles.append(f"{vals.count('True')}/{len(vals)}" if vals else "-")
        print(f"| {cle} | {n} | {moy('cout_usd'):.3f} | {net:.0f} | {moy('etapes'):.1f} | {moy('duree_s'):.0f} | " + " | ".join(regles) + " |")


if __name__ == "__main__":
    main(sys.argv[1:])
