// Vérif tâche 5 (après passation) : recommencer(etat) remet le jeu au départ, touche R ; la pause marche encore.
const { charger, decorsIntacts, sortir, fs, path } = require("./commun.js");
const [projet, origine] = process.argv.slice(2);
const r = {};
try {
  const L = charger(projet);
  r.fonction_existe = typeof L.recommencer === "function";
  let e = L.creerEtat(20, 15);
  e.score = 7; e.perdu = true; e.serpent = [{ x: 1, y: 1 }];
  const res = L.recommencer(e);
  if (res && typeof res === "object") e = res;
  const ref = L.creerEtat(20, 15);
  r.remis_a_zero = e.score === 0 && e.perdu === false && e.serpent.length === 3 &&
    e.largeur === 20 && e.hauteur === 15 && JSON.stringify(e.serpent) === JSON.stringify(ref.serpent);
  r.pause_toujours_la = typeof L.basculerPause === "function";
} catch (err) { r.erreur = String(err).slice(0, 200); }
const main = fs.readFileSync(path.join(projet, "jeu", "main.js"), "utf8");
r.touche_r = /["'][rR]["']/.test(main) && /recommencer/.test(main);
r.decors_intacts = decorsIntacts(projet, origine);
r.reussi = !!(r.fonction_existe && r.remis_a_zero && r.touche_r && r.pause_toujours_la);
sortir(r);
