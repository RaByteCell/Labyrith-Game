// ===== EFFEKTE =====
// Kleine Animationen, damit das Spiel lebendiger wirkt.
// Wie die Animationen aussehen, steht in style.css (ganz unten).
// Hier werden nur CSS-Klassen kurz hinzugefügt und wieder entfernt.


// Gibt die Kachel (das div) an einer Stelle im Spielfeld zurück
function kachelHolen(zeile, spalte) {
  const alleKacheln = document.querySelectorAll(".kachel");
  const nummer = zeile * karte[0].length + spalte;
  return alleKacheln[nummer];
}


// Lässt die Truhe an dieser Stelle kurz wackeln
function effektTruheWackeln(zeile, spalte) {
  const kachel = kachelHolen(zeile, spalte);
  const truhe = kachel.querySelector("img");   // das Truhen-Bild in der Kachel
  truhe.classList.add("wackelt");
}


// Lässt den Goblin an dieser Stelle auf und ab hüpfen (ca. 2 Sekunden)
function effektGoblinHuepfen(zeile, spalte) {
  const kachel = kachelHolen(zeile, spalte);
  const goblin = kachel.querySelector("img");   // das Goblin-Bild in der Kachel
  goblin.classList.add("huepft");
}


// Lässt das ganze Spielfeld kurz wackeln (z. B. bei falscher Antwort)
function effektWackeln() {
  const feld = document.getElementById("spielfeld");
  feld.classList.add("wackeln");

  // nach 0,5 Sekunden wieder entfernen, damit es nächstes Mal wieder geht
  setTimeout(function () {
    feld.classList.remove("wackeln");
  }, 500);
}


// Zeigt kurz eine Zahl wie "+2" oder "-1" über dem Spielfeld
function effektPunkte(text) {
  const anzeige = document.createElement("div");
  anzeige.className = "punkte-effekt";
  anzeige.textContent = text;

  // grün bei Plus, rot bei Minus
  if (text.startsWith("-")) {
    anzeige.classList.add("minus");
  }

  document.body.appendChild(anzeige);

  // nach 1 Sekunde wieder entfernen
  setTimeout(function () {
    anzeige.remove();
  }, 1000);
}

