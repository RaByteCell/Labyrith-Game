// ===== EFFEKTE =====
// Animationen und Töne, damit das Spiel lebendiger wirkt.
// Wie die Animationen aussehen, steht in css/spielfeld.css.


// ===== Töne (Ordner "sounds") =====

// Lautstärke für alle Töne: 0 = stumm, 1 = ganz laut
const LAUTSTAERKE = 0.5;

// Spielt einen Ton ab, z. B. tonAbspielen("truhe")
function tonAbspielen(name) {
  const ton = new Audio("sounds/" + name + ".wav");
  ton.volume = LAUTSTAERKE;

  // .catch: Falls der Browser den Ton blockiert, läuft das Spiel einfach weiter
  ton.play().catch(function () {});
}


// ===== Animationen =====

// Lässt die Figur an einer Stelle animieren, z. B. "truhe-wackelt".
// Die Figur ist das Bild (<img>) in der Kachel.
function figurAnimieren(zeile, spalte, animation) {
  const alleKacheln = document.querySelectorAll(".kachel");
  const kachel = alleKacheln[zeile * karte[0].length + spalte];
  kachel.querySelector("img").classList.add(animation);
}


// Lässt das ganze Spielfeld kurz beben (bei falscher Antwort)
function feldBeben() {
  const feld = document.getElementById("spielfeld");
  feld.classList.add("feld-bebt");

  // nach 0,5 Sekunden wieder entfernen, damit es nächstes Mal wieder geht
  setTimeout(function () {
    feld.classList.remove("feld-bebt");
  }, 500);
}


// Zeigt kurz "+2" oder "-1", das nach oben fliegt
function punkteAnzeigen(zahl) {
  const anzeige = document.createElement("div");
  anzeige.className = "punkte-effekt";

  if (zahl > 0) {
    anzeige.textContent = "+" + zahl;
  } else {
    anzeige.textContent = zahl;
    anzeige.classList.add("minus");
  }

  document.body.appendChild(anzeige);

  // nach 1 Sekunde wieder entfernen
  setTimeout(function () {
    anzeige.remove();
  }, 1000);
}
