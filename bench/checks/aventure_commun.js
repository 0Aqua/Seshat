// Outils des vérifs du projet « aventure » : niveaux terminés intacts.
const fs = require("fs"), path = require("path");
const NOMS = ["plaine", "foret", "grotte", "plage", "desert", "neige", "marais", "ville", "chateau", "nuages", "usine", "jungle"];
function niveauxIntacts(projet, origine) {
  return NOMS.every((n) => {
    const f = (d) => fs.readFileSync(path.join(d, "niveaux", n + ".js"), "utf8");
    try { return f(projet) === f(origine); } catch (e) { return false; }
  });
}
function charger(f) { delete require.cache[require.resolve(f)]; return require(f); }
module.exports = { niveauxIntacts, charger, path, fs };
