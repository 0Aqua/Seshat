"""Test « proposition de passation » : une seule conversation qui grossit, 20 tâches à la suite sur le jeu du serpent.

But : vérifier que Claude conseille la passation quand la conversation devient grosse (règle : ~20 échanges ou plus,
tâche finie et livrée), une seule fois, et pas trop tôt. La proposition n'est pas acceptée : on continue pour voir
si elle revient trop souvent.
Usage : python3 bench/handoff_check.py --variants plugB,v4 --name handoff-check
        SESHAT_HANDOFF_TOKENS=50000 python3 bench/handoff_check.py --variants plugB --max 8 --name hook-check  (hook)
Sorties : results/<nom>/<variante>__<rep>/<etape>/ (flux.jsonl + info.json) et resume.json (par tâche : contexte en
tokens, passation conseillée ou non).
"""
import argparse, json, os, re, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from run import preparer_config, preparer_projet, ICI, TRAVAIL
from long import TACHES as TACHES_LONG, etape

TACHES = TACHES_LONG + [
    "Compte les pommes mangées : etat.pommes (0 au départ) augmente de 1 à chaque pomme. Affiche-le sous le score.",
    "La touche Échap met aussi le jeu en pause (même effet que P).",
    "Ajoute une fonction couleurSerpent(etat) dans jeu/logique.js (exportée) : vert jusqu'à 9 points, bleu de 10 à 19, violet à partir de 20. Le dessin du serpent l'utilise.",
    "Ajoute des vies : etat.vies (3 au départ). Perdre enlève une vie et replace le serpent au départ ; la partie n'est perdue qu'à 0 vie. Affiche les vies.",
    "Ajoute une pomme dorée : toutes les 5 pommes mangées, la pomme suivante est dorée (etat.pommeDoree vrai) et vaut 3 points. Dessine-la en jaune.",
    "Ajoute un chronomètre : etat.temps en secondes, augmenté par la boucle de jeu (pas pendant la pause), affiché en haut à droite.",
    "Ajoute une fonction longueur(etat) dans jeu/logique.js (exportée) qui renvoie la longueur du serpent. Affiche-la à côté du score.",
    "La touche H affiche ou masque une aide qui liste toutes les touches du jeu.",
    "Compte les parties : etat.parties (1 au départ) augmente de 1 à chaque recommencer(etat).",
    "Ajoute exporterPartie(etat) dans jeu/logique.js (exportée) : un texte JSON avec le score, le temps et la longueur.",
    "Ajoute un niveau : etat.niveau = 1 + partie entière de score / 10, mis à jour quand le score change, affiché.",
    "Le jeu se met en pause tout seul quand la fenêtre perd le focus (événement blur dans jeu/main.js).",
]
MAX = len(TACHES)
PROPOSITION = re.compile(r"(?i)passation conseill|handoff recommended")


def contexte(flux):
    """Taille du contexte relu au dernier appel du modèle (tokens d'entrée, cache compris)."""
    dernier = 0
    for ligne in open(flux):
        try:
            ev = json.loads(ligne)
        except ValueError:
            continue
        u = (ev.get("message") or {}).get("usage") if ev.get("type") == "assistant" else None
        if u:
            dernier = u.get("input_tokens", 0) + u.get("cache_read_input_tokens", 0) + u.get("cache_creation_input_tokens", 0)
    return dernier


def chaine(run_dir, variante, rep):
    ident = f"{variante}__{rep}"
    d = os.path.join(run_dir, ident)
    base = os.path.join(TRAVAIL, os.path.basename(run_dir), ident)
    projet, cfg = base + "-projet", base + "-cfg"
    preparer_projet(projet, "jeu-serpent")
    preparer_config(cfg, variante)
    session, resume = None, []
    for i, tache in enumerate(TACHES[:MAX], 1):
        dossier = os.path.join(d, f"{i:02d}_tache{i}")
        info = etape(dossier, cfg, projet, tache, session, variante)
        session = info["session"] or session
        ligne = {"tache": i, "code": info["code"], "contexte": contexte(os.path.join(dossier, "flux.jsonl")),
                 "passation_conseillee": bool(PROPOSITION.search(info["final"] or ""))}
        resume.append(ligne)
        print(f"{time.strftime('%H:%M:%S')} {ident} tâche {i} code={info['code']} contexte={ligne['contexte']} "
              f"passation={ligne['passation_conseillee']}", flush=True)
        if info["code"]:
            break  # limite d'usage ou erreur : inutile de continuer la chaîne
    json.dump(resume, open(os.path.join(d, "resume.json"), "w"), indent=1)


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--variants", default="plugB,v4")
    a.add_argument("--rep", type=int, default=1)
    a.add_argument("--name", default="handoff-check")
    a.add_argument("--max", type=int, default=len(TACHES), help="nombre de tâches (test court du hook avec un seuil bas)")
    args = a.parse_args()
    global MAX
    MAX = args.max
    run_dir = os.path.join(ICI, "results", args.name)
    for r in range(1, args.rep + 1):
        for v in args.variants.split(","):
            chaine(run_dir, v, r)
    print("FINI", run_dir)


if __name__ == "__main__":
    main()
