// ===== SPIEL =====
// Punkte, Rekord, Labyrinth geschafft und Neustart.
// Diese Datei wird als letzte geladen und startet das Spiel.

const START_PUNKTE = 3;
let punkte = START_PUNKTE;

// Der Rekord wird im Browser gespeichert (localStorage),
// so bleibt er auch nach dem Schließen der Seite erhalten.
let rekord = rekordLaden();


function rekordLaden() {
  try {
    return Number(localStorage.getItem("dungeonRekord")) || 0;
  } catch (fehler) {
    return 0;   // manche Browser erlauben keinen Speicher
  }
}

function rekordSpeichern() {
  try {
    localStorage.setItem("dungeonRekord", rekord);
  } catch (fehler) {
    // nicht schlimm, dann wird er eben nicht gespeichert
  }
}


// Schickt Punkte und Rekord an die Startseite (index.html).
// Das Punkte-Schild steht dort, nicht hier im iframe.
// postMessage = "einen Brief an die Seite außen herum schicken"
function punkteSenden() {
  window.parent.postMessage({ punkte: punkte, rekord: rekord }, "*");
}


// Ändert die Punkte, z. B. punkteAendern(2) oder punkteAendern(-1)
function punkteAendern(zahl) {
  punkte = punkte + zahl;

  if (punkte > rekord) {
    rekord = punkte;
    rekordSpeichern();
  }

  punkteSenden();
  punkteAnzeigen(zahl);
}


// Sind alle Truhen UND alle Goblins weg? Dann ist das Labyrinth geschafft.
function geschafftPruefen() {
  if (wieViele(TRUHE) === 0 && wieViele(GOBLIN) === 0) {
    pause = true;
    tonAbspielen("clear");
    statusZeigen("clear", "Labyrinth geschafft!",
      "Alle Schätze und Goblins! Deine " + punkte + " Punkte nimmst du mit.");
  }
}


// Neues Labyrinth – die Punkte bleiben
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
  punkteSenden();
  neueRunde();
}


// Los geht's!
neuesSpiel();
