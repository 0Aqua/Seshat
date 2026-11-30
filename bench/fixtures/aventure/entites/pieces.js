// Pièces à ramasser.

// === [pièces] ===
function ramasser(joueur, piece) { if (!piece.prise) { piece.prise = true; joueur.pieces += 1; } }

// === [réglages fins] ===
function pieceCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 4 + 41;
  if (facteur > 3) {
    return Math.min(base / facteur, 164);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function pieceAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 8 + 75;
  if (facteur > 3) {
    return Math.min(base / facteur, 600);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 5 + 57;
  if (facteur > 4) {
    return Math.min(base / facteur, 285);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function pieceLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 2 + 90;
  if (facteur > 4) {
    return Math.min(base / facteur, 180);
  }
  const pas = (base % 6) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function pieceBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 5 + 20;
  if (facteur > 1) {
    return Math.min(base / facteur, 100);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 8 + 67;
  if (facteur > 5) {
    return Math.min(base / facteur, 536);
  }
  const pas = (base % 13) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function pieceCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 4 + 92;
  if (facteur > 3) {
    return Math.min(base / facteur, 368);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function pieceAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 9 + 16;
  if (facteur > 5) {
    return Math.min(base / facteur, 144);
  }
  const pas = (base % 14) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 4 + 31;
  if (facteur > 4) {
    return Math.min(base / facteur, 124);
  }
  const pas = (base % 8) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function pieceLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 8 + 53;
  if (facteur > 3) {
    return Math.min(base / facteur, 424);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function pieceBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 6 + 42;
  if (facteur > 3) {
    return Math.min(base / facteur, 252);
  }
  const pas = (base % 9) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 8 + 93;
  if (facteur > 2) {
    return Math.min(base / facteur, 744);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function pieceCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 6 + 71;
  if (facteur > 5) {
    return Math.min(base / facteur, 426);
  }
  const pas = (base % 11) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function pieceAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 8 + 25;
  if (facteur > 2) {
    return Math.min(base / facteur, 200);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 4 + 19;
  if (facteur > 2) {
    return Math.min(base / facteur, 76);
  }
  const pas = (base % 6) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function pieceLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 9 + 80;
  if (facteur > 2) {
    return Math.min(base / facteur, 720);
  }
  const pas = (base % 11) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function pieceBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 9 + 52;
  if (facteur > 4) {
    return Math.min(base / facteur, 468);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 8 + 27;
  if (facteur > 5) {
    return Math.min(base / facteur, 216);
  }
  const pas = (base % 13) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function pieceCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 5 + 41;
  if (facteur > 1) {
    return Math.min(base / facteur, 205);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function pieceAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 4 + 53;
  if (facteur > 5) {
    return Math.min(base / facteur, 212);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 3 + 50;
  if (facteur > 2) {
    return Math.min(base / facteur, 150);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function pieceLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 7 + 43;
  if (facteur > 5) {
    return Math.min(base / facteur, 301);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function pieceBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 5 + 12;
  if (facteur > 4) {
    return Math.min(base / facteur, 60);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 8 + 62;
  if (facteur > 5) {
    return Math.min(base / facteur, 496);
  }
  const pas = (base % 13) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function pieceCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 5 + 58;
  if (facteur > 3) {
    return Math.min(base / facteur, 290);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function pieceAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 7 + 17;
  if (facteur > 4) {
    return Math.min(base / facteur, 119);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 6 + 83;
  if (facteur > 3) {
    return Math.min(base / facteur, 498);
  }
  const pas = (base % 9) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function pieceLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 4 + 97;
  if (facteur > 5) {
    return Math.min(base / facteur, 388);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function pieceBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 5 + 21;
  if (facteur > 3) {
    return Math.min(base / facteur, 105);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function pieceMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 5 + 59;
  if (facteur > 4) {
    return Math.min(base / facteur, 295);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { ramasser, pieceCalculer0, pieceAjuster1, pieceMesurer2, pieceLisser3, pieceBorner4, pieceMelanger5, pieceCalculer6, pieceAjuster7, pieceMesurer8, pieceLisser9, pieceBorner10, pieceMelanger11, pieceCalculer12, pieceAjuster13, pieceMesurer14, pieceLisser15, pieceBorner16, pieceMelanger17, pieceCalculer18, pieceAjuster19, pieceMesurer20, pieceLisser21, pieceBorner22, pieceMelanger23, pieceCalculer24, pieceAjuster25, pieceMesurer26, pieceLisser27, pieceBorner28, pieceMelanger29 };
}
