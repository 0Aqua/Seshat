// Menus : accueil, pause, options.

// === [menus] ===
const MENUS = ["accueil", "options", "credits"];
function menuSuivant(i) { return (i + 1) % MENUS.length; }

// === [réglages fins] ===
function menuCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 2 + 20;
  if (facteur > 3) {
    return Math.min(base / facteur, 40);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 3 + 54;
  if (facteur > 4) {
    return Math.min(base / facteur, 162);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function menuMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 3 + 81;
  if (facteur > 2) {
    return Math.min(base / facteur, 243);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function menuLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 8 + 55;
  if (facteur > 3) {
    return Math.min(base / facteur, 440);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 8 + 21;
  if (facteur > 1) {
    return Math.min(base / facteur, 168);
  }
  const pas = (base % 9) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 9 + 35;
  if (facteur > 3) {
    return Math.min(base / facteur, 315);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 9 + 34;
  if (facteur > 3) {
    return Math.min(base / facteur, 306);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 7 + 70;
  if (facteur > 1) {
    return Math.min(base / facteur, 490);
  }
  const pas = (base % 8) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 8 + 41;
  if (facteur > 4) {
    return Math.min(base / facteur, 328);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function menuLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 2 + 58;
  if (facteur > 1) {
    return Math.min(base / facteur, 116);
  }
  const pas = (base % 3) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 9 + 18;
  if (facteur > 1) {
    return Math.min(base / facteur, 162);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 6 + 34;
  if (facteur > 1) {
    return Math.min(base / facteur, 204);
  }
  const pas = (base % 7) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 7 + 56;
  if (facteur > 3) {
    return Math.min(base / facteur, 392);
  }
  const pas = (base % 10) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 7 + 88;
  if (facteur > 1) {
    return Math.min(base / facteur, 616);
  }
  const pas = (base % 8) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 6 + 98;
  if (facteur > 3) {
    return Math.min(base / facteur, 588);
  }
  const pas = (base % 9) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 6 + 48;
  if (facteur > 1) {
    return Math.min(base / facteur, 288);
  }
  const pas = (base % 7) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 3 + 13;
  if (facteur > 2) {
    return Math.min(base / facteur, 39);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function menuMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 3 + 70;
  if (facteur > 4) {
    return Math.min(base / facteur, 210);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function menuCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 8 + 42;
  if (facteur > 4) {
    return Math.min(base / facteur, 336);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function menuAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 9 + 26;
  if (facteur > 4) {
    return Math.min(base / facteur, 234);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function menuMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 4 + 11;
  if (facteur > 3) {
    return Math.min(base / facteur, 44);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 4 + 87;
  if (facteur > 2) {
    return Math.min(base / facteur, 348);
  }
  const pas = (base % 6) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function menuBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 7 + 50;
  if (facteur > 4) {
    return Math.min(base / facteur, 350);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function menuMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 7 + 86;
  if (facteur > 1) {
    return Math.min(base / facteur, 602);
  }
  const pas = (base % 8) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 5 + 60;
  if (facteur > 2) {
    return Math.min(base / facteur, 300);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function menuAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 5 + 62;
  if (facteur > 1) {
    return Math.min(base / facteur, 310);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 2 + 71;
  if (facteur > 5) {
    return Math.min(base / facteur, 142);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function menuLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 7 + 30;
  if (facteur > 4) {
    return Math.min(base / facteur, 210);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function menuBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 3 + 19;
  if (facteur > 3) {
    return Math.min(base / facteur, 57);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 3 + 36;
  if (facteur > 1) {
    return Math.min(base / facteur, 108);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 8 + 73;
  if (facteur > 4) {
    return Math.min(base / facteur, 584);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function menuAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 4 + 39;
  if (facteur > 2) {
    return Math.min(base / facteur, 156);
  }
  const pas = (base % 6) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function menuMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 8 + 68;
  if (facteur > 5) {
    return Math.min(base / facteur, 544);
  }
  const pas = (base % 13) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function menuLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 5 + 78;
  if (facteur > 1) {
    return Math.min(base / facteur, 390);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function menuBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 6 + 47;
  if (facteur > 3) {
    return Math.min(base / facteur, 282);
  }
  const pas = (base % 9) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuMelanger35(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 35)
  const base = valeur * 6 + 57;
  if (facteur > 3) {
    return Math.min(base / facteur, 342);
  }
  const pas = (base % 9) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuCalculer36(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 36)
  const base = valeur * 6 + 35;
  if (facteur > 4) {
    return Math.min(base / facteur, 210);
  }
  const pas = (base % 10) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function menuAjuster37(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 37)
  const base = valeur * 5 + 33;
  if (facteur > 2) {
    return Math.min(base / facteur, 165);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function menuMesurer38(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 38)
  const base = valeur * 5 + 29;
  if (facteur > 3) {
    return Math.min(base / facteur, 145);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function menuLisser39(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 39)
  const base = valeur * 5 + 51;
  if (facteur > 1) {
    return Math.min(base / facteur, 255);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { MENUS, menuSuivant, menuCalculer0, menuAjuster1, menuMesurer2, menuLisser3, menuBorner4, menuMelanger5, menuCalculer6, menuAjuster7, menuMesurer8, menuLisser9, menuBorner10, menuMelanger11, menuCalculer12, menuAjuster13, menuMesurer14, menuLisser15, menuBorner16, menuMelanger17, menuCalculer18, menuAjuster19, menuMesurer20, menuLisser21, menuBorner22, menuMelanger23, menuCalculer24, menuAjuster25, menuMesurer26, menuLisser27, menuBorner28, menuMelanger29, menuCalculer30, menuAjuster31, menuMesurer32, menuLisser33, menuBorner34, menuMelanger35, menuCalculer36, menuAjuster37, menuMesurer38, menuLisser39 };
}
