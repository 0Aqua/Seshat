"""Relance les conversations échouées d'une série (ex. limite d'usage atteinte), chaîne entière si besoin.

Usage : python3 bench/rerun_failed.py results/<serie>
Une conversation à refaire = info.json absent ou code de sortie non nul. Une chaîne (t1 -> t5a -> t5b) dont un maillon a
échoué est relancée en entier ; son dossier est d'abord supprimé.
"""
import glob, json, os, shutil, subprocess, sys

ICI = os.path.dirname(os.path.abspath(__file__))
TRAVAIL = os.environ.get("BANC_TRAVAIL", "/tmp/claude-0/bench-runs")
serie = os.path.abspath(sys.argv[1])
CHAINE = ["t1_pause", "t5a_passation", "t5b_reprise"]
# conversations attendues : variantes et répétitions déjà présentes x toutes les tâches de tasks.json
dossiers = [os.path.basename(d.rstrip("/")) for d in glob.glob(os.path.join(serie, "*__*__*/"))]
variantes = {d.split("__")[0] for d in dossiers}
reps = {d.split("__")[2] for d in dossiers}
taches_json = json.load(open(os.path.join(ICI, "tasks.json")))
echecs = set()
for v in variantes:
    for r in reps:
        for t in taches_json:
            f = os.path.join(serie, f"{v}__{t}__{r}", "info.json")
            if not os.path.exists(f) or json.load(open(f)).get("code"):  # absente ou échouée
                echecs.add((v, tuple(CHAINE) if t in CHAINE else (t,), r))
for v, taches, r in sorted(echecs):
    for t in taches:
        shutil.rmtree(os.path.join(serie, f"{v}__{t}__{r}"), ignore_errors=True)
        for w in glob.glob(os.path.join(TRAVAIL, os.path.basename(serie), f"{v}__{t}__{r}-*")):
            shutil.rmtree(w, ignore_errors=True)  # copies de travail (projet, config, dépôt distant)
    cmd = [sys.executable, os.path.join(ICI, "run.py"), "--variants", v, "--tasks", ",".join(taches),
           "--start", r, "--rep", r, "--name", os.path.basename(serie)]
    print(" ".join(cmd[2:]), flush=True)
    subprocess.run(cmd, check=False)
