// ===== POPUP: STATUS =====
// Zeigt nach einem Kampf an, was passiert ist:
// Punkte gewonnen, Punkte verloren oder Game Over.
// Je nachdem wird ein anderes GIF gezeigt.

// Welches Bild gehört zu welcher Art von Meldung
const statusBilder = {
  gewonnen: "images/status/besiegt.gif", // Goblin besiegt: Ritter hebt das Schwert
  verloren: "images/status/verloren.gif",
  gameover: "images/status/gameover.gif",
  clear: "images/status/clear.gif", // Labyrinth geschafft: Krone hüpft
};

// Was passiert, wenn man auf den Knopf klickt?
// "weiterspielen" = Fenster zu, weiterlaufen
// "neueRunde"     = neues Labyrinth, Punkte bleiben
// "neuesSpiel"    = ganz von vorne, Punkte zurück auf Start
let nachStatus = "weiterspielen";

// Nach so vielen Millisekunden schließt sich das Fenster von selbst
// (nur bei "Richtig!" und "Falsch!", nicht bei Game Over oder Geschafft)
const AUTO_SCHLIESSEN = 2000;

// Merkt sich den Zeitgeber, damit man ihn abbrechen kann
let statusTimer = null;

// Zeigt das Status-Fenster
// art:   "gewonnen", "verloren", "gameover" oder "clear"
// titel: große Überschrift, z. B. "Richtig!"
// text:  kleiner Text darunter, z. B. "+1 Punkt"
function statusZeigen(art, titel, text) {
  document.getElementById("status-bild").src = statusBilder[art];
  document.getElementById("status-titel").textContent = titel;
  document.getElementById("status-text").textContent = text;

  const knopf = document.getElementById("status-knopf");
  if (art === "gameover") {
    knopf.textContent = "Nochmal spielen";
    nachStatus = "neuesSpiel";
  } else {
    knopf.textContent = "Weiter";
    nachStatus = "weiterspielen";
  }

  // Fenster zeigen. Die Klasse (z. B. "gewonnen") färbt die Überschrift
  // passend ein (siehe popup.css). "versteckt" ist danach weg.
  document.getElementById("status").className = "popup " + art;

  // Bei "Richtig!" und "Falsch!" nach 2 Sekunden automatisch weiter
  if (art === "gewonnen" || art === "verloren") {
    statusTimer = setTimeout(statusWeiter, AUTO_SCHLIESSEN);
  }
}

// Zeigt "Labyrinth geschafft" – danach kommt ein neues Labyrinth
function statusZeigenNeueRunde(titel, text) {
  statusZeigen("clear", titel, text);
  document.getElementById("status-knopf").textContent = "Nächstes Labyrinth";
  nachStatus = "neueRunde";
}

// Wird aufgerufen, wenn man auf den Knopf klickt
function statusWeiter() {
  // Falls der Zeitgeber noch läuft (man hat schneller auf "Weiter" geklickt):
  // abbrechen, sonst würde statusWeiter später ein zweites Mal ausgeführt
  clearTimeout(statusTimer);

  document.getElementById("status").classList.add("versteckt");

  if (nachStatus === "neuesSpiel") {
    neuesSpiel();
  } else if (nachStatus === "neueRunde") {
    neueRunde();
  } else {
    pause = false; // der Held darf wieder laufen
    gewonnenPruefen(); // war das vielleicht der letzte Goblin?
  }
}
