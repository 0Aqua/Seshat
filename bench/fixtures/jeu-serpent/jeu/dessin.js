// Dessin du jeu sur le canvas : fond, décors par thème, serpent, pomme, textes.
// Ne contient aucune règle du jeu (voir logique.js).

const TAILLE_CASE = 24;

// === [décor herbe] ===
function dessinerFondHerbe(ctx, largeur, hauteur) {
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#285078";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsHerbe(ctx, largeur, hauteur, temps) {
  const n = 5;
  for (let k = 0; k < n; k++) {
    const px = ((k * 7 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 3) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#285078";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor sable] ===
function dessinerFondSable(ctx, largeur, hauteur) {
  ctx.fillStyle = "#255b35";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#656195";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsSable(ctx, largeur, hauteur, temps) {
  const n = 6;
  for (let k = 0; k < n; k++) {
    const px = ((k * 8 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 4) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#656195";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor neige] ===
function dessinerFondNeige(ctx, largeur, hauteur) {
  ctx.fillStyle = "#4ab66a";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#a272b2";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsNeige(ctx, largeur, hauteur, temps) {
  const n = 7;
  for (let k = 0; k < n; k++) {
    const px = ((k * 9 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 5) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#a272b2";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor lave] ===
function dessinerFondLave(ctx, largeur, hauteur) {
  ctx.fillStyle = "#6f119f";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#df83cf";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsLave(ctx, largeur, hauteur, temps) {
  const n = 8;
  for (let k = 0; k < n; k++) {
    const px = ((k * 10 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 6) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#df83cf";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor nuit] ===
function dessinerFondNuit(ctx, largeur, hauteur) {
  ctx.fillStyle = "#946cd4";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#1c94ec";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsNuit(ctx, largeur, hauteur, temps) {
  const n = 9;
  for (let k = 0; k < n; k++) {
    const px = ((k * 11 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 7) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#1c94ec";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor foret] ===
function dessinerFondForet(ctx, largeur, hauteur) {
  ctx.fillStyle = "#b9c709";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#59a509";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsForet(ctx, largeur, hauteur, temps) {
  const n = 10;
  for (let k = 0; k < n; k++) {
    const px = ((k * 12 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 8) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#59a509";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor plage] ===
function dessinerFondPlage(ctx, largeur, hauteur) {
  ctx.fillStyle = "#de223e";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#96b626";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsPlage(ctx, largeur, hauteur, temps) {
  const n = 11;
  for (let k = 0; k < n; k++) {
    const px = ((k * 13 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 9) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#96b626";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor desert] ===
function dessinerFondDesert(ctx, largeur, hauteur) {
  ctx.fillStyle = "#037d73";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#d3c743";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsDesert(ctx, largeur, hauteur, temps) {
  const n = 12;
  for (let k = 0; k < n; k++) {
    const px = ((k * 14 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 10) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#d3c743";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor glace] ===
function dessinerFondGlace(ctx, largeur, hauteur) {
  ctx.fillStyle = "#28d8a8";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#10d860";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsGlace(ctx, largeur, hauteur, temps) {
  const n = 13;
  for (let k = 0; k < n; k++) {
    const px = ((k * 15 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 11) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#10d860";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor ville] ===
function dessinerFondVille(ctx, largeur, hauteur) {
  ctx.fillStyle = "#4d33dd";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#4de97d";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsVille(ctx, largeur, hauteur, temps) {
  const n = 14;
  for (let k = 0; k < n; k++) {
    const px = ((k * 16 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 12) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#4de97d";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor grotte] ===
function dessinerFondGrotte(ctx, largeur, hauteur) {
  ctx.fillStyle = "#728e12";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#8afa9a";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsGrotte(ctx, largeur, hauteur, temps) {
  const n = 15;
  for (let k = 0; k < n; k++) {
    const px = ((k * 17 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 13) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#8afa9a";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [décor marais] ===
function dessinerFondMarais(ctx, largeur, hauteur) {
  ctx.fillStyle = "#97e947";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = "#c70bb7";
        ctx.globalAlpha = 0.15;
        ctx.fillRect(x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE, TAILLE_CASE);
        ctx.globalAlpha = 1;
      }
    }
  }
}

function dessinerDetailsMarais(ctx, largeur, hauteur, temps) {
  const n = 16;
  for (let k = 0; k < n; k++) {
    const px = ((k * 18 + temps * 0.01) % largeur) * TAILLE_CASE;
    const py = ((k * 14) % hauteur) * TAILLE_CASE;
    ctx.fillStyle = "#c70bb7";
    ctx.beginPath();
    ctx.arc(px + TAILLE_CASE / 2, py + TAILLE_CASE / 2, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

// === [table des décors] ===
const DECORS = {
  herbe: { fond: dessinerFondHerbe, details: dessinerDetailsHerbe },
  sable: { fond: dessinerFondSable, details: dessinerDetailsSable },
  neige: { fond: dessinerFondNeige, details: dessinerDetailsNeige },
  lave: { fond: dessinerFondLave, details: dessinerDetailsLave },
  nuit: { fond: dessinerFondNuit, details: dessinerDetailsNuit },
  foret: { fond: dessinerFondForet, details: dessinerDetailsForet },
  plage: { fond: dessinerFondPlage, details: dessinerDetailsPlage },
  desert: { fond: dessinerFondDesert, details: dessinerDetailsDesert },
  glace: { fond: dessinerFondGlace, details: dessinerDetailsGlace },
  ville: { fond: dessinerFondVille, details: dessinerDetailsVille },
  grotte: { fond: dessinerFondGrotte, details: dessinerDetailsGrotte },
  marais: { fond: dessinerFondMarais, details: dessinerDetailsMarais },
};

// === [serpent et pomme] ===
function dessinerSerpent(ctx, serpent) {
  serpent.forEach((c, i) => {
    ctx.fillStyle = i === 0 ? "#2e7d32" : "#66bb6a";
    ctx.fillRect(c.x * TAILLE_CASE + 1, c.y * TAILLE_CASE + 1, TAILLE_CASE - 2, TAILLE_CASE - 2);
  });
}

function dessinerPomme(ctx, pomme) {
  ctx.fillStyle = "#e53935";
  ctx.beginPath();
  ctx.arc(pomme.x * TAILLE_CASE + TAILLE_CASE / 2, pomme.y * TAILLE_CASE + TAILLE_CASE / 2, TAILLE_CASE / 2 - 3, 0, Math.PI * 2);
  ctx.fill();
}

// === [textes] ===
function dessinerScore(ctx, score) {
  ctx.fillStyle = "#ffffff";
  ctx.font = "16px sans-serif";
  ctx.fillText("Score : " + score, 8, 20);
}

function dessinerMessage(ctx, largeur, hauteur, texte) {
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fillRect(0, 0, largeur * TAILLE_CASE, hauteur * TAILLE_CASE);
  ctx.fillStyle = "#ffffff";
  ctx.font = "28px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(texte, (largeur * TAILLE_CASE) / 2, (hauteur * TAILLE_CASE) / 2);
  ctx.textAlign = "left";
}

// === [tout dessiner] ===
function dessinerTout(ctx, etat, theme, temps) {
  const d = DECORS[theme] || DECORS.herbe;
  d.fond(ctx, etat.largeur, etat.hauteur);
  d.details(ctx, etat.largeur, etat.hauteur, temps);
  dessinerPomme(ctx, etat.pomme);
  dessinerSerpent(ctx, etat.serpent);
  dessinerScore(ctx, etat.score);
  if (etat.perdu) dessinerMessage(ctx, etat.largeur, etat.hauteur, "Perdu !");
}
