// ===== SPIEL =====
// Punkte zählen, gewinnen und neu starten.
// Diese Datei wird als letzte geladen und startet das Spiel.


const START_PUNKTE = 3;
let punkte = START_PUNKTE;

// Der Rekord wird im Browser gespeichert (localStorage).
// So bleibt er auch nach dem Schließen der Seite erhalten.
let rekord = rekordLaden();


// Liest den Rekord aus dem Browser-Speicher (oder 0, wenn es noch keinen gibt)
function rekordLaden() {
  try {
    return Number(localStorage.getItem("dungeonRekord")) || 0;
  } catch (fehler) {
    return 0;   // manche Browser erlauben keinen Speicher – dann eben 0
  }
}


// Speichert den Rekord im Browser
function rekordSpeichern() {
  try {
    localStorage.setItem("dungeonRekord", rekord);
  } catch (fehler) {
    // nicht schlimm, dann wird er eben nicht gespeichert
  }
}


// Schickt die aktuellen Punkte an die Hauptseite (index.html).
// Das Punkte-Schild steht dort, nicht hier im iframe.
// postMessage = "einen Brief an die Seite außen herum schicken".
function punkteZeichnen() {
  window.parent.postMessage({ punkte: punkte, rekord: rekord }, "*");
}


// Ändert die Punkte, z. B. punkteAendern(2) oder punkteAendern(-1)
function punkteAendern(zahl) {
  punkte = punkte + zahl;

  // Neuer Rekord?
  if (punkte > rekord) {
    rekord = punkte;
    rekordSpeichern();
  }

  punkteZeichnen();

  // kleine Anzeige "+2" oder "-1"
  if (zahl > 0) {
    effektPunkte("+" + zahl);
  } else {
    effektPunkte("" + zahl);
  }
}


// Prüft, ob alle Truhen UND alle Goblins weg sind.
// Dann ist das Labyrinth geschafft und es geht weiter – die Punkte bleiben.
function gewonnenPruefen() {
  if (wieViele(2) === 0 && wieViele(3) === 0) {
    pause = true;
    soundAbspielen("clear");
    statusZeigenNeueRunde("Labyrinth geschafft!",
      "Alle Schätze und Goblins! Deine " + punkte + " Punkte nimmst du mit.");
  }
}


// Neues Labyrinth – die Punkte bleiben, wie sie sind
function neueRunde() {
  neueKarte();
  bildZahlenWuerfeln();
  heldSuchen();
  nebelZuruecksetzen();
  blickRichtung = "rechts";
  zeichnen();
  pause = false;
}


// Ganz neues Spiel – die Punkte fangen wieder bei START_PUNKTE an
function neuesSpiel() {
  punkte = START_PUNKTE;
  punkteZeichnen();
  neueRunde();
}


// Beim Laden der Seite das erste Spiel starten
neuesSpiel();
