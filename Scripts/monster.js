// ===== MONSTER (Goblins) =====
// Wenn der Held auf einen Goblin trifft, stellt der Goblin eine Frage.
// Richtig: +1 Punkt, der Goblin verschwindet.
// Falsch:  -1 Punkt, der Goblin bleibt stehen.
//
// Das Anzeigen der Fenster machen popup/question-battle.js
// und popup/status.js. Hier stehen nur die Regeln.

// Die Frage, die gerade gestellt wird
let aktuelleFrage = null;

// Fragen, die in dieser Runde noch nicht gestellt wurden
let uebrigeFragen = [];

// Wo steht der Goblin, der gerade fragt?
let goblinZeile = 0;
let goblinSpalte = 0;

// Holt eine zufällige Frage, die noch nicht dran war.
// Erst wenn ALLE Fragen einmal gestellt wurden, geht es von vorne los.
function naechsteFrage() {
  // Stapel leer? Dann wieder alle Fragen hineinlegen
  if (uebrigeFragen.length === 0) {
    uebrigeFragen = fragen.slice(); // slice() = Kopie der Liste
  }

  // Eine zufällige Frage aus dem Stapel nehmen ...
  const nummer = zufall(uebrigeFragen.length);
  const frage = uebrigeFragen[nummer];

  // ... und aus dem Stapel entfernen, damit sie nicht gleich wieder kommt
  uebrigeFragen.splice(nummer, 1); // splice(nummer, 1) = 1 Eintrag an dieser Stelle löschen

  return frage;
}

// Der Kampf beginnt: zufällige Frage aussuchen und anzeigen
function frageStellen(zeile, spalte) {
  pause = true; // Held darf nicht laufen
  goblinZeile = zeile;
  goblinSpalte = spalte;

  aktuelleFrage = naechsteFrage();
  battleOeffnen(aktuelleFrage);
}

// Wird aufgerufen, wenn ein Antwort-Knopf geklickt wird
// "nummer" ist 0, 1, 2 oder 3
function antwortPruefen(nummer) {
  battleSchliessen();

  if (nummer === aktuelleFrage.richtig) {
    // RICHTIG: Goblin weg, +1 Punkt
    karte[goblinZeile][goblinSpalte] = 0;
    zeichnen();
    punkteAendern(1);
    soundAbspielen("richtig");
    statusZeigen("gewonnen", "Richtig!", "Der Goblin flieht. +1 Punkt");
  } else {
    // FALSCH: -1 Punkt
    const richtigeAntwort = aktuelleFrage.antworten[aktuelleFrage.richtig];
    effektWackeln();
    punkteAendern(-1);

    if (punkte <= 0) {
      soundAbspielen("gameover");
      statusZeigen(
        "gameover",
        "Game Over",
        "Keine Punkte mehr. Richtig wäre: " + richtigeAntwort,
      );
    } else {
      soundAbspielen("falsch");
      statusZeigen(
        "verloren",
        "Falsch!",
        "-1 Punkt. Richtig wäre: " + richtigeAntwort,
      );
    }
  }
}
