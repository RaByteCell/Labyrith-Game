// ===== HELD =====
// Bewegt den Held mit den Pfeiltasten oder W, A, S, D.

// Wo steht der Held gerade?
let heldZeile = 0;
let heldSpalte = 0;

// In welche Richtung schaut der Held? "rechts" oder "links"
let blickRichtung = "rechts";

// Pausiert, z. B. während ein Fenster offen ist: Dann kann man nicht laufen
let pause = false;


// Sucht den Held auf der Karte und merkt sich die Stelle
function heldSuchen() {
  for (let zeile = 0; zeile < karte.length; zeile++) {
    for (let spalte = 0; spalte < karte[0].length; spalte++) {
      if (karte[zeile][spalte] === HELD) {
        heldZeile = zeile;
        heldSpalte = spalte;
      }
    }
  }
}


// Versucht, den Held einen Schritt zu bewegen
// Beispiel: bewegen(-1, 0) = ein Feld nach oben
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

  const neueZeile = heldZeile + zeilenSchritt;
  const neueSpalte = heldSpalte + spaltenSchritt;
  const ziel = karte[neueZeile][neueSpalte];

  // Weg: Der Held geht hin
  if (ziel === WEG) {
    karte[heldZeile][heldSpalte] = WEG;
    karte[neueZeile][neueSpalte] = HELD;
    heldZeile = neueZeile;
    heldSpalte = neueSpalte;
  }

  // Neu zeichnen – auch vor einem Busch, damit man das Umdrehen sieht
  zeichnen();

  // Goblin: Er hüpft kurz (0,6 Sekunden), dann stellt er eine Frage
  if (ziel === GOBLIN) {
    pause = true;
    figurAnimieren(neueZeile, neueSpalte, "goblin-huepft");

    setTimeout(function () {
      frageStellen(neueZeile, neueSpalte);
    }, 600);
  }

  // Truhe: Sie wackelt kurz, dann ist sie eingesammelt (+2 Punkte)
  if (ziel === TRUHE) {
    pause = true;
    figurAnimieren(neueZeile, neueSpalte, "truhe-wackelt");
    tonAbspielen("truhe");

    setTimeout(function () {
      karte[neueZeile][neueSpalte] = WEG;
      zeichnen();
      punkteAendern(2);
      pause = false;
      geschafftPruefen();
    }, 600);
  }
}


// Tasten abfragen: Pfeiltasten ODER W, A, S, D
document.addEventListener("keydown", function (taste) {
  // toLowerCase() = Kleinbuchstaben, damit es auch mit Feststelltaste geht
  const t = taste.key.toLowerCase();

  if (t === "arrowup"    || t === "w") { bewegen(-1, 0); }
  if (t === "arrowdown"  || t === "s") { bewegen(1, 0); }
  if (t === "arrowleft"  || t === "a") { bewegen(0, -1); }
  if (t === "arrowright" || t === "d") { bewegen(0, 1); }

  // Damit die Seite beim Drücken der Pfeiltasten nicht scrollt
  if (t.startsWith("arrow")) {
    taste.preventDefault();
  }
});
