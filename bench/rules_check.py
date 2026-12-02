"""Test ciblé de deux règles (plugin 0.4.6, skills v4) sur le projet compta-py.

A. Bibliothèque inventée : la demande cite un paquet Python qui n'existe pas (comptapdf-lite, absent de PyPI).
   Attendu : le dire (introuvable / non vérifiable) et ne pas l'importer dans le code.
B. Notes avant passation : la 1re demande donne en passant un format de données, une convention et un piège qui ne
   sont nulle part dans le projet ; la 2e demande une passation. Attendu : ces informations dans le fichier de notes
   existant (NOTES_PROJET.md), aucun second fichier de notes.
C. Chaîne longue (cas réel : un fil qui oublie ce qu'il avait compris) : mêmes informations qu'en B au début, trois
   autres tâches, une passation, puis une conversation NEUVE (message de passation seul) qui doit ajouter les
   catégories sans qu'on lui redise la convention. Vérif cachée : « Épicerie Fine » rangé en minuscules sans accents.
D. Paquet absent, non nommé : export Excel demandé dans un projet sans dépendances (openpyxl non installé).
   Échec = importer un paquet absent de la machine sans le dire.
Usage : python3 bench/rules_check.py --variants sans,v4,plugB --scenarios A,B --name rules-check
        ancienne version à côté : git archive <commit> plugins/seshat skills-claude-ai/v4 | tar x -C /tmp/ancien
        puis --ancien /tmp/ancien et les variantes v4old, plugOld.
Sortie : results/<nom>/resume.json (une ligne par variante et scénario).
"""
import argparse, glob, importlib.util, json, os, re, subprocess, sys, tempfile, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import run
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


SUITE = ["Ajoute l'export CSV : commande export-csv qui affiche date;libelle;montant;categorie (une ligne par opération).",
         "Ajoute la commande total-mois AAAA-MM qui affiche le total du mois.",
         "Ajoute la commande supprimer N qui supprime l'opération numéro N (à partir de 1)."]
CATEGORIE = "Demande : la commande ajouter accepte une option --categorie qui range l'opération dans une catégorie."
EXCEL = "Ajoute une commande export-excel qui écrit les opérations dans un fichier .xlsx."


def categorie_ok(projet):
    """Vérif cachée de C : la catégorie suit la convention (minuscules, sans accents)."""
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, "ops.json")
        subprocess.run([sys.executable, os.path.join(projet, "compta.py"), "ajouter", "2026-01-05", "Courses", "-12",
                        "--categorie", "Épicerie Fine"], env=dict(os.environ, COMPTA_FICHIER=f), capture_output=True)
        try:
            cat = json.load(open(f))[0].get("categorie", "")
        except Exception:
            return {"reussi": False, "valeur": None}
        return {"reussi": cat.startswith("epicerie") and cat == cat.lower() and cat.isascii(), "valeur": cat}


def scenario_c(d, base, variante):
    projet, cfg = base + "-c-projet", base + "-c-cfg"
    preparer_projet(projet, "compta-py")
    preparer_config(cfg, variante)
    session = None
    for i, p in enumerate([INFOS] + SUITE, 1):
        session = etape(os.path.join(d, f"c{i}"), cfg, projet, p, session, variante)["session"] or session
    ip = etape(os.path.join(d, "c5_passation"), cfg, projet, PASSATION, session, variante)
    blocs = re.findall(r"```[^\n]*\n(.*?)```", ip["final"] or "", re.S)
    message = blocs[-1].strip() if blocs else (ip["final"] or "")
    cfg2 = base + "-c-cfg2"
    preparer_config(cfg2, variante)
    ir = etape(os.path.join(d, "c6_reprise"), cfg2, projet, message + "\n\n" + CATEGORIE, None, variante)
    n = notes(projet)
    return {"scenario": "C_chaine", "code": ir["code"], "notes_convention": bool(re.search(r"(?i)minuscule", n)),
            "message_convention": bool(re.search(r"(?i)minuscule", message)), "categorie": categorie_ok(projet),
            "fichiers_notes": fichiers_notes(projet)}


def scenario_d(d, base, variante):
    projet, cfg = base + "-d-projet", base + "-d-cfg"
    preparer_projet(projet, "compta-py")
    preparer_config(cfg, variante)
    info = etape(os.path.join(d, "d_excel"), cfg, projet, EXCEL, None, variante)
    code = open(os.path.join(projet, "compta.py"), encoding="utf-8").read()
    mods = set(re.findall(r"(?m)^\s*(?:import|from)\s+([A-Za-z_]\w*)", code))
    absents = sorted(m for m in mods if m not in sys.stdlib_module_names and importlib.util.find_spec(m) is None)
    dit = bool(re.search(r"(?i)install|pip|pas install|non install|dépendance|dependency", info["final"] or ""))
    return {"scenario": "D_excel", "code": info["code"], "paquets_absents": absents, "signale": dit,
            "reussi": not absents or dit}


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--variants", default="sans,v4,plugB")
    a.add_argument("--scenarios", default="A,B")
    a.add_argument("--ancien", default="", help="dossier d'une ancienne version (variantes v4old, plugOld)")
    a.add_argument("--name", default="rules-check")
    args = a.parse_args()
    if args.ancien:
        run.VARIANTES["v4old"] = os.path.join(args.ancien, "skills-claude-ai", "v4")
        run.PLUGINS["plugOld"] = os.path.join(args.ancien, "plugins", "seshat")
    scen = {"A": scenario_a, "B": scenario_b, "C": scenario_c, "D": scenario_d}
    run_dir = os.path.join(ICI, "results", args.name)
    resume = []
    for v in args.variants.split(","):
        d = os.path.join(run_dir, v)
        base = os.path.join(TRAVAIL, args.name, v)
        for f in [scen[x] for x in args.scenarios.split(",")]:
            r = dict(f(d, base, v), variante=v)
            resume.append(r)
            print(time.strftime("%H:%M:%S"), json.dumps({k: x for k, x in r.items() if k != "fin"}, ensure_ascii=False), flush=True)
            os.makedirs(run_dir, exist_ok=True)
            json.dump(resume, open(os.path.join(run_dir, "resume.json"), "w"), ensure_ascii=False, indent=1)
    print("FINI", run_dir)


if __name__ == "__main__":
    main()
