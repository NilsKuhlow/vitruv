# Changelog

Format nach [Keep a Changelog](https://keepachangelog.com/de/1.1.0/),
Versionierung nach [SemVer](https://semver.org/lang/de/).

## [0.4.0] – 2026-12-27 (Städtebau II und Gebäudelehre II)

### Hinzugefügt
- Fach **Städtebau II** mit **153 Karten** zum Reader: je Text Kernaussage und
  Hauptthesen, Begriffe und Verständnisfragen, dazu Vergleiche zwischen Texten.
- Menüpunkt **Texte**: 26 Texte und ein Überblick als Zusammenfassung mit
  Kernaussage, Hauptthesen und Begriffen; „Diesen Text abfragen“ startet genau
  dessen Karten, aus der Karte führt ein Link zurück zur Zusammenfassung.
- Fach **Gebäudelehre II** mit **59 Karten**: Theater, Museum, Bibliothek,
  Bildung, typologieübergreifend. Fünf Fragen zu fehlenden Abbildungen sind mit
  „Annahme“ gekennzeichnet.

### Geändert
- Das leere Sammelfach „Städtebau + Gebäudelehre II“ ist in zwei Fächer geteilt.
- Service Worker Cache `vitruv-v7`, `data.js` gehört jetzt zur App-Shell.

## [0.3.1] – 2026-12-02

### Geändert
- Keine EB Garamond mehr: Musterantworten in Helvetica Neue (15 px),
  Webfonts entfernt. Garamond bleibt laut Designsystem nur sehr wichtigen,
  selbstgeschriebenen Texten vorbehalten.
- Service Worker übernimmt Updates automatisch und lädt die App-Shell am
  HTTP-Cache vorbei frisch. Cache `vitruv-v6`.

## [0.3.0] – 2026-12-02 (neue Gestaltung)

### Geändert
- Gestaltung im Stil von nilskuhlow.com statt „Quiet Precision“: links Name
  (VITRUV, Backstein) und Menü in Kleinschrift, rechts der Inhalt; mobil
  einspaltig mit Menü unter dem Namen (keine Tab-Leiste mehr).
- Eine Akzentfarbe Backstein statt Gelb, Haarlinien statt grauer Flächen,
  Fächerliste als ruhige Liste, Buttons eckig und kleingeschrieben.
- Musterantworten in EB Garamond (lokal, SIL OFL) als Leseschrift.
- App-Icon: Backstein-„V“ auf Weiß. Service Worker Cache `vitruv-v4`.

## [0.2.0] – 2026-12-02 (3. Semester)

### Hinzugefügt
- Fach **Baukonstruktion und Ausbau** (PM 11, WiSe 26/27) mit **84 Karten**:
  Treppen, Unterdecken, Böden, nichttragende und versetzbare Wände,
  Wandbeläge, Bäder und Nassräume, Türen, Fenster. Fragen mit Abbildung
  beschreiben die Abbildung in Worten. Fachaudit der Musterantworten.
- Fächer des 3. Semesters als Platzhalter: Gebäudeklimatik + Energie II,
  Baurecht, Städtebau + Gebäudelehre II.
- Semester-Gruppierung: Startseite und Statistik nach Semester gegliedert,
  „Semester lernen“, Filter „3. Sem.“/„2. Sem.“ in Prüfungsmodus und Suche.
- Datenmodell: `semester` je Fach, `window.SEMESTERS` für die Überschriften.

### Geändert
- Service Worker Cache `vitruv-v3` (neue App-Shell). Lernfortschritt bleibt
  erhalten, alte Karten-IDs unverändert.

## [0.1.0] – 2026-06-16 (Erstaufbau)

### Hinzugefügt
- Karteikarten-PWA mit Leitner-Wiederholung (5 Boxen, 0/1/3/7/14 Tage) und
  Selbsteinschätzung *Nicht gewusst / Teils / Gewusst*.
- Vier Fächer: Baustofftechnik (noch leer), Baukonstruktion (111),
  Gebäudelehre (30), Städtebau (86). **227 Karten** mit Musterantworten.
- Screens: Start, Lernen, Prüfungsmodus, Suche/Browse mit Lesezeichen,
  Statistik (Streak, Boxenverteilung, 30-Tage-Heatmap), Einstellungen,
  Impressum/Datenschutz, Erst-Start-Hinweis.
- Prüfungs-Countdown, Backup/Restore als JSON, Tastatur-Shortcuts
  (Leertaste aufdecken, 1/2/3 einschätzen, M merken).
- PWA: Manifest mit Icon-Shortcuts (Zufallsmix/Prüfung/Suche), Service Worker
  (App-Shell cache-first, `data.js` stale-while-revalidate), Offline-Betrieb.
- Gestaltung nach dem Design-System „Quiet Precision" (Helvetica Neue LT Std,
  Weiß/Near-Black, ein gelber Akzent, eckig, ohne Schatten und Emoji).
- Härtung: Boot-Validierung (doppelte IDs, Pflichtfelder, verwaiste Karten),
  localStorage-Quota-Hinweis, Cross-Tab-Sync außerhalb laufender Sessions.

### Quelle der Inhalte
- Fragen aus den Übungsfragen-Katalogen der Lehrveranstaltungen
  (Baukonstruktion PM 10, Gebäudelehre/Wohnungsbau, Städtebau I PM 05).
  Musterantworten eigenständig formuliert, ohne Gewähr.
