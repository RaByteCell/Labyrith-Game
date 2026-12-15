// ===== ZEICHNEN =====
// Hier steht nur, wie das Spielfeld AUSSIEHT.
// Was wo auf der Karte ist, steht in karte.js.

// ===== Die Bilder =====
// Ein Bild öfter in die Liste schreiben = es kommt öfter vor.
const wieseBilder  = ["wiese1", "wiese1", "wiese1", "wiese2", "wiese2", "wiese3"];
const wegBilder    = ["weg1", "weg1", "weg1", "weg2", "weg3", "weg4", "weg5"];
const goblinBilder = ["goblin1", "goblin2", "goblin3", "goblin4",
                      "goblin5", "goblin6", "goblin7", "goblin8"];

// "nichts" = an dieser Stelle steht kein Busch, nur Wiese
const buschBilder  = ["busch1", "busch1", "busch1", "busch1", "busch1", "busch1",
                      "baum1", "baum2", "nichts"];

// Welche Größe (CSS-Klasse in spielfeld.css) hat welcher Busch?
const buschGroesse = {
  busch1: "klein",
  baum1: "hoch",
  baum2: "mittel"
};

// Welche CSS-Klasse gehört zu welcher Zahl auf der Karte?
// (Die Stelle in der Liste ist die Zahl: 0 = "weg", 1 = "busch" ...)
const klassen = ["weg", "busch", "truhe", "goblin", "held"];

// Für jedes Feld eine Zufallszahl von 0 bis 99. Sie entscheidet, welches Bild
// dort gezeigt wird. Sie wird nur einmal pro Labyrinth ausgewürfelt,
// damit die Bilder beim Laufen nicht ständig wechseln.
let bildZahlen = [];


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


// Sucht mit der Zufallszahl einen Namen aus einer Liste aus
// (% = Rest beim Teilen, so passt jede Zahl zu einer Stelle in der Liste)
function ausListe(liste, zahl) {
  return liste[zahl % liste.length];
}


// Gibt den Pfad zu einer Kachel für CSS zurück, z. B. url("images/tiles/weg3.png")
function kachelBild(name) {
  return 'url("images/tiles/' + name + '.png")';
}


// Erstellt ein Figuren-Bild (Held, Truhe, Goblin), das auf dem Weg steht
function figurBild(pfad, gespiegelt) {
  const bild = document.createElement("img");
  bild.src = pfad;
  bild.className = "figur";
  if (gespiegelt === true) {
    bild.classList.add("gespiegelt");
  }
  return bild;
}


// Zeichnet die ganze Karte ins Spielfeld
function zeichnen() {
  const feld = document.getElementById("spielfeld");
  feld.style.gridTemplateColumns = "repeat(" + karte[0].length + ", 1fr)";
  feld.style.gridTemplateRows = "repeat(" + karte.length + ", 1fr)";
  feld.innerHTML = "";

  // Felder rund um den Held aus dem Nebel holen (siehe nebel.js)
  umHeldAufdecken();

  for (let zeile = 0; zeile < karte.length; zeile++) {
    for (let spalte = 0; spalte < karte[0].length; spalte++) {
      const figur = karte[zeile][spalte];
      const zahl = bildZahlen[zeile][spalte];

      const kachel = document.createElement("div");
      kachel.className = "kachel " + klassen[figur];

      if (figur === BUSCH) {
        // ===== BUSCH-FELD: Wiese, eventuell mit Busch oder Baum darauf =====
        const busch = ausListe(buschBilder, zahl);
        const wiese = kachelBild(ausListe(wieseBilder, zahl));

        if (busch === "nichts") {
          kachel.style.backgroundImage = wiese;
        } else {
          kachel.style.backgroundImage = kachelBild(busch) + ", " + wiese;
          kachel.classList.add(buschGroesse[busch]);
        }

      } else {
        // ===== WEG-FELD (auch unter Truhe, Goblin und Held) =====
        kachel.style.backgroundImage = kachelBild(ausListe(wegBilder, zahl));

        if (figur === TRUHE) {
          kachel.appendChild(figurBild("images/tiles/truhe.png", false));
        }

        if (figur === HELD) {
          // Das Bild schaut nach rechts, für links wird es gespiegelt
          kachel.appendChild(figurBild("images/tiles/held.png", blickRichtung === "links"));
        }

        if (figur === GOBLIN) {
          // Welcher Goblin und wohin er schaut, entscheidet die Zufallszahl
          const pfad = "images/goblins/" + ausListe(goblinBilder, zahl) + ".png";
          kachel.appendChild(figurBild(pfad, zahl < 50));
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
