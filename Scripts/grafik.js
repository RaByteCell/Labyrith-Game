// ===== GRAFIK =====
// Hier steht nur, wie das Spielfeld AUSSIEHT.
// Was wo auf der Karte ist (Weg, Busch, Goblin ...), steht in map.js.

// Für jedes Feld eine Zufallszahl. Sie entscheidet, welches Bild
// (z. B. welche Wiese) dort gezeigt wird. Sie wird nur einmal pro Spiel
// ausgewürfelt, damit die Bilder beim Laufen nicht ständig wechseln.
let bildZahlen = [];


// ===== Die Bilder (im Ordner images/tiles) =====
// Ein Bild öfter in die Liste schreiben = es kommt öfter vor.
const wieseBilder = ["wiese1", "wiese1", "wiese1", "wiese2", "wiese2", "wiese3"];
const wegBilder = ["weg1", "weg1", "weg1", "weg2", "weg3", "weg4", "weg5"];

// "nichts" = an dieser Stelle steht kein Busch, nur Wiese
const buschBilder = [
  "busch1",
  "busch1",
  "busch1",
  "busch1",
  "busch1",
  "busch1",
  "baum1",
  "baum2",
  "nichts",
];


// Würfelt für jedes Feld eine Zufallszahl von 0 bis 99 aus.
// Wird bei jedem neuen Spiel einmal aufgerufen (siehe spiel.js).
function bildZahlenWuerfeln() {
  bildZahlen = [];
  for (let zeile = 0; zeile < karte.length; zeile++) {
    const reihe = [];
    for (let spalte = 0; spalte < karte[0].length; spalte++) {
      reihe.push(zufall(100));
    }
    bildZahlen.push(reihe);
  }
}


// Die Goblins (im Ordner images/goblins)
const goblinBilder = ["goblin1", "goblin2", "goblin3", "goblin4",
                      "goblin5", "goblin6", "goblin7", "goblin8"];


// ===== ZEICHNEN =====

// Welche CSS-Klasse gehört zu welcher Zahl
const klassen = {
  0: "weg",
  1: "busch",
  2: "truhe",
  3: "goblin",
  4: "held",
};

// Gibt den Pfad zu einem Bild für CSS zurück, z. B. url("images/tiles/weg3.png")
function bild(name) {
  return 'url("images/tiles/' + name + '.png")';
}

// Sucht mit der Zufallszahl ein Bild aus einer Liste aus
function bildAus(liste, zahl) {
  const name = liste[zahl % liste.length]; // % = Rest beim Teilen
  return bild(name);
}

// Zeichnet die Karte ins Spielfeld
function zeichnen() {
  const feld = document.getElementById("spielfeld");
  const zeilen = karte.length;
  const spalten = karte[0].length;

  feld.style.gridTemplateColumns = "repeat(" + spalten + ", 1fr)";
  feld.style.gridTemplateRows = "repeat(" + zeilen + ", 1fr)";
  feld.innerHTML = "";

  // Felder rund um den Ritter aus dem Nebel holen (siehe nebel.js)
  umHeldAufdecken();

  for (let zeile = 0; zeile < zeilen; zeile++) {
    for (let spalte = 0; spalte < spalten; spalte++) {
      const figur = karte[zeile][spalte];
      const zahl = bildZahlen[zeile][spalte];

      const kachel = document.createElement("div");
      kachel.className = "kachel " + klassen[figur];

      if (figur === 1) {
        // ===== BUSCH-FELD =====
        const busch = buschBilder[zahl % buschBilder.length];

        if (busch === "nichts") {
          // nur Wiese
          kachel.style.backgroundImage = bildAus(wieseBilder, zahl);

        } else {
          // Busch-Bild OBEN, Wiese DARUNTER
          kachel.style.backgroundImage = bild(busch) + ", " + bildAus(wieseBilder, zahl);

          // Der runde Busch soll kleiner sein
          if (busch === "busch1") {
            kachel.classList.add("klein");
          }

          // Der hohe Baum (baum1) ist doppelt so hoch wie breit
          if (busch === "baum1") {
            kachel.classList.add("hoch");
          }

          // Der kleine Baum etwas kleiner, damit man den Stamm sieht
          if (busch === "baum2") {
            kachel.classList.add("mittel");
          }
        }

      } else {
        // ===== WEG-FELD =====
        // (auch unter Truhe, Goblin und Held)
        kachel.style.backgroundImage = bildAus(wegBilder, zahl);

        // Truhe: ein Bild auf den Weg stellen
        if (figur === 2) {
          const truhe = document.createElement("img");
          truhe.src = "images/tiles/truhe.png";
          truhe.className = "figur";
          kachel.appendChild(truhe);
        }

        // Held: ein Bild auf den Weg stellen, nach links oder rechts schauend
        if (figur === 4) {
          const held = document.createElement("img");
          held.src = "images/tiles/held.png";
          held.className = "figur";

          // Das Bild schaut nach rechts. Für links wird es gespiegelt.
          if (blickRichtung === "links") {
            held.classList.add("gespiegelt");
          }

          kachel.appendChild(held);
        }

        // Goblin: ein Bild auf den Weg stellen
        if (figur === 3) {
          const goblin = document.createElement("img");
          goblin.src = "images/goblins/" + goblinBilder[zahl % goblinBilder.length] + ".png";
          goblin.className = "figur";

          // Ungefähr die Hälfte der Goblins schaut in die andere Richtung
          if (zahl < 50) {
            goblin.classList.add("gespiegelt");
          }

          kachel.appendChild(goblin);
        }
      }

      // Noch nie gesehen? Dann liegt Nebel darüber
      if (gesehen[zeile][spalte] === false) {
        kachel.classList.add("nebel");
      }

      feld.appendChild(kachel);
    }
  }
}
