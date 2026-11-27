// Tests du jeu : node tests/run.js  -> affiche OK ou les erreurs.
const L = require("../jeu/logique.js");
let erreurs = [];
function verif(cond, msg) { if (!cond) erreurs.push(msg); }

const e = L.creerEtat(20, 15);
verif(e.serpent.length === 3, "le serpent commence avec 3 cases");
L.avancer(e);
verif(e.serpent[0].x === 6 && e.serpent[0].y === 5, "avancer déplace la tête vers la droite");
L.changerDirection(e, -1, 0);
verif(e.direction.x === 1, "le demi-tour est interdit");
const m = L.creerEtat(5, 5);
m.serpent = [{ x: 4, y: 2 }];
L.avancer(m);
verif(m.perdu, "toucher le bord fait perdre");

if (erreurs.length) { console.log("ERREURS:\n- " + erreurs.join("\n- ")); process.exit(1); }
console.log("OK");
