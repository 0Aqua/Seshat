"""Test « conversation longue » : 8 tâches à la suite sur le jeu du serpent.

Modes : continu = une seule conversation (reprise à chaque tâche) ;
        passation = tâches 1-4, puis « nouvelle passation », puis nouvelle conversation pour les tâches 5-8.
Usage : python3 long.py --variantes sans,leger --modes continu,passation --rep 2 --nom long
Sorties : resultats/<nom>/<variante>__<mode>__<rep>/<etape>/ (flux.jsonl + info.json) et verif finale.
"""
import argparse, json, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lancer import preparer_config, preparer_projet, lancer_claude, dernier_bloc, sh, ICI, TRAVAIL

TACHES = [
    "Ajoute une pause : une fonction basculerPause(etat) dans jeu/logique.js (exportée) qui inverse etat.pause ; quand etat.pause est vrai, avancer(etat) ne fait rien. La touche P l'appelle dans jeu/main.js.",
    "Bug : quand le serpent mange une pomme, le score ne monte plus et le serpent ne grandit plus. Corrige-le.",
    "Ajoute une fonction recommencer(etat) dans jeu/logique.js (exportée) qui remet le jeu comme au départ (même largeur et hauteur, score 0, pause enlevée) mais garde etat.meilleur s'il existe. La touche R l'appelle.",
    "Ajoute un meilleur score : etat.meilleur (0 au départ) prend la valeur du score dès que le score le dépasse. Affiche-le à côté du score.",
    "La vitesse doit augmenter : ajoute une fonction delai(etat) dans jeu/logique.js (exportée) qui renvoie 120 - 10 x (nombre de tranches de 5 points de score), jamais moins de 60. La boucle de jeu (jeu/main.js) l'utilise à la place de 120.",
    "Ajoute des murs : etat.murs (liste de {x, y}, vide au départ), une fonction ajouterMur(etat, x, y) exportée, et toucher un mur fait perdre.",
    "Ajoute une option bords ouverts : si etat.bordsOuverts est vrai, sortir d'un côté fait revenir de l'autre côté au lieu de perdre. La touche B l'active ou la désactive.",
    "Ajoute exporterMeilleur(etat) qui renvoie un texte JSON contenant le meilleur score, et importerMeilleur(etat, texte) qui le remet. Les deux exportées depuis jeu/logique.js.",
]
PASSATION = "Fais une nouvelle passation : donne-moi le prompt complet à coller dans une conversation toute neuve."


def etape(dossier, cfg, projet, prompt, reprendre, variante=None):
    os.makedirs(dossier, exist_ok=True)
    info = lancer_claude(cfg, projet, prompt, os.path.join(dossier, "flux.jsonl"), reprendre, variante)
    info["prompt"] = prompt
    json.dump(info, open(os.path.join(dossier, "info.json"), "w"), ensure_ascii=False, indent=1)
    return info


def chaine(run_dir, variante, mode, rep):
    ident = f"{variante}__{mode}__{rep}"
    d = os.path.join(run_dir, ident)
    base = os.path.join(TRAVAIL, os.path.basename(run_dir), ident)
    projet, cfg = base + "-projet", base + "-cfg"
    preparer_projet(projet, "jeu-serpent")
    preparer_config(cfg, variante)
    session, n = None, 0
    for i, tache in enumerate(TACHES, 1):
        if mode == "passation" and i == 5:
            n += 1
            info = etape(os.path.join(d, f"{n:02d}_passation"), cfg, projet, PASSATION, session, variante)
            prompt_p = dernier_bloc(info["final"])
            cfg = base + "-cfg2"
            preparer_config(cfg, variante)
            session = None
            tache = prompt_p + "\n\nDemande : " + tache
        n += 1
        info = etape(os.path.join(d, f"{n:02d}_tache{i}"), cfg, projet, tache, session, variante)
        session = info["session"]
        print(f"{time.strftime('%H:%M:%S')} {ident} étape {n} code={info['code']} {info['duree_mur_s']}s", flush=True)
    r = sh(f"node {os.path.join(ICI, 'verif', 'long_final.js')} {projet}")
    json.dump(json.loads(r.stdout.strip().splitlines()[-1]) if r.stdout.strip() else {"erreur": r.stderr[-500:]},
              open(os.path.join(d, "verif.json"), "w"), ensure_ascii=False)
    print(ident, "verif", open(os.path.join(d, "verif.json")).read(), flush=True)


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--variantes", default="sans,leger")
    a.add_argument("--modes", default="continu,passation")
    a.add_argument("--rep", type=int, default=2)
    a.add_argument("--nom", default="long")
    args = a.parse_args()
    run_dir = os.path.join(ICI, "resultats", args.nom)
    for r in range(1, args.rep + 1):
        for v in args.variantes.split(","):
            for m in args.modes.split(","):
                chaine(run_dir, v, m, r)
    print("FINI", run_dir)


if __name__ == "__main__":
    main()
