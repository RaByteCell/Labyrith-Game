// ===== POPUP: FRAGE-KAMPF =====
// Zeigt das Fenster mit der Frage des Goblins.
// Diese Datei kümmert sich NUR ums Anzeigen.
// Ob eine Antwort richtig ist, entscheidet monster.js.


// Öffnet das Fenster und zeigt eine Frage aus fragen.js
function battleOeffnen(frage) {
  document.getElementById("battle-frage").textContent = frage.frage;

  // die 4 Knöpfe beschriften
  const knoepfe = document.querySelectorAll(".antwort");
  for (let i = 0; i < knoepfe.length; i++) {
    knoepfe[i].textContent = frage.antworten[i];
  }

  document.getElementById("battle").classList.remove("versteckt");
}


// Schließt das Fenster
function battleSchliessen() {
  document.getElementById("battle").classList.add("versteckt");
}
