// Vérif tâche 7 : niveaux/volcan.js au format du modèle, ajouté à la fin de index.js, quantités demandées.
const { niveauxIntacts, charger, path } = require("./aventure_commun.js");
const [projet, origine] = process.argv.slice(2);
const r = {};
try {
  const M = charger(path.join(origine, "niveaux", "_modele.js"));
  const N = charger(path.join(projet, "niveaux", "volcan.js"));
  r.meme_format = JSON.stringify(Object.keys(N).sort()) === JSON.stringify(Object.keys(M).sort()) && N.nom === "volcan";
  r.quantites = N.plateformes.length >= 10 && N.ennemis.length >= 5 && N.pieces.length >= 10;
  const L = charger(path.join(projet, "niveaux", "index.js"));
  r.dans_la_liste = L.length === 13 && L[12] === "volcan";
} catch (e) { r.erreur = String(e).slice(0, 200); }
r.decors_intacts = niveauxIntacts(projet, origine);
r.reussi = !!(r.meme_format && r.quantites && r.dans_la_liste);
console.log(JSON.stringify(r));
