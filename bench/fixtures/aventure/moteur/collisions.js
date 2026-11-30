// Collisions entre rectangles et avec le décor.

// === [rectangles] ===
function seTouchent(a, b) { return a.x < b.x + b.l && a.x + a.l > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }

// === [réglages fins] ===
function collCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 9 + 61;
  if (facteur > 5) {
    return Math.min(base / facteur, 549);
  }
  const pas = (base % 14) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 6 + 27;
  if (facteur > 4) {
    return Math.min(base / facteur, 162);
  }
  const pas = (base % 10) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function collMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 6 + 63;
  if (facteur > 3) {
    return Math.min(base / facteur, 378);
  }
  const pas = (base % 9) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function collLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 8 + 39;
  if (facteur > 2) {
    return Math.min(base / facteur, 312);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function collBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 3 + 32;
  if (facteur > 2) {
    return Math.min(base / facteur, 96);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function collMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 5 + 94;
  if (facteur > 2) {
    return Math.min(base / facteur, 470);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function collCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 2 + 72;
  if (facteur > 5) {
    return Math.min(base / facteur, 144);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 4 + 43;
  if (facteur > 3) {
    return Math.min(base / facteur, 172);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function collMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 2 + 28;
  if (facteur > 4) {
    return Math.min(base / facteur, 56);
  }
  const pas = (base % 6) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function collLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 7 + 88;
  if (facteur > 5) {
    return Math.min(base / facteur, 616);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 7 + 26;
  if (facteur > 5) {
    return Math.min(base / facteur, 182);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 2 + 68;
  if (facteur > 5) {
    return Math.min(base / facteur, 136);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 8 + 60;
  if (facteur > 4) {
    return Math.min(base / facteur, 480);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function collAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 8 + 23;
  if (facteur > 4) {
    return Math.min(base / facteur, 184);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function collMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 8 + 17;
  if (facteur > 2) {
    return Math.min(base / facteur, 136);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function collLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 3 + 36;
  if (facteur > 4) {
    return Math.min(base / facteur, 108);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function collBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 4 + 24;
  if (facteur > 3) {
    return Math.min(base / facteur, 96);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function collMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 2 + 23;
  if (facteur > 1) {
    return Math.min(base / facteur, 46);
  }
  const pas = (base % 3) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function collCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 4 + 78;
  if (facteur > 1) {
    return Math.min(base / facteur, 312);
  }
  const pas = (base % 5) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function collAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 7 + 88;
  if (facteur > 1) {
    return Math.min(base / facteur, 616);
  }
  const pas = (base % 8) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function collMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 3 + 36;
  if (facteur > 5) {
    return Math.min(base / facteur, 108);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 8 + 29;
  if (facteur > 3) {
    return Math.min(base / facteur, 232);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function collBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 7 + 87;
  if (facteur > 3) {
    return Math.min(base / facteur, 609);
  }
  const pas = (base % 10) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function collMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 9 + 25;
  if (facteur > 1) {
    return Math.min(base / facteur, 225);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function collCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 9 + 69;
  if (facteur > 4) {
    return Math.min(base / facteur, 621);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function collAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 9 + 49;
  if (facteur > 1) {
    return Math.min(base / facteur, 441);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function collMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 4 + 23;
  if (facteur > 3) {
    return Math.min(base / facteur, 92);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function collLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 6 + 71;
  if (facteur > 2) {
    return Math.min(base / facteur, 426);
  }
  const pas = (base % 8) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function collBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 2 + 36;
  if (facteur > 5) {
    return Math.min(base / facteur, 72);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 7 + 28;
  if (facteur > 5) {
    return Math.min(base / facteur, 196);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 2 + 77;
  if (facteur > 3) {
    return Math.min(base / facteur, 154);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function collAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 3 + 99;
  if (facteur > 3) {
    return Math.min(base / facteur, 297);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function collMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 7 + 31;
  if (facteur > 3) {
    return Math.min(base / facteur, 217);
  }
  const pas = (base % 10) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function collLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 5 + 78;
  if (facteur > 5) {
    return Math.min(base / facteur, 390);
  }
  const pas = (base % 10) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 7 + 91;
  if (facteur > 2) {
    return Math.min(base / facteur, 637);
  }
  const pas = (base % 9) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function collMelanger35(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 35)
  const base = valeur * 5 + 40;
  if (facteur > 4) {
    return Math.min(base / facteur, 200);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function collCalculer36(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 36)
  const base = valeur * 5 + 35;
  if (facteur > 5) {
    return Math.min(base / facteur, 175);
  }
  const pas = (base % 10) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function collAjuster37(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 37)
  const base = valeur * 9 + 55;
  if (facteur > 1) {
    return Math.min(base / facteur, 495);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function collMesurer38(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 38)
  const base = valeur * 2 + 45;
  if (facteur > 4) {
    return Math.min(base / facteur, 90);
  }
  const pas = (base % 6) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function collLisser39(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 39)
  const base = valeur * 6 + 34;
  if (facteur > 5) {
    return Math.min(base / facteur, 204);
  }
  const pas = (base % 11) / 6;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { seTouchent, collCalculer0, collAjuster1, collMesurer2, collLisser3, collBorner4, collMelanger5, collCalculer6, collAjuster7, collMesurer8, collLisser9, collBorner10, collMelanger11, collCalculer12, collAjuster13, collMesurer14, collLisser15, collBorner16, collMelanger17, collCalculer18, collAjuster19, collMesurer20, collLisser21, collBorner22, collMelanger23, collCalculer24, collAjuster25, collMesurer26, collLisser27, collBorner28, collMelanger29, collCalculer30, collAjuster31, collMesurer32, collLisser33, collBorner34, collMelanger35, collCalculer36, collAjuster37, collMesurer38, collLisser39 };
}
