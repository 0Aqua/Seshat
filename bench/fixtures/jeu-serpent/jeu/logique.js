// Logique du jeu du serpent : état, déplacement, pommes, score.
// Aucun dessin ici (voir dessin.js). Utilisable dans le navigateur et dans node (tests).

// === [création] ===
function creerEtat(largeur, hauteur) {
  return {
    largeur: largeur,
    hauteur: hauteur,
    serpent: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }],
    direction: { x: 1, y: 0 },
    pomme: { x: 8, y: 5 },
    score: 0,
    perdu: false,
  };
}

// === [direction] ===
function changerDirection(etat, dx, dy) {
  // interdit le demi-tour
  if (etat.direction.x === -dx && etat.direction.y === -dy) return;
  etat.direction = { x: dx, y: dy };
}

// === [pommes] ===
function placerPomme(etat, hasard) {
  const h = hasard || Math.random;
  let essai = 0;
  do {
    etat.pomme = {
      x: Math.floor(h() * etat.largeur),
      y: Math.floor(h() * etat.hauteur),
    };
    essai++;
  } while (surLeSerpent(etat, etat.pomme) && essai < 1000);
}

function surLeSerpent(etat, p) {
  return etat.serpent.some((c) => c.x === p.x && c.y === p.y);
}

function mangePomme(etat, tete) {
  return tete.x === etat.pomme.x && tete.y === etat.pomme.x;
}

// === [avancer] ===
function avancer(etat, hasard) {
  if (etat.perdu) return;
  const tete = etat.serpent[0];
  const nouvelle = { x: tete.x + etat.direction.x, y: tete.y + etat.direction.y };
  if (
    nouvelle.x < 0 || nouvelle.y < 0 ||
    nouvelle.x >= etat.largeur || nouvelle.y >= etat.hauteur ||
    surLeSerpent(etat, nouvelle)
  ) {
    etat.perdu = true;
    return;
  }
  etat.serpent.unshift(nouvelle);
  if (mangePomme(etat, nouvelle)) {
    etat.score += 1;
    placerPomme(etat, hasard);
  } else {
    etat.serpent.pop();
  }
}

if (typeof module !== "undefined") {
  module.exports = { creerEtat, changerDirection, placerPomme, surLeSerpent, mangePomme, avancer };
}
