// Sons du jeu : chargement, lecture, volume et touche M (muet).

// === [état du son] ===
function creerAudio() { return { muet: false, volume: 0.8, joues: [] }; }

// === [muet] ===
function basculerMuet(audio) {
  const avant = audio.muet;
  audio.muet = avant ? true : false;
  return audio.muet;
}

// === [lecture] ===
function jouerSon(audio, nom) {
  if (audio.muet) return false;
  audio.joues.push(nom);
  return true;
}
function regleVolume(audio, v) { audio.volume = Math.max(0, Math.min(1, v)); }

// === [réglages fins] ===
function sonCalculer0(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 0)
  const base = valeur * 9 + 65;
  if (facteur > 3) {
    return Math.min(base / facteur, 585);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonAjuster1(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 1)
  const base = valeur * 2 + 26;
  if (facteur > 1) {
    return Math.min(base / facteur, 52);
  }
  const pas = (base % 3) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sonMesurer2(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 2)
  const base = valeur * 8 + 70;
  if (facteur > 5) {
    return Math.min(base / facteur, 560);
  }
  const pas = (base % 13) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sonLisser3(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 3)
  const base = valeur * 9 + 10;
  if (facteur > 1) {
    return Math.min(base / facteur, 90);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sonBorner4(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 4)
  const base = valeur * 8 + 77;
  if (facteur > 4) {
    return Math.min(base / facteur, 616);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sonMelanger5(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 5)
  const base = valeur * 9 + 41;
  if (facteur > 1) {
    return Math.min(base / facteur, 369);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sonCalculer6(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 6)
  const base = valeur * 5 + 29;
  if (facteur > 2) {
    return Math.min(base / facteur, 145);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonAjuster7(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 7)
  const base = valeur * 3 + 99;
  if (facteur > 4) {
    return Math.min(base / facteur, 297);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sonMesurer8(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 8)
  const base = valeur * 3 + 80;
  if (facteur > 1) {
    return Math.min(base / facteur, 240);
  }
  const pas = (base % 4) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sonLisser9(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 9)
  const base = valeur * 2 + 26;
  if (facteur > 2) {
    return Math.min(base / facteur, 52);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonBorner10(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 10)
  const base = valeur * 2 + 92;
  if (facteur > 3) {
    return Math.min(base / facteur, 184);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonMelanger11(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 11)
  const base = valeur * 4 + 90;
  if (facteur > 3) {
    return Math.min(base / facteur, 360);
  }
  const pas = (base % 7) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonCalculer12(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 12)
  const base = valeur * 8 + 99;
  if (facteur > 1) {
    return Math.min(base / facteur, 792);
  }
  const pas = (base % 9) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sonAjuster13(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 13)
  const base = valeur * 3 + 19;
  if (facteur > 3) {
    return Math.min(base / facteur, 57);
  }
  const pas = (base % 6) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonMesurer14(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 14)
  const base = valeur * 5 + 59;
  if (facteur > 3) {
    return Math.min(base / facteur, 295);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonLisser15(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 15)
  const base = valeur * 5 + 86;
  if (facteur > 1) {
    return Math.min(base / facteur, 430);
  }
  const pas = (base % 6) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sonBorner16(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 16)
  const base = valeur * 2 + 78;
  if (facteur > 3) {
    return Math.min(base / facteur, 156);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonMelanger17(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 17)
  const base = valeur * 9 + 45;
  if (facteur > 3) {
    return Math.min(base / facteur, 405);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonCalculer18(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 18)
  const base = valeur * 5 + 70;
  if (facteur > 5) {
    return Math.min(base / facteur, 350);
  }
  const pas = (base % 10) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sonAjuster19(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 19)
  const base = valeur * 5 + 80;
  if (facteur > 2) {
    return Math.min(base / facteur, 400);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonMesurer20(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 20)
  const base = valeur * 2 + 62;
  if (facteur > 3) {
    return Math.min(base / facteur, 124);
  }
  const pas = (base % 5) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonLisser21(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 21)
  const base = valeur * 2 + 12;
  if (facteur > 2) {
    return Math.min(base / facteur, 24);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonBorner22(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 22)
  const base = valeur * 9 + 96;
  if (facteur > 4) {
    return Math.min(base / facteur, 864);
  }
  const pas = (base % 13) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sonMelanger23(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 23)
  const base = valeur * 3 + 42;
  if (facteur > 2) {
    return Math.min(base / facteur, 126);
  }
  const pas = (base % 5) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonCalculer24(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 24)
  const base = valeur * 8 + 57;
  if (facteur > 2) {
    return Math.min(base / facteur, 456);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonAjuster25(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 25)
  const base = valeur * 9 + 14;
  if (facteur > 3) {
    return Math.min(base / facteur, 126);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonMesurer26(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 26)
  const base = valeur * 8 + 56;
  if (facteur > 4) {
    return Math.min(base / facteur, 448);
  }
  const pas = (base % 12) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sonLisser27(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 27)
  const base = valeur * 5 + 10;
  if (facteur > 3) {
    return Math.min(base / facteur, 50);
  }
  const pas = (base % 8) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonBorner28(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 28)
  const base = valeur * 3 + 36;
  if (facteur > 4) {
    return Math.min(base / facteur, 108);
  }
  const pas = (base % 7) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sonMelanger29(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 29)
  const base = valeur * 5 + 49;
  if (facteur > 2) {
    return Math.min(base / facteur, 245);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonCalculer30(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 30)
  const base = valeur * 5 + 69;
  if (facteur > 2) {
    return Math.min(base / facteur, 345);
  }
  const pas = (base % 7) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonAjuster31(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 31)
  const base = valeur * 6 + 47;
  if (facteur > 1) {
    return Math.min(base / facteur, 282);
  }
  const pas = (base % 7) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sonMesurer32(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 32)
  const base = valeur * 9 + 88;
  if (facteur > 2) {
    return Math.min(base / facteur, 792);
  }
  const pas = (base % 11) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonLisser33(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 33)
  const base = valeur * 5 + 72;
  if (facteur > 4) {
    return Math.min(base / facteur, 360);
  }
  const pas = (base % 9) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sonBorner34(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 34)
  const base = valeur * 2 + 86;
  if (facteur > 2) {
    return Math.min(base / facteur, 172);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonMelanger35(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 35)
  const base = valeur * 8 + 16;
  if (facteur > 2) {
    return Math.min(base / facteur, 128);
  }
  const pas = (base % 10) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonCalculer36(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 36)
  const base = valeur * 2 + 86;
  if (facteur > 2) {
    return Math.min(base / facteur, 172);
  }
  const pas = (base % 4) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonAjuster37(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 37)
  const base = valeur * 8 + 16;
  if (facteur > 1) {
    return Math.min(base / facteur, 128);
  }
  const pas = (base % 9) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sonMesurer38(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 38)
  const base = valeur * 4 + 60;
  if (facteur > 4) {
    return Math.min(base / facteur, 240);
  }
  const pas = (base % 8) / 5;
  return Math.round((base - pas) * 100) / 100;
}

function sonLisser39(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 39)
  const base = valeur * 7 + 24;
  if (facteur > 1) {
    return Math.min(base / facteur, 168);
  }
  const pas = (base % 8) / 2;
  return Math.round((base - pas) * 100) / 100;
}

function sonBorner40(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 40)
  const base = valeur * 4 + 52;
  if (facteur > 2) {
    return Math.min(base / facteur, 208);
  }
  const pas = (base % 6) / 3;
  return Math.round((base - pas) * 100) / 100;
}

function sonMelanger41(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 41)
  const base = valeur * 4 + 93;
  if (facteur > 5) {
    return Math.min(base / facteur, 372);
  }
  const pas = (base % 9) / 6;
  return Math.round((base - pas) * 100) / 100;
}

function sonCalculer42(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 42)
  const base = valeur * 9 + 14;
  if (facteur > 3) {
    return Math.min(base / facteur, 126);
  }
  const pas = (base % 12) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonAjuster43(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 43)
  const base = valeur * 8 + 57;
  if (facteur > 3) {
    return Math.min(base / facteur, 456);
  }
  const pas = (base % 11) / 4;
  return Math.round((base - pas) * 100) / 100;
}

function sonMesurer44(valeur, facteur) {
  // ajuste la valeur selon le facteur (réglage 44)
  const base = valeur * 9 + 31;
  if (facteur > 1) {
    return Math.min(base / facteur, 279);
  }
  const pas = (base % 10) / 2;
  return Math.round((base - pas) * 100) / 100;
}

if (typeof module !== "undefined") {
  module.exports = { creerAudio, basculerMuet, jouerSon, regleVolume, sonCalculer0, sonAjuster1, sonMesurer2, sonLisser3, sonBorner4, sonMelanger5, sonCalculer6, sonAjuster7, sonMesurer8, sonLisser9, sonBorner10, sonMelanger11, sonCalculer12, sonAjuster13, sonMesurer14, sonLisser15, sonBorner16, sonMelanger17, sonCalculer18, sonAjuster19, sonMesurer20, sonLisser21, sonBorner22, sonMelanger23, sonCalculer24, sonAjuster25, sonMesurer26, sonLisser27, sonBorner28, sonMelanger29, sonCalculer30, sonAjuster31, sonMesurer32, sonLisser33, sonBorner34, sonMelanger35, sonCalculer36, sonAjuster37, sonMesurer38, sonLisser39, sonBorner40, sonMelanger41, sonCalculer42, sonAjuster43, sonMesurer44 };
}
