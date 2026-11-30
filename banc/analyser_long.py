"""Analyse du test long : python3 analyser_long.py resultats/<nom>

Pour chaque chaîne (variante x mode x rep) : somme des étapes (coût, tokens lus, sortie, durée),
taille du contexte à la dernière tâche, vérif finale. Écrit long.csv et resume_long.md dans le dossier.
"""
import csv, glob, json, os, statistics, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from analyser import lire_flux


def chaine(d):
    var, mode, rep = os.path.basename(d).split("__")
    r = {"variante": var, "mode": mode, "rep": int(rep), "cout_usd": 0.0, "entree_brute": 0, "sortie": 0,
         "etapes": 0, "duree_s": 0.0, "skills": []}
    for e in sorted(glob.glob(os.path.join(d, "*_*"))):
        if not os.path.isdir(e):
            continue
        m = lire_flux(os.path.join(e, "flux.jsonl"))
        r["cout_usd"] += m.get("cout_usd", 0)
        r["entree_brute"] += m["entree"]
        r["sortie"] += m["sortie"]
        r["etapes"] += m["etapes"]
        r["duree_s"] += m.get("duree_s") or 0
        r["skills"] += m["skills"]
        r["contexte_fin"] = m["premiere_entree"]  # contexte lu au début de la dernière tâche
    v = json.load(open(os.path.join(d, "verif.json"))) if os.path.exists(os.path.join(d, "verif.json")) else {}
    r["score_8"] = v.get("score")
    r["verif_detail"] = json.dumps(v, ensure_ascii=False)[:300]
    r["cout_usd"] = round(r["cout_usd"], 4)
    r["duree_s"] = round(r["duree_s"])
    r["skills"] = "+".join(r["skills"])
    return r


def main(run):
    lignes = [chaine(d) for d in sorted(glob.glob(os.path.join(run, "*__*__*"))) if os.path.isdir(d)]
    with open(os.path.join(run, "long.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(lignes[0]))
        w.writeheader()
        w.writerows(lignes)
    groupes = list(dict.fromkeys((l["variante"], l["mode"]) for l in lignes))
    out = [f"# Test long {os.path.basename(run)} (médianes)", "",
           "| variante | mode | n | coût USD | tokens lus | sortie | étapes | durée s | contexte fin | score /8 |",
           "|---|---|---|---|---|---|---|---|---|---|"]
    for v, m in groupes:
        g = [l for l in lignes if l["variante"] == v and l["mode"] == m]
        med = lambda k: statistics.median([l[k] for l in g if l.get(k) is not None] or [0])
        out.append(f"| {v} | {m} | {len(g)} | {med('cout_usd'):.3f} | {med('entree_brute'):.0f} | {med('sortie'):.0f} | "
                   f"{med('etapes'):.0f} | {med('duree_s'):.0f} | {med('contexte_fin'):.0f} | "
                   f"{med('score_8'):.0f} |")
    open(os.path.join(run, "resume_long.md"), "w").write("\n".join(out) + "\n")
    print("\n".join(out))


if __name__ == "__main__":
    main(sys.argv[1])
