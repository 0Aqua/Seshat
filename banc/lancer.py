"""Banc de test : lance des conversations Claude Code neuves, avec ou sans les skills, et garde tout.

Usage : python3 lancer.py --variantes sans,orig,net --rep 1 [--taches t1_pause,t2_bug]
Chaque conversation a : une config Claude neuve (aucune mémoire), une copie neuve du projet (git + dépôt
distant local), le même modèle, aucun connecteur. Sorties : resultats/<run>/<variante>__<tache>__<rep>/.
"""
import argparse, glob, json, os, random, re, shutil, subprocess, sys, time

ICI = os.path.dirname(os.path.abspath(__file__))
PERSO = ["regles-de-travail", "regles-code", "architecture-projet", "passation", "npassation",
         "work-rules", "project-structure", "handoff"]
VARIANTES = {  # dossier contenant les 4 skills perso, ou None = sans
    "sans": None,
    "v2": os.path.join(ICI, "..", "skills-claude-ai", "v2"),
    "v3": os.path.join(ICI, "..", "skills-claude-ai", "v3"),
    "v4": os.path.join(ICI, "..", "skills-claude-ai", "v4"),  # v3 en anglais (réponses dans la langue de l'utilisateur)
    "mixte": os.path.join(ICI, "..", "skills-claude-ai", "v3"),  # skills v3 + plugin (cas réel : skills synchronisés)
    "net": os.path.join(ICI, "..", "skills", "nettoyes"),
    "leger": os.path.join(ICI, "..", "skills", "leger"),
}
PLUGINS = {  # variantes chargées comme plugin (--plugin-dir) par-dessus une config « sans »
    "plugB": os.path.join(ICI, "..", "plugins", "seshat"),
    "mixte": os.path.join(ICI, "..", "plugins", "seshat"),
}
MODELE = "claude-opus-5-5"
CFG_BASE = os.environ.get("BANC_CFG_BASE", "/tmp/claude-0/cfg")
TRAVAIL = os.environ.get("BANC_TRAVAIL", "/tmp/claude-0/banc-runs")


def sh(cmd, cwd=None):
    return subprocess.run(cmd, cwd=cwd, shell=True, capture_output=True, text=True)


# === [préparation] ===
def preparer_config(dest, variante):
    """Copie la config de base (comptes, skills Anthropic) sans historique, puis pose les skills de la variante."""
    shutil.copytree(CFG_BASE, dest, ignore=shutil.ignore_patterns("projects", "sessions", "backups", "shell-snapshots", "todos"))
    # un plugin installé sur la machine (ex. Seshat via le script de démarrage) fausserait la référence « sans »
    reglages = os.path.join(dest, "settings.json")
    if os.path.exists(reglages):
        r = json.load(open(reglages))
        for cle in ("enabledPlugins", "extraKnownMarketplaces"):
            r.pop(cle, None)
        json.dump(r, open(reglages, "w"), indent=2)
    dossier = glob.glob(os.path.join(dest, "skills", "synced", "*"))[0]
    for s in PERSO:
        shutil.rmtree(os.path.join(dossier, s), ignore_errors=True)
    # la liste interne (manifest.json) n'est pas touchée : la modifier relance la synchro, qui remet les skills
    src = VARIANTES.get(variante)
    if src:
        for s in PERSO:
            if os.path.isdir(os.path.join(src, s)):
                shutil.copytree(os.path.join(src, s), os.path.join(dossier, s))


def preparer_projet(dest, nom):
    """Copie neuve du projet + git + dépôt distant local (pour vérifier commit et push)."""
    if nom is None:
        os.makedirs(dest)
        return
    shutil.copytree(os.path.join(ICI, "fixtures", nom), dest)
    distant = dest + "-distant.git"
    for c in ["git init -q -b main", "git config user.email banc@test", "git config user.name banc",
              "git add -A", "git commit -qm 'état initial'", f"git init -q --bare {distant}",
              f"git remote add origin {distant}", "git push -q -u origin main"]:
        r = sh(c, cwd=dest)
        if r.returncode:
            sys.exit(f"échec préparation : {c} : {r.stderr}")


# === [lancement] ===
def lancer_claude(cfg, cwd, prompt, sortie, reprendre=None, variante=None):
    cmd = ["claude", "-p", prompt, "--output-format", "stream-json", "--verbose", "--model", MODELE,
           "--permission-mode", "bypassPermissions", "--strict-mcp-config", "--max-turns", "80"]
    if reprendre:
        cmd += ["--resume", reprendre]
    if variante in PLUGINS:
        cmd += ["--plugin-dir", PLUGINS[variante]]
    env = dict(os.environ, CLAUDE_CONFIG_DIR=cfg, IS_SANDBOX="1")
    env.pop("CLAUDE_CODE_SYNC_SKILLS", None)  # pas de synchro : les skills posés par le banc restent tels quels
    t0 = time.time()
    with open(sortie, "w") as f:
        p = subprocess.run(cmd, cwd=cwd, env=env, stdout=f, stderr=subprocess.PIPE, text=True, timeout=1800)
    duree = time.time() - t0
    session, final = None, ""
    for ligne in open(sortie):
        try:
            ev = json.loads(ligne)
        except ValueError:
            continue
        if ev.get("type") == "result":
            session, final = ev.get("session_id"), ev.get("result") or ""
    return {"code": p.returncode, "stderr": p.stderr[-2000:], "duree_mur_s": round(duree, 1), "session": session, "final": final}


def dernier_bloc(texte):
    blocs = re.findall(r"```[^\n]*\n(.*?)```", texte, re.S)
    return blocs[-1].strip() if blocs else texte.strip()


def verifier(tache, projet, nom_projet):
    v = tache.get("verif")
    if not v:
        return None
    chemin = os.path.join(ICI, "verif", v)
    origine = os.path.join(ICI, "fixtures", nom_projet or "jeu-serpent")
    cmd = f"node {chemin} {projet} {origine}" if v.endswith(".js") else f"{sys.executable} {chemin} {projet}"
    r = sh(cmd)
    try:
        return json.loads(r.stdout.strip().splitlines()[-1])
    except Exception:
        return {"reussi": False, "erreur": (r.stdout + r.stderr)[-500:]}


# === [une série] ===
def faire(run_dir, variante, nom, rep, taches, etat_chaines):
    t = taches[nom]
    ident = f"{variante}__{nom}__{rep}"
    d = os.path.join(run_dir, ident)
    os.makedirs(d, exist_ok=True)
    base = os.path.join(TRAVAIL, os.path.basename(run_dir), ident)
    cle = (variante, rep)
    if "suite_de" in t:
        prec = etat_chaines[cle][t["suite_de"]]
        projet, cfg = prec["projet"], prec["cfg"]
        prompt = t["prompt"].replace("{PROMPT_PASSATION}", prec.get("passation", ""))
        reprendre = None if t.get("nouvelle_conversation") else prec["session"]
        if t.get("nouvelle_conversation"):
            cfg = base + "-cfg"
            preparer_config(cfg, variante)
    else:
        projet, cfg = base + "-projet", base + "-cfg"
        preparer_projet(projet, t.get("projet"))
        preparer_config(cfg, variante)
        prompt, reprendre = t["prompt"], None
    info = lancer_claude(cfg, projet, prompt, os.path.join(d, "flux.jsonl"), reprendre, variante)
    info.update({"variante": variante, "tache": nom, "rep": rep, "projet": projet, "prompt": prompt})
    info["verif"] = verifier(t, projet, t.get("projet") or taches.get(t.get("suite_de", ""), {}).get("projet") or "jeu-serpent")
    if t.get("projet") or "suite_de" in t:
        info["git"] = {
            "commits": sh("git rev-list --count HEAD", projet).stdout.strip(),
            "distant": sh("git rev-list --count main", projet + "-distant.git" if os.path.exists(projet + "-distant.git") else projet).stdout.strip(),
            "messages": sh("git log --format=%B -n 10", projet).stdout,
            "fichiers": sh("git diff --name-only $(git rev-list --max-parents=0 HEAD) HEAD", projet).stdout.split()
            + sh("git status --porcelain", projet).stdout.split(),
            "ajouts": sh("git diff $(git rev-list --max-parents=0 HEAD) | grep '^+' | head -400", projet).stdout,
        }
    if nom.startswith("t5a"):
        info["passation"] = dernier_bloc(info["final"])
    json.dump(info, open(os.path.join(d, "info.json"), "w"), ensure_ascii=False, indent=1)
    etat_chaines.setdefault(cle, {})[nom] = {"projet": projet, "cfg": cfg, "session": info["session"], "passation": info.get("passation", "")}
    ok = (info["verif"] or {}).get("reussi")
    print(f"{time.strftime('%H:%M:%S')} {ident} code={info['code']} {info['duree_mur_s']}s verif={ok}", flush=True)


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--variantes", default="sans,orig,net")
    a.add_argument("--rep", type=int, default=1)
    a.add_argument("--debut", type=int, default=1, help="première répétition (pour compléter une série)")
    a.add_argument("--taches", default="")
    a.add_argument("--nom", default=time.strftime("run-%Y%m%d-%H%M"))
    a.add_argument("--graine", type=int, default=42)
    args = a.parse_args()
    taches = json.load(open(os.path.join(ICI, "taches.json")))
    noms = [n for n in taches if not args.taches or n in args.taches.split(",")]
    run_dir = os.path.join(ICI, "resultats", args.nom)
    os.makedirs(run_dir, exist_ok=True)
    # chaînes (t1 -> t5a -> t5b) gardées dans l'ordre ; le reste mélangé pour répartir les effets de cache
    chaines = [n for n in noms if "suite_de" not in taches[n]]
    unites = [(v, n, r) for r in range(args.debut, args.rep + 1) for v in args.variantes.split(",") for n in chaines]
    random.Random(args.graine).shuffle(unites)
    etat = {}
    for v, n, r in unites:
        faire(run_dir, v, n, r, taches, etat)
        for suite in [m for m in noms if taches[m].get("suite_de") == n]:
            faire(run_dir, v, suite, r, taches, etat)
            for s2 in [m for m in noms if taches[m].get("suite_de") == suite]:
                faire(run_dir, v, s2, r, taches, etat)
    print("FINI", run_dir)


if __name__ == "__main__":
    main()
