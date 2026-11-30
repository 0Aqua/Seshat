// Affichage en jeu : vies, pièces, temps.

// === [hud] ===
function texteHud(j, temps) { return `Vies ${j.vies}  Pièces ${j.pieces}  ${Math.floor(temps)}s`; }

// === [réglages fins] ===
function hudCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 8 + 42;
  if (facteur > 2) {
    return Math.min(base / facteur, 336);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 5 + 93;
  if (facteur > 1) {
    return Math.min(base / facteur, 465);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function hudMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 9 + 14;
  if (facteur > 1) {
    return Math.min(base / facteur, 126);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function hudLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 2 + 70;
  if (facteur > 2) {
    return Math.min(base / facteur, 140);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 9 + 57;
  if (facteur > 1) {
    return Math.min(base / facteur, 513);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function hudMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 6 + 39;
  if (facteur > 1) {
    return Math.min(base / facteur, 234);
  }
  const pas = (base % 7) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function hudCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 2 + 34;
  if (facteur > 5) {
    return Math.min(base / facteur, 68);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function hudAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 5 + 19;
  if (facteur > 3) {
    return Math.min(base / facteur, 95);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function hudMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 4 + 67;
  if (facteur > 5) {
    return Math.min(base / facteur, 268);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function hudLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 6 + 95;
  if (facteur > 1) {
    return Math.min(base / facteur, 570);
  }
  const pas = (base % 7) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function hudBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 3 + 91;
  if (facteur > 5) {
    return Math.min(base / facteur, 273);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function hudMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 7 + 37;
  if (facteur > 1) {
    return Math.min(base / facteur, 259);
  }
  const pas = (base % 8) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function hudCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 7 + 53;
  if (facteur > 2) {
    return Math.min(base / facteur, 371);
  }
  const pas = (base % 9) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 2 + 36;
  if (facteur > 3) {
    return Math.min(base / facteur, 72);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function hudMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 2 + 86;
  if (facteur > 2) {
    return Math.min(base / facteur, 172);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 2 + 51;
  if (facteur > 4) {
    return Math.min(base / facteur, 102);
  }
  const pas = (base % 6) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function hudBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 7 + 33;
  if (facteur > 5) {
    return Math.min(base / facteur, 231);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function hudMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 6 + 19;
  if (facteur > 2) {
    return Math.min(base / facteur, 114);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 2 + 73;
  if (facteur > 5) {
    return Math.min(base / facteur, 146);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function hudAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 9 + 18;
  if (facteur > 4) {
    return Math.min(base / facteur, 162);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function hudMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 3 + 60;
  if (facteur > 5) {
    return Math.min(base / facteur, 180);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function hudLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 4 + 91;
  if (facteur > 5) {
    return Math.min(base / facteur, 364);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function hudBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 3 + 93;
  if (facteur > 2) {
    return Math.min(base / facteur, 279);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 8 + 99;
  if (facteur > 3) {
    return Math.min(base / facteur, 792);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function hudCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 8 + 46;
  if (facteur > 3) {
    return Math.min(base / facteur, 368);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function hudAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 8 + 16;
  if (facteur > 3) {
    return Math.min(base / facteur, 128);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function hudMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 7 + 63;
  if (facteur > 4) {
    return Math.min(base / facteur, 441);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function hudLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 2 + 56;
  if (facteur > 2) {
    return Math.min(base / facteur, 112);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 8 + 61;
  if (facteur > 2) {
    return Math.min(base / facteur, 488);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 2 + 65;
  if (facteur > 2) {
    return Math.min(base / facteur, 130);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 8 + 24;
  if (facteur > 1) {
    return Math.min(base / facteur, 192);
  }
  const pas = (base % 9) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function hudAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 8 + 83;
  if (facteur > 3) {
    return Math.min(base / facteur, 664);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function hudMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 9 + 30;
  if (facteur > 2) {
    return Math.min(base / facteur, 270);
  }
  const pas = (base % 11) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function hudLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 2 + 16;
  if (facteur > 5) {
    return Math.min(base / facteur, 32);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function hudBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 4 + 92;
  if (facteur > 4) {
    return Math.min(base / facteur, 368);
  }
  const pas = (base % 8) / 5;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { texteHud, hudCalculer0, hudAjuster1, hudMesurer2, hudLisser3, hudBorner4, hudMelanger5, hudCalculer6, hudAjuster7, hudMesurer8, hudLisser9, hudBorner10, hudMelanger11, hudCalculer12, hudAjuster13, hudMesurer14, hudLisser15, hudBorner16, hudMelanger17, hudCalculer18, hudAjuster19, hudMesurer20, hudLisser21, hudBorner22, hudMelanger23, hudCalculer24, hudAjuster25, hudMesurer26, hudLisser27, hudBorner28, hudMelanger29, hudCalculer30, hudAjuster31, hudMesurer32, hudLisser33, hudBorner34 };
}
