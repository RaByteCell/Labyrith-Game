// ===== SOUND =====
// Spielt kurze Töne ab. Die Dateien liegen im Ordner "sounds".


// Lautstärke für alle Töne: 0 = stumm, 1 = ganz laut
const LAUTSTAERKE = 0.5;


// Spielt einen Ton ab, z. B. soundAbspielen("truhe")
function soundAbspielen(name) {
  const ton = new Audio("sounds/" + name + ".wav");
  ton.volume = LAUTSTAERKE;

  // .catch: Falls der Browser den Ton blockiert, läuft das Spiel einfach weiter
  ton.play().catch(function () {});
}
