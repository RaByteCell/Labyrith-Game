// ===== HELD =====
// Bewegt den Held mit den Pfeiltasten durch das Labyrinth.

// Wo steht der Held gerade?
let heldZeile = 0;
let heldSpalte = 0;

// In welche Richtung schaut der Held? "rechts" oder "links"
let blickRichtung = "rechts";

// Ist das Spiel gerade pausiert? (z. B. weil ein Fenster offen ist)
// Dann darf sich der Held nicht bewegen.
let pause = false;

// Sucht den Held (die 4) auf der Karte und merkt sich die Stelle
function heldSuchen() {
  for (let zeile = 0; zeile < karte.length; zeile++) {
    for (let spalte = 0; spalte < karte[0].length; spalte++) {
      if (karte[zeile][spalte] === 4) {
        heldZeile = zeile;
        heldSpalte = spalte;
      }
    }
  }
}

// Versucht, den Held einen Schritt zu bewegen
// z. B. bewegen(-1, 0) = ein Feld nach oben
function bewegen(zeilenSchritt, spaltenSchritt) {
  if (pause === true) {
    return;
  }

  // Blickrichtung ändern (nur bei links und rechts)
  if (spaltenSchritt === -1) {
    blickRichtung = "links";
  }
  if (spaltenSchritt === 1) {
    blickRichtung = "rechts";
  }
  zeichnen(); // damit man das Umdrehen sofort sieht, auch vor einem Busch

  const neueZeile = heldZeile + zeilenSchritt;
  const neueSpalte = heldSpalte + spaltenSchritt;
  const ziel = karte[neueZeile][neueSpalte];

  // Busch: Da kommt man nicht durch
  if (ziel === 1) {
    return;
  }

  // Goblin: Er hüpft kurz (0,6 Sekunden), dann kommt die Frage.
  // Der Held bleibt stehen.
  if (ziel === 3) {
    pause = true;
    effektGoblinHuepfen(neueZeile, neueSpalte);

    setTimeout(function () {
      frageStellen(neueZeile, neueSpalte);
    }, 600);

    return;
  }

  // Truhe: Sie wackelt kurz, dann ist sie eingesammelt (+2 Punkte).
  // Der Held bleibt dabei stehen.
  if (ziel === 2) {
    pause = true;
    effektTruheWackeln(neueZeile, neueSpalte);
    soundAbspielen("truhe");

    setTimeout(function () {
      karte[neueZeile][neueSpalte] = 0; // Truhe weg, wird Weg
      zeichnen();
      punkteAendern(2);
      pause = false;
      gewonnenPruefen();
    }, 600);

    return;
  }

  // Ab hier: nur noch Weg -> der Held geht hin
  karte[heldZeile][heldSpalte] = 0; // altes Feld wird Weg
  karte[neueZeile][neueSpalte] = 4; // neues Feld wird Held
  heldZeile = neueZeile;
  heldSpalte = neueSpalte;
  zeichnen();
}

// Tasten abfragen: Pfeiltasten ODER W, A, S, D
document.addEventListener("keydown", function (taste) {
  // toLowerCase() = in Kleinbuchstaben umwandeln,
  // damit es auch mit Feststelltaste (W statt w) funktioniert
  const t = taste.key.toLowerCase();

  if (t === "arrowup" || t === "w") {
    bewegen(-1, 0);
  }
  if (t === "arrowdown" || t === "s") {
    bewegen(1, 0);
  }
  if (t === "arrowleft" || t === "a") {
    bewegen(0, -1);
  }
  if (t === "arrowright" || t === "d") {
    bewegen(0, 1);
  }

  // Damit die Seite beim Drücken der Pfeiltasten nicht scrollt
  if (t.startsWith("arrow")) {
    taste.preventDefault();
  }
});
