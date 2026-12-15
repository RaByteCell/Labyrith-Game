// ===== KARTE =====
// Baut aus einer Vorlage (labyrinthe.js) die Karte für ein Spiel
// und verteilt Held, Truhen und Goblins.

// Was bedeuten die Zahlen auf der Karte?
const WEG = 0;
const BUSCH = 1;
const TRUHE = 2;
const GOBLIN = 3;
const HELD = 4;

const ANZAHL_TRUHEN = 4;
const ANZAHL_GOBLINS = 4;

// Die aktuelle Karte ("let", weil sie bei jedem Labyrinth neu gebaut wird)
let karte = [];


// Gibt eine zufällige ganze Zahl von 0 bis (max - 1) zurück.
// Beispiel: zufall(3) ergibt 0, 1 oder 2.
function zufall(max) {
  return Math.floor(Math.random() * max);
}


// Setzt eine Figur (z. B. TRUHE) auf ein zufälliges freies Wegfeld
function aufFreiesFeldSetzen(figur) {
  let gesetzt = false;

  while (gesetzt === false) {
    const zeile = zufall(karte.length);
    const spalte = zufall(karte[0].length);

    if (karte[zeile][spalte] === WEG) {
      karte[zeile][spalte] = figur;
      gesetzt = true;
    }
  }
}


// Baut eine neue Karte
function neueKarte() {
  // 1. Ein Labyrinth zufällig aussuchen
  const vorlage = labyrinthe[zufall(labyrinthe.length)];

  // 2. Eine Kopie davon machen, damit die Vorlage sauber bleibt
  karte = [];
  for (let zeile = 0; zeile < vorlage.length; zeile++) {
    karte.push(vorlage[zeile].slice());   // slice() = Kopie einer Zeile
  }

  // 3. Held, Truhen und Goblins zufällig verteilen
  aufFreiesFeldSetzen(HELD);

  for (let i = 0; i < ANZAHL_TRUHEN; i++) {
    aufFreiesFeldSetzen(TRUHE);
  }

  for (let i = 0; i < ANZAHL_GOBLINS; i++) {
    aufFreiesFeldSetzen(GOBLIN);
  }
}


// Zählt, wie oft eine Figur noch auf der Karte ist
// Beispiel: wieViele(TRUHE) = Anzahl der übrigen Truhen
function wieViele(figur) {
  let anzahl = 0;
  for (let zeile = 0; zeile < karte.length; zeile++) {
    for (let spalte = 0; spalte < karte[0].length; spalte++) {
      if (karte[zeile][spalte] === figur) {
        anzahl = anzahl + 1;
      }
    }
  }
  return anzahl;
}
