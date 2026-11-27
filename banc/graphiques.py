"""Graphiques d'une série : python3 graphiques.py resultats/<run>  -> <run>/graphiques/*.png
Lit mesures.csv (écrit par analyser.py). Valeur montrée = médiane des essais ; barres = min-max.
"""
import csv, os, statistics, sys
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

COULEURS = {"sans": "#257de0", "orig": "#f47230", "net": "#00b894", "leger": "#f2a600", "plugin": "#ee7fac", "plugA": "#ee7fac", "plugB": "#008a17"}  # palette validée (dataviz)
NOMS = {"sans": "Sans skills", "orig": "Skills d'origine", "net": "Skills nettoyés", "leger": "Skills légers", "plugin": "Plugin econome", "plugA": "Plugin A (hook + skill code)", "plugB": "Plugin B (tout en hook)"}
TACHES = {"t0_base": "Conversation vide", "t4_question": "Simple question", "t1_pause": "Ajouter une pause",
          "t2_bug": "Corriger un bug", "t3_csv": "Option CSV (Python)", "t5a_passation": "Faire la passation",
          "t5b_reprise": "Reprise après passation", "t6_muet": "Gros projet : bug", "t7_niveau": "Gros projet : niveau"}
ENCRE, ENCRE2, GRILLE = "#1f1f1f", "#6b6b6b", "#e6e6e6"


def lire(run):
    return list(csv.DictReader(open(os.path.join(run, "mesures.csv"))))


def num(x):
    try:
        return float(x)
    except (TypeError, ValueError):
        return None


def barres(lignes, cle, titre, fichier, unite=""):
    garder = os.environ.get("VARIANTES", ",".join(COULEURS)).split(",")
    variantes = [v for v in COULEURS if v in garder and any(l["variante"] == v for l in lignes)]
    taches = [t for t in TACHES if any(l["tache"] == t for l in lignes)]
    fig, ax = plt.subplots(figsize=(9, 0.62 * len(taches) * len(variantes) / 2 + 1.6), dpi=150)
    h = 0.8 / len(variantes)
    for j, v in enumerate(variantes):
        for i, t in enumerate(taches):
            vals = [num(l[cle]) for l in lignes if l["tache"] == t and l["variante"] == v]
            vals = [x for x in vals if x is not None]
            if not vals:
                continue
            m = statistics.median(vals)
            y = i + j * h
            ax.barh(y, m, height=h - 0.04, color=COULEURS[v], label=NOMS[v] if i == 0 else None)
            if len(vals) > 1:
                ax.plot([min(vals), max(vals)], [y, y], color=ENCRE, lw=1, alpha=0.5)
            txt = (f"{m:.0f}" if m == int(m) else f"{m:.2f}") if m < 10 else f"{m:,.0f}".replace(",", " ")
            ax.text(max(vals), y, f"  {txt}{unite}", va="center", fontsize=7, color=ENCRE2)
    ax.set_yticks([i + 0.4 - h / 2 for i in range(len(taches))])
    ax.set_yticklabels([TACHES[t] for t in taches], fontsize=9, color=ENCRE)
    ax.invert_yaxis()
    ax.set_title(titre, loc="left", fontsize=11, color=ENCRE)
    ax.grid(axis="x", color=GRILLE, lw=0.8)
    ax.set_axisbelow(True)
    for s in ["top", "right", "left"]:
        ax.spines[s].set_visible(False)
    ax.spines["bottom"].set_color(GRILLE)
    ax.tick_params(axis="x", colors=ENCRE2, labelsize=8)
    ax.tick_params(axis="y", length=0)
    ax.legend(frameon=False, fontsize=8, loc="lower right")
    fig.tight_layout()
    fig.savefig(fichier)
    plt.close(fig)


def main(run):
    lignes = lire(run)
    d = os.path.join(run, "graphiques")
    os.makedirs(d, exist_ok=True)
    barres(lignes, "total_net", "Tokens nets par conversation (médiane, trait = min-max)", os.path.join(d, "tokens_nets.png"))
    barres(lignes, "duree_s", "Durée par conversation en secondes (médiane)", os.path.join(d, "duree.png"), " s")
    barres(lignes, "cout_usd", "Coût par conversation en dollars, prix public (médiane)", os.path.join(d, "cout.png"))
    print("graphiques dans", d)


if __name__ == "__main__":
    main(sys.argv[1])
