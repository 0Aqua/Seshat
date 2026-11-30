"""Simulation : longue journée de travail dans Claude Code, avec ou sans passation, avec ou sans règles econome.

Usage : python3 simulation.py            (tableaux complets)
Modèle calé sur les mesures du banc (resultats/long-v2, Opus 5.5, prix public, cache 1 h) :
- chaque étape relit tout le contexte depuis le cache (0,20 $/M), écrit le nouveau (8 $/M), et Claude écrit sa réponse (20 $/M) ;
- une tâche = S étapes ; le contexte grandit de G tokens par tâche ;
- 1re tâche d'une conversation neuve : coût mesuré F (exploration du projet + écriture du cache) ;
- passation : 1 étape qui écrit le prompt de reprise, puis conversation neuve ;
- compression automatique vers 967 000 tokens (doc Claude Code, modèles 1M) : résumé + reconstruction du cache ;
- pause plus longue que la durée du cache : le contexte entier est réécrit (8 $/M au lieu de 0,20 $/M).
"""
LU, ECRIT, SORTIE = 0.20e-6, 8.0e-6, 20.0e-6  # $ par token (Opus 5.5, cache 1 h)
COMPACT_SEUIL = 967_000
RESUME = 8_000          # taille du résumé de compression (hypothèse)

PROFILS = {  # mesuré dans long-v2 (8 tâches, jeu du serpent) ; règles = v2
    "sans": dict(F=0.167, C1=41_000, S=3.6, W=3_000, O=1_800),
    "regles": dict(F=0.221, C1=44_600, S=4.3, W=3_300, O=2_100),
    # long-finale (nov. 2026) : F, S, W, O mesurés ; C1 = 1re lecture mesurée + même écart que v2 (skill ouvert) ou sans
    "v3": dict(F=0.213, C1=44_400, S=3.0, W=2_600, O=1_900),
    "plugin": dict(F=0.203, C1=42_600, S=3.1, W=2_300, O=1_800),
}


def tache(p, C, G):
    """Coût d'une tâche commencée avec un contexte C."""
    return p["S"] * (C + G / 2) * LU + p["W"] * ECRIT + p["O"] * SORTIE


def journee(profil, N, G, passation_tous=None, pauses=0, ecrit=ECRIT):
    """Coût total de N tâches. passation_tous=k : passation toutes les k tâches (None = jamais).
    pauses : nombre de pauses plus longues que le cache, réparties dans la journée.
    ecrit : prix d'écriture du cache (8 $/M avec le cache 1 h des abonnements, 5 $/M avec le cache 5 min des clés API)."""
    p = PROFILS[profil]
    pauses_aux = {round((i + 1) * N / (pauses + 1)) for i in range(pauses)}
    total, C, depuis, compressions, passations, cmax = 0.0, None, 0, 0, 0, 0
    for i in range(1, N + 1):
        if C is not None and passation_tous and depuis >= passation_tous:
            total += C * LU + 1_500 * SORTIE + 500 * ECRIT   # étape « passation » (mesurée : 0,046 $ à 54k)
            C, passations = None, passations + 1
        if C is not None and C >= COMPACT_SEUIL:
            total += C * LU + RESUME * SORTIE                # requête de résumé (cache encore chaud)
            C = p["C1"] + RESUME                             # historique remplacé par le résumé
            total += (C - 28_000) * ecrit                    # cache reconstruit (sauf le prompt système, 28k)
            compressions += 1
        if i in pauses_aux and C is not None:
            total += C * (ecrit - LU)                        # cache expiré : tout le contexte réécrit
        if C is None:
            total += p["F"] + 0.02 * (i > 1)                 # conversation neuve (+ lecture du prompt de reprise)
            C, depuis = p["C1"], 1
        else:
            total += tache(p, C, G)
            C, depuis = C + G, depuis + 1
        cmax = max(cmax, C)
    return total, compressions, passations, cmax


def calage():
    print("Calage sur le banc (8 tâches, G = 3 600) : mesuré -> simulé")
    print(f"  sans, une conversation   : 0,883 $ -> {journee('sans', 8, 3_600)[0]:.3f} $")
    print(f"  sans, passation après 4  : 1,010 $ -> {journee('sans', 8, 3_600, 4)[0]:.3f} $")
    print(f"  règles, une conversation : 1,036 $ -> {journee('regles', 8, 3_600)[0]:.3f} $")
    print(f"  règles, passation après 4: 1,263 $ -> {journee('regles', 8, 3_600, 4)[0]:.3f} $")


def meilleur_k(profil, N, G, pauses, ecrit=ECRIT):
    return min(range(2, 40), key=lambda k: journee(profil, N, G, k, pauses, ecrit)[0])


def tableau(N, G, pauses, k_regles=5, ecrit=ECRIT):
    a = journee("sans", N, G, None, pauses, ecrit)
    kb = meilleur_k("sans", N, G, pauses, ecrit)
    b = journee("sans", N, G, kb, pauses, ecrit)
    c = journee("regles", N, G, k_regles, pauses, ecrit)
    d = journee("regles", N, G, None, pauses, ecrit)
    brut = 100 * (a[0] - b[0]) / a[0]
    net = 100 * (a[0] - c[0]) / a[0]
    print(f"| {N} | {G // 1000}k | {pauses} | {a[0]:.2f} $ ({a[1]} compr., max {a[3] // 1000}k) | "
          f"{b[0]:.2f} $ (tous les {kb}) | {brut:+.0f} % | {d[0]:.2f} $ | {c[0]:.2f} $ | {net:+.0f} % |")


def au_bon_moment(profil, N, G, pauses, ecrit=ECRIT):
    """Règle 7 actuelle : passation seulement quand elle rapporte (jamais si elle coûte plus cher)."""
    sans_p = journee(profil, N, G, None, pauses, ecrit)[0]
    k = meilleur_k(profil, N, G, pauses, ecrit)
    return min(sans_p, journee(profil, N, G, k, pauses, ecrit)[0])


def versions_actuelles():
    print("Versions actuelles (v3, plugin 0.3.0), passation au bon moment ; gain contre « sans règles, même conversation »")
    print()
    print("| journée | sans règles | skills v3 | gain v3 | plugin 0.3.0 | gain plugin |")
    print("|---|---|---|---|---|---|")
    for nom, N, G, pauses, ecrit in [("8 petites tâches", 8, 3_600, 0, ECRIT), ("30 petites tâches", 30, 3_600, 0, ECRIT),
                                     ("30 tâches (+15k)", 30, 15_000, 0, ECRIT), ("30 tâches (+15k), 2 pauses", 30, 15_000, 2, ECRIT),
                                     ("60 tâches (+15k), 3 pauses", 60, 15_000, 3, ECRIT), ("30 tâches (+15k), clé API", 30, 15_000, 29, 5.0e-6)]:
        a = journee("sans", N, G, None, pauses, ecrit)[0]
        v, pl = au_bon_moment("v3", N, G, pauses, ecrit), au_bon_moment("plugin", N, G, pauses, ecrit)
        print(f"| {nom} | {a:.2f} $ | {v:.2f} $ | {100 * (v - a) / a:+.0f} % | {pl:.2f} $ | {100 * (pl - a) / a:+.0f} % |")


if __name__ == "__main__":
    versions_actuelles()
    print()
    calage()
    print()
    print("A = sans règles, toujours la même conversation (compression auto à 967k)")
    print("B = sans règles, passation au meilleur moment -> gain BRUT de la passation = (A-B)/A")
    print("D = règles econome, sans jamais faire de passation")
    print("C = règles econome, passation toutes les 5 tâches (quand Claude la conseille) -> gain NET = (A-C)/A")
    print()
    print("| tâches | croissance/tâche | pauses > 1 h | A même conversation | B passation seule | gain brut | D règles sans passation | C econome | gain net |")
    print("|---|---|---|---|---|---|---|---|---|")
    for N, G, pauses in [(8, 3_600, 0), (30, 3_600, 0), (30, 15_000, 0), (30, 15_000, 2), (60, 15_000, 3),
                         (30, 40_000, 2), (100, 15_000, 5), (100, 40_000, 5)]:
        tableau(N, G, pauses)
    print()
    print("Clé API (cache 5 min, écriture 5 $/M) : on relit le travail de Claude, donc plus de 5 min entre deux tâches")
    print()
    print("| tâches | croissance/tâche | pauses > 5 min | A | B | gain brut | D | C | gain net |")
    print("|---|---|---|---|---|---|---|---|---|")
    for N, G in [(30, 15_000), (60, 15_000)]:
        tableau(N, G, N - 1, ecrit=5.0e-6)
