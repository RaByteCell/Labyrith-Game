# ⚔️ Dungeon Game – Ein Abenteuer im Heckenlabyrinth

Ein kleines Browser-Spiel in **HTML, CSS und JavaScript**: Ein Ritter läuft durch ein Labyrinth aus Hecken, sammelt Schatztruhen und muss Goblins mit dem richtigen Wissen besiegen.

Der Stil ist eine Mischung aus _Harvest Moon_ (gemütliche Pixelgrafik) und _Dungeons & Dragons_ (Ritter, Goblins, Schätze).

▶️ **Online spielen:** [rabytecell.github.io/Dungeon-Game](https://rabytecell.github.io/Dungeon-Game/)
_(Link funktioniert, sobald GitHub Pages aktiviert ist)_

---

## 🎮 Steuerung

| Taste        | Aktion      |
| ------------ | ----------- |
| `↑` oder `W` | nach oben   |
| `↓` oder `S` | nach unten  |
| `←` oder `A` | nach links  |
| `→` oder `D` | nach rechts |

Antworten im Frage-Fenster werden mit der Maus angeklickt.

---

## 📜 Spielregeln

- Du startest mit **3 Punkten**.
- **Truhe** gefunden: **+2 Punkte**
- **Goblin** getroffen: Er stellt dir eine Frage.
  - richtig: **+1 Punkt**, der Goblin flieht
  - falsch: **−1 Punkt**, der Goblin bleibt stehen
- Bei **0 Punkten** ist das Spiel vorbei (Game Over).
- Sind **alle Truhen und Goblins** weg, ist das Labyrinth geschafft. Im nächsten Labyrinth behältst du deine Punkte.
- Dein **Rekord** wird im Browser gespeichert.

---

## ✨ Funktionen

- **Zufällige Labyrinthe:** Labyrinth, Wiese, Büsche, Truhen und Goblins sind jedes Spiel anders verteilt.
- **Nebel:** Man sieht nur die Felder rund um den Ritter. Was man schon gesehen hat, bleibt aufgedeckt.
- **67 Fragen** aus Deutsch, Computer, Wissen, Ritter & Fantasy, Englisch und Mathe. Keine Frage wiederholt sich, bis alle einmal dran waren.
- **Animationen:** Goblins hüpfen, Truhen wackeln, der Ritter schaut in Laufrichtung.
- **Status-Fenster mit GIFs:** Ritter hebt das Schwert, Schwert bricht, Krone hüpft, Game Over.
- **Sounds** für Truhe, richtige und falsche Antwort, Game Over und geschafftes Labyrinth.
- **Rekord** mit `localStorage`
- **Ebenen-Szene:** Landschaft, Boden, Wolken, Baum, Holzschilder und Bilderrahmen liegen übereinander.

---

## 📁 Ordnerstruktur

```
Dungeon/
├── index.html              Startseite: Szene, Schilder, Rahmen
├── gameframe.html          das eigentliche Spiel (im Rahmen als iframe)
├── style.css               Aussehen der Startseite
│
├── Scripts/
│   ├── lib/
│   │   └── questions.js    Fragensammlung
│   ├── pop-ups/
│   │   ├── popup.css       Aussehen der Fenster
│   │   ├── question-battle.js   Frage-Fenster
│   │   └── status.js       Ergebnis-Fenster mit GIF
│   ├── grafik.css          Aussehen des Spielfelds und Effekte
│   ├── effekte.js          Wackeln, Hüpfen, +2 / −1
│   ├── sound.js            Töne abspielen
│   ├── map.js              Labyrinthe, was wo steht
│   ├── nebel.js            Sichtweite des Ritters
│   ├── grafik.js           Bilder auswählen und Spielfeld zeichnen
│   ├── monster.js          Regeln beim Goblin-Kampf
│   ├── held.js             Bewegung des Ritters
│   └── spiel.js            Punkte, Rekord, Start und Neustart
│
├── images/
│   ├── tiles/              Wiese, Weg, Büsche, Bäume, Truhe, Ritter
│   ├── goblins/            8 Goblins
│   ├── status/             GIFs für die Fenster
│   └── …                   Landschaft, Wolken, Boden, Baum, Rahmen
│
└── sounds/                 Soundeffekte (.wav)
```

**Aufbau:** Jede Datei hat eine Aufgabe. Die Regeln (`map.js`, `monster.js`, `held.js`, `spiel.js`) sind getrennt vom Aussehen (`grafik.js`, CSS-Dateien) und von den Fenstern (`pop-ups`).

Die Punkte werden im Spiel (`gameframe.html`) gezählt und per `postMessage` an die Startseite geschickt. Dort stehen sie auf dem Holzschild.

---

## 🚀 Starten

Keine Installation nötig:

1. Projekt herunterladen oder klonen
   ```bash
   git clone https://github.com/RaByteCell/Dungeon-Game.git
   ```
2. `index.html` im Browser öffnen

---

## 🛠️ Anpassen

| Was                               | Wo                          | Variable                                           |
| --------------------------------- | --------------------------- | -------------------------------------------------- |
| Fragen hinzufügen                 | `Scripts/lib/questions.js`  | Liste `fragen`                                     |
| Startpunkte                       | `Scripts/spiel.js`          | `START_PUNKTE`                                     |
| Anzahl Truhen / Goblins           | `Scripts/map.js`            | `ANZAHL_TRUHEN`, `ANZAHL_GOBLINS`                  |
| neue Labyrinthe                   | `Scripts/map.js`            | `labyrinth1`, `labyrinth2`, … und `alleLabyrinthe` |
| Sichtweite im Nebel               | `Scripts/nebel.js`          | `SICHTWEITE`                                       |
| Lautstärke                        | `Scripts/sound.js`          | `LAUTSTAERKE`                                      |
| Wie oft Büsche, Bäume, Wiese      | `Scripts/grafik.js`         | `buschBilder`                                      |
| Fenster schließt automatisch nach | `Scripts/pop-ups/status.js` | `AUTO_SCHLIESSEN`                                  |

**Neue Frage**, Beispiel:

```javascript
{
  frage: "Wie heißt die Hauptstadt von Österreich?",
  antworten: ["Graz", "Wien", "Linz", "Salzburg"],
  richtig: 1        // gezählt ab 0 → "Wien"
},
```

---

## 🎨 Quellen und Lizenzen

| Was                                           | Quelle                                                               | Lizenz                  |
| --------------------------------------------- | -------------------------------------------------------------------- | ----------------------- |
| Wiese, Weg, Büsche, Bäume, Truhe              | [Kenney – Tiny Town](https://kenney.nl/assets/tiny-town) (umgefärbt) | CC0                     |
| Ritter, Goblins, Status-GIFs, Sounds          | selbst erstellt mit Unterstützung von Claude (Anthropic)             | –                       |
| Bilderrahmen, Landschaft, Wolken, Boden, Baum | _Quelle hier eintragen_                                              | _Lizenz hier eintragen_ |
| Schriften _Jacquard 12_ und _Pixelify Sans_   | Google Fonts                                                         | SIL Open Font License   |

---

## 👩‍💻 Über das Projekt

Entstanden im Rahmen meines Praktikums. Ziel war es, HTML, CSS und JavaScript an einem eigenen Projekt zu üben: Arrays, Funktionen, Ereignisse (Tastatur, Klick), CSS-Animationen, Ebenen mit `z-index`, Kommunikation zwischen Seite und iframe (`postMessage`) und Speichern im Browser (`localStorage`).

Die Idee mit dem Labyrinth als Array, Truhen und Fragen-Goblins kam von einem Kollegen.
