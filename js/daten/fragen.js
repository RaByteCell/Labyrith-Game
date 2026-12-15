// ===== FRAGENSAMMLUNG =====
// Hier stehen alle Fragen, die ein Goblin stellen kann.
//
// So ist eine Frage aufgebaut:
//   frage:    der Fragetext
//   antworten: genau 4 Antworten zur Auswahl
//   richtig:  die NUMMER der richtigen Antwort
//             Achtung: Es wird ab 0 gezählt!
//             0 = erste Antwort, 1 = zweite, 2 = dritte, 3 = vierte
//
// Neue Fragen einfach unten dazuschreiben (Komma nicht vergessen).
// Die Fragen werden in kampf.js gestellt.

const fragen = [
  // --- Mathe ---
  {
    frage: "Was ist 7 × 8?",
    antworten: ["54", "56", "64", "48"],
    richtig: 1,
  },
  {
    frage: "Wie viel sind 15 % von 200?",
    antworten: ["30", "20", "15", "45"],
    richtig: 0,
  },
  {
    frage: "Löse: 2x + 4 = 10. Was ist x?",
    antworten: ["2", "7", "4", "3"],
    richtig: 3,
  },
  {
    frage: "Was ist die Hälfte von 3/4?",
    antworten: ["3/2", "1/2", "3/8", "1/4"],
    richtig: 2,
  },
  {
    frage: "Wie viel ist 3² + 4²?",
    antworten: ["49", "25", "14", "7"],
    richtig: 1,
  },
  {
    frage: "Wie viele Minuten hat ein Tag?",
    antworten: ["1440", "1240", "1400", "1640"],
    richtig: 0,
  },

  // --- Deutsch ---
  {
    frage: "Welches Wort ist ein Nomen?",
    antworten: ["laufen", "schnell", "unter", "Burg"],
    richtig: 3,
  },
  {
    frage: "Wie lautet die Mehrzahl von „Burg“?",
    antworten: ["Burge", "Bürgen", "Burgen", "Burgs"],
    richtig: 2,
  },
  {
    frage: "Welches Wort ist richtig geschrieben?",
    antworten: ["Rhytmus", "Rhythmus", "Rythmus", "Rhytmuss"],
    richtig: 1,
  },
  {
    frage: "„Der Goblin ___ schnell davon.“ Was passt?",
    antworten: ["läuft", "laufen", "lauft", "gelaufen"],
    richtig: 0,
  },

  // --- Computer ---
  {
    frage: "Wofür steht HTML?",
    antworten: [
      "HyperTransfer Main Link",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "HyperText Markup Language",
    ],
    richtig: 3,
  },
  {
    frage: "Mit welcher CSS-Eigenschaft ändert man die Schriftfarbe?",
    antworten: ["font-color", "text-color", "color", "background"],
    richtig: 2,
  },
  {
    frage: "Welches Zeichen steht in JavaScript meist am Ende einer Zeile?",
    antworten: [":", ";", ".", "!"],
    richtig: 1,
  },
  {
    frage: "Wie viele Bits hat ein Byte?",
    antworten: ["8", "4", "16", "10"],
    richtig: 0,
  },

  // --- Wissen ---
  {
    frage: "Wie viele Beine hat eine Spinne?",
    antworten: ["6", "12", "10", "8"],
    richtig: 3,
  },
  {
    frage: "Was ist die Landeshauptstadt von Kärnten?",
    antworten: ["Villach", "Graz", "Klagenfurt", "Spittal"],
    richtig: 2,
  },
  {
    frage: "Welcher Fluss fließt durch Wien?",
    antworten: ["Inn", "Donau", "Mur", "Drau"],
    richtig: 1,
  },
  {
    frage: "Welcher Planet ist der Sonne am nächsten?",
    antworten: ["Merkur", "Mars", "Venus", "Erde"],
    richtig: 0,
  },
  {
    frage: "Welches Tier ist KEIN Säugetier?",
    antworten: ["Wal", "Fledermaus", "Delfin", "Pinguin"],
    richtig: 3,
  },
  {
    frage: "Welche Farbe entsteht aus Blau und Gelb?",
    antworten: ["Orange", "Lila", "Grün", "Braun"],
    richtig: 2,
  },

  // --- Fantasy ---
  {
    frage: "Welches Metall hilft in Sagen gegen Werwölfe?",
    antworten: ["Gold", "Silber", "Eisen", "Kupfer"],
    richtig: 1,
  },
  {
    frage: "Wie heißt der stärkste Turm einer Burg?",
    antworten: ["Bergfried", "Zinne", "Erker", "Gaube"],
    richtig: 0,
  },
  {
    frage: "Wie viele Seiten hat ein Sechseck?",
    antworten: ["5", "8", "7", "6"],
    richtig: 3,
  },

  // --- Deutsch ---
  {
    frage: "Welches Wort ist ein Adjektiv (Eigenschaftswort)?",
    antworten: ["Burg", "kämpfen", "mutig", "neben"],
    richtig: 2,
  },
  {
    frage: "Was ist die Vergangenheit von „gehen“? „Gestern ___ ich.“",
    antworten: ["gehte", "ging", "gegangen", "gang"],
    richtig: 1,
  },
  {
    frage: "Wie schreibt man es richtig?",
    antworten: ["Maschine", "Maschiene", "Machine", "Mashine"],
    richtig: 0,
  },
  {
    frage: "Welches Wort ist ein Verb (Tunwort)?",
    antworten: ["Schwert", "tapfer", "Ritter", "reiten"],
    richtig: 3,
  },
  {
    frage: "Welcher Artikel passt: „___ Schwert“?",
    antworten: ["der", "die", "das", "den"],
    richtig: 2,
  },
  {
    frage: "Was ist das Gegenteil von „mutig“?",
    antworten: ["stark", "feige", "schnell", "klug"],
    richtig: 1,
  },
  {
    frage: "Wie viele Silben hat das Wort „Abenteuer“?",
    antworten: ["4", "3", "2", "5"],
    richtig: 0,
  },
  {
    frage: "Welches Satzzeichen steht am Ende einer Frage?",
    antworten: ["Punkt", "Komma", "Doppelpunkt", "Fragezeichen"],
    richtig: 3,
  },
  {
    frage: "Wie lautet die Mehrzahl von „Schatz“?",
    antworten: ["Schatze", "Schätzen", "Schätze", "Schatzes"],
    richtig: 2,
  },
  {
    frage: "„Ich hoffe, ___ du gewinnst.“ Was passt?",
    antworten: ["das", "dass", "daß", "dast"],
    richtig: 1,
  },

  // --- Computer ---
  {
    frage: "Wofür steht CSS?",
    antworten: [
      "Cascading Style Sheets",
      "Computer Style System",
      "Creative Sheet Styles",
      "Colorful Style Sheets",
    ],
    richtig: 0,
  },
  {
    frage: "Welches HTML-Element ist eine große Überschrift?",
    antworten: ["<p>", "<img>", "<div>", "<h1>"],
    richtig: 3,
  },
  {
    frage: "Womit schreibt man in JavaScript etwas in die Konsole?",
    antworten: ["print()", "echo()", "console.log()", "write.console()"],
    richtig: 2,
  },
  {
    frage: "Was zeigt ein <img>-Element auf einer Webseite an?",
    antworten: ["Text", "ein Bild", "eine Tabelle", "einen Link"],
    richtig: 1,
  },
  {
    frage: "Welche Taste öffnet im Browser meist die Entwicklertools?",
    antworten: ["F12", "F5", "F1", "Esc"],
    richtig: 0,
  },
  {
    frage: "Wofür steht „www“?",
    antworten: [
      "Web World Wide",
      "Wide Web World",
      "World Web Wide",
      "World Wide Web",
    ],
    richtig: 3,
  },
  {
    frage: "Was legt man in JavaScript mit „let“ an?",
    antworten: ["eine Farbe", "ein Bild", "eine Variable", "eine Webseite"],
    richtig: 2,
  },
  {
    frage: "Mit welchem HTML-Element macht man einen anklickbaren Link?",
    antworten: ["<link>", "<a>", "<href>", "<url>"],
    richtig: 1,
  },
  {
    frage: "Was ist ein „Bug“ beim Programmieren?",
    antworten: ["ein Fehler", "ein Virus", "eine Taste", "ein Speicher"],
    richtig: 0,
  },
  {
    frage: "Wofür steht „KI“?",
    antworten: [
      "Kluger Computer",
      "Klare Information",
      "Kleine Internetseite",
      "Künstliche Intelligenz",
    ],
    richtig: 3,
  },

  // --- Wissen ---
  {
    frage: "Welches ist das größte Tier der Welt?",
    antworten: ["Elefant", "Giraffe", "Blauwal", "Hai"],
    richtig: 2,
  },
  {
    frage: "Wie viele Tage hat ein Schaltjahr?",
    antworten: ["364", "366", "365", "367"],
    richtig: 1,
  },
  {
    frage: "Welches Gas braucht unser Körper zum Atmen?",
    antworten: ["Sauerstoff", "Stickstoff", "Kohlendioxid", "Helium"],
    richtig: 0,
  },
  {
    frage: "Bei wie viel Grad Celsius gefriert Wasser?",
    antworten: ["100", "10", "-10", "0"],
    richtig: 3,
  },
  {
    frage: "Welcher ist der höchste Berg Österreichs?",
    antworten: ["Zugspitze", "Dachstein", "Großglockner", "Matterhorn"],
    richtig: 2,
  },
  {
    frage: "Welcher See liegt in Kärnten?",
    antworten: ["Bodensee", "Wörthersee", "Attersee", "Neusiedler See"],
    richtig: 1,
  },
  {
    frage: "Wie viele Bundesländer hat Österreich?",
    antworten: ["9", "8", "7", "10"],
    richtig: 0,
  },
  {
    frage: "Welche Farbe hat ein Smaragd?",
    antworten: ["Rot", "Blau", "Gelb", "Grün"],
    richtig: 3,
  },
  {
    frage: "Welches dieser Tiere hält Winterschlaf?",
    antworten: ["Pferd", "Hund", "Igel", "Kuh"],
    richtig: 2,
  },
  {
    frage: "Welcher Planet ist der größte in unserem Sonnensystem?",
    antworten: ["Mars", "Jupiter", "Saturn", "Erde"],
    richtig: 1,
  },
  {
    frage: "Wie viele Farben zählt man meist bei einem Regenbogen?",
    antworten: ["7", "6", "5", "8"],
    richtig: 0,
  },
  {
    frage: "Welcher Fluss fließt durch Villach?",
    antworten: ["Mur", "Inn", "Gail", "Drau"],
    richtig: 3,
  },

  // --- Ritter und Fantasy ---
  {
    frage: "Wie heißt die Brücke über dem Burggraben, die man hochziehen kann?",
    antworten: ["Hängebrücke", "Steinbrücke", "Zugbrücke", "Holzsteg"],
    richtig: 2,
  },
  {
    frage: "Was trägt ein Ritter zum Schutz am Körper?",
    antworten: ["Mantel", "Rüstung", "Schürze", "Umhang"],
    richtig: 1,
  },
  {
    frage: "Wie nennt man einen jungen Mann, der zum Ritter ausgebildet wird?",
    antworten: ["Knappe", "Bauer", "Mönch", "Herold"],
    richtig: 0,
  },
  {
    frage: "Was macht ein Schmied?",
    antworten: [
      "Brot backen",
      "Felder pflügen",
      "Bücher schreiben",
      "Metall bearbeiten",
    ],
    richtig: 3,
  },
  {
    frage: "Welches Fabelwesen speit in Sagen Feuer?",
    antworten: ["Einhorn", "Greif", "Drache", "Kobold"],
    richtig: 2,
  },
  {
    frage: "Wie heißt der Zauberer aus der Sage von König Artus?",
    antworten: ["Gandalf", "Merlin", "Dumbledore", "Radagast"],
    richtig: 1,
  },
  {
    frage: "Was ist ein Wappen?",
    antworten: [
      "ein Zeichen einer Familie oder Stadt",
      "eine Waffe",
      "ein Burgturm",
      "ein Musikinstrument",
    ],
    richtig: 0,
  },
  {
    frage: "In welcher Zeit lebten die Ritter?",
    antworten: ["Steinzeit", "Neuzeit", "Antike", "Mittelalter"],
    richtig: 3,
  },

  // --- Englisch ---
  {
    frage: "Was heißt „Schwert“ auf Englisch?",
    antworten: ["shield", "knife", "sword", "spear"],
    richtig: 2,
  },
  {
    frage: "Was heißt „treasure“ auf Deutsch?",
    antworten: ["Truhe", "Schatz", "Schlüssel", "Krone"],
    richtig: 1,
  },
  {
    frage: "Was heißt „Burg“ auf Englisch?",
    antworten: ["castle", "tower", "house", "bridge"],
    richtig: 0,
  },
  {
    frage: "Was bedeutet „Game Over“?",
    antworten: ["Pause", "Spiel starten", "Nächstes Level", "Spiel vorbei"],
    richtig: 3,
  },
];
