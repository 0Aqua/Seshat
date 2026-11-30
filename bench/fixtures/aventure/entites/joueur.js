// Joueur : création, vies, contrôles.

// === [joueur] ===
function creerJoueur() { return { x: 40, y: 200, vx: 0, vy: 0, l: 20, h: 30, vies: 3, auSol: false, pieces: 0 }; }
function perdreVie(j) { j.vies = Math.max(0, j.vies - 1); return j.vies === 0; }

// === [réglages fins] ===
function joueurCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 6 + 89;
  if (facteur > 2) {
    return Math.min(base / facteur, 534);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function joueurAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 2 + 77;
  if (facteur > 2) {
    return Math.min(base / facteur, 154);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 3 + 30;
  if (facteur > 3) {
    return Math.min(base / facteur, 90);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function joueurLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 2 + 33;
  if (facteur > 2) {
    return Math.min(base / facteur, 66);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function joueurBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 6 + 90;
  if (facteur > 3) {
    return Math.min(base / facteur, 540);
  }
  const pas = (base % 9) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 5 + 47;
  if (facteur > 4) {
    return Math.min(base / facteur, 235);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function joueurCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 4 + 44;
  if (facteur > 3) {
    return Math.min(base / facteur, 176);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function joueurAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 2 + 42;
  if (facteur > 1) {
    return Math.min(base / facteur, 84);
  }
  const pas = (base % 3) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 2 + 12;
  if (facteur > 5) {
    return Math.min(base / facteur, 24);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function joueurLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 5 + 75;
  if (facteur > 4) {
    return Math.min(base / facteur, 375);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function joueurBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 5 + 67;
  if (facteur > 1) {
    return Math.min(base / facteur, 335);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 8 + 94;
  if (facteur > 4) {
    return Math.min(base / facteur, 752);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function joueurCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 8 + 74;
  if (facteur > 3) {
    return Math.min(base / facteur, 592);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function joueurAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 5 + 39;
  if (facteur > 3) {
    return Math.min(base / facteur, 195);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 5 + 91;
  if (facteur > 2) {
    return Math.min(base / facteur, 455);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function joueurLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 8 + 54;
  if (facteur > 1) {
    return Math.min(base / facteur, 432);
  }
  const pas = (base % 9) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function joueurBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 4 + 11;
  if (facteur > 1) {
    return Math.min(base / facteur, 44);
  }
  const pas = (base % 5) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 6 + 65;
  if (facteur > 2) {
    return Math.min(base / facteur, 390);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function joueurCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 2 + 20;
  if (facteur > 4) {
    return Math.min(base / facteur, 40);
  }
  const pas = (base % 6) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function joueurAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 6 + 86;
  if (facteur > 2) {
    return Math.min(base / facteur, 516);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 6 + 15;
  if (facteur > 4) {
    return Math.min(base / facteur, 90);
  }
  const pas = (base % 10) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function joueurLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 4 + 30;
  if (facteur > 3) {
    return Math.min(base / facteur, 120);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function joueurBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 9 + 10;
  if (facteur > 3) {
    return Math.min(base / facteur, 90);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 7 + 52;
  if (facteur > 5) {
    return Math.min(base / facteur, 364);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function joueurCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 7 + 41;
  if (facteur > 1) {
    return Math.min(base / facteur, 287);
  }
  const pas = (base % 8) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function joueurAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 6 + 37;
  if (facteur > 3) {
    return Math.min(base / facteur, 222);
  }
  const pas = (base % 9) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 4 + 10;
  if (facteur > 3) {
    return Math.min(base / facteur, 40);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function joueurLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 8 + 20;
  if (facteur > 4) {
    return Math.min(base / facteur, 160);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function joueurBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 6 + 74;
  if (facteur > 2) {
    return Math.min(base / facteur, 444);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 5 + 74;
  if (facteur > 1) {
    return Math.min(base / facteur, 370);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function joueurCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 3 + 43;
  if (facteur > 1) {
    return Math.min(base / facteur, 129);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function joueurAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 4 + 61;
  if (facteur > 5) {
    return Math.min(base / facteur, 244);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 2 + 60;
  if (facteur > 1) {
    return Math.min(base / facteur, 120);
  }
  const pas = (base % 3) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function joueurLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 6 + 48;
  if (facteur > 2) {
    return Math.min(base / facteur, 288);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function joueurBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 3 + 84;
  if (facteur > 5) {
    return Math.min(base / facteur, 252);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMelanger35(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 35)
  const base = valeur * 4 + 94;
  if (facteur > 5) {
    return Math.min(base / facteur, 376);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function joueurCalculer36(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 36)
  const base = valeur * 8 + 51;
  if (facteur > 4) {
    return Math.min(base / facteur, 408);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function joueurAjuster37(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 37)
  const base = valeur * 4 + 46;
  if (facteur > 5) {
    return Math.min(base / facteur, 184);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function joueurMesurer38(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 38)
  const base = valeur * 4 + 15;
  if (facteur > 5) {
    return Math.min(base / facteur, 60);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function joueurLisser39(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 39)
  const base = valeur * 8 + 99;
  if (facteur > 5) {
    return Math.min(base / facteur, 792);
  }
  const pas = (base % 13) / 6;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { creerJoueur, perdreVie, joueurCalculer0, joueurAjuster1, joueurMesurer2, joueurLisser3, joueurBorner4, joueurMelanger5, joueurCalculer6, joueurAjuster7, joueurMesurer8, joueurLisser9, joueurBorner10, joueurMelanger11, joueurCalculer12, joueurAjuster13, joueurMesurer14, joueurLisser15, joueurBorner16, joueurMelanger17, joueurCalculer18, joueurAjuster19, joueurMesurer20, joueurLisser21, joueurBorner22, joueurMelanger23, joueurCalculer24, joueurAjuster25, joueurMesurer26, joueurLisser27, joueurBorner28, joueurMelanger29, joueurCalculer30, joueurAjuster31, joueurMesurer32, joueurLisser33, joueurBorner34, joueurMelanger35, joueurCalculer36, joueurAjuster37, joueurMesurer38, joueurLisser39 };
}
