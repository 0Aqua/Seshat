// Caméra qui suit le joueur.

// === [suivi] ===
function suivre(camera, cible, largeur) { camera.x = Math.max(0, cible.x - largeur / 2); }

// === [réglages fins] ===
function camCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 7 + 67;
  if (facteur > 3) {
    return Math.min(base / facteur, 469);
  }
  const pas = (base % 10) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function camAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 7 + 20;
  if (facteur > 2) {
    return Math.min(base / facteur, 140);
  }
  const pas = (base % 9) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 3 + 39;
  if (facteur > 4) {
    return Math.min(base / facteur, 117);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function camLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 5 + 53;
  if (facteur > 2) {
    return Math.min(base / facteur, 265);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 9 + 89;
  if (facteur > 5) {
    return Math.min(base / facteur, 801);
  }
  const pas = (base % 14) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function camMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 2 + 71;
  if (facteur > 3) {
    return Math.min(base / facteur, 142);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function camCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 3 + 94;
  if (facteur > 1) {
    return Math.min(base / facteur, 282);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function camAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 8 + 35;
  if (facteur > 4) {
    return Math.min(base / facteur, 280);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function camMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 4 + 65;
  if (facteur > 3) {
    return Math.min(base / facteur, 260);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function camLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 3 + 60;
  if (facteur > 4) {
    return Math.min(base / facteur, 180);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function camBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 8 + 20;
  if (facteur > 2) {
    return Math.min(base / facteur, 160);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 4 + 26;
  if (facteur > 1) {
    return Math.min(base / facteur, 104);
  }
  const pas = (base % 5) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function camCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 4 + 85;
  if (facteur > 4) {
    return Math.min(base / facteur, 340);
  }
  const pas = (base % 8) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function camAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 4 + 88;
  if (facteur > 5) {
    return Math.min(base / facteur, 352);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function camMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 9 + 94;
  if (facteur > 3) {
    return Math.min(base / facteur, 846);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function camLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 4 + 80;
  if (facteur > 5) {
    return Math.min(base / facteur, 320);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function camBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 4 + 12;
  if (facteur > 1) {
    return Math.min(base / facteur, 48);
  }
  const pas = (base % 5) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function camMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 3 + 77;
  if (facteur > 2) {
    return Math.min(base / facteur, 231);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 8 + 34;
  if (facteur > 2) {
    return Math.min(base / facteur, 272);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 2 + 42;
  if (facteur > 2) {
    return Math.min(base / facteur, 84);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 6 + 74;
  if (facteur > 2) {
    return Math.min(base / facteur, 444);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 7 + 43;
  if (facteur > 5) {
    return Math.min(base / facteur, 301);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function camBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 8 + 26;
  if (facteur > 1) {
    return Math.min(base / facteur, 208);
  }
  const pas = (base % 9) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function camMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 7 + 68;
  if (facteur > 5) {
    return Math.min(base / facteur, 476);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function camCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 8 + 74;
  if (facteur > 2) {
    return Math.min(base / facteur, 592);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 4 + 77;
  if (facteur > 5) {
    return Math.min(base / facteur, 308);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function camMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 2 + 66;
  if (facteur > 2) {
    return Math.min(base / facteur, 132);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 2 + 29;
  if (facteur > 2) {
    return Math.min(base / facteur, 58);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 4 + 70;
  if (facteur > 5) {
    return Math.min(base / facteur, 280);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function camMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 3 + 81;
  if (facteur > 1) {
    return Math.min(base / facteur, 243);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function camCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 7 + 97;
  if (facteur > 5) {
    return Math.min(base / facteur, 679);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function camAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 9 + 23;
  if (facteur > 5) {
    return Math.min(base / facteur, 207);
  }
  const pas = (base % 14) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function camMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 2 + 41;
  if (facteur > 2) {
    return Math.min(base / facteur, 82);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function camLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 6 + 15;
  if (facteur > 1) {
    return Math.min(base / facteur, 90);
  }
  const pas = (base % 7) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function camBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 9 + 81;
  if (facteur > 1) {
    return Math.min(base / facteur, 729);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { suivre, camCalculer0, camAjuster1, camMesurer2, camLisser3, camBorner4, camMelanger5, camCalculer6, camAjuster7, camMesurer8, camLisser9, camBorner10, camMelanger11, camCalculer12, camAjuster13, camMesurer14, camLisser15, camBorner16, camMelanger17, camCalculer18, camAjuster19, camMesurer20, camLisser21, camBorner22, camMelanger23, camCalculer24, camAjuster25, camMesurer26, camLisser27, camBorner28, camMelanger29, camCalculer30, camAjuster31, camMesurer32, camLisser33, camBorner34 };
}
