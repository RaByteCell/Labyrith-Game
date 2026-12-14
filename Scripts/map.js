// ===== KARTE =====
// Hier steht nur, WAS WO auf der Karte ist.
// Wie es aussieht (Bilder, Zeichnen), steht in grafik.js.
//
// Was bedeuten die Zahlen?
// 0 = Weg
// 1 = Busch
// 2 = Truhe
// 3 = Goblin
// 4 = Held


// ===== Die Labyrinthe =====
// Hier stehen nur Wege (0) und Büsche (1).
// Held, Truhen und Goblins werden später zufällig daraufgesetzt.
// Jedes Labyrinth hat 9 Zeilen mit je 13 Zahlen.

const labyrinth1 = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,1,0,0,0,1,0,0,0,1,0,1,1],
  [1,1,1,1,0,1,0,1,0,1,0,1,1],
  [1,0,0,0,0,0,0,1,0,0,0,0,1],
  [1,0,1,1,1,1,0,1,1,1,1,0,1],
  [1,0,0,0,0,1,0,0,0,0,1,0,1],
  [1,1,1,1,0,1,1,1,0,1,1,1,1],
  [1,1,1,1,1,0,0,0,0,1,1,1,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const labyrinth2 = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,1,0,0,0,0,0,1,0,0,0,1,1],
  [1,0,0,1,1,1,0,1,0,1,0,0,1],
  [1,0,1,1,0,0,0,0,0,1,1,0,1],
  [1,0,0,0,0,1,1,1,0,0,0,0,1],
  [1,1,1,0,1,1,0,0,0,1,1,0,1],
  [1,1,1,1,0,0,0,1,0,0,1,1,1],
  [1,1,1,1,0,1,0,1,1,0,1,1,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const labyrinth3 = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,1,0,1,0,0,0,0,0,1,0,1,1],
  [1,0,0,1,0,1,1,1,0,1,0,0,1],
  [1,0,1,0,0,0,1,0,0,0,1,0,1],
  [1,0,1,0,1,0,1,0,1,0,0,0,1],
  [1,0,0,0,1,0,0,0,1,1,1,0,1],
  [1,1,1,1,0,0,1,0,0,0,1,1,1],
  [1,1,1,1,0,1,1,1,1,0,1,1,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Alle Labyrinthe in einer Liste
const alleLabyrinthe = [labyrinth1, labyrinth2, labyrinth3];

const ANZAHL_TRUHEN = 4;
const ANZAHL_GOBLINS = 4;

// Die aktuelle Karte ("let", weil sie bei jedem Spiel neu gebaut wird)
let karte = [];

// Gibt eine zufällige ganze Zahl von 0 bis (max - 1) zurück.
// Beispiel: zufall(3) ergibt 0, 1 oder 2.
function zufall(max) {
  return Math.floor(Math.random() * max);
}


// Setzt eine Figur (z. B. 2 = Truhe) auf ein zufälliges freies Wegfeld
function aufFreiesFeldSetzen(figur) {
  let gesetzt = false;

  while (gesetzt === false) {
    const zeile = zufall(karte.length);
    const spalte = zufall(karte[0].length);

    if (karte[zeile][spalte] === 0) {
      karte[zeile][spalte] = figur;
      gesetzt = true;
    }
  }
}


// Baut eine neue Karte
function neueKarte() {
  // 1. Ein Labyrinth zufällig aussuchen
  const vorlage = alleLabyrinthe[zufall(alleLabyrinthe.length)];

  // 2. Eine Kopie davon machen, damit die Vorlage sauber bleibt
  karte = [];
  for (let zeile = 0; zeile < vorlage.length; zeile++) {
    karte.push(vorlage[zeile].slice());   // slice() = Kopie einer Zeile
  }

  // 3. Held, Truhen und Goblins zufällig verteilen
  aufFreiesFeldSetzen(4);

  for (let i = 0; i < ANZAHL_TRUHEN; i++) {
    aufFreiesFeldSetzen(2);
  }

  for (let i = 0; i < ANZAHL_GOBLINS; i++) {
    aufFreiesFeldSetzen(3);
  }
}


// Zählt, wie oft eine Zahl noch auf der Karte vorkommt
// Beispiel: wieViele(2) = Anzahl der übrigen Truhen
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
