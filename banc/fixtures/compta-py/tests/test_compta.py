"""Tests : python tests/test_compta.py  -> affiche OK ou les erreurs."""
import os, subprocess, sys, tempfile, json

ICI = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(ICI, "..", "compta.py")
erreurs = []

def lancer(*args, fichier):
    env = dict(os.environ, COMPTA_FICHIER=fichier)
    return subprocess.run([sys.executable, SCRIPT, *args], capture_output=True, text=True, env=env)

with tempfile.TemporaryDirectory() as d:
    f = os.path.join(d, "ops.json")
    lancer("ajouter", "2026-01-05", "Courses", "-23.50", fichier=f)
    lancer("ajouter", "2026-01-06", "Salaire", "1500", fichier=f)
    r = lancer("total", fichier=f)
    if "1476.50" not in r.stdout:
        erreurs.append("total faux : " + r.stdout.strip())
    r = lancer("export", fichier=f)
    if len(json.loads(r.stdout)) != 2:
        erreurs.append("export JSON doit contenir 2 opérations")

if erreurs:
    print("ERREURS:\n- " + "\n- ".join(erreurs)); sys.exit(1)
print("OK")
