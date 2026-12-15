// ===== KAMPF GEGEN DIE GOBLINS =====
// Trifft der Held einen Goblin, stellt dieser eine Frage.
// Richtig: +1 Punkt, der Goblin flieht.
// Falsch:  -1 Punkt, der Goblin bleibt stehen.

// Die Frage, die gerade gestellt wird
let aktuelleFrage = null;

// Wo steht der Goblin, der gerade fragt?
let goblinZeile = 0;
let goblinSpalte = 0;

// Fragen, die noch nicht gestellt wurden (wie ein Kartenstapel)
let uebrigeFragen = [];


// Zieht eine zufällige Frage, die noch nicht dran war.
// Erst wenn ALLE Fragen einmal gestellt wurden, geht es von vorne los.
function naechsteFrage() {
  if (uebrigeFragen.length === 0) {
    uebrigeFragen = fragen.slice();     // slice() = Kopie der Liste
  }

  const nummer = zufall(uebrigeFragen.length);
  const frage = uebrigeFragen[nummer];
  uebrigeFragen.splice(nummer, 1);      // diese Frage aus dem Stapel nehmen
  return frage;
}


// Der Kampf beginnt
function frageStellen(zeile, spalte) {
  goblinZeile = zeile;
  goblinSpalte = spalte;
  aktuelleFrage = naechsteFrage();
  frageFensterOeffnen(aktuelleFrage);
}


// Wird beim Klick auf eine Antwort aufgerufen ("nummer" ist 0, 1, 2 oder 3)
function antwortPruefen(nummer) {
  frageFensterSchliessen();

  if (nummer === aktuelleFrage.richtig) {
    // RICHTIG: Goblin weg, +1 Punkt
    karte[goblinZeile][goblinSpalte] = WEG;
    zeichnen();
    punkteAendern(1);
    tonAbspielen("richtig");
    statusZeigen("gewonnen", "Richtig!", "Der Goblin flieht. +1 Punkt");
    return;
  }

  // FALSCH: -1 Punkt
  const richtigeAntwort = aktuelleFrage.antworten[aktuelleFrage.richtig];
  feldBeben();
  punkteAendern(-1);

  if (punkte <= 0) {
    tonAbspielen("gameover");
    statusZeigen("gameover", "Game Over", "Keine Punkte mehr. Richtig wäre: " + richtigeAntwort);
  } else {
    tonAbspielen("falsch");
    statusZeigen("verloren", "Falsch!", "-1 Punkt. Richtig wäre: " + richtigeAntwort);
  }
}
