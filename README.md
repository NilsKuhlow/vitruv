# Vitruv

Karteikarten-Lerntool zur Prüfungsvorbereitung im Architekturstudium
(Hochschule Wismar, ab dem 2. Semester, nach Semester gruppiert). Frage lesen, Antwort denken, aufdecken,
ehrlich einschätzen. Wiederholung nach dem Leitner-Prinzip: was sitzt, kommt
seltener, was wackelt, öfter.

## Fächer

| Sem. | Fach | Inhalt | Karten |
|------|------|--------|-------:|
| 3 | Baukonstruktion und Ausbau | Treppen, Ausbau, Türen, Fenster (PM 11) | 84 |
| 3 | Gebäudeklimatik + Energie II | Wärmeschutz, Sanierung, Anlagentechnik | noch leer |
| 3 | Baurecht | BauNVO, Bauplanungsrecht | noch leer |
| 3 | Städtebau II | Reader: 26 Texte mit Zusammenfassung, Thesen, Begriffen | 153 |
| 3 | Gebäudelehre II | Theater, Museum, Bibliothek, Bildung, übergreifend | 59 |
| 2 | Baustofftechnik | Materialkunde und Bauphysik | 70 |
| 2 | Baukonstruktion | Tragwerk, Konstruktion, Detail | 111 |
| 2 | Gebäudelehre | Entwurf, Typologie, Wohnungsbau | 30 |
| 2 | Städtebau | Stadtraum, Morphologie, Theorie | 86 |

Startseite, Prüfungsmodus, Suche und Statistik gruppieren die Fächer nach
Semester; „Semester lernen“ und die Filter „3. Sem.“/„2. Sem.“ fassen alle
Fächer eines Semesters zusammen.

## Funktionsweise

- **Karteikarte:** Vorderseite zeigt die Prüfungsfrage. Nach dem Aufdecken
  erscheint eine Musterantwort. Du bewertest selbst: *Nicht gewusst* / *Teils* /
  *Gewusst*.
- **Leitner-System:** fünf Boxen mit Intervallen 0 / 1 / 3 / 7 / 14 Tage.
  *Gewusst* schiebt eine Karte eine Box höher, *Nicht gewusst* zurück in Box 1.
- **Prüfungsmodus:** feste Kartenzahl am Stück, am Ende Selbsteinschätzung und
  Schulnote.
- **Texte:** Lesetexte des Readers Städtebau II als Zusammenfassung mit
  Kernaussage, Hauptthesen und Begriffen; jeder Text lässt sich einzeln abfragen.
- **Suche & Lesezeichen**, **Statistik** mit Streak, Boxenverteilung und
  30-Tage-Aktivität, **Prüfungs-Countdown**.
- **PWA:** installierbar, funktioniert offline, Fortschritt bleibt lokal.

## Stack

Vanilla HTML/CSS/JS, kein Build, keine Abhängigkeiten. Service Worker + Web App
Manifest. Fortschritt in `localStorage`. Gestaltung im Stil von
**nilskuhlow.com** (Prinzipien nach Mlak Elbuzidi): viel Weiß, links der Name als
Logo und das Menü in Kleinschrift, rechts der Inhalt. Einzige Farbe ist
**Backstein** (`#D0806A`, als Schrift `#A8553E`), keine Rundungen, keine
Schatten. Schrift: durchgehend Helvetica Neue als Systemschrift.

```
index.html        App-Shell, alle Screens
styles.css        Raster und Komponenten im Stil von nilskuhlow.com
colors_and_type.css  Tokens (Palette, Typo, Abstände)
app.js            Zustand, Leitner-Logik, Navigation, Statistik
data.js           Fragendatenbank (window.PATHS, window.QUESTIONS, window.SUMMARIES)
sw.js             Service Worker (App-Shell-Cache, data.js stale-while-revalidate)
manifest.json     PWA-Manifest
icons/            App-Icons (PNG)
```

## Lokal starten

```
python -m http.server 7790 --directory .
```

Dann <http://localhost:7790> öffnen.

## Fragen ergänzen

Neue Karten in `data.js` im Array `window.QUESTIONS` ergänzen. Schema:

```js
{
  id: "bs001",                 // eindeutig, Präfix je Fach
  path: "baustofftechnik",     // id aus window.PATHS, z. B. ausbau | klimatik | baurecht | staedtebau2 | baustofftechnik …
  category: "Bindemittel",     // Abschnitt
  question: "…",
  answer: "Fließtext. \n für Umbruch, '- ' für Stichpunkte, **fett**.",
  source: "Baustofftechnik · Bindemittel · Frage 1",
  sketch: false,               // true, wenn eine Skizze gefragt ist
  text: "sieverts"             // optional: id des Lesetexts aus window.SUMMARIES
}
```

Fächer stehen in `window.PATHS` mit `{ id, name, desc, semester }`, die
Semester-Überschriften in `window.SEMESTERS`. Gebäudeklimatik und Baurecht
sind als Fächer des 3. Semesters angelegt, aber noch ohne Fragen. Sobald Material vorliegt, einfach Karten mit dem passenden
`path` ergänzen. Ein neues Semester bekommt eine Zeile in `SEMESTERS` und
Fächer mit `semester: <Nr>`.

Lesetexte stehen in `window.SUMMARIES` mit `{ id, author, title, year, pages,
topic, kern, summary[], thesen[], begriffe[[Begriff, Erklärung]], path }`. Es sind
Zusammenfassungen in eigenen Worten, die Originaltexte werden nicht mitgeliefert.

Fragen, die im Katalog auf eine Abbildung verweisen, beschreiben die Abbildung
in Worten („Abbildung: …“). Buchabbildungen werden bewusst nicht mitgeliefert.

## Inhalte, Schriften und Rechte

- **Fragen** stammen aus den Übungsfragen-Katalogen der Lehrveranstaltungen
  (Hochschule Wismar), u. a. Baukonstruktion PM 10, Baukonstruktion und Ausbau
  PM 11 (WiSe 26/27). Die Rechte daran liegen bei den jeweiligen Lehrenden.
  Dieses Werkzeug dient der **persönlichen Prüfungsvorbereitung**.
- **Musterantworten** sind eigenständig formuliert und **ohne Gewähr**.
  Maßgeblich sind Vorlesung, Skript und Norm.
- **Schrift:** Die App nutzt Helvetica Neue als Systemschrift (auf Apple-Geräten
  nativ vorhanden), sonst Fallback auf Helvetica/Arial/System-Sans. Die
  kommerzielle Helvetica Neue LT Std wird bewusst **nicht** mitgeliefert.
  Es werden keine Webfonts geladen.

## Lizenz

Quellcode: MIT (siehe `LICENSE`). Für Inhalte und Schriften gelten die Hinweise
oben.
