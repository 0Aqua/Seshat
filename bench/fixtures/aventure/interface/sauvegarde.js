// Sauvegarde de la progression (texte JSON).

// === [sauvegarde] ===
function exporter(etat) { return JSON.stringify({ niveau: etat.niveau, pieces: etat.pieces }); }
function importer(t) { return JSON.parse(t); }

// === [réglages fins] ===
function sauveCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 3 + 83;
  if (facteur > 5) {
    return Math.min(base / facteur, 249);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 7 + 74;
  if (facteur > 2) {
    return Math.min(base / facteur, 518);
  }
  const pas = (base % 9) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 4 + 54;
  if (facteur > 3) {
    return Math.min(base / facteur, 216);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sauveLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 4 + 76;
  if (facteur > 2) {
    return Math.min(base / facteur, 304);
  }
  const pas = (base % 6) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sauveBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 3 + 23;
  if (facteur > 4) {
    return Math.min(base / facteur, 69);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 9 + 35;
  if (facteur > 3) {
    return Math.min(base / facteur, 315);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sauveCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 4 + 15;
  if (facteur > 4) {
    return Math.min(base / facteur, 60);
  }
  const pas = (base % 8) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sauveAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 7 + 16;
  if (facteur > 5) {
    return Math.min(base / facteur, 112);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 8 + 21;
  if (facteur > 5) {
    return Math.min(base / facteur, 168);
  }
  const pas = (base % 13) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 4 + 91;
  if (facteur > 2) {
    return Math.min(base / facteur, 364);
  }
  const pas = (base % 6) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sauveBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 8 + 88;
  if (facteur > 2) {
    return Math.min(base / facteur, 704);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 9 + 33;
  if (facteur > 5) {
    return Math.min(base / facteur, 297);
  }
  const pas = (base % 14) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 5 + 15;
  if (facteur > 4) {
    return Math.min(base / facteur, 75);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sauveAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 4 + 59;
  if (facteur > 3) {
    return Math.min(base / facteur, 236);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 3 + 29;
  if (facteur > 2) {
    return Math.min(base / facteur, 87);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sauveLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 5 + 15;
  if (facteur > 5) {
    return Math.min(base / facteur, 75);
  }
  const pas = (base % 10) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 2 + 95;
  if (facteur > 3) {
    return Math.min(base / facteur, 190);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 3 + 59;
  if (facteur > 5) {
    return Math.min(base / facteur, 177);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 9 + 80;
  if (facteur > 3) {
    return Math.min(base / facteur, 720);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sauveAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 8 + 49;
  if (facteur > 5) {
    return Math.min(base / facteur, 392);
  }
  const pas = (base % 13) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 5 + 64;
  if (facteur > 4) {
    return Math.min(base / facteur, 320);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sauveLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 7 + 67;
  if (facteur > 5) {
    return Math.min(base / facteur, 469);
  }
  const pas = (base % 12) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 9 + 32;
  if (facteur > 1) {
    return Math.min(base / facteur, 288);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 2 + 89;
  if (facteur > 4) {
    return Math.min(base / facteur, 178);
  }
  const pas = (base % 6) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sauveCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 9 + 40;
  if (facteur > 4) {
    return Math.min(base / facteur, 360);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sauveAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 9 + 32;
  if (facteur > 4) {
    return Math.min(base / facteur, 288);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 8 + 23;
  if (facteur > 1) {
    return Math.min(base / facteur, 184);
  }
  const pas = (base % 9) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sauveLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 4 + 55;
  if (facteur > 4) {
    return Math.min(base / facteur, 220);
  }
  const pas = (base % 8) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sauveBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 7 + 21;
  if (facteur > 4) {
    return Math.min(base / facteur, 147);
  }
  const pas = (base % 11) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 2 + 15;
  if (facteur > 2) {
    return Math.min(base / facteur, 30);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sauveCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 3 + 50;
  if (facteur > 5) {
    return Math.min(base / facteur, 150);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 3 + 16;
  if (facteur > 5) {
    return Math.min(base / facteur, 48);
  }
  const pas = (base % 8) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 8 + 93;
  if (facteur > 2) {
    return Math.min(base / facteur, 744);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sauveLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 2 + 18;
  if (facteur > 5) {
    return Math.min(base / facteur, 36);
  }
  const pas = (base % 7) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sauveBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 3 + 34;
  if (facteur > 2) {
    return Math.min(base / facteur, 102);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { exporter, importer, sauveCalculer0, sauveAjuster1, sauveMesurer2, sauveLisser3, sauveBorner4, sauveMelanger5, sauveCalculer6, sauveAjuster7, sauveMesurer8, sauveLisser9, sauveBorner10, sauveMelanger11, sauveCalculer12, sauveAjuster13, sauveMesurer14, sauveLisser15, sauveBorner16, sauveMelanger17, sauveCalculer18, sauveAjuster19, sauveMesurer20, sauveLisser21, sauveBorner22, sauveMelanger23, sauveCalculer24, sauveAjuster25, sauveMesurer26, sauveLisser27, sauveBorner28, sauveMelanger29, sauveCalculer30, sauveAjuster31, sauveMesurer32, sauveLisser33, sauveBorner34 };
}
