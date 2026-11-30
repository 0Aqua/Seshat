// Point d'entrée du navigateur : clavier, boucle du jeu, choix du thème.
// Relie logique.js (règles) et dessin.js (affichage).

// === [démarrage] ===
const canvas = document.getElementById("jeu");
const ctx = canvas.getContext("2d");
let etat = creerEtat(20, 15);
let theme = "herbe";
canvas.width = etat.largeur * TAILLE_CASE;
canvas.height = etat.hauteur * TAILLE_CASE;

// === [clavier] ===
document.addEventListener("keydown", (ev) => {
  if (ev.key === "ArrowUp") changerDirection(etat, 0, -1);
  if (ev.key === "ArrowDown") changerDirection(etat, 0, 1);
  if (ev.key === "ArrowLeft") changerDirection(etat, -1, 0);
  if (ev.key === "ArrowRight") changerDirection(etat, 1, 0);
  if (ev.key === "t") {
    const noms = Object.keys(DECORS);
    theme = noms[(noms.indexOf(theme) + 1) % noms.length];
  }
});

// === [boucle] ===
let dernier = 0;
function boucle(temps) {
  if (temps - dernier > 120) {
    avancer(etat);
    dernier = temps;
  }
  dessinerTout(ctx, etat, theme, temps);
  requestAnimationFrame(boucle);
}
requestAnimationFrame(boucle);
