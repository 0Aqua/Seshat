// Ennemis : types, patrouilles.

// === [types d'ennemis] ===
const TYPES = { escargot: { vitesse: 0.5 }, abeille: { vitesse: 1.5 }, crabe: { vitesse: 1 } };
function creerEnnemi(type, x, y) { return { type, x, y, vx: TYPES[type].vitesse, l: 20, h: 20 }; }

// === [réglages fins] ===
function ennCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 4 + 77;
  if (facteur > 5) {
    return Math.min(base / facteur, 308);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function ennAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 2 + 97;
  if (facteur > 5) {
    return Math.min(base / facteur, 194);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function ennMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 5 + 20;
  if (facteur > 1) {
    return Math.min(base / facteur, 100);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function ennLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 2 + 27;
  if (facteur > 3) {
    return Math.min(base / facteur, 54);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 3 + 58;
  if (facteur > 4) {
    return Math.min(base / facteur, 174);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function ennMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 2 + 90;
  if (facteur > 1) {
    return Math.min(base / facteur, 180);
  }
  const pas = (base % 3) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function ennCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 5 + 72;
  if (facteur > 3) {
    return Math.min(base / facteur, 360);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 2 + 68;
  if (facteur > 1) {
    return Math.min(base / facteur, 136);
  }
  const pas = (base % 3) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function ennMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 3 + 94;
  if (facteur > 5) {
    return Math.min(base / facteur, 282);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function ennLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 3 + 70;
  if (facteur > 3) {
    return Math.min(base / facteur, 210);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 3 + 43;
  if (facteur > 2) {
    return Math.min(base / facteur, 129);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function ennMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 5 + 39;
  if (facteur > 4) {
    return Math.min(base / facteur, 195);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function ennCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 9 + 58;
  if (facteur > 1) {
    return Math.min(base / facteur, 522);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function ennAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 9 + 97;
  if (facteur > 3) {
    return Math.min(base / facteur, 873);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 2 + 88;
  if (facteur > 2) {
    return Math.min(base / facteur, 176);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function ennLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 3 + 86;
  if (facteur > 2) {
    return Math.min(base / facteur, 258);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function ennBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 7 + 42;
  if (facteur > 3) {
    return Math.min(base / facteur, 294);
  }
  const pas = (base % 10) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 4 + 11;
  if (facteur > 4) {
    return Math.min(base / facteur, 44);
  }
  const pas = (base % 8) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function ennCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 2 + 72;
  if (facteur > 3) {
    return Math.min(base / facteur, 144);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 3 + 98;
  if (facteur > 2) {
    return Math.min(base / facteur, 294);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function ennMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 9 + 47;
  if (facteur > 5) {
    return Math.min(base / facteur, 423);
  }
  const pas = (base % 14) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function ennLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 6 + 69;
  if (facteur > 4) {
    return Math.min(base / facteur, 414);
  }
  const pas = (base % 10) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function ennBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 9 + 25;
  if (facteur > 5) {
    return Math.min(base / facteur, 225);
  }
  const pas = (base % 14) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function ennMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 5 + 49;
  if (facteur > 1) {
    return Math.min(base / facteur, 245);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function ennCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 9 + 12;
  if (facteur > 3) {
    return Math.min(base / facteur, 108);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 9 + 19;
  if (facteur > 5) {
    return Math.min(base / facteur, 171);
  }
  const pas = (base % 14) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function ennMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 9 + 44;
  if (facteur > 4) {
    return Math.min(base / facteur, 396);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function ennLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 5 + 36;
  if (facteur > 1) {
    return Math.min(base / facteur, 180);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function ennBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 3 + 28;
  if (facteur > 5) {
    return Math.min(base / facteur, 84);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function ennMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 6 + 56;
  if (facteur > 2) {
    return Math.min(base / facteur, 336);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function ennCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 6 + 24;
  if (facteur > 3) {
    return Math.min(base / facteur, 144);
  }
  const pas = (base % 9) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 5 + 73;
  if (facteur > 4) {
    return Math.min(base / facteur, 365);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function ennMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 8 + 13;
  if (facteur > 2) {
    return Math.min(base / facteur, 104);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function ennLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 2 + 72;
  if (facteur > 4) {
    return Math.min(base / facteur, 144);
  }
  const pas = (base % 6) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function ennBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 8 + 48;
  if (facteur > 2) {
    return Math.min(base / facteur, 384);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function ennMelanger35(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 35)
  const base = valeur * 8 + 54;
  if (facteur > 4) {
    return Math.min(base / facteur, 432);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function ennCalculer36(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 36)
  const base = valeur * 7 + 25;
  if (facteur > 3) {
    return Math.min(base / facteur, 175);
  }
  const pas = (base % 10) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennAjuster37(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 37)
  const base = valeur * 2 + 51;
  if (facteur > 3) {
    return Math.min(base / facteur, 102);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennMesurer38(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 38)
  const base = valeur * 8 + 25;
  if (facteur > 2) {
    return Math.min(base / facteur, 200);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function ennLisser39(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 39)
  const base = valeur * 2 + 47;
  if (facteur > 3) {
    return Math.min(base / facteur, 94);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennBorner40(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 40)
  const base = valeur * 7 + 18;
  if (facteur > 4) {
    return Math.min(base / facteur, 126);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function ennMelanger41(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 41)
  const base = valeur * 8 + 85;
  if (facteur > 1) {
    return Math.min(base / facteur, 680);
  }
  const pas = (base % 9) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function ennCalculer42(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 42)
  const base = valeur * 7 + 64;
  if (facteur > 3) {
    return Math.min(base / facteur, 448);
  }
  const pas = (base % 10) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function ennAjuster43(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 43)
  const base = valeur * 2 + 45;
  if (facteur > 1) {
    return Math.min(base / facteur, 90);
  }
  const pas = (base % 3) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function ennMesurer44(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 44)
  const base = valeur * 2 + 94;
  if (facteur > 3) {
    return Math.min(base / facteur, 188);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { TYPES, creerEnnemi, ennCalculer0, ennAjuster1, ennMesurer2, ennLisser3, ennBorner4, ennMelanger5, ennCalculer6, ennAjuster7, ennMesurer8, ennLisser9, ennBorner10, ennMelanger11, ennCalculer12, ennAjuster13, ennMesurer14, ennLisser15, ennBorner16, ennMelanger17, ennCalculer18, ennAjuster19, ennMesurer20, ennLisser21, ennBorner22, ennMelanger23, ennCalculer24, ennAjuster25, ennMesurer26, ennLisser27, ennBorner28, ennMelanger29, ennCalculer30, ennAjuster31, ennMesurer32, ennLisser33, ennBorner34, ennMelanger35, ennCalculer36, ennAjuster37, ennMesurer38, ennLisser39, ennBorner40, ennMelanger41, ennCalculer42, ennAjuster43, ennMesurer44 };
}
