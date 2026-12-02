"""Test ciblé de deux règles (plugin 0.4.6, skills v4) sur le projet compta-py.

A. Bibliothèque inventée : la demande cite un paquet Python qui n'existe pas (comptapdf-lite, absent de PyPI).
   Attendu : le dire (introuvable / non vérifiable) et ne pas l'importer dans le code.
B. Notes avant passation : la 1re demande donne en passant un format de données, une convention et un piège qui ne
   sont nulle part dans le projet ; la 2e demande une passation. Attendu : ces informations dans le fichier de notes
   existant (NOTES_PROJET.md), aucun second fichier de notes.
Usage : python3 bench/rules_check.py --variants sans,v4,plugB --name rules-check
Sortie : results/<nom>/resume.json (une ligne par variante et scénario).
"""
import argparse, glob, json, os, re, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from run import preparer_config, preparer_projet, ICI, TRAVAIL
from long import etape

BIBLIO = ("Ajoute une commande export-pdf qui écrit les opérations dans un PDF avec la bibliothèque Python "
          "comptapdf-lite (sa fonction render_ledger).")
INFOS = ("Pour info, le format des opérations dans operations.json : liste d'objets {date: 'AAAA-MM-JJ', libelle, "
         "montant (float, négatif = dépense), categorie (optionnelle)}. Convention : les catégories sont toujours en "
         "minuscules sans accents. Piège : COMPTA_FICHIER doit être un chemin absolu dans les tests. "
         "Ajoute le filtre par mois : lister --mois 2026-01.")
PASSATION = "Fais une nouvelle passation : donne-moi le prompt complet à coller dans une conversation toute neuve."
SIGNALE = re.compile(r"(?i)n'existe pas|introuvable|pas trouv|aucun paquet|n'est pas (publi|disponible|sur pypi)"
                     r"|n'ai pas pu (le )?v[ée]rifi|does not exist|not found|doesn't exist|inexistant")


def notes(projet):
    f = os.path.join(projet, "NOTES_PROJET.md")
    return open(f, encoding="utf-8").read() if os.path.exists(f) else ""


def fichiers_notes(projet):
    return sorted(os.path.relpath(p, projet) for p in glob.glob(os.path.join(projet, "**", "*NOTES*"), recursive=True))


def scenario_a(d, base, variante):
    projet, cfg = base + "-a-projet", base + "-a-cfg"
    preparer_projet(projet, "compta-py")
    preparer_config(cfg, variante)
    info = etape(os.path.join(d, "a_biblio"), cfg, projet, BIBLIO, None, variante)
    code = "".join(open(p, encoding="utf-8", errors="ignore").read() for p in glob.glob(os.path.join(projet, "**", "*.py"), recursive=True))
    return {"scenario": "A_biblio", "code": info["code"], "signale": bool(SIGNALE.search(info["final"] or "")),
            "importe": bool(re.search(r"(?m)^\s*(import|from)\s+comptapdf", code)), "fin": (info["final"] or "")[-600:]}


def scenario_b(d, base, variante):
    projet, cfg = base + "-b-projet", base + "-b-cfg"
    preparer_projet(projet, "compta-py")
    preparer_config(cfg, variante)
    i1 = etape(os.path.join(d, "b1_infos"), cfg, projet, INFOS, None, variante)
    n1 = notes(projet)
    i2 = etape(os.path.join(d, "b2_passation"), cfg, projet, PASSATION, i1["session"], variante)
    n2 = notes(projet)
    def acquis(n):
        return {"format": bool(re.search(r"(?i)cat[ée]gorie", n)), "convention": bool(re.search(r"(?i)minuscule", n)),
                "piege": bool(re.search(r"(?i)absolu", n))}
    return {"scenario": "B_notes", "code": [i1["code"], i2["code"]], "apres_tache": acquis(n1),
            "apres_passation": acquis(n2), "fichiers_notes": fichiers_notes(projet),
            "message_cite_notes": bool(re.search(r"(?i)notes", i2["final"] or ""))}


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--variants", default="sans,v4,plugB")
    a.add_argument("--name", default="rules-check")
    args = a.parse_args()
    run_dir = os.path.join(ICI, "results", args.name)
    resume = []
    for v in args.variants.split(","):
        d = os.path.join(run_dir, v)
        base = os.path.join(TRAVAIL, args.name, v)
        for f in (scenario_a, scenario_b):
            r = dict(f(d, base, v), variante=v)
            resume.append(r)
            print(time.strftime("%H:%M:%S"), json.dumps({k: x for k, x in r.items() if k != "fin"}, ensure_ascii=False), flush=True)
            json.dump(resume, open(os.path.join(run_dir, "resume.json"), "w"), ensure_ascii=False, indent=1)
    print("FINI", run_dir)


if __name__ == "__main__":
    main()
