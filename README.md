# ⚔️ Dungeon Game – Ein Abenteuer im Goblin Labyrith

Ein kleines Browser-Spiel in **HTML, CSS und JavaScript**: Ein Ritter läuft durch ein Labyrinth aus Hecken, sammelt Schatztruhen und muss Goblins mit dem richtigen Wissen besiegen.

![Screenshot vom Dungeon Game](images/screenshot.png)

▶️ **Online spielen:** [rabytecell.github.io/Dungeon-Game](https://rabytecell.github.io/Labyrith-Game/)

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
├── index.html            Startseite: Szene, Schilder, Rahmen
├── spielfeld.html        das eigentliche Spiel (im Rahmen als iframe)
│
├── css/
│   ├── basis.css         Farben und Schrift für beide Seiten
│   ├── startseite.css    Szene, Holzschilder, Rolle, Rahmen
│   ├── spielfeld.css     Kacheln, Figuren, Nebel, Animationen
│   └── fenster.css       Frage- und Ergebnis-Fenster
│
├── js/
│   ├── daten/
│   │   ├── fragen.js     alle Fragen der Goblins
│   │   └── labyrinthe.js die Labyrinth-Vorlagen
│   ├── startseite.js     hüpfender Titel, Punkte-Schild
│   ├── karte.js          Karte bauen, Figuren verteilen
│   ├── nebel.js          was der Held schon gesehen hat
│   ├── zeichnen.js       Bilder auswählen und Spielfeld zeichnen
│   ├── effekte.js        Animationen und Töne
│   ├── fenster.js        Fenster öffnen und schließen
│   ├── kampf.js          Fragen stellen und Antwort prüfen
│   ├── held.js           Bewegung mit Pfeiltasten / WASD
│   └── spiel.js          Punkte, Rekord, Start und Neustart
│
├── images/
│   ├── tiles/            Wiese, Weg, Büsche, Bäume, Truhe, Held
│   ├── goblins/          8 Goblins
│   ├── status/           GIFs für das Ergebnis-Fenster
│   └── …                 Landschaft, Wolken, Boden, Baum, Rahmen
│
└── sounds/               Soundeffekte (.wav)
```

**Aufbau:**
- **Daten** (`js/daten/`) sind getrennt vom Code. Neue Fragen oder Labyrinthe trägt man ein, ohne den Rest anzufassen.
- **Regeln** (`karte.js`, `kampf.js`, `held.js`, `spiel.js`) sind getrennt vom **Aussehen** (`zeichnen.js`, `effekte.js`, `fenster.js`, CSS).
- Die Punkte werden im Spiel (`spielfeld.html`) gezählt und per `postMessage` an die Startseite geschickt. Dort stehen sie auf dem Holzschild.

---

## 🚀 Starten

Keine Installation nötig:

1. Projekt herunterladen oder klonen
   ```bash
   git clone https://github.com/RaByteCell/Labyrith-Game
   ```
2. `index.html` im Browser öffnen

---

## 🛠️ Anpassen

| Was                               | Wo                          | Variable                                           |
| --------------------------------- | --------------------------- | -------------------------------------------------- |
| Fragen hinzufügen | `js/daten/fragen.js` | Liste `fragen` |
| neue Labyrinthe | `js/daten/labyrinthe.js` | Liste `labyrinthe` |
| Startpunkte | `js/spiel.js` | `START_PUNKTE` |
| Anzahl Truhen / Goblins | `js/karte.js` | `ANZAHL_TRUHEN`, `ANZAHL_GOBLINS` |
| Sichtweite im Nebel | `js/nebel.js` | `SICHTWEITE` |
| Lautstärke | `js/effekte.js` | `LAUTSTAERKE` |
| Wie oft Büsche, Bäume, Wiese | `js/zeichnen.js` | `buschBilder` |
| Fenster schließt automatisch nach | `js/fenster.js` | `AUTO_SCHLIESSEN` |
| Farben der Holzschilder | `css/basis.css` | `--holz`, `--gold` … |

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

| Was                                           | Quelle                                                               | Lizenz                |
| --------------------------------------------- | -------------------------------------------------------------------- | --------------------- |
| Wiese, Weg, Büsche, Bäume, Truhe              | [Kenney – Tiny Town](https://kenney.nl/assets/tiny-town) (umgefärbt) | CC0                   |
| Ritter, Goblins, Status-GIFs, Sounds          | selbst erstellt mit Unterstützung von Claude (Anthropic)             | –                     |
| Bilderrahmen, Landschaft, Wolken, Boden, Baum | selbst erstellt mit Unterstützung von ChatGpt                        | –                     |
| Schriften _Jacquard 12_ und _Pixelify Sans_   | Google Fonts                                                         | SIL Open Font License |

---

## 👩‍💻 Über das Projekt

Entstanden im Rahmen meines Praktikums. Ziel war es, HTML, CSS und JavaScript an einem eigenen Projekt zu üben: Arrays, Funktionen, Ereignisse (Tastatur, Klick), CSS-Animationen, Ebenen mit `z-index`, Kommunikation zwischen Seite und iframe (`postMessage`) und Speichern im Browser (`localStorage`).
