// ===== STARTSEITE =====
// Hüpfende Überschrift und Punkte-Schild auf index.html.


// Jeden Buchstaben der Überschrift in ein eigenes <span> stecken,
// damit jeder einzeln hüpfen kann (Animation in startseite.css)
const titel = document.getElementById("titel");
const text = titel.textContent;
titel.textContent = "";

for (let i = 0; i < text.length; i++) {
  const buchstabe = document.createElement("span");
  buchstabe.textContent = text[i];
  buchstabe.style.animationDelay = (i * 0.1) + "s";   // einer nach dem anderen
  titel.appendChild(buchstabe);
}


// Das Spiel bekommt gleich die Tastatur, ohne dass man erst hineinklickt
document.getElementById("spiel").focus();


// Punkte empfangen: Das Spiel (spiel.js) schickt bei jeder Änderung
// eine Nachricht hierher. Dann wird das Schild aktualisiert.
window.addEventListener("message", function (nachricht) {
  if (nachricht.data.punkte === undefined) {
    return;   // keine Nachricht vom Spiel
  }

  const zahl = document.getElementById("punkte-zahl");
  zahl.textContent = nachricht.data.punkte;
  document.getElementById("rekord-zahl").textContent = nachricht.data.rekord;

  // Zahl kurz größer werden lassen
  zahl.classList.remove("zahl-springt");
  void zahl.offsetWidth;            // Trick: Animation neu starten
  zahl.classList.add("zahl-springt");
});
