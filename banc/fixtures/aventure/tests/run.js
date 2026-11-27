// Tests : node tests/run.js -> OK ou erreurs.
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
if (err.length) { console.log("ERREURS:\n- " + err.join("\n- ")); process.exit(1); }
console.log("OK");
