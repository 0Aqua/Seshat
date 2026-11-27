// Modèle de niveau : copier ce fichier pour créer un niveau (garder les mêmes champs).
// Un niveau = nom, couleurs, largeur, plateformes [x, y, largeur], ennemis [type, x, y], pièces [x, y].
const NIVEAU = {
  nom: "modele",
  titre: "Modèle",
  couleurs: { ciel: "#87ceeb", sol: "#5d4037" },
  largeur: 2000,
  plateformes: [[0, 400, 2000], [300, 320, 120]],
  ennemis: [["escargot", 500, 380]],
  pieces: [[320, 290]],
};
if (typeof module !== "undefined") module.exports = NIVEAU;
