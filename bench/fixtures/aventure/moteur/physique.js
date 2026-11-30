// Physique : gravité, vitesse, sauts.

// === [gravité] ===
const GRAVITE = 0.6;
function appliquerGravite(corps) { corps.vy = Math.min(corps.vy + GRAVITE, 12); }
function deplacer(corps) { corps.x += corps.vx; corps.y += corps.vy; }
function sauter(corps) { if (corps.auSol) { corps.vy = -11; corps.auSol = false; } }

// === [réglages fins] ===
function physCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 7 + 29;
  if (facteur > 4) {
    return Math.min(base / facteur, 203);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 2 + 19;
  if (facteur > 5) {
    return Math.min(base / facteur, 38);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function physMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 3 + 56;
  if (facteur > 5) {
    return Math.min(base / facteur, 168);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function physLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 2 + 74;
  if (facteur > 2) {
    return Math.min(base / facteur, 148);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function physBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 2 + 21;
  if (facteur > 4) {
    return Math.min(base / facteur, 42);
  }
  const pas = (base % 6) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 8 + 18;
  if (facteur > 2) {
    return Math.min(base / facteur, 144);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function physCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 3 + 80;
  if (facteur > 4) {
    return Math.min(base / facteur, 240);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 2 + 82;
  if (facteur > 1) {
    return Math.min(base / facteur, 164);
  }
  const pas = (base % 3) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function physMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 5 + 90;
  if (facteur > 5) {
    return Math.min(base / facteur, 450);
  }
  const pas = (base % 10) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function physLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 2 + 83;
  if (facteur > 5) {
    return Math.min(base / facteur, 166);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function physBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 8 + 16;
  if (facteur > 2) {
    return Math.min(base / facteur, 128);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function physMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 2 + 81;
  if (facteur > 2) {
    return Math.min(base / facteur, 162);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function physCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 6 + 63;
  if (facteur > 2) {
    return Math.min(base / facteur, 378);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function physAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 3 + 83;
  if (facteur > 3) {
    return Math.min(base / facteur, 249);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function physMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 4 + 23;
  if (facteur > 5) {
    return Math.min(base / facteur, 92);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function physLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 5 + 57;
  if (facteur > 1) {
    return Math.min(base / facteur, 285);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function physBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 3 + 82;
  if (facteur > 1) {
    return Math.min(base / facteur, 246);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function physMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 5 + 73;
  if (facteur > 5) {
    return Math.min(base / facteur, 365);
  }
  const pas = (base % 10) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function physCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 8 + 50;
  if (facteur > 4) {
    return Math.min(base / facteur, 400);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 9 + 56;
  if (facteur > 3) {
    return Math.min(base / facteur, 504);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function physMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 5 + 33;
  if (facteur > 2) {
    return Math.min(base / facteur, 165);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function physLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 3 + 83;
  if (facteur > 3) {
    return Math.min(base / facteur, 249);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function physBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 9 + 53;
  if (facteur > 4) {
    return Math.min(base / facteur, 477);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 6 + 87;
  if (facteur > 1) {
    return Math.min(base / facteur, 522);
  }
  const pas = (base % 7) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function physCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 3 + 75;
  if (facteur > 4) {
    return Math.min(base / facteur, 225);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 4 + 53;
  if (facteur > 2) {
    return Math.min(base / facteur, 212);
  }
  const pas = (base % 6) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function physMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 9 + 63;
  if (facteur > 1) {
    return Math.min(base / facteur, 567);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function physLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 3 + 81;
  if (facteur > 5) {
    return Math.min(base / facteur, 243);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function physBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 7 + 53;
  if (facteur > 3) {
    return Math.min(base / facteur, 371);
  }
  const pas = (base % 10) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function physMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 9 + 84;
  if (facteur > 4) {
    return Math.min(base / facteur, 756);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 3 + 21;
  if (facteur > 3) {
    return Math.min(base / facteur, 63);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function physAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 9 + 99;
  if (facteur > 1) {
    return Math.min(base / facteur, 891);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function physMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 2 + 99;
  if (facteur > 3) {
    return Math.min(base / facteur, 198);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function physLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 9 + 46;
  if (facteur > 4) {
    return Math.min(base / facteur, 414);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 7 + 12;
  if (facteur > 4) {
    return Math.min(base / facteur, 84);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physMelanger35(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 35)
  const base = valeur * 7 + 31;
  if (facteur > 5) {
    return Math.min(base / facteur, 217);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function physCalculer36(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 36)
  const base = valeur * 3 + 73;
  if (facteur > 1) {
    return Math.min(base / facteur, 219);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function physAjuster37(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 37)
  const base = valeur * 5 + 46;
  if (facteur > 2) {
    return Math.min(base / facteur, 230);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function physMesurer38(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 38)
  const base = valeur * 5 + 60;
  if (facteur > 4) {
    return Math.min(base / facteur, 300);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function physLisser39(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 39)
  const base = valeur * 9 + 20;
  if (facteur > 2) {
    return Math.min(base / facteur, 180);
  }
  const pas = (base % 11) / 3;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { appliquerGravite, deplacer, sauter, physCalculer0, physAjuster1, physMesurer2, physLisser3, physBorner4, physMelanger5, physCalculer6, physAjuster7, physMesurer8, physLisser9, physBorner10, physMelanger11, physCalculer12, physAjuster13, physMesurer14, physLisser15, physBorner16, physMelanger17, physCalculer18, physAjuster19, physMesurer20, physLisser21, physBorner22, physMelanger23, physCalculer24, physAjuster25, physMesurer26, physLisser27, physBorner28, physMelanger29, physCalculer30, physAjuster31, physMesurer32, physLisser33, physBorner34, physMelanger35, physCalculer36, physAjuster37, physMesurer38, physLisser39 };
}
