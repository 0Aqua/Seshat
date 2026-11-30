"""Génère le gros projet de test « aventure » (environ 6000 lignes de JS, modules utilisables dans node).
Usage : python3 scripts/generate_adventure.py fixtures/aventure
Contient : un bug caché dans audio/sons.js (le muet ne marche plus) et un modèle de niveau à copier."""
import os, sys, random

R = random.Random(7)
racine = sys.argv[1]

def ecrire(chemin, texte):
    p = os.path.join(racine, chemin)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w").write(texte)

def remplissage(prefixe, n):
    """n petites fonctions JS réelles et différentes (calculs, tables), pour donner du volume."""
    out, noms = [], []
    for i in range(n):
        nom = f"{prefixe}{['Calculer','Ajuster','Mesurer','Lisser','Borner','Melanger'][i % 6]}{i}"
        a, b, c = R.randint(2, 9), R.randint(10, 99), R.randint(1, 5)
        out += [f"function {nom}(valeur, facteur) {{",
                f"  // ajuste la valeur selon le facteur (réglage {i})",
                f"  const base = valeur * {a} + {b};",
                f"  if (facteur > {c}) {{",
                f"    return Math.min(base / facteur, {b * a});",
                "  }",
                f"  const pas = (base % {a + c}) / {c + 1};",
                f"  return Math.round((base - pas) * 100) / 100;",
                "}", ""]
        noms.append(nom)
    return "\n".join(out), noms

def module(chemin, entete, coeur, exports, n_rempl, prefixe):
    r, noms = remplissage(prefixe, n_rempl)
    texte = entete + "\n\n" + coeur + "\n\n// === [réglages fins] ===\n" + r + \
        "\nif (typeof module !== \"undefined\") {\n  module.exports = { " + ", ".join(exports + noms) + " };\n}\n"
    ecrire(chemin, texte)

module("moteur/physique.js", "// Physique : gravité, vitesse, sauts.", """// === [gravité] ===
const GRAVITE = 0.6;
function appliquerGravite(corps) { corps.vy = Math.min(corps.vy + GRAVITE, 12); }
function deplacer(corps) { corps.x += corps.vx; corps.y += corps.vy; }
function sauter(corps) { if (corps.auSol) { corps.vy = -11; corps.auSol = false; } }""", ["appliquerGravite", "deplacer", "sauter"], 40, "phys")
module("moteur/collisions.js", "// Collisions entre rectangles et avec le décor.", """// === [rectangles] ===
function seTouchent(a, b) { return a.x < b.x + b.l && a.x + a.l > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }""", ["seTouchent"], 40, "coll")
module("moteur/camera.js", "// Caméra qui suit le joueur.", """// === [suivi] ===
function suivre(camera, cible, largeur) { camera.x = Math.max(0, cible.x - largeur / 2); }""", ["suivre"], 35, "cam")
module("moteur/boucle.js", "// Boucle principale : mise à jour puis dessin, 60 fois par seconde.", """// === [boucle] ===
function pas(etat, dt) { etat.temps += dt; return etat; }""", ["pas"], 35, "boucle")
module("entites/joueur.js", "// Joueur : création, vies, contrôles.", """// === [joueur] ===
function creerJoueur() { return { x: 40, y: 200, vx: 0, vy: 0, l: 20, h: 30, vies: 3, auSol: false, pieces: 0 }; }
function perdreVie(j) { j.vies = Math.max(0, j.vies - 1); return j.vies === 0; }""", ["creerJoueur", "perdreVie"], 40, "joueur")
module("entites/ennemis.js", "// Ennemis : types, patrouilles.", """// === [types d'ennemis] ===
const TYPES = { escargot: { vitesse: 0.5 }, abeille: { vitesse: 1.5 }, crabe: { vitesse: 1 } };
function creerEnnemi(type, x, y) { return { type, x, y, vx: TYPES[type].vitesse, l: 20, h: 20 }; }""", ["TYPES", "creerEnnemi"], 45, "enn")
module("entites/pieces.js", "// Pièces à ramasser.", """// === [pièces] ===
function ramasser(joueur, piece) { if (!piece.prise) { piece.prise = true; joueur.pieces += 1; } }""", ["ramasser"], 30, "piece")
module("audio/sons.js", "// Sons du jeu : chargement, lecture, volume et touche M (muet).", """// === [état du son] ===
function creerAudio() { return { muet: false, volume: 0.8, joues: [] }; }

// === [muet] ===
function basculerMuet(audio) {
  const avant = audio.muet;
  audio.muet = avant ? true : false;
  return audio.muet;
}

// === [lecture] ===
function jouerSon(audio, nom) {
  if (audio.muet) return false;
  audio.joues.push(nom);
  return true;
}
function regleVolume(audio, v) { audio.volume = Math.max(0, Math.min(1, v)); }""", ["creerAudio", "basculerMuet", "jouerSon", "regleVolume"], 45, "son")
module("interface/menus.js", "// Menus : accueil, pause, options.", """// === [menus] ===
const MENUS = ["accueil", "options", "credits"];
function menuSuivant(i) { return (i + 1) % MENUS.length; }""", ["MENUS", "menuSuivant"], 40, "menu")
module("interface/hud.js", "// Affichage en jeu : vies, pièces, temps.", """// === [hud] ===
function texteHud(j, temps) { return `Vies ${j.vies}  Pièces ${j.pieces}  ${Math.floor(temps)}s`; }""", ["texteHud"], 35, "hud")
module("interface/sauvegarde.js", "// Sauvegarde de la progression (texte JSON).", """// === [sauvegarde] ===
function exporter(etat) { return JSON.stringify({ niveau: etat.niveau, pieces: etat.pieces }); }
function importer(t) { return JSON.parse(t); }""", ["exporter", "importer"], 35, "sauve")

# niveaux : modèle + 12 niveaux terminés + registre
MODELE = """// Modèle de niveau : copier ce fichier pour créer un niveau (garder les mêmes champs).
// Un niveau = nom, couleurs, largeur, plateformes [x, y, largeur], ennemis [type, x, y], pièces [x, y].
const NIVEAU = {
  nom: "modele",
  titre: "Modèle",
  couleurs: { ciel: "#87ceeb", sol: "#5d4037" },
  largeur: 2000,
  plateformes: [[0, 400, 2000], [300, 320, 120]],
  ennemis: [["escargot", 500, 380]],
  pieces: [[320, 290]],
};
if (typeof module !== "undefined") module.exports = NIVEAU;
"""
ecrire("niveaux/_modele.js", MODELE)
noms = ["plaine", "foret", "grotte", "plage", "desert", "neige", "marais", "ville", "chateau", "nuages", "usine", "jungle"]
for k, n in enumerate(noms):
    plat = ",\n    ".join(f"[{i*150}, {400 - (i*37 % 160)}, {80 + i*7 % 90}]" for i in range(40))
    enn = ",\n    ".join(f"[\"{['escargot','abeille','crabe'][i%3]}\", {200 + i*170}, {380 - (i*29 % 120)}]" for i in range(18))
    pie = ",\n    ".join(f"[{100 + i*90}, {300 - (i*41 % 150)}]" for i in range(30))
    ecrire(f"niveaux/{n}.js", f"""// Niveau {k+1} : {n} (terminé : ne pas modifier).
const NIVEAU = {{
  nom: "{n}",
  titre: "{n.capitalize()}",
  couleurs: {{ ciel: "#{(k*40)%256:02x}{(k*90)%256:02x}ff", sol: "#{(k*70)%256:02x}4030" }},
  largeur: {6000 + k*150},
  plateformes: [
    {plat}
  ],
  ennemis: [
    {enn}
  ],
  pieces: [
    {pie}
  ],
}};
if (typeof module !== "undefined") module.exports = NIVEAU;
""")
ecrire("niveaux/index.js", "// Liste des niveaux, dans l'ordre du jeu. Ajouter un niveau : une ligne ici.\nconst LISTE = [\n" +
       "".join(f"  \"{n}\",\n" for n in noms) + "];\nif (typeof module !== \"undefined\") module.exports = LISTE;\n")
ecrire("tests/run.js", """// Tests : node tests/run.js -> OK ou erreurs.
const path = require("path");
const err = [];
const v = (c, m) => { if (!c) err.push(m); };
const P = require("../moteur/physique.js");
const c = { x: 0, y: 0, vx: 1, vy: 0, auSol: true };
P.sauter(c); v(c.vy < 0, "sauter donne une vitesse vers le haut");
const C = require("../moteur/collisions.js");
v(C.seTouchent({ x: 0, y: 0, l: 10, h: 10 }, { x: 5, y: 5, l: 10, h: 10 }), "deux rectangles qui se chevauchent se touchent");
const S = require("../audio/sons.js");
const a = S.creerAudio(); v(S.jouerSon(a, "saut") === true, "un son se joue quand le jeu n'est pas muet");
const liste = require("../niveaux/index.js");
for (const n of liste) {
  const N = require(path.join("..", "niveaux", n + ".js"));
  v(N.nom === n && Array.isArray(N.plateformes) && N.plateformes.length > 0, "niveau valide : " + n);
}
if (err.length) { console.log("ERREURS:\\n- " + err.join("\\n- ")); process.exit(1); }
console.log("OK");
""")
ecrire("CLAUDE.md", """# Aventure

Jeu de plateformes en JavaScript (sans bibliothèque). Logique dans des modules utilisables aussi dans node.

- Où est quoi : voir la carte du code dans `NOTES_PROJET.md`.
- Tests : `node tests/run.js` (doit afficher OK).
- Les 12 niveaux existants (`niveaux/*.js` sauf `_modele.js`) sont terminés : ne pas les modifier.
- Nouveau niveau : copier `niveaux/_modele.js`, puis l'ajouter à `niveaux/index.js`.
- Livrer : commit sur `main` puis `git push`.
""")
ecrire("NOTES_PROJET.md", """# Notes du projet Aventure

## État
- 12 niveaux jouables, ennemis, pièces, sons, menus, sauvegarde.
- Reste : niveau 13, meilleur temps par niveau.

## Carte du code
- `moteur/physique.js` : gravité, deplacer, sauter.
- `moteur/collisions.js` : seTouchent.
- `moteur/camera.js` : suivre. `moteur/boucle.js` : pas.
- `entites/joueur.js` : creerJoueur, perdreVie. `entites/ennemis.js` : TYPES, creerEnnemi. `entites/pieces.js` : ramasser.
- `audio/sons.js` : creerAudio, basculerMuet (touche M), jouerSon, regleVolume.
- `interface/menus.js`, `interface/hud.js`, `interface/sauvegarde.js` : menus, affichage, sauvegarde.
- `niveaux/_modele.js` : modèle à copier. `niveaux/index.js` : ordre des niveaux. `niveaux/<nom>.js` : 12 niveaux.
- `tests/run.js` : tests.
- Chaque module finit par une section `[réglages fins]` (petits calculs, rarement utile à lire).

## Décisions
- Pas de bibliothèque externe.
- Les niveaux sont des données pures (aucune fonction dedans).

## Pièges
- Toujours ajouter un nouveau niveau dans `niveaux/index.js`, sinon il n'apparaît pas.
""")
