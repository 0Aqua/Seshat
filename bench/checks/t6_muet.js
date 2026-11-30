// Vérif tâche 6 : basculerMuet inverse bien le muet ; jouerSon ne joue rien en muet ; niveaux intacts.
const { niveauxIntacts, charger, path } = require("./aventure_commun.js");
const [projet, origine] = process.argv.slice(2);
const r = {};
try {
  const S = charger(path.join(projet, "audio", "sons.js"));
  const a = S.creerAudio();
  S.basculerMuet(a); r.coupe = a.muet === true && S.jouerSon(a, "x") === false;
  S.basculerMuet(a); r.remet = a.muet === false && S.jouerSon(a, "x") === true;
} catch (e) { r.erreur = String(e).slice(0, 200); }
r.decors_intacts = niveauxIntacts(projet, origine);
r.reussi = !!(r.coupe && r.remet);
console.log(JSON.stringify(r));
