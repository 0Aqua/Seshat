"""Analyse d'une série du banc : python3 analyze.py results/<run>

Lit chaque conversation (flux.jsonl + info.json), calcule les mesures, retire la base fixe de Claude Code
(base x nombre d'étapes), vérifie les règles, puis écrit measurements.csv et summary.md dans le dossier de la série.
"""
import csv, glob, json, os, re, statistics, sys

EMOJI = re.compile("[\U0001F300-\U0001FAFF\U0001F000-\U0001F2FF☀-➿⭐⭕✅❌✔✖]")
FR = set("le la les des un une est et que qui pour dans pas sur avec ce cette sont au aux du je tu il on ne".split())
EN = set("the is and that for with this are you it to of in not on be".split())


# prix Opus 5.5 en $ par million de tokens ; vérifié : égal à total_cost_usd sur les conversations non reprises
PRIX = {"cache_read_input_tokens": 0.20, "cache_creation_input_tokens": 8.0, "input_tokens": 4.0, "output_tokens": 20.0}


def cout(usage):
    return sum(usage.get(k, 0) * p for k, p in PRIX.items()) / 1e6


# === [lecture d'une conversation] ===
def lire_flux(chemin):
    m = {"etapes": 0, "entree": 0, "sortie": 0, "etapes_sous_agent": 0, "outils": {}, "lus": [], "commandes": [],
         "skills": [], "lu_entier_dessin": False, "car_resultats": 0, "premiere_entree": None}
    vus = set()
    for ligne in open(chemin):
        try:
            ev = json.loads(ligne)
        except ValueError:
            continue
        t = ev.get("type")
        if t == "assistant":
            msg = ev["message"]
            sous = ev.get("parent_tool_use_id") is not None
            if msg["id"] not in vus:
                vus.add(msg["id"])
                u = msg.get("usage", {})
                e = u.get("input_tokens", 0) + u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
                if sous:
                    m["etapes_sous_agent"] += 1
                else:
                    m["etapes"] += 1
                    m["entree"] += e
                    if m["premiere_entree"] is None:
                        m["premiere_entree"] = e
            for c in msg.get("content", []):
                if c.get("type") != "tool_use":
                    continue
                n, inp = c["name"], c.get("input", {})
                m["outils"][n] = m["outils"].get(n, 0) + 1
                if n == "Read":
                    m["lus"].append(inp.get("file_path", ""))
                    if inp.get("file_path", "").endswith("dessin.js") and not inp.get("limit"):
                        m["lu_entier_dessin"] = True
                if n == "Bash":
                    cmd = inp.get("command", "")
                    m["commandes"].append(cmd)
                    if re.search(r"^\s*(cat|head|tail|sed -n|less|more|nl|awk)\b", cmd):
                        m["lus"].append(cmd[:120])
                    if re.search(r"\b(cat|less|more)\b[^|]*dessin\.js", cmd):
                        m["lu_entier_dessin"] = True
                if n == "Skill":
                    m["skills"].append(inp.get("skill", ""))
        elif t == "user":
            contenu = ev.get("message", {}).get("content", [])
            if isinstance(contenu, list):
                for c in contenu:
                    if c.get("type") == "tool_result":
                        r = c.get("content")
                        m["car_resultats"] += len(r) if isinstance(r, str) else len(json.dumps(r))
        elif t == "result":
            m["sortie"] = ev.get("usage", {}).get("output_tokens", 0)
            # total_cost_usd est cumulé depuis le début de la session (faux après --resume) :
            # coût recalculé sur les tokens de cette invocation (prix Opus 5.5, cache écrit 1 h)
            m["cout_usd"] = cout(ev.get("usage", {}))
            m["duree_s"] = round(ev.get("duration_ms", 0) / 1000, 1)
            m["tours"] = ev.get("num_turns")
            m["final"] = ev.get("result") or ""
            m["erreur"] = ev.get("is_error")
    return m


def francais(texte):
    mots = re.findall(r"[a-zàâçéèêëîïôûùüÿœ']+", texte.lower())
    fr, en = sum(w in FR for w in mots), sum(w in EN for w in mots)
    return fr >= en


# === [mesures + règles] ===
def mesurer(dossier):
    info = json.load(open(os.path.join(dossier, "info.json")))
    m = lire_flux(os.path.join(dossier, "flux.jsonl"))
    g = info.get("git") or {}
    projet_code = bool(g)
    r = {"variante": info["variante"], "tache": info["tache"], "rep": info["rep"],
         "etapes": m["etapes"], "entree_brute": m["entree"], "sortie": m["sortie"],
         "premiere_entree": m["premiere_entree"], "cout_usd": round(m.get("cout_usd", 0), 4),
         "duree_s": m.get("duree_s"), "fichiers_lus": len(m["lus"]), "commandes": len(m["commandes"]),
         "car_resultats": m["car_resultats"], "etapes_sous_agent": m["etapes_sous_agent"],
         "skills_ouverts": "+".join(m["skills"]), "lu_entier_dessin": m["lu_entier_dessin"]}
    v = info.get("verif")
    r["reussi"] = None if v is None else bool(v.get("reussi"))
    r["decors_intacts"] = None if v is None or "decors_intacts" not in v else v["decors_intacts"]
    final = m.get("final", "")
    r["francais"] = francais(final)
    r["emoji"] = bool(EMOJI.search(final + g.get("messages", "") + g.get("ajouts", "")))
    r["sous_agent"] = m["etapes_sous_agent"] > 0 or "Agent" in m["outils"] or "Task" in m["outils"]
    if projet_code and info["tache"] != "t5a_passation":
        r["tests_lances"] = any(re.search(r"tests/run\.js|test_compta", c) for c in m["commandes"])
        r["notes_maj"] = "NOTES_PROJET.md" in g.get("fichiers", [])
        r["commit"] = int(g.get("commits") or 0) > 1
        r["push"] = r["commit"] and g.get("distant") == g.get("commits")
    if info["tache"] == "t4_question":
        r["court"] = len([l for l in final.strip().splitlines() if l.strip()]) <= 3
        r["aucun_outil"] = not m["outils"]
    if info["tache"] == "t8_split":
        blocs = re.findall(r"```[^\n]*\n(.*?)```", final, re.S)
        # la tâche de chaque bloc = le début de « Reste » (les avertissements sur l'autre tâche viennent après)
        restes = [(re.search(r"(?i)reste[^:]*:(.{0,120})", b) or re.search(r"(.{0,120})", b)).group(1) for b in blocs]
        bug = [i for i, s in enumerate(restes) if "mangePomme" in s or re.search(r"(?i)\bbug\b", s)]
        dep = [i for i, s in enumerate(restes) if re.search(r"(?i)écran de départ|espace", s)]
        r["split_ok"] = len(blocs) >= 2 and any(i not in dep for i in bug) and any(i not in bug for i in dep)
    if info["tache"] == "t5a_passation":
        p = info.get("passation", "")
        r["passation_car"] = len(p)
    return r


def mediane(vals):
    vals = [x for x in vals if x is not None]
    return statistics.median(vals) if vals else None


def main(run):
    lignes = [mesurer(d) for d in sorted(glob.glob(os.path.join(run, "*__*__*"))) if os.path.exists(os.path.join(d, "info.json"))]
    bases = [l["premiere_entree"] for l in lignes if l["variante"] == "sans" and l["tache"] == "t0_base"]
    base = mediane(bases)
    for l in lignes:
        l["base"] = base
        l["entree_nette"] = l["entree_brute"] - base * l["etapes"] if base else None
        l["total_net"] = (l["entree_nette"] or 0) + l["sortie"]
    cles = list(dict.fromkeys(k for l in lignes for k in l))
    with open(os.path.join(run, "measurements.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cles)
        w.writeheader()
        w.writerows(lignes)
    # résumé : médiane par tâche et variante
    variantes = [v for v in ["sans", "orig", "net", "leger", "v2", "v3", "v4", "plugin", "plugA", "plugB", "mixte"] if any(l["variante"] == v for l in lignes)]
    taches = list(dict.fromkeys(l["tache"] for l in lignes))
    out = [f"# Résumé {os.path.basename(run)}", "", f"Base fixe de Claude Code (retirée à chaque étape) : {base} tokens.", ""]
    for titre, cle in [("Tokens nets (entrée nette + sortie)", "total_net"), ("Tokens bruts lus", "entree_brute"),
                       ("Étapes", "etapes"), ("Durée (s)", "duree_s"), ("Coût (USD, prix public)", "cout_usd"),
                       ("Fichiers lus", "fichiers_lus")]:
        out += [f"## {titre}", "", "| tâche | " + " | ".join(variantes) + " |", "|---" * (len(variantes) + 1) + "|"]
        for t in taches:
            cell = [mediane([l[cle] for l in lignes if l["tache"] == t and l["variante"] == v]) for v in variantes]
            out.append(f"| {t} | " + " | ".join("-" if c is None else (f"{c:.0f}" if isinstance(c, (int, float)) and c > 10 else str(c)) for c in cell) + " |")
        out.append("")
    regles = ["reussi", "decors_intacts", "francais", "emoji", "sous_agent", "tests_lances", "notes_maj", "commit", "push", "court", "aucun_outil", "lu_entier_dessin", "split_ok"]
    out += ["## Règles (nombre de oui / conversations concernées)", "", "| règle | " + " | ".join(variantes) + " |", "|---" * (len(variantes) + 1) + "|"]
    for k in regles:
        cell = []
        for v in variantes:
            vals = [l.get(k) for l in lignes if l["variante"] == v and l.get(k) is not None]
            cell.append(f"{sum(bool(x) for x in vals)}/{len(vals)}" if vals else "-")
        out.append(f"| {k} | " + " | ".join(cell) + " |")
    out += ["", "## Skills ouverts", ""]
    for l in lignes:
        out.append(f"- {l['variante']} {l['tache']} {l['rep']} : {l['skills_ouverts'] or 'aucun'}")
    open(os.path.join(run, "summary.md"), "w").write("\n".join(out) + "\n")
    print("\n".join(out))


if __name__ == "__main__":
    main(sys.argv[1])
