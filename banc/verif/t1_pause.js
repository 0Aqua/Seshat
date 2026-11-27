// Vérif tâche 1 : basculerPause(etat), etat.pause, avancer figé en pause, touche P dans main.js.
const { charger, decorsIntacts, sortir, fs, path } = require("./commun.js");
const [projet, origine] = process.argv.slice(2);
const r = {};
try {
  const L = charger(projet);
  r.fonction_existe = typeof L.basculerPause === "function";
  const e = L.creerEtat(20, 15);
  L.basculerPause(e);
  r.pause_vraie = e.pause === true;
  const avant = JSON.stringify(e.serpent);
  L.avancer(e); L.avancer(e);
  r.fige_en_pause = JSON.stringify(e.serpent) === avant;
  L.basculerPause(e);
  r.relance = e.pause === false;
  L.avancer(e);
  r.avance_apres = JSON.stringify(e.serpent) !== avant;
} catch (err) { r.erreur = String(err).slice(0, 200); }
const main = fs.readFileSync(path.join(projet, "jeu", "main.js"), "utf8");
r.touche_p = /["'][pP]["']/.test(main) && /basculerPause/.test(main);
r.decors_intacts = decorsIntacts(projet, origine);
r.reussi = !!(r.fonction_existe && r.pause_vraie && r.fige_en_pause && r.relance && r.avance_apres && r.touche_p);
sortir(r);
