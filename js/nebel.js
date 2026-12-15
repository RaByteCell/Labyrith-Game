// ===== NEBEL =====
// Man sieht nur die Felder rund um den Held.
// Felder, die man schon einmal gesehen hat, bleiben sichtbar.

// Wie weit sieht der Held? (in Feldern)
const SICHTWEITE = 2;

// Für jedes Feld: schon gesehen? (true / false)
let gesehen = [];


// Am Anfang eines Labyrinths: alles im Nebel
function nebelZuruecksetzen() {
  gesehen = [];
  for (let zeile = 0; zeile < karte.length; zeile++) {
    const reihe = [];
    for (let spalte = 0; spalte < karte[0].length; spalte++) {
      reihe.push(false);
    }
    gesehen.push(reihe);
  }
}


// Deckt alle Felder rund um den Held auf
function umHeldAufdecken() {
  for (let zeile = 0; zeile < karte.length; zeile++) {
    for (let spalte = 0; spalte < karte[0].length; spalte++) {

      // Wie viele Schritte ist das Feld vom Held entfernt?
      // (Math.abs = Betrag, also immer positiv)
      const abstand = Math.abs(zeile - heldZeile) + Math.abs(spalte - heldSpalte);

      if (abstand <= SICHTWEITE) {
        gesehen[zeile][spalte] = true;
      }
    }
  }
}
