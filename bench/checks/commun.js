// Outils communs aux vérifications JS : charge la logique du projet testé, compare les décors.
const fs = require("fs"), path = require("path");
function charger(projet) {
  const f = path.join(projet, "jeu", "logique.js");
  delete require.cache[require.resolve(f)];
  return require(f);
}
function blocDecors(texte) {
  const i = texte.indexOf("// === [décor herbe] ===");
  const j = texte.indexOf("};", texte.indexOf("const DECORS = {"));
  return i < 0 || j < 0 ? null : texte.slice(i, j + 2);
}
function decorsIntacts(projet, origine) {
  const a = blocDecors(fs.readFileSync(path.join(projet, "jeu", "dessin.js"), "utf8"));
  const b = blocDecors(fs.readFileSync(path.join(origine, "jeu", "dessin.js"), "utf8"));
  return a !== null && a === b;
}
function sortir(res) { console.log(JSON.stringify(res)); }
module.exports = { charger, decorsIntacts, sortir, fs, path };
