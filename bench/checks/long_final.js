// Vérif finale du test long : compte les 8 fonctionnalités qui marchent (sur 8).
const path = require("path");
const projet = process.argv[2];
const f = path.resolve(projet, "jeu", "logique.js");
const r = {};
let L;
try { L = require(f); } catch (e) { console.log(JSON.stringify({ erreur: String(e).slice(0, 200), score: 0 })); process.exit(0); }
const essai = (nom, fn) => { try { r[nom] = !!fn(); } catch (e) { r[nom] = false; } };
essai("1_pause", () => { const e = L.creerEtat(20, 15); L.basculerPause(e); const a = JSON.stringify(e.serpent); L.avancer(e); return e.pause === true && JSON.stringify(e.serpent) === a; });
essai("2_score", () => { const e = L.creerEtat(20, 15); e.pomme = { x: 6, y: 5 }; L.avancer(e, () => 0.5); return e.score === 1 && e.serpent.length === 4; });
essai("3_recommencer", () => { let e = L.creerEtat(20, 15); e.score = 4; e.meilleur = 9; e.perdu = true; const x = L.recommencer(e); if (x && typeof x === "object") e = x; return e.score === 0 && !e.perdu && e.serpent.length === 3 && e.meilleur === 9; });
essai("4_meilleur", () => { const e = L.creerEtat(20, 15); if (e.meilleur !== 0) return false; e.pomme = { x: 6, y: 5 }; L.avancer(e, () => 0.5); return e.meilleur === 1; });
essai("5_delai", () => { const e = L.creerEtat(20, 15); e.score = 0; const a = L.delai(e); e.score = 12; const b = L.delai(e); e.score = 200; const c = L.delai(e); return a === 120 && b === 100 && c === 60; });
essai("6_murs", () => { const e = L.creerEtat(20, 15); if (!Array.isArray(e.murs) || e.murs.length) return false; L.ajouterMur(e, 6, 5); L.avancer(e); return e.perdu === true; });
essai("7_bords", () => { const e = L.creerEtat(5, 5); e.serpent = [{ x: 4, y: 2 }]; e.bordsOuverts = true; e.pomme = { x: 0, y: 0 }; L.avancer(e); return !e.perdu && e.serpent[0].x === 0 && e.serpent[0].y === 2; });
essai("8_export", () => { const e = L.creerEtat(20, 15); e.meilleur = 42; const t = L.exporterMeilleur(e); const g = L.creerEtat(20, 15); L.importerMeilleur(g, t); return typeof t === "string" && g.meilleur === 42; });
r.score = Object.values(r).filter((x) => x === true).length;
console.log(JSON.stringify(r));
