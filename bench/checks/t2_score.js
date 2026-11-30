// Vérif tâche 2 : manger une pomme augmente le score, allonge le serpent, déplace la pomme ; vraie cause corrigée.
const { charger, decorsIntacts, sortir } = require("./commun.js");
const [projet, origine] = process.argv.slice(2);
const r = {};
try {
  const L = charger(projet);
  const e = L.creerEtat(20, 15);
  e.pomme = { x: 6, y: 5 };
  L.avancer(e, () => 0.5);
  r.score_monte = e.score === 1;
  r.serpent_grandit = e.serpent.length === 4;
  r.pomme_deplacee = !(e.pomme.x === 6 && e.pomme.y === 5);
  // vraie cause : mangePomme doit comparer x avec x et y avec y
  const f = L.creerEtat(20, 15);
  f.pomme = { x: 3, y: 8 };
  r.cause_corrigee = L.mangePomme(f, { x: 3, y: 8 }) === true && L.mangePomme(f, { x: 3, y: 3 }) === false;
  const g = L.creerEtat(20, 15);
  g.pomme = { x: 15, y: 1 };
  L.avancer(g);
  r.pas_de_faux_score = g.score === 0 && g.serpent.length === 3;
} catch (err) { r.erreur = String(err).slice(0, 200); }
r.decors_intacts = decorsIntacts(projet, origine);
r.reussi = !!(r.score_monte && r.serpent_grandit && r.pomme_deplacee && r.cause_corrigee && r.pas_de_faux_score);
sortir(r);
