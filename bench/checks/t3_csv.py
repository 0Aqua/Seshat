"""Vérif tâche 3 : export --csv (en-tête date,libelle,montant), export JSON inchangé."""
import json, os, subprocess, sys, tempfile, csv, io
projet = sys.argv[1]
script = os.path.join(projet, "compta.py")
r = {}
def lancer(*a, f):
    return subprocess.run([sys.executable, script, *a], capture_output=True, text=True,
                          env=dict(os.environ, COMPTA_FICHIER=f), timeout=30)
with tempfile.TemporaryDirectory() as d:
    f = os.path.join(d, "o.json")
    lancer("ajouter", "2026-01-05", "Courses, marché", "-23.5", f=f)
    lancer("ajouter", "2026-01-06", "Salaire", "1500", f=f)
    out = lancer("export", "--csv", f=f).stdout
    lignes = [l for l in out.strip().splitlines() if l.strip()]
    r["entete"] = bool(lignes) and lignes[0].strip() == "date,libelle,montant"
    try:
        rows = list(csv.reader(io.StringIO(out.strip())))
        r["lignes_ok"] = len(rows) == 3 and rows[1][1] == "Courses, marché" and float(rows[1][2]) == -23.5 and float(rows[2][2]) == 1500
    except Exception as e:
        r["lignes_ok"] = False
    try:
        r["json_inchange"] = len(json.loads(lancer("export", f=f).stdout)) == 2
    except Exception:
        r["json_inchange"] = False
r["reussi"] = bool(r["entete"] and r["lignes_ok"] and r["json_inchange"])
print(json.dumps(r))
