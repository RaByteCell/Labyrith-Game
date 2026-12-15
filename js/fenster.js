// ===== FENSTER =====
// Öffnet und schließt die beiden Fenster im Spielfeld:
// das Frage-Fenster und das Ergebnis-Fenster.
// Hier steht nur das ANZEIGEN. Die Regeln stehen in kampf.js und spiel.js.


// ===== Frage-Fenster =====

function frageFensterOeffnen(frage) {
  document.getElementById("frage-text").textContent = frage.frage;

  // die 4 Knöpfe beschriften
  const knoepfe = document.querySelectorAll(".antwort");
  for (let i = 0; i < knoepfe.length; i++) {
    knoepfe[i].textContent = frage.antworten[i];
  }

  document.getElementById("frage-fenster").classList.remove("versteckt");
}

function frageFensterSchliessen() {
  document.getElementById("frage-fenster").classList.add("versteckt");
}


// ===== Ergebnis-Fenster =====

// Welches GIF gehört zu welchem Ergebnis
const statusBilder = {
  gewonnen: "images/status/besiegt.gif",   // Ritter hebt das Schwert
  verloren: "images/status/verloren.gif",  // Schwert bricht
  gameover: "images/status/gameover.gif",  // Totenkopf
  clear:    "images/status/clear.gif"      // Krone hüpft
};

// "Richtig!" und "Falsch!" schließen sich nach so vielen Millisekunden von selbst
const AUTO_SCHLIESSEN = 2000;

// Was passiert beim Klick auf den Knopf?
// "weiterspielen", "neueRunde" (Punkte bleiben) oder "neuesSpiel" (Punkte auf Start)
let nachStatus = "weiterspielen";

// Merkt sich den Zeitgeber fürs automatische Schließen
let statusTimer = null;


// Zeigt das Ergebnis-Fenster
// art:   "gewonnen", "verloren", "gameover" oder "clear"
// titel: große Überschrift, z. B. "Richtig!"
// text:  kleiner Text darunter
function statusZeigen(art, titel, text) {
  document.getElementById("status-bild").src = statusBilder[art];
  document.getElementById("status-titel").textContent = titel;
  document.getElementById("status-text").textContent = text;

  const knopf = document.getElementById("status-knopf");

  if (art === "gameover") {
    knopf.textContent = "Nochmal spielen";
    nachStatus = "neuesSpiel";
  } else if (art === "clear") {
    knopf.textContent = "Nächstes Labyrinth";
    nachStatus = "neueRunde";
  } else {
    // "Richtig!" oder "Falsch!": schließt sich nach 2 Sekunden von selbst
    knopf.textContent = "Weiter";
    nachStatus = "weiterspielen";
    statusTimer = setTimeout(statusWeiter, AUTO_SCHLIESSEN);
  }

  // Fenster zeigen. Die Klasse (z. B. "gewonnen") färbt die Überschrift ein.
  // Weil className alles ersetzt, ist "versteckt" danach weg.
  document.getElementById("status-fenster").className = "fenster " + art;
}


// Wird beim Klick auf den Knopf aufgerufen (oder automatisch nach 2 Sekunden)
function statusWeiter() {
  // Läuft der Zeitgeber noch? Abbrechen, sonst käme statusWeiter zweimal
  clearTimeout(statusTimer);

  document.getElementById("status-fenster").classList.add("versteckt");

  if (nachStatus === "neuesSpiel") {
    neuesSpiel();
  } else if (nachStatus === "neueRunde") {
    neueRunde();
  } else {
    pause = false;       // der Held darf wieder laufen
    geschafftPruefen();  // war das vielleicht der letzte Goblin?
  }
}
