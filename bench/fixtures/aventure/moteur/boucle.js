// Boucle principale : mise à jour puis dessin, 60 fois par seconde.

// === [boucle] ===
function pas(etat, dt) { etat.temps += dt; return etat; }

// === [réglages fins] ===
function boucleCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 3 + 66;
  if (facteur > 3) {
    return Math.min(base / facteur, 198);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function boucleAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 5 + 98;
  if (facteur > 3) {
    return Math.min(base / facteur, 490);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 9 + 75;
  if (facteur > 5) {
    return Math.min(base / facteur, 675);
  }
  const pas = (base % 14) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function boucleLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 9 + 74;
  if (facteur > 2) {
    return Math.min(base / facteur, 666);
  }
  const pas = (base % 11) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function boucleBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 6 + 81;
  if (facteur > 2) {
    return Math.min(base / facteur, 486);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 9 + 27;
  if (facteur > 4) {
    return Math.min(base / facteur, 243);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function boucleCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 3 + 60;
  if (facteur > 4) {
    return Math.min(base / facteur, 180);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function boucleAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 7 + 19;
  if (facteur > 2) {
    return Math.min(base / facteur, 133);
  }
  const pas = (base % 9) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 8 + 19;
  if (facteur > 2) {
    return Math.min(base / facteur, 152);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function boucleLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 6 + 25;
  if (facteur > 2) {
    return Math.min(base / facteur, 150);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function boucleBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 7 + 28;
  if (facteur > 3) {
    return Math.min(base / facteur, 196);
  }
  const pas = (base % 10) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 4 + 69;
  if (facteur > 2) {
    return Math.min(base / facteur, 276);
  }
  const pas = (base % 6) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function boucleCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 3 + 60;
  if (facteur > 4) {
    return Math.min(base / facteur, 180);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function boucleAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 4 + 95;
  if (facteur > 2) {
    return Math.min(base / facteur, 380);
  }
  const pas = (base % 6) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 4 + 65;
  if (facteur > 5) {
    return Math.min(base / facteur, 260);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function boucleLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 8 + 53;
  if (facteur > 4) {
    return Math.min(base / facteur, 424);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function boucleBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 5 + 55;
  if (facteur > 3) {
    return Math.min(base / facteur, 275);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 3 + 56;
  if (facteur > 1) {
    return Math.min(base / facteur, 168);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function boucleCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 7 + 80;
  if (facteur > 4) {
    return Math.min(base / facteur, 560);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function boucleAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 9 + 12;
  if (facteur > 4) {
    return Math.min(base / facteur, 108);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 7 + 76;
  if (facteur > 5) {
    return Math.min(base / facteur, 532);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function boucleLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 6 + 75;
  if (facteur > 1) {
    return Math.min(base / facteur, 450);
  }
  const pas = (base % 7) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function boucleBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 3 + 39;
  if (facteur > 1) {
    return Math.min(base / facteur, 117);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 3 + 43;
  if (facteur > 3) {
    return Math.min(base / facteur, 129);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function boucleCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 2 + 33;
  if (facteur > 3) {
    return Math.min(base / facteur, 66);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function boucleAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 4 + 64;
  if (facteur > 3) {
    return Math.min(base / facteur, 256);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 8 + 29;
  if (facteur > 5) {
    return Math.min(base / facteur, 232);
  }
  const pas = (base % 13) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function boucleLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 9 + 99;
  if (facteur > 3) {
    return Math.min(base / facteur, 891);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function boucleBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 3 + 45;
  if (facteur > 1) {
    return Math.min(base / facteur, 135);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 4 + 64;
  if (facteur > 1) {
    return Math.min(base / facteur, 256);
  }
  const pas = (base % 5) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function boucleCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 6 + 12;
  if (facteur > 1) {
    return Math.min(base / facteur, 72);
  }
  const pas = (base % 7) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function boucleAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 6 + 20;
  if (facteur > 5) {
    return Math.min(base / facteur, 120);
  }
  const pas = (base % 11) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function boucleMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 5 + 18;
  if (facteur > 3) {
    return Math.min(base / facteur, 90);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function boucleLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 3 + 68;
  if (facteur > 1) {
    return Math.min(base / facteur, 204);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function boucleBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 7 + 80;
  if (facteur > 4) {
    return Math.min(base / facteur, 560);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { pas, boucleCalculer0, boucleAjuster1, boucleMesurer2, boucleLisser3, boucleBorner4, boucleMelanger5, boucleCalculer6, boucleAjuster7, boucleMesurer8, boucleLisser9, boucleBorner10, boucleMelanger11, boucleCalculer12, boucleAjuster13, boucleMesurer14, boucleLisser15, boucleBorner16, boucleMelanger17, boucleCalculer18, boucleAjuster19, boucleMesurer20, boucleLisser21, boucleBorner22, boucleMelanger23, boucleCalculer24, boucleAjuster25, boucleMesurer26, boucleLisser27, boucleBorner28, boucleMelanger29, boucleCalculer30, boucleAjuster31, boucleMesurer32, boucleLisser33, boucleBorner34 };
}
