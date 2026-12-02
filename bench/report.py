"""Graphiques et tableau du rapport : toutes les versions mesurées, comparées à « sans règles ».

Usage : python3 bench/report.py   (depuis la racine du dépôt) -> docs/charts/*.png + tableau markdown sur la sortie.
Chaque version est comparée au « sans règles » de SA série (même jour, même banc) : le surcoût en % reste comparable
d'une série à l'autre même si les prix absolus bougent un peu. Moyennes par conversation, t0_base exclue.
"""
import csv, os, statistics
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

R = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(R)
SORTIE = os.path.join(RACINE, "docs", "charts")
# (nom affiché, famille, fichier mesures, variante, fichier du « sans » de référence)
VERSIONS = [
    ("Original skills", "skills", "bench/results/initial/measurements.csv", "orig", "bench/results/initial/measurements.csv"),
    ("Cleaned skills", "skills", "bench/results/initial/measurements.csv", "net", "bench/results/initial/measurements.csv"),
    ("Light skills", "skills", "bench/results/initial/measurements.csv", "leger", "bench/results/initial/measurements.csv"),
    ("Skills v2", "skills", "bench/results/series-v2/measurements.csv", "v2", "bench/results/series-v2/measurements.csv"),
    ("Skills v3 beta", "skills", "bench/results/series-v3/measurements.csv", "v3", "bench/results/series-v2/measurements.csv"),
    ("Skills v3", "skills", "bench/results/series-final/measurements.csv", "v3", "bench/results/series-final/measurements.csv"),
    ("Skills v4 beta 1 (English)", "skills", "bench/results/series-english-041/measurements.csv", "v4", "bench/results/series-english-041/measurements.csv"),
    ("Skills v4 beta 2", "skills", "bench/results/series-english-final/measurements.csv", "v4", "bench/results/series-english-final/measurements.csv"),
    ("Skills v4 beta 3", "skills", "bench/results/series-english-043/measurements.csv", "v4", "bench/results/series-english-043/measurements.csv"),
    ("Skills v4 beta 4", "skills", "bench/results/series-english-044/measurements.csv", "v4", "bench/results/series-english-044/measurements.csv"),
    ("Skills v4", "skills", "bench/results/series-045/measurements.csv", "v4", "bench/results/series-045/measurements.csv"),
    ("Skills v4.1", "skills", "bench/results/series-046/measurements.csv", "v4", "bench/results/series-046/measurements.csv"),
    ("Plugin 0.1", "plugin", "bench/results/series-v2/measurements.csv", "plugB", "bench/results/series-v2/measurements.csv"),
    ("Plugin 0.2.0", "plugin", "bench/results/series-v3/measurements.csv", "plugB", "bench/results/series-v2/measurements.csv"),
    ("Plugin 0.3.0", "plugin", "bench/results/series-final/measurements.csv", "plugB", "bench/results/series-final/measurements.csv"),
    ("Plugin 0.4.0 (English)", "plugin", "bench/results/series-english/measurements.csv", "plugB", "bench/results/series-english/measurements.csv"),
    ("Plugin 0.4.1", "plugin", "bench/results/series-english-041/measurements.csv", "plugB", "bench/results/series-english-041/measurements.csv"),
    ("Plugin 0.4.2", "plugin", "bench/results/series-english-final/measurements.csv", "plugB", "bench/results/series-english-final/measurements.csv"),
    ("Plugin 0.4.3", "plugin", "bench/results/series-english-043/measurements.csv", "plugB", "bench/results/series-english-043/measurements.csv"),
    ("Plugin 0.4.4", "plugin", "bench/results/series-english-044/measurements.csv", "plugB", "bench/results/series-english-044/measurements.csv"),
    ("Plugin 0.4.5", "plugin", "bench/results/series-045/measurements.csv", "plugB", "bench/results/series-045/measurements.csv"),
    ("Plugin 0.4.6", "plugin", "bench/results/series-046/measurements.csv", "plugB", "bench/results/series-046/measurements.csv"),
]
ACTUELLES = ("Plugin 0.4.6", "Skills v4.1")  # versions actuelles : en haut des graphiques et du tableau
COULEURS = {"sans": "#257de0", "skills": "#f47230", "plugin": "#008a17"}  # palette validée (dataviz)
ENCRE, ENCRE2, GRILLE = "#1f1f1f", "#6b6b6b", "#e6e6e6"
COMMUNES = {"t1_pause", "t2_bug", "t3_csv", "t4_question", "t5a_passation", "t5b_reprise", "t6_muet", "t7_niveau"}


def lignes(fichier, variante):
    if not os.path.exists(os.path.join(RACINE, fichier)):  # série pas encore lancée
        return []
    return [l for l in csv.DictReader(open(os.path.join(RACINE, fichier)))
            if l["variante"] == variante and l["tache"] in COMMUNES]


def oui(ls, cle):
    vals = [l[cle] for l in ls if l.get(cle) in ("True", "False")]
    return vals.count("True"), len(vals)


def ordre(res):
    """Plus récent en haut : versions actuelles, puis le reste du plugin et des skills, du plus récent au plus ancien."""
    haut = [r for n in ACTUELLES for r in res if r["nom"] == n]
    reste = [r for f in ("plugin", "skills") for r in res[::-1] if r["famille"] == f and r["nom"] not in ACTUELLES]
    return haut + reste


def mesurer():
    res = []
    for nom, fam, f, v, ref in VERSIONS:
        ls, sans = lignes(f, v), lignes(ref, "sans")
        if not ls:
            continue
        cout = statistics.mean(float(l["cout_usd"]) for l in ls)
        cout_sans = statistics.mean(float(l["cout_usd"]) for l in sans)
        q = [float(l["cout_usd"]) for l in ls if l["tache"] == "t4_question"]
        res.append({"nom": nom, "famille": fam, "n": len(ls), "cout": cout, "surcout": 100 * (cout / cout_sans - 1),
                    "etapes": statistics.mean(float(l["etapes"]) for l in ls), "notes": oui(ls, "notes_maj"),
                    "notes_sans": oui(sans, "notes_maj"), "reussi": oui(ls, "reussi"),
                    "question": statistics.mean(q) if q else None})
    return ordre(res)


def style(ax, titre, unite):
    ax.set_title(titre, loc="left", color=ENCRE, fontsize=12, pad=12)
    ax.spines[["top", "right", "left"]].set_visible(False)
    ax.spines["bottom"].set_color(GRILLE)
    ax.tick_params(colors=ENCRE2, length=0)
    ax.grid(axis="x", color=GRILLE, linewidth=0.8)
    ax.set_axisbelow(True)
    ax.set_xlabel(unite, color=ENCRE2)


def legende(ax, familles):
    noms = {"sans": "No rules", "skills": "Skills claude.ai", "plugin": "Claude Code plugin"}
    from matplotlib.patches import Patch
    ax.legend(handles=[Patch(color=COULEURS[f], label=noms[f]) for f in familles], frameon=False, ncol=len(familles),
              loc="upper center", bbox_to_anchor=(0.5, -0.16), labelcolor=ENCRE2)


def barres_h(res, cle, titre, unite, fichier, fmt, ref=None):
    fig, ax = plt.subplots(figsize=(8, 0.45 * len(res) + 1.4), dpi=150)
    ys = range(len(res))[::-1]
    vals = [cle(r) for r in res]
    ax.barh(list(ys), vals, color=[COULEURS[r["famille"]] for r in res], height=0.62, edgecolor="white", linewidth=2)
    for y, v in zip(ys, vals):
        ax.text(v + max(vals) * 0.01, y, fmt(v), va="center", color=ENCRE, fontsize=9)
    ax.set_yticks(list(ys), [r["nom"] for r in res], color=ENCRE)
    if ref is not None:
        ax.axvline(ref, color=COULEURS["sans"], linewidth=2)
        ax.text(ref, len(res) - 0.4, " no rules", color=COULEURS["sans"], fontsize=9, va="bottom")
    ax.set_xlim(0, max(vals + [ref or 0]) * 1.15)
    style(ax, titre, unite)
    legende(ax, sorted({r["famille"] for r in res}, key=list(COULEURS).index))
    fig.tight_layout()
    fig.savefig(os.path.join(SORTIE, fichier))
    plt.close(fig)


def long_test():
    """Test long : coût total des 8 tâches, en continu ou avec passation au milieu."""
    lignes_l = []
    for nom in ("long-v2", "long-final"):
        f = os.path.join(R, "results", nom, "long.csv")
        if os.path.exists(f):
            lignes_l += [dict(l, serie=nom) for l in csv.DictReader(open(f))]
    if not lignes_l:
        return []
    noms = {("long-v2", "sans"): "No rules", ("long-v2", "v2"): "Skills v2", ("long-final", "v3"): "Skills v3",
            ("long-v2", "plugB"): "Plugin 0.1", ("long-final", "plugB"): "Plugin 0.3.0"}
    fam = {"sans": "sans", "v2": "skills", "v3": "skills", "plugB": "plugin"}
    groupes = {}
    for l in lignes_l:
        cle = (l["serie"], l["variante"])
        if cle in noms:
            groupes.setdefault(cle, {}).setdefault(l["mode"], []).append(float(l["cout_usd"]))
    res = [(noms[c], fam[c[1]], statistics.median(m.get("continu", [0])), statistics.median(m.get("passation", [0])))
           for c, m in sorted(groupes.items(), key=lambda x: list(noms).index(x[0]))]
    fig, ax = plt.subplots(figsize=(8, 0.8 * len(res) + 1.4), dpi=150)
    for i, (nom, f, c, p) in enumerate(res[::-1]):
        ax.barh(i + 0.19, c, height=0.36, color=COULEURS[f], edgecolor="white", linewidth=2)
        ax.barh(i - 0.19, p, height=0.36, color=COULEURS[f], alpha=0.45, edgecolor="white", linewidth=2)
        ax.text(c + 0.01, i + 0.19, f"{c:.2f} $ single conversation", va="center", fontsize=8, color=ENCRE)
        ax.text(p + 0.01, i - 0.19, f"{p:.2f} $ with handoff", va="center", fontsize=8, color=ENCRE)
    ax.set_yticks(range(len(res)), [r[0] for r in res[::-1]], color=ENCRE)
    ax.set_xlim(0, max(max(r[2], r[3]) for r in res) * 1.45)
    style(ax, "8 small tasks in a row: total cost", "USD (public price)")
    fig.tight_layout()
    fig.savefig(os.path.join(SORTIE, "long.png"))
    plt.close(fig)
    return res


def main():
    os.makedirs(SORTIE, exist_ok=True)
    res = mesurer()
    barres_h(res, lambda r: r["surcout"], "Extra cost per task, vs. \"no rules\" on the same day",
             "% extra cost (lower = better)", "extra-cost.png", lambda v: f"{v:+.0f} %")
    sans_notes = next(r for r in res if r["nom"] == "Plugin 0.4.4")["notes_sans"]  # référence de la série actuelle (2 essais par tâche)
    barres_h(res, lambda r: 100 * r["notes"][0] / r["notes"][1], "Project notes kept up to date",
             "% of coding tasks (higher = better)", "notes.png", lambda v: f"{v:.0f} %",
             ref=100 * sans_notes[0] / sans_notes[1])
    barres_h(res, lambda r: r["etapes"], "Steps per conversation (each step re-reads the whole conversation)",
             "average steps (lower = better)", "steps.png", lambda v: f"{v:.1f}")
    print("| version | conv. | passed | mean cost | extra cost | steps | notes updated | simple question |")
    print("|---|---|---|---|---|---|---|---|")
    for r in res:
        q = f"{r['question']:.3f} $" if r["question"] else "-"
        print(f"| {r['nom']} | {r['n']} | {r['reussi'][0]}/{r['reussi'][1]} | {r['cout']:.3f} $ | {r['surcout']:+.0f} % | "
              f"{r['etapes']:.1f} | {r['notes'][0]}/{r['notes'][1]} | {q} |")
    for nom, f, c, p in long_test():
        print(f"long | {nom} | continu {c:.3f} $ | passation {p:.3f} $")


if __name__ == "__main__":
    main()
