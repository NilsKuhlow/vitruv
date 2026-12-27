/* Vitruv — Fragendatenbank. Auto-generiert aus den Übungsfragen-Katalogen.
   Schema: { id, path, category, question, answer, source, sketch }
   PATHS: { id, name, desc, semester }, SEMESTERS: Semester-Nr. -> Label
   Musterantworten eigenständig formuliert, ohne Gewähr. */
window.SEMESTERS = {
  "2": "2. Semester · SoSe 26",
  "3": "3. Semester · WiSe 26/27"
};

window.PATHS = [
  {
    "id": "ausbau",
    "name": "Baukonstruktion und Ausbau",
    "desc": "Treppen, Ausbau, Türen, Fenster",
    "semester": 3
  },
  {
    "id": "klimatik",
    "name": "Gebäudeklimatik + Energie II",
    "desc": "Wärmeschutz, Sanierung, Anlagentechnik",
    "semester": 3
  },
  {
    "id": "baurecht",
    "name": "Baurecht",
    "desc": "BauNVO, Bauplanungsrecht",
    "semester": 3
  },
  {
    "id": "staedtebau2",
    "name": "Städtebau II",
    "desc": "Reader: 26 Texte mit Zusammenfassung und Thesen",
    "semester": 3
  },
  {
    "id": "gebaeudelehre2",
    "name": "Gebäudelehre II",
    "desc": "Theater, Museum, Bibliothek, Bildung",
    "semester": 3
  },
  {
    "id": "baustofftechnik",
    "name": "Baustofftechnik",
    "desc": "Materialkunde und Bauphysik",
    "semester": 2
  },
  {
    "id": "baukonstruktion",
    "name": "Baukonstruktion",
    "desc": "Tragwerk, Konstruktion, Detail",
    "semester": 2
  },
  {
    "id": "gebaeudelehre",
    "name": "Gebäudelehre",
    "desc": "Entwurf, Typologie, Wohnungsbau",
    "semester": 2
  },
  {
    "id": "staedtebau",
    "name": "Städtebau",
    "desc": "Stadtraum, Morphologie, Theorie",
    "semester": 2
  }
];

window.QUESTIONS = [
 {
  "id": "ba001",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Abbildung: Grundriss einer Treppe in einem rechteckigen Treppenraum. Zwei gerade Läufe liegen nebeneinander und gegenläufig, an den Enden jeweils ein Podest, in der Mitte ein schmales Treppenauge mit umlaufendem Handlauf; die Teile sind mit 1 bis 8 nummeriert. Beschreiben Sie die Treppe. Um welchen Treppentyp, bezogen auf die Geometrie, handelt es sich? Benennen Sie die einzelnen Treppenteile.",
  "answer": "Es handelt sich um eine **zweiläufige gegenläufige Treppe mit Zwischenpodest** (Halbpodest): Der erste Lauf führt bis zum Zwischenpodest, dort wendet die Laufrichtung um 180°, der zweite Lauf führt parallel zurück. In der Skizze beginnen und enden beide Läufe auf der rechten Seite (Geschosspodest), links liegt das Zwischenpodest.\nWahrscheinliche Zuordnung der Ziffern:\n- **1 Podest** (Geschoss- bzw. Zwischenpodest, rot umrandet): Fläche zum Ausruhen und Wenden, mindestens so tief wie die nutzbare Laufbreite.\n- **2 Antritt**: erste Stufe eines Laufs, in der Lauflinie mit einem Kreis markiert.\n- **3 Austritt**: letzte Stufe bzw. Ankunft am Podest, in der Lauflinie mit einer Pfeilspitze markiert.\n- **4 Trittstufe** (Auftritt a).\n- **5 Lauflinie**: gedachte Gehlinie, zeigt die Gehrichtung aufwärts.\n- **6 Treppenauge**: freier Raum zwischen den beiden Läufen.\n- **7 Setzstufe bzw. Stufenvorderkante** (Steigung s), an der Auftritt und Steigung gemessen werden.\n- **8 Handlauf / Geländer**: am Treppenauge umlaufend.\nHinweis: Die genaue Zuordnung der Ziffern mit der Skriptabbildung abgleichen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 1",
  "sketch": false
 },
 {
  "id": "ba002",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Wie ändert sich die technische Darstellung einer Treppe im Grundriss, wenn über sie ein weiteres, darüberliegendes Geschoss erschlossen wird? Welche zusätzlichen Informationen sind in einem größeren Maßstab (z. B. 1:50) darzustellen?",
  "answer": "Im Grundriss wird horizontal etwa 1,00 m über OKFF geschnitten. Führt die Treppe weiter nach oben, wird der aufwärts führende Lauf an der Schnittebene mit einer **schrägen Bruchlinie** abgeschnitten. Darunter sieht man den nach unten führenden Lauf bzw. die Stufen bis zum Podest; Teile oberhalb der Schnittebene entfallen oder werden gestrichelt angedeutet. Im obersten Geschoss erscheint die Treppe dagegen vollständig ohne Bruchlinie mit Geländer an der Deckenöffnung.\n- Die **Lauflinie** läuft durch alle Läufe, Antritt mit Kreis, Pfeil zeigt aufwärts.\n- Gegebenenfalls Kennzeichnung „auf“ und „ab“.\nZusätzlich im Maßstab 1:50:\n- Steigungsverhältnis und Stufenanzahl (z. B. 18 Stg. 17,5/28), **Stufennummerierung**.\n- Nutzbare Laufbreite, Podesttiefe, Treppenauge, Maßketten.\n- Höhenkoten (OKFF, OKRD) an Antritt, Podest und Austritt.\n- Geländer und Handläufe mit Lage, Stufenvorderkanten und Unterschneidung.\n- Konstruktion und Material (Laufplatte, Wangen, Auflager, Belag), Fugen zu Wänden.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 2",
  "sketch": false
 },
 {
  "id": "ba003",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Welche Stufenanzahl ist innerhalb eines Laufes maximal zulässig, z. B. in öffentlichen Gebäuden oder Wohngebäuden mit mehr als zwei Wohneinheiten? Was bedeutet das für einläufige Treppen, die eine große Geschosshöhe überwinden?",
  "answer": "Nach DIN 18065 sind **höchstens 18 Stufen** pro Lauf zulässig, danach ist ein **Zwischenpodest** anzuordnen. Das Podest dient dem Ausruhen und begrenzt die mögliche Sturzhöhe.\nFolgen für einläufige Treppen bei großer Geschosshöhe:\n- Ab etwa 3,15 m Geschosshöhe (18 × 17,5 cm) braucht auch eine gerade Treppe ein Zwischenpodest. Aus der einläufigen wird eine **gerade zweiläufige Treppe**.\n- Der Grundriss wird deutlich länger: Podestlänge plus zwei Läufe.\n- Alternativ wird die Treppe gewinkelt oder gegenläufig geführt, um Länge zu sparen.\n- Das Podest sollte im Gehrhythmus liegen: Podestlänge ≈ a + n × 63 cm.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 3",
  "sketch": false
 },
 {
  "id": "ba004",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Beschreiben Sie die wesentlichen Faktoren, die die Länge eines Treppenpodestes beeinflussen.",
  "answer": "Die Podestlänge ergibt sich aus Vorschriften, Gehrhythmus und Nutzung.\n- **Nutzbare Laufbreite**: Das Podest muss mindestens so tief sein wie die nutzbare Laufbreite (DIN 18065).\n- **Gehrhythmus / Schrittmaß**: Bei geraden Treppen mit Zwischenpodest sollte die Podestlänge in den Schritt passen, etwa a + n × 63 cm (z. B. 28 + 63 = 91 cm oder 28 + 2 × 63 = 154 cm), damit man nicht stolpert oder trippelt.\n- **Richtungswechsel**: Bei gegenläufigen Treppen bestimmen die beiden Laufbreiten plus Treppenauge die Podestbreite, die Tiefe muss mindestens der Laufbreite entsprechen.\n- **Türen**: Schlägt eine Tür zur Treppe hin auf, muss das Podest mindestens so tief sein wie die Tür breit ist (Landesbauordnungen). Türen dürfen nicht in den Lauf schlagen.\n- **Transport und Rettung**: Möbel, Krankentrage, Kinderwagen. Bei Barrierefreiheit Bewegungsflächen und durchlaufende Handläufe beachten.\n- **Gestaltung**: Ausblick, Aufenthalt, Belichtung.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 4",
  "sketch": false
 },
 {
  "id": "ba005",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Wodurch drücken sich Komfort und Sicherheit einer Treppe aus? Welche Regeln für die Bemessung von Auftritt und Steigung kennen Sie?",
  "answer": "Komfort und Sicherheit hängen vor allem von einem **gleichmäßigen, zum Schritt passenden Steigungsverhältnis** ab, außerdem von Laufbreite, Handläufen, rutschhemmendem Belag, gut erkennbaren Stufenkanten, guter Beleuchtung und ausreichender Durchgangshöhe. Alle Stufen eines Laufs müssen gleich hoch und gleich tief sein, schon kleine Abweichungen führen zu Stolperunfällen.\nBemessungsregeln (s = Steigung, a = Auftritt):\n- **Schrittmaßregel**: 2s + a = 59 bis 65 cm, Ideal 63 cm (mittlere Schrittlänge).\n- **Sicherheitsregel**: a + s = 46 cm.\n- **Bequemlichkeitsregel**: a − s = 12 cm.\n- Grenzwerte DIN 18065: Wohngebäude mit bis zu 2 Wohnungen s 14–20 cm, a 23–37 cm; sonstige Gebäude s 14–19 cm, a 26–37 cm.\n- Ideal nach allen Regeln: etwa 17/29.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 5",
  "sketch": false
 },
 {
  "id": "ba006",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Benennen Sie jeweils ein typisches Steigungsverhältnis im Wohnungs- und im Verwaltungsbau.",
  "answer": "- **Wohnungsbau**: etwa 17,5/28 cm (2 × 17,5 + 28 = 63). Steiler, spart Grundfläche, im Einfamilienhaus auch bis etwa 18–19 cm Steigung.\n- **Verwaltungsbau bzw. öffentliche Gebäude**: etwa 16/31 cm (2 × 16 + 31 = 63) oder 17/29 cm. Flacher und bequemer, für viele Nutzer und als Rettungsweg geeignet.\nZum Vergleich: Außentreppen und repräsentative Treppen noch flacher, etwa 14–15/33–35 cm.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 6",
  "sketch": false
 },
 {
  "id": "ba007",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Sie haben eine Geschosshöhe von 320 cm zu überwinden. Laut Treppenregel ergeben sich 19 Steigungen. Laut Richtlinie müssen Sie ein Podest einfügen, wollen aber einen geradlinigen, einläufigen Treppenlauf. Erläutern Sie zwei grundsätzlich gegensätzliche Ansätze, das Problem gestalterisch adäquat zu lösen.",
  "answer": "320 cm / 19 = 16,8 cm Steigung, Auftritt etwa 29 cm. Da mehr als 18 Stufen vorliegen, ist ein Zwischenpodest Pflicht. Die Treppe bleibt trotzdem gerade, als gerade zweiläufige Treppe in einer Flucht.\nZwei gegensätzliche Ansätze:\n- **Podest betonen**: Das Podest wird als eigenständiger Ort inszeniert, etwa als Zäsur mit Fenster oder Ausblick, als Aufweitung oder mit Materialwechsel. Die Treppe zerfällt bewusst in zwei Läufe, das Podest wird zum Aufenthalts- und Wendepunkt.\n- **Podest integrieren / verschleifen**: Das Podest wird so unauffällig wie möglich in den durchgehenden Lauf eingebunden, als langer Auftritt im Gehrhythmus (Länge = a + n × 63 cm). Unterseite, Wange und Handlauf laufen ohne Bruch durch, die Treppe wirkt weiter wie ein Lauf.\nMögliche Zahlen: 9 + 10 Steigungen, Podestlänge z. B. 29 + 63 = 92 cm oder 29 + 2 × 63 = 155 cm.\nAlternative ohne Podest: Steigungszahl auf **18** reduzieren (320 / 18 ≈ 17,8 cm, Auftritt etwa 27 cm). Das liegt noch in den Grenzwerten der DIN 18065, die Treppe bleibt ein einziger gerader Lauf, wird aber etwas steiler.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 7",
  "sketch": false
 },
 {
  "id": "ba008",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Wie groß ist laut Richtlinie die minimale Durchgangshöhe unter dem darüberliegenden Treppenlauf bzw. der Podestunterkante? Unter welchen geometrischen Annahmen wird diese gemessen?",
  "answer": "Die lichte **Durchgangshöhe muss mindestens 2,00 m** betragen (DIN 18065). In Wohngebäuden mit bis zu 2 Wohnungen und bei Nebentreppen sind Ausnahmen möglich.\nMessung:\n- **Lotrecht** von der Oberfläche der Stufe, gemessen an der **Stufenvorderkante**, bzw. von der Podestoberfläche,\n- bis zur Unterkante des darüberliegenden Bauteils (Laufplatte, Podest, Unterzug, Deckenrand),\n- über die gesamte nutzbare Laufbreite, nicht nur auf der Lauflinie.\nPraktisch kritisch sind der Deckendurchbruch am Antritt und bei Spindel- und Wendeltreppen die Stelle eine Umdrehung tiefer.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 8",
  "sketch": false
 },
 {
  "id": "ba009",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Abbildung: vier schematische Querschnitte von Treppenstufen. Oben links: Stufe zwischen zwei seitlichen Trägern; oben rechts: Stufe einseitig in eine Wand eingespannt; unten links: Stufe liegt auf zwei Trägern darunter auf; unten rechts: Stufe seitlich an einer runden Stütze (Spindel) befestigt. Benennen Sie die Treppenbauarten und erläutern Sie ihr Tragverhalten.",
  "answer": "- **Wangentreppe (eingeschobene Stufen)**: Die Stufen liegen zwischen zwei Wangen, eingenutet oder auf Konsolen. Die Stufe wirkt als Einfeldträger quer zur Laufrichtung, die Wangen tragen als schräge Biegeträger zu den Auflagern. Bei Wandwangen kann eine Wange auch durch die Wand ersetzt sein.\n- **Kragstufentreppe (eingespannte Stufen)**: Die Stufe ist einseitig in die Wand eingespannt und kragt frei aus. Das Einspannmoment muss die Wand aufnehmen, ausreichende Auflast bzw. Wanddicke ist nötig. Elegant und leicht, aber statisch und schalltechnisch anspruchsvoll.\n- **Aufgesattelte Treppe / Holmtreppe**: Die Stufen liegen oben auf zwei Holmen (bzw. Sattelwangen). Die Stufe ist ein Einfeldträger (gegebenenfalls mit kurzen Kragenden), die Holme tragen als schräge Balken.\n- **Spindeltreppe** (Stufe seitlich an einer runden Spindel bzw. Stütze befestigt): Die Stufen sind an der zentralen Spindel eingespannt (Kragarm) oder stützen sich zusätzlich außen auf eine Wand bzw. Außenwange. Die Spindel nimmt Normalkraft, Biegung und Torsion aus den Kragmomenten auf.\nWeitere Bauart: **Laufplattentreppe** (Stahlbeton, die Laufplatte spannt in Laufrichtung zwischen Podesten).",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 9",
  "sketch": true
 },
 {
  "id": "ba010",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Abbildung: drei Längsschnitte eines einläufigen Treppenlaufs zwischen einer unteren und einer oberen Decke. Links: Lauf unten auf der Decke aufgesetzt, oben stumpf gegen die Stirnseite der oberen Decke gestellt. Mitte: unten aufgesetzt, oben mit einer waagerechten Nase auf der oberen Decke aufliegend. Rechts: oben ebenfalls mit Nase aufliegend, unten greift der Lauffuß über die Kante der unteren Decke und liegt an deren Stirnseite an. Benennen Sie die Konstruktionsweisen der Auflagersysteme und erläutern Sie die Aufnahme der auftretenden Kräfte.",
  "answer": "Ein schräger Lauf wirkt als **schräger Einfeldträger**. Die lotrechten Lasten erzeugen Auflagerkräfte. Je nach Ausbildung der Auflager entstehen zusätzlich **Horizontalkräfte (Schub)** in Laufrichtung, die irgendwo aufgenommen werden müssen.\nDie drei Systeme der Skizze:\n- **Links: unten aufgesetzt, oben stumpf an die Deckenstirn angelehnt**: Oben kann die senkrechte Kontaktfläche nur eine horizontale Kraft übertragen (wie eine an die Wand gelehnte Leiter). Die gesamte Vertikallast geht unten in die Decke, dazu ein **Horizontalschub am Fußpunkt**, der über Reibung, Verdübelung bzw. Anschlag aufgenommen werden muss. Die obere Decke wird an ihrer Stirn horizontal belastet. Konstruktiv ungünstig, schwer schalltechnisch zu entkoppeln.\n- **Mitte: unten aufgesetzt, oben mit Nase aufgelegt (eingehängt)**: Beide Auflagerflächen sind waagerecht, die Lasten werden **lotrecht** eingeleitet. Statisch sauber, wenn ein Lager fest und eines verschieblich ist. Typisch für **Fertigteilläufe**, gut mit **Elastomerlagern** (Trittschalltrennung) kombinierbar. Die horizontale Lagesicherung erfolgt nur über Reibung bzw. Dorne.\n- **Rechts: oben eingehängt, unten mit Fußausklinkung gegen die Deckenkante**: Oben lotrechte Auflagerung (verschiebliches Lager), unten liegt der Lauf auf und stützt sich zusätzlich an der Stirnseite der unteren Decke ab. Der Fußpunkt wirkt als **Festlager**, das auftretende Horizontalkräfte formschlüssig in die untere Decke abgibt. Klare Trennung von Fest- und Gleitlager.\nMerksatz: Ein Lager fest, ein Lager horizontal verschieblich. Horizontalkräfte entstehen dort, wo Auflagerflächen nicht waagerecht sind oder beide Lager unverschieblich festgehalten werden.\nHinweis: Benennung der Systeme mit dem Vorlesungsskript abgleichen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 10",
  "sketch": true
 },
 {
  "id": "ba011",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Worin unterscheidet sich eine Wendeltreppe von einer Spindeltreppe hinsichtlich Konstruktion und Begehbarkeit? Was ist bei der Entwicklung der Lauflinie im Zusammenhang mit Auftritt, Steigung und Etagenhöhe hinsichtlich der Durchgangshöhe besonders zu beachten? Wie lässt sich auf die Problematik einwirken?",
  "answer": "- **Spindeltreppe**: Die Stufen sind an einer zentralen Spindel befestigt, es gibt **kein Treppenauge**. Innen geht der Auftritt gegen null, begehbar ist nur der äußere Bereich. Platzsparend, aber unbequem, Transport kaum möglich.\n- **Wendeltreppe**: Die Stufen laufen um ein **offenes Treppenauge** und liegen innen auf einer Innenwange (bzw. Ringwange). Größerer Durchmesser, auch innen nutzbarer Auftritt, deutlich bequemer.\nLauflinie und Durchgangshöhe:\n- Die Lauflinie liegt etwa in der Mitte der nutzbaren Laufbreite. Auf ihr muss der Auftritt die Schrittmaßregel erfüllen, dadurch ist die Stufenanzahl pro Umdrehung festgelegt.\n- Kritisch: Nach einer vollen Umdrehung (360°) steht man unter der eigenen Treppe. Die Höhe einer Umdrehung (Steigungen pro 360° × s) minus Stufen- bzw. Konstruktionsdicke muss **mindestens 2,00 m** ergeben.\n- Bei kleinen Durchmessern liegen viele Stufen auf 360°, die Höhe pro Umdrehung reicht dann oft nicht.\nGegenmaßnahmen:\n- Durchmesser vergrößern, also längere Lauflinie mit mehr Stufen pro Umdrehung,\n- etwas größere Steigung wählen (im zulässigen Rahmen),\n- die Treppe nicht vollständig drehen lassen (z. B. 270° statt 360°), Antritt und Austritt versetzen,\n- dünne Stufen bzw. schlanke Konstruktion, Deckenöffnung passend legen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 11",
  "sketch": false
 },
 {
  "id": "ba012",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Abbildung: Schnitt durch den Übergang eines Treppenlaufs zu einem Podest mit eingezeichneter Knicklinie der Laufuntersicht und dem Handlauf; an Lauf-Anfang und -Ende sind mit Fragezeichen Sprünge in Handlauf bzw. Untersicht markiert. Beschreiben Sie das geometrische Problem bzw. die Probleme der Treppe und machen Sie einen Vorschlag zur Verbesserung.",
  "answer": "Problem: Antritt bzw. Austritt der Läufe liegen genau an der Podestkante bzw. Knicklinie. Dadurch\n- springt der **Handlauf**: Die geneigte Handlauflinie (90 cm über Stufenvorderkante) trifft nicht auf die Höhe des Podesthandlaufs, es entsteht ein senkrechter Versatz bzw. Knick (h = 90 + (s − z));\n- treffen sich die **Laufuntersichten** von Lauf und Podest nicht in einer sauberen Knicklinie. Die Unterseite bekommt einen Absatz oder eine unschöne Verschneidung, die Plattendicke im Knickbereich (Maß d bzw. dp) wird geschwächt.\nVerbesserung:\n- **Stufen versetzen**: Die Antrittsstufe des folgenden Laufs wird gegenüber der Austrittsstufe um eine Auftrittsbreite (bzw. um das Maß v) versetzt. Handlauf und Untersicht laufen dann ohne Sprung durch und knicken in einer gemeinsamen Linie.\n- Alternativ das Podest um einen halben bis ganzen Auftritt verlängern oder den Handlauf am Podest mit einem Krümmling bzw. einer Überhöhung ausführen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 12",
  "sketch": true
 },
 {
  "id": "ba013",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Abbildung: Zweiläufige Treppe zwischen zwei Treppenhauswänden; daneben ein Längsschnitt eines Laufs, der als durchgehendes Bauteil von Podest zu Podest spannt und an beiden Enden punktuell aufliegt. Beschreiben Sie die Konstruktion in Bezug auf Spannrichtung und Bauteillänge. Welche Alternativen kennen Sie?",
  "answer": "Der Lauf ist als **Laufplatte in Laufrichtung gespannt**: ein schräges Bauteil, das von Podest zu Podest bzw. von Podest zur Decke spannt und mit seinen waagerechten Enden (Nasen) auf den Podesten aufliegt (in der Skizze rot markierte Auflagerpunkte). Die Podeste selbst sind in die Treppenhauswände eingebunden. Die Spannweite entspricht der vollen Lauflänge im Grundriss, das Bauteil ist entsprechend lang und dick und wird oft als Fertigteillauf mit elastischer Lagerung ausgeführt.\nAlternativen:\n- **Querspannung**: Die Stufen bzw. der Lauf spannen quer zwischen den Treppenhauswänden oder zwischen zwei Wangen. Sehr kurze Spannweite (Laufbreite), dünne Stufen, aber die Wände müssen tragen.\n- **Kragstufen**: einseitig in der Wand eingespannt, freie Seite zum Auge.\n- **Podeste in Querrichtung** zwischen den Treppenhauswänden gespannt, die Läufe kurz zwischen die Podeste eingehängt.\n- **Wangen- bzw. Holmtreppe**: Wangen spannen in Laufrichtung, die Stufen quer dazwischen.\n- **Faltwerk** (gefaltete Platte): Stufen als statisch wirksame Faltung.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 13",
  "sketch": false
 },
 {
  "id": "ba014",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Beschreiben Sie eine Möglichkeit, bei Treppen die Entkopplung gegen Körperschallübertragung sicherzustellen.",
  "answer": "Körperschall (Trittschall) wird über starre Verbindungen von Lauf und Podest in Wände und Decken weitergeleitet. Abhilfe ist eine **elastische Trennung aller Kontaktstellen**:\n- Lauf bzw. Podest auf **Elastomerlager** setzen (z. B. Trittschalldämmelemente wie Schöck Tronsole), sowohl an den Podestauflagern als auch am Übergang Lauf–Podest.\n- Zur Treppenhauswand eine **umlaufende Fuge** von etwa 1–2 cm, gefüllt mit Mineralwolle bzw. Fugenprofil. Keine starre Verbindung durch Putz, Fliesensockel oder Mörtel.\n- Alternativ Podeste mit schwimmendem Estrich, Läufe elastisch aufgelagert.\n- Bei Holz- und Stahltreppen elastische Zwischenlagen an den Befestigungspunkten.\nZiel: Anforderungen der **DIN 4109** an den Trittschallschutz von Treppen einhalten. Schallbrücken (Mörtelreste, Schrauben) vermeiden.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 14",
  "sketch": true
 },
 {
  "id": "ba015",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Was ist bei der Planung von Treppengeländern zu beachten, wenn mit der Anwesenheit von unbeaufsichtigten Kleinkindern zu rechnen ist?",
  "answer": "Das Geländer darf **nicht zum Klettern verleiten** und keine Öffnungen haben, durch die ein Kind hindurchfallen oder steckenbleiben kann (DIN 18065, Landesbauordnungen):\n- **Öffnungen höchstens 12 cm** in jeder Richtung (Prüfkugel bzw. -würfel 12 cm), auch zwischen Geländer und Stufe.\n- Horizontaler Abstand zwischen Geländer und Treppenlauf (Stufenvorderkante bzw. Wange) **höchstens 6 cm**.\n- **Keine leiterartigen**, horizontalen Füllstäbe oder Zwischengurte, sondern senkrechte Stäbe, geschlossene Füllungen oder Glas.\n- Mindesthöhe: in der Regel 90 cm, bei Absturzhöhen über 12 m 110 cm (Landesbauordnung beachten).\n- Ausreichende Belastbarkeit gegen Horizontallasten.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 15",
  "sketch": false
 },
 {
  "id": "ba016",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Sie kommen bei einer Wohnhaussanierung nicht umhin, die Treppe mit einer Viertelwendelung anzulegen. Worauf ist beim Verzug der Stufen zu achten? Erläutern Sie die wesentlichen Einflussfaktoren und Regeln beim Verziehen.",
  "answer": "Beim Verziehen werden die Stufen im Wendebereich keilförmig, damit man auf der Lauflinie gleichmäßig gehen kann.\nRegeln und Einflussfaktoren:\n- Auf der **Lauflinie** ist der Auftritt bei allen Stufen gleich groß, auch in der Verziehung, damit der Gehrhythmus konstant bleibt.\n- **Mindestauftritt an der Innenseite**: Nach DIN 18065 in Wohngebäuden mit bis zu 2 Wohnungen mindestens 5 cm, sonst mindestens 10 cm, gemessen an der **inneren Begrenzung der nutzbaren Laufbreite** (Innenwange bzw. Handlauf).\n- Im **Gehbereich** (Bereich um die Lauflinie) müssen die Auftritte die Grenzwerte für Steigung und Auftritt einhalten.\n- Die Verziehung auf **mehrere Stufen verteilen** und schon vor dem Wendebereich beginnen. Die Auftrittsbreite an der Innenwange nimmt dabei gleichmäßig ab. Keine einzelne „Spitzstufe“.\n- Die **Innenwange** soll stetig und ohne Knick verlaufen (Abwicklung prüfen).\n- Einflussfaktoren: Laufbreite, Lage der Lauflinie, Wangenradius bzw. Treppenauge, Steigungsverhältnis, verfügbarer Grundriss.\n- Ausreichende Laufbreite einplanen, damit der innere Bereich noch begehbar bleibt.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 16",
  "sketch": false
 },
 {
  "id": "ba017",
  "path": "ausbau",
  "category": "Treppen",
  "question": "Welche Arten des Treppenverzugs kennen Sie? Nennen Sie zwei unterschiedliche Verfahren und erläutern Sie kurz die geometrischen Grundlagen für die Konstruktion.",
  "answer": "Ziel aller Verfahren: gleicher Auftritt auf der Lauflinie, stetig abnehmender Auftritt an der Innenwange, ohne Knick in der Wangenlinie.\n- **Abwicklungsverfahren**: Die Innenwange wird in die Ebene abgewickelt (Stufenhöhen als Raster). Die Stufenkanten an der Innenwange werden so festgelegt, dass die abgewickelte Wangen-Unterlinie eine stetige Kurve ergibt. Die Teilpunkte überträgt man in den Grundriss und verbindet sie mit den gleichmäßigen Teilpunkten auf der Lauflinie.\n- **Winkel- bzw. Proportionalteilung** (Teilungs- oder Fluchtpunktmethode): Im Grundriss werden die Stufenteilungen der Innenwange über ein Hilfsdreieck bzw. proportionale Strahlen so verteilt, dass die Auftrittsbreiten an der Innenwange gleichmäßig ab- und wieder zunehmen. Die Stufenkanten laufen durch die Teilpunkte auf der Lauflinie.\n- Weitere: **Kreisbogenmethode**, bei der die Stufenkanten auf einen Kreisbogen bzw. Fluchtpunkte ausgerichtet werden.\nUnterscheidung nach Art: viertelgewendelt, halbgewendelt, am Antritt bzw. Austritt verzogen, verzogen mit Podest.",
  "source": "Baukonstruktion und Ausbau PM 11 · Treppen · Frage 17",
  "sketch": true
 },
 {
  "id": "ba018",
  "path": "ausbau",
  "category": "Unterdecken",
  "question": "Nennen Sie einen typischen Einsatzbereich von Unterdecken. Was ist in Bezug auf den Platzbedarf zu beachten?",
  "answer": "Typisch: **Büro- und Verwaltungsbau**. Der Deckenhohlraum nimmt Lüftungskanäle, Elektro- und Datenleitungen, Sprinkler und Leuchten auf. Weitere Gründe: Raumakustik, Brandschutz, Höhenausgleich, Gestaltung.\nPlatzbedarf:\n- Die **Abhängehöhe** ergibt sich aus der größten Installation (Lüftungskanäle oft 30–50 cm) plus Kreuzungen, Gefälle von Leitungen und Unterkonstruktion (etwa 5–10 cm).\n- Die **lichte Raumhöhe** muss trotzdem eingehalten werden (Arbeitsstätten je nach Raumgröße z. B. 2,50 m und mehr), deshalb Geschosshöhe größer planen.\n- Unterzüge und Installationskreuzungen früh koordinieren.",
  "source": "Baukonstruktion und Ausbau PM 11 · Unterdecken · Frage 18",
  "sketch": false
 },
 {
  "id": "ba019",
  "path": "ausbau",
  "category": "Unterdecken",
  "question": "Was ist in Bezug auf die Zugänglichkeit des Deckenhohlraums zu beachten?",
  "answer": "Installationen im Deckenhohlraum müssen **gewartet, geprüft und nachgerüstet** werden können.\n- Bei **fugenlosen Decken** (Gipsplatten) sind **Revisionsöffnungen** an allen wartungsrelevanten Stellen nötig: Brandschutzklappen, Ventile, Volumenstromregler, Abzweigdosen.\n- Bei Plattendecken (Raster, Kassetten) sind die Elemente demontierbar, der Hohlraum ist überall zugänglich.\n- Revisionsklappen bei Brandschutzanforderungen mit **gleicher Feuerwiderstandsklasse** wie die Decke.\n- Lage und Größe der Klappen gestalterisch ins Fugen- und Leuchtenraster einplanen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Unterdecken · Frage 19",
  "sketch": false
 },
 {
  "id": "ba020",
  "path": "ausbau",
  "category": "Unterdecken",
  "question": "Abbildung: Schnitt durch eine abgehängte, fugenlose Unterdecke unter einer Massivdecke: Deckendübel und Abhänger, daran ein Grundprofil, quer darunter ein Tragprofil, unten Gipsplatten mit Schrauben; Teile nummeriert. Beschreiben Sie den Standard-Aufbau und die Aufgaben der einzelnen Elemente.",
  "answer": "Aufbau von oben nach unten:\n- **Verankerung**: zugelassener Deckendübel (Metall, bei Brandschutz Pflicht) in der Rohdecke, leitet die Last in die Decke ein.\n- **Abhänger** (Nonius- oder Schnellabhänger, Draht mit Feder): verbindet Decke und Unterkonstruktion, über ihn wird die Höhe justiert.\n- **Grundprofil** (CD-Profil 60/27, Achsabstand etwa 1 m): primäre Tragebene, hängt an den Abhängern.\n- **Tragprofil** (CD 60/27, Achsabstand etwa 40–50 cm, quer darunter), mit **Kreuzverbindern** am Grundprofil befestigt: trägt die Platten und gibt das Schraubraster vor.\n- **Randprofil** (UD-Profil) an den Wänden.\n- **Beplankung**: Gipsplatten (12,5 mm) mit Schnellbauschrauben quer zu den Tragprofilen, Stöße versetzt.\n- **Verspachtelung** der Fugen und Schraubköpfe (Qualitätsstufe Q1 bis Q4), so entsteht eine fugenlose Fläche.\nIn der Skizze ist ein **Noniusabhänger** dargestellt (Ober- und Unterteil, mit Splinten gesichert, stufenweise höhenverstellbar), der am Ankerwinkel mit Deckendübel hängt. Darunter Grundprofil (längs geschnitten), Tragprofil im Querschnitt mit Kreuzverbinder und die Gipsplatte. Ziffernzuordnung mit dem Skript abgleichen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Unterdecken · Frage 20",
  "sketch": true
 },
 {
  "id": "ba021",
  "path": "ausbau",
  "category": "Unterdecken",
  "question": "Beschreiben Sie zwei Beispiele für Deckensysteme aus Plattenbekleidungen. In welchen Aspekten unterscheiden sie sich?",
  "answer": "- **Mineralfaser-Rasterdecke (Einlegedecke)**: Platten etwa 600 × 600 mm werden in sichtbare T-Schienen eingelegt. Preiswert, jede Platte herausnehmbar, akustisch wirksam, aber deutliches Rasterbild mit sichtbaren Profilen.\n- **Metall-Kassettendecke (Klemm- bzw. Einhängedecke)**: Stahl- oder Aluminiumkassetten, oft gelocht mit Akustikvlies, werden verdeckt in Klemm- oder Einhängeschienen befestigt. Hochwertige, ruhige Optik mit feinen Fugen, robust, ebenfalls demontierbar, teurer.\nWeitere: Bandrasterdecke, Holz- oder Lamellendecke, Paneeldecke.\nUnterschiede:\n- Sichtbarkeit der Unterkonstruktion und Fugenbild,\n- Revisionierbarkeit,\n- Akustik (Lochanteil, Auflage),\n- Brandschutz,\n- Feuchtebeständigkeit,\n- Kosten und Gestaltungsspielraum.",
  "source": "Baukonstruktion und Ausbau PM 11 · Unterdecken · Frage 21",
  "sketch": false
 },
 {
  "id": "ba022",
  "path": "ausbau",
  "category": "Unterdecken",
  "question": "Abbildung: Trockenbauwand, die unter einer durchlaufenden Unterdecke endet; auf der Unterdecke liegt eine Mineralwolleauflage; zwei Pfeile zeigen Schallwege von einem Raum in den anderen (1 durch die Deckenbekleidung, 2 über den Deckenhohlraum). Beschreiben Sie die Wege der Schallübertragung zwischen den Räumen. Was ist beim Anschluss einer Unterdecke an eine Trockenbauwand zu beachten? Beschreiben und bewerten Sie einen üblichen Anschluss, auch in Bezug auf Schallschutz und bauliche Flexibilität.",
  "answer": "Neben der direkten Übertragung durch die Wand gibt es **Flankenwege über die Decke**:\n- **Weg 1**: Längsleitung durch die **durchlaufende Unterdeckenbekleidung** (Platte schwingt mit).\n- **Weg 2**: Übertragung durch die Unterdecke in den **Deckenhohlraum** und über ihn hinweg in den Nachbarraum.\nFolgerung: Die Schalldämmung der Wand nützt wenig, wenn die Decke über ihr durchläuft.\nÜbliche Anschlüsse:\n- **Wand bis zur Rohdecke** geführt, die Unterdecke stößt an die Wand und wird getrennt: bester Schallschutz, aber unflexibel bei späteren Grundrissänderungen.\n- **Wand an die durchlaufende Unterdecke** angeschlossen (Wand endet unter der Unterdecke, wie in der Skizze): sehr flexibel, da die Wand versetzbar ist, aber schlechter Schallschutz. Die in der Skizze gezeigte **Mineralwolleauflage** auf der Unterdecke bedämpft den Hohlraum und mindert Weg 2 etwas, Weg 1 bleibt. Weiter verbesserbar durch ein **Absorberschott** (Mineralwolle bzw. Plattenschott) im Hohlraum oberhalb der Wand und durch Trennung der Bekleidung (Fuge über der Wand).\nBewertung: Flexibilität und Schallschutz stehen im Zielkonflikt. Bei erhöhten Anforderungen Schott und Trennung oder Wand bis zur Rohdecke.",
  "source": "Baukonstruktion und Ausbau PM 11 · Unterdecken · Frage 22",
  "sketch": true
 },
 {
  "id": "ba023",
  "path": "ausbau",
  "category": "Unterdecken",
  "question": "Welche brandschutztechnischen „Lastfälle“ für den Einsatz von Unterdecken kennen Sie? Was ist bei der Detailausbildung von Unterdecken mit Brandschutzanforderungen zu beachten?",
  "answer": "Lastfälle (Brandrichtung):\n- **Brand von unten** (aus dem Raum): Die Unterdecke schützt die darüberliegende Rohdecke (z. B. Holzbalken- oder Stahltrapezdecke) bzw. den Hohlraum. Feuerwiderstand von unten, oft im Zusammenwirken mit der Rohdecke.\n- **Brand von oben** (aus dem Deckenhohlraum, z. B. durch Kabelbrand): Die Unterdecke schützt den darunterliegenden Raum, etwa einen Flur als Rettungsweg.\n- **Brand von unten und oben**: selbstständige Unterdecke mit eigener Feuerwiderstandsklasse, unabhängig von der Rohdecke.\nDetailausbildung:\n- Nur **geprüfte Systeme** (Nachweis wie abP bzw. Zulassung) exakt nach Vorgabe ausführen.\n- Feuerschutzplatten (GKF bzw. Typ DF), häufig zweilagig, Stöße versetzt.\n- Reduzierte Abhänger- und Profilabstände, Metalldübel, keine zusätzlichen Lasten (Installationen nicht auf die Decke legen).\n- Wandanschlüsse dicht, mit nichtbrennbaren Streifen bzw. Mineralwolle.\n- Revisionsklappen, Leuchten und Lüftungsauslässe nur klassifiziert oder eingehaust, Brandschutzklappen in Lüftungsleitungen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Unterdecken · Frage 23",
  "sketch": false
 },
 {
  "id": "ba024",
  "path": "ausbau",
  "category": "Böden",
  "question": "Worauf ist hinsichtlich des Schallschutzes bei Bodenaufbau und Bodenbelägen zu achten? Welche Arten der Schallübertragung sind dabei relevant?",
  "answer": "Relevant sind:\n- **Trittschall** (Körperschall durch Gehen, Stühlerücken), der in den Raum darunter und in Nachbarräume übertragen wird.\n- **Luftschall** zwischen übereinanderliegenden Räumen.\n- **Gehschall** im Raum selbst (Klappern auf harten Belägen).\nMaßnahmen:\n- **Schwimmender Estrich** auf Trittschalldämmung (Masse-Feder-Masse-System), dazu **Randdämmstreifen** an allen Wänden und Durchdringungen.\n- **Keine Schallbrücken**: Estrich, Fliesen und Sockelleisten dürfen die Wand nicht starr berühren, elastische Fuge am Sockel, Rohre ummanteln.\n- Weichfedernde Beläge (Teppich, Linoleum auf Kork) verbessern Trittschall und Gehschall. Harte Beläge brauchen gute Trittschalldämmung bzw. Unterlage.\n- Masse der Rohdecke verbessert den Luftschallschutz. Anforderungen nach **DIN 4109**.",
  "source": "Baukonstruktion und Ausbau PM 11 · Böden · Frage 24",
  "sketch": false
 },
 {
  "id": "ba025",
  "path": "ausbau",
  "category": "Böden",
  "question": "Welche bauphysikalischen Funktionen übernimmt der Bodenbelag (3 Nennungen)? Erläutern Sie kurz, welche Materialien Sie für welchen Zweck als geeignet erachten.",
  "answer": "- **Wärmeschutz / Fußwärme**: Geringe Wärmeableitung an den Fuß sorgt für Behaglichkeit. Geeignet sind Teppich, Kork und Holz. Umgekehrt braucht eine Fußbodenheizung gut leitende Beläge (Fliese, Naturstein).\n- **Schallschutz**: Trittschall und Gehschall dämpfen. Geeignet sind Teppich, Kork, Linoleum bzw. elastische Beläge, Holz mit Dämmunterlage.\n- **Feuchteschutz / Beständigkeit**: Schutz der Konstruktion vor Wasser und Reinigung. Geeignet sind keramische Fliesen, Naturstein und Kunstharzbeschichtungen in Nassräumen und Küchen.\nWeitere Funktionen: Rutschhemmung, Abriebfestigkeit, elektrostatisches Verhalten (antistatische Beläge in EDV-Räumen), Brandverhalten, Raumklima bzw. Emissionen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Böden · Frage 25",
  "sketch": false
 },
 {
  "id": "ba026",
  "path": "ausbau",
  "category": "Böden",
  "question": "Welchen der folgenden Bodenbeläge würden Sie vorzugsweise im Wohnraum einsetzen und warum? Linoleum, PVC-Boden, Laminat.",
  "answer": "Empfehlung: **Linoleum**.\n- Aus überwiegend natürlichen Rohstoffen (Leinöl, Holz- bzw. Korkmehl, Harze, Kreide, Jutegewebe), emissionsarm, gut entsorgbar.\n- Fußwarm, elastisch, dämpft Geh- und Trittschall.\n- Strapazierfähig, langlebig, antistatisch, wirkt leicht bakteriostatisch und lässt sich auffrischen.\nZum Vergleich:\n- **PVC**: robust und günstig, aber Weichmacher und Ausgasung möglich, problematisch in der Entsorgung, wirkt künstlich.\n- **Laminat**: HDF-Träger mit bedruckter Dekorschicht. Hart und laut (Gehschall, „Klackern“), nicht renovierbar (kann nicht abgeschliffen werden), feuchteempfindlich an den Fugen, nur eine Holzimitation.",
  "source": "Baukonstruktion und Ausbau PM 11 · Böden · Frage 26",
  "sketch": false
 },
 {
  "id": "ba027",
  "path": "ausbau",
  "category": "Böden",
  "question": "Welcher der folgenden Beläge fühlt sich am deutlichsten „fußwarm“ an? Begründen Sie Ihre Auswahl. Naturstein, Dielen, Teppich.",
  "answer": "Am fußwärmsten ist **Teppich**.\nBegründung: „Fußwarm“ hängt davon ab, wie schnell der Belag dem Fuß Wärme entzieht (Wärmeableitung bzw. Wärmeeindringkoeffizient). Maßgeblich sind geringe Wärmeleitfähigkeit, geringe Dichte und geringe Wärmespeicherung an der Oberfläche.\n- **Teppich**: Viel eingeschlossene Luft in den Fasern, daher sehr geringe Wärmeleitfähigkeit. Die Oberfläche erwärmt sich sofort, der Belag fühlt sich warm an.\n- **Holzdielen**: mittlere Leitfähigkeit und Dichte, angenehm warm, aber weniger als Teppich.\n- **Naturstein**: hohe Dichte und Wärmeleitfähigkeit, leitet Wärme schnell ab und fühlt sich kalt an, auch bei gleicher Raumtemperatur.",
  "source": "Baukonstruktion und Ausbau PM 11 · Böden · Frage 27",
  "sketch": false
 },
 {
  "id": "ba028",
  "path": "ausbau",
  "category": "Böden",
  "question": "Welche prinzipiellen Konstruktions- bzw. Verlegearten für Holzböden kennen Sie? Unterscheiden Sie nach konstruktivem Aufbau und atmosphärischer Raumwirkung (3 Nennungen mit Erläuterung).",
  "answer": "- **Massivholzdielen auf Lagerhölzern** (Schwingboden): Lange, breite Dielen werden auf Lagerhölzer genagelt bzw. geschraubt, der Hohlraum ist gedämmt. Ruhige, großzügige, ursprüngliche Wirkung mit gerichteter Raumwirkung durch die Dielenrichtung. Federt, kann hohl klingen.\n- **Parkett vollflächig verklebt auf Estrich** (Stab-, Mosaik-, Tafelparkett): kleinteilige Hölzer in Mustern wie Fischgrät, Schiffsboden oder Würfel. Repräsentativ, ornamental, klassisch-urban. Fest, leiser Gehschall, mehrfach abschleifbar.\n- **Mehrschicht-Fertigparkett schwimmend verlegt** (Klick- bzw. Nut-Feder-Verbindung auf Dämmunterlage): schnell, trocken, rückbaubar. Gleichmäßige, moderne, eher neutrale Wirkung. Klingt hohler, nur begrenzt renovierbar.\nWeitere: Holzpflaster (Hirnholz, robust, werkstattartig).",
  "source": "Baukonstruktion und Ausbau PM 11 · Böden · Frage 28",
  "sketch": false
 },
 {
  "id": "ba029",
  "path": "ausbau",
  "category": "Böden",
  "question": "Welchen der folgenden Beläge würden Sie für den Einsatz auf einer Fußbodenheizung empfehlen? Begründen Sie Ihren Vorschlag. Steinzeug, Sisalteppich, Fertigparkett.",
  "answer": "Empfehlung: **Steinzeug** (keramische Fliesen bzw. Platten).\n- Hohe Wärmeleitfähigkeit und geringe Dicke ergeben einen sehr kleinen **Wärmedurchlasswiderstand**. Die Wärme gelangt schnell in den Raum, das System reagiert zügig und kommt mit niedriger Vorlauftemperatur aus (gut für die Wärmepumpe).\n- Maß- und temperaturstabil, unempfindlich gegen Austrocknung.\nDie anderen Beläge:\n- **Sisalteppich** dämmt (hoher Wärmedurchlasswiderstand) und braucht höhere Vorlauftemperaturen.\n- **Fertigparkett** ist möglich, wenn der Wärmedurchlasswiderstand des Belags (einschließlich Unterlage) höchstens 0,15 m²K/W beträgt. Vollflächig verklebt ist günstiger, bei schwimmender Verlegung dämmen Unterlage und Luftschicht zusätzlich. Holz schwindet bei Heizbetrieb, es entstehen Fugen. Oberflächentemperatur begrenzen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Böden · Frage 29",
  "sketch": false
 },
 {
  "id": "ba030",
  "path": "ausbau",
  "category": "Böden",
  "question": "Welchen Estrich würden Sie im Sanierungsfall eines denkmalgeschützten Altstadthauses aus dem 16. Jahrhundert einsetzen? Erläutern Sie Ihre Entscheidung unter Berücksichtigung der wesentlichen bauphysikalischen und konstruktiven Einflussfaktoren.",
  "answer": "Empfehlung: in den Obergeschossen auf den Holzbalkendecken ein **Trockenestrich** (Gipsfaser- bzw. Holzfaser-Estrichelemente auf Ausgleichsschüttung). Im Erdgeschoss auf Erdreich gegebenenfalls ein **Kalk- oder Lehmestrich**.\nBegründung:\n- **Lastabtrag**: Historische Holzbalkendecken sind wenig tragfähig. Trockenestrich ist leicht (etwa 20–30 kg/m² statt rund 100 kg/m² bei 45 mm Zementestrich).\n- **Feuchte**: Kein Wassereintrag in Balken und Lehmwickel, keine Trocknungszeit, keine Schimmel- bzw. Pilzgefahr.\n- **Aufbauhöhe**: geringe Höhe, wichtig wegen Türen, Schwellen und Treppen. Unebenheiten gleicht die Schüttung aus.\n- **Diffusion**: Kalk- und Lehmestriche sind diffusionsoffen und kapillaraktiv, passen zu historischem Mauerwerk und lassen Feuchte im erdberührten Bereich abwandern. Zementestrich mit Abdichtung würde die Feuchte in die Wände verlagern.\n- **Reversibilität** (Denkmalpflege): Trockenelemente lassen sich zerstörungsfrei rückbauen.\n- **Bewegungen**: Holz arbeitet, Trockenestrich toleriert kleinere Verformungen besser als starre Estriche.",
  "source": "Baukonstruktion und Ausbau PM 11 · Böden · Frage 30",
  "sketch": false
 },
 {
  "id": "ba031",
  "path": "ausbau",
  "category": "Böden",
  "question": "Abbildung: Schnitt durch einen Bodenaufbau – unten eine schraffierte Massivdecke, darüber mehrere unbeschriftete Schichten. Erläutern Sie den Bodenaufbau einschließlich tragender Betondecke mit schwimmendem Heizestrich und geeignetem Bodenbelag für den Wohnbereich eines Einfamilienhauses mit allen notwendigen Schichten und deren Dimensionen.",
  "answer": "Aufbau von oben nach unten (Beispiel):\n- **Bodenbelag**: Parkett verklebt, etwa 10–15 mm, oder Fliesen mit Kleber, etwa 10–15 mm.\n- **Heizestrich**: Zementestrich (z. B. CT-C25-F4), Rohrüberdeckung mindestens 45 mm, gesamt etwa 65–70 mm (Bauart A: Rohre im Estrich).\n- **Heizrohre** (z. B. 16–17 mm) auf einer **Noppen- bzw. Systemplatte**, die Trittschalldämmung und Rohrhalterung kombiniert.\n- **Trennlage** (PE-Folie) bzw. die Kaschierung der Systemplatte, damit der Estrich nicht in die Dämmung läuft.\n- **Trittschalldämmung** (EPS-T bzw. Mineralwolle), etwa 20–30 mm.\n- Gegebenenfalls **Wärmedämmung** bzw. **Ausgleichsschicht** (gebundene Schüttung) für Leitungen, etwa 30–60 mm. Unter Fußbodenheizungen ist auch über beheizten Räumen eine Mindestdämmung gefordert (nach DIN EN 1264 etwa R ≥ 0,75 m²K/W), über unbeheizten Räumen bzw. Erdreich deutlich mehr.\n- **Stahlbetondecke**, etwa 18–20 cm.\n- **Randdämmstreifen** (etwa 8–10 mm) an allen Wänden, Bewegungsfugen im Estrich an Türen bzw. bei großen Feldern.\nGesamtaufbau über Rohdecke etwa 12–16 cm.",
  "source": "Baukonstruktion und Ausbau PM 11 · Böden · Frage 31",
  "sketch": true
 },
 {
  "id": "ba032",
  "path": "ausbau",
  "category": "Böden",
  "question": "Welche Vorteile sprechen für den Einsatz von Systemböden? Erläutern Sie die bauphysikalische Problematik beim Einsatz versetzbarer Trennwände.",
  "answer": "Systemböden (Doppelboden auf Stützen, Hohlboden):\n- **Installationsfreiheit**: Elektro-, Daten- und gegebenenfalls Lüftungsleitungen im Hohlraum, Bodentanks an beliebiger Stelle.\n- **Flexibilität**: Arbeitsplätze und Leitungen lassen sich ohne Stemmarbeiten umbauen, Doppelboden-Platten sind überall abnehmbar.\n- Schnelle, trockene Montage, Höhenausgleich, gut nachrüstbar.\nProblematik versetzbarer Trennwände:\n- Stehen sie auf dem Systemboden, laufen **Hohlraum und Bodenplatten unter der Wand durch**. Schall gelangt über diese **Flankenwege** (Längsleitung) in den Nachbarraum, die Wand-Schalldämmung wird stark gemindert.\n- Gegenmaßnahmen: **Schallschotts** im Hohlraum unter der Wandachse, Fugen im Belag bzw. in den Platten unter der Wand.\n- Die Lasten der Wand müssen in die Bodenplatten bzw. Stützen eingeleitet werden.\n- Auch Brandschutz (Ausbreitung im Hohlraum) und Luftdichtheit beachten.",
  "source": "Baukonstruktion und Ausbau PM 11 · Böden · Frage 32",
  "sketch": false
 },
 {
  "id": "ba033",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Welche architektonischen Prinzipien für den Innenausbau kennen Sie? Nennen Sie jeweils ein Beispiel für den Aufbau von Innenwänden bzw. inneren Wandoberflächen von Außenwänden.",
  "answer": "- **Massiv / monolithisch**: Die Wand ist aus einem Material gemauert oder betoniert, die Oberfläche entsteht direkt durch Putz, Anstrich oder als Sichtfläche.\nInnenwand: Kalksandstein 11,5 cm, beidseitig Gipsputz. Außenwand innen: Kalk- oder Gipsputz direkt auf Mauerwerk.\n- **Geschichtet / Leichtbau (Trockenbau)**: Ein Tragskelett (Ständer) wird beplankt, der Hohlraum gedämmt. Jede Schicht hat eine Funktion.\nInnenwand: Metallständerwand CW 75, beidseitig zweilagig Gipsplatte, Mineralwolle. Außenwand innen: Vorsatzschale bzw. Installationsebene aus Gipsplatte auf Unterkonstruktion.\n- **Bekleidung / Verkleidung**: Eine eigene Oberfläche wird vor die Rohbauwand gesetzt (Holzpaneele, Akustikelemente, Fliesen), oft mit Unterkonstruktion und Hohlraum für Installationen.\n- **Einbauten bzw. Raum im Raum**: Möbel, Schrankwände oder Boxen bilden selbst Raum.",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 33",
  "sketch": false
 },
 {
  "id": "ba034",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Definieren Sie den Begriff „nichttragende Wand“. Welche konstruktiven Anforderungen hat eine solche Wand zu erfüllen?",
  "answer": "Eine nichttragende (innere Trenn-)Wand trägt **nur ihr Eigengewicht** und wird nicht zur Abtragung von Decken- oder Dachlasten oder zur **Aussteifung** des Gebäudes herangezogen (DIN 4103-1). Sie kann ohne Gefahr für die Standsicherheit entfernt werden.\nAnforderungen:\n- **Standsicherheit** unter Eigenlast und gegen **horizontale Stoß- und Streifenlasten** (Einbaubereich 1: geringe Menschenansammlung, 0,5 kN/m; Einbaubereich 2: große Menschenansammlung, 1,0 kN/m; jeweils in 90 cm Höhe).\n- Aufnahme von **Konsollasten** (Regale, Hängeschränke, etwa 0,4 kN/m) über geeignete Befestigung.\n- **Verformungen** der angrenzenden Decken aufnehmen: Die Wand darf keine Last erhalten, daher **gleitender Deckenanschluss**.\n- Je nach Lage Schallschutz, Brandschutz, Feuchteschutz (Nassräume) und Installationsführung.",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 34",
  "sketch": false
 },
 {
  "id": "ba035",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Nennen Sie je ein Beispiel für einen einschaligen und einen zweischaligen Wandaufbau einer Trennwand im Innenbereich. Nennen Sie je einen typischen Anwendungsbereich.",
  "answer": "- **Einschalig**: massive Wand aus einem biegesteifen Bauteil, z. B. Kalksandstein 11,5 bzw. 17,5 cm, beidseitig verputzt. Die Schalldämmung ergibt sich aus der flächenbezogenen Masse.\nAnwendung: Innenwand in der Wohnung, Wand zwischen Treppenhaus und Wohnung (mit entsprechender Masse).\n- **Zweischalig**: zwei getrennte Schalen mit gedämmtem Hohlraum, z. B. Metallständerwand (CW 75 mit beidseitig zweilagiger Gipsplatte, Mineralwolle) oder für hohe Anforderungen eine **Doppelständerwand** mit getrennten Ständerreihen.\nAnwendung: Büro- und Hoteltrennwand. Doppelständerwände als Wohnungstrennwand im Trockenbau, Kinosäle, Studios.\nPrinzip: Masse-Feder-Masse. Zwei biegeweiche Schalen mit federndem Hohlraum dämmen bei geringem Gewicht sehr gut.",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 35",
  "sketch": false
 },
 {
  "id": "ba036",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Abbildung: Isometrie einer Metallständerwand (Teile nummeriert): Bodenanschlussprofil, senkrechte Ständerprofile, Beplankung aus Platten, Fugenverspachtelung, Sockelleiste, Anschlussdichtung. Erläutern Sie den Aufbau einer Metallständerwand. Welche Funktionen haben die einzelnen Bauteile zu erfüllen?",
  "answer": "- **UW-Profile** (U-Wandprofil) an Boden und Decke, mit **Anschlussdichtung** (Dichtungsband bzw. Trennwandkitt) unterlegt und etwa alle 1 m gedübelt. Sie bilden Führung und Anschluss, die Dichtung entkoppelt und dichtet gegen Schall und Luft.\n- **CW-Ständerprofile** (C-Wandprofil) senkrecht in die UW-Profile gestellt, Achsabstand meist 62,5 cm (bzw. 41,7 cm bei einlagiger Beplankung mit Fliesen oder hohen Lasten). Sie sind das Traggerüst und nehmen die Beplankung auf. Sie werden in der Regel nicht mit den UW-Profilen verschraubt, beim gleitenden Deckenanschluss werden auch die Platten nicht in das obere UW-Profil geschraubt.\n- **Dämmung** (Mineralwolle) im Hohlraum: Schallabsorption (Hohlraumbedämpfung), Brandschutz.\n- **Beplankung**: Gipsplatten 12,5 mm, ein- oder zweilagig, mit Schnellbauschrauben an den CW-Profilen, Fugen versetzt. Sie schaffen die Fläche, Aussteifung, Masse für den Schallschutz und Brandschutz.\n- **Fugenverspachtelung** mit Bewehrungsstreifen: fugenlose, rissfreie Oberfläche (Q1 bis Q4).\n- **Sockelleiste**: Schutz der unteren Kante, Abdeckung des Bodenanschlusses.\n- In Türöffnungen UA-Aussteifungsprofile.\nWahrscheinliche Ziffern der Skizze: 1 UW-Profil, 2 CW-Profil, 3 Beplankung, 4 Sockelleiste, 5 Anschlussdichtung, 8 Fugenverspachtelung. Dämmung ist in der Skizze nicht dargestellt.",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 36",
  "sketch": true
 },
 {
  "id": "ba037",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Was bedeuten die Begriffe CW- und UW-Profil? Kennen Sie weitere im Trockenbau verwendete Profile? Wo werden diese eingesetzt?",
  "answer": "- **CW-Profil**: C-förmiges **Wandprofil**, das senkrechte Ständerprofil (Breiten 50, 75, 100, 125, 150 mm).\n- **UW-Profil**: U-förmiges **Wandprofil**, das Anschluss- bzw. Rahmenprofil an Boden, Decke und angrenzenden Wänden, in das die CW-Profile eingestellt werden.\nWeitere Profile:\n- **UA-Profil**: dickwandiges (2 mm) Aussteifungsprofil für Türöffnungen und schwere Lasten, mit Winkeln an Boden und Decke befestigt.\n- **CD-Profil**: Deckenprofil (60/27) als Grund- und Tragprofil von Unterdecken und Vorsatzschalen.\n- **UD-Profil**: Deckenrand- bzw. Anschlussprofil für CD-Profile.\n- **Hutprofil** bzw. Federschiene: Direktbefestigung bzw. schalltechnisch entkoppelte Unterkonstruktion.\n- **Kanten- bzw. Eckschutzprofile**, Abschlussprofile (L- oder U-Form), Dehnfugenprofile.",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 37",
  "sketch": false
 },
 {
  "id": "ba038",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Nennen Sie einige Eigenschaften gipsgebundener Platten im Trockenbau. Welche Typen lassen sich unterscheiden?",
  "answer": "Eigenschaften:\n- **Nichtbrennbar** (meist A2-s1,d0). Im Brandfall gibt der Gipskern Kristallwasser ab und kühlt.\n- **Feuchteregulierend**, nehmen kurzzeitig Feuchte auf und geben sie wieder ab. Nicht für dauerhafte Nässe geeignet.\n- Leicht, einfach zu schneiden und zu montieren, glatte, gut beschichtbare Oberfläche, trockene Bauweise.\n- Gute Masse für biegeweiche Schalen im Schallschutz.\nTypen (nach DIN EN 520, in Klammern alte Bezeichnung nach DIN 18180):\n- **Typ A (GKB)**: Standard-Bauplatte.\n- **Typ H (GKBI)**: imprägniert, reduzierte Wasseraufnahme, für häusliche Bäder.\n- **Typ F bzw. DF (GKF)**: Feuerschutzplatte mit glasfaserverstärktem Kern.\n- **Typ DFH2 (GKFI)**: Feuerschutz und imprägniert.\n- **Typ I bzw. R**: erhöhte Oberflächenhärte bzw. Festigkeit. Lochplatten für die Akustik.\n- Außerdem **Gipsfaserplatten** (nach DIN EN 15283-2, homogen, sehr fest, auch als Trockenestrich).",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 38",
  "sketch": false
 },
 {
  "id": "ba039",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Bewerten Sie die bauphysikalischen Eigenschaften einer Trockenbauwand im Vergleich zu denen einer massiven Trennwand. Nennen Sie je einen typischen Einsatzbereich.",
  "answer": "**Trockenbauwand**:\n- **Schall**: Durch das Masse-Feder-Masse-Prinzip trotz geringer Masse sehr gute Luftschalldämmung (R_w etwa 45–65 dB). Empfindlich gegen Undichtheiten und Flankenwege.\n- **Wärme**: Kaum Speichermasse, Räume reagieren schneller auf Temperaturschwankungen und Überhitzung.\n- **Feuchte**: Gipsplatten vertragen keine Dauernässe, im Bad imprägnierte Platten und Abdichtung.\n- **Brand**: Mit geeigneten Platten hohe Feuerwiderstände möglich (F30 bis F90).\n- Leicht (wenig Deckenlast), schnell, trocken, Installationen im Hohlraum, rückbaubar. Weniger robust bei Stoß und schweren Konsollasten.\n**Massive Wand**:\n- Schalldämmung über die Masse (Massegesetz), robust, hohe Wärmespeicherfähigkeit, unempfindlich gegen Feuchte und Stöße.\n- Schwer, Nassbau mit Trocknungszeit, Schlitze für Installationen nötig, unflexibel.\nEinsatz: Trockenbau für Büro- und Verwaltungsbau mit flexiblen Grundrissen, massive Wand für Wohnungstrennwände und Treppenhäuser im Wohnungsbau.",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 39",
  "sketch": false
 },
 {
  "id": "ba040",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Welche Faktoren haben Einfluss auf das Schalldämmmaß einer Trockenbauwand?",
  "answer": "- **Masse der Beplankung**: Mehr bzw. schwerere Lagen (zweilagig, Gipsfaser, Schallschutzplatten) verbessern die Dämmung.\n- **Biegeweichheit** der Schalen: Dünne, biegeweiche Platten verschieben die Koinzidenzgrenzfrequenz nach oben. Mehrere dünne Lagen sind besser als eine dicke.\n- **Schalenabstand** (Profilbreite): Ein größerer Hohlraum senkt die Resonanzfrequenz des Masse-Feder-Masse-Systems.\n- **Hohlraumdämmung** (Mineralwolle) dämpft Hohlraumresonanzen.\n- **Kopplung der Schalen**: Einfachständer koppeln beide Seiten. Doppelständerwände mit getrennten Ständerreihen oder Federschienen entkoppeln. Metallständer (C-Profil) sind weicher als Holzständer.\n- **Achsabstand der Ständer** und Schraubabstände.\n- **Dichtheit** und Anschlüsse: Fugen, Steckdosen gegenüberliegend, Anschlussdichtungen.\n- **Flankenübertragung** über Boden, Decke, Fassade und angrenzende Wände.",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 40",
  "sketch": false
 },
 {
  "id": "ba041",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Abbildung: Schnitt durch den Fußpunkt einer Metallständerwand, deren UW-Profil auf einem Estrich steht und durch diesen in die Rohdecke gedübelt ist; zwischen Estrich und Rohdecke ist keine Dämmschicht erkennbar. Interpretieren Sie den Anschluss, auch hinsichtlich des Schallschutzes. Handelt es sich um einen auf einer Geschossdecke üblichen Bodenaufbau? Was ist dort zu beachten und welche Konsequenzen ergeben sich für den Anschluss Boden/Wand?",
  "answer": "Die Wand steht mit gedichtetem UW-Profil auf einem **Estrich ohne Dämmschicht**, also einem **Verbundestrich** direkt auf der Rohdecke. Das ist schalltechnisch unproblematisch, weil kein schwimmender Estrich unter der Wand durchläuft. So ein Aufbau findet sich aber eher auf Bodenplatten, in Kellern oder Nebenräumen.\nAuf einer **Geschossdecke** ist dagegen ein **schwimmender Estrich** auf Trittschalldämmung üblich. Dort gilt:\n- Steht die Wand auf einem durchlaufenden schwimmenden Estrich, überträgt der Estrich als **Flankenweg** Schall in den Nachbarraum (Längsleitung), die Wand verliert deutlich an Schalldämmung.\n- Durchdübeln durch den schwimmenden Estrich schafft zudem **Schallbrücken** zur Rohdecke.\nKonsequenz:\n- Die Wand bei Schallschutzanforderungen **auf die Rohdecke stellen** und den Estrich beidseitig mit Randdämmstreifen anarbeiten,\n- oder den Estrich unter der Wand mit einer **Trennfuge** unterbrechen.\n- Auf durchlaufendem Estrich nur bei geringen Anforderungen und wenn spätere Flexibilität gewünscht ist.",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 41",
  "sketch": true
 },
 {
  "id": "ba042",
  "path": "ausbau",
  "category": "Nichttragende Wände",
  "question": "Abbildung: Horizontalschnitt (zwei zusammengesetzte Details): Eine einfache, zweilagig beplankte Ständerwand schließt links mit gedübeltem CW-Profil und Anschlussdichtung an eine Massivwand an; rechts stößt sie an eine dickere Doppelständerwand (zwei getrennte CW-Reihen, zweilagig beplankt), deren Beplankung im Anschlussbereich durchläuft und deren Stirnseite umschließt. Interpretieren Sie den Anschluss. Bei welchen baulichen Rahmenbedingungen findet er Anwendung und warum?",
  "answer": "Links: **Wandanschluss an Massivwand** über ein gedübeltes CW-Profil mit Anschlussdichtung (Dichtungsband bzw. Mineralwollestreifen), Beplankung stumpf mit Trennstreifen bzw. Fuge angearbeitet. Standardanschluss: gedichtet, ohne starre Verbindung der Platten mit dem Putz.\nRechts: **Anschluss an eine Doppelständerwand**. Die zweilagige Beplankung der Doppelständerwand läuft im Anschlussbereich **ungestört durch**. Die anschließende Wand wird mit ihrem End-CW-Profil durch diese Beplankung nur in **eine** Ständerreihe geschraubt, mit Dichtung und Trennfuge. Die beiden Ständerreihen der Doppelständerwand bleiben getrennt, die Fuge zwischen ihnen wird nicht überbrückt.\nAnwendung und Grund:\n- Bei **hohen Schallschutzanforderungen** (Wohnungs- bzw. Hoteltrennwand, Doppelständerwand): Die Wirkung der Doppelständerwand beruht auf der Entkopplung beider Schalen. Würde die anschließende Wand beide Ständerreihen verbinden oder die Beplankung unterbrechen, entstünde eine **Schallbrücke** bzw. ein Flankenweg.\n- Bei **Brandschutzanforderungen**: Die Trennwand mit Feuerwiderstand bleibt mit ihrer Beplankung geschlossen, die nichttragende Wand wird nur angeschlossen.\n- Allgemein gilt: Die höherwertige Wand wird durchgeführt, die untergeordnete Wand stößt stumpf und gedichtet an.\nHinweis: Mit der genauen Skriptabbildung abgleichen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Nichttragende Wände · Frage 42",
  "sketch": true
 },
 {
  "id": "ba043",
  "path": "ausbau",
  "category": "Versetzbare Wände",
  "question": "Nennen Sie jeweils drei Vor- bzw. Nachteile versetzbarer Trennwände und erläutern Sie diese.",
  "answer": "Vorteile:\n- **Flexibilität**: Grundrisse lassen sich ohne Abriss und Bauschutt an neue Nutzungen anpassen (Büro, Verwaltung).\n- **Wiederverwendbarkeit / Nachhaltigkeit**: Die Elemente werden demontiert und an anderer Stelle wieder eingesetzt, sie sind als Inventar abschreibbar.\n- **Schnelle, saubere Montage** mit fertigen Oberflächen, integrierbar sind Türen, Verglasungen, Schränke und Installationen.\nNachteile:\n- **Hohe Anschaffungskosten** gegenüber Trockenbau.\n- **Begrenzter Schallschutz**: Fugen, Dichtungen und Flankenwege über durchlaufende Decken und Böden (Unterdecke, Systemboden) mindern die Dämmung, Schotts sind nötig.\n- **Systemgebundenheit**: Raster, Elementmaße und Anschlüsse sind festgelegt, Ersatzteile kommen nur vom Hersteller. Brandschutz eingeschränkt, Oberflächen weniger individuell.",
  "source": "Baukonstruktion und Ausbau PM 11 · Versetzbare Wände · Frage 43",
  "sketch": false
 },
 {
  "id": "ba044",
  "path": "ausbau",
  "category": "Versetzbare Wände",
  "question": "Abbildung: Isometrie und drei Vertikalschnitte eines Systemwand-Elements (etwa 100 mm dick): senkrechte gelochte Stahlprofile mit Einhängeschlitzen, unten eine Stellspindel als Höhenausgleich, eingehängte Wandschalen mit Dämmung; Schnitte durch Deckenanschluss, waagerechte Plattenfuge mit Fugenprofil und Bodenanschluss. Erläutern Sie den Begriff „umsetzbare Wände“ und erklären Sie anhand der Skizze den konstruktiven Aufbau.",
  "answer": "**Umsetzbare Wände** sind Trennwände aus vorgefertigten Elementen, die **ohne Zerstörung demontiert** und an anderer Stelle **wieder aufgebaut** werden können. Das geschieht mit Werkzeug durch eine Fachfirma, also nicht im täglichen Betrieb wie bei beweglichen Wänden.\nAufbau (Beispiel Systemwand, etwa 100 mm):\n- **Tragprofile**: senkrechte Stahl-Ständerprofile mit Lochung bzw. Einhängeschlitzen.\n- **Höhenausgleich** am Boden (Stellfüße bzw. Gewindespindeln) und **Deckenanschluss** mit federndem bzw. teleskopierbarem Profil und Dichtung. Die Wand wird zwischen Boden und Decke verspannt.\n- **Wandschalen** (Spanplatte, Gipsplatte, Stahlblech oder Glas) werden mit Klammern in die Profile **eingehängt** und sind einzeln abnehmbar, z. B. für Installationen.\n- **Dämmung** (Mineralwolle) im Hohlraum für den Schallschutz.\n- **Fugen** zwischen den Schalen (in der Skizze waagerechte Fuge etwa 18 mm mit eingeschobenem Fugenprofil) und zwischen den Elementen mit Dichtprofilen. Rastermaß systemabhängig, z. B. 1250 mm, Wandanschlüsse mit Ausgleichsprofilen.\n- Die Vertikalschnitte zeigen oben und unten **Toleranzbereiche** (Verstellmaß ±) zum Ausgleich von Decken- und Bodenunebenheiten.",
  "source": "Baukonstruktion und Ausbau PM 11 · Versetzbare Wände · Frage 44",
  "sketch": false
 },
 {
  "id": "ba045",
  "path": "ausbau",
  "category": "Versetzbare Wände",
  "question": "Welche grundsätzlich unterschiedlichen Bauarten beweglicher Wände kennen Sie? Wie schätzen Sie deren Handhabung und bauphysikalische Qualitäten ein?",
  "answer": "- **Schiebewände** (Einzelelemente, an einer Deckenlaufschiene hängend, in eine Parkposition verschiebbar): manuell oder elektrisch einfach zu bedienen. Mit **ausfahrbaren Dichtleisten** oben und unten erreichen sie gute Schalldämmung (R_w bis etwa 55 dB). Schwer, die Deckenlast muss aufgenommen werden.\n- **Faltwände** (gelenkig verbundene Elemente, die sich zusammenfalten): schnell zu öffnen, viele Gelenkfugen, deshalb mittlerer Schallschutz.\n- **Harmonika- bzw. Falttüren** (leichte Lamellen, Kunstleder bzw. Textil): sehr einfach, aber kaum Schall- und Wärmeschutz, nur Sichtschutz.\n- **Vertikal versenkbare bzw. hochfahrbare Wände** (in Boden bzw. Decke): komfortabel, aufwendig und teuer.\n- **Mobile Stellwände**: nur Sicht- und Akustikgliederung.\nGrundsatz: Je weniger Fugen und je besser die Dichtung (Andruck), desto besser der Schallschutz. Flankenwege über Decke und Boden bleiben entscheidend.",
  "source": "Baukonstruktion und Ausbau PM 11 · Versetzbare Wände · Frage 45",
  "sketch": false
 },
 {
  "id": "ba046",
  "path": "ausbau",
  "category": "Versetzbare Wände",
  "question": "Abbildung: Horizontalschnitt durch eine bewegliche Elementwand (Schiebewandsystem, Hüppe Variflex): a) Anfangselement am Anschluss an die linke Massivwand, b) Elementstöße mit ineinandergreifenden, keilförmigen Koppelprofilen, Stahlrahmen, Beplankung und Dämmung, c) Teleskop- bzw. Ausgleichselement am Anschluss an die rechte Wand (Verstellbereich etwa 3–40 mm). Erläutern Sie den konstruktiven Aufbau des Schiebewandsystems mit Koppelungen und Wandanschluss.",
  "answer": "- **Element**: Stahl- bzw. Aluminiumrahmen, beidseitig beplankt (Holzwerkstoff, Gips, Stoff), Hohlraum mit Mineralwolle bzw. Schwerfolie gedämmt. Die Elemente hängen an Laufwerken in einer **Deckenlaufschiene**, eine Bodenschiene ist meist nicht nötig.\n- **Koppelungen (b)**: Die vertikalen Stoßprofile benachbarter Elemente greifen formschlüssig ineinander (V- bzw. keilförmige Profile, Nut und Feder) und haben Dichtungen. So entsteht eine zusammenhängende Wand mit dichten Fugen, die Elemente richten sich gegenseitig aus.\n- **Ausfahrbare Dichtleisten** oben und unten werden nach dem Positionieren per Kurbel bzw. Mechanik gegen Decke und Boden gepresst. Das fixiert das Element und dichtet ab.\n- **Wandanschluss (a)**: Das Anfangselement schließt mit gleichem Koppelprofil an ein festes, an der Wand befestigtes Anschlussprofil an, gedämmt und gedichtet.\n- **Ausgleichselement (c)**: Das letzte Element hat ein **Teleskopteil**, das gegen den gegenüberliegenden Wandanschluss ausgefahren wird. Es gleicht Maßtoleranzen aus und presst die Wand in Längsrichtung zusammen. Dichtung gegen Schall.\n- In geöffnetem Zustand werden die Elemente in einer **Parknische** gestapelt.",
  "source": "Baukonstruktion und Ausbau PM 11 · Versetzbare Wände · Frage 46",
  "sketch": false
 },
 {
  "id": "ba047",
  "path": "ausbau",
  "category": "Wandbeläge",
  "question": "Welche bauphysikalischen Anforderungen stellen Sie an eine Wandbeschichtung im historischen Altbau? Welche Materialien halten Sie für geeignet und warum?",
  "answer": "Anforderungen:\n- **Diffusionsoffen** und **kapillaraktiv**: Feuchte aus dem Mauerwerk bzw. Raum muss wandern und abtrocknen können. Dichte Schichten führen zu Feuchtestau, Abplatzungen und Schimmel.\n- **Sorptionsfähig**: Raumluftfeuchte puffern.\n- **Verträglich** mit dem historischen Untergrund (Kalk, Lehm), nicht härter als dieser.\n- Möglichst **alkalisch** (schimmelhemmend), **reversibel**, schadstofffrei.\nGeeignete Materialien:\n- **Kalkputz und Kalkfarbe**: diffusionsoffen, alkalisch, historisch passend.\n- **Lehmputz und Lehmfarbe**: sehr gute Feuchtepufferung, auf Lehmuntergründen ideal.\n- **Silikatfarbe** (Kaliwasserglas): verkieselt mit mineralischem Untergrund, sehr diffusionsoffen.\nUngeeignet: Dispersionsfarben, Kunstharzputze, Zementputze auf weichem Altputz.",
  "source": "Baukonstruktion und Ausbau PM 11 · Wandbeläge · Frage 47",
  "sketch": false
 },
 {
  "id": "ba048",
  "path": "ausbau",
  "category": "Wandbeläge",
  "question": "Erläutern Sie den Wandaufbau einer Außenwand mit raumseitiger Wandbekleidung aus Holzwerkstoffen.",
  "answer": "Aufbau von außen nach innen (Beispiel Bestandswand mit Innenbekleidung):\n- **Außenwand** (Mauerwerk bzw. Beton, gegebenenfalls außen gedämmt).\n- **Unterkonstruktion**: Lattung bzw. Ständer, auf die Wand gedübelt, Höhenausgleich.\n- Bei Innendämmung: **Dämmung** zwischen der Unterkonstruktion und raumseitig eine **Dampfbremse** (bevorzugt feuchtevariabel), luftdicht an alle Anschlüsse angeschlossen.\n- **Installationsebene** (Lattung mit Hohlraum für Leitungen), damit die Dampfbremse nicht durchdrungen wird.\n- **Holzwerkstoff-Bekleidung**: Mehrschicht- bzw. Furnierplatten oder Paneele, sichtbar oder verdeckt befestigt. **Fugen** für das Quellen und Schwinden einplanen, Abstand zu Boden und Decke.\nZu beachten:\n- Holzwerkstoffe arbeiten bei Feuchtewechsel, daher Akklimatisierung.\n- Brandverhalten (normal entflammbar, in Rettungswegen nicht zulässig).\n- Gegebenenfalls Hinterlüftung bzw. Akustikwirkung durch Lochung.\n- Keine Tauwassergefahr hinter der Bekleidung (feuchtetechnischer Nachweis).",
  "source": "Baukonstruktion und Ausbau PM 11 · Wandbeläge · Frage 48",
  "sketch": true
 },
 {
  "id": "ba049",
  "path": "ausbau",
  "category": "Wandbeläge",
  "question": "Welche Materialien eignen sich für eine akustisch wirksame Wandbekleidung zur Reduzierung des Nachhalls? Begründen Sie Ihre Aussage.",
  "answer": "Geeignet sind **schallabsorbierende** Materialien:\n- **Poröse Absorber**: Mineralwolle bzw. Melaminharzschaum hinter gelochten oder geschlitzten Platten (Gips, Holz, Metall), Textilbespannungen, Akustikputz, Holzwolle-Leichtbauplatten, Filz.\nWirkung: Schall dringt in die offenporige Struktur, die Luftteilchen reiben an den Fasern, die Schallenergie wird in Wärme umgewandelt. Besonders wirksam bei **mittleren und hohen Frequenzen**, mehr Dicke bzw. Wandabstand verbessert tiefere Frequenzen.\n- **Resonanzabsorber**: Plattenschwinger (schwingende Platte vor Luftpolster) bzw. Lochplatten-Resonatoren. Wirksam bei **tiefen Frequenzen**.\nBegründung: Glatte, harte Oberflächen (Beton, Glas, Putz) reflektieren fast den ganzen Schall und verlängern den Nachhall. Absorber verkürzen die Nachhallzeit (Sabine-Formel: T ≈ 0,163 · V/A).",
  "source": "Baukonstruktion und Ausbau PM 11 · Wandbeläge · Frage 49",
  "sketch": false
 },
 {
  "id": "ba050",
  "path": "ausbau",
  "category": "Wandbeläge",
  "question": "Worauf ist bei der Ausführung von Sichtbetonwänden hinsichtlich Oberflächenqualität und Integration haustechnischer Installationen besonders zu achten?",
  "answer": "Oberflächenqualität:\n- **Sichtbetonklasse** festlegen (SB1 bis SB4 nach DBV-Merkblatt) und eine **Musterfläche** vereinbaren.\n- **Schalungsplanung**: Schalhaut (glatt, brettrau, saugend), Elementstöße, **Fugenbild** und Lage der **Ankerlöcher** (Konen) als gestalterisches Raster.\n- Gleichmäßige **Betonrezeptur** (Zement, Gesteinskörnung, gleiches Werk), sorgfältiges Verdichten, Trennmittel, Nachbehandlung. Kantenschutz, Abstandhalter, Betondeckung.\n- Schutz der fertigen Flächen während der Bauzeit.\nInstallationen:\n- Nachträgliche Schlitze und Bohrungen sind kaum möglich bzw. sichtbar. Deshalb müssen **Leerrohre, Dosen, Einbauteile und Aussparungen** vor dem Betonieren exakt geplant und eingelegt werden (Elektro-, Sanitär- und Lüftungsplanung frühzeitig abschließen).\n- Lage im Fugen- bzw. Ankerraster abstimmen, Einbauteile gegen Verschieben sichern.",
  "source": "Baukonstruktion und Ausbau PM 11 · Wandbeläge · Frage 50",
  "sketch": false
 },
 {
  "id": "ba051",
  "path": "ausbau",
  "category": "Wandbeläge",
  "question": "Welche mechanischen Möglichkeiten kennen Sie, um Betonoberflächen zu veredeln? Beschreiben Sie kurz die Ausführung und die Oberflächenerscheinung.",
  "answer": "- **Stocken**: Bearbeitung mit dem Stockhammer (Pyramidenzähne). Raue, gleichmäßig körnige Oberfläche, die Zementhaut wird entfernt und das Korn angeschlagen.\n- **Spitzen**: mit dem Spitzeisen bzw. Meißel. Grobe, unregelmäßige Oberfläche mit tiefen Vertiefungen.\n- **Scharrieren**: mit dem Scharriereisen. Parallele Rillen bzw. Riefen, handwerklich-gerichtete Struktur.\n- **Sandstrahlen**: Strahlgut wird mit Druckluft aufgebracht. Matte, je nach Intensität fein bis grob aufgeraute Fläche, die Gesteinskörnung tritt hervor.\n- **Schleifen und Polieren**: mit Schleifscheiben. Glatte bis glänzende Fläche, die Gesteinskörnung wird angeschnitten und sichtbar (terrazzoartig).\n- Weitere: Flammstrahlen (eher bei Naturstein bzw. Betonwerkstein), Bossieren bzw. Spalten.\n(Nicht mechanisch, aber verwandt: Auswaschen bzw. Waschbeton, Säuern.)",
  "source": "Baukonstruktion und Ausbau PM 11 · Wandbeläge · Frage 51",
  "sketch": false
 },
 {
  "id": "ba052",
  "path": "ausbau",
  "category": "Wandbeläge",
  "question": "Worauf ist beim Einsatz von Sichtmauerwerk, gerade im Bereich von Wandöffnungen, besonders zu achten? Welche Bauteilanschlüsse erfordern bei der Planung des Fugenbildes besondere Beachtung?",
  "answer": "Öffnungen:\n- **Maßordnung**: Öffnungsbreiten, Pfeiler und Wandlängen im Steinraster bzw. Kopfmaß (Achtelmeter-Raster) planen, damit keine kleinen Passstücke bzw. Schnittsteine entstehen. Öffnungsmaß = n × Kopfmaß + Fuge.\n- **Stürze**: Abfangung sichtbar gestalten (Rollschicht, scheitrechter Bogen, Bogen, Fertigteilsturz) oder verdeckt (Stahlwinkel bzw. Konsolanker).\n- **Leibung und Brüstung**: Rollschicht bzw. Sohlbank mit Gefälle und Tropfkante, Anschlag für Fenster, Wasserabführung.\n- Gleiche Schichthöhen auf beiden Seiten der Öffnung, ein durchlaufender Verband.\nKritische Anschlüsse für das Fugenbild:\n- **Ecken** (Verband, Eckausbildung), **Fenster- und Türanschlüsse**, **Deckenauflager bzw. Ringanker** und Konsolanker.\n- **Dehnfugen** (bei Verblendschalen je nach Steinart etwa alle 6–12 m und in Eckbereichen), Sockel, Attika bzw. Traufe.\n- Anschlüsse an andere Materialien.",
  "source": "Baukonstruktion und Ausbau PM 11 · Wandbeläge · Frage 52",
  "sketch": false
 },
 {
  "id": "ba053",
  "path": "ausbau",
  "category": "Wandbeläge",
  "question": "Wie bewerten Sie die bauphysikalischen Eigenschaften von mit üblicher Wandfarbe gestrichener Raufasertapete, Glasfasertapete und textilen Wandbespannungen im Vergleich? Begründen Sie Ihre Annahme.",
  "answer": "- **Raufaser mit Dispersionsfarbe**: Papier ist sorptionsfähig, aber die **Dispersionsfarbe** bildet einen Film, der mit jedem Anstrich dichter wird. Mäßig diffusionsoffen, geringe Feuchtepufferung, gut überstreichbar, kaschiert Unebenheiten.\n- **Glasfasertapete** (gestrichen): sehr robust, reißfest, **rissüberbrückend**, schwer entflammbar, abwaschbar. Das Glasgewebe selbst nimmt keine Feuchte auf, die Diffusion hängt vom Anstrich ab, eher gering. Sinnvoll in stark beanspruchten Räumen (Flure, öffentliche Bauten).\n- **Textile Wandbespannung**: offenporig, daher **diffusionsoffen** und **schallabsorbierend** (verkürzt den Nachhall), angenehme Haptik. Brennbar, staub- und geruchsempfindlich, schwer zu reinigen.\nBegründung: Entscheidend sind Porosität und Beschichtung. Filmbildende Farben verringern Sorption und Diffusion, offene Fasern erhöhen Absorption und Diffusion.",
  "source": "Baukonstruktion und Ausbau PM 11 · Wandbeläge · Frage 53",
  "sketch": false
 },
 {
  "id": "ba054",
  "path": "ausbau",
  "category": "Wandbeläge",
  "question": "Welche bauphysikalischen Eigenschaften und welchen Einsatzzweck sprechen Sie folgenden Wandputzen zu? Gipsputz, Lehmputz, Silikonharzputz.",
  "answer": "- **Gipsputz**: Innenputz, sehr glatte, schnell zu verarbeitende Oberfläche, nimmt kurzzeitig Feuchte auf und gibt sie ab, nicht dauerhaft feuchtebeständig, nicht für außen. Etwa pH-neutral (pH etwa 7), also nicht alkalisch und damit nicht schimmelhemmend wie Kalkputz.\nEinsatz: Wohn- und Büroräume, häusliche Bäder nur außerhalb der Spritzwasserzone bzw. unter Abdichtung.\n- **Lehmputz**: hoch sorptionsfähig und damit hervorragender **Feuchtepuffer**, diffusionsoffen, bindet Gerüche, angenehmes Raumklima, reversibel. Nicht wasserfest, mechanisch weicher.\nEinsatz: Wohn- und Schlafräume, Altbau- bzw. Fachwerksanierung, Holzbau.\n- **Silikonharzputz**: **wasserabweisend** (hydrophob) und trotzdem diffusionsoffen, witterungsbeständig, verschmutzungsarm, elastisch.\nEinsatz: **außen**, z. B. als Oberputz auf WDVS bzw. Fassaden.",
  "source": "Baukonstruktion und Ausbau PM 11 · Wandbeläge · Frage 54",
  "sketch": false
 },
 {
  "id": "ba055",
  "path": "ausbau",
  "category": "Bäder und Nassräume",
  "question": "Nennen Sie je ein Beispiel für eine mäßige und eine hohe Spritzwasserbeanspruchung gemäß aktueller Normung.",
  "answer": "Nach **DIN 18534-1** (Abdichtung von Innenräumen) gelten folgende Wassereinwirkungsklassen:\n- **W0-I (gering)**: z. B. Wandflächen über Waschbecken in Bädern, Bodenflächen ohne Ablauf mit seltener Wassereinwirkung (Gäste-WC).\n- **W1-I (mäßig)**: z. B. **Wandflächen über Badewannen und in Duschen** in häuslichen Bädern, Bodenflächen im häuslichen Bad **ohne Ablauf** sowie Bodenflächen mit Ablauf ohne intensive Wassereinwirkung aus dem Duschbereich.\n- **W2-I (hoch)**: z. B. **Bodenflächen in Räumen mit bodengleichen Duschen**, Bodenflächen mit Abläufen bzw. Rinnen, sowie Wandflächen von Duschen in Sport- bzw. Gewerbestätten.\n- **W3-I (sehr hoch)**: z. B. Umgänge von Schwimmbecken, Duschanlagen in Sportstätten, gewerbliche Küchen bzw. Großküchen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Bäder und Nassräume · Frage 55",
  "sketch": false
 },
 {
  "id": "ba056",
  "path": "ausbau",
  "category": "Bäder und Nassräume",
  "question": "Abbildung (DIN 18534-1, Anhang A): zwei häusliche Bäder in Isometrie mit grau hervorgehobenen Flächen – links Badewanne mit Duschabtrennung, Boden hell; rechts bodengleiche Dusche bzw. Wanne, die gesamte Bodenfläche dunkelgrau. Interpretieren Sie die Skizzen und erläutern Sie die Bedeutung der grau hervorgehobenen Flächen. Worin bestehen die Unterschiede?",
  "answer": "Die grauen Flächen kennzeichnen Bereiche, die einer **höheren Wassereinwirkungsklasse** zugeordnet und entsprechend **abzudichten** sind (hellgrau etwa W1-I, dunkelgrau W2-I; Legende der Norm im Skript prüfen). Weiße Flächen sind W0-I bzw. ohne besondere Anforderung.\n- **Links**: Badewanne mit Duschabtrennung, der Boden hat **keinen Ablauf**. Wasser bleibt weitgehend im Wannenbereich. Die Wandflächen an Wanne bzw. Dusche gelten als W1-I (mäßig), die Bodenfläche ist ebenfalls höchstens W1-I.\n- **Rechts**: **bodengleiche Dusche** mit Bodenablauf. Wasser kann sich auf dem Boden verteilen, deshalb wird die **gesamte Bodenfläche** (dunkelgrau) der Klasse **W2-I (hoch)** zugeordnet und vollflächig abgedichtet, mit Gefälle zum Ablauf. Die Duschwände bleiben in W1-I.\nUnterschied: Der Bodenablauf bzw. die bodengleiche Dusche macht den ganzen Bodenbereich zur höher beanspruchten Fläche. Das bestimmt Abdichtung, Gefälle, Untergrund (z. B. keine Gipsbaustoffe in W2-I-Bodenflächen) und Anschlüsse.",
  "source": "Baukonstruktion und Ausbau PM 11 · Bäder und Nassräume · Frage 56",
  "sketch": false
 },
 {
  "id": "ba057",
  "path": "ausbau",
  "category": "Bäder und Nassräume",
  "question": "Nennen Sie einige Anforderungen an einen baulichen Untergrund (Boden/Wand), auf den eine Flächenabdichtung aufgebracht werden soll.",
  "answer": "- **Tragfähig** und fest, keine losen Teile, keine Sinter- bzw. Trennschichten.\n- **Eben** (Ebenheitstoleranzen nach DIN 18202), ohne Grate, Nester und Kiesnester.\n- **Trocken**: Restfeuchte z. B. Zementestrich höchstens 2,0 CM-%, Calciumsulfatestrich höchstens 0,5 CM-% (beheizt höchstens 0,3 CM-%).\n- **Sauber**, staub-, öl- und fettfrei, keine Trennmittelreste.\n- **Rissfrei** bzw. nur zulässige Rissbreiten, Bewegungsfugen an der richtigen Stelle.\n- **Formstabil** und für die Wassereinwirkungsklasse geeignet (feuchteempfindliche Untergründe wie Gips nur bis zur zulässigen Klasse).\n- **Gefälle** bei Flächen mit Ablauf bereits im Untergrund (etwa 1–2 %).\n- Kanten gebrochen bzw. Hohlkehlen. Durchdringungen fest und mit Flansch vorbereitet.\n- Gegebenenfalls **grundiert** nach Herstellervorgabe.",
  "source": "Baukonstruktion und Ausbau PM 11 · Bäder und Nassräume · Frage 57",
  "sketch": false
 },
 {
  "id": "ba058",
  "path": "ausbau",
  "category": "Bäder und Nassräume",
  "question": "Abbildung: Raumecke einer Dusche im häuslichen Bad in Isometrie, Schichten nummeriert: Wand bzw. Untergrund, Dichtband in Wand- und Bodenecke, Bodenablauf, Manschette an der Armatur, Abdichtungsschicht, Fliesenkleber (gekämmt), Fliesen, elastische Fuge. Wie bezeichnet man das Abdichtungssystem und welches sind seine wesentlichen Bestandteile?",
  "answer": "Das System heißt **Verbundabdichtung**, nach DIN 18534 **AIV** (Abdichtung im Verbund mit Fliesen und Platten). Die Abdichtung liegt direkt unter dem Fliesenkleber und ist fest mit Untergrund und Belag verbunden.\nBestandteile:\n- **Untergrund** (Wand bzw. Estrich) und **Grundierung**.\n- **Flüssig aufgebrachte Abdichtung** (AIV-F): Polymerdispersion, zementäre mineralische Dichtschlämme oder Reaktionsharz, in mindestens zwei Lagen mit geforderter Mindestschichtdicke. Alternativ bahnenförmig (AIV-B).\n- **Dichtbänder** in den Ecken (Wand–Wand, Wand–Boden) und über Bewegungsfugen, in die Abdichtung eingebettet.\n- **Dichtmanschetten** an Rohrdurchführungen bzw. Armaturen, Bodenablauf (in der Skizze punktförmig) bzw. Rinne mit **Klebe- bzw. Dichtflansch**.\n- **Fliesenkleber** (Dünnbett, mit Zahnspachtel aufgekämmt) und **Fliesen bzw. Platten**.\n- **Elastische Fugen** (Silikon) in Ecken und an Anschlüssen.\nZiffernzuordnung (z. B. 1 Untergrund, 2 Dichtband, 3 Bodenablauf, 4 Manschette, 5 Abdichtung, 6 Kleber, 7 Fliesen, 8 elastische Fuge) mit dem Skript abgleichen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Bäder und Nassräume · Frage 58",
  "sketch": true
 },
 {
  "id": "ba059",
  "path": "ausbau",
  "category": "Bäder und Nassräume",
  "question": "Worin besteht die Problematik einer Flächenabdichtung mit Folien oder Bahnen in häuslichen Bädern? Worin besteht die gängige Praxis?",
  "answer": "Problematik klassischer Bahnenabdichtung **unter dem Estrich**:\n- Wasser, das durch Fugen bzw. Belag dringt, gelangt **in den Estrich und die Dämmschicht** oberhalb der Abdichtung. Es staut sich dort, kann kaum abtrocknen, es drohen Schimmel, Geruch und Schäden.\n- Lose verlegte Bahnen haben keine Haftung für Fliesen, Anschlüsse an Wände, Rohre und Abläufe sind aufwendig und fehleranfällig (Falten, Überlappungen).\n- Größere Aufbauhöhe und Gefahr der Beschädigung beim Estricheinbau.\nGängige Praxis:\n- **Abdichtung im Verbund (AIV)** direkt unter den Fliesen: Wasser wird schon oberhalb des Estrichs abgefangen, der Estrich bleibt trocken.\n- Zum Einsatz kommen flüssige Abdichtungen oder **verklebte Dichtbahnen** (AIV-B, Dichtvlies) mit Dichtbändern und Manschetten, nach DIN 18534.",
  "source": "Baukonstruktion und Ausbau PM 11 · Bäder und Nassräume · Frage 59",
  "sketch": false
 },
 {
  "id": "ba060",
  "path": "ausbau",
  "category": "Bäder und Nassräume",
  "question": "Was ist bei Fugen und Anschlüssen im Spritzwasserbereich zu beachten? Erläutern Sie die Begriffe Primär- und Sekundärabdichtung.",
  "answer": "- **Elastische Fugen** (Silikon) an Ecken, Wannenrand und Anschlüssen sind **Wartungsfugen**. Sie altern, reißen und müssen regelmäßig erneuert werden. Sie sind **keine Abdichtung** im Sinne der Norm.\n- Darunter müssen die Fugen durch **Dichtbänder** bzw. Dichtecken in der Abdichtungsebene überbrückt sein, Bewegungen werden dort aufgenommen.\n- Wannen mit **Wannendichtband** in die Abdichtung einbinden, Rohrdurchführungen mit **Manschetten**.\nBegriffe:\n- **Primärabdichtung**: die wasserführende Oberfläche, also Fliesen, Fugen und Silikon. Sie leitet den größten Teil des Wassers ab, ist aber nicht vollständig dicht.\n- **Sekundärabdichtung**: die eigentliche Abdichtungsschicht darunter (AIV bzw. Verbundabdichtung). Sie hält das durchdringende Wasser zurück und schützt die Konstruktion.",
  "source": "Baukonstruktion und Ausbau PM 11 · Bäder und Nassräume · Frage 60",
  "sketch": false
 },
 {
  "id": "ba061",
  "path": "ausbau",
  "category": "Bäder und Nassräume",
  "question": "Wie bewerten Sie die Funktionsfähigkeit einer zweiten Entwässerungsebene unterhalb eines Fliesenbelags? Was folgt daraus für den Anschluss einer bodengleichen Rinne?",
  "answer": "Bewertung: Bei der Verbundabdichtung ist der Fliesenkleber **vollflächig** zwischen Abdichtung und Fliese. Eine echte, durchlässige **zweite Entwässerungsebene** gibt es praktisch nicht. Eingedrungenes Wasser verteilt sich nur langsam im Kleber bzw. Fugenmörtel und fließt kaum zum Ablauf. Als planmäßige Entwässerung ist sie **nicht funktionsfähig**, die Abdichtung muss Wasser zurückhalten, nicht abführen.\nFolgen für die Rinne:\n- Wasser muss **an der Belagsoberfläche** zum Ablauf geführt werden: **Gefälle im Belag** (etwa 1–2 %) zur Rinne, Belagskante an die Rinne angepasst.\n- Die Abdichtung muss **dicht und fest an die Rinne angeschlossen** sein, über einen werkseitigen **Klebeflansch** bzw. ein Dichtvlies, in die AIV eingebettet.\n- Rinne höhengerecht und mit Gefälle einbauen, Randdämmstreifen bzw. Fugen sauber ausbilden.\n- Gegebenenfalls Abläufe mit Zusatzentwässerung der Abdichtungsebene, die aber nur begrenzt wirkt.",
  "source": "Baukonstruktion und Ausbau PM 11 · Bäder und Nassräume · Frage 61",
  "sketch": false
 },
 {
  "id": "ba062",
  "path": "ausbau",
  "category": "Bäder und Nassräume",
  "question": "Was ist bei der Planung von Großküchen hinsichtlich Bodenaufbau und Bodenbelag besonders zu beachten?",
  "answer": "Großküchen sind **W3-I** (sehr hohe Wassereinwirkung) und hoch belastet:\n- **Abdichtung**: hochwertige, chemikalienbeständige Abdichtung (bahnenförmig bzw. Reaktionsharz), an alle Wände hochgeführt, sorgfältig an Rinnen und Abläufe angeschlossen.\n- **Gefälle** zu Rinnen bzw. Abläufen (etwa 1,5–2 %), genügend Bodenrinnen vor Geräten, Fettabscheider.\n- **Rutschhemmung**: Bewertungsgruppe etwa **R12 mit Verdrängungsraum V4** (nach DGUV bzw. ASR) wegen Fett und Wasser.\n- **Belag**: säure-, fett- und laugenbeständig, Temperaturwechsel und Heißwasser aushaltend, z. B. Feinsteinzeug-Profilplatten mit **Reaktionsharzfugen** (Epoxid) oder Kunstharzbeschichtung.\n- **Hygiene**: fugenarme Flächen, **Hohlkehlsockel**, leicht zu reinigen.\n- **Belastbarkeit**: hohe Punkt- und Rolllasten (Geräte, Transportwagen). Estrich bzw. Verbundestrich entsprechend auslegen, schwimmende Aufbauten nur, wenn die Abdichtung darüberliegt.\n- Bewegungsfugen und Anschlüsse an Geräte- und Installationssockel planen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Bäder und Nassräume · Frage 62",
  "sketch": false
 },
 {
  "id": "ba063",
  "path": "ausbau",
  "category": "Türen",
  "question": "Welche qualitativen Mindestanforderungen muss eine Hauseingangstür im Regelfall erfüllen?",
  "answer": "- **Wärmeschutz**: niedriger U-Wert des Türelements (GEG-Referenz für Außentüren U_D ≤ 1,8 W/(m²K), heute oft deutlich besser).\n- **Luft- und Schlagregendichtheit**: umlaufende Dichtungen, dichter Bodenanschluss, Schwelle mit Wasserabführung.\n- **Formstabilität / Klimafestigkeit**: Die Tür darf sich trotz Temperatur- und Feuchteunterschied zwischen innen und außen nur gering verziehen (Klimaklasse, Verformungsprüfung). Sonst wird sie undicht und schließt nicht mehr.\n- **Einbruchhemmung**: empfohlen mindestens **RC2** (DIN EN 1627) mit Mehrfachverriegelung, Schutzbeschlag und Bandseitensicherung.\n- **Mechanische Festigkeit und Dauerfunktion**: Bänder, Schloss und Beschläge für die Nutzungsfrequenz ausgelegt.\n- **Schallschutz** und gegebenenfalls **Barrierefreiheit**: lichte Breite mindestens 90 cm, Schwelle höchstens 2 cm.\n- Witterungsbeständige Oberflächen und konstruktiver Holzschutz.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 63",
  "sketch": false
 },
 {
  "id": "ba064",
  "path": "ausbau",
  "category": "Türen",
  "question": "Abbildung: Isometrien und Schnitte glatter Türblätter: links Türblätter mit Massivholz- bzw. Stabmittellage und mit Rahmen und Einlage (Ziffern 1a–1h), daneben vier Kanten- bzw. Falzprofile mit Anleimern, rechts ein gedämmtes Außentürblatt mit Rahmen, Dämmkern und Sperrschicht (2a–2d, Seiten „außen“ und „innen“), ganz rechts Rahmenverstärkungen im Schloss- bzw. Bandbereich. Welche prinzipiellen Unterschiede kennen Sie hinsichtlich des konstruktiven Aufbaus von glatten Türblättern? Erläutern Sie Aufbau und Funktion der Bauteile.",
  "answer": "Glatte (Sperr-)Türblätter bestehen aus **Rahmen, Einlage und beidseitigen Decklagen**, symmetrisch aufgebaut („abgesperrt“), damit sie sich nicht verziehen.\nUnterschiede nach der **Einlage**:\n- **Wabeneinlage** (Papierwabe): sehr leicht und günstig, geringe Stabilität und Schalldämmung, nur für einfache Innentüren.\n- **Röhrenspaneinlage** (Spanplatte mit Röhren): mittleres Gewicht, gute Formstabilität, Standard für Innentüren.\n- **Vollspaneinlage** (massive Spanplatte): schwer, gute Schalldämmung, formstabil, Basis für Schallschutz- und Brandschutztüren.\n- **Stab- bzw. Massivholzeinlage** oder Mehrschichtkern: sehr stabil, für hochwertige und Außentüren.\nBauteile:\n- **Rahmenhölzer** (Massivholz bzw. LVL) umlaufend für Stabilität und Befestigung der Bänder, **Schlossklotz** bzw. -verstärkung im Schlossbereich.\n- **Decklagen** (HDF, Sperrholz) als Absperrschicht, darauf **Deckfurnier bzw. Schichtstoff** als sichtbare Oberfläche.\n- **Kantenumleimer bzw. Anleimer** aus Massivholz schützen die Kanten und bilden bei gefälzten Türblättern den **Falz** (stumpf einschlagend oder gefälzt, verschiedene Kantenprofile).\n- **Verstärkungen** im Rahmen (Hartholz-, Lagenholz- oder Stahleinlagen) für Schloss, Bänder und Mehrfachverriegelung.\n- Bei Außentüren zusätzlich **Dämmung** (PU, XPS) und eine **Dampfsperre** (z. B. Aluminium) auf der Innenseite des Kerns.\nZiffernzuordnung mit dem Skript abgleichen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 64",
  "sketch": false
 },
 {
  "id": "ba065",
  "path": "ausbau",
  "category": "Türen",
  "question": "Abbildung: zwei Horizontalschnitte durch den seitlichen Anschluss einer Haustür in der Mauerwerksleibung: Blendrahmen mit Falz, gefälztes Türblatt mit Dichtung, Maße Rahmenbreite, lichtes Durchgangsmaß und Rohbaumaß. Welche Anschlagsart ist typisch für den Einbau einer Haustür? Erklären Sie die Bauweise.",
  "answer": "Typisch ist der Einbau mit **Blendrahmen hinter einem Innenanschlag** (Maueranschlag). Die Tür öffnet **nach innen**.\n- Der **Blendrahmen** sitzt raumseitig hinter dem Mauerwerksanschlag. Das Mauerwerk überdeckt die Fuge von außen und schützt sie vor Schlagregen und Wind.\n- Das **Türblatt** ist **gefälzt** (gegebenenfalls Doppelfalz) und schlägt in den Falz des Blendrahmens, mit einer bzw. zwei **umlaufenden Dichtungsebenen**.\n- **Anschlussfuge** zwischen Rahmen und Wand: innen luftdicht (Folie bzw. Band), Mitte gedämmt, außen schlagregendicht und diffusionsoffen (Kompriband), nach dem Prinzip „innen dichter als außen“.\n- Unten eine **Schwelle bzw. Wetterschenkel** mit Wasserableitung, bei Barrierefreiheit eine Magnet- bzw. Absenkdichtung.\n- Maße (rechte Skizze): Der Blendrahmen überdeckt den Anschlag, seine Innenkante liegt etwa bündig mit der Anschlagkante. Das **Rohbaumaß** wird an der Anschlagöffnung gemessen, das **lichte Durchgangsmaß** schließt an der Rahmeninnenkante an und entspricht damit etwa dem Rohbaumaß im Anschlag. Die **Rahmenbreite** liegt hinter dem Anschlag in der breiteren inneren Leibung.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 65",
  "sketch": true
 },
 {
  "id": "ba066",
  "path": "ausbau",
  "category": "Türen",
  "question": "Warum wird eine Haustür aus Massivholz immer in Rahmenbauweise gefertigt? Welche physikalischen Probleme entstehen durch diese klassische Türkonstruktion?",
  "answer": "Holz **quillt und schwindet quer zur Faser** stark (tangential bis etwa 10 %, längs nur etwa 0,1–0,3 %). Ein breites massives Türblatt würde sich verziehen, schüsseln und reißen.\nBei der **Rahmenbauweise** bilden schmale Rahmenhölzer (Längsfasern formstabil) mit Schlitz und Zapfen bzw. Dübeln einen steifen Rahmen. Die **Füllungen** sitzen lose in Nuten und können frei arbeiten, ohne den Rahmen zu verformen.\nPhysikalische Probleme:\n- **Klimadifferenz**: Außen ist es kalt und feucht, innen warm und trocken. Unterschiedliches Quellen bzw. Schwinden lässt die Tür sich **verwerfen** (Bimetall-Effekt), sie wird undicht und klemmt.\n- **Fugen** zwischen Füllung und Rahmen sind **luft- und wärmetechnisch undicht**. Schwundrisse und Lichtspalte entstehen.\n- **Geringe Wärmedämmung** der Massivholzfüllung, Wärmebrücke, Tauwassergefahr innen.\n- Feuchtigkeit dringt in Fugen und Hirnholz ein, Pflegeaufwand.\nAbhilfe heute: Rahmen aus lamelliertem Holz, gedämmte und **aufgedoppelte** Türblätter mit Sperrschicht.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 66",
  "sketch": false
 },
 {
  "id": "ba067",
  "path": "ausbau",
  "category": "Türen",
  "question": "Abbildung: Horizontalschnitte einer Haustür mit Blendrahmen, deren Türblatt aus einem gedämmten Kern mit Sperrschicht und einer zusätzlichen äußeren Brett- bzw. Plattenlage besteht; Bauteile mit a bis f bezeichnet. Was ist unter einem „aufgedoppelten Türblatt“ zu verstehen? Erläutern Sie den prinzipiellen Aufbau und die Wirkungsweise der einzelnen Komponenten.",
  "answer": "Ein **aufgedoppeltes Türblatt** besteht aus einem stabilen, gedämmten **Trägertürblatt**, auf das außen (oder beidseitig) eine zusätzliche **Aufdoppelung** aus Profilbrettern bzw. Platten aufgebracht wird. Die Aufdoppelung prägt das Erscheinungsbild und schützt vor Witterung, der Kern sorgt für Formstabilität, Dämmung und Dichtheit.\nKomponenten (Beispiel):\n- **Rahmen bzw. Kern** aus Massivholz bzw. Lagenholz mit **Dämmeinlage** (PU, XPS, Kork): Formstabilität und Wärmeschutz.\n- **Dampfsperre bzw. Sperrschicht** (z. B. Aluminium) auf der warmen Seite: verhindert Feuchtediffusion in die Dämmung und die Verformung durch Feuchtewechsel.\n- **Decklagen** (Sperrholz bzw. HDF): Absperrung und Aussteifung.\n- **Aufdoppelung** (Bretter bzw. Profilplatten, gegebenenfalls auf Lattung hinterlüftet): Wetterschutz und Gestaltung. Sie darf arbeiten, ohne den Kern zu verformen.\n- **Falz mit Dichtung(en)**, gegebenenfalls Doppelfalz und Anschlagdichtung: Luft- und Schlagregendichtheit.\n- **Blendrahmen und Bekleidung** innen bzw. außen.\nIn der Skizze vermutlich: a Dämmung, b massives Rahmenholz des Türblatts, c Sperrschicht auf der Innenseite, darüber Furniersperrholz (FU 10), außen die Aufdoppelung aus wetterfester Platte (FPY 19, V100 G) mit Anschlagdichtung d am Blendrahmen, rechts e Abschlussprofil und f Bretter der Aufdoppelung. Zuordnung mit dem Skript abgleichen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 67",
  "sketch": false
 },
 {
  "id": "ba068",
  "path": "ausbau",
  "category": "Türen",
  "question": "Welche Maßnahmen des konstruktiven Holzschutzes halten Sie im Bereich einer Haustür für die geeignetsten? (2 Nennungen mit Erläuterung)",
  "answer": "- **Wasser ableiten, statt eindringen lassen**: **Wetterschenkel** mit Tropfnase am unteren Türblatt und eine **Schwelle mit Gefälle** nach außen. Das Wasser wird von der Fuge weggeführt, Hirnholz und Falz bleiben trocken.\n- **Witterungsschutz durch Überdachung bzw. Rücksprung**: Vordach oder zurückgesetzter Eingang (Nische). Die Tür wird nicht direkt beregnet, die Klimabelastung sinkt deutlich.\n- Weitere: **Spritzwasserabstand** zum Gelände bzw. Belag, keine waagerechten Flächen, Kanten gerundet bzw. abgeschrägt, **Hirnholz abdecken**, hinterlüftete Aufdoppelung, Schlagregenschutz der Anschlussfuge.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 68",
  "sketch": false
 },
 {
  "id": "ba069",
  "path": "ausbau",
  "category": "Türen",
  "question": "Worauf ist bei der Auswahl der Türbänder hinsichtlich Belastbarkeit und Einbruchschutz besonders zu achten?",
  "answer": "Belastbarkeit:\n- Bänder nach **Türgewicht und -breite** sowie Nutzungshäufigkeit auswählen (Bandklasse nach DIN EN 1935), bei schweren Haustüren **drei Bänder**.\n- Ausreichend tiefe, solide **Verschraubung** in Rahmen und Türblatt (Verstärkungen bzw. Gegenplatten).\n- **Einstellbarkeit** (3D-verstellbar), damit die Tür dauerhaft dicht anliegt.\nEinbruchschutz:\n- **Bandseitensicherung** (Hinterhaken bzw. Sicherungsbolzen): Die Tür kann auch bei abgetrennten Bändern nicht ausgehebelt werden.\n- Bänder mit **nicht von außen lösbarer** Befestigung, Bandstifte gegen Herausziehen gesichert.\n- **Verdeckt liegende Bänder** bieten keinen Angriffspunkt.\n- Abstimmung mit der geforderten **Widerstandsklasse** (RC2) des Gesamtelements.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 69",
  "sketch": false
 },
 {
  "id": "ba070",
  "path": "ausbau",
  "category": "Türen",
  "question": "Beschreiben Sie den Grundriss einer Innentür mit Futter und Bekleidung.",
  "answer": "Im Horizontalschnitt:\n- **Wandöffnung** mit Putz. Das **Futter** (Futterbrett) bekleidet die Leibung über die gesamte Wanddicke einschließlich Putz.\n- Auf der **Bandseite** liegt die **Falzbekleidung**: Sie überdeckt die Fuge zur Wand und bildet den **Falz**, in den das gefälzte Türblatt anschlägt. Hier sitzen Bänder und Dichtung.\n- Auf der **Gegenseite** liegt die **Zierbekleidung**, die die Fuge zwischen Futter und Wand abdeckt. Meist ist sie über Feder bzw. Nut verstellbar, um Wandtoleranzen auszugleichen.\n- Das **Türblatt** ist gefälzt (Standard) oder stumpf einschlagend (flächenbündig mit verdeckten Bändern).\n- Zwischen Futter und Wand befestigen **Montageschaum bzw. Keile** die Zarge.\n- Maße: Wandöffnung (Rohbaurichtmaß), Futterbreite = Wanddicke, lichtes Durchgangsmaß zwischen den Falzen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 70",
  "sketch": true
 },
 {
  "id": "ba071",
  "path": "ausbau",
  "category": "Türen",
  "question": "Welche zwei Einbauprinzipien für Schiebetüren kennen Sie? Was ist dabei jeweils zu beachten?",
  "answer": "- **Vor der Wand laufend** (Aufputz-Schiebetür): Das Türblatt hängt an einer **sichtbaren bzw. verblendeten Laufschiene** über der Öffnung und gleitet vor der Wand.\nZu beachten: Neben der Öffnung braucht es eine **freie Wandfläche** in Türblattbreite (keine Schalter, Steckdosen, Bilder, Heizkörper). Wegen umlaufender Spalte ist der **Schall- und Geruchsschutz schlecht**. Die Laufschiene muss tragfähig befestigt werden.\n- **In der Wand laufend** (Einbau-Schiebetür mit Schiebetürkasten bzw. Tasche): Das Türblatt verschwindet in einem Wandhohlraum.\nZu beachten: Der Wandabschnitt neben der Öffnung (mindestens Türblattbreite) kann **keine Installationen, Lasten bzw. Hängeschränke** aufnehmen. Es braucht eine ausreichende Wanddicke (Kasten plus Beplankung), die Revisionierbarkeit der Laufschiene muss gesichert sein, ebenso die Statik (Sturz, Kasten als Systembauteil).",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 71",
  "sketch": false
 },
 {
  "id": "ba072",
  "path": "ausbau",
  "category": "Türen",
  "question": "Wie würden Sie die Bandarten „Einbohrband“, „Lappenband“ und „Kombiband“ hinsichtlich ihrer konstruktiven Qualität und ihres Gebrauchskomforts beurteilen? Welches der drei Bänder würden Sie Ihrem Bauherrn empfehlen?",
  "answer": "- **Einbohrband**: Rahmen- und Flügelteil werden mit Gewindezapfen eingebohrt bzw. eingeschraubt. Einfach, günstig, für leichte Innentüren. Begrenzt tragfähig und nur eingeschränkt verstellbar (Höhe, kaum seitlich), kann bei schweren Türen absacken.\n- **Lappenband** (Fitsch- bzw. Einstemmband): Flache Lappen werden in Rahmen und Türblatt eingestemmt und verstiftet bzw. verschraubt. Robust, traditionell, gut belastbar. Kaum nachstellbar, sichtbar, erfordert genaue Montage.\n- **Kombiband**: verbindet ein Einbohrteil (Türblatt) mit einem Rahmenteil zum Anschrauben bzw. für eine Bandaufnahme (z. B. in Stahlzargen) oder kombiniert beide Techniken. **Höhere Tragfähigkeit** und meist **dreidimensional verstellbar**, sauberer Lauf.\nEmpfehlung: für Wohnhaus-Innentüren das **Kombiband** (bzw. ein verstellbares System). Es ist gut belastbar, lässt sich nachjustieren und ist dauerhaft komfortabel. Lappenbänder gestalterisch bei historischen Türen, Einbohrbänder nur bei leichten, preiswerten Türen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 72",
  "sketch": false
 },
 {
  "id": "ba073",
  "path": "ausbau",
  "category": "Türen",
  "question": "Welche Maßnahmen sind neben dem Einsatz einer Mehrfachverriegelung erforderlich, um einen wirkungsvollen Einbruchschutz eines gebäudeabschließenden Bauelements zu gewährleisten?",
  "answer": "Einbruchschutz funktioniert nur als **geprüftes Gesamtsystem** (Widerstandsklasse **RC2** bzw. höher nach DIN EN 1627):\n- **Stabiles Türblatt und stabiler Rahmen**, verwindungssteif, mit Verstärkungen.\n- **Schutzbeschlag** mit Zylinderabdeckung bzw. Ziehschutz, **Profilzylinder** mit Bohr- und Ziehschutz, nicht überstehend.\n- **Bandseitensicherung** gegen Aushebeln auf der Bandseite.\n- **Verstärkte Schließbleche**, tief im Mauerwerk bzw. in Hinterfütterung verankert.\n- Gegebenenfalls **einbruchhemmende Verglasung** (P4A, VSG) in Lichtausschnitten bzw. Seitenteilen.\n- **Fachgerechte Montage**: druckfeste Hinterfütterung an Schließ- und Bandpunkten, Befestigungsabstände gemäß Prüfzeugnis, Montagebescheinigung.\n- Ergänzend: Beleuchtung, Sichtbeziehungen, gegebenenfalls Alarm.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 73",
  "sketch": false
 },
 {
  "id": "ba074",
  "path": "ausbau",
  "category": "Türen",
  "question": "Welche Dämmmaterialien empfehlen Sie, wenn Sie Ihre Hauseingangstür sowohl wärme- als auch schallschützend ausrüsten wollen? Erläutern Sie die Wirkungsweise Ihrer Materialwahl.",
  "answer": "Empfehlung: eine **Kombination aus Wärmedämmkern und schwerer bzw. entkoppelter Schicht**, z. B. PU- bzw. PIR-Hartschaum (oder XPS, Kork) plus eine schwere Einlage (Vollspanplatte, Schwerfolie bzw. Bitumenschwerplatte) bzw. Mineralwolle in einem mehrschaligen Aufbau.\nWirkungsweise:\n- **Wärmeschutz**: Hartschäume schließen Gas bzw. Luft in kleinen Zellen ein (λ etwa 0,025–0,035 W/(mK)) und verringern so die Wärmeleitung. Leicht und formstabil.\n- **Schallschutz**: braucht **Masse** (Massegesetz) und **entkoppelte Schalen** (Masse-Feder-Masse). Schwere Einlagen erhöhen die flächenbezogene Masse, weiche faserige Dämmung (Mineralwolle) dämpft Hohlraumresonanzen. Harter Schaum allein ist schalltechnisch schwach (steif).\n- Entscheidend sind zusätzlich **umlaufend dichte Falze** (doppelte Dichtungsebene, Absenkdichtung unten). Schall und Wärme gehen sonst durch die Fugen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 74",
  "sketch": false
 },
 {
  "id": "ba075",
  "path": "ausbau",
  "category": "Türen",
  "question": "Der Handwerker weist darauf hin, dass die Wärmedämmung in der Hohlraumkonstruktion Ihres Türblatts vor eindringender Feuchtigkeit geschützt werden muss. Beschreiben Sie den Türaufbau in den Bereichen Falz und Lichtausschnitt.",
  "answer": "Grundsatz: Die Dämmung wird **allseitig eingekapselt**, raumseitig dampfdicht, außen wasserdicht, mit massiven Rändern.\n**Falz**:\n- Umlaufend ein **Massivholz- bzw. Lagenholzrahmen** als Falzholz, die Dämmung reicht nicht bis an die Kante.\n- **Dampfsperre** (z. B. Aluminium) innen vollflächig und bis an den Rahmen geführt.\n- Kanten mit **Umleimer bzw. Versiegelung**, Falz mit umlaufenden **Dichtungen** (gegebenenfalls Doppelfalz). Unten Wetterschenkel bzw. Bodendichtung.\n**Lichtausschnitt**:\n- Rund um den Ausschnitt ebenfalls ein **massiver Ausschnittrahmen**, damit die Dämmung nicht offen liegt.\n- Die Dampfsperre wird am Ausschnitt **umlaufend dicht angeschlossen**.\n- Verglasung (Isolierglas) mit **Vorlegeband bzw. Dichtstoff** und Glasleisten (Glasleiste innen, außen dichte Versiegelung), Glasfalz mit **Dampfdruckausgleich bzw. Entwässerung** nach außen.\n- Die untere Glasleiste außen mit Gefälle, damit Wasser abläuft und nicht in den Kern dringt.",
  "source": "Baukonstruktion und Ausbau PM 11 · Türen · Frage 75",
  "sketch": true
 },
 {
  "id": "ba076",
  "path": "ausbau",
  "category": "Fenster",
  "question": "Welche drei Anschlagsarten für den Fenstereinbau im Mauerwerk kennen Sie? Bewerten Sie die daraus resultierenden Eigenschaften.",
  "answer": "- **Innenanschlag**: Das Fenster sitzt raumseitig hinter einem Mauerwerksanschlag, der außen vorsteht. Die Fuge ist von außen gut gegen **Schlagregen und Wind** geschützt, Winddruck presst den Rahmen gegen den Anschlag. Wärmebrückenarm, wenn das Fenster in der Dämmebene liegt. Typisch in Norddeutschland. Montage von innen, die Fenstergröße ist durch den Anschlag festgelegt.\n- **Außenanschlag**: Das Fenster sitzt außen vor einem Anschlag (der innere Wandteil steht vor). Der Rahmen ist stärker bewittert, Winddruck kann den Rahmen vom Anschlag wegdrücken, deshalb höherer Befestigungs- und Dichtungsaufwand. Selten, gegebenenfalls bei nach außen öffnenden Fenstern.\n- **Ohne Anschlag (stumpfer Einbau)**: in glatter Leibung. Einfach und flexibel, Fenster in beliebiger Lage (z. B. in der Dämmebene, auch Vorwandmontage). Die Fuge ist aber ungeschützt, Schlagregen- und Luftdichtheit hängen ganz von den **Dichtbändern bzw. Folien** ab (RAL-Montage). Heute am häufigsten.",
  "source": "Baukonstruktion und Ausbau PM 11 · Fenster · Frage 76",
  "sketch": true
 },
 {
  "id": "ba077",
  "path": "ausbau",
  "category": "Fenster",
  "question": "Welche Öffnungsarten für Fensterflügel kennen Sie? Worauf ist im Einzelfall hinsichtlich der Bewitterung besonders zu achten?",
  "answer": "Öffnungsarten:\n- **Drehflügel**, **Kippflügel**, **Drehkippflügel** (Standard).\n- **Klappflügel** (oben angeschlagen, nach außen), **Schwingflügel** (horizontale Mittelachse), **Wendeflügel** (vertikale Mittelachse).\n- **Schiebe- bzw. Hebeschiebeflügel**, **Parallel-Schiebe-Kippflügel**, **Senkklapp- bzw. Ausstellflügel**, **Faltflügel**.\nBewitterung:\n- **Nach außen öffnende** bzw. ausstellende Flügel (Klapp-, Schwing-, Wende-, Ausstellflügel) stehen geöffnet im Regen und Wind. Außenflächen, Beschläge und Falze werden nass, Wasser kann bei Schwing- bzw. Wendeflügeln über die Flügelhälfte nach innen laufen. Windsicherung (Feststeller) nötig.\n- **Kippstellung** bei Regen und Wind: Wasser- und Feuchteeintrag, Einbruchgefahr.\n- **Schiebeflügel**: Laufschiene bzw. Schwelle muss zuverlässig **entwässert** werden, Dichtungen über Bürsten sind schwächer.\n- Unten immer **Wasserableitung** (Wetterschenkel bzw. Regenschutzschiene, Entwässerungsschlitze), Fensterbank mit Gefälle und Tropfkante.",
  "source": "Baukonstruktion und Ausbau PM 11 · Fenster · Frage 77",
  "sketch": false
 },
 {
  "id": "ba078",
  "path": "ausbau",
  "category": "Fenster",
  "question": "Abbildung: drei Vertikalschnitte durch Holzfenster (Flügel- und Rahmenquerschnitte mit Maßen): links ein Flügel mit einer Scheibe, Mitte ein dickerer Flügel mit Mehrscheiben-Isolierglas mit Glasleiste und Falzdichtung, rechts zwei miteinander verbundene Flügel mit je eigener Verglasung. Erläutern Sie den prinzipiellen Unterschied der Verglasungsvarianten und deren Wirkweisen.",
  "answer": "- **Einfachverglasung** (eine Scheibe im Einfachflügel): Kaum Wärmeschutz (U etwa 5,8 W/(m²K)), kalte Scheibe mit Tauwasser. Nur noch im Bestand bzw. Denkmal.\n- **Isolierverglasung im Einfachfenster** (Mehrscheiben-Isolierglas, Scheibenzwischenraum hermetisch verschlossen, Edelgasfüllung, Low-E-Beschichtung, warme Kante): Ruhende Gasschicht und Beschichtung senken Wärmeleitung und Strahlung (U_g etwa 1,1 bei 2-fach, 0,5–0,7 bei 3-fach). Dickere Flügel, umlaufende Falzdichtung. Heutiger Standard.\n- **Verbundfenster** (zwei Flügel hintereinander, miteinander verbunden, öffnen gemeinsam, zum Reinigen trennbar): Zwischen den Scheiben liegt ein belüfteter, ruhender Luftraum, der Wärme und vor allem **Schall** dämmt. Im Zwischenraum kann Sonnenschutz liegen. Die innere Ebene muss dichter sein als die äußere, sonst entsteht Tauwasser im Zwischenraum.\nHinweis: mit der Skriptabbildung abgleichen.",
  "source": "Baukonstruktion und Ausbau PM 11 · Fenster · Frage 78",
  "sketch": false
 },
 {
  "id": "ba079",
  "path": "ausbau",
  "category": "Fenster",
  "question": "Wann kommt auch bei modernen Bauten ein Kastenfenster zum Einsatz? Welche bauphysikalischen Vorteile hat diese Konstruktionsart?",
  "answer": "Einsatz:\n- **Hohe Schallschutzanforderungen**: Verkehrslärm, Flughafen, Hauptstraßen, Hotels.\n- **Denkmalschutz bzw. Altbausanierung**: Die historische äußere Ebene bleibt, innen wird eine neue Ebene ergänzt.\n- **Hochhäuser bzw. windexponierte Lagen**: natürliche Lüftung über den Zwischenraum, geschützter Sonnenschutz.\nBauphysikalische Vorteile:\n- **Sehr gute Schalldämmung** durch großen Abstand der beiden entkoppelten Ebenen (oft 10–20 cm), R_w bis über 50 dB.\n- **Guter Wärmeschutz** durch das ruhende Luftpolster.\n- **Sonnenschutz im Zwischenraum** wind- und witterungsgeschützt, aber vor der inneren Ebene wirksam.\n- Möglichkeit der **Lüftung** bei geöffneter innerer bzw. äußerer Ebene, Pufferwirkung.",
  "source": "Baukonstruktion und Ausbau PM 11 · Fenster · Frage 79",
  "sketch": false
 },
 {
  "id": "ba080",
  "path": "ausbau",
  "category": "Fenster",
  "question": "Kann bei einem Kastenfenster auch eine Isolierverglasung eingesetzt werden? Wenn ja, auf der Außen- oder Innenseite des Kastens – und warum?",
  "answer": "Ja, und zwar **auf der Innenseite** (innere Fensterebene).\nBegründung: Feuchteschutz nach dem Prinzip **„innen dichter als außen“**:\n- Die innere Ebene mit Isolierglas und guten Dichtungen ist dicht und warm. Es gelangt wenig feuchte Raumluft in den Zwischenraum.\n- Die äußere Ebene (Einfachglas, etwas undichter) bleibt kälter, lässt aber eindringende Feuchte nach außen abziehen.\n- Säße die Isolierverglasung außen, wäre die äußere Ebene dichter als die innere. Feuchte Raumluft würde in den Zwischenraum strömen, sich dort stauen und an der kalten Innenseite der Außenscheibe bzw. an Rahmen als **Tauwasser** niederschlagen (Schimmel, Holzschäden).",
  "source": "Baukonstruktion und Ausbau PM 11 · Fenster · Frage 80",
  "sketch": false
 },
 {
  "id": "ba081",
  "path": "ausbau",
  "category": "Fenster",
  "question": "Wie ist ein Kastenfenster mit zwei hintereinanderliegenden isolierverglasten Fensterebenen bauphysikalisch zu bewerten?",
  "answer": "- **Wärme- und Schallschutz** sind sehr gut, aber meist **überdimensioniert** und teuer. Schwer, aufwendig zu reinigen und zu warten.\n- **Feuchteproblem**: Ist auch die äußere Ebene dicht, kann Feuchte, die durch die innere Ebene in den Zwischenraum gelangt, kaum noch entweichen. Das Prinzip „innen dichter als außen“ muss trotzdem eingehalten werden, die äußere Ebene braucht gezielte **Belüftungsöffnungen** zum Außenraum.\n- **Sommerliche Überhitzung** im Zwischenraum (Treibhauseffekt), besonders mit innenliegendem Sonnenschutz, hohe Temperaturbelastung für Glas und Rahmen.\n- **Außenkondensat**: Durch die sehr gute Dämmung bleibt die äußerste Scheibe sehr kalt, morgens kann sich außen Tauwasser bilden (optisch störend, unschädlich).\nFazit: technisch möglich, aber bauphysikalisch und wirtschaftlich selten sinnvoll. Besser innen Isolierglas, außen Einfachglas.",
  "source": "Baukonstruktion und Ausbau PM 11 · Fenster · Frage 81",
  "sketch": false
 },
 {
  "id": "ba082",
  "path": "ausbau",
  "category": "Fenster",
  "question": "Warum benötigt ein nach außen öffnendes Fenster im Regelfall keinen Wetterschenkel?",
  "answer": "Beim nach außen öffnenden Fenster liegt der Flügel **außen auf dem Blendrahmen** und überdeckt den Falz:\n- Regenwasser läuft über die Außenfläche des Flügels **direkt über die Rahmenkante nach außen** ab, ohne in den Falz zu gelangen. Der untere Flügelfries mit Tropfkante wirkt selbst wie ein Wetterschenkel.\n- **Winddruck presst den Flügel gegen den Rahmen**, die Fuge wird bei Sturm also dichter.\n- Der Falz liegt geschützt raumseitig hinter dem Flügel.\nBeim nach innen öffnenden Fenster liegt die Fuge dagegen außen offen. Wasser würde in den unteren Falz laufen, deshalb braucht es dort den Wetterschenkel bzw. eine Regenschutzschiene.",
  "source": "Baukonstruktion und Ausbau PM 11 · Fenster · Frage 82",
  "sketch": false
 },
 {
  "id": "ba083",
  "path": "ausbau",
  "category": "Fenster",
  "question": "Sie wollen dem Bauherrn eine Entscheidungsgrundlage für die Auswahl eines Fenstersystems geben. Welche Vor- bzw. Nachteile sehen Sie bei Holz-, Kunststoff- und Holz-Aluminium-Fenstern im Vergleich?",
  "answer": "**Holzfenster**:\n- Vorteile: natürliche, warme Optik, gute Wärmedämmung des Rahmens, nachwachsender Rohstoff, reparier- und überarbeitbar, schlanke Profile möglich.\n- Nachteile: **Wartung** (Anstrich alle paar Jahre) wegen Bewitterung, Quellen und Schwinden.\n**Kunststofffenster** (PVC, Mehrkammerprofil):\n- Vorteile: **günstig**, pflegeleicht, gute Wärmedämmung.\n- Nachteile: Stahlaussteifung nötig, breitere Profile, große Wärmedehnung, Optik weniger hochwertig, Herstellung und Entsorgung ökologisch schwächer, kaum reparierbar.\n**Holz-Aluminium-Fenster**:\n- Vorteile: innen **Holz** (Behaglichkeit, Dämmung), außen hinterlüftete **Aluminium-Wetterschale**, also **wartungsarm, langlebig**, farbig beschichtbar.\n- Nachteile: **teuer**, Materialmix erschwert das Recycling, Aluminium hat eine hohe Graue Energie.\nEntscheidungskriterien: Budget, Wartungsbereitschaft, Gestaltung, Lebenszykluskosten und Ökobilanz, Bewitterung des Standorts.",
  "source": "Baukonstruktion und Ausbau PM 11 · Fenster · Frage 83",
  "sketch": false
 },
 {
  "id": "ba084",
  "path": "ausbau",
  "category": "Fenster",
  "question": "Warum zeichnen sich in Pfosten-Riegel-Fassaden eingesetzte Drehkippflügel im Fassadenbild deutlich ab? Wie wäre dieses (architektonisch unter Umständen nicht gewollte) Phänomen wirkungsvoll und bauphysikalisch richtig zu vermeiden?",
  "answer": "Ursache: Ein Drehkippflügel braucht einen **eigenen Flügel- und Blendrahmen**, der in das Pfosten-Riegel-Feld eingesetzt wird. Dadurch\n- werden die **Profile im Öffnungsfeld deutlich breiter**,\n- liegt die **Glasebene zurückversetzt** bzw. die Scheibe ist kleiner,\n- unterscheiden sich Spiegelung, Glasaufbau und Fugenbild von den Festverglasungen. Der Flügel wirkt als „Fenster im Fenster“.\nVermeidung:\n- **Flächenbündige Flügel mit verdeckt liegendem Flügelrahmen** (Structural-Glazing- bzw. Ganzglas-Einsatzelemente). Die Scheibe liegt in derselben Ebene wie die Festverglasung, außen sieht man nur Glas und gleiche Fugen.\n- Öffnungsart wählen, die keine sichtbaren Rahmen erfordert: **Parallel-Ausstellfenster** bzw. Senkklappfenster als Einsatzelement.\n- **Lüftung trennen**: Festverglasung im Sichtbereich, dazu schmale **opake Lüftungsflügel** bzw. Lüftungsklappen in Pfostenbreite.\nBauphysikalisch: Dichtungsebenen und **Entwässerung** des Einsatzelements an die Fassade anschließen (innen dicht, außen schlagregendicht), thermisch getrennte Profile, gleiche U-Werte bzw. keine Wärmebrücke am Einsatzrahmen, Statik der Beschläge für das Glasgewicht.",
  "source": "Baukonstruktion und Ausbau PM 11 · Fenster · Frage 84",
  "sketch": false
 },
 {
  "id": "bs001",
  "path": "baustofftechnik",
  "category": "Nachhaltigkeit",
  "question": "Was bedeutet Nachhaltigkeit bzw. nachhaltige Entwicklung? Erläutern Sie die drei „Dimensionen\" der Nachhaltigkeit.",
  "answer": "Nachhaltige Entwicklung bedeutet, die Bedürfnisse der heutigen Generation zu decken, ohne die Möglichkeiten künftiger Generationen zu gefährden, ihre eigenen Bedürfnisse zu decken (Brundtland-Definition 1987). Leitgedanke ist die dauerhafte Tragfähigkeit, also nur so viel zu verbrauchen, wie nachwachsen oder regeneriert werden kann.\nDie drei Dimensionen (Säulen) der Nachhaltigkeit:\n- Ökologisch: Schonung natürlicher Ressourcen, Schutz von Klima, Boden, Wasser und Biodiversität, geringe Emissionen.\n- Ökonomisch: dauerhaft wirtschaftliches, kosteneffizientes Handeln über den gesamten Lebenszyklus, Werterhalt statt kurzfristigem Gewinn.\n- Sozial bzw. soziokulturell: Gesundheit, Behaglichkeit, Gerechtigkeit, Baukultur und gesellschaftliche Teilhabe.\nAlle drei Dimensionen sind gleichrangig und müssen ausgewogen berücksichtigt werden.",
  "source": "Baustofftechnik · Nachhaltigkeit · Frage 1",
  "sketch": false
 },
 {
  "id": "bs002",
  "path": "baustofftechnik",
  "category": "Nachhaltigkeit",
  "question": "Benennen und erläutern Sie die drei Nachhaltigkeitsstrategien.",
  "answer": "Die drei Nachhaltigkeitsstrategien beschreiben, wie sich der Ressourcenverbrauch dauerhaft senken lässt:\n- Effizienz: mehr Nutzen aus weniger Ressourcen, also Verbrauch je Leistungseinheit senken (z. B. bessere Dämmung, sparsame Technik, optimierte Konstruktion).\n- Konsistenz: naturverträgliche Stoffkreisläufe, erneuerbare und kreislauffähige Materialien statt endlicher Rohstoffe (z. B. nachwachsende Baustoffe, recycelbare Konstruktionen, Cradle to Cradle).\n- Suffizienz: Senkung des Verbrauchs durch Maß und Genügsamkeit, also weniger Bedarf erzeugen (z. B. kleinere Flächen, längere Nutzungsdauer, Verzicht auf Überdimensionierung).\nDie Strategien ergänzen sich, weil reine Effizienzgewinne durch Mehrverbrauch (Rebound-Effekt) aufgezehrt werden können.",
  "source": "Baustofftechnik · Nachhaltigkeit · Frage 2",
  "sketch": false
 },
 {
  "id": "bs003",
  "path": "baustofftechnik",
  "category": "Nachhaltigkeit",
  "question": "Was beschreibt der Kohlenstoffzyklus?",
  "answer": "Der Kohlenstoffzyklus beschreibt den natürlichen Kreislauf des Kohlenstoffs zwischen Atmosphäre, Pflanzen, Böden, Gewässern und Lebewesen. Pflanzen entziehen der Luft über die Photosynthese CO2 und binden den Kohlenstoff in Biomasse, beim Abbau, bei Verrottung oder Verbrennung wird er als CO2 wieder freigesetzt.\nFür das Bauwesen ist entscheidend, dass nachwachsende Baustoffe wie Holz den gebundenen Kohlenstoff über die Nutzungsdauer im Bauwerk speichern und so der Atmosphäre vorübergehend entziehen (CO2-Speicher).\nProblematisch ist die Freisetzung von Kohlenstoff aus langfristigen Lagern, etwa durch Verbrennung fossiler Energieträger oder die Entsäuerung von Kalkstein bei der Zementherstellung, weil dadurch der Kreislauf gestört und die CO2-Konzentration der Atmosphäre erhöht wird.",
  "source": "Baustofftechnik · Nachhaltigkeit · Frage 3",
  "sketch": false
 },
 {
  "id": "bs004",
  "path": "baustofftechnik",
  "category": "Nachhaltigkeit",
  "question": "Erläutern Sie den Begriff des Primärenergieinhalts.",
  "answer": "Der Primärenergieinhalt (PEI), auch graue Energie genannt, ist die gesamte Energiemenge, die zur Herstellung eines Baustoffs oder Bauteils aufgewendet wird, gerechnet bis zur Primärenergie (z. B. Rohöl, Kohle, Wasserkraft).\nEr umfasst den Aufwand für Rohstoffgewinnung, Transport, Verarbeitung und Herstellung, oft auch Nutzung, Instandhaltung und Entsorgung bzw. Recycling.\nMan unterscheidet den nicht erneuerbaren Anteil (PEI ne, fossil) und den erneuerbaren Anteil (PEI e). Angegeben wird der PEI meist in MJ oder kWh je kg oder je m³.\nDer PEI ist eine zentrale Kennzahl der Ökobilanz, weil er den Energie- und damit Umweltaufwand eines Materials unabhängig vom Betrieb des Gebäudes sichtbar macht.",
  "source": "Baustofftechnik · Nachhaltigkeit · Frage 4",
  "sketch": false
 },
 {
  "id": "bs005",
  "path": "baustofftechnik",
  "category": "Nachhaltigkeit",
  "question": "Was versteht man grundsätzlich unter Ökobilanzierung?",
  "answer": "Die Ökobilanzierung (Life Cycle Assessment, LCA) ist eine Methode, mit der die Umweltwirkungen eines Produkts oder Gebäudes über den gesamten Lebenszyklus systematisch erfasst und bewertet werden, von der Rohstoffgewinnung über Herstellung, Nutzung und Instandhaltung bis zu Rückbau und Entsorgung (von der Wiege bis zur Bahre).\nBewertet werden Stoff- und Energieströme über Wirkungsindikatoren wie Treibhauspotenzial (GWP), Primärenergieinhalt, Versauerung oder Überdüngung.\nDie Methodik ist normiert: DIN EN 15804 regelt die Umweltproduktdeklaration (EPD) für Bauprodukte, DIN EN 15978 die Ökobilanz auf Gebäudeebene. Der Lebenszyklus gliedert sich in die Module A (Herstellung und Errichtung), B (Nutzung), C (Entsorgung) und D (Vorteile außerhalb des Systems, z. B. Recyclingpotenzial).",
  "source": "Baustofftechnik · Nachhaltigkeit · Frage 5",
  "sketch": false
 },
 {
  "id": "bs006",
  "path": "baustofftechnik",
  "category": "Nachhaltigkeit",
  "question": "Erläutern Sie die wesentlichsten Grundprinzipien für eine nachhaltige Gebäudeplanung.",
  "answer": "Wesentliche Grundprinzipien einer nachhaltigen Gebäudeplanung:\n- Kompakte Baukörper mit günstigem A/V-Verhältnis, um Wärmeverluste gering zu halten.\n- Standort- und klimagerechter Entwurf: Orientierung, Verschattung, passive Solarnutzung, Tageslicht.\n- Sparsamer Ressourcen- und Flächenverbrauch, möglichst Nutzung von Bestand und Nachverdichtung.\n- Energieeffiziente Hülle und Technik, Deckung des Restbedarfs aus erneuerbaren Quellen.\n- Materialwahl nach geringer grauer Energie, Schadstofffreiheit und Kreislauffähigkeit (nachwachsende, recycelte, trennbare Baustoffe).\n- Dauerhaftigkeit, Wartungsfreundlichkeit und Flexibilität für lange Nutzungs- und Umnutzungsdauer.\nLeitgedanke ist die Betrachtung des gesamten Lebenszyklus über alle drei Nachhaltigkeitsdimensionen.",
  "source": "Baustofftechnik · Nachhaltigkeit · Frage 6",
  "sketch": false
 },
 {
  "id": "bs007",
  "path": "baustofftechnik",
  "category": "Nachhaltigkeit",
  "question": "Erläutern Sie die Abhängigkeiten von Gebäudevolumen und Wärmehaushalt eines Gebäudes (A/V-Verhältnis).",
  "answer": "Das A/V-Verhältnis setzt die wärmeübertragende Hüllfläche A (in m²) ins Verhältnis zum beheizten Gebäudevolumen V (in m³), Einheit 1/m. Es ist ein Maß für die Kompaktheit eines Baukörpers.\nWärmeverluste entstehen über die Hüllfläche, der Nutzen (beheizter Raum) bemisst sich am Volumen. Ein kleines A/V-Verhältnis bedeutet wenig Hülle je Volumen, also kompakte Form und geringe Transmissionsverluste. Ein großes A/V-Verhältnis bedeutet viel Außenfläche je Volumen und damit höhere Verluste.\nGeometrisch gilt: große, kompakte Baukörper sind günstiger als kleine oder stark gegliederte. Die Kugel hätte das beste Verhältnis, im Hochbau ist der kompakte Quader mit wenig Vor- und Rücksprüngen anzustreben. Deshalb sind freistehende Einfamilienhäuser energetisch ungünstiger als kompakte Mehrfamilienhäuser.",
  "source": "Baustofftechnik · Nachhaltigkeit · Frage 7",
  "sketch": false
 },
 {
  "id": "bs008",
  "path": "baustofftechnik",
  "category": "Nachhaltigkeit",
  "question": "Welche Rolle spielt der Einsatz der Baustoffe für den Gesamtenergieverbrauch eines Gebäudes (graue Energie)?",
  "answer": "Graue Energie ist die in Baustoffen gebundene Energie aus Herstellung, Transport, Instandhaltung und Entsorgung. Sie fällt vor dem Betrieb an und ist im fertigen Gebäude nicht sichtbar.\nFrüher dominierte der Betriebsenergiebedarf (Heizen, Warmwasser, Strom) den Gesamtenergieverbrauch. Mit hocheffizienten und Passivhaus-Standards sinkt dieser Anteil stark, sodass die graue Energie der Baustoffe einen immer größeren, teils überwiegenden Anteil am Lebenszyklus ausmacht.\nDie Materialwahl wird damit entscheidend: Baustoffe mit niedrigem Primärenergieinhalt wie Holz, Lehm oder Stroh sind günstiger als energieintensive wie Aluminium, Stahl oder Zement. Über den ganzen Lebenszyklus betrachtet kann ein Gebäude nur dann nachhaltig sein, wenn neben dem Betrieb auch die graue Energie minimiert wird.",
  "source": "Baustofftechnik · Nachhaltigkeit · Frage 8",
  "sketch": false
 },
 {
  "id": "bs009",
  "path": "baustofftechnik",
  "category": "Naturbaustoffe",
  "question": "Benennen Sie die wesentlichen Stärken und Schwächen der nachwachsenden Rohstoffe im Bauwesen.",
  "answer": "Stärken:\n- Nachwachsend und regenerierbar, schonen endliche Ressourcen.\n- Geringer Primärenergieinhalt und CO2-Speicherwirkung (Kohlenstoffsenke).\n- Gute bauphysikalische Eigenschaften: hohes Wärmedämmvermögen, Feuchtepufferung, behagliches Raumklima.\n- Meist gesundheitlich unbedenklich, gut recycelbar oder kompostierbar.\nSchwächen:\n- Empfindlich gegen Feuchte, Fäulnis, Pilze und Schädlinge, daher konstruktiver Schutz nötig.\n- Brennbarkeit (organische Stoffe), erfordert Brandschutznachweise.\n- Schwankende Qualität durch natürlichen Ursprung, oft geringere Festigkeit als mineralische oder metallische Stoffe.\n- Begrenzte Verfügbarkeit bei großem Bedarf, teils höhere Kosten und besonderes Verarbeitungs-Know-how erforderlich.",
  "source": "Baustofftechnik · Naturbaustoffe · Frage 9",
  "sketch": false
 },
 {
  "id": "bs010",
  "path": "baustofftechnik",
  "category": "Naturbaustoffe",
  "question": "Benennen Sie beispielhaft Einsatzgebiete von nachwachsenden Rohstoffen im Bauwesen.",
  "answer": "Einsatzgebiete nachwachsender Rohstoffe:\n- Tragwerk und Konstruktion: Holz als Balken, Stützen, Brettschichtholz, Brettsperrholz (CLT).\n- Wärmedämmung: Holzfaser, Zellulose (Altpapier), Hanf, Flachs, Schafwolle, Stroh, Kork.\n- Wand- und Ausfachungssysteme: Strohballenbau, Holzrahmen- und Holzständerbau, Lehm-Stroh-Gemische.\n- Plattenwerkstoffe und Beplankung: OSB, Sperrholz, Holzfaser- und Holzspanplatten.\n- Ausbau und Oberflächen: Holzböden, Parkett, Korkbeläge, Linoleum (Leinöl), Holz- und Bambusverkleidungen.\n- Dach und Fassade: Holzschindeln, Reet (Schilfrohr) als Dachdeckung.\n- Hilfs- und Anstrichstoffe: Naturöle, Naturharze, Pflanzenfarben.",
  "source": "Baustofftechnik · Naturbaustoffe · Frage 10",
  "sketch": false
 },
 {
  "id": "bs011",
  "path": "baustofftechnik",
  "category": "Naturbaustoffe",
  "question": "Benennen Sie die wesentlichen Stärken und Schwächen des Baustoffes Stroh.",
  "answer": "Stroh ist ein landwirtschaftliches Nebenprodukt, das vor allem als gepresster Ballen zur Dämmung und Ausfachung im Holzbau eingesetzt wird.\nStärken:\n- Sehr geringer Primärenergieinhalt, regional und preiswert verfügbar, CO2-Speicher.\n- Gutes Wärmedämmvermögen bei ausreichender Schichtdicke (Ballen).\n- Feuchteregulierend, recycelbar bzw. kompostierbar.\nSchwächen:\n- Sehr feuchteempfindlich, Fäulnis- und Schimmelgefahr, daher dauerhaft trockener Einbau und Schutz vor Nässe zwingend.\n- Brennbar im losen Zustand, jedoch verputzt brandhemmend, weil dichte Ballen schlecht durchbrennen.\n- Schädlings- und Nagerbefall möglich.\n- Große Schichtdicken nötig, schwankende Qualität, begrenzte Tragfähigkeit (meist nicht tragend, sondern dämmend).",
  "source": "Baustofftechnik · Naturbaustoffe · Frage 11",
  "sketch": false
 },
 {
  "id": "bs012",
  "path": "baustofftechnik",
  "category": "Naturbaustoffe",
  "question": "Benennen Sie die wesentlichen Stärken und Schwächen des Baustoffes Lehm.",
  "answer": "Lehm ist ein mineralischer Naturbaustoff aus Ton, Schluff und Sand, eingesetzt als Stampflehm, Lehmstein, Lehmputz oder Ausfachung.\nStärken:\n- Sehr geringer Primärenergieinhalt, da nur getrocknet, nicht gebrannt, fast überall verfügbar.\n- Hervorragende Feuchtepufferung, reguliert die Raumluftfeuchte und sorgt für gesundes Raumklima.\n- Hohe Wärmespeicherfähigkeit (Masse), nicht brennbar, schadstofffrei.\n- Vollständig wiederverwendbar, da nur durch Trocknung verfestigt (reversibel).\nSchwächen:\n- Nicht wasserfest, quillt und erweicht bei Nässe, daher konstruktiver Schutz (Sockel, Dachüberstand) nötig.\n- Geringe Zug- und Biegefestigkeit, vor allem für Druckbeanspruchung geeignet.\n- Schwindrisse beim Trocknen, lange Trocknungszeiten, hohes Eigengewicht und arbeitsintensive Verarbeitung.",
  "source": "Baustofftechnik · Naturbaustoffe · Frage 12",
  "sketch": false
 },
 {
  "id": "bs013",
  "path": "baustofftechnik",
  "category": "Holz",
  "question": "Benennen Sie die wesentlichen Stärken und Schwächen des Baustoffes Holz.",
  "answer": "Stärken:\n- Nachwachsend, geringer Primärenergieinhalt, CO2-Speicher.\n- Hohe Festigkeit bei geringem Eigengewicht (gutes Verhältnis von Tragfähigkeit zu Masse), trägt Zug und Druck.\n- Geringe Wärmeleitfähigkeit, dämmt selbst mit.\n- Gut und schnell zu bearbeiten, vorfertigbar, trockene Bauweise, recycelbar.\n- Berechenbares Brandverhalten durch gleichmäßigen Abbrand.\nSchwächen:\n- Feuchteempfindlich, quillt und schwindet, Gefahr von Fäulnis, Pilzen und Insektenbefall, daher konstruktiver Holzschutz nötig.\n- Anisotrop (Eigenschaften richtungsabhängig zur Faser), inhomogen durch Äste und Risse.\n- Brennbar, erfordert Brandschutznachweise.\n- Begrenzte Bauteilabmessungen aus Vollholz, Schwankungen durch natürlichen Ursprung.",
  "source": "Baustofftechnik · Holz · Frage 13",
  "sketch": false
 },
 {
  "id": "bs014",
  "path": "baustofftechnik",
  "category": "Holz",
  "question": "Bewerten Sie den Baustoff Holz vor dem Hintergrund der Nachhaltigkeit.",
  "answer": "Holz ist aus Nachhaltigkeitssicht einer der günstigsten Baustoffe, sofern es aus nachhaltiger Forstwirtschaft stammt (z. B. FSC, PEFC).\nÖkologisch: nachwachsend, sehr niedriger Primärenergieinhalt, bindet Kohlenstoff über die gesamte Nutzungsdauer (CO2-Senke), erfüllt die Konsistenzstrategie naturverträglicher Kreisläufe. Es ist recycel- bzw. energetisch verwertbar.\nÖkonomisch: leicht, schnell und vorgefertigt zu bauen, geringe Transportlasten, lange Nutzungsdauer bei richtigem Schutz.\nSozial: warme, behagliche Oberflächen, gesundes Raumklima, hohe Akzeptanz und Baukultur.\nVoraussetzung ist, dass nur so viel geerntet wird, wie nachwächst, kurze Transportwege bestehen und das Holz dauerhaft geschützt eingebaut wird. Bei Verbrennung am Lebensende wird der gespeicherte Kohlenstoff wieder frei, weshalb lange Nutzung und Kaskadennutzung sinnvoll sind.",
  "source": "Baustofftechnik · Holz · Frage 14",
  "sketch": false
 },
 {
  "id": "bs015",
  "path": "baustofftechnik",
  "category": "Holz",
  "question": "Benennen Sie die wesentlichen Unterschiede von Holz und Holzwerkstoffen.",
  "answer": "Holz (Vollholz) ist der natürlich gewachsene Werkstoff. Es ist anisotrop, also richtungsabhängig zur Faser, inhomogen durch Äste, Risse und Wuchsfehler, in den Abmessungen durch den Baumquerschnitt begrenzt und quillt bzw. schwindet stark.\nHolzwerkstoffe entstehen durch Zerlegen des Holzes (Furniere, Späne, Fasern) und erneutes Verleimen oder Verpressen. Dadurch werden natürliche Schwächen ausgeglichen:\n- Gleichmäßigere, homogenere Eigenschaften und geringeres Quell- und Schwindverhalten.\n- Große Abmessungen unabhängig vom Baumquerschnitt (Platten, lange Träger).\n- Gezielt einstellbare Festigkeit und Formstabilität (z. B. kreuzweise verleimte Lagen).\nNachteile sind der zusätzliche Energie- und Klebstoffeinsatz (Bindemittel, mögliche Emissionen) und die erschwerte Trennung im Recycling. Beispiele für Holzwerkstoffe: Sperrholz, OSB, Spanplatte, Faserplatte (MDF, HDF), Brettsperrholz (CLT), Furnierschichtholz (LVL).",
  "source": "Baustofftechnik · Holz · Frage 15",
  "sketch": false
 },
 {
  "id": "bs016",
  "path": "baustofftechnik",
  "category": "Holz",
  "question": "Welche Rolle spielt Holz im Zusammenhang des Kohlenstoffzyklus?",
  "answer": "Bäume entziehen der Atmosphäre beim Wachstum über die Photosynthese CO2 und binden den Kohlenstoff in der Holzmasse. Etwa die Hälfte des Trockengewichts von Holz besteht aus Kohlenstoff.\nWird das Holz verbaut, bleibt dieser Kohlenstoff über die gesamte Nutzungsdauer im Bauwerk gespeichert. Das Gebäude wirkt damit als Kohlenstoffspeicher (Senke) und entlastet die Atmosphäre vorübergehend.\nAm Lebensende wird der Kohlenstoff durch Verrottung oder Verbrennung wieder als CO2 frei, jedoch nur die Menge, die zuvor gebunden wurde, der Kreislauf ist also geschlossen (klimaneutral, sofern nachwächst).\nKlimavorteil entsteht zusätzlich, wenn Holz energieintensive Baustoffe wie Stahl oder Beton ersetzt (Substitutionseffekt). Lange Nutzungsdauer und Kaskadennutzung halten den Kohlenstoff möglichst lange aus der Atmosphäre fern.",
  "source": "Baustofftechnik · Holz · Frage 16",
  "sketch": false
 },
 {
  "id": "bs017",
  "path": "baustofftechnik",
  "category": "Holz",
  "question": "Welche Problemstellungen müssen Sie im Hinblick auf die Materialanwendung im Holzbau berücksichtigen?",
  "answer": "Wesentliche Problemstellungen im Holzbau:\n- Feuchteschutz: Holz quillt und schwindet, bei dauerhafter Feuchte drohen Fäulnis und Pilzbefall. Konstruktiver Holzschutz hat Vorrang, also Abstand zum Boden, Dachüberstände, Hinterlüftung und das Vermeiden von Tauwasser.\n- Brandschutz: Holz ist brennbar, nötig sind Nachweise über Abbrandrate und Querschnitt, Kapselung oder Bekleidung je nach Gebäudeklasse.\n- Schallschutz: leichte Bauweise überträgt Luft- und Trittschall, daher Masse, mehrschalige Aufbauten und Entkopplung einplanen.\n- Holzschutz gegen Insekten und Pilze, konstruktiv vor chemisch.\n- Anisotropie und Schwinden: Verbindungen und Anschlüsse so ausbilden, dass Quell- und Schwindbewegungen aufgenommen werden.\n- Verbindungstechnik und Detailausbildung, Luftdichtheit und Maßhaltigkeit, sowie Schutz während der Bauphase vor Witterung.",
  "source": "Baustofftechnik · Holz · Frage 17",
  "sketch": false
 },
 {
  "id": "bs018",
  "path": "baustofftechnik",
  "category": "Holz",
  "question": "Beschreiben Sie den Unterschied von Konstruktionsvollholz (KVH) und Brettschichtholz (BSH).",
  "answer": "Konstruktionsvollholz (KVH) ist technisch getrocknetes, gehobeltes Vollholz aus einem Stück, das in der Länge keilgezinkt gestoßen wird. Es besteht also aus einem durchgehenden Querschnitt, ist auf definierte Holzfeuchte (etwa 15 Prozent) getrocknet, sortiert und maßhaltig. Einsatz für gerade Bauteile mittlerer Spannweite wie Sparren, Pfetten, Ständer.\nBrettschichtholz (BSH, Leimholz) entsteht durch flächiges Verleimen mehrerer faserparallel angeordneter Brettlamellen. Dadurch ergibt sich:\n- Sehr große, frei wählbare Querschnitte und Längen, große Spannweiten.\n- Hohe Formstabilität, geringes Quellen und Schwinden, höhere und gleichmäßigere Festigkeit, da Äste und Fehler verteilt sind.\n- Möglichkeit gekrümmter Bauteile (gebogene Träger, Bögen).\nKurz: KVH ist ein durchgehender Vollholzquerschnitt für Standardbauteile, BSH ist verleimt aus Lamellen für hohe Lasten, große Spannweiten und Sonderformen.",
  "source": "Baustofftechnik · Holz · Frage 18",
  "sketch": false
 },
 {
  "id": "bs019",
  "path": "baustofftechnik",
  "category": "Holz",
  "question": "Welche Konstruktionsarten aus Holz kennen Sie? Beschreiben Sie die Prinzipien.",
  "answer": "Wesentliche Holzbauarten und ihre Prinzipien:\n- Blockbau: waagerecht übereinander geschichtete Vollholzbohlen oder Balken bilden zugleich Wand und Tragwerk, an den Ecken verkämmt. Massiv, traditionell, hoher Holzverbrauch, Setzungen durch Schwinden.\n- Fachwerkbau (Ständer- und Riegelbau): tragendes Gerüst aus Schwelle, Pfosten, Riegel und Streben, die Gefache werden ausgefacht (Lehm, Ziegel). Sichtbares Holzskelett, lastabtragende Streben gegen Aussteifung.\n- Holzrahmen- bzw. Holzständerbau: Wände aus einem Rippengerüst (Ständer im Raster), beidseitig beplankt (z. B. OSB, Gipsplatten), Gefache gedämmt. Leichte, hoch vorgefertigte Tafelbauweise, die Beplankung steift aus.\n- Holzskelettbau: weit gestelltes Tragsystem aus Stützen und Trägern (oft BSH), die Lasten punktförmig abtragen, Wände sind nichttragende Ausfachung. Große, frei einteilbare Grundrisse und Öffnungen.\n- Holzmassivbau: flächige Massivelemente, vor allem Brettsperrholz (CLT) aus kreuzweise verleimten Lagen, als tragende Wände und Decken. Hohe Tragfähigkeit, Aussteifung und Speichermasse, sehr maßhaltig und schnell montierbar.",
  "source": "Baustofftechnik · Holz · Frage 19",
  "sketch": false
 },
 {
  "id": "bs020",
  "path": "baustofftechnik",
  "category": "Metalle",
  "question": "Benennen Sie die wesentlichen Stärken und Schwächen des Baustoffes Stahl.",
  "answer": "Stahl ist ein homogener, isotroper Werkstoff mit hoher Festigkeit bei Zug und Druck.\nStärken:\n- Sehr hohe Zug- und Druckfestigkeit bei geringem Querschnitt, dadurch schlanke Bauteile und große Spannweiten.\n- Duktil, kündigt Versagen durch plastische Verformung an (Fließen statt Sprödbruch).\n- Vorfertigung im Werk, schnelle und trockene Montage, gut fügbar (Schweißen, Schrauben).\n- Sortenrein und ohne Qualitätsverlust recycelbar.\nSchwächen:\n- Sehr energieintensive Herstellung mit hoher CO2-Last.\n- Korrosionsanfällig, braucht Korrosionsschutz (Verzinken, Beschichtung).\n- Hohe Wärmeleitfähigkeit, wirkt als Wärmebrücke.\n- Im Brandfall rascher Festigkeitsverlust ab etwa 500 Grad Celsius, daher Brandschutzbekleidung nötig.",
  "source": "Baustofftechnik · Metalle · Frage 20",
  "sketch": false
 },
 {
  "id": "bs021",
  "path": "baustofftechnik",
  "category": "Metalle",
  "question": "Benennen Sie die wesentlichen Einsatzgebiete von Metallen im Bauwesen.",
  "answer": "Metalle werden im Bauwesen tragend und ausbauend eingesetzt:\n- Tragwerke aus Baustahl: Stützen, Träger, Fachwerke, Hallen, Brücken, Geschossbauten.\n- Bewehrung im Stahlbeton (Betonstahl) und Spannstahl im Spannbeton.\n- Verbindungs- und Befestigungsmittel: Schrauben, Nägel, Dübel, Anker, Bleche.\n- Fassaden und Dachdeckungen: Bleche und Profile aus Zink, Kupfer, Aluminium, Edelstahl.\n- Fenster- und Pfosten-Riegel-Konstruktionen aus Aluminium oder Stahl.\n- Gebäudetechnik: Rohrleitungen aus Kupfer, Stahl, Edelstahl.\nNeben Stahl sind Aluminium (leicht, korrosionsbeständig), Kupfer und Zink (Dach, Fassade) die wichtigsten Baumetalle.",
  "source": "Baustofftechnik · Metalle · Frage 21",
  "sketch": false
 },
 {
  "id": "bs022",
  "path": "baustofftechnik",
  "category": "Metalle",
  "question": "Bewerten Sie den Baustoff Stahl vor dem Hintergrund der Nachhaltigkeit.",
  "answer": "Stahl ist ökologisch ambivalent.\nNachteilig: Die Primärerzeugung im Hochofen ist sehr energieintensiv und verursacht hohe CO2-Emissionen, der Primärenergieinhalt (graue Energie) ist hoch. Eisenerz ist zudem ein endlicher Rohstoff.\nVorteilhaft: Stahl ist sortenrein und nahezu vollständig recycelbar, ohne dass die Materialqualität sinkt. Schrott wird im Elektrolichtbogenofen mit deutlich geringerem Energieaufwand wieder eingeschmolzen. Die hohe Festigkeit erlaubt materialsparende, leichte Konstruktionen, und geschraubte Verbindungen sind rückbaubar und wiederverwendbar.\nIn der Gesamtbilanz hängt die Nachhaltigkeit stark vom Recyclinganteil und der Herstellungsroute ab. Hohe Dauerhaftigkeit, Rückbaubarkeit und Wiederverwendung verbessern die Bilanz deutlich.",
  "source": "Baustofftechnik · Metalle · Frage 22",
  "sketch": false
 },
 {
  "id": "bs023",
  "path": "baustofftechnik",
  "category": "Beton",
  "question": "Benennen Sie die wesentlichen Stärken und Schwächen des Materials Beton.",
  "answer": "Beton ist ein künstlicher Stein aus Zement, Gesteinskörnung und Wasser.\nStärken:\n- Sehr hohe Druckfestigkeit.\n- Frei formbar, da im plastischen Zustand verarbeitet und in Schalung gegossen.\n- Dauerhaft, witterungs- und feuerbeständig (nicht brennbar).\n- Hohe Rohdichte und Masse, dadurch gute Wärmespeicherung und guter Schallschutz.\n- Wirtschaftlich, Ausgangsstoffe regional verfügbar.\nSchwächen:\n- Geringe Zugfestigkeit, deshalb in der Regel Bewehrung als Stahlbeton nötig.\n- Hohe CO2-Last durch die Zementherstellung.\n- Hohes Eigengewicht.\n- Schlechte Wärmedämmeigenschaften, daher zusätzliche Dämmung erforderlich.\n- Schwierig zu trennen und zu recyceln (Verbundwerkstoff).",
  "source": "Baustofftechnik · Beton · Frage 23",
  "sketch": false
 },
 {
  "id": "bs024",
  "path": "baustofftechnik",
  "category": "Beton",
  "question": "Bewerten Sie den Baustoff Beton vor dem Hintergrund der Nachhaltigkeit.",
  "answer": "Beton ist wegen seiner Menge der ökologisch kritischste Massenbaustoff.\nNachteilig: Die Zementherstellung verursacht sehr hohe CO2-Emissionen, sowohl energiebedingt durch das Brennen als auch prozessbedingt durch die Kalzinierung. Der Sandverbrauch ist hoch, und der Verbundwerkstoff aus Beton und Stahl lässt sich nur schwer sortenrein trennen.\nVorteilhaft: Beton ist sehr dauerhaft und langlebig, was über die Nutzungsdauer entlastet. Seine Masse kann zur Wärmespeicherung genutzt werden. Verbesserungen sind möglich durch Zemente mit reduziertem Klinkeranteil, durch Recyclingbeton (R-Beton mit rezyklierter Gesteinskörnung) und durch materialsparende Bauteilgeometrien.\nNachhaltig ist Beton vor allem dort, wo seine spezifischen Eigenschaften wie Tragfähigkeit, Masse und Dauerhaftigkeit wirklich gebraucht werden, und nicht im Übermaß eingesetzt wird.",
  "source": "Baustofftechnik · Beton · Frage 24",
  "sketch": false
 },
 {
  "id": "bs025",
  "path": "baustofftechnik",
  "category": "Beton",
  "question": "Erläutern Sie den Unterschied zwischen energiebedingten und prozessbedingten Emissionen. Wieso ist dies beim Beton relevant?",
  "answer": "Energiebedingte Emissionen entstehen durch den Energieeinsatz, also durch das Verbrennen von Brennstoffen zur Erzeugung der Prozesswärme. Sie lassen sich durch effizientere Öfen und alternative oder regenerative Brennstoffe senken.\nProzessbedingte Emissionen entstehen direkt aus der chemischen Reaktion des Herstellungsprozesses, unabhängig vom Brennstoff. Sie lassen sich nicht durch andere Energieträger vermeiden.\nBeim Beton ist das relevant, weil die Zementherstellung beide Anteile vereint. Beim Brennen des Kalksteins zu Zementklinker läuft die Kalzinierung ab: Calciumcarbonat (CaCO3) wird zu Calciumoxid (CaO) und Kohlendioxid (CO2) zersetzt. Dieses CO2 wird zwangsläufig frei und macht etwa 60 Prozent der gesamten Zement-Emissionen aus. Selbst eine vollständig CO2-freie Energieversorgung beseitigt diesen prozessbedingten Anteil nicht. Deshalb setzen Minderungsstrategien an der Reduzierung des Klinkeranteils an.",
  "source": "Baustofftechnik · Beton · Frage 25",
  "sketch": false
 },
 {
  "id": "bs026",
  "path": "baustofftechnik",
  "category": "Beton",
  "question": "Beschreiben Sie den Aufbau einer Stahlbetonwand und bewerten Sie die einzelnen Schichten im Hinblick auf ihre Materialverwendung.",
  "answer": "Eine gedämmte Stahlbetonaußenwand ist von außen nach innen typischerweise aufgebaut:\n- Außenputz oder Fassadenbekleidung: schützt vor Schlagregen und Witterung.\n- Wärmedämmung (zum Beispiel Mineralwolle, Holzfaser oder EPS): trägt fast den gesamten Wärmeschutz, da Stahlbeton selbst kaum dämmt. Sie liegt außen, damit die speichernde Masse warm bleibt und Wärmebrücken reduziert werden.\n- Tragende Stahlbetonwand (Beton mit Bewehrung): übernimmt Lastabtrag und Aussteifung. Der Beton trägt die Druckkräfte, die Stahlbewehrung die Zugkräfte. Die Masse wirkt schall- und wärmespeichernd.\n- Innenputz: glättet die Oberfläche und kann luftdichtend wirken.\nBewertung: Jede Schicht erfüllt eine klare Funktion (Schutz, Dämmen, Tragen, Oberfläche). Materialeffizient ist es, das energieintensive Material Stahlbeton nur für die Tragfunktion zu verwenden und Wärmeschutz über die leichte Dämmschicht zu lösen, statt die Wand allein über ihre Dicke zu dämmen.",
  "source": "Baustofftechnik · Beton · Frage 26",
  "sketch": false
 },
 {
  "id": "bs027",
  "path": "baustofftechnik",
  "category": "Beton",
  "question": "Welche Betonarten kennen Sie?",
  "answer": "Betonarten lassen sich nach Rohdichte, Bewehrung und besonderen Eigenschaften unterscheiden:\n- Normalbeton: Rohdichte etwa 2000 bis 2600 kg/m3, der Standardbeton.\n- Leichtbeton: Rohdichte unter 2000 kg/m3, mit porigen Zuschlägen (zum Beispiel Blähton), bessere Wärmedämmung.\n- Schwerbeton: Rohdichte über 2600 kg/m3, mit schweren Zuschlägen, etwa für Strahlenschutz.\n- Stahlbeton: bewehrter Beton, der Zugkräfte über die Bewehrung aufnimmt.\n- Spannbeton: mit vorgespannter Bewehrung, für große Spannweiten und geringe Durchbiegung.\n- Faserbeton: mit Stahl-, Glas- oder Kunststofffasern zur Erhöhung der Zähigkeit.\n- Sichtbeton: gestalterisch hochwertige, sichtbar belassene Betonoberfläche.\n- Recyclingbeton (R-Beton): mit rezyklierter Gesteinskörnung aus Bauschutt.",
  "source": "Baustofftechnik · Beton · Frage 27",
  "sketch": false
 },
 {
  "id": "bs028",
  "path": "baustofftechnik",
  "category": "Kontext und Gebäude",
  "question": "Welche Bedeutung hat die geographische Lage eines Gebäudes für die Entwurfsplanung?",
  "answer": "Die geographische Lage bestimmt die klimatischen Randbedingungen, die ein Entwurf beantworten muss. Breitengrad und Klimazone legen Temperaturbereich, Sonnenstand, solare Einstrahlung, Niederschlag und Hauptwindrichtung fest. Daraus folgen Entscheidungen zu Orientierung, Kompaktheit (A/V-Verhältnis), Größe und Lage der Fensteröffnungen, Verschattung sowie Maß und Lage der Dämmung.\nIn kühlen Klimazonen wie Mitteleuropa stehen Wärmeschutz und solare Gewinne im Vordergrund, in heißen Regionen Verschattung, Speichermasse und Kühlung. Auch Topographie, Höhenlage, Vegetation und die örtlich verfügbaren Baustoffe beeinflussen den Entwurf. Ein klimagerechter Entwurf nutzt die Standortbedingungen aktiv und senkt so den Energiebedarf.",
  "source": "Baustofftechnik · Kontext und Gebäude · Frage 28",
  "sketch": false
 },
 {
  "id": "bs029",
  "path": "baustofftechnik",
  "category": "Kontext und Gebäude",
  "question": "Welche Bedeutung haben traditionelle Bauweisen und -techniken?",
  "answer": "Traditionelle Bauweisen sind über Generationen an Klima, Standort und regional verfügbare Baustoffe angepasst. Sie zeigen erprobte, ressourcensparende Lösungen, die ohne fossile Energie auskommen, etwa massive Speicherbauweisen mit kleinen Öffnungen in heißen Regionen oder kompakte, gut dämmende Holz- und Lehmbauten in kühlen Regionen.\nIhre Bedeutung liegt darin, dass sie lokale Identität und Baukultur prägen und zugleich Vorbild für nachhaltiges, klimagerechtes Bauen sind. Sie nutzen meist nachwachsende oder regionale Materialien (Holz, Lehm, Naturstein, Stroh) mit geringer grauer Energie und kurzen Transportwegen. Für den heutigen Entwurf liefern sie Prinzipien wie passive Klimatisierung, Materialgerechtigkeit und Reparierbarkeit, die mit moderner Bautechnik weiterentwickelt werden können.",
  "source": "Baustofftechnik · Kontext und Gebäude · Frage 29",
  "sketch": false
 },
 {
  "id": "bs030",
  "path": "baustofftechnik",
  "category": "Kontext und Gebäude",
  "question": "Erläutern Sie Ihre Kenntnisse zum Sonnenstand.",
  "answer": "Der Sonnenstand beschreibt die Position der Sonne am Himmel und wird durch zwei Winkel angegeben:\n- Azimut: die Himmelsrichtung der Sonne, gemessen in der Horizontalebene. Mittags im Süden steht die Sonne am höchsten.\n- Höhenwinkel (Elevation): der Winkel der Sonne über dem Horizont.\nDer Sonnenstand ändert sich über den Tag (morgens im Osten, mittags im Süden, abends im Westen) und über das Jahr. Im Sommer steht die Sonne hoch und der Höhenwinkel ist groß, im Winter steht sie flach und der Höhenwinkel ist klein. Die Tageslänge und der Einstrahlungswinkel hängen vom Breitengrad ab.\nFür den Entwurf ist dies wichtig, um Orientierung, solare Gewinne und Verschattung zu planen: Ein fester Dachüberstand oder ein Vordach kann die hochstehende Sommersonne abhalten und die flache Wintersonne dennoch hereinlassen.",
  "source": "Baustofftechnik · Kontext und Gebäude · Frage 30",
  "sketch": false
 },
 {
  "id": "bs031",
  "path": "baustofftechnik",
  "category": "Kontext und Gebäude",
  "question": "Erläutern Sie die Abhängigkeiten von Gebäudeorientierung und Nutzung.",
  "answer": "Die Orientierung der Räume sollte zu ihrer Nutzung und zum Tagesverlauf der Sonne passen, um solare Gewinne und Tageslicht sinnvoll zu nutzen.\n- Süden: hohe solare Gewinne, gut für Wohn- und Aufenthaltsräume, im Sommer ist Verschattung nötig.\n- Osten: Morgensonne, geeignet für Schlaf- und Frühstücksräume.\n- Westen: Nachmittags- und Abendsonne, kann im Sommer zu Überhitzung führen.\n- Norden: kein direktes Sonnenlicht, gleichmäßiges Licht, geeignet für Nebenräume, Lager, Treppenhäuser oder Arbeitsräume mit blendfreiem Licht (Ateliers).\nGroße Fensterflächen werden bevorzugt nach Süden gelegt, um im Winter Wärme zu gewinnen, nach Norden werden sie klein gehalten, um Wärmeverluste zu begrenzen. So verknüpft eine gute Zonierung Raumnutzung, Belichtung und Energiebedarf.",
  "source": "Baustofftechnik · Kontext und Gebäude · Frage 31",
  "sketch": false
 },
 {
  "id": "bs032",
  "path": "baustofftechnik",
  "category": "Wärmeschutz",
  "question": "Erläutern Sie die Bedeutung des Lambda-Wertes (λ) für den Wärmeschutz.",
  "answer": "Der Lambda-Wert (λ) ist die Wärmeleitfähigkeit eines Materials, angegeben in W/(m·K). Er beschreibt, wie viel Wärme ein Stoff bei gegebenem Temperaturunterschied leitet, und ist eine reine Materialkenngröße, unabhängig von der Bauteildicke.\nJe kleiner der λ-Wert, desto schlechter leitet das Material Wärme und desto besser dämmt es. Dämmstoffe haben sehr kleine Werte (etwa 0,02 bis 0,045 W/(m·K)), Beton oder Metall sehr hohe.\nDer λ-Wert ist die Grundlage für die weitere Berechnung des Wärmeschutzes: Aus ihm und der Schichtdicke d ergibt sich der Wärmedurchlasswiderstand R = d/λ, der wiederum in den U-Wert eingeht. Für guten Wärmeschutz wählt man Materialien mit niedrigem λ-Wert in ausreichender Dicke.",
  "source": "Baustofftechnik · Wärmeschutz · Frage 32",
  "sketch": false
 },
 {
  "id": "bs033",
  "path": "baustofftechnik",
  "category": "Wärmeschutz",
  "question": "Erläutern Sie den Wärmedurchlasswiderstand R und den Wärmedurchgangskoeffizienten U.",
  "answer": "Der Wärmedurchlasswiderstand R beschreibt den Widerstand einer Bauteilschicht gegen den Wärmedurchgang. Er wird aus Schichtdicke und Wärmeleitfähigkeit berechnet: R = d/λ, Einheit m²K/W. Je dicker die Schicht und je kleiner der λ-Wert, desto größer R und desto besser die Dämmwirkung. Bei mehrschichtigen Bauteilen addieren sich die Einzelwiderstände.\nDer Wärmedurchgangskoeffizient U (früher k-Wert) beschreibt den gesamten Wärmedurchgang durch ein Bauteil einschließlich der Wärmeübergänge an beiden Oberflächen. Er ist der Kehrwert des gesamten Wärmedurchgangswiderstands: U = 1/R_T, Einheit W/(m²K). R_T umfasst die inneren und äußeren Wärmeübergangswiderstände (Rsi, Rse) und alle Schichtwiderstände.\nDer U-Wert gibt an, wie viel Wärme je Quadratmeter und Kelvin Temperaturdifferenz verloren geht. Ein kleiner U-Wert bedeutet guten Wärmeschutz und geringe Verluste.",
  "source": "Baustofftechnik · Wärmeschutz · Frage 33",
  "sketch": false
 },
 {
  "id": "bs034",
  "path": "baustofftechnik",
  "category": "Wärmeschutz",
  "question": "Welchen Zusammenhang gibt es zwischen Temperatur und Luftfeuchte?",
  "answer": "Warme Luft kann mehr Wasserdampf aufnehmen als kalte Luft. Die maximal mögliche Wasserdampfmenge, die Sättigungsfeuchte, steigt mit der Temperatur an.\nDie relative Luftfeuchte gibt an, wie viel Prozent dieser maximal möglichen Menge die Luft bei der jeweiligen Temperatur tatsächlich enthält. Kühlt feuchte Luft ab, sinkt die Sättigungsgrenze, während der absolute Wasserdampfgehalt zunächst gleich bleibt. Dadurch steigt die relative Luftfeuchte an.\nErreicht sie 100 Prozent, ist die Luft gesättigt. Diese Temperatur ist der Taupunkt. Kühlt die Luft weiter ab oder trifft sie auf eine kältere Oberfläche, fällt der überschüssige Wasserdampf als Tauwasser (Kondensat) aus. Das ist die Ursache für Schwitzwasser an kalten Bauteilen und für Tauwasser in Bauteilen, ein zentraler Zusammenhang für Wärme- und Feuchteschutz.",
  "source": "Baustofftechnik · Wärmeschutz · Frage 34",
  "sketch": false
 },
 {
  "id": "bs035",
  "path": "baustofftechnik",
  "category": "Wärmeschutz",
  "question": "Welche Bedeutung hat der Wärmeschutz für das Bauen in unserer Region?",
  "answer": "In Mitteleuropa herrscht ein gemäßigtes, im Winter kaltes Klima mit langer Heizperiode. Der Wärmeschutz hat hier große Bedeutung, weil ein erheblicher Teil des Energieverbrauchs auf das Heizen von Gebäuden entfällt.\nGuter Wärmeschutz senkt die Heizwärmeverluste und damit Energiebedarf, Kosten und CO2-Emissionen. Er ist in Deutschland gesetzlich durch das Gebäudeenergiegesetz (GEG) geregelt, das Mindestanforderungen an U-Werte und an den Gesamtenergiebedarf stellt.\nNeben Energieeinsparung dient der Wärmeschutz auch der Behaglichkeit (warme Innenoberflächen, keine kalte Zugluft) und dem Bauschutz: Ausreichend gedämmte Bauteile halten ihre inneren Oberflächen warm und vermeiden so Tauwasser und Schimmelbildung. Für unsere Region ist Wärmeschutz daher Voraussetzung für energieeffizientes, gesundes und dauerhaftes Bauen.",
  "source": "Baustofftechnik · Wärmeschutz · Frage 35",
  "sketch": false
 },
 {
  "id": "bs036",
  "path": "baustofftechnik",
  "category": "Wärmeschutz",
  "question": "Nennen Sie die wichtigsten Wärmeschutzmaßnahmen.",
  "answer": "Die wichtigsten Wärmeschutzmaßnahmen betreffen die gesamte Gebäudehülle:\n- Dämmung der opaken Bauteile: Außenwände, Dach beziehungsweise oberste Geschossdecke und Kellerdecke beziehungsweise Bodenplatte mit ausreichend dicker Dämmschicht (niedriger λ-Wert).\n- Hochwertige Fenster und Türen: Wärmeschutzverglasung (Zwei- oder Dreischeiben) und gedämmte Rahmen mit niedrigem U-Wert.\n- Vermeidung von Wärmebrücken durch durchdachte Detailausbildung.\n- Luftdichte Gebäudehülle, um Wärmeverluste durch Konvektion zu vermeiden (Nachweis per Blower-Door).\n- Kompakter Baukörper mit günstigem A/V-Verhältnis, um die wärmeübertragende Fläche klein zu halten.\n- Ergänzend kontrollierte Lüftung mit Wärmerückgewinnung, um Lüftungswärmeverluste zu mindern.\nDie passiven baulichen Maßnahmen (Dämmung, Fenster, Luftdichtheit, Kompaktheit) stehen dabei an erster Stelle.",
  "source": "Baustofftechnik · Wärmeschutz · Frage 36",
  "sketch": false
 },
 {
  "id": "bs037",
  "path": "baustofftechnik",
  "category": "Wärmeschutz",
  "question": "Welche Bedeutung für den Wärmeschutz hat die Anordnung der Fensteröffnungen in einem Gebäude?",
  "answer": "Fenster sind die wärmetechnisch schwächsten Flächen der Gebäudehülle, ihr U-Wert ist deutlich höher als der opaker Wandflächen. Gleichzeitig lassen sie solare Energie und Tageslicht herein. Ihre Anordnung beeinflusst daher die Wärmebilanz erheblich.\n- Nach Süden orientierte Fenster bringen im Winter solare Gewinne, die die Verluste teilweise ausgleichen. Hier sind größere Flächen sinnvoll, im Sommer ist jedoch Verschattung nötig, um Überhitzung zu vermeiden.\n- Nach Norden gerichtete Fenster bringen kaum solare Gewinne, sondern überwiegend Verluste. Sie sollten klein gehalten werden.\n- Ost- und Westfenster liefern Morgen- und Abendsonne, Westfenster bergen sommerliches Überhitzungsrisiko.\nEine sinnvolle Verteilung mit größeren Flächen im Süden und kleineren im Norden optimiert die Bilanz aus solaren Gewinnen und Wärmeverlusten.",
  "source": "Baustofftechnik · Wärmeschutz · Frage 37",
  "sketch": false
 },
 {
  "id": "bs038",
  "path": "baustofftechnik",
  "category": "Wärmeschutz",
  "question": "Was halten Sie von Innendämmungen bei denkmalgeschützten Gebäuden?",
  "answer": "Bei denkmalgeschützten Gebäuden ist die Innendämmung oft die einzige Möglichkeit, weil eine Außendämmung die schützenswerte Fassade verdecken würde. Sie ist damit ein sinnvoller Kompromiss zwischen Denkmalschutz und energetischer Verbesserung, jedoch bauphysikalisch anspruchsvoll.\nDas zentrale Problem ist das Tauwasserrisiko: Die Innendämmung hält die dahinterliegende Wand kalt, weil die wärmespeichernde Masse vom beheizten Raum abgekoppelt wird. Die Taupunkttemperatur kann sich in die Konstruktion verlagern, sodass an der Grenze zwischen Dämmung und Altwand Tauwasser ausfallen und Feuchteschäden oder Schimmel begünstigen kann. Hinzu kommt, dass bestehende Wärmebrücken (zum Beispiel einbindende Decken und Innenwände) verstärkt wirken.\nDeshalb sind Innendämmungen möglich, müssen aber feuchtetechnisch sorgfältig geplant werden, etwa mit kapillaraktiven, diffusionsoffenen Dämmsystemen und einer luftdichten Ausführung. Ein hygrothermischer Nachweis ist ratsam.",
  "source": "Baustofftechnik · Wärmeschutz · Frage 38",
  "sketch": false
 },
 {
  "id": "bs039",
  "path": "baustofftechnik",
  "category": "Wärmeschutz",
  "question": "Welche Arten von Wärmebrücken kennen Sie? Erläutern Sie die Unterschiede.",
  "answer": "Wärmebrücken sind örtlich begrenzte Bereiche der Gebäudehülle mit erhöhtem Wärmeabfluss. Dort sinkt die innere Oberflächentemperatur, was Energieverluste vergrößert und Tauwasser- und Schimmelbildung begünstigt. Man unterscheidet:\n- Geometrische Wärmebrücken: Sie entstehen durch die Form des Bauteils, wenn die wärmeabgebende Außenfläche größer ist als die aufnehmende Innenfläche, zum Beispiel an Gebäudeecken oder Kanten.\n- Materialbedingte (stoffliche) Wärmebrücken: Sie entstehen, wenn ein gut wärmeleitendes Material die Dämmebene durchdringt, zum Beispiel eine Stahlstütze oder ein Betonsturz in einer gedämmten Wand.\n- Konstruktive Wärmebrücken: Sie entstehen durch die Art der konstruktiven Durchdringung der Dämmebene, zum Beispiel eine auskragende Balkonplatte aus Stahlbeton oder einbindende Decken und Wände.\nIn der Praxis treten die Typen oft kombiniert auf, etwa an der auskragenden Balkonplatte (konstruktiv und geometrisch). Wärmebrücken werden durch Dämmung, thermische Trennung (zum Beispiel Iso-Körbe) und sorgfältige Detailplanung minimiert.",
  "source": "Baustofftechnik · Wärmeschutz · Frage 39",
  "sketch": false
 },
 {
  "id": "bs040",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Welche Arten der Feuchteeinwirkung auf Gebäude kennen Sie?",
  "answer": "Feuchte wirkt aus mehreren Richtungen auf ein Gebäude ein:\n- Niederschlag und Schlagregen: Regen, der durch Wind seitlich gegen Fassade und Fenster getrieben wird.\n- Spritzwasser: vom Boden abprallendes Wasser im Sockelbereich.\n- Aufsteigende Feuchte: kapillarer Wassertransport aus dem Erdreich in erdberührte Bauteile ohne Horizontalsperre.\n- Drückendes und nichtdrückendes Wasser: Grund- und Sickerwasser, das mit hydrostatischem Druck auf erdberührte Bauteile wirkt.\n- Tauwasser (Kondensat): Wasserdampf, der an kalten Oberflächen oder im Bauteilquerschnitt unter den Taupunkt fällt.\n- Bau- und Nutzungsfeuchte: Restfeuchte aus der Bauphase (Estrich, Putz) sowie Feuchte aus Nutzung (Kochen, Duschen, Atmung).",
  "source": "Baustofftechnik · Feuchteschutz · Frage 40",
  "sketch": false
 },
 {
  "id": "bs041",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Welche Schäden können durch Feuchteeinwirkung auftreten?",
  "answer": "Feuchte ist eine der häufigsten Schadensursachen am Bau:\n- Schimmelpilzbildung an Oberflächen und in Bauteilen, mit hygienischen und gesundheitlichen Folgen.\n- Frostschäden: gefrierendes Wasser sprengt poröse Baustoffe (Abplatzungen an Putz, Ziegel, Beton).\n- Korrosion der Bewehrung und von Metallteilen, mit Volumenvergrößerung und Betonabplatzungen.\n- Holzzerstörung durch Fäulnis (Pilze) und holzzerstörende Insekten bei dauerhaft erhöhter Holzfeuchte.\n- Tragfähigkeits- und Dauerhaftigkeitsverlust, Salzausblühungen, Putzabplatzungen und Verfärbungen.\n- Verschlechterung des Wärmeschutzes, da durchfeuchtete Dämmstoffe deutlich schlechter dämmen.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 41",
  "sketch": false
 },
 {
  "id": "bs042",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Erläutern Sie die wichtigsten Feuchteschutzmaßnahmen.",
  "answer": "Feuchteschutz wirkt gegen alle Feuchtearten gleichzeitig:\n- Abdichtung erdberührter Bauteile gegen Bodenfeuchte und drückendes Wasser, dazu Horizontalsperren gegen aufsteigende Feuchte (Abdichtungsregeln der DIN 18533).\n- Konstruktiver Witterungsschutz: ausreichender Dachüberstand, Tropfkanten, hinterlüftete Fassaden, Sockelausbildung.\n- Funktionierende Dachabdichtung und Entwässerung, Regenwasser sicher ableiten.\n- Diffusionsoffener oder mit Dampfbremse geregelter Wandaufbau, damit Tauwasser im Querschnitt vermieden wird.\n- Luftdichte Gebäudehülle, um feuchtebeladene Raumluft von der Konstruktion fernzuhalten.\n- Ausreichende Lüftung und Beheizung in der Nutzung, um Nutzungsfeuchte abzuführen und Oberflächen warm zu halten.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 42",
  "sketch": false
 },
 {
  "id": "bs043",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Welche Abwasserarten kennen Sie? Beschreiben Sie Möglichkeiten der Weiterverwendung.",
  "answer": "Abwasser wird nach Verschmutzungsgrad und Herkunft unterschieden:\n- Schwarzwasser: fäkalienhaltiges Abwasser aus Toiletten, stark belastet, muss in die Kanalisation oder Kläranlage. Eine Nutzung ist nur über aufwändige Aufbereitung (Biogas, Düngung) möglich.\n- Grauwasser: gering belastetes Abwasser aus Dusche, Badewanne und Waschbecken, frei von Fäkalien. Es lässt sich nach einfacher Aufbereitung als Betriebswasser für Toilettenspülung, Reinigung oder Bewässerung wiederverwenden.\n- Regenwasser: von Dächern und befestigten Flächen abfließendes Niederschlagswasser. Es kann in Zisternen gesammelt und für Gartenbewässerung, Toilettenspülung und Reinigung genutzt oder versickert werden.\nDie Trennung der Ströme spart Trinkwasser und entlastet Kanalisation und Kläranlage.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 43",
  "sketch": false
 },
 {
  "id": "bs044",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Warum sollte Wasser gespart werden?",
  "answer": "Trinkwasser ist eine begrenzte und wertvolle Ressource:\n- Aufbereitung, Verteilung und vor allem Erwärmung von Wasser kosten Energie. Warmwassersparen senkt direkt den Energieverbrauch und die CO2-Emissionen.\n- Übermäßige Grundwasserentnahme kann Wasserhaushalt und Ökosysteme belasten, regional drohen durch Klimawandel Knappheiten.\n- Sparsamer Verbrauch entlastet Kanalisation und Kläranlagen und senkt die Betriebskosten.\nMaßnahmen sind wassersparende Armaturen, Regen- und Grauwassernutzung sowie das Trennen von Trinkwasser- und Betriebswasserbedarf.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 44",
  "sketch": false
 },
 {
  "id": "bs045",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Erklären Sie die Zusammenhänge von Wärme- und Feuchteschutz.",
  "answer": "Wärme- und Feuchteschutz hängen physikalisch eng zusammen. Warme Luft kann mehr Wasserdampf aufnehmen als kalte. Kühlt feuchte Raumluft an einer kalten Bauteiloberfläche oder im Bauteilinneren unter den Taupunkt ab, fällt Tauwasser aus. Eine gute Wärmedämmung hält die inneren Oberflächen warm und verhindert so Oberflächenkondensat und Schimmel. Im Querschnitt verschiebt die Dämmung die Lage der Taupunktebene, daher muss der Schichtenaufbau diffusionstechnisch stimmen, oft mit innenseitiger Dampfbremse (sd-Wert innen hoch, außen niedrig). Wärmebrücken sind zugleich Feuchtebrücken, weil dort die Oberflächentemperatur lokal absinkt. Durchfeuchtete Dämmung verliert ihre Dämmwirkung, weshalb Feuchteschutz Voraussetzung für dauerhaften Wärmeschutz ist.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 45",
  "sketch": false
 },
 {
  "id": "bs046",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Erläutern Sie den Begriff relative Luftfeuchte.",
  "answer": "Die relative Luftfeuchte gibt an, zu wieviel Prozent die Luft bei einer bestimmten Temperatur mit Wasserdampf gesättigt ist. Sie ist das Verhältnis des aktuell vorhandenen Wasserdampfgehalts zum maximal möglichen Sättigungsgehalt bei dieser Temperatur, angegeben in Prozent. Da der Sättigungsgehalt mit steigender Temperatur zunimmt, sinkt die relative Luftfeuchte beim Erwärmen der Luft und steigt beim Abkühlen, obwohl die absolute Wassermenge gleich bleibt. Bei 100 Prozent relativer Luftfeuchte ist die Luft gesättigt, weiterer Dampf kondensiert. Behagliche Innenraumwerte liegen etwa zwischen 40 und 60 Prozent.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 46",
  "sketch": false
 },
 {
  "id": "bs047",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Erläutern Sie die Taupunkttemperatur von Wasserdampf.",
  "answer": "Die Taupunkttemperatur ist die Temperatur, auf die feuchte Luft abgekühlt werden muss, damit sie mit Wasserdampf gesättigt ist, also 100 Prozent relative Luftfeuchte erreicht. Wird die Luft weiter unter den Taupunkt abgekühlt, kann sie den Wasserdampf nicht mehr halten und ein Teil schlägt sich als Tauwasser (Kondensat) nieder. Der Taupunkt hängt vom aktuellen Wasserdampfgehalt der Luft ab: je feuchter die Luft, desto höher die Taupunkttemperatur. In der Bauphysik ist er entscheidend, weil Kondensat dort entsteht, wo eine Bauteiloberfläche oder eine Schicht im Querschnitt kälter ist als der Taupunkt der angrenzenden Luft. Das ist die Hauptursache für Tauwasser- und Schimmelschäden.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 47",
  "sketch": false
 },
 {
  "id": "bs048",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Erläutern Sie die Bedeutung des µ-Wertes für den Feuchteschutz.",
  "answer": "Der µ-Wert ist die Wasserdampfdiffusionswiderstandszahl. Er gibt dimensionslos an, um wieviel ein Baustoff der Wasserdampfdiffusion mehr Widerstand entgegensetzt als eine gleich dicke ruhende Luftschicht (Luft hat µ = 1). Ein hoher µ-Wert bedeutet dampfdichtes Verhalten, ein niedriger diffusionsoffenes Verhalten. Beispiele: Mineralwolle ist sehr offen (µ um 1), Beton dichter (µ um 70 bis 150), Folien sehr dicht (µ in Tausenden). Maßgebend für die Praxis ist die wasserdampfdiffusionsäquivalente Luftschichtdicke sd = µ mal Schichtdicke d in Metern, weil sie die Materialdicke einbezieht. Für tauwasserfreie Aufbauten ordnet man die Schichten so, dass der sd-Wert von innen nach außen abnimmt, damit eindiffundierte Feuchte nach außen austrocknen kann.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 48",
  "sketch": false
 },
 {
  "id": "bs049",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Wozu wird in unseren Breitengraden die luftdichte Gebäudehülle verlangt?",
  "answer": "In unseren Breiten herrscht über lange Zeit des Jahres ein Temperaturgefälle zwischen warm-feuchter Innenluft und kalter Außenluft. Eine luftdichte Hülle verhindert, dass warme Raumluft durch Fugen und Undichtigkeiten nach außen strömt (Konvektion). Das hat mehrere Gründe:\n- Energieeinsparung: unkontrollierte Luftströmung führt zu hohen Lüftungswärmeverlusten.\n- Feuchteschutz: die durchströmende warme Luft kühlt im Bauteil ab, fällt unter den Taupunkt und führt zu Tauwasserschäden in der Konstruktion. Konvektion transportiert weit mehr Feuchte als reine Diffusion.\n- Behaglichkeit und Schallschutz: keine Zugluft, bessere Schalldämmung.\nDas GEG fordert eine luftdichte Gebäudehülle, die Dichtheit wird mit dem Blower-Door-Test (Differenzdruckverfahren) überprüft. Notwendig ist dann eine kontrollierte Lüftung, um Feuchte und verbrauchte Luft abzuführen.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 49",
  "sketch": false
 },
 {
  "id": "bs050",
  "path": "baustofftechnik",
  "category": "Feuchteschutz",
  "question": "Erläutern Sie den Unterschied von luftdicht und dampfdicht.",
  "answer": "Luftdicht und dampfdicht betreffen zwei verschiedene Transportmechanismen:\n- Luftdicht meint die Verhinderung von Luftströmung (Konvektion) durch die Hülle. Eine luftdichte Schicht lässt keine Luft und damit auch die in ihr enthaltene Feuchte und Wärme durch. Sie schützt vor Lüftungswärmeverlust und konvektivem Feuchteeintrag, gefordert durch das GEG und geprüft mit der Blower-Door-Messung.\n- Dampfdicht meint einen sehr hohen Widerstand gegen Wasserdampfdiffusion, also einen sehr hohen µ- bzw. sd-Wert. Eine dampfdichte Schicht (Dampfsperre) lässt praktisch keinen Wasserdampf durch das Material diffundieren.\nEine Schicht kann luftdicht und zugleich diffusionsoffen sein, etwa eine dampfbremsende Folie oder verputztes Mauerwerk. Für die meisten Aufbauten reicht eine luftdichte, dampfbremsende Ebene, eine vollständig dampfdichte Sperre wird nur in Sonderfällen eingesetzt.",
  "source": "Baustofftechnik · Feuchteschutz · Frage 50",
  "sketch": false
 },
 {
  "id": "bs051",
  "path": "baustofftechnik",
  "category": "Schallschutz",
  "question": "Welche Schallarten kennen Sie?",
  "answer": "Schall wird nach dem Übertragungsmedium und der Anregung unterschieden:\n- Luftschall: Schall, der sich als Druckschwankung in der Luft ausbreitet, etwa Sprache, Musik, Verkehrslärm.\n- Körperschall: Schwingungen, die sich in festen Bauteilen ausbreiten, etwa durch Maschinen, Wasserrohre oder Anschlagen.\n- Trittschall: ein Sonderfall des Körperschalls, der durch Begehen, Stühlerücken oder Gehen auf einer Decke entsteht, in das Bauteil eingeleitet wird und in darunterliegenden Räumen wieder als Luftschall abgestrahlt wird.\nKörper- und Trittschall werden durch Entkopplung bekämpft, Luftschall durch Masse und mehrschalige Aufbauten.",
  "source": "Baustofftechnik · Schallschutz · Frage 51",
  "sketch": false
 },
 {
  "id": "bs052",
  "path": "baustofftechnik",
  "category": "Schallschutz",
  "question": "Erläutern Sie den Begriff bewertetes Schalldämm-Maß (Rw).",
  "answer": "Das Schalldämm-Maß R beschreibt, wie stark ein Bauteil den Luftschall mindert. Es ist frequenzabhängig und wird in Dezibel angegeben, je höher der Wert, desto besser die Dämmung. Um die vielen Einzelwerte über die Frequenzen zu einer Kennzahl zusammenzufassen, wird das bewertete Schalldämm-Maß Rw gebildet, indem die gemessene Dämmkurve mit einer genormten Bezugskurve verglichen wird. Rw ist somit ein einzelner Dezibelwert, der die Luftschalldämmung eines Bauteils bei einem Standardspektrum kennzeichnet und Bauteile vergleichbar macht. Der Index w steht für gewichtet (bewertet). Rw ist üblicherweise ein im Labor ohne Nebenwege ermittelter Wert.",
  "source": "Baustofftechnik · Schallschutz · Frage 52",
  "sketch": false
 },
 {
  "id": "bs053",
  "path": "baustofftechnik",
  "category": "Schallschutz",
  "question": "Welche Faktoren können den Schallschutz beeinflussen?",
  "answer": "Die erreichbare Schalldämmung hängt von Bauteil und Einbau ab:\n- Masse des Bauteils: schwere, dichte Bauteile dämmen Luftschall besser (Massegesetz, je höher die flächenbezogene Masse, desto höher die Dämmung).\n- Schaliger Aufbau: zweischalige Konstruktionen mit Trennung und federnder Zwischenschicht dämmen besser als einschalige gleicher Masse.\n- Flankenübertragung: Schall läuft über angrenzende, durchgehende Bauteile (Wände, Decken) um das trennende Bauteil herum.\n- Fugen, Undichtigkeiten und Schallbrücken: schon kleine Löcher oder starre Verbindungen verschlechtern die Dämmung stark.\n- Verarbeitung und Anschlüsse, Steckdosen, Schlitze, Türen und Fenster als Schwachstellen.\n- Körperschallentkopplung, etwa durch schwimmenden Estrich und elastische Lager.",
  "source": "Baustofftechnik · Schallschutz · Frage 53",
  "sketch": false
 },
 {
  "id": "bs054",
  "path": "baustofftechnik",
  "category": "Schallschutz",
  "question": "Was ist der Unterschied zwischen dem Schalldämm-Maß und dem Bau-Schalldämm-Maß? Wie wird dieser Unterschied dargestellt?",
  "answer": "Das Schalldämm-Maß Rw beschreibt die reine Dämmwirkung eines Bauteils, gemessen im Prüfstand ohne Nebenwege, also nur der direkte Schalldurchgang durch das Bauteil. Das Bau-Schalldämm-Maß R'w ist der am fertigen Bau gemessene Wert. Er berücksichtigt zusätzlich die Schallübertragung über die flankierenden Bauteile (Flankenübertragung), also den Schall, der über angrenzende Wände und Decken um das trennende Bauteil herumläuft. Da diese Nebenwege die Dämmung verschlechtern, ist R'w in der Regel kleiner als Rw. Der Unterschied wird durch den Apostroph (Strich) am Formelzeichen dargestellt: R'w (gesprochen R-Strich-w) für den Bauwert gegenüber Rw für den Laborwert. Für Anforderungen aus dem Schallschutznachweis ist der Bauwert R'w maßgebend.",
  "source": "Baustofftechnik · Schallschutz · Frage 54",
  "sketch": false
 },
 {
  "id": "bs055",
  "path": "baustofftechnik",
  "category": "Schallschutz",
  "question": "Welche Möglichkeiten der Schallübertragung kennen Sie?",
  "answer": "Schall gelangt auf verschiedenen Wegen von einem Raum in den anderen:\n- Direkte Übertragung: Luftschall regt das trennende Bauteil an, das auf der anderen Seite wieder Schall abstrahlt.\n- Flankenübertragung: der Schall läuft über die angrenzenden, durchlaufenden Bauteile (Wände, Decken, Fassade) um das Trennbauteil herum.\n- Körperschallübertragung: Schwingungen werden über feste, starr verbundene Bauteile weitergeleitet und an anderer Stelle als Luftschall abgestrahlt, dazu zählt der Trittschall.\n- Übertragung über Undichtigkeiten und Leckagen: Fugen, offene Schlitze, Steckdosen, undichte Türen und Lüftungskanäle (Schalllängsleitung).\nFür den Schallschutz müssen alle Wege betrachtet werden, nicht nur das Trennbauteil selbst.",
  "source": "Baustofftechnik · Schallschutz · Frage 55",
  "sketch": false
 },
 {
  "id": "bs056",
  "path": "baustofftechnik",
  "category": "Schallschutz",
  "question": "Wie können Sie eine Körperschallübertragung verhindern?",
  "answer": "Körperschall wird am wirksamsten durch Entkopplung bekämpft, also durch das Unterbrechen starrer Verbindungen mit elastischen Zwischenschichten:\n- Schwimmender Estrich: der Estrich wird durch eine Trittschalldämmung von der Rohdecke und über Randdämmstreifen von den Wänden getrennt, sodass keine Schallbrücke entsteht.\n- Elastische Lagerung von Maschinen, Aufzügen und haustechnischen Anlagen auf Schwingungsdämpfern.\n- Körperschallentkoppelte Befestigung von Rohren und Sanitärobjekten (Schellen mit Gummieinlage, vorgewandte Installation).\n- Federnde Unterkonstruktionen und entkoppelte Vorsatzschalen bei Wänden und Decken.\n- Vermeidung von Schallbrücken: keine starren Durchdringungen der Trennschicht, sorgfältige Ausführung der Anschlüsse.",
  "source": "Baustofftechnik · Schallschutz · Frage 56",
  "sketch": false
 },
 {
  "id": "bs057",
  "path": "baustofftechnik",
  "category": "Schallschutz",
  "question": "Erläutern Sie den Unterschied zwischen Schalldämm-Maß und Trittschallpegel.",
  "answer": "Beide Kennwerte beschreiben unterschiedliche Schallphänomene und werden gegensätzlich gewertet:\n- Das Schalldämm-Maß (Rw bzw. R'w) bewertet die Luftschalldämmung eines Bauteils. Es gibt an, wie stark Luftschall gemindert wird, je höher der Wert in Dezibel, desto besser.\n- Der bewertete Norm-Trittschallpegel (L'n,w) bewertet den Trittschall, also den Körperschall, der durch Begehen einer Decke im darunterliegenden Raum als Luftschall ankommt. Hier gilt: je niedriger der Pegel in Dezibel, desto besser der Schutz, weil ein kleiner Pegel wenig durchgelassenen Schall bedeutet.\nVerbessert wird die Luftschalldämmung vor allem durch Masse, der Trittschallschutz vor allem durch Entkopplung wie schwimmenden Estrich.",
  "source": "Baustofftechnik · Schallschutz · Frage 57",
  "sketch": false
 },
 {
  "id": "bs058",
  "path": "baustofftechnik",
  "category": "Schallschutz",
  "question": "Beschreiben Sie den Unterschied von Schallschutz und Raumakustik.",
  "answer": "Schallschutz und Raumakustik verfolgen verschiedene Ziele:\n- Schallschutz (Bauakustik) schützt einen Raum vor Schall, der von außen oder aus Nachbarräumen eindringt. Es geht um die Dämmung von Luft-, Körper- und Trittschall zwischen den Räumen, also um Ruhe vor fremdem Lärm. Kennwerte sind das Bau-Schalldämm-Maß R'w und der Trittschallpegel.\n- Raumakustik betrifft das Schallgeschehen innerhalb eines Raumes, also wie sich der dort erzeugte Schall ausbreitet, reflektiert und abklingt. Ziel sind gute Hörsamkeit und Sprachverständlichkeit. Maßgebende Größe ist die Nachhallzeit.\nKurz gesagt: Schallschutz hält fremden Schall draußen, Raumakustik gestaltet den Klang im Raum selbst.",
  "source": "Baustofftechnik · Schallschutz · Frage 58",
  "sketch": false
 },
 {
  "id": "bs059",
  "path": "baustofftechnik",
  "category": "Schallschutz",
  "question": "Welche Probleme werden in der Raumakustik bewertet und welche Maßnahmen zur Verbesserung fallen Ihnen ein?",
  "answer": "Die Raumakustik bewertet, wie gut man in einem Raum hört und versteht. Zentrale Größe ist die Nachhallzeit, die Zeit, in der ein Schallereignis um 60 Dezibel abklingt. Eine zu lange Nachhallzeit führt zu Halligkeit und schlechter Sprachverständlichkeit, eine zu kurze zu einem stumpfen, gedämpften Klang. Weitere Themen sind störende Reflexionen, Echos, Flatterechos zwischen parallelen Flächen und ein zu hoher Geräuschpegel. Maßnahmen zur Verbesserung:\n- Schallabsorbierende Flächen einsetzen, etwa Akustikdecken, poröse Absorber, Vorhänge, Teppiche, Möblierung.\n- Reflektierende und absorbierende Flächen gezielt verteilen, harte Parallelflächen vermeiden oder gliedern.\n- Die Nachhallzeit über Materialwahl und Raumgeometrie auf die Nutzung abstimmen (kurz für Sprache, länger für Musik).",
  "source": "Baustofftechnik · Schallschutz · Frage 59",
  "sketch": false
 },
 {
  "id": "bs060",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Wozu dient der Brandschutz?",
  "answer": "Brandschutz soll im Brandfall Leben und Sachwerte schützen und die Ausbreitung von Feuer begrenzen. Die zentralen Schutzziele sind:\n- Vorbeugung der Entstehung und Ausbreitung von Feuer und Rauch.\n- Sicherstellung der Rettung von Menschen und Tieren, vor allem über mindestens einen ausreichend langen Zeitraum sichere Flucht- und Rettungswege.\n- Ermöglichung wirksamer Löscharbeiten durch die Feuerwehr.\nDazu kommen der Schutz von Sachwerten und der Umwelt. Diese Schutzziele sind in den Bauordnungen (MBO, LBO) verankert und bestimmen die baulichen, anlagentechnischen und organisatorischen Anforderungen.",
  "source": "Baustofftechnik · Brandschutz · Frage 60",
  "sketch": false
 },
 {
  "id": "bs061",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Wo stehen die wichtigsten Brandschutzanforderungen an ein Gebäude?",
  "answer": "Die grundlegenden Brandschutzanforderungen stehen im öffentlichen Baurecht. Maßgebend sind die Landesbauordnungen (LBO) der einzelnen Bundesländer, die sich an der Musterbauordnung (MBO) orientieren. Sie regeln unter anderem Gebäudeklassen, Feuerwiderstand tragender und raumabschließender Bauteile, Brandabschnitte, Flucht- und Rettungswege sowie das Brandverhalten der Baustoffe. Für besondere Nutzungen, die Sonderbauten, gelten zusätzliche Sonderbauverordnungen und Richtlinien, etwa für Versammlungsstätten, Verkaufsstätten, Hochhäuser, Garagen oder Schulen. Konkretisiert werden die Anforderungen durch technische Baubestimmungen, einschlägige DIN-Normen und gegebenenfalls ein objektbezogenes Brandschutzkonzept.",
  "source": "Baustofftechnik · Brandschutz · Frage 61",
  "sketch": false
 },
 {
  "id": "bs062",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Was ist der Unterschied zwischen vorbeugendem und abwehrendem Brandschutz?",
  "answer": "Der Brandschutz gliedert sich in zwei Bereiche:\n- Vorbeugender Brandschutz: alle Maßnahmen, die vor einem Brand getroffen werden, um Entstehung und Ausbreitung zu verhindern und Rettung und Löschung zu ermöglichen. Dazu gehören der bauliche Brandschutz (Feuerwiderstand der Bauteile, Brandabschnitte, Rettungswege, Baustoffwahl), der anlagentechnische Brandschutz (Brandmelde- und Löschanlagen, Rauchabzug) und der organisatorische Brandschutz (Brandschutzordnung, Kennzeichnung, Übungen).\n- Abwehrender Brandschutz: alle Maßnahmen während und nach einem Brand, also das Bekämpfen des Feuers und die Rettung. Er wird im Wesentlichen von der Feuerwehr geleistet (Löschen, Retten, Bergen).\nDer vorbeugende Brandschutz ist Aufgabe der Planung und des Betreibers, der abwehrende Brandschutz vorrangig Aufgabe der Feuerwehr.",
  "source": "Baustofftechnik · Brandschutz · Frage 62",
  "sketch": false
 },
 {
  "id": "bs063",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Welchen Einfluss hat die Gebäudeklasse auf die Brandschutzanforderungen eines Gebäudes und warum?",
  "answer": "Die Bauordnungen teilen Gebäude in die Gebäudeklassen 1 bis 5 ein. Die Einstufung richtet sich vor allem nach der Höhe (Fußbodenhöhe des höchsten Aufenthaltsraums über Gelände) sowie nach Anzahl und Größe der Nutzungseinheiten. Vereinfacht reicht die Skala vom freistehenden kleinen Gebäude (Klasse 1) bis zur Gebäudeklasse 4 mit einer Fußbodenhöhe bis 13 Metern und Nutzungseinheiten von je höchstens 400 m². Die Gebäudeklasse 5 umfasst die sonstigen Gebäude einschließlich unterirdischer Gebäude, also Gebäude oberhalb der Klasse 4 (Fußbodenhöhe über 13 Meter bis 22 Meter sowie Gebäude mit größeren Nutzungseinheiten). Oberhalb von 22 Metern Fußbodenhöhe beginnt der Hochhausbereich mit eigenen Anforderungen. Mit steigender Gebäudeklasse wachsen die Anforderungen an den Feuerwiderstand der Bauteile und an die Rettungswege. Der Grund ist das mit Höhe und Belegung steigende Risiko: mehr Menschen sind betroffen, die Rettung über Leitern der Feuerwehr wird schwieriger und die Selbstrettung dauert länger. Höhere Klassen verlangen daher zum Beispiel feuerbeständige statt nur feuerhemmender tragender Bauteile.",
  "source": "Baustofftechnik · Brandschutz · Frage 63",
  "sketch": false
 },
 {
  "id": "bs064",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Erläutern Sie den Begriff Sonderbauten und die Implikationen für den Brandschutz.",
  "answer": "Sonderbauten sind Gebäude und Anlagen besonderer Art oder Nutzung, von denen wegen Größe, Höhe, Personenzahl oder Nutzungsart erhöhte Gefahren ausgehen und für die die Regelanforderungen der Bauordnung nicht ausreichen. Beispiele sind Versammlungsstätten, Verkaufsstätten, Hochhäuser, Krankenhäuser, Schulen, Garagen, Industriebauten und Beherbergungsbetriebe. Für sie gelten zusätzliche oder strengere Anforderungen, geregelt in Sonderbauverordnungen und Richtlinien sowie in einem individuell erstellten Brandschutzkonzept. Die Implikationen für den Brandschutz sind unter anderem zusätzliche oder breitere Rettungswege, anlagentechnischer Brandschutz wie Brandmelde-, Sprinkler- und Rauchabzugsanlagen, eine begrenzte Personenzahl sowie organisatorische Maßnahmen. Grund ist die hohe Zahl gefährdeter, teils ortsunkundiger oder hilfsbedürftiger Personen.",
  "source": "Baustofftechnik · Brandschutz · Frage 64",
  "sketch": false
 },
 {
  "id": "bs065",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Beschreiben Sie das Brandverhalten von Baustoffen.",
  "answer": "Das Brandverhalten beschreibt, wie ein Baustoff zum Brand beiträgt, ob und wie er entflammt und brennt. Baustoffe werden danach in Baustoffklassen eingeteilt. Nach der älteren DIN 4102 unterscheidet man Klasse A (nicht brennbar, mit A1 und A2) und Klasse B (brennbar, mit B1 schwer entflammbar, B2 normal entflammbar, B3 leicht entflammbar). Nach der europäischen DIN EN 13501-1 gibt es die Euroklassen A1, A2, B, C, D, E und F, wobei A1 nicht brennbar und F nicht klassifiziert beziehungsweise leicht entflammbar bedeutet. Ergänzend werden die Rauchentwicklung (s1 bis s3) und das brennende Abtropfen (d0 bis d2) bewertet. Nicht brennbar sind etwa Beton, Stein, Mauerwerk, Glas und Stahl, brennbar sind Holz und die meisten Kunststoffe.",
  "source": "Baustofftechnik · Brandschutz · Frage 65",
  "sketch": false
 },
 {
  "id": "bs066",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Welche Bedeutung hat die Feuerwiderstandsklasse?",
  "answer": "Die Feuerwiderstandsklasse gibt an, wie lange ein Bauteil im Normbrandversuch seine Funktion behält, angegeben als Zeit in Minuten. Nach DIN 4102 lauten die Klassen F30, F60, F90, F120 und F180, wobei die Zahl die Mindestdauer in Minuten ist (zum Beispiel hält ein F90-Bauteil mindestens 90 Minuten). Im Unterschied zum Brandverhalten der einzelnen Baustoffe bewertet die Feuerwiderstandsklasse das gesamte Bauteil, etwa Wand, Decke, Stütze oder Tür. Nach europäischer Klassifizierung (DIN EN 13501-2) wird zusätzlich nach Kriterien unterschieden: R für Tragfähigkeit, E für Raumabschluss und I für Wärmedämmung, zum Beispiel REI 90. Die Klasse ist entscheidend, weil sie sicherstellt, dass tragende und raumabschließende Bauteile über die für Rettung und Löschung nötige Zeit standhalten und die Brandausbreitung begrenzen.",
  "source": "Baustofftechnik · Brandschutz · Frage 66",
  "sketch": false
 },
 {
  "id": "bs067",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Welcher Baustoff hat die besseren Brandschutzeigenschaften, Holz oder Stahl?",
  "answer": "Die Antwort hängt vom betrachteten Kriterium ab und ist nicht eindeutig. Beim Brandverhalten ist Stahl überlegen, denn Stahl ist nicht brennbar (Baustoffklasse A), Holz ist brennbar (Klasse B) und trägt zur Brandlast bei. Beim Feuerwiderstand des tragenden Bauteils zeigt sich jedoch das Gegenteil: Stahl verliert ab etwa 500 Grad Celsius rasch seine Festigkeit und damit seine Tragfähigkeit, ungeschützte Stahlbauteile können unangekündigt versagen und müssen daher meist durch Bekleidung, Beschichtung oder Ummantelung geschützt werden. Holz brennt dagegen mit einem berechenbaren, gleichmäßigen Abbrand, dabei bildet die Holzkohleschicht außen eine isolierende Schutzschicht, sodass der innere Querschnitt lange tragfähig bleibt. Ein ausreichend dimensioniertes Holzbauteil behält seine Tragfähigkeit kalkulierbar über die geforderte Zeit. Fazit: nicht brennbar ist Stahl, aber im Tragverhalten unter Feuer verhält sich Holz oft günstiger.",
  "source": "Baustofftechnik · Brandschutz · Frage 67",
  "sketch": false
 },
 {
  "id": "bs068",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Was ist der Unterschied zwischen feuerhemmend und feuerbeständig?",
  "answer": "Die Begriffe beschreiben die Anforderung an die Feuerwiderstandsdauer von Bauteilen:\n- Feuerhemmend bedeutet eine Feuerwiderstandsdauer von mindestens 30 Minuten, das entspricht der Klasse F30.\n- Feuerbeständig bedeutet eine Feuerwiderstandsdauer von mindestens 90 Minuten, das entspricht der Klasse F90.\nEin feuerbeständiges Bauteil hält dem Feuer also dreimal so lange stand wie ein feuerhemmendes. Welche Anforderung gilt, hängt von der Gebäudeklasse und der Funktion des Bauteils ab: in höheren Gebäudeklassen werden für tragende und aussteifende Bauteile feuerbeständige Ausführungen verlangt, in niedrigeren genügen feuerhemmende.",
  "source": "Baustofftechnik · Brandschutz · Frage 68",
  "sketch": false
 },
 {
  "id": "bs069",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Was sagt Ihnen der Begriff hochfeuerhemmend?",
  "answer": "Hochfeuerhemmend bezeichnet eine Feuerwiderstandsdauer von mindestens 60 Minuten und liegt damit zwischen feuerhemmend (F30, 30 Minuten) und feuerbeständig (F90, 90 Minuten), es entspricht der Klasse F60. Die Anforderung wurde vor allem für den mehrgeschossigen Holzbau in der Gebäudeklasse 4 eingeführt. Charakteristisch ist, dass tragende und aussteifende Bauteile aus brennbaren Baustoffen wie Holz zulässig sind, wenn sie allseitig durch eine nichtbrennbare, ausreichend dimensionierte Bekleidung (Kapselung, oft Gipsbauplatten) so geschützt sind, dass über die geforderte Zeit eine Entzündung des tragenden Kerns verhindert wird. Hochfeuerhemmend ermöglicht so den Holzbau auch in höheren Gebäudeklassen unter erhöhten brandschutztechnischen Anforderungen.",
  "source": "Baustofftechnik · Brandschutz · Frage 69",
  "sketch": false
 },
 {
  "id": "bs070",
  "path": "baustofftechnik",
  "category": "Brandschutz",
  "question": "Welche Brandschutzmaßnahmen kennen Sie?",
  "answer": "Brandschutzmaßnahmen lassen sich nach den drei Bereichen des vorbeugenden Brandschutzes ordnen:\n- Baulicher Brandschutz: Bauteile mit ausreichendem Feuerwiderstand (F30 bis F90), Unterteilung in Brandabschnitte durch Brandwände, feuerwiderstandsfähige Türen und Abschottungen von Durchbrüchen, Wahl nichtbrennbarer Baustoffe sowie sichere Flucht- und Rettungswege (Treppenräume, zweiter Rettungsweg).\n- Anlagentechnischer Brandschutz: Brandmelde- und Alarmanlagen, automatische Löschanlagen wie Sprinkler, Rauch- und Wärmeabzugsanlagen, Sicherheitsbeleuchtung, Steigleitungen und Feuerlöscher.\n- Organisatorischer Brandschutz: Brandschutzordnung, Kennzeichnung der Rettungswege, Feuerwehrpläne, Unterweisungen, Räumungsübungen und das Freihalten von Flucht- und Rettungswegen.\nErgänzend wirkt der abwehrende Brandschutz durch die Feuerwehr und die Sicherstellung der Zugänglichkeit und Löschwasserversorgung.",
  "source": "Baustofftechnik · Brandschutz · Frage 70",
  "sketch": false
 },
 {
  "id": "gl001",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Welche sind die 3 Grundbegriffe, die maßgebend zur Entwicklung von Architektur sind?",
  "answer": "Die drei Grundbegriffe gehen auf Vitruv (De architectura, 1. Jh. v. Chr.) zurück:\n- firmitas: Festigkeit, also Konstruktion, Tragwerk und Dauerhaftigkeit.\n- utilitas: Nützlichkeit, also Funktion, Gebrauch und zweckmäßige Raumorganisation.\n- venustas: Schönheit, also Gestalt, Proportion und ästhetische Wirkung.\nGute Architektur entsteht im ausgewogenen Zusammenspiel dieser drei Aspekte; keiner darf isoliert betrachtet werden.",
  "source": "Gebäudelehre · Einführung · Frage 1",
  "sketch": false
 },
 {
  "id": "gl002",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Beschreiben und erklären Sie die allegorische Darstellung der Vitruvianischen Urhütte von Charles Eisen aus dem 18. Jh.",
  "answer": "Das Kupferstich-Frontispiz von Charles Eisen entstand 1755 für die zweite Auflage von Marc-Antoine Laugiers \"Essai sur l'architecture\".\nBildbeschreibung: Eine weibliche Allegorie der Baukunst (Muse) sitzt auf Trümmern klassischer Architektur und weist einen Putto auf die Urhütte hin. Die Hütte besteht aus vier noch wurzelnden, lebenden Bäumen als Stützen, darüber liegen Äste als Gebälk, und schräge Zweige bilden ein Giebeldach.\nAussage: Laugier deutet die Urhütte als natürlichen Ursprung und rationales Vorbild der Architektur. Wesentlich sind nur Stütze, Gebälk und Giebel; alles Überflüssige (Wand, Bogen, Ornament als Selbstzweck) wird als unwahr verworfen. Die Hütte begründet damit eine rationalistische, an Konstruktion und Wahrhaftigkeit orientierte Architekturauffassung.",
  "source": "Gebäudelehre · Einführung · Frage 2",
  "sketch": false
 },
 {
  "id": "gl003",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Was ist Gebäudelehre?",
  "answer": "Gebäudelehre ist die entwurfsorientierte Lehre vom Zusammenhang zwischen Nutzung, Raum, Erschließung, Konstruktion und Gestalt eines Gebäudes. Sie ordnet Bauaufgaben in Typen (etwa Wohn-, Bildungs- oder Kulturbauten) und untersucht deren Organisation, Maße, Raumprogramme und typologische Muster.\nZiel ist nicht das Auswendiglernen von Lösungen, sondern das Verstehen von Prinzipien, mit denen sich aus Programm und Ort ein schlüssiger Entwurf entwickeln lässt. Gebäudelehre bildet damit die Brücke zwischen Entwurfstheorie und konkretem Entwerfen.",
  "source": "Gebäudelehre · Einführung · Frage 3",
  "sketch": false
 },
 {
  "id": "gl004",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Warum könnte MacGyver ein guter Architekt sein?",
  "answer": "MacGyver löst Probleme mit den Mitteln, die gerade vorhanden sind, kombiniert vorgefundene Dinge neu und kommt durch Einfallsreichtum zu funktionierenden Lösungen. Genau das beschreibt die entwerferische Haltung der Bricolage (nach Lévi-Strauss).\nÜbertragen auf Architektur heißt das: aus den gegebenen Bedingungen (Ort, Budget, Material, Programm, Bestand) etwas Sinnvolles entwickeln, statt nur ideale Wunschvoraussetzungen zu fordern. Improvisationsvermögen, Umdeutung und kreativer Umgang mit Beschränkungen sind zentrale Entwurfskompetenzen, daher die Analogie.",
  "source": "Gebäudelehre · Einführung · Frage 4",
  "sketch": false
 },
 {
  "id": "gl005",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Beschreiben Sie den Begriff Bricolage. Was hat das mit dem architektonischen Entwerfen zu tun?",
  "answer": "Bricolage stammt von Claude Lévi-Strauss (\"La Pensée sauvage\", 1962) und bezeichnet das Basteln mit einem begrenzten, heterogenen Vorrat an vorhandenen Mitteln. Der Bricoleur arbeitet mit dem, was da ist, und deutet Elemente um, während der Ingenieur sich für jede Aufgabe das passende Spezialwerkzeug beschafft.\nBezug zum Entwerfen: Auch im architektonischen Entwurf wird selten bei null begonnen. Man kombiniert bekannte Typen, Materialien, Bezüge und Bedingungen des Ortes neu. Entwerfen ist so ein Prozess des Auswählens, Umdeutens und Zusammenfügens vorhandener Elemente zu einer neuen, stimmigen Ordnung.",
  "source": "Gebäudelehre · Einführung · Frage 5",
  "sketch": false
 },
 {
  "id": "gl006",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Erklären Sie die Begriffe Originalität und Wiederholung in Bezug auf das architektonische Entwerfen.",
  "answer": "Wiederholung meint den Rückgriff auf bewährte Typen, Elemente und Regeln. Architektur entsteht nie voraussetzungslos, sondern im Bezug auf Vorbilder, Konventionen und kulturelle Muster.\nOriginalität meint nicht das radikal Neue um seiner selbst willen, sondern die eigenständige, dem Ort und der Aufgabe angemessene Interpretation des Bekannten.\nGutes Entwerfen verbindet beides: Das Vertraute (Typus, Konstruktion, Kontext) wird so abgewandelt, dass etwas Eigenes und Angemessenes entsteht. Originalität zeigt sich also in der Art der Wiederholung, nicht in deren Vermeidung.",
  "source": "Gebäudelehre · Einführung · Frage 6",
  "sketch": false
 },
 {
  "id": "gl007",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Kennen Sie ein Zitat von Álvaro Siza, das sich auf das Thema des Entwerfens „Wiederholung + Originalität“ bezieht?",
  "answer": "Álvaro Siza bringt diese Haltung in dem bekannten Satz auf den Punkt: \"Architekten erfinden nichts, sie verwandeln die Wirklichkeit.\"\nDie Aussage besagt: Entwerfen ist kein Erfinden aus dem Nichts, sondern ein Transformieren des Vorgefundenen. Originalität entsteht aus der genauen Beobachtung von Ort und Bedingungen und deren eigenständiger Umdeutung, nicht aus dem Bruch mit allem Bestehenden. Wiederholung (des Bekannten) und Originalität (der Transformation) fallen darin zusammen.",
  "source": "Gebäudelehre · Einführung · Frage 7",
  "sketch": false
 },
 {
  "id": "gl008",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Erklären Sie den Begriff „Topos“ und wie er sich auf das architektonische Entwerfen auswirkt.",
  "answer": "Topos (griechisch für Ort) bezeichnet den Ort nicht nur als geometrische Lage, sondern als bedeutungsvollen, kulturell und räumlich geprägten Zusammenhang. In der Rhetorik meint Topos zugleich einen wiederkehrenden Gemeinplatz, ein bekanntes Muster.\nAuswirkung auf den Entwurf: Ein Gebäude entsteht nicht im leeren Raum, sondern an einem konkreten Ort mit Topografie, Geschichte, Klima, Nachbarschaft und Atmosphäre. Der Entwurf reagiert auf diese Gegebenheiten, fügt sich ein oder setzt bewusste Bezüge. Den Topos zu lesen heißt, aus den Eigenheiten des Ortes die Argumente für den Entwurf zu gewinnen.",
  "source": "Gebäudelehre · Einführung · Frage 8",
  "sketch": false
 },
 {
  "id": "gl009",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Erklären Sie den Begriff „Genius Loci“ und wie er sich auf das architektonische Entwerfen auswirkt.",
  "answer": "Genius Loci heißt wörtlich \"Geist des Ortes\". Christian Norberg-Schulz hat den Begriff mit seinem Buch \"Genius Loci. Towards a Phenomenology of Architecture\" (1979) in die Architekturtheorie eingeführt. Gemeint ist der spezifische Charakter und die Atmosphäre eines Ortes, also das, was ihn unverwechselbar macht.\nBedeutsam sind Landschaft und Topografie, Licht und Klima, Materialien, gebaute Umgebung sowie die Geschichte und Bedeutung des Ortes.\nAuswirkung auf den Entwurf: Aufgabe der Architektur ist es, diesen Charakter zu verstehen, sichtbar zu machen und zu stärken, statt ihn zu ignorieren. Der Entwurf soll Identität und Orientierung stiften und dem Ort entsprechen.",
  "source": "Gebäudelehre · Einführung · Frage 9",
  "sketch": false
 },
 {
  "id": "gl010",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Erklären Sie den Begriff „Typus“ und wie er sich auf das architektonische Entwerfen auswirkt.",
  "answer": "Ein Typus ist ein grundlegendes, abstraktes Ordnungsprinzip, nach dem Gebäude organisiert sind, etwa der Hof-, Reihen-, Punkt- oder Zentralbautypus. Quatremère de Quincy unterscheidet den Typus (das zugrunde liegende Prinzip, das viele Varianten zulässt) ausdrücklich vom Modell (dem konkret zu kopierenden Vorbild).\nAuswirkung auf den Entwurf: Der Typus liefert eine erprobte Struktur für Erschließung, Belichtung und Raumfolge, die der Entwerfende an Ort und Aufgabe anpasst. Er ist Ausgangspunkt und Argument, kein Schema zum Abzeichnen. Entwerfen heißt, einen geeigneten Typus zu wählen und ihn eigenständig weiterzuentwickeln.",
  "source": "Gebäudelehre · Einführung · Frage 10",
  "sketch": false
 },
 {
  "id": "gl011",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Beschreiben Sie den Unterschied zwischen Typus und Typologie und nennen Sie ein Beispiel.",
  "answer": "Der Typus ist das einzelne, abstrakte Ordnungsprinzip eines Gebäudes. Die Typologie ist die Lehre von den Typen, also ihre systematische Ordnung, Einteilung und der Vergleich.\nKurz: Der Typus ist der einzelne Fall, die Typologie das ordnende System darüber.\nBeispiel: Der \"Hofhaus-Typus\" beschreibt das Prinzip eines um einen Innenhof organisierten Hauses. Die \"Typologie des Wohnungsbaus\" ordnet dagegen verschiedene Typen wie Hofhaus, Reihenhaus, Punkthaus und Zeile in ein vergleichendes System ein. Theoretisch fundiert wurde dies u. a. von Giulio Carlo Argan (\"Über die Typologie in der Architektur\").",
  "source": "Gebäudelehre · Einführung · Frage 11",
  "sketch": false
 },
 {
  "id": "gl012",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Welche 2 typologischen Unterscheidungen werden bei Gebäuden häufig angewandt? Nennen Sie jeweils 3 Beispiele.",
  "answer": "Gebäude werden häufig nach zwei Gesichtspunkten typologisch unterschieden:\n1. Nach der Nutzung (Funktion / Bauaufgabe):\n- Wohnbauten\n- Bildungsbauten (Schule, Hochschule)\n- Kulturbauten (Museum, Theater)\n2. Nach der baulichen Form / Struktur (Erschließung und Anordnung der Baukörper):\n- Hofhaus (um einen Innenhof organisiert)\n- Reihenhaus / Zeile (aneinandergereihte Einheiten)\n- Punkthaus / Solitär (freistehender Baukörper)\nDie erste Unterscheidung fragt, wozu ein Gebäude dient, die zweite, wie es räumlich aufgebaut und erschlossen ist.",
  "source": "Gebäudelehre · Einführung · Frage 12",
  "sketch": false
 },
 {
  "id": "gl013",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Erklären Sie den Begriff „Tektonik“.",
  "answer": "Tektonik bezeichnet die künstlerisch durchgebildete, sichtbar gemachte Konstruktion. Es geht darum, wie ein Bauwerk gefügt ist und wie Lastabtragung, Material und Fügung zum gestaltbildenden Ausdruck werden.\nGottfried Semper hat den Begriff in \"Der Stil\" (1860/63) geprägt. Er unterscheidet die tektonische Fügung (das Stabwerk, leichte Glieder, etwa Holzbau) von der stereotomen Masse (das Schichten und Fügen schwerer Teile, etwa Mauerwerk und Stein).\nTektonik ist also mehr als reines Tragen: Die Konstruktion wird lesbar gemacht und als Ausdrucksmittel der Architektur eingesetzt. Material, Detail und Fuge zeigen, wie das Gebäude steht.",
  "source": "Gebäudelehre · Einführung · Frage 13",
  "sketch": false
 },
 {
  "id": "gl014",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Nennen Sie ein Frühwerk von Herzog & de Meuron, bei dem das Thema der Tektonik gut ablesbar ist, und beschreiben Sie das Projekt.",
  "answer": "Gut geeignet ist das Steinhaus Tavole (Ligurien, Italien, 1982 bis 1988).\nBeschreibung: Ein sichtbares Stahlbeton-Skelett bildet ein klares, regelmäßiges Tragraster (Stützen und Riegel). Die Felder dazwischen sind mit Trockenmauerwerk aus örtlichem Bruchstein ausgefacht.\nTektonik: Tragen und Füllen werden deutlich getrennt und zugleich gegenübergestellt. Das Skelett übernimmt sichtbar die Lastabtragung, das Steinmauerwerk bildet nichttragende Ausfachung. Die Konstruktion wird so direkt ablesbar und zum gestalterischen Thema. Alternativ eignet sich das Stellwerk auf dem Wolf in Basel (1994 bis 1999) mit seiner umlaufenden Bekleidung aus gedrehten Kupferbändern.",
  "source": "Gebäudelehre · Einführung · Frage 14",
  "sketch": false
 },
 {
  "id": "gl015",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Nennen und beschreiben Sie ein Gebäude von Valerio Olgiati, bei dem die Tektonik in der Fassade ablesbar ist.",
  "answer": "Geeignet ist das Atelier Bardill in Scharans (Graubünden, Schweiz, 2007).\nBeschreibung: Das Gebäude besteht aus einem monolithischen, rot durchgefärbten Sichtbeton, der die Kubatur des abgerissenen Vorgängerstalls aufnimmt. In die Außenwände sind großformatige, kreisrunde Rosetten-Reliefs eingeprägt, die mit der Schalung erzeugt wurden.\nTektonik: Wand, Tragwerk und Oberfläche fallen in einem einzigen Material zusammen. Das Haus ist als massiver Körper aus einem Guss erlebbar, die Herstellung (Schalung, Abdruck) bleibt in der Fassade sichtbar. Konstruktion und Ausdruck sind eins, das ist hier das tektonische Thema. Alternativ eignet sich das Plantahof-Auditorium in Landquart mit seinen außen ablesbaren Betonstützen.",
  "source": "Gebäudelehre · Einführung · Frage 15",
  "sketch": false
 },
 {
  "id": "gl016",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Beschreiben und skizzieren Sie Frank Lloyd Wrights „Destruction of the Box“ von 1902.",
  "answer": "Skizze (was sie zeigen muss):\n- Links eine geschlossene Schachtel (Box): vier Wände mit fester Ecke, Löcher als Fenster. Die Ecke trägt und schließt den Raum ab.\n- Rechts die aufgelöste Box: Die tragende Funktion wandert nach innen auf Stützen, die Ecken werden geöffnet und verglast. Wandscheiben stehen frei und schieben sich nach außen.\n- Pfeile, die den fließenden Übergang von innen nach außen andeuten, sowie auskragende Dachplatten.\nInhalt: Wright löst den geschlossenen Kasten auf, indem er die Ecke befreit und die Wand von der tragenden Aufgabe trennt. Tragen übernehmen innenliegende Stützen. So entstehen offene Ecken, durchlaufender Raum (flowing space) und eine Verzahnung von Innen und Außen. Der Raum wird nicht mehr von Wänden eingesperrt, sondern fließt über Scheiben und Auskragungen in die Umgebung.\nZur Datierung: Das Prinzip entwickelt Wright bereits in den Prairie Houses ab etwa 1900 und besonders konsequent im Unity Temple (1905 bis 1908). Den prägnanten Begriff \"The Destruction of the Box\" verwendet er allerdings erst später, in einem Vortrag von 1952.",
  "source": "Gebäudelehre · Einführung · Frage 16",
  "sketch": true
 },
 {
  "id": "gl017",
  "path": "gebaeudelehre",
  "category": "Einführung",
  "question": "Nennen und beschreiben Sie die „Fünf Punkte zu einer neuen Architektur“ von Le Corbusier (1923). Stellen Sie die Punkte skizzenhaft dar.",
  "answer": "Die fünf Punkte (Le Corbusier und Pierre Jeanneret) werden durch den Stahlbeton-Skelettbau ermöglicht:\n- Pilotis: Das Gebäude steht auf Stützen, das Erdgeschoss wird freigestellt, der Boden läuft darunter durch.\n- Dachgarten (toit-jardin): Das Flachdach wird als nutzbare Gartenfläche zurückgewonnen.\n- Freier Grundriss (plan libre): Da die Stützen tragen, können Innenwände frei und unabhängig vom Geschoss darüber gesetzt werden.\n- Langfenster (fenêtre en longueur): Durchlaufende horizontale Fensterbänder, weil die Fassade nicht mehr trägt.\n- Freie Fassade (façade libre): Die Fassade ist von der Tragstruktur gelöst und kann frei gestaltet werden.\nZur Datierung: Die \"Fünf Punkte zu einer neuen Architektur\" formulierte Le Corbusier 1926/1927 (erstmals 1926 publiziert, unter diesem Titel 1927 zur Weissenhofsiedlung in Stuttgart). Die oft genannte Jahreszahl 1923 gehört dagegen zu seinem Buch \"Vers une architecture\" und ist nicht das Datum der fünf Punkte.\nSkizze (was sie zeigen muss): ein Schnitt oder eine Axonometrie mit Stützen im freien Erdgeschoss, begrüntem Flachdach, einer frei gesetzten Trennwand, einem umlaufenden Fensterband und einer vor die Stützen gehängten, nichttragenden Fassade. Idealbeispiel ist die Villa Savoye in Poissy (1928 bis 1931).",
  "source": "Gebäudelehre · Einführung · Frage 17",
  "sketch": true
 },
 {
  "id": "gl018",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Erklären Sie das Spännersystem. Vorteile? Nachteile?",
  "answer": "Beim Spännersystem werden mehrere Wohnungen pro Geschoss direkt von einem zentralen, vertikalen Erschließungskern (Treppenhaus, ggf. mit Aufzug) erschlossen. Die Zahl der Wohnungen je Podest gibt den Namen: Einspänner (eine Wohnung), Zweispänner (zwei), Dreispänner usw.\nVorteile:\n- Kurze, kompakte Erschließung mit wenig Verkehrsfläche.\n- Beim Zweispänner oft beidseitig orientierte, gut belüftete Wohnungen (Durchwohnen, Querlüftung).\n- Klare, wirtschaftliche Struktur und gute Privatheit.\nNachteile:\n- Jeder Kern erschließt nur wenige Wohnungen, daher viele Treppenhäuser nötig (hoher Anteil an Kernen je Wohnung).\n- Geringe Wohnungsdichte je Erschließungskern im Vergleich zu Laubengang oder Mittelflur.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 18",
  "sketch": false
 },
 {
  "id": "gl019",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Erklären Sie einen 3-Spänner. Vorteile? Nachteile?",
  "answer": "Beim Dreispänner werden pro Geschoss drei Wohnungen von einem Treppenhaus erschlossen. Die mittlere Wohnung liegt zwischen den beiden äußeren und ist daher meist nur einseitig oder über Eck orientiert.\nVorteile:\n- Wirtschaftlicher als der Zweispänner, da ein Kern drei statt zwei Wohnungen bedient (weniger Treppenhäuser je Wohnung).\n- Gute Ausnutzung der Geschossfläche, kompakte Anordnung.\nNachteile:\n- Die innere/mittlere Wohnung ist schwieriger zu belichten und zu belüften (meist einseitig orientiert, keine Querlüftung).\n- Unterschiedliche Wohnungsqualitäten innerhalb eines Geschosses, die mittlere Wohnung ist benachteiligt.\n- Grundrisse der Mittelwohnung sind anspruchsvoller in der Organisation.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 19",
  "sketch": false
 },
 {
  "id": "gl020",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Erklären Sie einen innenliegenden Flur. Vorteile? Nachteile? Bekanntes Beispiel?",
  "answer": "Ein innenliegender Flur (Mittelflur) erschließt Wohnungen über einen zentralen, innen liegenden Gang, von dem beidseitig Einheiten abgehen. Der Flur erhält selbst kein direktes Tageslicht von außen.\nVorteile:\n- Sehr hohe Wohnungsdichte je Erschließungskern, ein Gang bedient viele Wohnungen, wirtschaftlich.\n- Kompakter Baukörper, gut für hohe Ausnutzung und große Gebäudetiefen.\nNachteile:\n- Der Flur ist innenliegend, also dunkel und ohne natürliche Belüftung, er braucht Kunstlicht und ggf. mechanische Entrauchung.\n- Wohnungen sind meist nur einseitig orientiert (keine Querlüftung), wenn sie nicht durchgesteckt sind.\n- Anonyme, lange Gänge, geringe Aufenthaltsqualität.\nBekanntes Beispiel: Le Corbusiers Unité d'Habitation in Marseille (1947 bis 1952) mit ihrer inneren Erschließungsstraße (rue intérieure) und durchgesteckten, über zwei Geschosse reichenden Maisonette-Wohnungen.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 20",
  "sketch": false
 },
 {
  "id": "gl021",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Erklären Sie einen Laubengang. Vorteile? Nachteile?",
  "answer": "Der Laubengang ist ein außenliegender, offener oder verglaster Erschließungsgang, der an einer Gebäudeseite entlangläuft und von dem aus die Wohnungen betreten werden. Ein Treppenhaus bedient damit viele Einheiten je Geschoss.\nVorteile:\n- Hohe Wirtschaftlichkeit, ein Kern erschließt viele Wohnungen (wenig Treppenhäuser).\n- Der Gang liegt außen, ist belichtet und natürlich belüftet, er kann als Begegnungs- und Kommunikationszone dienen.\nNachteile:\n- Eingeschränkte Privatheit, der Gang führt direkt an Fenstern und Eingängen vorbei (Einblick, Lärm).\n- Die Laubengangseite ist für hochwertige Wohnräume schlecht geeignet, dorthin werden meist Nebenräume (Bad, Küche, Flur) gelegt.\n- Witterungsschutz nötig, Wohnungen sind oft einseitig orientiert, wenn nicht durchgesteckt.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 21",
  "sketch": false
 },
 {
  "id": "gl022",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Welche Arten von Außengängen sind möglich?",
  "answer": "Außengänge (außenliegende, horizontale Erschließung) lassen sich vor allem nach ihrer Lage am Baukörper unterscheiden:\n- Laubengang: vorgelagerter Gang an einer Fassadenseite, offen oder verglast.\n- Vorgehängter / vorgestellter Laubengang: als eigene, der Fassade vorgestellte Struktur (oft auf eigenen Stützen), thermisch vom Gebäude getrennt.\n- In die Gebäudetiefe eingeschnittener (eingerückter) Gang: der Gang liegt innerhalb der Baukörperkontur, ist aber nach außen offen.\nDaneben unterscheidet man nach Grad der Schließung: offener (luftiger) Gang, verglaster/geschlossener Gang als Klimapuffer. Gemeinsames Merkmal aller Außengänge ist die natürliche Belichtung und Belüftung der Erschließung sowie die hohe Zahl erschlossener Wohnungen je Treppenhaus.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 22",
  "sketch": false
 },
 {
  "id": "gl023",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Wie analysiert man einen Wohnungsbau-Entwurf in Bezug auf Erschließung, Raum, Freisitz und Fassade? (allgemein, da Abbildung nicht vorliegt)",
  "answer": "Man analysiert einen Wohnungsbau-Entwurf systematisch nach vier Aspekten:\n- Erschließung: Welches System liegt vor (Spänner, Laubengang, Mittelflur)? Wie viele Wohnungen je Kern? Lage und Belichtung von Treppe und Aufzug, Wegeführung, Verhältnis von Verkehrs- zu Wohnfläche, Barrierefreiheit, Trennung von öffentlich und privat.\n- Raum: Wohnungsgemenge und Größen, Grundrissorganisation, Zonierung in dienende und bediente Räume, Belichtung und Orientierung (Himmelsrichtung), Möglichkeit der Querlüftung (durchgesteckt?), Raumfolgen und Flexibilität.\n- Freisitz: Art (Balkon, Loggia, Terrasse, Wintergarten), Lage, Größe, Orientierung, Bezug zum Wohnraum, Privatheit und Witterungsschutz.\n- Fassade: Verhältnis von offen zu geschlossen, Fenstertypen und -anordnung, Materialität, Ausdruck des inneren Aufbaus, Reaktion auf den öffentlichen Raum und auf Orientierung/Sonnenschutz.\nMethodisch bewertet man jeweils Funktion, Qualität und Stimmigkeit im Zusammenhang.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 23",
  "sketch": false
 },
 {
  "id": "gl024",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Zeichnen Sie einen möglichen Grundriss eines 3-Spänners.",
  "answer": "Skizze (was sie zeigen muss): ein Regelgeschoss-Grundriss mit einem zentralen Erschließungskern (Treppenhaus und Aufzug) in der Mitte, von dem aus auf einem Podest drei Wohnungseingänge abgehen.\n- Zwei äußere Wohnungen liegen an den Gebäudeenden und sind über Eck oder zweiseitig orientiert (gute Belichtung, Querlüftung möglich).\n- Eine mittlere Wohnung liegt zwischen den beiden äußeren, meist einseitig zur Hauptfassade orientiert; ihre Nebenräume (Bad, Abstellraum, Küche) werden zum Kern bzw. zur Rückseite gelegt.\n- Jede Wohnung mit Diele, Wohn-/Essbereich an der belichteten Fassade, Bad innenliegend am Schacht.\n- Maßstab etwa 1:100, Nordpfeil, Wohnungstrennwände und tragende Wände kennzeichnen, Freisitze (Balkone/Loggien) an der Hauptfassade andeuten.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 24",
  "sketch": true
 },
 {
  "id": "gl025",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Zeichnen Sie einen möglichen Grundriss eines 5-Spänners.",
  "answer": "Skizze (was sie zeigen muss): ein Regelgeschoss-Grundriss, in dem ein Treppenhaus auf einem Podest fünf Wohnungen erschließt. Bei fünf Wohnungen je Kern empfiehlt sich ein kurzer innenliegender Flur am Treppenhaus, von dem die Eingänge abgehen.\n- Zwei Eck-/Endwohnungen mit zweiseitiger Orientierung und Querlüftung.\n- Drei innere Wohnungen, einseitig orientiert (zur Haupt- bzw. Gartenseite), mit innenliegenden Bädern und Nebenräumen am Kern/Flur.\n- Kompakter, eher tiefer Baukörper, um die Wohnungen um den Kern zu gruppieren.\n- Maßstab etwa 1:100, Nordpfeil, Treppe und Aufzug, Wohnungstrennwände und tragende Wände kennzeichnen, Freisitze andeuten.\nHinweis: Ein 5-Spänner ist wirtschaftlich (viele Wohnungen je Kern), erkauft dies aber mit benachteiligten, einseitig orientierten Innenwohnungen.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 25",
  "sketch": true
 },
 {
  "id": "gl026",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Was sind die Vorteile und Nachteile eines innenliegenden Treppenhauses?",
  "answer": "Ein innenliegendes Treppenhaus liegt im Inneren des Baukörpers und hat keine direkte Außenwand, also kein natürliches Tageslicht und keine direkte Belüftung.\nVorteile:\n- Sehr kompakte, flächensparende Organisation, der Kern liegt zentral und kurze Wege zu allen Wohnungen.\n- Wertvolle Fassadenfläche bleibt für Wohnräume frei (keine Fenster für das Treppenhaus nötig).\n- Begünstigt eine hohe Wohnungsdichte je Geschoss (z. B. bei Spännern mit innenliegendem Kern).\nNachteile:\n- Keine natürliche Belichtung und Belüftung, daher Kunstlicht und besondere Anforderungen an Entrauchung und Brandschutz (Sicherheitstreppenraum, maschinelle Rauchableitung).\n- Geringere Aufenthaltsqualität, höherer technischer Aufwand.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 26",
  "sketch": false
 },
 {
  "id": "gl027",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Worauf muss ein:e Architekt:in bei einem Erschließungssystem im Wohnungsbau achten?",
  "answer": "Beim Erschließungssystem ist auf folgende Punkte zu achten:\n- Wirtschaftlichkeit: möglichst wenig Verkehrsfläche, gutes Verhältnis von erschlossenen Wohnungen zu Erschließungskernen.\n- Wohnqualität: gute Orientierung und Belichtung der Wohnungen, Möglichkeit der Querlüftung, Schutz der Privatheit.\n- Brandschutz und Rettungswege: notwendige Treppenräume, zwei Rettungswege, Entrauchung, zulässige Rettungsweglängen.\n- Barrierefreiheit: stufenlose Zugänge, Aufzug, ausreichende Bewegungsflächen.\n- Belichtung und Belüftung der Erschließung selbst (außenliegend gegenüber innenliegend).\n- Adressbildung und Orientierung: klare, auffindbare Eingänge, Übergang von öffentlich über halböffentlich zu privat.\n- Soziale Qualität: Erschließung als möglicher Begegnungsraum (z. B. Laubengang) gegenüber rein funktionalem Gang.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 27",
  "sketch": false
 },
 {
  "id": "gl028",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Benennen Sie unterschiedliche Typen von „Freisitzen“ und erklären Sie deren unterschiedliches Wesen. Vor- und Nachteile, Besonderheiten, Herausforderungen.",
  "answer": "Freisitze sind private Außen- oder Halbaußenräume der Wohnung. Wichtige Typen:\n- Balkon: aus der Fassade auskragende, offene Plattform. Vorteile: viel Licht und freier Ausblick, einfache Nachrüstung. Nachteile: wenig Wetter- und Sichtschutz, exponiert. Herausforderung: Auskragung als Wärmebrücke, daher thermische Entkopplung (z. B. tragende Dämmelemente) nötig.\n- Loggia: in den Baukörper eingeschnittener, auf mehreren Seiten von Wand umschlossener Außenraum. Vorteile: geschützt, windstill, privater. Nachteile: weniger Licht in die dahinterliegenden Räume, kostet Wohnfläche.\n- Terrasse: ebenerdiger oder auf einer Decke liegender Freisitz (Garten- oder Dachterrasse). Vorteile: großzügig, direkter Außenbezug. Nachteile/Herausforderung: aufwändige Abdichtung und Entwässerung, bei Erdgeschoss Einblick/Privatheit.\n- Wintergarten: verglaster, an die Wohnung angeschlossener Raum. Vorteile: ganzjährig nutzbar, Klimapuffer und solare Gewinne. Nachteil/Herausforderung: Überhitzung im Sommer, daher Verschattung und Lüftung nötig.\n- Französischer Balkon: bodentiefe Fenster-/Türöffnung mit vorgesetztem Geländer, ohne begehbare Fläche. Vorteil: Licht und Öffnung bei geringem Aufwand. Nachteil: kein nutzbarer Außenraum.\nAllgemein wichtig sind Orientierung (Sonne), ausreichende Tiefe (Möblierbarkeit), Privatheit und Witterungsschutz.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 28",
  "sketch": false
 },
 {
  "id": "gl029",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "Welche unterschiedlichen Fassadentypen kennen Sie?",
  "answer": "Fassaden lassen sich nach dem Verhältnis von Öffnung zu Wandfläche und nach ihrer Beziehung zum Tragwerk unterscheiden:\n- Lochfassade: einzelne Fensteröffnungen (Löcher) in einer geschlossenen, meist tragenden Wand. Wandanteil überwiegt, klassisch beim Massivbau.\n- Bandfassade: horizontal durchlaufende Fensterbänder im Wechsel mit geschlossenen Brüstungsbändern, ermöglicht durch den Skelettbau (Langfenster).\n- Rasterfassade: ein regelmäßiges, oft quadratisches Raster aus tragenden oder gliedernden Elementen, das die Fassade strukturiert.\n- Vorhangfassade (Curtain Wall): vollflächig vor das Tragwerk gehängte, nichttragende Glas-/Pfosten-Riegel-Konstruktion.\nErgänzend unterscheidet man konstruktiv tragende von nichttragenden (vorgehängten) Fassaden sowie nach Material und Aufbau (z. B. ein- und zweischalig, hinterlüftet). Die Fassade drückt dabei das innere Tragsystem und die Nutzung nach außen aus.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 29",
  "sketch": false
 },
 {
  "id": "gl030",
  "path": "gebaeudelehre",
  "category": "Wohnungsbau",
  "question": "In welchem Spannungsfeld stehen Gebäudefassaden (öffentlicher Raum, Gebäude)?",
  "answer": "Die Fassade ist die Grenz- und Vermittlungsfläche zwischen dem privaten Inneren des Gebäudes und dem öffentlichen Außenraum. Sie steht damit in einem Spannungsfeld zwischen mehreren Ansprüchen:\n- Innen gegenüber Außen: Sie soll die innere Nutzung (Wohnen, Räume, Konstruktion) ausdrücken und zugleich auf den städtischen Kontext reagieren.\n- Privat gegenüber öffentlich: Sie muss Schutz, Rückzug und Privatheit gewähren, aber auch Adresse bilden, Eingänge zeigen und am öffentlichen Leben teilhaben (Blickbeziehungen, Erdgeschosszone).\n- Individuum gegenüber Stadt: Sie ist Ausdruck des einzelnen Bauwerks und zugleich Baustein des Straßen- und Stadtraums, sie muss sich einfügen und mitgestalten.\n- Funktion gegenüber Repräsentation: bauphysikalische Aufgaben (Belichtung, Sonnenschutz, Wärmeschutz) gegenüber gestalterischem und kulturellem Ausdruck.\nDie Fassade verhandelt also stets zwischen dem Bedürfnis des Gebäudes und den Anforderungen des öffentlichen Raums.",
  "source": "Gebäudelehre · Wohnungsbau · Frage 30",
  "sketch": false
 },
 {
  "id": "st001",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Erklären Sie mit Ihren eigenen Worten, was man unter „Stadt\" versteht.",
  "answer": "Eine Stadt ist eine dauerhafte, dicht und planmäßig bebaute Siedlung mit hoher Bevölkerungszahl und Bebauungsdichte, die sich vom Land durch Größe, Konzentration und Funktionsvielfalt abgrenzt. Konstituierend sind nach Louis Wirth drei Merkmale: Größe (viele Einwohner), Dichte (enge räumliche Packung) und Heterogenität (soziale, kulturelle und funktionale Vielfalt). Die Stadt bündelt zentrale Funktionen für ihr Umland: Markt und Handel, Verwaltung und Recht, Kult und Bildung, Produktion und Dienstleistung.\nKonstituierend ist die Trennung von Wohnen und Erwerb sowie das öffentliche Leben im öffentlichen Raum (Straße, Platz, Markt). Historisch war die Stadt zudem rechtlich definiert (Stadtrecht, Mauer, Markt, Münze). Im heutigen Verständnis steht weniger die Mauer als die Urbanität im Vordergrund: Dichte, Nutzungsmischung und die Gleichzeitigkeit des Verschiedenen.",
  "source": "Städtebau · Was ist Stadt? · Frage 1",
  "sketch": false
 },
 {
  "id": "st002",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Benennen Sie Eckpunkte der historischen Entwicklung der Stadt (Antike, mittelalterliche europäische Stadt, europäische Stadt der Neuzeit).",
  "answer": "Antike: Die griechische Polis verbindet Stadt und Bürgergemeinde, mit Agora als politischem und Akropolis als sakralem Zentrum. Die hippodamische Planung (Milet, Priene) bringt das orthogonale Rastersystem. Die römische Stadt formalisiert dies im Castrum mit Cardo und Decumanus, Forum am Kreuzungspunkt sowie Aquädukten und Thermen.\nMittelalterliche europäische Stadt: meist organisch gewachsen um Markt, Kirche und Rathaus, ummauert, mit enger Parzellierung und Stadtrecht („Stadtluft macht frei\"). Daneben die planmäßige Gründungsstadt mit regelmäßigem Grundriss.\nNeuzeit: Renaissance und Barock bringen Idealstadt, Geometrie, Perspektive und Achsen (Palmanova, barocke Residenzstädte wie Karlsruhe, Versailles). Die Industrialisierung des 19. Jahrhunderts führt zu Stadterweiterung und Blockrandstadt (Wiener Ringstraße, Berliner Mietskaserne, Pariser Boulevards unter Haussmann). Die Moderne des 20. Jahrhunderts löst mit Zeilenbau, Funktionstrennung und autogerechter Stadt (Charta von Athen) die kompakte Blockstadt auf.",
  "source": "Städtebau · Was ist Stadt? · Frage 2",
  "sketch": false
 },
 {
  "id": "st003",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Geben Sie einen Überblick über die historische Entwicklung des Verständnisses von Stadt und Land.",
  "answer": "Antike und Mittelalter: Stadt und Land bilden einen klaren Gegensatz. Die ummauerte Stadt ist Rechts-, Markt- und Schutzraum, das Land ist agrarisches Versorgungsgebiet. Die Mauer markiert die scharfe Grenze zwischen innen und außen.\n19. Jahrhundert: Mit Industrialisierung und Eisenbahn wächst die Stadt über ihre Grenzen, die Mauern fallen, Vorstädte und Vororte entstehen. Ebenezer Howards Gartenstadt (1898) sucht die Versöhnung von Stadt und Land im „Stadt-Land-Magnet\".\n20. Jahrhundert: Suburbanisierung, Zersiedelung und Verkehr lassen die klare Grenze verschwimmen. Die Stadt franst ins Land aus.\nGegenwart: Der Gegensatz Stadt/Land löst sich auf zugunsten diffuser Übergangszonen. Thomas Sieverts beschreibt diesen verstädterten Zwischenraum als „Zwischenstadt\", eine StadtLandschaft ohne klares Zentrum und ohne Rand.",
  "source": "Städtebau · Was ist Stadt? · Frage 3",
  "sketch": false
 },
 {
  "id": "st004",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Was ist Städtebau? Welche Ziele verfolgt der Städtebau?",
  "answer": "Städtebau ist die Disziplin der räumlichen, funktionalen und gestalterischen Ordnung der Stadt im Maßstab zwischen Architektur und Regionalplanung. Er gestaltet die Beziehung von Gebäuden, Freiräumen, Erschließung und Nutzungen zu einem zusammenhängenden Stadtgefüge.\nZentrale Ziele:\n- Funktionsfähigkeit: tragfähige Mischung von Wohnen, Arbeiten, Versorgung und Erholung, gute Erschließung.\n- Räumliche Qualität: gefasste, nutzbare öffentliche Räume (Straße, Platz), ablesbare Stadtgestalt und Maßstäblichkeit.\n- Nachhaltigkeit: kompakte, ressourcenschonende, klimagerechte Strukturen, Innenentwicklung vor Außenentwicklung.\n- Soziale Ziele: Durchmischung, bezahlbarer Wohnraum, Teilhabe und Gerechtigkeit.\n- Identität und Baukultur: Bezug zum Ort, zur Geschichte und zum Genius Loci.\nRechtliche Grundlagen in Deutschland sind das Baugesetzbuch (BauGB) mit Flächennutzungs- und Bebauungsplan sowie die Baunutzungsverordnung (BauNVO).",
  "source": "Städtebau · Was ist Stadt? · Frage 4",
  "sketch": false
 },
 {
  "id": "st005",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Was versteht man unter dem Begriff „Topologie des Ortes\"?",
  "answer": "Die Topologie des Ortes beschreibt die lagebezogenen, relationalen Eigenschaften eines Ortes, also nicht seine metrischen Maße, sondern die Beziehungen von oben und unten, innen und außen, nah und fern, Zentrum und Rand, offen und geschlossen. Es geht um die strukturelle Lagebeziehung der Elemente zueinander und zur Landschaft.\nTomás Valena hat in „Beziehungen. Über den Ortsbezug in der Geschichte der Architektur\" gezeigt, dass Architektur durch solche topologischen Bezüge Ort stiftet, etwa durch Achsen, Zentrierung, Reihung, Schichtung oder Bezug auf Landmarken. Christian Norberg-Schulz fasst Ort phänomenologisch über das Verhältnis von Landschaft (Erde) und Himmel sowie über Zentrum, Weg und Bereich. Die topologische Lesart ist Grundlage des ortsbezogenen Entwerfens, weil sie erklärt, wie ein Bauwerk auf die vorgefundene räumliche Konstellation antwortet.",
  "source": "Städtebau · Was ist Stadt? · Frage 5",
  "sketch": false
 },
 {
  "id": "st006",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Erklären Sie die Begriffe Stadtbaustrukturen, Stadtraumstrukturen und Stadtmorphologie.",
  "answer": "Die drei Begriffe betrachten die Stadt aus komplementären Blickwinkeln.\n- Stadtbaustrukturen: die baulichen Bausteine der Stadt, also die gebaute Masse und ihre Typen (Block, Zeile, Reihe, Solitär, Hof, Gruppe, Cluster, Großform, Hybrid). Es geht um die Figur, das Gebaute, die Anordnung der Baukörper.\n- Stadtraumstrukturen: die Kehrseite, also der durch die Baukörper gefasste Freiraum. Im Blick stehen Straße, Platz, Gasse und Park als Raum, der negativ aus der Bebauung entsteht. Stadtbaustruktur und Stadtraumstruktur verhalten sich wie Figur und Grund.\n- Stadtmorphologie: die Lehre von der Gestalt und Form der Stadt und ihrer Entstehung. Sie untersucht das Zusammenwirken von Grundriss (Straßennetz, Parzellen), Baustruktur und Nutzung, ihre historische Schichtung und ihre Gesetzmäßigkeiten. Der Schwarzplan ist ihr wichtigstes Analysewerkzeug.",
  "source": "Städtebau · Was ist Stadt? · Frage 6",
  "sketch": false
 },
 {
  "id": "st007",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Erläutern Sie anhand von Beispielen die Begriffe Nachhaltigkeit, Urbanität, Nutzungsmischung, Identität, Ästhetik und Baukultur.",
  "answer": "- Nachhaltigkeit: dauerhaft tragfähige Stadt in ökologischer, sozialer und ökonomischer Hinsicht, etwa kompakte Bauweise, kurze Wege und Innenentwicklung. Beispiel: Vauban in Freiburg als autoarmes, energieeffizientes Quartier.\n- Urbanität: Dichte, Vielfalt, Öffentlichkeit und Lebendigkeit, die „Gleichzeitigkeit des Verschiedenen\". Beispiel: die Altstadt von Bologna mit ihren Arkaden und ihrer Mischung.\n- Nutzungsmischung: Verschränkung von Wohnen, Arbeiten, Handel und Kultur statt Funktionstrennung. Beispiel: die Gründerzeit-Blockstadt mit Läden im Erdgeschoss und Wohnen darüber.\n- Identität: Unverwechselbarkeit und Wiedererkennbarkeit eines Ortes durch seine Merkmale. Beispiel: die Speicherstadt Hamburg.\n- Ästhetik: die sinnliche, gestalterische Qualität von Raum, Proportion und Material. Beispiel: die Platzfolgen Venedigs.\n- Baukultur: der Anspruch auf qualitätvolle, kontextgerechte Gestaltung des gebauten Umfelds als gesellschaftliche Aufgabe, in Deutschland gebündelt durch die Bundesstiftung Baukultur.",
  "source": "Städtebau · Was ist Stadt? · Frage 7",
  "sketch": false
 },
 {
  "id": "st008",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Welches sind die zentralen Rahmenbedingungen, mit denen sich die Stadt der Zukunft auseinandersetzen muss?",
  "answer": "- Klimawandel: Hitze, Starkregen und Dürre erfordern Anpassung durch Grün, Entsiegelung, Wasserspeicher und das Leitbild der „Schwammstadt\".\n- Ressourcen und Energie: Dekarbonisierung, Bauen im Bestand, Kreislaufwirtschaft und graue Energie statt Abriss und Neubau.\n- Demografie: Alterung, Schrumpfung in einigen Regionen, Wachstum in den Metropolen, Migration und kulturelle Vielfalt.\n- Wohnungsfrage: bezahlbarer Wohnraum, Flächendruck und soziale Mischung.\n- Mobilitätswende: Abkehr von der autogerechten Stadt hin zur Stadt der kurzen Wege und zum Umweltverbund.\n- Digitalisierung: Smart City, neue Arbeits- und Handelsformen, Folgen für Innenstädte.\n- Flächeninanspruchnahme: Begrenzung des Flächenverbrauchs, Innenentwicklung vor Außenentwicklung, Reaktivierung von Brachen.\nDiese Rahmenbedingungen verstärken das Leitbild der kompakten, gemischten und grünen Stadt.",
  "source": "Städtebau · Was ist Stadt? · Frage 8",
  "sketch": false
 },
 {
  "id": "st009",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Welches Phänomen verbirgt sich hinter dem Begriff der StadtLandschaft? Zeigen Sie die Positionen der Debatte „kompakte Stadt vs. offene Stadtagglomeration\" auf.",
  "answer": "StadtLandschaft bezeichnet das Verschwimmen der klaren Grenze zwischen Stadt und Land zu einem ausgedehnten, verstädterten Übergangsraum. Thomas Sieverts hat dieses Phänomen als „Zwischenstadt\" beschrieben: ein dispersives Gebilde aus Siedlungssplittern, Gewerbe, Infrastruktur und Restlandschaft ohne klares Zentrum und ohne ablesbaren Rand.\nDie Debatte stellt zwei Positionen gegenüber.\n- Kompakte Stadt: Verdichtung, klare Stadtkante, Innenentwicklung, kurze Wege. Vorteile sind Flächen- und Ressourcensparen, Urbanität und tragfähige Infrastruktur. Risiken sind Dichtestress und Verdrängung. Leitbild der europäischen Stadt.\n- Offene Stadtagglomeration: Akzeptanz der disperse gewachsenen Zwischenstadt als reale Lebensform, die man gestalterisch qualifizieren statt rückbauen soll. Vorteile sind Naturnähe und Flexibilität. Nachteile sind hoher Flächen- und Verkehrsverbrauch und fehlende Urbanität. Die Lehrmeinung favorisiert das Leitbild der kompakten Stadt, fordert aber zugleich, die Zwischenstadt ernst zu nehmen.",
  "source": "Städtebau · Was ist Stadt? · Frage 9",
  "sketch": false
 },
 {
  "id": "st010",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Was ist Stadtraum? Worin liegt der Unterschied zwischen Stadtraum und architektonischem Raum?",
  "answer": "Stadtraum ist der öffentlich zugängliche Außenraum der Stadt, der durch die umstehenden Baukörper gefasst wird: Straßen, Gassen, Plätze, Höfe und Parks. Er entsteht negativ als Zwischenraum zwischen den Gebäuden und ist Bühne des öffentlichen Lebens.\nUnterschiede zum architektonischen Raum:\n- Lage: Stadtraum ist außen und öffentlich, architektonischer Raum ist innen und meist privat oder halböffentlich.\n- Abschluss: der architektonische Raum ist allseitig durch Wände, Boden und Decke umschlossen, der Stadtraum ist nach oben zum Himmel offen und nur seitlich durch Fassaden gefasst.\n- Maßstab und Autor: Stadtraum ist großmaßstäblich und meist Resultat vieler Bauherren und langer Zeit, der architektonische Raum ist eines Entwurfs.\nGemeinsam ist beiden das Prinzip der Raumbildung durch begrenzende Flächen. Camillo Sitte hat den Stadtraum, besonders den Platz, als bewusst zu komponierenden Raum verstanden.",
  "source": "Städtebau · Was ist Stadt? · Frage 10",
  "sketch": false
 },
 {
  "id": "st011",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Klären Sie die Begriffe „Raumkörper\" und „Körper im Raum\" im Zusammenhang mit Stadt. Benennen Sie Beispiele.",
  "answer": "Die beiden Begriffe bezeichnen zwei gegensätzliche Verhältnisse von Baukörper und Raum.\n- Raumkörper (Körperraum): Die Bebauung bildet eine zusammenhängende Masse, aus der der Raum negativ herausgeschnitten ist. Nicht das Gebäude, sondern der gefasste Hohlraum (Straße, Platz) ist die eigentliche Figur. Das ist das Prinzip der traditionellen europäischen Stadt. Beispiel: die mittelalterliche Altstadt oder eine barocke Platzanlage wie die Place des Vosges in Paris.\n- Körper im Raum: Einzelne Baukörper stehen als freie Solitäre im fließenden, ungefassten Raum, der Raum ist Resthintergrund. Das ist das Prinzip der Moderne. Beispiel: die freistehenden Zeilen und Hochhäuser einer Siedlung der Nachkriegszeit oder die Hochhausscheiben der Ville Radieuse von Le Corbusier.\nIm Schwarzplan zeigt sich der Unterschied unmittelbar: bei der Raumkörperstadt ist das Schwarz zusammenhängend, bei der Körper-im-Raum-Stadt sind isolierte schwarze Punkte im Weiß verteilt.",
  "source": "Städtebau · Was ist Stadt? · Frage 11",
  "sketch": false
 },
 {
  "id": "st012",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Wie interpretieren Sie den „Nolli-Plan\"?",
  "answer": "Der Nolli-Plan ist der von Giambattista Nolli 1748 gezeichnete Stadtplan Roms („Pianta Grande di Roma\"). Seine Besonderheit ist die Figur-Grund-Darstellung: die bebaute Masse ist schwarz (poché) gefüllt, alle zugänglichen Räume sind weiß ausgespart.\nEntscheidend ist, dass Nolli den öffentlich zugänglichen Raum durchgehend weiß lässt, also nicht nur Straßen und Plätze, sondern auch die Innenräume öffentlicher Gebäude wie Kirchen, Höfe und das Pantheon. Privates ist schwarz, Öffentliches ist weiß. Damit liest der Plan die Stadt nach der Kategorie öffentlich/privat statt nach innen/außen.\nFür den Städtebau ist der Nolli-Plan grundlegend, weil er zeigt, dass öffentlicher Raum als zusammenhängendes, durch die Baumasse geformtes Kontinuum verstanden werden kann. Er ist das Vorbild des modernen Schwarzplans und ein Schlüsselbeleg im Figur-Grund-Denken, etwa in Rowe und Koetters „Collage City\".",
  "source": "Städtebau · Was ist Stadt? · Frage 12",
  "sketch": false
 },
 {
  "id": "st013",
  "path": "staedtebau",
  "category": "Was ist Stadt?",
  "question": "Was kann man unter „Raum als Katalysator\" verstehen?",
  "answer": "„Raum als Katalysator\" meint, dass ein gut gestalteter Stadtraum nicht nur Behälter, sondern Auslöser und Verstärker von Aktivität, Begegnung und Entwicklung ist. Der Raum wirkt wie ein Katalysator: Er ermöglicht und befördert soziales, kulturelles und wirtschaftliches Leben, ohne selbst „verbraucht\" zu werden.\nEin attraktiver öffentlicher Raum zieht Menschen an, fördert Aufenthalt, Austausch und Aneignung und kann dadurch ganze Quartiere aufwerten und weitere Investitionen anstoßen. Jan Gehl hat gezeigt, dass die Qualität des Raums das Verhalten steuert: notwendige, optionale und soziale Aktivitäten nehmen mit der Raumqualität zu.\nBeispiele sind die Wiederbelebung von Plätzen oder Uferzonen, die als Initialzündung für die Entwicklung umliegender Quartiere wirken, etwa der Umbau von Industriebrachen zu Parks wie der High Line in New York oder dem Park am Gleisdreieck in Berlin.",
  "source": "Städtebau · Was ist Stadt? · Frage 13",
  "sketch": false
 },
 {
  "id": "st014",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Welche Stadtbausteine sind Ihnen bekannt? Benennen, beschreiben und skizzieren Sie diese im Hinblick auf historische Entwicklung, Form, räumliche Struktur, Funktion und Besonderheiten.",
  "answer": "Die Skizze soll die Bausteine je im schematischen Lageplan oder Schwarzplan zeigen, mit Figur (schwarz) und Stadtraum (weiß) sowie kurzer Beschriftung.\n- Block / Blockrand: geschlossene Randbebauung um einen Innenhof, Parzellen am Rand. Historisch die Gründerzeitstadt des 19. Jahrhunderts. Klare Trennung von öffentlich (Straße) und privat (Hof), hohe Dichte, Nutzungsmischung. Skizze: geschlossenes Rechteck mit ausgespartem Hof.\n- Zeile: parallele, freistehende Bauriege, meist nach Süden orientiert. Leitbild der Moderne (Weimarer Republik). Gute Belichtung und Durchlüftung, aber ungefasste Resträume. Skizze: parallele Balken im Weiß.\n- Reihe: aneinandergereihte Einzelhäuser (Reihenhaus) mit eigenem Eingang und Garten. Skizze: Kette gleicher schmaler Häuser.\n- Solitär: freistehender Einzelbaukörper als Sonderbau (Kirche, Rathaus, Museum) oder Hochhaus. Akzent, Landmarke, Orientierung. Skizze: freier Körper im Raum.\n- Hof / Hofbau: nach innen orientierter Baukörper um einen Hof, der Hof ist das Zentrum. Skizze: Ring um Innenhof.\n- Gruppe: bewusst komponiertes Ensemble mehrerer Körper mit gestalterischem Zusammenhang. Skizze: lockere, aufeinander bezogene Körper.\n- Cluster: verschachtelte, additive Häufung gleichartiger Zellen. Skizze: dichte, verzahnte Wabenstruktur.\n- Kiste / Großform: ein einziger großer Baukörper, der ganze Funktionen oder ein Quartier aufnimmt. Skizze: großer kompakter Block.\n- Hybrid: Mischform, die mehrere Bausteine und Nutzungen in einem Körper vereint. Skizze: Block mit aufgesetzten Solitären.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 14",
  "sketch": true
 },
 {
  "id": "st015",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Benennen Sie jeweils ein historisches und ein zeitgenössisches Beispiel zu den einzelnen Stadtbausteinen.",
  "answer": "- Block / Blockrand: historisch die Berliner und Wiener Gründerzeitblöcke (19. Jh.), zeitgenössisch die behutsam erneuerten IBA-Blöcke der IBA Berlin 1987 oder Neubauquartiere wie das Französische Viertel Tübingen.\n- Zeile: historisch die Siedlung Dessau-Törten (Gropius, ab 1926) oder Siemensstadt Berlin (1929), zeitgenössisch verdichtete Wohnzeilen heutiger Quartiere.\n- Reihe: historisch die englischen Terraced Houses, zeitgenössisch Reihenhausgruppen im aktuellen Wohnungsbau.\n- Solitär: historisch ein gotischer Dom oder ein Renaissance-Rathaus, zeitgenössisch die Elbphilharmonie Hamburg (Herzog & de Meuron, eröffnet 2017).\n- Hof / Hofbau: historisch der römische Peristylhof oder das Kloster, zeitgenössisch das Bürohaus mit Atrium.\n- Gruppe: historisch die Akropolis von Athen, zeitgenössisch eine komponierte Campus- oder Museumsanlage.\n- Cluster: historisch ein orientalischer Medina-Stadtteil, zeitgenössisch Habitat 67 in Montreal (Moshe Safdie, 1967).\n- Kiste / Großform: historisch der Crystal Palace London (1851), zeitgenössisch ein großes Stadtquartier oder Einkaufszentrum wie der Potsdamer Platz als Großform.\n- Hybrid: historisch die mittelalterliche Ponte Vecchio mit Bebauung, zeitgenössisch die Markthal Rotterdam (MVRDV, 2014) oder das Linked Hybrid Peking (Steven Holl, 2009).",
  "source": "Städtebau · Stadtbaustrukturen · Frage 15",
  "sketch": false
 },
 {
  "id": "st016",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Diskutieren Sie die Vor- und Nachteile des Stadtbausteins der Reihe.",
  "answer": "Die Reihe meint aneinandergereihte, schmale Einzelhäuser (Reihenhaus) mit eigenem Zugang von der Straße und privatem Garten an der Rückseite.\nVorteile:\n- Wirtschaftlichkeit: gemeinsame Trennwände sparen Fläche, Material und Heizenergie, kompakte Erschließung.\n- Dichte mit Individualität: höhere Dichte als das freistehende Einfamilienhaus bei eigenem Eingang, Garten und Identität.\n- Klare Orientierung: Straßenseite öffentlich, Gartenseite privat, gute Belichtung von zwei Seiten.\n- Flächensparende Alternative zur Zersiedelung.\nNachteile:\n- Begrenzte Belichtung und Lüftung nur über zwei Schmalseiten, innen liegende Räume sind dunkel.\n- Schallübertragung und geringere Privatheit zwischen den Häusern.\n- Eingeschränkte Grundrissflexibilität durch die schmale, tiefe Parzelle.\n- Gefahr der Monotonie bei serieller Wiederholung ohne Rhythmisierung.\nDie Reihe ist damit ein guter Kompromiss zwischen Dichte und individuellem Wohnen, verlangt aber sorgfältige Gliederung und Schallschutz.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 16",
  "sketch": false
 },
 {
  "id": "st017",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Erläutern Sie die Besonderheiten der Berliner Blockstrukturen.",
  "answer": "Die Berliner Blockstrukturen entstanden im Zuge der Gründerzeit auf Grundlage des Hobrecht-Plans von 1862, der ein großmaßstäbliches Straßen- und Blockraster über die wachsende Stadt legte. Charakteristisch sind sehr große, tiefe Blöcke mit hoher baulicher Dichte.\nBesonderheiten:\n- Große Blocktiefe: Um die Baumasse unterzubringen, wurde nicht nur das Vorderhaus an der Straße, sondern auch Seitenflügel und Quergebäude im Inneren gebaut, verbunden durch enge Hinterhöfe.\n- Mietskaserne: Der so entstandene Typ verbindet repräsentatives Vorderhaus (bürgerliches Wohnen) mit dichter, schlecht belichteter Hinterhofbebauung (Arbeiterwohnen) im selben Block, also soziale Schichtung in der Tiefe.\n- Hofmaß: Die Mindestgröße der Höfe wurde durch die Feuerlöschordnung bestimmt (Spritzenhof von rund 5,34 m im Quadrat), was zu engen, dunklen Höfen führte.\n- Geschlossener Blockrand: durchgehende Traufhöhe und Blockkante prägen das einheitliche Stadtbild.\nDie Kritik an Enge und Hygiene führte zu Reformen, später öffneten Sanierung und die IBA 1984/87 die Blöcke durch Entkernung und behutsame Stadterneuerung.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 17",
  "sketch": false
 },
 {
  "id": "st018",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Worin unterscheiden sich Blockrandbebauungen von Hofbauten?",
  "answer": "Beide bilden einen Innenhof, unterscheiden sich aber in Orientierung, Parzellierung und Entstehung.\nBlockrandbebauung:\n- Besteht aus vielen einzelnen, additiv aneinandergebauten Parzellen, die gemeinsam den Blockrand bilden.\n- Orientiert sich primär nach außen zur Straße, der Hof ist Restraum und dient Belichtung, Erschließung und Nebennutzung.\n- Resultat vieler Bauherren über die Zeit, daher heterogene Fassaden.\n- Beispiel: der Gründerzeitblock.\nHofbau (Hofhaus):\n- Ist ein einziger, zusammenhängend geplanter Baukörper, der sich bewusst um den Hof legt.\n- Orientiert sich nach innen zum Hof, der Hof ist das gestaltete Zentrum und Hauptraum (Belichtung, Aufenthalt, Repräsentation).\n- Meist ein Bauherr und Entwurf, einheitliche Gestalt.\n- Beispiel: das römische Atrium- oder Peristylhaus, der Klosterhof, das moderne Atriumhaus.\nKurz: Der Blockrand ist nach außen orientierte, parzellierte Bebauung mit Resthof, der Hofbau ist ein nach innen orientierter Einzelbau mit gestaltetem Zentrum.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 18",
  "sketch": false
 },
 {
  "id": "st019",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Wodurch unterscheiden sich die Passage und die Shopping Mall voneinander?",
  "answer": "Beide sind überdachte Handelsräume, unterscheiden sich aber in Zeit, Lage, Bezug zur Stadt und Öffentlichkeit.\nPassage:\n- Entstanden im frühen 19. Jahrhundert (Paris, Mailand) als glasüberdachte Ladenstraße.\n- Liegt in der gewachsenen Innenstadt und durchschneidet einen Block als öffentlicher Durchgang, der zwei Straßen verbindet.\n- Bleibt Teil des öffentlichen Stadtraums, der Maßstab ist kleinteilig, das Glasdach belichtet natürlich.\n- Beispiel: Galleria Vittorio Emanuele II Mailand (1877), Pariser Passagen.\nShopping Mall:\n- Entstanden im 20. Jahrhundert, geprägt durch Victor Gruen (USA, 1950er Jahre).\n- Liegt oft am Stadtrand an Verkehrsknoten, ist introvertiert und von Parkplätzen umgeben.\n- Ist privater, kontrollierter Innenraum mit Hausrecht, künstlich klimatisiert und belichtet, nach außen geschlossen, organisiert um Ankermieter.\n- Beispiel: die suburbane Mall, in Deutschland das Einkaufszentrum auf der grünen Wiese.\nKurz: Die Passage ist öffentlicher, in die Stadt eingebundener Durchgang, die Mall ist ein in sich geschlossener, privat verwalteter Konsumbinnenraum.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 19",
  "sketch": false
 },
 {
  "id": "st020",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Nennen und beschreiben Sie Beispiele für Siedlungen, die durch Zeilenbau geprägt sind, unter unterschiedlichen Aspekten.",
  "answer": "Der Zeilenbau ist das Leitbild der Siedlungen der Weimarer Republik (Neues Bauen, Neue Sachlichkeit), mit parallel nach Süden orientierten, freistehenden Wohnzeilen für Licht, Luft und Sonne.\n- Siemensstadt, Berlin (1929-31, Scharoun u.a., heute UNESCO-Welterbe): Aspekt der locker gegliederten Zeilen verschiedener Architekten, durchgrünt, mit gestalterischer Vielfalt im einheitlichen System.\n- Dessau-Törten (Walter Gropius, ab 1926): Aspekt der Rationalisierung und Vorfertigung, serielle Bauweise und tayloristisch organisierte Baustelle, Selbstversorgersiedlung mit Gärten.\n- Weiße Stadt Berlin-Reinickendorf (1929-31, Ahrends, Büning, Salvisberg): Aspekt der konsequenten weißen Moderne und der städtebaulichen Komposition, etwa mit dem Brückenhaus über die Straße.\n- Hufeisensiedlung Britz (Bruno Taut, 1925-30): Aspekt der Verbindung von Zeile mit der prägnanten Hufeisenform und der Farbgestaltung (Taut als „Farbenarchitekt\").\nGemeinsame Vorteile sind Belichtung, Durchlüftung und Hygiene, gemeinsamer Nachteil ist der ungefasste, hierarchielose Zwischenraum ohne klaren öffentlichen oder privaten Charakter.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 20",
  "sketch": false
 },
 {
  "id": "st021",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Dem Solitär kommen je nach Kontext unterschiedliche Funktionen zu. Erklären Sie dies anhand mehrerer Beispiele.",
  "answer": "Der Solitär ist ein freistehender Einzelbaukörper, der sich bewusst von der umgebenden Bebauung absetzt. Seine Wirkung und Funktion hängt vom räumlichen und historischen Kontext ab.\n- Als Sonderbau in der dichten Stadt: Der Solitär kennzeichnet das öffentlich Bedeutsame und hebt es aus dem Wohngewebe heraus. Beispiel: die gotische Kathedrale oder das Rathaus als Dominante über der Altstadt.\n- Als Landmarke und Orientierungspunkt: Der Solitär strukturiert das Stadtbild und schafft Merkpunkte im Sinne Kevin Lynchs. Beispiel: ein Turm oder die Elbphilharmonie Hamburg.\n- Als Raumbildner: Ein Solitär kann einen Platz zonieren oder einen Raumabschluss bilden. Beispiel: ein Pavillon oder Monument in der Platzmitte.\n- Als Akzent oder Ikone: das freistehende Museum oder Hochhaus als Zeichen. Beispiel: das Guggenheim Bilbao (Gehry, 1997) als identitätsstiftendes Einzelobjekt.\n- Als negatives Phänomen: in der aufgelösten Stadt der Moderne wird der Solitär zum beziehungslosen „Körper im Raum\" ohne Stadtraumbildung.\nDie Sonderstellung des Solitärs ist also nur wirksam, solange er Ausnahme in einer Regel bleibt.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 21",
  "sketch": false
 },
 {
  "id": "st022",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Worin liegt der Unterschied zwischen der Gruppe und dem Cluster? Beschreiben und bewerten Sie jeweils Beispiele.",
  "answer": "Gruppe und Cluster sind beide additive Bausteine aus mehreren Körpern, unterscheiden sich aber in Ordnungsprinzip und Verzahnung.\nGruppe:\n- Ein bewusst komponiertes Ensemble eigenständiger Baukörper, die durch gestalterische Beziehung (Achse, Maßstab, Material, Bezug auf den Freiraum) zusammengehalten werden, aber als Einzelne ablesbar bleiben.\n- Beispiel: die Akropolis von Athen mit der austarierten Stellung der Tempel, oder eine moderne Campusanlage. Bewertung: klare Lesbarkeit und Hierarchie, hohe gestalterische Qualität, aber abhängig von einem starken Entwurfskonzept.\nCluster:\n- Eine dichte, verschachtelte, oft wachstumsoffene Häufung gleichartiger Zellen, die sich verzahnen und ineinandergreifen, meist ohne übergeordnete Achse, eher netzartig.\n- Der Begriff geht auf das Team 10 (Alison und Peter Smithson) als Kritik an der starren Charta von Athen zurück.\n- Beispiel: Habitat 67 in Montreal (Moshe Safdie) oder die gewachsene Kasbah. Bewertung: hohe Dichte, Vielfalt und Identität, gemeinschaftsbildend, aber Gefahr von Unübersichtlichkeit und schwieriger Erschließung.\nKurz: Die Gruppe ordnet eigenständige Körper kompositorisch, der Cluster verzahnt gleichartige Zellen zu einem dichten Gefüge.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 22",
  "sketch": false
 },
 {
  "id": "st023",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Warum wurde die „Kiste\" als städtebaulicher Baustein lange nicht wahrgenommen und warum rückt sie zunehmend ins Zentrum des Interesses?",
  "answer": "Die „Kiste\" meint die introvertierte Großform, den einzelnen sehr großen Baukörper, der in sich ganze Nutzungen aufnimmt: Kaufhaus, Einkaufszentrum, Logistikhalle, Messe, Großmarkt, Parkhaus.\nLange nicht wahrgenommen, weil:\n- Sie galt als banaler Zweckbau ohne architektonischen oder städtebaulichen Anspruch, als reine Hülle der Funktion.\n- Sie ist nach außen geschlossen und beziehungslos, bildet keinen Stadtraum und keine gegliederte Fassade, entzieht sich daher der überlieferten Stadtbaulehre von Block, Platz und Straße.\n- Sie liegt oft an Rändern und Peripherien, im Schwarzplan als anonyme Fläche.\nZunehmend im Zentrum des Interesses, weil:\n- Die Großform prägt faktisch große Teile der heutigen Stadt und Zwischenstadt und ist nicht mehr zu ignorieren.\n- Maßstab und Flächenbedarf moderner Nutzungen (Handel, Logistik, Kultur, Stadien) erzeugen zwangsläufig Großformen.\n- Innenentwicklung, Umnutzung und Aufstockung dieser Baukörper bieten Potenzial.\n- Beispiele wie die Markthal Rotterdam oder Kulturbauten zeigen, dass die Kiste durch Hybridisierung und Öffnung zum aktiven, urbanen Baustein werden kann. Rem Koolhaas hat dies als „Bigness\" theoretisiert.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 23",
  "sketch": false
 },
 {
  "id": "st024",
  "path": "staedtebau",
  "category": "Stadtbaustrukturen",
  "question": "Erklären Sie die These: „Die gebaute Umwelt wird nicht von rein abgrenzbaren Baustrukturen bestimmt, sondern von Hybriden.\"",
  "answer": "Die These besagt, dass sich die reale Stadt nur selten aus reinen, lehrbuchhaften Bausteinen (reiner Block, reine Zeile, reiner Solitär) zusammensetzt. Tatsächlich überlagern und mischen sich diese Typen zu Hybriden, die mehrere Strukturen, Nutzungen und Maßstäbe in einem Baukörper verbinden.\nGründe:\n- Funktionale Komplexität: Wohnen, Arbeiten, Handel, Kultur und Verkehr werden verschränkt, um Dichte und Nutzungsmischung zu erreichen, das sprengt den reinen Typ.\n- Historische Schichtung: Städte wachsen über die Zeit, alte und neue Strukturen überlagern sich, die Stadt ist ein Palimpsest.\n- Großer Maßstab: Großformen verbinden zwangsläufig mehrere Bausteine.\nDer Hybrid kombiniert etwa einen Blockrand mit aufgesetztem Solitär oder eine Großform mit durchlaufendem öffentlichem Raum. Beispiele sind das Linked Hybrid in Peking (Steven Holl), die Markthal Rotterdam (MVRDV) oder Wohnbauten mit verschränkten Nutzungen. Steven Holl und Joseph Fenton haben den „Hybrid Building\" als eigenständige Kategorie beschrieben. Die Konsequenz für den Entwurf ist, dass man nicht in reinen Typen, sondern in Überlagerungen und Verflechtungen denken muss.",
  "source": "Städtebau · Stadtbaustrukturen · Frage 24",
  "sketch": false
 },
 {
  "id": "st025",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Welche wichtigen Aufgaben haben Stadträume zu erfüllen?",
  "answer": "Stadträume sind die öffentlich nutzbaren Außenräume zwischen den Gebäuden und übernehmen mehrere Aufgaben zugleich:\n- Erschließung und Verbindung: Wege, Straßen und Plätze ordnen die Bewegung von Menschen, Gütern und Verkehr und verknüpfen die Stadtteile.\n- Aufenthalt und Begegnung: Sie bieten Raum für Kommunikation, Markt, Spiel, Ruhe und gesellschaftliches Leben (öffentliche Sphäre).\n- Orientierung und Identität: Markante Räume und Raumfolgen machen die Stadt lesbar und stiften Wiedererkennbarkeit (Genius Loci).\n- Repräsentation: Plätze und Achsen geben gesellschaftlichen, religiösen oder politischen Institutionen einen würdigen Ort.\n- Ökologie und Klima: Grün- und Freiräume sorgen für Durchlüftung, Beschattung, Versickerung und Aufenthaltsqualität.\nEin guter Stadtraum ist zugleich Bewegungsraum und Aufenthaltsraum und vermittelt zwischen privatem Gebäude und öffentlicher Allgemeinheit.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 25",
  "sketch": false
 },
 {
  "id": "st026",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Diskutieren Sie die Begriffe „Körperraum\" und „Raumkörper\" im Zusammenhang mit Stadt anhand von Beispielen.",
  "answer": "Die beiden Begriffe beschreiben zwei entgegengesetzte Auffassungen vom Verhältnis zwischen Baumasse und Freiraum.\n- Körper im Raum (Raumkörperstadt im Sinne der Moderne): Das Gebäude wird als freistehender, plastischer Baukörper begriffen, der von Raum umflossen wird. Der Außenraum ist Rest- und Abstandsfläche, nicht selbst gestaltet. Beispiel: die freistehenden Zeilen und Solitäre der Moderne, etwa die Weißenhofsiedlung Stuttgart 1927 oder Le Corbusiers Unité d'Habitation Marseille 1952.\n- Raumkörper (Körperraum): Nicht der Baukörper, sondern der umschlossene Außenraum ist die gestaltete Figur. Die Bebauung bildet die Wände eines klar gefassten Raums, der Freiraum wird zur positiven, plastischen Form, der Raum selbst wird zum Körper. Beispiel: die Piazza San Marco in Venedig oder der geschlossene Block der Gründerzeit, dessen Fassaden Straße und Platz fassen.\nIn der Figur-Grund-Lesart ist beim Raumkörper der Freiraum die ablesbare Figur, beim Körper im Raum das Gebäude. Die europäische Stadt lebt vom Raumkörper, die funktionalistische Moderne setzte auf den isolierten Körper im Raum.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 26",
  "sketch": false
 },
 {
  "id": "st027",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Welche Stadtraumtypen sind Ihnen bekannt?",
  "answer": "Man unterscheidet die öffentlichen Stadträume nach ihrer Grundform und Funktion:\n- Lineare Räume (Bewegungsräume): Straße, Gasse, Allee, Boulevard, Promenade. Sie sind gerichtet und verbinden.\n- Punktuelle bzw. flächige Räume (Aufenthaltsräume): Plätze in ihren Ausprägungen wie Markt-, Kirch-, Rathaus- oder Verkehrsplatz.\n- Grünräume: Park, Grünzug, Promenade, Stadtwald als landschaftlich geprägte Freiräume.\nQuer dazu lassen sich Stadträume nach dem Grad der Fassung unterscheiden: geschlossene, klar gefasste Räume gegenüber offenen, fließenden Räumen. Die meisten Stadtgefüge bestehen aus einer Folge von linearen und platzartigen Räumen, also aus einem Wechsel von Bewegung und Aufenthalt.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 27",
  "sketch": false
 },
 {
  "id": "st028",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Der Stadtraum setzt sich aus unterschiedlichen Elementen zusammen. Um welche Elemente handelt es sich? Welche Möglichkeiten der Raumbildung gibt es?",
  "answer": "Raumbildende Elemente des Stadtraums:\n- Boden: Topografie, Belag, Niveauwechsel, der die Standfläche definiert.\n- Wände: die fassenden Vertikalen, vor allem Gebäudefassaden, aber auch Mauern, Baumreihen, Hecken.\n- Decke: die obere Begrenzung, meist der offene Himmel, teils ein Baumdach oder Arkaden und Passagen.\n- Öffnungen und Ränder: Zugänge, Durchblicke, Torsituationen, Raumkanten.\nMöglichkeiten der Raumbildung:\n- Durch bauliche Begrenzung (Wände/Fassaden) entsteht ein gefasster, geschlossener Raum.\n- Durch Vegetation (Baumreihen, Alleen) entsteht ein grüner Raum.\n- Durch Bodenmodellierung und Beläge wird Raum gegliedert und markiert.\n- Durch Möblierung, Brunnen, Denkmäler entstehen Bezugspunkte (Akzente).\nEntscheidend ist das Verhältnis von Höhe der Wände zur Weite des Raums, das über das Maß an Geborgenheit oder Weite bestimmt.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 28",
  "sketch": false
 },
 {
  "id": "st029",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Beschreiben Sie unterschiedliche Typologien der Raumbildung und benennen Sie je ein historisches und ein zeitgenössisches Beispiel.",
  "answer": "Typologien der Raumbildung lassen sich nach Geschlossenheit und Fügung ordnen:\n- Additive Reihung (lineare Bildung): aneinandergereihte Bauten fassen einen Straßenraum. Historisch: die mittelalterliche Gasse. Zeitgenössisch: die Blockrandzeile am Potsdamer Platz Berlin.\n- Umschließung (zentrierte Bildung): Bauten fassen ringsum einen Platz. Historisch: Piazza San Marco Venedig. Zeitgenössisch: der Schouwburgplein Rotterdam (West 8, 1996).\n- Solitärsetzung (Raumkörper): freistehende Körper im fließenden Raum. Historisch: das Pantheon im antiken Rom als Körper im Stadtgefüge. Zeitgenössisch: die Elbphilharmonie Hamburg (Herzog & de Meuron, 2017).\n- Hofbildung: Baukörper umschließen einen Innenraum. Historisch: der Palazzohof der Renaissance. Zeitgenössisch: Innenhöfe der IBA-Blöcke Berlin.\nGefasste, additive und umschließende Typen erzeugen Körperräume, die Solitärsetzung erzeugt Raumkörper.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 29",
  "sketch": false
 },
 {
  "id": "st030",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Was sind lineare Räume und welche Bedeutung haben sie für die Stadt?",
  "answer": "Lineare Räume sind gerichtete, längs orientierte Stadträume, deren Länge ihre Breite deutlich übersteigt, vor allem Straßen, Gassen, Alleen, Boulevards und Promenaden. Sie sind zugleich Bewegungs- und Verbindungsraum und in der gewachsenen Stadt zugleich Aufenthaltsraum.\nBedeutung für die Stadt:\n- Sie bilden das Erschließungsnetz und ordnen den Verkehr.\n- Sie verknüpfen Plätze und Quartiere zu einem Raumgefüge.\n- Sie stiften Orientierung durch Sichtachsen und Blickziele (Point de vue).\n- Sie tragen das öffentliche Leben, Handel und Begegnung an ihren Rändern.\n- Sie prägen das Stadtbild durch Profil, Fassadenfolge und Baumbestand.\nDie lineare Führung kann gerade und axial (barocke Achse) oder geschwungen und episodisch (mittelalterliche Gasse) sein, was jeweils ein anderes Raumerlebnis erzeugt.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 30",
  "sketch": false
 },
 {
  "id": "st031",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Welche Typologien linearer Räume einer Stadt sind bekannt? Beschreiben Sie spezifische Eigenschaften.",
  "answer": "Typologien linearer Räume:\n- Gasse: schmaler, eng gefasster Raum der mittelalterlichen Stadt, oft geschwungen, mit kleinteiliger Bebauung und hohem Verhältnis von Wandhöhe zu Breite. Intim, beschattet, fußläufig.\n- Straße: der allgemeine Erschließungsraum mit Fahrbahn und Gehwegen, in Breite und Profil je nach Rang abgestuft.\n- Allee: gerader Straßenraum, dessen Wände durch beidseitige Baumreihen gebildet werden. Sie schafft ein grünes Raumdach und betont die Richtung.\n- Boulevard: breite, repräsentative, oft mehrstreifige Prachtstraße mit Baumreihen und einheitlicher Bebauung. Prägend sind die Pariser Boulevards aus der Umgestaltung durch Haussmann (ab 1853).\n- Promenade: dem Flanieren und Aufenthalt gewidmeter Weg, häufig entlang von Wasser oder Grün, mit geringerer Verkehrsbelastung.\nDie Eigenschaften ergeben sich aus Breite, Profil, Bepflanzung, Geradlinigkeit und dem Verhältnis von Bewegungs- zu Aufenthaltsfunktion.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 31",
  "sketch": false
 },
 {
  "id": "st032",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Beschreiben Sie zwei prägnante Beispiele für Straßenräume.",
  "answer": "Zwei kontrastierende Straßenräume:\n- Avenue des Champs-Élysées, Paris: ein barock angelegter, unter Haussmann ausgebauter Boulevard, rund 70 Meter breit, axial auf den Arc de Triomphe ausgerichtet (Point de vue). Beidseitige Baumreihen, einheitliche Traufhöhe und großzügige Gehwege machen ihn zum repräsentativen Bewegungs- und Flanierraum.\n- Eine mittelalterliche Gasse, etwa in der Lübecker oder Regensburger Altstadt: schmal, geschwungen, mit kleinteiligen Giebelhäusern dicht gefasst. Das hohe Verhältnis von Wandhöhe zu Straßenbreite und die fehlende Sichtachse erzeugen einen intimen, sich szenisch entfaltenden Raum, in dem sich Blicke ständig schließen und neu öffnen.\nDer Vergleich zeigt den Gegensatz von axialer Weite und Repräsentation gegenüber organischer Enge und Geborgenheit.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 32",
  "sketch": false
 },
 {
  "id": "st033",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Was ist ein Raumgefüge? Über welche Bestandteile verfügt es? Wodurch zeichnet sich eine gute Raumkonzeption aus? Beschreiben Sie ein Beispiel.",
  "answer": "Ein Raumgefüge ist die zusammenhängende Folge und Verknüpfung mehrerer Stadträume zu einem geordneten Ganzen, nicht der einzelne Raum für sich.\nBestandteile:\n- Lineare Räume (Straßen, Gassen) als verbindende Bewegungsräume.\n- Platzräume als Aufenthalts- und Knotenpunkte.\n- Übergänge und Schwellen (Tore, Engstellen, Durchgänge), die Räume verzahnen.\n- Blickbeziehungen und Raumfolgen, die eine Dramaturgie erzeugen.\nEine gute Raumkonzeption zeichnet sich aus durch:\n- klare Hierarchie und Maßstäblichkeit der Räume,\n- spannungsvolle Abfolge von Enge und Weite, Bewegung und Ruhe,\n- Orientierung durch Blickziele und Sequenz,\n- Maßstabsbezug zum Menschen und Aufenthaltsqualität.\nBeispiel: die Altstadt von Siena, in der enge, geschwungene Gassen überraschend in die weite Schale der Piazza del Campo münden. Der Wechsel von dunkler Enge zu lichter Weite erzeugt eine eindringliche Raumfolge, die Camillo Sitte als Vorbild künstlerischen Städtebaus rühmte.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 33",
  "sketch": false
 },
 {
  "id": "st034",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Beschreiben Sie ausgehend vom Mittelalter den Bedeutungswandel von Plätzen innerhalb der Stadtbaugeschichte.",
  "answer": "Der Platz hat seine Bedeutung im Lauf der Stadtbaugeschichte mehrfach gewandelt:\n- Mittelalter: Der Platz entsteht funktional und ungeplant als Markt-, Kirch- oder Rathausplatz an Wegekreuzungen und vor den wichtigen Bauten. Er ist unregelmäßig, raumhaltig gefasst und Mittelpunkt von Handel, Recht und Gemeinschaft.\n- Renaissance: Der Platz wird zur bewusst komponierten, geometrisch geordneten und perspektivisch inszenierten Anlage (idealer, symmetrischer Raum), etwa die Piazza des Kapitols in Rom.\n- Barock und Absolutismus: Der Platz dient der Repräsentation der Macht, wird axial in große Stadtfiguren eingebunden und auf ein Denkmal oder Schloss bezogen, etwa die Place des Vosges Paris (1612) oder die Place Vendôme.\n- 19. Jahrhundert und Gründerzeit: Mit Stadterweiterung und Verkehr wird der Platz oft zum Verkehrsplatz und Schmuckplatz, häufig kritisiert von Camillo Sitte als seelenloser Restraum.\n- 20./21. Jahrhundert: In der Moderne verliert der gefasste Platz zugunsten offener Freiflächen an Gewicht, heute wird er als Ort von Urbanität und Aufenthalt neu geschätzt und zurückgewonnen.\nDie Entwicklung führt vom gewachsenen Gebrauchsraum über den repräsentativen Kunstraum zum verkehrsbestimmten Raum und zurück zum aufenthaltsorientierten öffentlichen Raum.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 34",
  "sketch": false
 },
 {
  "id": "st035",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Welche Möglichkeiten zur Typologisierung und Differenzierung von Plätzen sind Ihnen bekannt? Erklären Sie diese an Beispielen.",
  "answer": "Plätze lassen sich nach mehreren Kriterien typologisieren:\n- Nach Nutzung und Funktion: Markt-, Rathaus-, Kirch- und Verkehrsplatz, etwa der Marktplatz mit Rathaus in Lübeck.\n- Nach Form und Proportion: Tiefenplatz (in die Tiefe gestreckt, gerichtet) gegenüber Breitenplatz (quer zur Blickrichtung gelagert). Die Piazza San Marco in Venedig kombiniert beide.\n- Nach Geschlossenheit: geschlossener, allseitig gefasster Platz gegenüber offenem, zu einer Seite (etwa zum Wasser oder zur Landschaft) geöffnetem Platz.\n- Nach Lage des Bezugsbaus: Platz vor einem Bau (Vorplatz), Platz um einen Bau, Platz mit Denkmal im Zentrum.\n- Nach Entstehung: gewachsener, unregelmäßiger Platz gegenüber geplantem, geometrischem Platz.\nDiese Kriterien überlagern sich. Camillo Sitte hat besonders die Unterscheidung von Tiefen- und Breitenplatz sowie die Bedeutung der Geschlossenheit der Platzwände herausgearbeitet.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 35",
  "sketch": false
 },
 {
  "id": "st036",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Benennen Sie Platztypologien bezogen auf die Nutzung, jeweils mit einem Beispiel.",
  "answer": "Platztypologien nach Nutzung:\n- Marktplatz: Ort des Handels, zentral und gut erschlossen, etwa der Marktplatz von Leipzig.\n- Rathausplatz: Platz vor dem Sitz der Stadtverwaltung als Ort bürgerlicher Repräsentation, etwa die Piazza del Campo in Siena vor dem Palazzo Pubblico.\n- Kirchplatz: Vorplatz eines Sakralbaus für Versammlung und Prozession, etwa der Petersplatz in Rom (Bernini, ab 1656) oder ein Domplatz.\n- Verkehrsplatz: Knoten- und Verteilerraum des Verkehrs, etwa der Place de l'Étoile in Paris um den Arc de Triomphe.\n- Repräsentations- oder Denkmalplatz: dem Gedenken oder der Machtdarstellung gewidmet, etwa die Place de la Concorde in Paris.\nViele historische Plätze vereinen mehrere Nutzungen, etwa Markt und Rathaus, weshalb die Zuordnung den Schwerpunkt benennt.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 36",
  "sketch": false
 },
 {
  "id": "st037",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Benennen Sie Platztypologien bezogen auf Form und Geschlossenheit, jeweils mit einem Beispiel.",
  "answer": "Platztypologien nach Form und Geschlossenheit:\n- Tiefenplatz: in Blickrichtung gestreckt und gerichtet, der Blick wird auf einen Abschluss geführt. Beispiel: der langgestreckte Petersplatz mit der Achse auf den Petersdom.\n- Breitenplatz: quer zur Hauptblickrichtung gelagert, breiter als tief, betont die Front eines Bauwerks. Beispiel: der Domplatz vor einer breiten Kathedralfassade.\n- Geschlossener Platz: allseitig durch Bauten gefasst, Zugänge nur über schmale Gassen, dadurch ruhiger, raumhaltiger Innenraum. Beispiel: die Place des Vosges in Paris (1612) mit umlaufender Randbebauung.\n- Offener Platz: zu einer oder mehreren Seiten geöffnet, etwa zum Wasser oder zur Landschaft. Beispiel: die Piazza San Marco mit der Öffnung der Piazzetta zur Lagune.\n- Winkel- oder zusammengesetzter Platz: aus mehreren ineinander übergehenden Teilräumen, etwa wiederum die Verbindung von Piazza und Piazzetta in Venedig.\nGeschlossenheit der Platzwände und ein zurückhaltend platzierter Verkehr waren für Camillo Sitte die Voraussetzung räumlicher Wirkung.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 37",
  "sketch": false
 },
 {
  "id": "st038",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Welche Anforderungen werden an die Konzeption, Entwicklung und Erneuerung von Plätzen gestellt?",
  "answer": "Anforderungen an einen guten Platz:\n- Räumliche Fassung: klare, maßstäbliche Begrenzung durch Wände, ein stimmiges Verhältnis von Höhe der Randbebauung zur Platzfläche.\n- Nutzungsoffenheit: Aufenthalt, Markt, Veranstaltung, Spiel und Begegnung sollen möglich sein (Multicodierung statt Monofunktion).\n- Aufenthaltsqualität: Sitzgelegenheiten, Schatten, Wasser, Schutz vor Verkehr, mikroklimatische Qualität.\n- Erschließung und Anbindung: gute fußläufige Erreichbarkeit, Verkehr ordnen ohne den Raum zu zerschneiden.\n- Gestaltqualität: angemessener Belag, Beleuchtung, Bezug zur Geschichte des Ortes und zu vorhandenen Akzenten (Denkmal, Brunnen).\n- Identität und Adressbildung: der Platz soll unverwechselbar sein und das Quartier prägen.\n- Bei der Erneuerung: behutsamer Umgang mit der historischen Schichtung, Barrierefreiheit, klimaangepasste Begrünung und Entsiegelung.\nEntscheidend ist die Balance von Bewegung und Aufenthalt sowie zwischen Offenheit und Geborgenheit.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 38",
  "sketch": false
 },
 {
  "id": "st039",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Benennen und beschreiben Sie zeitgenössische Plätze.",
  "answer": "Zeitgenössische Plätze zeigen einen bewussten, oft landschaftlich oder szenografisch gedachten Umgang mit dem öffentlichen Raum:\n- Schouwburgplein, Rotterdam (West 8, 1996): eine angehobene, technisch inszenierte Bühne mit hydraulischen Mastleuchten, ein flexibler Veranstaltungs- und Aufenthaltsplatz.\n- Superkilen, Kopenhagen (BIG, Topotek 1, Superflex, 2012): ein langgezogener, multikultureller Stadtraum, der Objekte aus aller Welt sammelt und Identität über Diversität stiftet.\n- Place des Terreaux, Lyon (Drevet, Buren, 1994): Neugestaltung eines historischen Platzes mit Rasterbrunnen und freigeräumter Fläche.\n- Plaça dels Àngels vor dem MACBA, Barcelona (Richard Meier, Umfeld 1995): ein offener, urbaner Vorplatz, der durch Aneignung (Skateszene) Leben gewinnt.\nKennzeichen sind Flexibilität, hochwertige Bodengestaltung, oft reduzierte Möblierung, Bezug zur Geschichte des Ortes und das Ziel, Aufenthalt und Aneignung zu ermöglichen.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 39",
  "sketch": false
 },
 {
  "id": "st040",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Camillo Sitte trifft in „Der Städtebau nach seinen künstlerischen Grundsätzen\" (1889) entscheidende Aussagen. Fassen Sie diese zusammen und stellen Sie sie in den Kontext seiner Zeit.",
  "answer": "Camillo Sitte legt 1889 in „Der Städtebau nach seinen künstlerischen Grundsätzen\" eine Lehre des Stadtraums aus dem Studium historischer Städte vor.\nKernaussagen:\n- Der Platz wirkt nur als geschlossener Raum mit gefassten Wänden, Zugänge sollen seitlich und turbinenartig versetzt liegen, damit der Raum nicht ausläuft.\n- Denkmäler und Brunnen gehören an den Rand, nicht in die Mitte des Platzes (Beobachtung an alten Plätzen).\n- Er unterscheidet Tiefenplatz und Breitenplatz und fordert ein stimmiges Verhältnis der Platzproportionen zur Höhe des Hauptbaus.\n- Malerische, unregelmäßige Raumfolgen erzeugen mehr Wirkung als die starre Geometrie. Vorbild ist die mittelalterliche und italienische Stadt (Siena, Venedig).\nKontext: Sitte schrieb als Kritik am rasterhaften, technisch-geometrischen Städtebau seiner Zeit, insbesondere an der Wiener Ringstraße und ihren großen, unfassbaren Verkehrsplätzen mit isoliert stehenden Monumenten. Er diagnostizierte die „Platzkrankheit\", die Leere und Unwirtlichkeit moderner Plätze, und stellte dem die künstlerischen Grundsätze der gewachsenen Stadt entgegen. Sein Werk gilt als Gründungsschrift des künstlerischen, raumbezogenen Städtebaus.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 40",
  "sketch": false
 },
 {
  "id": "st041",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Warum besteht in den Stadtregionen unserer Zeit ein ausgeprägtes Bedürfnis nach Grünräumen?",
  "answer": "Das Bedürfnis nach Grünräumen hat ökologische, gesundheitliche und soziale Gründe:\n- Klimaanpassung: Grün- und Freiräume kühlen, beschatten und mindern den städtischen Hitzeinseleffekt, sie ermöglichen Versickerung und Regenrückhalt (Schwammstadt).\n- Gesundheit und Erholung: Sie bieten Bewegung, Ruhe und Naturerfahrung als Ausgleich zur Verdichtung, Versiegelung und Belastung der Stadt.\n- Ökologie: Sie sichern Biodiversität, frische Luft und Durchlüftungsbahnen.\n- Soziale Funktion: Parks und Grünzüge sind demokratische, frei zugängliche Aufenthalts- und Begegnungsräume.\n- Stadtgestalt: Grünstrukturen gliedern die Stadt, schaffen Identität und verbinden Quartiere.\nMit zunehmender Verdichtung, Flächenknappheit und Klimawandel wächst der Druck auf die wenigen Freiflächen, weshalb Grünräume heute als unverzichtbare Infrastruktur und nicht als Restfläche verstanden werden.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 41",
  "sketch": false
 },
 {
  "id": "st042",
  "path": "staedtebau",
  "category": "Stadtraumstrukturen",
  "question": "Welche unterschiedlichen Arten städtischer Grünräume gibt es? Beschreiben Sie diese an je einem Beispiel.",
  "answer": "Arten städtischer Grünräume:\n- Stadtpark: großer, gestalteter Erholungsraum für die ganze Stadt, etwa der Englische Garten München oder der Central Park New York (Olmsted, ab 1858).\n- Quartiers- und Stadtteilpark: kleinerer wohnungsnaher Grünraum für den täglichen Gebrauch.\n- Grünzug: bandförmige, vernetzende Grünstruktur, oft entlang von Flüssen oder Bahntrassen, etwa der Emscher Landschaftspark im Ruhrgebiet oder die High Line New York (2009).\n- Promenade: linearer, dem Flanieren gewidmeter begrünter Weg, etwa eine Uferpromenade.\n- Stadtwald: ausgedehnte, naturnahe Waldfläche am oder im Stadtrand, etwa der Frankfurter Stadtwald oder der Wiener Wienerwald als Stadtrandzone.\n- Botanischer Garten, Friedhof und Kleingartenanlage als besondere Grünraumtypen mit eigener Funktion.\nDie Typen unterscheiden sich nach Größe, Gestaltungsgrad, Funktion (Erholung, Vernetzung, Naturschutz) und Maßstab, vom intimen Quartiersgrün bis zum stadtregionalen Landschaftsraum.",
  "source": "Städtebau · Stadtraumstrukturen · Frage 42",
  "sketch": false
 },
 {
  "id": "st043",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "Erklären Sie den Begriff Stadtmorphologie. Wozu dient eine stadtmorphologische Untersuchung?",
  "answer": "Stadtmorphologie ist die Lehre von der Gestalt und der baulich-räumlichen Struktur der Stadt sowie ihrer Entstehung und Veränderung. Sie untersucht die Form der gebauten Stadt anhand ihrer Grundelemente: Parzelle, Gebäude, Block, Straßennetz und Freiraum.\nEine stadtmorphologische Untersuchung dient dazu:\n- die Struktur und den Charakter eines Ortes zu erfassen und zu „lesen\",\n- die historische Schichtung und Entwicklung der Stadt zu verstehen (Wachstum, Brüche, Überformung),\n- Gesetzmäßigkeiten, Muster und Typologien der Bebauung zu erkennen,\n- daraus ortsangemessene Entwurfsentscheidungen abzuleiten (Maßstab, Körnung, Dichte, Kanten).\nWichtige Werkzeuge sind der Schwarzplan (Figur-Grund-Plan), die Analyse von Parzellen- und Blockstrukturen sowie der Vergleich verschiedener Stadtepochen. Die Morphologie ist damit Grundlage eines kontextbezogenen Entwerfens.",
  "source": "Städtebau · Stadtmorphologie · Frage 43",
  "sketch": false
 },
 {
  "id": "st044",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "Welche Elemente bestimmen die Gestalt der Stadt?",
  "answer": "Die Gestalt der Stadt wird durch das Zusammenspiel weniger Grundelemente bestimmt:\n- Parzelle (Grundstück): die kleinste Einheit der Teilung, sie steuert Körnung, Eigentum und Maßstab.\n- Gebäude und Baukörper: Form, Höhe und Stellung der Bauten.\n- Block: die Zusammenfassung von Parzellen zwischen den Straßen.\n- Straßen- und Wegenetz: das System der Erschließung, das die Stadt strukturiert.\n- Öffentlicher Raum und Freiraum: Plätze, Grünräume, das Negativ der Bebauung.\n- Topografie und Naturraum: Gelände, Wasser, Vegetation als naturräumliche Vorgabe.\nHinzu kommen Dichte, Nutzungsverteilung und markante Sonderbauten (Dominanten). Im Figur-Grund-Plan werden vor allem Block, Parzelle und Straßennetz als gestaltbestimmend ablesbar. Das Verhältnis von bebauter Masse zu Freiraum prägt den Charakter einer Stadt entscheidend.",
  "source": "Städtebau · Stadtmorphologie · Frage 44",
  "sketch": false
 },
 {
  "id": "st045",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "Beschreiben Sie die wesentlichen Merkmale der mittelalterlichen Stadt, der Stadt der Renaissance bzw. des Barocks und der Städte des 19. Jahrhunderts.",
  "answer": "Mittelalterliche Stadt:\n- Organisch gewachsen, unregelmäßiges, oft geschwungenes und engmaschiges Straßennetz.\n- Kleinteilige, schmale Parzellen, dichte Bebauung, Stadtmauer als Grenze.\n- Marktplatz, Kirche und Rathaus als Zentren, malerische, raumhaltige Plätze und Gassen.\nRenaissance und Barock:\n- Geplante, geometrisch geordnete Anlagen, Symmetrie, Achsen und Perspektive.\n- Idealstadtkonzepte (etwa Palmanova 1593 als Sternstadt), Sicht- und Prachtachsen, axiale Platzbezüge.\n- Repräsentation der Macht, Schloss und Residenz als Bezugspunkt, sternförmige Straßenführung (Versailles).\nStädte des 19. Jahrhunderts (Gründerzeit):\n- Stadterweiterung infolge Industrialisierung und Bevölkerungswachstum, Schleifung der Stadtmauern.\n- Regelmäßiges, oft rasterförmiges oder ringförmiges Netz mit großen Blöcken, geschlossene Blockrandbebauung mit Hinterhöfen (Berliner Mietskaserne, Hobrecht-Plan 1862).\n- Boulevards und Ringstraßen (Wien, Paris unter Haussmann), einheitliche Traufhöhen, Mischung von Repräsentation und hoher Dichte.\nDie drei Epochen stehen für den Übergang von gewachsener Unregelmäßigkeit über geplante Geometrie zur großmaßstäblichen, regelhaften Stadterweiterung.",
  "source": "Städtebau · Stadtmorphologie · Frage 45",
  "sketch": false
 },
 {
  "id": "st046",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "Welche strukturbildenden Gesetzmäßigkeiten gibt es? Erklären Sie diese an einem Beispiel.",
  "answer": "Strukturbildende Gesetzmäßigkeiten ordnen, wie sich Bauten zu einer Struktur fügen. In Anlehnung an Christian Norberg-Schulz lassen sich drei Grundmuster unterscheiden:\n- Reihe (Reihung): additive Aneinanderreihung gleichartiger Elemente entlang einer Linie, gerichtet und offen erweiterbar. Beispiel: das lineare Straßendorf oder eine römisch-rasterhafte Anlage.\n- Gruppe (Gruppierung): freie, additive Zusammenfügung um einen gemeinsamen Bezug ohne strenge Geometrie. Beispiel: das gewachsene Haufendorf oder eine mittelalterliche Stadt.\n- Zentrum (Zentrierung): divisive Ordnung, die sich auf einen Mittelpunkt bezieht und von ihm aus gliedert. Beispiel: die radiale, sternförmige Idealstadt wie Palmanova.\nDiese Muster lassen sich als additiv (von den Teilen zum Ganzen) oder divisiv (vom Ganzen zu den Teilen) verstehen. An einer konkreten Stadt überlagern sie sich, etwa wenn ein zentriertes Forum von gereihten Wohnquartieren umgeben ist. Sie helfen, das Ordnungsprinzip hinter der sichtbaren Form zu benennen.",
  "source": "Städtebau · Stadtmorphologie · Frage 46",
  "sketch": false
 },
 {
  "id": "st047",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "In Anlehnung an Christian Norberg-Schulz lassen sich Gesetzmäßigkeiten der Stadt in drei Mustern erklären. Benennen und beschreiben Sie die Muster nach Lage/Landschaftsbezug, Siedlungsverhalten und Bebauungsmuster. Nennen Sie Beispielstädte.",
  "answer": "Christian Norberg-Schulz unterscheidet drei Grundmuster der Siedlungsbildung:\n- Reihe (das romanische bzw. additive Muster): orientiert sich an einer linearen Vorgabe der Landschaft wie Fluss, Küste, Tal oder Weg. Das Siedlungsverhalten ist additiv und gerichtet, das Bebauungsmuster reiht Häuser entlang der Linie. Beispielstädte: lineare Tal- und Flussstädte, Straßendörfer, in Grundzügen auch Amsterdam mit seinen parallelen Grachten.\n- Gruppe (das nordische bzw. clusterhafte Muster): bezieht sich auf eine offene, gegliederte Landschaft, in die sich freie Cluster einfügen. Das Siedlungsverhalten ist additiv und locker gruppierend ohne dominantes Zentrum. Bebauungsmuster: gewachsene Haufenform. Beispielstädte: organisch gewachsene mittelalterliche Städte, skandinavische Streusiedlungen.\n- Zentrum (das mediterrane bzw. divisive Muster): bezieht sich auf einen ausgezeichneten Ort und ordnet die Siedlung um eine Mitte. Das Siedlungsverhalten ist zentrierend, das Bebauungsmuster radial oder konzentrisch. Beispielstädte: Rom mit dem Forum, radial-konzentrische Städte wie Palmanova oder Karlsruhe mit dem Schloss als Zentrum.\nDie Muster verbinden Landschaftsbezug, Siedlungslogik und Bebauungsform und treten in realen Städten meist überlagert auf.",
  "source": "Städtebau · Stadtmorphologie · Frage 47",
  "sketch": false
 },
 {
  "id": "st048",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "Warum eignen sich Schwarzpläne besonders gut, um Strukturen und Charakteristika von Städten zu „lesen\"?",
  "answer": "Der Schwarzplan (Figur-Grund-Plan) stellt die bebaute Masse schwarz und den unbebauten Raum weiß dar und reduziert die Stadt damit auf das Verhältnis von Baukörper und Freiraum. Diese Abstraktion macht ihn zum wirkungsvollen Lesewerkzeug:\n- Er blendet Farbe, Material, Höhe und Nutzung aus und zeigt allein die strukturelle Grundordnung.\n- Korn und Dichte werden ablesbar: kleinteilig-mittelalterlich gegenüber großmaßstäblich-modern.\n- Das Verhältnis von Figur und Grund zeigt, ob die Stadt vom Körperraum (gefasste Freiräume, schwarz dominiert) oder vom Raumkörper (freistehende Solitäre, weiß dominiert) geprägt ist.\n- Straßennetz, Block- und Parzellenmuster, Plätze und Brüche zwischen Epochen treten klar hervor.\n- Verschiedene Städte oder Quartiere werden direkt vergleichbar.\nDeshalb ist der Schwarzplan ein zentrales Instrument der morphologischen Analyse, das die Eigenart und Lesbarkeit einer Stadt offenlegt.",
  "source": "Städtebau · Stadtmorphologie · Frage 48",
  "sketch": false
 },
 {
  "id": "st049",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "„Lesen\" Sie anhand eines Schwarzplanes die verschiedenen Muster der Stadt und erläutern Sie diese.",
  "answer": "Im Schwarzplan lassen sich die Stadtepochen an ihren Mustern ablesen (methodisches Vorgehen, da hier kein konkreter Plan vorliegt):\n- Mittelalterlicher Kern: feinkörnige, dicht gepackte schwarze Masse, unregelmäßiges, engmaschiges Wegenetz, kleine raumhaltige Plätze. Der Freiraum ist klar gefasster Körperraum.\n- Barocke Überformung: gerade, breite Achsen und axial bezogene, geometrische Plätze durchschneiden das Gefüge, sternförmige Bezüge auf einen Mittelpunkt.\n- Gründerzeit des 19. Jahrhunderts: große, regelmäßige, geschlossene Blöcke mit Innenhöfen, gleichmäßiges Raster oder Ring, klare schwarze Blockfiguren mit weißen Hofkernen.\n- Moderne des 20. Jahrhunderts: aufgelöste Struktur, freistehende weiße Zeilen und Punkthäuser in viel weißem Freiraum, der Raum wird zum Restraum (Raumkörper).\nDurch den Vergleich dieser Felder im selben Plan erkennt man Wachstum, Brüche und die historische Schichtung der Stadt sowie den jeweils vorherrschenden Maßstab und das Verhältnis von Figur und Grund.",
  "source": "Städtebau · Stadtmorphologie · Frage 49",
  "sketch": false
 },
 {
  "id": "st050",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "Inwiefern kann man die Begriffe „Struktur\" und „Gestalt\" differenzieren?",
  "answer": "Struktur und Gestalt beschreiben zwei Ebenen der Stadtform:\n- Struktur meint das innere Ordnungsgerüst, die Beziehungen und Gesetzmäßigkeiten zwischen den Elementen: Wegenetz, Parzellierung, Blockbildung, Achsen, Hierarchien. Sie ist das abstrakte, oft dauerhafte Grundmuster, das den Aufbau regelt und im Schwarzplan sichtbar wird.\n- Gestalt meint die sinnlich wahrnehmbare, konkrete Erscheinung: Materialien, Fassaden, Höhen, Farben, Atmosphäre, das Bild der Stadt. Sie ist die ausgefüllte, erlebbare Oberfläche.\nDie Struktur ist das tragende Gerüst, die Gestalt die Ausfüllung und Erscheinung dieses Gerüsts. Eine Struktur kann über die Zeit gleich bleiben, während sich die Gestalt durch Umbau und Erneuerung wandelt. Dieses Verhältnis entspricht dem Begriffspaar Struktur und Ausfachung: Das Gerüst bleibt, die Ausfachung verändert sich.",
  "source": "Städtebau · Stadtmorphologie · Frage 50",
  "sketch": false
 },
 {
  "id": "st051",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "Erklären Sie die Begriffe „Struktur\" und „Ausfachung\" an einem Beispiel.",
  "answer": "Das Begriffspaar überträgt das Bild des Fachwerks auf die Stadt: Die Struktur ist das tragende, dauerhafte Gerüst, die Ausfachung ist das wandelbare Füllwerk innerhalb dieses Gerüsts.\n- Struktur: das stabile Grundgerüst der Stadt, also Straßennetz, Parzellenordnung, Blockraster, markante Achsen und öffentliche Räume. Es überdauert lange Zeiträume.\n- Ausfachung: die einzelnen Gebäude, die dieses Gerüst füllen und über die Zeit ersetzt, umgebaut und erneuert werden, ohne dass sich die Grundstruktur ändert.\nBeispiel: der Diokletianpalast in Split. Sein römisches Mauer- und Achsengerüst (Struktur) blieb über Jahrhunderte erhalten, während sich im Inneren eine mittelalterliche Stadt mit Häusern, Gassen und Plätzen einnistete (Ausfachung). Allgemeiner zeigt jeder gründerzeitliche Block dasselbe Prinzip: Das Blockraster bleibt, einzelne Häuser werden ausgetauscht. Das Prinzip erklärt, warum Städte zugleich stabil und veränderlich sind.",
  "source": "Städtebau · Stadtmorphologie · Frage 51",
  "sketch": false
 },
 {
  "id": "st052",
  "path": "staedtebau",
  "category": "Stadtmorphologie",
  "question": "Welche Bedeutung hat die historische Schichtung („Die Stadt als Palimpsest\") für die morphologische Analyse?",
  "answer": "Der Begriff stammt aus der Handschriftenkunde und meint eine wiederbeschriebene Seite, deren ältere Schrift durchscheint. Für die Stadtmorphologie ist er weniger Metapher als Arbeitsanweisung: Die heutige Stadtform ist kein Zustand, sondern das les- und rekonstruierbare Ergebnis eines langen Überlagerungsprozesses.\nBedeutung für die morphologische Analyse:\n- Die Analyse trennt die zeitlichen Schichten und ordnet jeder Epoche ihre Spuren zu, statt nur den aktuellen Befund zu beschreiben.\n- Im Schwarzplan und im Parzellengefüge werden ältere Strukturen als Permanenzen wieder sichtbar, etwa ein verschwundener Mauerring, der heute als Ringstraße fortlebt, eine antike Wegeführung, die die Parzellierung bis heute steuert, oder ein verlandeter Flusslauf.\n- So lassen sich Kontinuitäten, Brüche und Überformungen unterscheiden und datieren, das eigentliche Ziel der morphologischen Untersuchung.\n- Methodisch verbindet sich das mit dem Prinzip von Struktur und Ausfachung: Die langlebige Struktur trägt die Schichtung der Zeit, während die Ausfachung sich erneuert.\nFür den Entwurf folgt daraus ein Weiterschreiben der vorhandenen Schichten statt ihrer Tilgung. Die inhaltliche Begriffsklärung des Palimpsests selbst leistet die Karte st065, hier liegt der Schwerpunkt auf der analytischen Anwendung.",
  "source": "Städtebau · Stadtmorphologie · Frage 52",
  "sketch": false
 },
 {
  "id": "st053",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Was verbirgt sich hinter dem „Figur-Grund-Prinzip\"? Warum ist es für Architektur und Städtebau von Relevanz?",
  "answer": "Das Figur-Grund-Prinzip stammt aus der Gestaltpsychologie und beschreibt, dass die Wahrnehmung ein Bild stets in eine ablesbare Figur und einen zurücktretenden Grund gliedert. Im Städtebau wird es im Schwarzplan angewandt: Die bebaute Masse wird schwarz, der unbebaute Raum weiß dargestellt (oder umgekehrt). So wird die Beziehung von Baukörper und Freiraum lesbar.\nEntscheidend ist die Umkehrbarkeit der Lesart: In der traditionellen europäischen Stadt ist der Freiraum (Straße, Platz) als geformte Figur lesbar, der bebaute Block bildet den Grund. In der modernen aufgelockerten Stadt kehrt sich das um, die Solitäre werden zur Figur und der Außenraum zum unbestimmten Rest.\nRelevanz: Das Prinzip macht sichtbar, ob Stadtraum bewusst als Raumkörper gestaltet ist oder nur als Abstand zwischen Objekten entsteht. Es ist damit ein zentrales Analyse- und Entwurfswerkzeug für die Qualität öffentlicher Räume.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 53",
  "sketch": false
 },
 {
  "id": "st054",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Beschreiben Sie den Stellenwert der „Stadtwahrnehmung\" im Städtebau. Warum ist sie für uns als Architekt:innen wichtig?",
  "answer": "Stadtwahrnehmung meint, wie Menschen Stadtraum sinnlich und kognitiv erfassen: im Gehen, über Blickfolgen, Atmosphären, Maßstab, Licht und Geräusch. Der gebaute Raum existiert für die Nutzenden nicht als Plan von oben, sondern als erlebte Abfolge von Bildern und Eindrücken auf Augenhöhe.\nDer Städtebau hat sich mit Lynch und Cullen vom rein funktional-planerischen Blick gelöst und die Perspektive der erlebenden Person ins Zentrum gerückt. Wahrnehmung entscheidet über Orientierung, Identifikation und Aufenthaltsqualität.\nFür Architekt:innen ist das wichtig, weil ein Entwurf erst über die Wahrnehmung wirkt. Wer nur den Grundriss optimiert, aber Raumfolge, Blickbeziehungen und Lesbarkeit ignoriert, erzeugt Räume, die zwar funktionieren, aber weder Orientierung noch Bindung stiften.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 54",
  "sketch": false
 },
 {
  "id": "st055",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Nennen Sie Faktoren, die die Wahrnehmung von Stadt beeinflussen können.",
  "answer": "Die Wahrnehmung von Stadt wird durch ein Zusammenspiel objektiver und subjektiver Faktoren bestimmt:\n- Räumliche Faktoren: Maßstab und Proportion, Enge oder Weite, Geschlossenheit der Raumkanten, Raumfolgen und Blickbeziehungen.\n- Gestalterische Faktoren: Material, Farbe, Textur, Fassadengliederung, Merkzeichen und Orientierungspunkte.\n- Atmosphärische Faktoren: Licht und Schatten, Tages- und Jahreszeit, Wetter, Geräusche, Gerüche.\n- Funktionale und soziale Faktoren: Nutzungsmischung, Belebung, Menschen im Raum, Sicherheit.\n- Bewegung: das serielle Erleben im Gehen oder Fahren, Tempo und Wegeführung.\n- Subjektive Faktoren: Erinnerung, Erfahrung, kultureller Hintergrund, Stimmung und Erwartung der wahrnehmenden Person.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 55",
  "sketch": false
 },
 {
  "id": "st056",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Die Wahrnehmung von Architektur und Stadtraum wird durch Erinnerung und Erfahrung beeinflusst. Erklären Sie dies.",
  "answer": "Wahrnehmung ist nie ein neutrales Aufnehmen von Reizen, sondern ein Abgleich mit gespeicherten Bildern. Wir deuten einen Raum vor dem Hintergrund früherer Erfahrungen und kultureller Prägungen. Ein Kirchturm, eine Arkade oder ein Marktplatz werden nicht nur als Form gesehen, sondern mit erlernten Bedeutungen verknüpft.\nIndividuelle Erinnerung verbindet konkrete Orte mit biografischen Erlebnissen, dadurch entsteht persönliche Bindung und der Ort wird unverwechselbar. Daneben wirkt das kollektive Gedächtnis: Eine Gesellschaft schreibt bestimmten Bauten und Räumen gemeinsame Bedeutung zu, was Aldo Rossi in den Permanenzen und Monumenten der Stadt fasst.\nFür den Entwurf folgt daraus, dass neue Architektur an vorhandene Bilder und Bedeutungen anknüpfen kann. Typus, Material und Maßstab rufen Vertrautes auf und machen das Neue lesbar und annehmbar.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 56",
  "sketch": false
 },
 {
  "id": "st057",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "„Wie sehen wir Stadt?\" Benennen Sie Autor und Werk und erklären Sie mit eigenen Worten das Konzept des „seriellen Sehens\".",
  "answer": "Autor und Werk: Gordon Cullen, „Townscape\" (1961, deutsch „Das Vokabular der Stadt\"). Cullen untersucht die Stadt aus der Sicht des sich bewegenden Fußgängers.\nSerielles Sehen (serial vision) beschreibt, dass Stadt nicht als ein statisches Bild, sondern als Abfolge von Bildern erlebt wird. Beim Durchschreiten eines Straßenzuges entstehen ständig neue Ausschnitte, Räume öffnen und schließen sich, Blicke werden verdeckt und wieder freigegeben.\nEntscheidend ist der Kontrast zwischen dem „existing view\" (was man gerade sieht) und dem „emerging view\" (was im nächsten Schritt auftaucht). Aus dieser Spannung von Enge und Weite, Verbergen und Enthüllen, Überraschung und Erwartung entsteht die dramaturgische Qualität und Lebendigkeit eines Stadtraums. Cullen liefert damit ein Werkzeug, Raumfolgen bewusst zu komponieren.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 57",
  "sketch": false
 },
 {
  "id": "st058",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Was ist der „Genius Loci\"? Welche Elemente sind für ihn bedeutsam?",
  "answer": "Der Begriff stammt aus der römischen Antike und bezeichnet den „Geist des Ortes\", die schützende Gottheit eines Platzes. Christian Norberg-Schulz hat ihn in „Genius Loci. Landschaft, Lebensraum, Baukunst\" (1979) für eine phänomenologische Architekturtheorie aufgegriffen. Gemeint ist der spezifische, unverwechselbare Charakter eines Ortes, seine besondere Atmosphäre und Identität.\nBedeutsame Elemente sind:\n- Die naturräumliche Gegebenheit: Topografie, Boden, Vegetation, Wasser, Himmel, Licht und Klima.\n- Die gebaute Struktur: vorhandene Bauten, Materialien, Maßstab und räumliche Ordnung.\n- Bedeutung und Geschichte: kulturelle Prägung, Nutzung, Erinnerung.\nNorberg-Schulz unterscheidet die Kategorien „Raum\" (raumstrukturelle Organisation) und „Charakter\" (atmosphärische Eigenart). Aufgabe der Architektur ist es, diesen Charakter zu erfassen und durch Verdichtung sichtbar zu machen, der Ort soll im Bauen zur Sprache kommen.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 58",
  "sketch": false
 },
 {
  "id": "st059",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Welche Herangehensweisen zur Analyse eines Ortes sind Ihnen bekannt? Erklären Sie deren Inhalte.",
  "answer": "Zur Ortsanalyse stehen mehrere komplementäre Methoden zur Verfügung:\n- Morphologische Analyse (Schwarzplan, Figur-Grund): Untersuchung von Bebauungsmustern, Körnung, Verhältnis von Baukörper und Freiraum, strukturbildenden Gesetzmäßigkeiten.\n- Wahrnehmungsorientierte Analyse nach Kevin Lynch: Erfassen der fünf Elemente Wege, Ränder, Bereiche, Knotenpunkte, Merkzeichen sowie der Imageability über Mental Maps.\n- Serielles Sehen nach Gordon Cullen: Dokumentation der Raumfolgen und Blickbeziehungen aus der Bewegung des Fußgängers.\n- Phänomenologische Analyse nach Norberg-Schulz: Erfassen von Charakter und Atmosphäre, des Genius Loci, von Landschaftsbezug und Stimmung.\n- Historisch-genetische Analyse: die Stadt als Palimpsest lesen, Schichten und Permanenzen, Entwicklungsphasen.\n- Funktional-strukturelle Analyse: Nutzungen, Erschließung, Verkehr, soziale und ökologische Gegebenheiten.\nIn der Praxis werden diese Ebenen kombiniert, um ein vollständiges Bild aus Struktur, Bild und Bedeutung des Ortes zu gewinnen.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 59",
  "sketch": false
 },
 {
  "id": "st060",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "„Wie erkennen wir Stadt?\" Benennen Sie Autor und Werk und umreißen Sie stichpunktartig die Kernaussage der Theorie.",
  "answer": "Autor und Werk: Kevin Lynch, „The Image of the City\" (1960, deutsch „Das Bild der Stadt\").\nKernaussagen:\n- Stadt wird über ein mentales Bild erkannt, das jede Person beim Erleben aufbaut (Mental Map).\n- Entscheidend ist die „imageability\" (Einprägsamkeit, Bildhaftigkeit), die Fähigkeit einer Stadt, ein klares und lebendiges Bild zu erzeugen.\n- Gute Lesbarkeit (legibility) ermöglicht Orientierung und vermittelt Sicherheit und Wohlbefinden.\n- Das öffentliche Stadtbild setzt sich aus fünf wiederkehrenden Elementen zusammen: Wege, Ränder, Bereiche, Knotenpunkte und Merkzeichen.\n- Lynch gewann seine Erkenntnisse empirisch durch Befragungen und Skizzen von Bewohnern dreier US-Städte (Boston, Jersey City, Los Angeles).\nDie Theorie verschiebt den Blick von der Planung von oben hin zur subjektiven Wahrnehmung der Nutzenden.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 60",
  "sketch": false
 },
 {
  "id": "st061",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Was wird in Kevin Lynchs Theorie unter einer „Mental Map\" verstanden? Weshalb ist sein Werk noch heute relevant?",
  "answer": "Eine Mental Map (kognitive Karte) ist das innere, subjektive Abbild der Stadt, das ein Mensch durch wiederholtes Erleben und Bewegen im Raum aufbaut. Sie ist keine maßstäbliche Karte, sondern eine vereinfachte, verzerrte Struktur aus den persönlich bedeutsamen Elementen, mit der man sich orientiert und Wege plant. Lynch ermittelte solche Karten empirisch, indem er Bewohner ihre Stadt aus dem Gedächtnis skizzieren und beschreiben ließ.\nRelevanz heute:\n- Die Methode zeigt objektiv, welche Stadträume einprägsam sind und welche im Bild fehlen, sie macht Orientierungsqualität messbar.\n- Sie liefert bis heute die Grundlage für Analysen von Lesbarkeit, Wegeführung und Identität.\n- Die fünf Elemente sind ein verständliches, weiterhin gültiges Vokabular für Entwurf und Analyse.\n- Themen wie Orientierung, Identifikation und mentale Aneignung sind in der heutigen, oft unübersichtlichen Stadtlandschaft aktueller denn je.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 61",
  "sketch": false
 },
 {
  "id": "st062",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Erläutern Sie, warum „Orientierung\" für Kevin Lynch einen besonderen Stellenwert einnimmt.",
  "answer": "Für Lynch ist Orientierung ein Grundbedürfnis des Menschen. Sich im Raum zurechtzufinden vermittelt Sicherheit, Vertrauen und emotionales Gleichgewicht, während Desorientierung Angst und Stress auslöst. Die Fähigkeit, eine Stadt klar lesen und sich in ihr ein Bild machen zu können, ist deshalb kein Luxus, sondern Voraussetzung für Wohlbefinden.\nOrientierung entsteht über die imageability der Stadt: Eine gut lesbare Stadt mit klaren Wegen, Merkzeichen und unterscheidbaren Bereichen erlaubt es, ein stimmiges mentales Bild zu bilden. Diese Strukturierung ist auch die Basis dafür, einen Ort als bedeutungsvoll zu erleben und sich ihn anzueignen.\nDamit macht Lynch Orientierung zum zentralen Qualitätskriterium des Städtebaus: Wer Stadt gestaltet, soll bewusst Strukturen schaffen, die das Sich-Zurechtfinden und damit die Identifikation mit dem Ort ermöglichen.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 62",
  "sketch": false
 },
 {
  "id": "st063",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Nennen Sie die fünf Elemente des Stadtbildes nach Kevin Lynch („Das Bild der Stadt\").",
  "answer": "Die fünf Elemente des Stadtbildes nach Lynch:\n- Wege (paths): die Bewegungslinien, auf denen man sich fortbewegt, etwa Straßen, Gehwege, Kanäle, Bahnlinien. Sie sind meist das vorherrschende Element der Mental Map.\n- Ränder (edges): lineare Grenzen, die keine Wege sind und Bereiche trennen oder zusammenfassen, etwa Ufer, Mauern, Bahndämme.\n- Bereiche (districts): flächige Stadtteile mit erkennbarem gemeinsamem Charakter, in die man gedanklich eintreten kann.\n- Knotenpunkte (nodes): strategische Punkte und Brennpunkte wie Plätze, Kreuzungen oder Verkehrsknoten, an denen man Entscheidungen trifft.\n- Merkzeichen (landmarks): markante, von außen wahrgenommene Orientierungspunkte wie Türme, Monumente oder hervorstechende Gebäude.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 63",
  "sketch": false
 },
 {
  "id": "st064",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Erläutern Sie am Beispiel „Split\" (Diokletianpalast) den Prozess von „Struktur\" und „Ausfachung\".",
  "answer": "Der Diokletianpalast in Split (um 300 n. Chr.) ist eine feste, dauerhafte Großform: ein nahezu quadratischer Bezirk mit Umfassungsmauern, Toren und einem orthogonalen Achsenkreuz aus zwei Hauptstraßen (Cardo und Decumanus). Diese geometrische Großstruktur ist die „Struktur\", das langlebige, prägende Gerüst.\nNach dem Niedergang des Römischen Reiches zog die Bevölkerung in den Palast und baute ihn um. In das massive Gerüst aus Mauern, Säulen und Höfen wurden über Jahrhunderte Wohnhäuser, Gassen und Plätze eingefügt. Diese kleinteilige, wandelbare Bebauung im festen Rahmen ist die „Ausfachung\".\nDas Beispiel zeigt das Prinzip anschaulich: Eine robuste Struktur bleibt als Permanenz erhalten und überdauert, während ihre Füllung sich den jeweiligen Bedürfnissen anpasst und sich immer wieder erneuert. Der heutige Stadtkern von Split ist das Ergebnis dieses Zusammenwirkens von dauerhaftem Gerüst und wandelbarer Ausfachung.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 64",
  "sketch": false
 },
 {
  "id": "st065",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Was bedeutet „Die Stadt als Palimpsest\"?",
  "answer": "Ein Palimpsest ist eine wiederbeschriebene Pergamenthandschrift, deren ältere Texte abgeschabt, aber unter der neuen Schrift noch durchscheinen. Auf die Stadt übertragen heißt das: Die Stadt ist ein über lange Zeit immer wieder überschriebenes Dokument, in dem ältere Schichten unter den jüngeren erhalten bleiben und ablesbar sind.\nJede Epoche überformt die Stadt, ohne die vorherigen Spuren vollständig zu tilgen. Römische Straßenraster, mittelalterliche Parzellen, barocke Achsen und moderne Eingriffe überlagern sich. Reste von Stadtmauern, Wegeverläufe, Grundstücksgrenzen oder einzelne Bauten als Permanenzen verweisen auf frühere Zustände.\nFür die morphologische Analyse bedeutet dies, die Stadt als geschichtetes Gewordenes zu lesen und ihre historischen Spuren freizulegen. Für den Entwurf folgt daraus, neue Schichten so einzufügen, dass sie die Geschichte des Ortes weiterschreiben statt sie auszulöschen.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 65",
  "sketch": false
 },
 {
  "id": "st066",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Aldo Rossi bezeichnet in „Die Architektur der Stadt\" die „Stadt als Kunstwerk\" und kritisiert den Städtebau der Moderne. Fassen Sie diese Kritik zusammen.",
  "answer": "In „L'architettura della città\" (1966) versteht Aldo Rossi die Stadt als ein über lange Zeit gewachsenes Kunstwerk, als kollektives Werk und Speicher des Gedächtnisses einer Gesellschaft. Stadt ist für ihn eine eigenständige bauliche und kulturelle Tatsache (fatto urbano), nicht bloß Ergebnis von Funktionen.\nSeine Kritik richtet sich gegen den „naiven Funktionalismus\" der Moderne:\n- Die Annahme, Form folge allein aus der Funktion, greife zu kurz. Funktionen ändern sich, die baulichen Strukturen aber überdauern und nehmen immer wieder neue Nutzungen auf.\n- Die Reduktion der Stadt auf Zonen für Wohnen, Arbeiten, Verkehr und Erholung (Charta von Athen) zerstöre die Komplexität und den gewachsenen Zusammenhang der Stadt.\n- Die Moderne ignoriere Geschichte, Typus, Ort (locus) und kollektives Gedächtnis und behandle die Stadt als beliebig planbares technisches Objekt.\nDem setzt Rossi eine Stadt entgegen, die aus dauerhaften Elementen, Typen und Erinnerung ihre Identität bezieht.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 66",
  "sketch": false
 },
 {
  "id": "st067",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Rossi entwickelt eine analytische Methode und unterscheidet zwischen primären Elementen und dem Stadtareal (Wohnbereich). Erklären Sie die zentralen Inhalte und Begriffe.",
  "answer": "Rossi liest die Stadt als Gefüge aus städtischen Tatsachen (fatti urbani) und gliedert sie in zwei Komponenten:\n- Primäre Elemente (elementi primari): herausragende, identitätsstiftende Bauten und Anlagen, oft öffentlich oder kollektiv, etwa Monumente, Kirchen, Theater, Märkte. Sie sind Katalysatoren der Stadtentwicklung, strukturieren das Stadtgefüge und wirken häufig als Permanenzen, die über die Zeit Bestand haben und wechselnde Nutzungen aufnehmen.\n- Wohnbereich (area residenza): das große, flächige Stadtareal des Wohnens, das die Masse der Stadt bildet, sich langsamer wandelt und die Körnung und den Alltagscharakter eines Quartiers prägt.\nWeitere zentrale Begriffe:\n- Typus und Typologie: die der Stadt zugrunde liegenden, dauerhaften baulichen Grundformen.\n- Locus: die einmalige Beziehung eines Bauwerks zu seinem konkreten Ort.\n- Permanenz: das Fortbestehen von Strukturen über den Funktionswandel hinweg.\n- Kollektives Gedächtnis: die Stadt als Träger der gemeinsamen Erinnerung.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 67",
  "sketch": false
 },
 {
  "id": "st068",
  "path": "staedtebau",
  "category": "Genius Loci & Wahrnehmung",
  "question": "Welche Rolle spielen „Erinnerung\" und „Monument\" in Rossis Stadttheorie?",
  "answer": "Für Rossi ist die Stadt der Ort des kollektiven Gedächtnisses. In ihr speichert eine Gesellschaft ihre Geschichte und Identität, die Stadt ist gebaute Erinnerung. Diese Erinnerung ist an konkrete Orte und Bauten gebunden und macht die Stadt zu mehr als einem funktionalen Behälter.\nDas Monument ist der bauliche Träger dieser Erinnerung. Als primäres Element und Permanenz überdauert es den Wandel der Funktionen und Epochen und hält die Bedeutung eines Ortes über die Zeit fest. Rossis Beispiel ist der Palazzo della Ragione in Padua, dessen Struktur bestehen bleibt, während sich seine Nutzungen ändern, ebenso die antiken Arenen, die zu Wohnquartieren umgenutzt wurden.\nMonument und Erinnerung verbinden so Vergangenheit und Gegenwart: Sie stiften Kontinuität, Orientierung und Identität. Entwerfen heißt für Rossi, an dieses Gedächtnis anzuknüpfen, statt es zu ignorieren.",
  "source": "Städtebau · Genius Loci & Wahrnehmung · Frage 68",
  "sketch": false
 },
 {
  "id": "st069",
  "path": "staedtebau",
  "category": "Entwurfsstrategien",
  "question": "Erklären Sie mit eigenen Worten den Begriff „Interpretation\" im Zusammenhang mit Stadt.",
  "answer": "Interpretation bedeutet, einen vorhandenen Ort nicht nur zu vermessen, sondern ihn zu lesen und zu deuten. Der Entwerfende erfasst die Strukturen, Spuren, Bedeutungen und den Charakter eines Ortes und übersetzt dieses Verständnis in eine eigene gestalterische Antwort.\nDie Stadt wird dabei als gewachsener, vielschichtiger Text verstanden, der unterschiedliche Lesarten zulässt. Interpretieren heißt auswählen, gewichten und Stellung beziehen: Welche Schichten, Muster oder Eigenheiten sind tragend, welche werden aufgegriffen, fortgeschrieben oder bewusst kontrastiert.\nInterpretation ist damit das Bindeglied zwischen Analyse und Entwurf. Sie verhindert beliebiges oder rein selbstbezogenes Bauen, weil der neue Eingriff aus dem Ort heraus begründet wird und an dessen Geschichte und Genius Loci anknüpft, ohne ihn bloß zu kopieren.",
  "source": "Städtebau · Entwurfsstrategien · Frage 69",
  "sketch": false
 },
 {
  "id": "st070",
  "path": "staedtebau",
  "category": "Entwurfsstrategien",
  "question": "Welche Strategien der interpretierenden Annäherung an den gebauten Ort stehen dem Entwerfenden zur Verfügung?",
  "answer": "Dem Entwerfenden stehen mehrere interpretierende Strategien zur Verfügung, die sich auch kombinieren lassen:\n- Collage: Vorgefundene Fragmente und Bruchstücke unterschiedlicher Herkunft werden zu einem neuen, vielschichtigen Ganzen zusammengefügt (Rowe und Koetter).\n- Typologie: Entwerfen aus den am Ort vorhandenen baulichen Grundtypen heraus, durch Aufnahme, Wandlung und Weiterentwicklung des Typus.\n- Strukturen und Muster: Aufgreifen der ablesbaren Ordnungs- und Bebauungsmuster, von Raster, Körnung oder Wegenetz, als Grundgerüst des Entwurfs.\n- Regelwerk: Festlegen verbindlicher Spielregeln und Rahmensetzungen, die Vielfalt im Einzelnen bei übergeordneter Einheit ermöglichen (Masterplan, städtebaulicher Rahmenplan).\n- Erzählung / Story: Der Entwurf wird aus einer narrativen Idee oder einem Prozess entwickelt, der Ort und Konzept verbindet.\nGemeinsam ist allen, dass das Vorgefundene gedeutet und in eine eigene Antwort übersetzt wird.",
  "source": "Städtebau · Entwurfsstrategien · Frage 70",
  "sketch": false
 },
 {
  "id": "st071",
  "path": "staedtebau",
  "category": "Entwurfsstrategien",
  "question": "Beschreiben Sie die Strategie der Collage im städtebaulichen Entwerfen anhand eines Beispiels.",
  "answer": "Die Collage überträgt ein künstlerisches Prinzip auf den Städtebau: Vorhandene und neue Fragmente unterschiedlicher Herkunft, Maßstäbe und Zeiten werden bewusst nebeneinandergestellt und zu einem vielschichtigen Ganzen montiert. Statt eines einheitlichen Gesamtentwurfs entsteht eine Vielfalt von Teilen, die in Spannung und Dialog zueinander stehen. Theoretische Grundlage ist „Collage City\" von Colin Rowe und Fred Koetter, die das Prinzip der Bricolage des Bastlers betonen, der mit dem arbeitet, was vorhanden ist.\nBeispiel ist die Rekonstruktion und Weiterbauung der europäischen Stadt, etwa die Berliner IBA 1984/87 (Internationale Bauausstellung). Dort wurde nicht ein einheitliches Konzept über die Stadt gelegt, sondern in die historisch gewachsene Blockstruktur wurden viele unterschiedliche Bausteine verschiedener Architekten eingefügt, die den vorhandenen Stadtgrundriss als Figur respektieren und ergänzen.\nDas Ergebnis ist eine Stadt, die Geschichte, Brüche und Vielfalt zulässt, statt Einheitlichkeit zu erzwingen.",
  "source": "Städtebau · Entwurfsstrategien · Frage 71",
  "sketch": false
 },
 {
  "id": "st072",
  "path": "staedtebau",
  "category": "Entwurfsstrategien",
  "question": "In „Collage City\" nutzen Colin Rowe und Fred Koetter die Collage gegen die Moderne. Benennen Sie ihre Kritikpunkte und erläutern Sie die Strategie der Collage.",
  "answer": "In „Collage City\" (1978) kritisieren Colin Rowe und Fred Koetter den modernen Städtebau:\n- Die Moderne sei utopisch und totalitär im Anspruch, sie wolle die Stadt von Grund auf nach einem einzigen Idealbild neu ordnen und mache aus der Stadt ein einförmiges Objekt.\n- Im Figur-Grund-Verhältnis kehre sie das traditionelle Prinzip um: Aus geformtem Stadtraum mit klaren Kanten würden frei stehende Objekte im undefinierten Raum, der öffentliche Raum löse sich auf.\n- Die Stadt verliere ihre gewachsene Vielfalt, ihre Geschichte und ihren Zusammenhang.\nAls Strategie schlagen sie die Collage vor:\n- Die Stadt wird als „collage city\" gedacht, als Nebeneinander vieler Fragmente, Typen und Zeiten statt eines einheitlichen Masterplans.\n- Der Entwerfende arbeitet als Bricoleur, der vorgefundene Elemente sammelt und neu kombiniert, statt alles neu zu erfinden.\n- So lassen sich Utopie und Tradition, Idee und Wirklichkeit, Figur und Grund in Balance bringen. Die Collage erlaubt Pluralität, Kompromiss und das Weiterbauen der Stadt.",
  "source": "Städtebau · Entwurfsstrategien · Frage 72",
  "sketch": false
 },
 {
  "id": "st073",
  "path": "staedtebau",
  "category": "Entwurfsstrategien",
  "question": "Beschreiben Sie die Strategie des Entwerfens nach Typologien. Nennen und erläutern Sie ein Beispiel.",
  "answer": "Beim typologischen Entwerfen geht man von baulichen Grundtypen aus, also von überlieferten, allgemeinen Lösungsmustern für eine Bauaufgabe, etwa Hofhaus, Reihenhaus, Blockrand, Atriumhaus oder Passage. Der Typus ist nicht eine zu kopierende Form, sondern eine strukturelle Grundidee, die der Entwerfende aufnimmt, an Ort und Aufgabe anpasst und weiterentwickelt. Damit knüpft der Entwurf an die kollektive Erfahrung und die gewachsene Ordnung eines Ortes an.\nDie Strategie verbindet Kontinuität mit Wandel: Das Vertraute des Typus stiftet Lesbarkeit und Einbindung, die Abwandlung erlaubt die Antwort auf neue Anforderungen.\nBeispiel: Die Berliner Blockrandbebauung als Typus wurde in der IBA 1984/87 aufgegriffen und neu interpretiert. Architekten wie Aldo Rossi oder Josef Paul Kleihues führten den geschlossenen Block mit Hof als Grundtypus fort, variierten ihn aber in Grundriss, Erschließung und Fassade. So bleibt der für Berlin charakteristische Stadtbaustein erhalten und wird zugleich zeitgemäß weiterentwickelt.",
  "source": "Städtebau · Entwurfsstrategien · Frage 73",
  "sketch": false
 },
 {
  "id": "st074",
  "path": "staedtebau",
  "category": "Entwurfsstrategien",
  "question": "Erklären Sie die Entwurfsstrategie „Strukturen und Muster\" anhand eines städtebaulichen Projekts.",
  "answer": "Die Strategie „Strukturen und Muster\" entwickelt die Stadt aus einem ablesbaren Ordnungsgerüst heraus. Ein wiederholbares Muster, etwa ein Raster, ein Wegenetz, eine bestimmte Körnung oder Parzellierung, bildet das Grundgerüst, das den Entwurf strukturiert und zugleich Vielfalt und Wachstum innerhalb fester Regeln zulässt. Die Struktur ist dauerhaft, die Ausfachung im Einzelnen bleibt flexibel.\nKlassisches Beispiel ist der Erweiterungsplan von Barcelona durch Ildefons Cerdà (Eixample, ab 1859). Cerdà legte über die Stadt ein durchgehendes orthogonales Raster aus gleich großen Blöcken mit charakteristisch abgeschrägten Ecken (chamfans). Dieses Muster gibt eine klare, gerechte und erweiterbare Grundordnung vor, lässt aber innerhalb der einzelnen Blöcke unterschiedliche Bebauung und Nutzung zu.\nDas Projekt zeigt die Stärke der Strategie: Ein einfaches, konsequentes Muster erzeugt eine robuste, identitätsstiftende Stadtstruktur, die über Jahrzehnte wachsen und sich wandeln kann, ohne ihre Ordnung zu verlieren.",
  "source": "Städtebau · Entwurfsstrategien · Frage 74",
  "sketch": false
 },
 {
  "id": "st075",
  "path": "staedtebau",
  "category": "Entwurfsstrategien",
  "question": "Beschreiben Sie die Strategie des Regelwerks anhand eines städtebaulichen Projekts. Welche Faktoren sind entscheidend?",
  "answer": "Beim Regelwerk legt der Städtebau nicht jedes Gebäude im Detail fest, sondern definiert verbindliche Spielregeln, innerhalb derer viele verschiedene Planer und Bauherren handeln. Ein Masterplan oder städtebaulicher Rahmenplan setzt das Gerüst, die Ausgestaltung der einzelnen Bausteine bleibt frei. So entsteht Vielfalt im Einzelnen bei übergeordneter Einheit und ablesbarem Gesamtbild.\nEntscheidende Faktoren sind:\n- Festlegung von Baufeldern, Baufluchten, Trauf- und Firsthöhen, Dichte (GFZ, GRZ) und Erschließung.\n- Vorgaben zu öffentlichem Raum, Freiräumen, Nutzungsmischung und teils zu Material und Fassade.\n- Das richtige Maß: Die Regeln müssen verbindlich genug sein, um Qualität und Zusammenhalt zu sichern, und zugleich offen genug, um Vielfalt, Aneignung und Reaktion auf Veränderungen zuzulassen.\nBeispiel ist die HafenCity Hamburg, deren Masterplan (ab 2000) Baufelder, Höhen, Erdgeschossnutzungen und öffentliche Räume regelt, während die einzelnen Quartiere und Bauten durch viele unterschiedliche Architekten in Wettbewerben entwickelt werden.",
  "source": "Städtebau · Entwurfsstrategien · Frage 75",
  "sketch": false
 },
 {
  "id": "st076",
  "path": "staedtebau",
  "category": "Entwurfsstrategien",
  "question": "Der Entwurf kann als Resultat eines Prozesses bzw. einer Story verstanden werden. Beschreiben Sie diese Strategie an einem Beispiel.",
  "answer": "Bei dieser Strategie wird der Entwurf aus einer Erzählung, einem Konzept oder einer leitenden Idee entwickelt, die den ganzen Prozess zusammenhält. Die Story verbindet die Eigenheiten des Ortes, seine Geschichte und das Programm zu einem roten Faden, aus dem die räumlichen Entscheidungen schlüssig abgeleitet werden. Der fertige Raum erzählt diese Geschichte für die Nutzenden weiter und wird so erlebbar und vermittelbar.\nDie Erzählung dient zugleich als Entwurfswerkzeug und als Kommunikationsmittel gegenüber Bauherren und Öffentlichkeit, weil sie das Konzept verständlich und überzeugend macht.\nBeispiel ist der Parc de la Villette in Paris von Bernard Tschumi (ab 1982). Der Entwurf folgt keiner klassischen Komposition, sondern überlagert drei autonome Systeme aus Punkten (rote Folies), Linien (Wege) und Flächen. Aus dieser konzeptuellen Erzählung von Schichtung und Ereignis entsteht eine Folge von Situationen, die der Besucher als Abfolge von Szenen durchläuft. Der Park ist damit aus einer narrativen, prozesshaften Idee heraus entworfen.",
  "source": "Städtebau · Entwurfsstrategien · Frage 76",
  "sketch": false
 },
 {
  "id": "st077",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Definieren und erklären Sie den Begriff „Schwelle\" (Raum des Übergangs) anhand eines Beispiels.",
  "answer": "Die Schwelle ist der Raum des Übergangs zwischen zwei Bereichen, etwa zwischen außen und innen, öffentlich und privat, Stadt und Haus. Sie ist nicht nur eine Linie oder Grenze, sondern eine Zone, die zwei Welten zugleich trennt und verbindet und den Wechsel von einem Zustand in den anderen räumlich erfahrbar macht. Eine gut gestaltete Schwelle verzahnt das Gebäude mit seiner Umgebung und bereitet den Eintritt vor.\nSchwellen erzeugen einen Moment des Innehaltens und der Vermittlung. Sie können den Übergang verlangsamen, einen Maßstabswechsel einleiten und durch Wechsel von Licht, Enge und Weite räumliche Spannung aufbauen.\nBeispiel ist die antike Tempelvorhalle, der Portikus. Bevor man vom offenen Außenraum in die geschlossene Cella eintritt, durchschreitet man die überdeckte, von Säulen gefasste Vorhalle. Dieser halboffene Zwischenraum ist weder ganz außen noch ganz innen, er fasst den Eingang, vermittelt zwischen Stadt und Heiligtum und macht das Betreten zum bewussten Ereignis.",
  "source": "Städtebau · Die Schwelle · Frage 77",
  "sketch": false
 },
 {
  "id": "st078",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Erläutern Sie eine komplexe Raumfolge an einem Beispiel (z. B. Pantheon).",
  "answer": "Eine komplexe Raumfolge inszeniert den Weg durch eine Abfolge unterschiedlicher Raumcharaktere, die in Spannung zueinander stehen und im Erleben aufeinander aufbauen. Das Pantheon in Rom (um 118 bis 125 n. Chr.) ist dafür das klassische Beispiel.\nDie Folge:\n- Vorplatz und Stadtraum: Man nähert sich über einen Platz, das Gebäude zeigt sich als Tempelfront.\n- Portikus: Die tiefe, von monolithischen Säulen getragene Vorhalle ist eine breite, gefasste Schwellenzone, hoch und gerichtet, aber noch außen.\n- Übergang: Durch ein großes Tor und einen niedrigen, dunklen und engen Zwischenbereich tritt man ein, der Raum komprimiert sich.\n- Rotunde: Aus der Enge öffnet sich unvermittelt der gewaltige Kuppelraum, ein perfekter Kreis mit halbkugelförmiger Kuppel, durch das Oculus von oben belichtet.\nDie Dramaturgie lebt vom Kontrast: Weite gegen Enge, Helligkeit gegen Dunkel, gerichteter Längsweg gegen zentrierten Rundraum. Genau dieser Wechsel erzeugt die überwältigende Wirkung beim Eintreten und zeigt, wie Raumfolge und Schwelle zusammenwirken.",
  "source": "Städtebau · Die Schwelle · Frage 78",
  "sketch": false
 },
 {
  "id": "st079",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Was bedeutet „räumliche Spannung\"? Erläutern Sie anhand eines Beispiels.",
  "answer": "Räumliche Spannung entsteht aus dem bewussten Kontrast von Raumqualitäten, die im Durchschreiten erlebt werden. Gegensätze wie eng und weit, niedrig und hoch, dunkel und hell, geschlossen und offen, gerichtet und zentriert erzeugen ein dramaturgisches Gefälle. Der Wechsel zwischen diesen Polen macht Raum spannungsvoll und lässt ihn wirken, statt ihn gleichförmig und beliebig erscheinen zu lassen.\nSpannung kann auch durch Verzögerung, Umlenkung des Weges, Verbergen und Enthüllen oder durch das Spiel von Erwartung und Überraschung aufgebaut werden, ganz im Sinne von Cullens seriellem Sehen.\nBeispiel ist erneut die Sequenz des Pantheon: Der niedrige, dunkle und enge Übergangsbereich zwischen Portikus und Rotunde staut die Erwartung, sodass die plötzliche Öffnung in den hohen, lichtdurchfluteten Kuppelraum als starker Spannungswechsel erlebt wird. Ohne die vorherige Enge bliebe die Weite des Hauptraums wirkungslos.",
  "source": "Städtebau · Die Schwelle · Frage 79",
  "sketch": false
 },
 {
  "id": "st080",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Geben Sie einen Überblick über bauliche Elemente, die als Schwellenräume das Objekt mit seiner Umgebung verzahnen, und beschreiben Sie deren Wirkung.",
  "answer": "Bauliche Schwellenelemente vermitteln zwischen außen und innen und verzahnen das Gebäude mit dem Stadt- oder Landschaftsraum:\n- Portikus / Vorhalle: überdeckter, von Säulen gefasster Vorbereich, fasst den Eingang und leitet den Eintritt feierlich ein.\n- Loggia: in den Baukörper eingeschnittener, offener Raum, verbindet Innen und Außen geschützt und blickoffen.\n- Arkade / Kolonnade: gedeckter Gang vor der Fassade, schafft eine durchlässige, witterungsgeschützte Übergangszone entlang des öffentlichen Raums.\n- Sockel: hebt das Gebäude vom Boden ab, markiert die Basis und vermittelt zum Gelände.\n- Treppe und Rampe: überwinden Höhenunterschiede, verlangsamen den Zugang und inszenieren das Hinauf- oder Hineingehen.\n- Tor und Portal: rahmen und betonen den eigentlichen Durchgang als Moment des Übertritts.\n- Vordach, Auskragung, eingezogener Eingang: schützen und führen, schaffen einen halboffenen Bereich vor der Tür.\nGemeinsame Wirkung: Diese Elemente machen den Übergang erlebbar, vermitteln im Maßstab, bieten Schutz und Aufenthalt und binden den Baukörper in seinen Kontext ein.",
  "source": "Städtebau · Die Schwelle · Frage 80",
  "sketch": false
 },
 {
  "id": "st081",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Schwellenräume können durch Faltung und/oder transparente Fassadengestaltung erzeugt werden. Beschreiben Sie dieses Mittel und nennen Sie Beispiele.",
  "answer": "Faltung und Transparenz sind moderne Mittel, um die Grenze zwischen außen und innen aufzulösen und eine fließende Schwellenzone zu schaffen.\nFaltung: Boden, Wand oder Dach werden als durchgehende, gefaltete Fläche geführt, die vom Außenraum ins Gebäude überleitet. Topografie und Architektur verschmelzen, der Außenraum wird in das Gebäude hineingezogen und umgekehrt. Beispiel ist das Rolex Learning Center in Lausanne von SANAA (2010) mit seiner gewellten, durchlaufenden Bodenlandschaft, ebenso das begehbare, ansteigende Dach des Opernhauses in Oslo von Snøhetta (2008).\nTransparente Fassade: Eine ganz verglaste Hülle macht die Grenze visuell durchlässig, innen und außen gehen optisch ineinander über, der Raum scheint nach außen weiterzufließen. Beispiele sind das Farnsworth House von Mies van der Rohe (1950) mit seinen raumhohen Glaswänden und Mies' Neue Nationalgalerie in Berlin (1968), deren gläserne Halle die Schwelle zwischen Platz und Innenraum nahezu aufhebt.\nBeide Mittel ersetzen die scharfe Trennung durch einen kontinuierlichen Übergang und erzeugen so eine räumlich erlebbare Schwelle.",
  "source": "Städtebau · Die Schwelle · Frage 81",
  "sketch": false
 },
 {
  "id": "st082",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Erläutern Sie das Gestaltungsmittel der in den Raum ausgeweiteten Schwellenzone an Beispielen. Welche Prinzipien werden verfolgt?",
  "answer": "Hier wird die Schwelle nicht auf eine schmale Grenze reduziert, sondern zu einer eigenständigen, tiefen Zone ausgeweitet, die selbst Aufenthaltsqualität besitzt. Der Übergang von außen nach innen wird zu einem bewohnbaren Zwischenraum, der vermittelt, statt nur zu trennen.\nVerfolgte Prinzipien:\n- Vermittlung im Maßstab und allmählicher Übergang statt abrupter Grenze.\n- Schaffung eines halböffentlichen Bereichs mit Aufenthalts- und Begegnungsqualität.\n- Schutz und Filter zwischen öffentlichem und privatem Raum, Verzahnung des Baukörpers mit dem Stadtraum.\n- Verlangsamung und Inszenierung des Eintretens.\nBeispiele:\n- Tiefe Arkaden und Laubengänge an Plätzen, etwa die Bögen der Piazza in Bologna, die eine breite gedeckte Übergangszone zwischen Straße und Gebäude bilden.\n- Großzügige Eingangshallen und Foyers öffentlicher Bauten, die als Gelenk zwischen Stadt und Haus wirken.\n- Vorgelagerte Terrassen, Freitreppen und Sockelzonen, etwa die breite Freitreppe des Alten Museums in Berlin, die den Eintritt als ausgedehnte Schwelle inszeniert.",
  "source": "Städtebau · Die Schwelle · Frage 82",
  "sketch": false
 },
 {
  "id": "st083",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Erläutern Sie Schwellen in „(stadt-)landschaftsbezogenen Situationen\" anhand von Beispielen.",
  "answer": "In landschaftsbezogenen Situationen vermittelt die Schwelle zwischen Gebäude und Natur oder Topografie. Das Bauwerk tritt nicht hart gegen die Landschaft, sondern verzahnt sich mit ihr, der Übergang wird zum Thema des Entwurfs.\nMittel und Prinzipien:\n- Aufnahme der Topografie durch Sockel, Terrassen, Stützmauern oder Einschneiden in den Hang.\n- Auskragungen, Stelzen und Plattformen, die das Gebäude in die Landschaft hinausführen.\n- Rahmung der Landschaft durch große Öffnungen, sodass die Natur als Bild in den Innenraum geholt wird.\n- Fließende Übergänge über Decks, Stege und gefaltete Bodenflächen.\nBeispiele:\n- Fallingwater von Frank Lloyd Wright (1935): Das Haus wächst über auskragende Terrassen aus dem Fels und schwebt über dem Wasserfall, Innen- und Naturraum durchdringen sich.\n- Die Therme Vals von Peter Zumthor (1996): Der in den Hang eingegrabene Baukörper aus Quarzit vermittelt zwischen Berg, Wasser und Architektur.\n- Das in die Steilküste eingelassene Casa Malaparte auf Capri mit seiner großen Freitreppe als Schwelle zwischen Haus, Fels und Meer.",
  "source": "Städtebau · Die Schwelle · Frage 83",
  "sketch": false
 },
 {
  "id": "st084",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Erklären Sie das „Entwerfen des Zwischenraums\" als Mittel zur Erzeugung von Schwellen anhand konkreter Beispiele.",
  "answer": "Das Entwerfen des Zwischenraums macht den Raum zwischen den Bauteilen oder zwischen Gebäude und Umgebung selbst zum Entwurfsgegenstand. Nicht nur die Baukörper werden gestaltet, sondern bewusst der dazwischenliegende Raum, der als Schwelle vermittelt, verbindet und Aufenthalt ermöglicht. Der Zwischenraum ist damit kein Rest, sondern positive Figur.\nPrinzipien sind Schichtung, Pufferzonen und gestufte Übergänge von öffentlich zu privat, von außen zu innen.\nBeispiele:\n- Die Pufferzone des japanischen Engawa, ein umlaufender, halboffener Holzsteg zwischen Garten und Innenraum, der weder ganz außen noch ganz innen ist.\n- Atrien, Höfe und Passagen, die als innenliegende Zwischenräume Licht und öffentliches Leben ins Gebäude führen.\n- Doppelfassaden und vorgelagerte verglaste Hallen, etwa Wintergärten und Klimapuffer, die eine bewohnbare Zwischenschicht bilden.\n- Bei Mies van der Rohes Neuer Nationalgalerie Berlin wirkt die umlaufende Terrasse unter dem auskragenden Dach als gefasster Zwischenraum zwischen Stadtplatz und gläserner Halle.\nIn allen Fällen entsteht die Schwellenwirkung gerade durch die bewusste Gestaltung des Dazwischen.",
  "source": "Städtebau · Die Schwelle · Frage 84",
  "sketch": false
 },
 {
  "id": "st085",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Erläutern Sie die räumliche Schwelle anhand verschiedener Beispiele.",
  "answer": "Die räumliche Schwelle ist nicht eine flächige Grenze, sondern ein eigener Raum, der den Übergang körperlich erfahrbar macht. Man hält sich beim Wechsel von einem Bereich in den anderen in einem dazwischenliegenden Raum auf, der trennt und verbindet zugleich. Wirkungen entstehen über Wechsel von Enge und Weite, Licht und Schatten, Höhe und Richtung.\nBeispiele:\n- Antike Vorhalle (Pronaos) und das Pantheon-Vestibül als gefasster Übergangsraum zwischen Stadt und Heiligtum.\n- Der Narthex der Kirche, eine Vorhalle, die vom profanen Außenraum in den sakralen Innenraum überleitet.\n- Die Arkade und der Laubengang als langgestreckter Schwellenraum zwischen Platz und Gebäude.\n- Das Foyer als Gelenkraum zwischen Stadt und Saal eines öffentlichen Baus.\n- Der Vorhof, das Atrium und der Kreuzgang als nach innen gerichtete Schwellenräume.\nGemeinsam ist, dass die Schwelle zu einer bewohnbaren, erlebbaren Zone wird, die das Eintreten inszeniert und im Maßstab vermittelt.",
  "source": "Städtebau · Die Schwelle · Frage 85",
  "sketch": false
 },
 {
  "id": "st086",
  "path": "staedtebau",
  "category": "Die Schwelle",
  "question": "Erläutern Sie die Unterschiede beim Aspekt Schwelle zwischen Altem Museum Berlin (Schinkel, 1825–30), Robie House Chicago (F. L. Wright, 1909–10) und Farnsworth House Illinois (Mies van der Rohe, 1950).",
  "answer": "Die drei Bauten zeigen drei grundlegend verschiedene Auffassungen der Schwelle zwischen außen und innen.\nAltes Museum, Berlin (Schinkel): Die Schwelle ist klar gestuft und feierlich inszeniert. Über eine breite Freitreppe steigt man auf einen Sockel, durchschreitet die offene, von achtzehn Säulen gebildete Vorhalle (Stoa) und gelangt über die zentrale Treppe und die Rotunde ins Innere. Die Schwelle ist eine deutliche, hierarchische Abfolge öffentlicher Übergangsräume, der Eintritt wird als bedeutsames Ereignis zelebriert. Innen und außen bleiben klar geschieden.\nRobie House, Chicago (Wright): Die Schwelle ist verschliffen und verborgen. Tief auskragende Dächer, vor- und zurückspringende Baukörper und ein bewusst schwer auffindbarer, seitlich liegender Eingang lassen Innen- und Außenraum ineinandergreifen. Terrassen und Auskragungen vermitteln zur Umgebung, der Übergang ist fließend und gerichtet im Sinne der Destruction of the Box.\nFarnsworth House, Illinois (Mies): Die Schwelle ist auf das Minimum reduziert und zugleich abstrahiert. Das Haus schwebt auf Stützen über dem Boden, zwei flache, versetzte Terrassenplatten als Podest und Treppe leiten hinauf. Die vollständig verglaste Hülle hebt die visuelle Grenze fast auf, Natur und Innenraum fließen optisch ineinander, die Schwelle wird zur transparenten, körperlosen Membran.",
  "source": "Städtebau · Die Schwelle · Frage 86",
  "sketch": false
 },
 {
  "id": "bk001",
  "path": "baukonstruktion",
  "category": "Grundlagen",
  "question": "Leiten Sie aus den geometrischen Grundelementen 3 grundlegende Gebäudetypologien ab. Was sind ihre Charakteristika in Bezug auf Tragwerk und Gestaltung?",
  "answer": "Aus den Grundelementen Fläche (Wand) und Linie (Stab) lassen sich drei Typologien ableiten:\n- Massiv- bzw. Wandbau: raumabschließende, lastabtragende Wände aus Mauerwerk oder Beton. Tragen und Raumbildung fallen zusammen, Lasten werden flächig abgetragen. Geschlossener, schwerer Ausdruck, Öffnungen sind statisch begrenzt.\n- Skelettbau: punktförmiges Tragwerk aus Stützen und Trägern. Tragen und Raumabschluss sind getrennt, die Fassade wird nichttragend und frei. Offener, leichter Ausdruck, große Verglasungen und flexible Grundrisse möglich.\n- Schottenbau: parallele, scheibenartige Wände (Schotten) tragen die Lasten in einer Richtung ab. Die Stirnseiten bleiben frei und können voll verglast werden. Gerichtete, repetitive Raumstruktur.",
  "source": "Baukonstruktion · Grundlagen · Frage 1",
  "sketch": false
 },
 {
  "id": "bk002",
  "path": "baukonstruktion",
  "category": "Grundlagen",
  "question": "Worin liegt der Unterschied einer Bemaßung in den Maßstäben 1:100 und 1:50?",
  "answer": "Der Maßstab bestimmt Detaillierungsgrad und Tiefe der Bemaßung:\n- 1:100 ist der Maßstab der Genehmigungs- und Entwurfsplanung. Bemaßt werden Hauptmaße: Außenmaße, Achsmaße, Raumgrößen, Rohbau-Öffnungen, Geschosshöhen. Bauteile werden vereinfacht dargestellt, Schichten meist nicht einzeln.\n- 1:50 ist der Maßstab der Ausführungs- und Werkplanung. Es wird feiner und mehrkettig bemaßt: Wanddicken mit einzelnen Schichten, Laibungs- und Brüstungsmaße, Sturz- und Fensterbankhöhen, Anschlüsse. Materialien werden mit Schraffuren und Höhenkoten genau festgelegt.\nKurz: 1:100 zeigt das Was und Wo, 1:50 das Wie der Konstruktion.",
  "source": "Baukonstruktion · Grundlagen · Frage 2",
  "sketch": false
 },
 {
  "id": "bk003",
  "path": "baukonstruktion",
  "category": "Grundlagen",
  "question": "Was bedeuten die Abkürzungen OKFF, UKRD und BRH in technischen Zeichnungen?",
  "answer": "Höhen- und Maßbezüge in Bauzeichnungen:\n- OKFF: Oberkante Fertigfußboden, die fertige begehbare Ebene inkl. Belag. Häufige Bezugshöhe, im EG oft ±0,00.\n- UKRD: Unterkante Rohdecke, die untere Fläche der tragenden Decke ohne Putz oder Bekleidung. Maßgeblich für lichte Höhe und Installationsebene.\n- BRH: Brüstungshöhe, das Maß von OKFF bis zur Unterkante des Fensters.",
  "source": "Baukonstruktion · Grundlagen · Frage 3",
  "sketch": false
 },
 {
  "id": "bk004",
  "path": "baukonstruktion",
  "category": "Grundlagen",
  "question": "Stellen Sie die korrekte Schraffur geschnittener Bauteile dar: Mauerwerk, Stahlbeton, unbewehrter Beton (z. B. Estrich) und Stahlbeton-Fertigteil.",
  "answer": "Die Skizze zeigt vier gleich große geschnittene Bauteilausschnitte (Rechtecke) mit jeweils genormter Schraffur:\n- Mauerwerk: gleichmäßige Diagonalschraffur aus parallelen Strichen unter 45°, in einer Richtung.\n- Stahlbeton (Ortbeton): Diagonalschraffur mit eingestreuten kurzen, einander kreuzenden Strichpaaren als Andeutung der Bewehrung, oder die im Hochbau gängige Darstellung mit dünner Schraffur und Bewehrungssymbol.\n- Unbewehrter Beton (Estrich, Sauberkeitsschicht): kein Linienraster, sondern unregelmäßig gestreute Punkte und kleine Dreiecke bzw. Kies-Punktierung.\n- Stahlbeton-Fertigteil: wie Stahlbeton, zusätzlich mit dünnen Begrenzungslinien an den Fugen/Kanten zur Kennzeichnung des vorgefertigten Elements (Trennfuge zum Ortbeton).\nJeder Ausschnitt wird mit Bauteilnamen beschriftet.",
  "source": "Baukonstruktion · Grundlagen · Frage 4",
  "sketch": true
 },
 {
  "id": "bk005",
  "path": "baukonstruktion",
  "category": "Grundlagen",
  "question": "Welche Höhenangaben sind in Schnittzeichnungen relevant? Wie werden sie angegeben?",
  "answer": "Relevant sind Höhenkoten, die jede maßgebliche Ebene auf einen Bezugspunkt beziehen, meist OKFF Erdgeschoss als ±0,00.\n- Angegeben werden u. a. OKFF jedes Geschosses, UK Rohdecke (UKRD), OK Rohdecke, Brüstungs- und Sturzhöhen, Attika, Firsthöhe, OK Gelände und Gründungssohle.\n- Die Werte werden als Meterangaben mit zwei Nachkommastellen und Vorzeichen geschrieben, etwa +3,12 oder -2,55, der Nullpunkt als ±0,00.\n- Dargestellt wird die Kote mit einem Höhenkotensymbol: ein auf der Spitze stehendes Dreieck oder ein Pfeil auf der Bezugslinie, mit der Maßzahl darüber.\n- Zur Bezugshöhe wird zusätzlich die absolute Höhe über NHN angegeben, damit das Gebäude im Gelände eingemessen werden kann.",
  "source": "Baukonstruktion · Grundlagen · Frage 5",
  "sketch": false
 },
 {
  "id": "bk006",
  "path": "baukonstruktion",
  "category": "Grundlagen",
  "question": "Skizzieren Sie eine einläufige gerade Treppe im Maßstab 1:100 in den Grundrissen der über die Treppe verbundenen Geschosse.",
  "answer": "Es werden zwei nebeneinanderliegende Geschossgrundrisse (unteres und oberes Geschoss) mit derselben geraden, einläufigen Treppe gezeichnet.\n- Treppe als Rechteck mit parallelen Trittstufenlinien quer zur Laufrichtung, gleichmäßiger Steigungsverlauf.\n- Eine Laufliniе (durchgezogene Linie mit Anfangskreis am Antritt und Pfeilspitze am Austritt) zeigt die Gehrichtung nach oben (aufwärts).\n- Im unteren Geschoss wird der Lauf an der geschossüblichen Schnittebene (etwa 1 m über OKFF) mit einer schrägen Bruchlinie (Schnittlinie) durchschnitten, der darüberliegende Teil entfällt.\n- Im oberen Geschoss erscheint der ankommende Lauf vollständig, die Deckenöffnung (Treppenloch) wird dargestellt.\n- Beschriftung: Pfeilrichtung auf, Anzahl der Steigungen, Steigung/Auftritt (z. B. 17 Stg. 17,6/28). Im Maßstab 1:100 nur vereinfacht, ohne Geländer-Detail.",
  "source": "Baukonstruktion · Grundlagen · Frage 6",
  "sketch": true
 },
 {
  "id": "bk007",
  "path": "baukonstruktion",
  "category": "Grundlagen",
  "question": "Skizzieren Sie einen Grundriss mit Tür und Fenster im Maßstab 1:50. Nehmen Sie eine geeignete Bemaßung vor.",
  "answer": "Gezeichnet wird ein Wandausschnitt im Schnitt mit korrekter Wanddarstellung, einer Tür und einem Fenster.\n- Wand mit zwei parallelen Linien (Wanddicke), bei mehrschaligem Aufbau mit Schichtenschraffur.\n- Tür: Wandöffnung mit Türblatt als gerade Linie und Aufschlagviertelkreis (Anschlagrichtung erkennbar), Zarge angedeutet.\n- Fenster: Öffnung mit Brüstung; im Schnitt der Laibung die Fensterrahmenlinien (innen und außen), Glasebene als Doppellinie.\n- Bemaßung mehrkettig: äußere Kette mit Gesamt-/Achsmaß, mittlere Kette mit Öffnungsbreiten (Rohbaumaß der Tür- und Fensteröffnung) und Pfeilerbreiten, innere Kette mit Wanddicke. Vertikal/Notiz: Brüstungshöhe (BRH), Sturzhöhe, lichte Öffnungshöhe.\n- Maße in cm, Öffnungen als Rohbaumaße. Achtelmetergerechte Pfeiler- und Öffnungsmaße sind sinnvoll.",
  "source": "Baukonstruktion · Grundlagen · Frage 7",
  "sketch": true
 },
 {
  "id": "bk008",
  "path": "baukonstruktion",
  "category": "Massivbau",
  "question": "Beschreiben Sie drei typische konstruktive Merkmale des Massivbaus anhand seiner historischen Entwicklung.",
  "answer": "Drei Merkmale, historisch entwickelt:\n- Lastabtragung über raumbildende Wände: Von der antiken und mittelalterlichen Steinmauer bis zur heutigen tragenden Wand übernimmt das flächige Bauteil zugleich Raumabschluss und Tragfunktion. Druckkräfte werden über die Wand in das Fundament geleitet.\n- Druckbeanspruchtes Material: Naturstein, später gebrannter Ziegel und schließlich Beton sind druckfest, aber zugschwach. Daraus folgen massige Querschnitte und der Rundbogen bzw. Gewölbe zur Überspannung von Öffnungen, da das Material keine Zugkräfte aufnimmt.\n- Geringe, gefasste Öffnungen: Öffnungen schwächen die tragende Wand, daher werden sie über Stürze, Bögen oder Entlastungsbögen abgefangen und bleiben gegenüber der geschlossenen Fläche untergeordnet. Erst Stahlbeton und Stahl erlaubten größere Öffnungen und führten zum Skelettbau.",
  "source": "Baukonstruktion · Massivbau · Frage 8",
  "sketch": false
 },
 {
  "id": "bk009",
  "path": "baukonstruktion",
  "category": "Massivbau",
  "question": "Auf welchem System basieren die Modulgrößen im Mauerwerk? Leiten Sie ein gängiges Steinformat für Verblendmauerwerk ab.",
  "answer": "Grundlage ist das oktametrische System der Maßordnung im Hochbau (DIN 4172). Das Baurichtmaß beträgt 1 M = 12,5 cm, also ein Achtelmeter. Es setzt sich aus Stein und Fuge zusammen, gerechnet mit 1 cm Fuge. Alle Mauerwerksmaße sind Vielfache bzw. Teile dieses Achtelmeters, sodass Steine, Fugen und Öffnungen zusammenpassen.\nAbleitung über das Achtelmeter:\n- In der **Breite** gilt: Steinbreite 11,5 cm + 1 cm Fuge = 12,5 cm = 1 M.\n- In der **Länge** gilt: Steinlänge 24 cm + 1 cm Fuge = 25 cm = 2 M (zwei Achtelmeter).\n- In der **Höhe** ergeben beim Dünnformat zwei Steinlagen plus Lagerfugen ein Achtelmeter (2 x 52 mm + Fugen ≈ 125 mm).\nGängige Formate für Verblendmauerwerk:\n- Normalformat NF: 240 x 115 x 71 mm.\n- Dünnformat DF: 240 x 115 x 52 mm.\nBeide Formate sind für Sichtmauerwerk üblich. Das Dünnformat ergibt mit seiner geringeren Höhe eine feinere Lagerung der Sichtfläche, das Normalformat wird ebenso häufig eingesetzt.",
  "source": "Baukonstruktion · Massivbau · Frage 9",
  "sketch": false
 },
 {
  "id": "bk010",
  "path": "baukonstruktion",
  "category": "Massivbau",
  "question": "Erläutern Sie die Begriffe „Vorsprungsmaß\", „Außenmaß\" und „Öffnungsmaß\" mit ihren Gesetzmäßigkeiten.",
  "answer": "Die drei Maße folgen aus dem oktametrischen System (Richtmaß 1 M = 12,5 cm) und berücksichtigen die 1 cm dicke Fuge:\n- Vorsprungsmaß: Maß eines vorspringenden Bauteils oder Mauerwerkspfeilers, das an keiner Seite eine angrenzende Fuge hat. Es ergibt sich zu n · 12,5 cm - 1 cm (ein Vielfaches des Achtelmeters minus eine fehlende Fuge), z. B. 11,5; 24; 36,5 cm.\n- Außenmaß: Maß über das Bauteil hinweg, wenn an beiden Enden keine fortlaufende Fuge anschließt (Mauerwerk an beiden Seiten endend). Es ist n · 12,5 cm - 1 cm, gleiche Regel wie das Vorsprungsmaß.\n- Öffnungsmaß: lichte Breite einer Öffnung (Fenster, Tür), die beidseitig von Mauerwerk und damit von Fugen begrenzt wird. Hier kommt eine Fuge hinzu: n · 12,5 cm + 1 cm, z. B. 13,5; 26; 38,5; 51 cm.\nMerksatz: Bauteil ohne anschließende Fuge ergibt minus 1 cm, Öffnung mit anschließenden Fugen ergibt plus 1 cm.",
  "source": "Baukonstruktion · Massivbau · Frage 10",
  "sketch": false
 },
 {
  "id": "bk011",
  "path": "baukonstruktion",
  "category": "Massivbau",
  "question": "Beschreiben Sie die aktuelle Tendenz bei der Weiterentwicklung von Steinformaten und begründen Sie diese.",
  "answer": "Die Tendenz geht zu großformatigen und hoch wärmedämmenden Steinen.\n- Großformat: Steine werden größer (z. B. Plansteine in Geschoss- oder mehrlagiger Höhe, große Längen), verarbeitet mit Versetzgeräten und Dünnbettmörtel statt Normalmörtel. Begründung: weniger Steine und Fugen pro m², schnelleres und maßgenaueres Mauern, geringere Lohnkosten, weniger Wärmebrücken über Mörtelfugen.\n- Wärmedämmend: Ziegel und Leichtbetonsteine erhalten ein optimiertes Lochbild oder werden mit Dämmstoff (Perlit, Mineralwolle) gefüllt. Begründung: monolithische Außenwände sollen ohne zusätzliche Dämmschicht die Anforderungen des GEG erfüllen.\n- Plansteine mit geschliffenen Lagerflächen und Dünnbettmörtel reduzieren die Fuge auf etwa 1 bis 3 mm, was bauphysikalisch und maßlich vorteilhaft ist.\nTreiber sind also Wärmeschutzanforderungen, Wirtschaftlichkeit und Verarbeitungsgeschwindigkeit.",
  "source": "Baukonstruktion · Massivbau · Frage 11",
  "sketch": false
 },
 {
  "id": "bk012",
  "path": "baukonstruktion",
  "category": "Massivbau",
  "question": "Erläutern Sie die Aufgabe von Dehnungsfugen bei einem Gebäude in zweischaliger Massivbauweise.",
  "answer": "Dehnungsfugen (Bewegungsfugen) nehmen die Längenänderungen der äußeren Schale auf und verhindern Risse.\n- Die Verblend- bzw. Vormauerschale ist außen der Witterung ausgesetzt und erfährt durch Temperatur- und Feuchtewechsel größere Längenänderungen als die geschützte, tragende Innenschale. Ohne Fuge entstünden Zwängungsrisse.\n- Die Dehnungsfuge unterteilt die Vorsatzschale in Felder, sodass sich diese frei ausdehnen und zusammenziehen kann. Sie wird mit dauerelastischem Material (Hinterfüllschnur und elastische Fugenmasse) geschlossen.\n- Der Fugenabstand hängt stark vom Steinmaterial, von der Wandlänge und von der Himmelsrichtung ab. Übliche Richtwerte: bei Ziegel- bzw. Klinkerschalen bis etwa 12 m, bei Kalksandstein- und Betonschalen etwa 6 bis 8 m, an stark besonnten Südseiten jeweils enger.\n- Die Schale wird zusätzlich mit Drahtankern an der Innenschale gehalten, sodass sie sich in Fugenebene bewegen kann, ohne umzukippen. Auch über Eck und an Höhensprüngen sind Fugen anzuordnen.",
  "source": "Baukonstruktion · Massivbau · Frage 12",
  "sketch": false
 },
 {
  "id": "bk013",
  "path": "baukonstruktion",
  "category": "Mauerwerksbau",
  "question": "Nennen Sie mind. drei Einflussfaktoren auf eine Außenwand in Massivbauweise und die resultierenden bauphysikalischen Anforderungen.",
  "answer": "Einflussfaktoren und resultierende Anforderungen:\n- Temperatur und Klima (außen kalt, innen warm): Anforderung Wärmeschutz nach GEG, ausreichender U-Wert, Vermeidung von Wärmebrücken, sommerlicher Wärmeschutz.\n- Feuchte (Schlagregen, Tauwasser, aufsteigende Feuchte): Anforderung Feuchteschutz, Schlagregendichtheit der Außenseite, Diffusionsoffenheit bzw. Tauwasserfreiheit im Querschnitt, Horizontalsperre im Sockel.\n- Schall (Verkehrslärm außen): Anforderung Schallschutz, ausreichendes Schalldämm-Maß der Wand, was durch Masse oder mehrschaligen Aufbau erreicht wird.\n- Lasten (Eigengewicht, Decken, Wind): Anforderung Standsicherheit und Tragfähigkeit, Aufnahme von Druck- und Aussteifungskräften.\n- Feuer: Anforderung Brandschutz, geforderte Feuerwiderstandsdauer der Wand.\nMassive Wände erfüllen Schall- und Brandschutz durch ihre Masse gut, beim Wärmeschutz braucht es dämmende Steine oder eine zusätzliche Dämmschicht.",
  "source": "Baukonstruktion · Mauerwerksbau · Frage 13",
  "sketch": false
 },
 {
  "id": "bk014",
  "path": "baukonstruktion",
  "category": "Mauerwerksbau",
  "question": "Skizzieren Sie je ein Beispiel für eine monolithische und eine mehrschalige Außenwand im Massivbau. Beschreiben Sie die Materialeigenschaften und die Unterschiede beim Wärmeschutz.",
  "answer": "Es werden zwei Wandquerschnitte (horizontaler Schnitt) nebeneinander gezeichnet, von außen nach innen beschriftet.\n- Monolithisch (einschalig): eine Schicht aus wärmedämmendem Stein (z. B. gefüllter Ziegel oder Leichtbeton-Planstein, ca. 36,5 bis 49 cm), außen Putz, innen Putz. Das eine Material übernimmt Tragen, Raumabschluss und Wärmeschutz zugleich. Wärmeschutz allein über Steindicke und Lochbild, daher große Wanddicke nötig.\n- Mehrschalig (zweischalig): von außen Verblendschale (Sichtmauerwerk, ca. 11,5 cm), Luftschicht bzw. Kerndämmung, dann tragende Innenschale (z. B. Kalksandstein oder Beton), innen Putz. Funktionstrennung: Verblendschale schützt vor Witterung, Dämmschicht übernimmt den Wärmeschutz, schwere Innenschale trägt und dämmt Schall.\nUnterschied Wärmeschutz: Beim mehrschaligen Aufbau liegt eine eigene, hoch wirksame Dämmschicht im Querschnitt, dadurch sehr gute U-Werte bei schlanker Konstruktion. Monolithisch ist die Dämmwirkung an die Steineigenschaft gebunden und erfordert dickere Wände für denselben U-Wert.",
  "source": "Baukonstruktion · Mauerwerksbau · Frage 14",
  "sketch": true
 },
 {
  "id": "bk015",
  "path": "baukonstruktion",
  "category": "Mauerwerksbau",
  "question": "Beschreiben Sie die konstruktiven Merkmale des Mauerwerksbaus. Wodurch wird die Stabilität einer Wand sichergestellt?",
  "answer": "Mauerwerksbau ist ein Schichtenbau aus einzelnen Steinen, die im Mörtelbett lagenweise und im Verband versetzt werden. Er trägt vor allem Druck, kaum Zug.\nKonstruktive Merkmale:\n- Lagerfugen waagerecht, Stoßfugen senkrecht und versetzt (kein Durchlaufen der Stoßfugen).\n- Überbindung der Steine: Stöße benachbarter Lagen müssen um ein Mindestmaß versetzt sein (Überbindemaß, mindestens 0,4 x Steinhöhe bzw. 45 mm), damit Lasten kreuzweise verteilt werden.\nStabilität der Wand wird sichergestellt durch:\n- den Mauerverband (Überbindung), der die Wand zur Scheibe verbindet und das Ausknicken einzelner Lagen verhindert,\n- ausreichende Wanddicke und begrenzte Schlankheit (Verhältnis Höhe zu Dicke),\n- Halterung am Wandkopf und Wandfuß durch die Decken (Knicklänge),\n- Queraussteifung durch rechtwinklig anschließende Wände und durch Ringanker, die das Mauerwerk zusammenhalten,\n- zentrische Lasteinleitung, damit keine Zugspannungen im Querschnitt entstehen.",
  "source": "Baukonstruktion · Mauerwerksbau · Frage 15",
  "sketch": false
 },
 {
  "id": "bk016",
  "path": "baukonstruktion",
  "category": "Mauerwerksbau",
  "question": "Erläutern Sie die Begriffe „Binder\" und „Läufer\". Skizzieren Sie den Verband einer Sichtmauerwerkswand, in dem beide Arten vorkommen.",
  "answer": "Begriffe:\n- Läufer: Stein, dessen Längsseite in der Wandfläche (Ansicht) sichtbar liegt, er liegt mit der Länge parallel zur Wandrichtung.\n- Binder: Stein, dessen Kopf-/Querseite in der Ansicht sichtbar ist, er liegt mit der Länge quer zur Wand und bindet so die Wandtiefe zusammen.\nSkizze: Gezeichnet wird eine Wandansicht mit mehreren Steinlagen. Geeignet ist der Blockverband oder der Kreuzverband, in dem sich reine Läuferschichten und reine Binderschichten lagenweise abwechseln.\n- In der Läuferschicht erscheinen breite, liegende Rechtecke (Läufer).\n- In der Binderschicht erscheinen schmale, quadratische Köpfe (Binder).\n- Die Stoßfugen sind von Lage zu Lage versetzt (Überbindung), die Lagerfugen laufen durch.\n- Beschriftet werden eine Läuferschicht und eine Binderschicht sowie das Überbindemaß. Damit ist der Verband mit beiden Steinlagen dargestellt.",
  "source": "Baukonstruktion · Mauerwerksbau · Frage 16",
  "sketch": true
 },
 {
  "id": "bk017",
  "path": "baukonstruktion",
  "category": "Skelettbau",
  "question": "Was unterscheidet die geometrische Konzeption eines Skelettbaus grundlegend von der eines Massivbaus?",
  "answer": "Der grundlegende Unterschied ist die Trennung von Tragen und Raumabschluss.\n- Massivbau: Wände tragen und schließen den Raum zugleich. Die Geometrie ist flächenbestimmt, das Tragsystem fällt mit den Raumgrenzen zusammen, Öffnungen sind in der Wand begrenzt.\n- Skelettbau: Ein punktförmiges Stützen-Träger-Gerüst trägt die Lasten, die Wände werden zu nichttragenden Ausfachungen oder Vorhängen. Die Geometrie ist rasterbestimmt: Stützen stehen in einem regelmäßigen Raster, dazwischen ist der Grundriss frei.\nFolgen für die Konzeption: Im Skelettbau wird zuerst das Tragraster (Achs- oder Bandraster) festgelegt, in das sich Fassade, Trennwände und Ausbau frei einfügen. Die Fassade kann frei gestaltet und voll verglast werden, der Grundriss ist offen und flexibel. Im Massivbau ist die Lage der tragenden Wände bereits die Raumdisposition.",
  "source": "Baukonstruktion · Skelettbau · Frage 17",
  "sketch": false
 },
 {
  "id": "bk018",
  "path": "baukonstruktion",
  "category": "Skelettbau",
  "question": "Skizzieren Sie verschiedene Rastersysteme bei der Planung von Skelettbauten. Beschreiben Sie deren Auswirkungen auf Ausbauelemente und Fassade.",
  "answer": "Gezeichnet werden schematische Grundrissraster mit Stützenpunkten und Rasterlinien, mindestens Achsraster und Bandraster, ergänzend ein Verbund- bzw. Ausbauraster.\n- Achsraster: Die Rasterlinie liegt in der Stützenachse, Stützenmitte fällt mit der Linie zusammen. Einfach für das Tragwerk, aber Trennwände und Fassadenelemente treffen mittig auf die Stütze, sodass Anschlüsse links und rechts unsymmetrisch werden.\n- Bandraster: Zwischen den Rasterfeldern liegt ein schmales Band (Zone) für die Stütze. Die Stütze steht im Band, die Nutzfelder bleiben ungestört. Trennwände und Fassadenelemente stoßen sauber an die Bandkanten, Anschlüsse werden gleichmäßig.\n- Ausbauraster: feines Grundraster (z. B. 1,25 m oder 0,625 m), an das sich Trennwände, Decken- und Fassadenteilung anpassen.\nAuswirkungen: Das Bandraster erleichtert Stellung von Trennwänden und Fassadenpfosten und ein gleichmäßiges Fassadenbild. Das gewählte Raster steuert die Teilung der Vorhangfassade, die Lage der Pfosten und die Anschlussfähigkeit der Innenausbauten.",
  "source": "Baukonstruktion · Skelettbau · Frage 18",
  "sketch": true
 },
 {
  "id": "bk019",
  "path": "baukonstruktion",
  "category": "Skelettbau",
  "question": "Worin besteht der Unterschied zwischen einem „Achsraster\" und einem „Bandraster\"?",
  "answer": "Beide ordnen die Stützen, unterscheiden sich aber im Bezug der Rasterlinie:\n- Achsraster: Die Rasterlinie verläuft durch die Stützenmitte (Achse). Es gibt eine einzige Linie je Stützenreihe. Vorteil: einfache, eindeutige Bemaßung des Tragwerks. Nachteil: Bauteile, die an die Stütze anschließen (Trennwände, Fassade), liegen unsymmetrisch zur Achse, der nutzbare Raum links und rechts der Stütze ist ungleich.\n- Bandraster: Statt einer Linie gibt es ein schmales Band aus zwei parallelen Linien, in dem die Stütze Platz findet. Die eigentlichen Nutzfelder grenzen an die Bandränder, nicht an die Stützenmitte. Vorteil: Trennwände und Fassadenelemente stoßen sauber an die Bandkanten, gleichmäßige Anschlüsse und ungestörte Rasterfelder. Das Band nimmt zugleich Toleranzen und unterschiedliche Stützenquerschnitte auf.\nKurz: Achsraster bezieht sich auf die Stützenmitte, Bandraster auf eine Stützenzone zwischen den Nutzfeldern.",
  "source": "Baukonstruktion · Skelettbau · Frage 19",
  "sketch": false
 },
 {
  "id": "bk020",
  "path": "baukonstruktion",
  "category": "Skelettbau",
  "question": "Erläutern Sie die Unterschiede der drei Gebäudetypologien in Bezug auf die Bemaßung.",
  "answer": "Die drei Typologien werden unterschiedlich bemaßt, weil ihr Tragprinzip verschieden ist:\n- Massivbau (Wandbau): Bemaßung über Wandkanten und Wanddicken. Maßgeblich sind Rohbau-Außenmaße, Wanddicken, lichte Raummaße und Öffnungs- bzw. Pfeilermaße. Es gilt das oktametrische System (Achtelmeter, Vorsprungs- und Öffnungsmaße mit -/+ 1 cm Fuge).\n- Skelettbau: Bemaßung über Achsen bzw. Bänder des Stützenrasters. Maßgeblich sind die Achs- und Rasterabstände der Stützen, nicht die einzelnen Wände. Ausbau und Fassade beziehen sich auf das Raster, der Grundriss wird vom Achsmaß her aufgebaut.\n- Schottenbau: Bemaßung über den Achsabstand der parallelen Schotten (Schottenabstand) und die Schottendicke. Maßgeblich ist die wiederkehrende Spannweite zwischen den tragenden Wandscheiben, dazu die Tiefe der Einheit.\nKurz: Massivbau bemaßt Wände, Skelettbau bemaßt Stützenachsen/Raster, Schottenbau bemaßt den Schottenabstand.",
  "source": "Baukonstruktion · Skelettbau · Frage 20",
  "sketch": false
 },
 {
  "id": "bk021",
  "path": "baukonstruktion",
  "category": "Skelettbau",
  "question": "Welche Baumaterialien sind im Skelettbau gebräuchlich? Welchen Einfluss haben Material, Herstellung und Montage tragender Bauteile auf deren Fügepunkte?",
  "answer": "Gebräuchliche Materialien: Stahl, Stahlbeton (Ortbeton und Fertigteil) und Holz (Vollholz, Brettschichtholz).\nEinfluss auf die Fügepunkte:\n- Stahl: hohe Festigkeit, schlanke Profile, vorgefertigte Bauteile. Verbindungen sind lösbar oder fest über Schrauben und Schweißen, Anschlüsse mit Kopf-, Stirn- und Knotenblechen. Trockene, schnelle Montage, Fügepunkt klar als Konstruktion sichtbar.\n- Stahlbeton: Ortbeton ergibt monolithische, biegesteife Knoten (Stütze und Träger verschmelzen durch durchlaufende Bewehrung). Fertigteile dagegen brauchen definierte Auflager (Konsolen, Köcher, Verguss, eingelegte Stahlteile), da sie als fertige Einzelteile montiert und nachträglich verbunden werden.\n- Holz: anisotrop, geringere Querfestigkeit. Anschlüsse mit Stahlblechformteilen, Stabdübeln, Bolzen oder zimmermannsmäßig. Auf Schwinden und Quellen sowie auf Kontaktflächen ist Rücksicht zu nehmen.\nGrundsatz: Werkseitig vorgefertigte Teile (Stahl, Fertigteil, Holz) verlangen lösbare, montagegerechte und toleranzfähige Fügepunkte, während Ortbeton biegesteife, kraftschlüssige Knoten ermöglicht.",
  "source": "Baukonstruktion · Skelettbau · Frage 21",
  "sketch": false
 },
 {
  "id": "bk022",
  "path": "baukonstruktion",
  "category": "Skelettbau",
  "question": "Skizzieren Sie einen im Stahl-Skelettbau üblichen Anschluss „Stütze / Träger\".",
  "answer": "Gezeichnet wird ein Knoten aus einer Stahlstütze (H- bzw. I-Profil) und einem anschließenden Träger (I-Profil), als Ansicht und ggf. Schnitt.\n- Gelenkiger Anschluss: An den Stützensteg wird ein Anschlusswinkel oder eine Stirnplatte/Fahne geschweißt, der Trägersteg wird daran geschraubt. Übertragen wird im Wesentlichen die Querkraft (Auflagerkraft), der Anschluss ist momentenfrei (gelenkig).\n- Alternativ biegesteifer Anschluss: Der Träger wird mit einer überstehenden Stirnplatte an den Stützenflansch geschraubt, oben und unten liegen Schraubenreihen, ggf. mit Steifen (Rippen) im Stützenprofil. Dieser Knoten überträgt zusätzlich ein Biegemoment (rahmenartig, aussteifend).\nBeschriftet werden: Stütze, Träger, Kopf-/Stirnplatte bzw. Anschlusswinkel, Schrauben (HV-Schrauben) und Schweißnaht, sowie die Steifen. Damit ist der typische geschraubte Stütze-Träger-Anschluss dargestellt.",
  "source": "Baukonstruktion · Skelettbau · Frage 22",
  "sketch": true
 },
 {
  "id": "bk023",
  "path": "baukonstruktion",
  "category": "Schotten und Scheiben",
  "question": "Definieren Sie die Begriffe „Schotte\" und „Scheibe\" in Bezug auf Lastabtragung und Raumwirkung.",
  "answer": "Beide sind flächige, ebene Bauteile, der Unterschied liegt in Lastrichtung und Funktion:\n- Scheibe: ein flächiges Bauteil (Wand oder Decke), das Kräfte in seiner eigenen Ebene aufnimmt und abträgt. Wandscheiben tragen vertikale Lasten und steifen vor allem gegen horizontale Kräfte (Wind, Erdbeben) aus. Der Begriff bezeichnet die statische Wirkungsweise (Lastabtrag in der Bauteilebene).\n- Schotte: eine tragende, raumtrennende Querwand, die als parallele Reihe angeordnet ist (Schottenbau). Schotten tragen die Deckenlasten ab und gliedern den Grundriss in gleichartige, gerichtete Raumzellen.\nRaumwirkung: Schotten erzeugen eine gerichtete, repetitive Raumfolge mit geschlossenen Längswänden und offenen, frei gestaltbaren Stirnseiten. Scheiben als aussteifende Wände bestimmen, wo der Grundriss geschlossen sein muss (Kerne, Treppenhäuser), und ermöglichen sonst offene Bereiche. Jede Schotte wirkt zugleich als tragende und aussteifende Scheibe.",
  "source": "Baukonstruktion · Schotten und Scheiben · Frage 23",
  "sketch": false
 },
 {
  "id": "bk024",
  "path": "baukonstruktion",
  "category": "Schotten und Scheiben",
  "question": "Erläutern Sie den Unterschied zwischen einer „tragenden\" und einer „nicht tragenden\" Wand. Bewerten Sie deren Einsatz hinsichtlich Nutzungsflexibilität.",
  "answer": "Unterschied:\n- Tragende Wand: nimmt neben dem Eigengewicht zusätzliche Lasten auf (Decken-, Dach- und Wandlasten darüber) und leitet sie nach unten. Sie ist Teil des Tragwerks und meist auch aussteifend. Sie darf nicht ohne statischen Ersatz entfernt oder durchbrochen werden.\n- Nicht tragende Wand: trägt nur ihr Eigengewicht und teilt Räume (Trennwand). Sie wird von der Decke getragen, übernimmt keine Lasten aus dem Bauwerk und kann versetzt, entfernt oder mit Öffnungen versehen werden.\nBewertung Nutzungsflexibilität:\n- Viele tragende Innenwände binden den Grundriss fest, spätere Umnutzung ist schwierig (typisch Massiv- und Schottenbau).\n- Werden Lasten über wenige tragende Scheiben oder über ein Stützen-Träger-Skelett abgetragen und die Innenwände nichttragend ausgeführt, ist der Grundriss frei einteilbar und leicht umbaubar. Hohe Nutzungsflexibilität spricht daher für Skelettbau oder für die Konzentration der Tragfunktion auf Außenwände und Kerne.",
  "source": "Baukonstruktion · Schotten und Scheiben · Frage 24",
  "sketch": false
 },
 {
  "id": "bk025",
  "path": "baukonstruktion",
  "category": "Schotten und Scheiben",
  "question": "Welche Faktoren beeinflussen das aussteifende Zusammenwirken rechtwinklig zueinander stehender Wandscheiben?",
  "answer": "Damit Wandscheiben ein Gebäude gegen Horizontalkräfte aussteifen, müssen sie räumlich zusammenwirken. Einflussfaktoren:\n- Anzahl und Anordnung: Es müssen mindestens drei Scheiben vorhanden sein, deren Wirkungslinien sich nicht in einem Punkt schneiden und die nicht alle parallel liegen. Sonst kann sich das Gebäude verdrehen oder verschieben.\n- Lage zueinander: rechtwinklig stehende Scheiben fangen Kräfte aus beiden Hauptrichtungen ab. Ihre Verteilung im Grundriss sollte möglichst symmetrisch zum Lastschwerpunkt sein, damit keine Verdrehung (Torsion) entsteht.\n- Steifigkeit der einzelnen Scheibe: abhängig von Länge, Dicke und Höhe sowie vom Material. Lange, geschlossene Scheiben sind steifer als kurze oder durch Öffnungen geschwächte.\n- Schubfeste Verbindung: Die Scheiben müssen untereinander und mit den Geschossdecken kraftschlüssig verbunden sein. Die Decke wirkt als steife Scheibe, die die Horizontalkräfte sammelt und auf die Wandscheiben verteilt.\n- Verankerung und Gründung: Aufnahme der entstehenden Zug- und Druckkräfte am Fußpunkt, ausreichende Auflast gegen Abheben.",
  "source": "Baukonstruktion · Schotten und Scheiben · Frage 25",
  "sketch": false
 },
 {
  "id": "bk026",
  "path": "baukonstruktion",
  "category": "Schotten und Scheiben",
  "question": "Wodurch unterscheiden sich Ringanker und Ringbalken aus Stahlbeton im Tragverhalten? Nennen Sie Beispiele für Deckenkonstruktionen, bei denen sie zum Einsatz kommen.",
  "answer": "Unterschied im Tragverhalten:\n- Ringanker: ein umlaufendes Zugband in Höhe der Decke, das die Außenwände zusammenhält. Er nimmt vor allem Zugkräfte auf, die aus Deckenschub, Wind und ungleichen Setzungen entstehen, und bindet das Mauerwerk zur geschlossenen Scheibe. Er wird nicht primär auf Biegung beansprucht und liegt in der Wandebene.\n- Ringbalken: ein biegesteifer Träger (Balken), der zusätzlich vertikale Lasten über Öffnungen oder bei nicht durchlaufendem Auflager überbrückt. Er wird auf Biegung beansprucht, wenn die Decke nicht überall direkt aufliegt, etwa über großen Fensterbändern, und übernimmt dort die Auflagerfunktion.\nKurz: Ringanker ist Zugband (Zugkräfte), Ringbalken ist Biegeträger (Biegung über Öffnungen).\nBeispiele für Deckenkonstruktionen:\n- Ringanker bei aufliegenden Decken auf Mauerwerk, etwa Stahlbeton-Ortbetondecke oder Filigrandecke auf Außenwänden, und besonders bei Decken ohne Scheibenwirkung wie Holzbalkendecken oder Fertigteildecken, die das Mauerwerk nicht selbst zusammenhalten.\n- Ringbalken dort, wo unter der Decke durchgehende Öffnungen liegen (Fensterbänder), sodass die Deckenlast über den Balken auf die verbleibenden Wandpfeiler geführt wird.",
  "source": "Baukonstruktion · Schotten und Scheiben · Frage 26",
  "sketch": false
 },
 {
  "id": "bk027",
  "path": "baukonstruktion",
  "category": "Schotten und Scheiben",
  "question": "Beschreiben Sie die Merkmale des Schottenbaus. Für welche Gebäudenutzung ist er besonders geeignet und warum?",
  "answer": "Merkmale des Schottenbaus:\n- Tragwerk aus parallelen, eng stehenden Wandscheiben (Schotten), meist quer zur Längsrichtung des Gebäudes angeordnet.\n- Die Schotten tragen die Deckenlasten ab und steifen das Gebäude quer aus, die Decken spannen einachsig von Schotte zu Schotte.\n- Die Längs- bzw. Stirnseiten zwischen den Schotten sind tragfrei und können voll verglast oder leicht ausgefacht werden.\n- Repetitive, gerichtete Raumstruktur mit gleich breiten Zellen entsprechend dem Schottenabstand.\nGeeignete Nutzung: Wohnungsbau (Reihen- und Geschosswohnungen) sowie Hotels, Studierenden- und Pflegeheime, also Bauten mit vielen gleich großen, sich wiederholenden Raumeinheiten. Grund: Der Schottenabstand entspricht der Zimmer- bzw. Wohnungsbreite, die Schotten dienen zugleich als tragende Wand und als Schallschutzwand zwischen den Einheiten (gute Schalldämmung durch Masse). Die offenen Stirnseiten erlauben gute Belichtung und freie Fassaden, während innen kaum nutzungsbindende Stützen stören.",
  "source": "Baukonstruktion · Schotten und Scheiben · Frage 27",
  "sketch": false
 },
 {
  "id": "bk028",
  "path": "baukonstruktion",
  "category": "Schotten und Scheiben",
  "question": "Was ist beim Schottenbau in Bezug auf Horizontalkräfte und Gesamtstabilität zu beachten?",
  "answer": "Die parallelen Schotten steifen das Gebäude nur in ihrer eigenen Richtung (quer) aus. In Längsrichtung und gegen Verdrehung fehlt zunächst die Aussteifung, das ist der kritische Punkt.\nZu beachten:\n- In Querrichtung nehmen die Schotten als Scheiben die Horizontalkräfte (Wind) auf und leiten sie in die Gründung.\n- In Längsrichtung müssen zusätzliche aussteifende Bauteile vorgesehen werden, da die Schotten dort nicht wirken: längs laufende Wandscheiben, ein aussteifender Kern (Treppenhaus, Aufzugsschacht) oder Verbände.\n- Es gilt die allgemeine Regel: mindestens drei Scheiben, die nicht alle parallel liegen und sich nicht in einem Punkt schneiden, sonst ist das System verschieblich oder verdrehbar.\n- Die Geschossdecken müssen als steife Scheiben ausgebildet und schubfest mit den Schotten verbunden sein, damit sie die Horizontalkräfte sammeln und auf die aussteifenden Wände verteilen.\n- Am Fußpunkt sind die Zug- und Druckkräfte aus der Aussteifung in die Gründung einzuleiten, Abheben ist durch Auflast oder Verankerung zu verhindern.",
  "source": "Baukonstruktion · Schotten und Scheiben · Frage 28",
  "sketch": false
 },
 {
  "id": "bk029",
  "path": "baukonstruktion",
  "category": "Verglaste Flächen",
  "question": "Zeichnen Sie eine schematische Gebäudeansicht mit 5 Fenstern. Kennzeichnen Sie Drehflügel, Dreh-Kippflügel, Schiebeflügel, Klappflügel und Kippflügel.",
  "answer": "Die Skizze zeigt eine Fassadenansicht mit 5 nebeneinanderliegenden Fenstern. Die Öffnungsart wird durch die genormten Symbollinien (gestrichelte Diagonalen) in der Ansicht dargestellt. Die Spitze des Dreiecks zeigt auf die Bandseite (Drehachse).\nDie 5 Flügel:\n- Drehflügel: senkrechte Drehachse seitlich, zwei Diagonalen treffen sich an der seitlichen Bandseite (Spitze seitlich).\n- Dreh-Kippflügel: Kombination, Symbol für Drehen (Spitze seitlich) und Kippen (Spitze unten) übereinandergelegt.\n- Schiebeflügel: Pfeil parallel zur Fassade, der Flügel wird horizontal verschoben, keine Diagonalen.\n- Klappflügel: waagrechte Drehachse oben, Flügel klappt unten nach außen, Diagonalen mit Spitze oben.\n- Kippflügel: waagrechte Drehachse unten, Flügel kippt oben nach innen, Diagonalen mit Spitze unten.\nBeschriften Sie jeden Flügel und ergänzen Sie die Brüstung darunter.",
  "source": "Baukonstruktion · Verglaste Flächen · Frage 29",
  "sketch": true
 },
 {
  "id": "bk030",
  "path": "baukonstruktion",
  "category": "Verglaste Flächen",
  "question": "Skizzieren Sie zwei Einbauarten für den Anschluss eines Fensters in einer Laibung und benennen Sie deren Vor- und Nachteile.",
  "answer": "Gezeigt werden zwei horizontale Schnitte durch die Laibung einer Außenwand (Mauerwerk, Dämmung, Putz) mit eingesetztem Blendrahmen, Dichtungen und RAL-Anschluss.\n1. Einbau außenbündig (Fenster in der äußeren Wandebene):\n- Vorteil: tiefe innenliegende Fensterbank, mehr Lichteinfall, einfache Befestigung in der tragenden Schale.\n- Nachteil: Wärmebrücke am Rahmen, Rahmen liegt außerhalb der Dämmebene, höhere Schlagregenbelastung.\n2. Einbau in der Dämmebene (Fenster mittig bzw. mit der Dämmung bündig, z. B. auf Konsolen vorgesetzt):\n- Vorteil: Rahmen liegt in der Dämmschicht, geringere Wärmebrücke, optimaler U-Wert des Anschlusses.\n- Nachteil: aufwendigere Befestigung über Konsolen/Anker, sorgfältige Abdichtung nötig.\nIn beiden Fällen gilt die RAL-Montage mit drei Ebenen: innen luftdicht (Dampfsperre), Mitte gedämmt, außen schlagregendicht und diffusionsoffen.",
  "source": "Baukonstruktion · Verglaste Flächen · Frage 30",
  "sketch": true
 },
 {
  "id": "bk031",
  "path": "baukonstruktion",
  "category": "Verglaste Flächen",
  "question": "Was ist ein Isolierglasfenster, ein Kastenfenster und ein Verbundfenster? Skizzieren Sie die Systeme.",
  "answer": "Drei Systeme zur Verbesserung des Wärme- und Schallschutzes, je im horizontalen Schnitt skizziert.\n- Isolierglasfenster: ein Flügel mit Mehrscheiben-Isolierglas, zwei oder drei Scheiben mit luft- oder gasgefülltem Scheibenzwischenraum (Argon) und Randverbund (Abstandhalter mit Trockenmittel). Heutiger Standard, kompakt, hoher Dämmwert durch Beschichtung (Low-E).\n- Kastenfenster: zwei voneinander getrennte Fensterebenen (innen und außen) mit jeweils eigenem Flügel, dazwischen ein größerer Luftzwischenraum (Kasten) von mehreren Zentimetern. Historisch verbreitet, sehr guter Schallschutz, getrennt zu öffnen.\n- Verbundfenster: zwei Scheiben in zwei Flügelrahmen, die fest miteinander verbunden sind und gemeinsam als ein Flügel bewegt werden. Schmaler Zwischenraum, zum Reinigen aufklappbar.\nIn den Skizzen Glasscheiben, Rahmenprofile und Zwischenräume klar unterscheiden.",
  "source": "Baukonstruktion · Verglaste Flächen · Frage 31",
  "sketch": true
 },
 {
  "id": "bk032",
  "path": "baukonstruktion",
  "category": "Verglaste Flächen",
  "question": "Skizzieren Sie eine Bandfassade und eine Lochfassade.",
  "answer": "Zwei schematische Fassadenansichten im Vergleich.\n- Lochfassade: eine geschlossene Wandfläche, in die einzelne stehende Fensteröffnungen (Löcher) gesetzt sind. Der Wandanteil überwiegt, die Öffnungen sind ringsum von Mauerwerk umgeben. Typisch für den Massiv- und Mauerwerksbau, da die Wand tragend ist.\n- Bandfassade: liegende, durchgehende Fensterbänder, die geschossweise horizontal über die ganze Fassadenbreite laufen und nur durch Brüstungsbänder getrennt sind. Setzt voraus, dass die Wand nicht tragend ist, also Skelettbau mit zurückgesetzten Stützen oder vorgehängter Fassade.\nIn der Skizze die durchlaufenden horizontalen Bänder gegen die einzeln stehenden Löcher klar absetzen und die Brüstungs- und Sturzbereiche andeuten.",
  "source": "Baukonstruktion · Verglaste Flächen · Frage 32",
  "sketch": true
 },
 {
  "id": "bk033",
  "path": "baukonstruktion",
  "category": "Verglaste Flächen",
  "question": "Welche Positionen der Fassade in Bezug auf die Tragstruktur eines Skelettbaus kennen Sie? Erläutern Sie die Konsequenzen für die Konstruktion.",
  "answer": "Im Skelettbau kann die nichttragende Fassade in drei Positionen zur Stütze liegen:\n- Vor der Stütze (vorgehängte Fassade): die Fassade läuft als durchgehende Ebene vor der Tragstruktur entlang. Die Stütze liegt innen, ist thermisch eingepackt, es entsteht keine Stützen-Wärmebrücke. Ermöglicht durchgehende Bandfassaden und Vorhangfassaden, freie Fassadengestaltung.\n- Zwischen den Stützen (Ausfachung): die Fassade wird in die Felder zwischen den Stützen gesetzt. Die Stützen bleiben sichtbar und treten als Wärmebrücke nach außen, das Tragraster gliedert die Fassade.\n- Hinter der Stütze: die Stütze steht vor der Gebäudehülle (z. B. außenliegende Stützen). Die Stütze ist witterungsbelastet und muss thermisch entkoppelt sein, dafür wird der Innenraum frei von Stützenvorsprüngen.\nDie Position bestimmt also Wärmebrücken, Möglichkeit durchlaufender Verglasung und die gestalterische Lesbarkeit des Tragwerks.",
  "source": "Baukonstruktion · Verglaste Flächen · Frage 33",
  "sketch": false
 },
 {
  "id": "bk034",
  "path": "baukonstruktion",
  "category": "Verglaste Flächen",
  "question": "Welche Aufgaben hat die Sekundärstruktur nichttragender Fassaden zu erfüllen?",
  "answer": "Die Sekundärstruktur ist das Tragsystem der Fassade selbst, das keine Gebäudelasten, aber die Fassadenlasten aufnimmt und an die Primärstruktur (Geschossdecken, Stützen) weiterleitet. Ihre Aufgaben:\n- Aufnahme der Eigenlast der Fassade (Glas, Rahmen, Paneele) und Abtrag an die Tragstruktur.\n- Aufnahme der Windlasten (Druck und Sog) und Weiterleitung an die Decken.\n- Halterung und Lagerung der Ausfachungselemente (Verglasung, Brüstungspaneele).\n- Aufnahme von Bewegungen: Wärmedehnung, Bauteilbewegungen und Geschossverschiebungen müssen zwangsfrei aufgenommen werden.\n- Sicherstellung der Bauphysik im Verbund mit den Füllelementen: Wärme-, Schall-, Feuchte- und Brandschutz, Luft- und Schlagregendichtheit.\nSie ist also reine Fassadenkonstruktion, nicht Teil des Gebäudetragwerks.",
  "source": "Baukonstruktion · Verglaste Flächen · Frage 34",
  "sketch": false
 },
 {
  "id": "bk035",
  "path": "baukonstruktion",
  "category": "Verglaste Flächen",
  "question": "Nennen Sie 3 Tragsysteme nichttragender Fassadenkonstruktionen und erläutern Sie deren Lastabtragung.",
  "answer": "Drei Tragsysteme nichttragender Fassaden:\n- Pfosten-Riegel-Fassade: ein vor Ort montiertes Raster aus senkrechten Pfosten und waagrechten Riegeln. Die Eigenlast wird über die durchlaufenden Pfosten nach unten an die Decken abgetragen, die Windlasten nehmen Pfosten und Riegel auf und leiten sie an die Geschossdecken weiter.\n- Elementfassade: geschosshohe, im Werk vorgefertigte Rahmenelemente, die an den Decken befestigt werden. Jedes Element trägt seine Eigenlast direkt an der jeweiligen Geschossdecke ab; die Windlast geht je Element ebenfalls an die Decken. Die Lastabtragung erfolgt also geschossweise und punktuell.\n- Vorhangfassade (vorgehängte Bekleidung, z. B. hinterlüftete Fassade oder Structural Glazing): die Bekleidung hängt über Konsolen und eine Unterkonstruktion an der Tragstruktur. Eigenlast und Windlast werden über punktuelle Verankerungen an die tragende Wand oder die Decken abgetragen.\nGemeinsam ist: kein Gebäudelastabtrag, nur Eigenlast und Wind an die Primärstruktur.",
  "source": "Baukonstruktion · Verglaste Flächen · Frage 35",
  "sketch": false
 },
 {
  "id": "bk036",
  "path": "baukonstruktion",
  "category": "Verglaste Flächen",
  "question": "Skizzieren Sie eine Pfosten-, eine Riegel- und eine Pfosten-Riegel-Fassade und erläutern Sie die Unterschiede.",
  "answer": "Drei Fassadenansichten mit der jeweiligen Profillage.\n- Pfostenfassade: nur durchlaufende senkrechte Profile (Pfosten) sind ablesbar, sie betonen die Vertikale. Die Eigenlast trägt über die Pfosten nach unten ab, dazwischen gespannte Ausfachung. Wirkt strebend, schlanke vertikale Gliederung.\n- Riegelfassade: nur durchlaufende waagrechte Profile (Riegel) treten hervor, sie betonen die Horizontale und verstärken den Eindruck liegender Bänder. Lastabtrag der Riegel seitlich an Stützen oder Wandscheiben.\n- Pfosten-Riegel-Fassade: orthogonales Netz aus Pfosten und Riegeln, beide Richtungen sichtbar, Standardsystem. Pfosten tragen die Eigenlast nach unten, Riegel gliedern und nehmen zusammen mit den Pfosten Windlasten auf. Die Ausfachungen (Glas, Paneele) sitzen in den Feldern.\nIn den Skizzen die jeweils dominierende Profilrichtung deutlich machen.",
  "source": "Baukonstruktion · Verglaste Flächen · Frage 36",
  "sketch": true
 },
 {
  "id": "bk037",
  "path": "baukonstruktion",
  "category": "Verglaste Flächen",
  "question": "Skizzieren Sie eine Elementfassade und eine Pfosten-Riegel-Fassade und erläutern Sie die Unterschiede.",
  "answer": "Zwei Fassaden im Vergleich, je Ansicht mit angedeutetem Horizontalschnitt der Stoßfuge.\n- Pfosten-Riegel-Fassade: aus einzelnen Profilen (Pfosten, Riegel) und Gläsern, die Stab für Stab auf der Baustelle montiert werden. Vorteil: flexibel, anpassbar, geringe Vorfertigung. Nachteil: hoher Montageaufwand am Bau, Gerüst nötig, witterungsabhängig.\n- Elementfassade: geschosshohe, raumbreite Rahmenelemente werden komplett im Werk gefertigt (Glas und Paneel bereits eingebaut) und am Bau nur noch an den Decken eingehängt und gestoßen. Die Elementstöße bilden die Fugen. Vorteil: hohe Vorfertigung, schnelle, witterungsunabhängige Montage, gleichbleibende Qualität, kein Außengerüst. Nachteil: höhere Planungs- und Werkstattkosten, geringere nachträgliche Flexibilität, Transportgrößen.\nKernunterschied: vor Ort gefügtes Stabsystem gegen werkseitig vorgefertigte Großelemente.",
  "source": "Baukonstruktion · Verglaste Flächen · Frage 37",
  "sketch": true
 },
 {
  "id": "bk038",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Welche Aufgabe haben Fundamente?",
  "answer": "Fundamente bilden den Übergang vom Bauwerk zum Baugrund. Ihre Aufgaben:\n- Sie nehmen die Lasten des Gebäudes auf (Eigenlast, Nutzlast, Schnee, Wind) und leiten sie sicher in den Baugrund ab.\n- Sie verteilen die konzentrierten Lasten aus Stützen und Wänden auf eine größere Aufstandsfläche, sodass die zulässige Bodenpressung des Baugrunds nicht überschritten wird.\n- Sie sorgen für eine möglichst gleichmäßige Lastverteilung, um schädliche und ungleichmäßige Setzungen zu vermeiden.\n- Sie binden frostfrei in den Boden ein, sodass Frosthebungen das Bauwerk nicht beschädigen.\nDamit verbinden Fundamente Tragwerk und Untergrund und sichern die Standfestigkeit.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 38",
  "sketch": false
 },
 {
  "id": "bk039",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Nennen Sie 3 verschiedene Bodenarten und bewerten Sie diese qualitativ als Baugrund.",
  "answer": "Man unterscheidet grob nichtbindige, bindige und felsige Böden.\n- Kies und Sand (nichtbindig, grobkörnig): gut tragfähig, gut wasserdurchlässig, setzungsarm und sofort belastbar. Sehr guter Baugrund. Nachteil: ohne Verbau wenig standfeste Böschungen.\n- Ton und Schluff (bindig, feinkörnig): tragen Wasser schlecht ab, quellen und schrumpfen mit dem Wassergehalt, neigen zu Setzungen und sind frostempfindlich. Eingeschränkt geeigneter, problematischer Baugrund, Tragfähigkeit stark vom Wassergehalt abhängig (weich bis fest).\n- Fels (z. B. Granit, Kalkstein): sehr hohe Tragfähigkeit, praktisch setzungsfrei. Bester Baugrund, aber teurer Aushub (Sprengen, Meißeln).\nFaustregel: nichtbindige grobkörnige und felsige Böden sind gute, bindige feinkörnige Böden eher schwierige Baugründe.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 39",
  "sketch": false
 },
 {
  "id": "bk040",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Wie tief darf eine Baugrube ohne Böschung und ohne Verbau bei steifem Boden maximal sein? Skizzieren Sie einen Querschnitt.",
  "answer": "Bei mindestens steifen bindigen oder fest gelagerten nichtbindigen Böden darf eine Baugrubenwand nach DIN 4124 ohne Böschung und ohne Verbau bis zu einer Tiefe von 1,25 m senkrecht stehen. Voraussetzung: standfester Boden, kein Wasserandrang, keine störenden Lasten oder Erschütterungen am oberen Rand und ein lastfreier Schutzstreifen entlang der Kante.\nDie Skizze zeigt einen Querschnitt: das anstehende Gelände, eine senkrecht abgestochene Grubenwand mit eingetragenem Maß 1,25 m von Geländeoberkante bis Grubensohle, dazu am oberen Rand der lastfreie Streifen (mind. 0,60 m). Für größere Tiefen ist zu böschen oder zu verbauen.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 40",
  "sketch": true
 },
 {
  "id": "bk041",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Skizzieren Sie eine 3 m tiefe Baugrube a) für nicht bindigen oder weichen bindigen Boden, b) für steifen oder halbfesten bindigen Boden, c) für Fels.",
  "answer": "Drei Querschnitte einer jeweils 3 m tiefen Baugrube, der Böschungswinkel richtet sich nach der Bodenart (Regelböschungswinkel nach DIN 4124 ohne rechnerischen Nachweis).\na) Nichtbindiger oder weicher bindiger Boden: flache Böschung mit rund 45 Grad. Wegen des geringen Winkels ist viel Aushub und Platz nötig, die Böschung greift weit aus.\nb) Steifer oder halbfester bindiger Boden: steilere Böschung mit rund 60 Grad, weniger Platzbedarf.\nc) Fels: nahezu senkrechte Böschung mit rund 80 Grad, sehr geringer Platzbedarf.\nIn jeder Skizze die Grubentiefe 3 m, die Geländeoberkante, die Sohle und den jeweiligen Böschungswinkel eintragen. Bei zu wenig Platz wäre statt Böschung ein Verbau einzusetzen.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 41",
  "sketch": true
 },
 {
  "id": "bk042",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Was ist eine Berme und wann braucht man sie? Skizzieren Sie eine Berme für eine 6 m tiefe Baugrube.",
  "answer": "Eine Berme ist ein waagrechter Absatz (eine Stufe) innerhalb einer Böschung, der die durchgehende Böschung in zwei oder mehr Abschnitte gliedert. Man braucht sie bei tiefen Baugruben (über etwa 5 m), um die Standsicherheit der Böschung zu erhöhen, abrutschendes Material aufzufangen, einen Arbeits- und Wartungsweg zu schaffen und Oberflächenwasser zu fassen.\nDie Skizze zeigt eine 6 m tiefe Baugrube im Querschnitt: zwei übereinanderliegende geböschte Abschnitte (z. B. je rund 3 m hoch) mit dem jeweiligen Böschungswinkel, dazwischen ein horizontaler Absatz (Berme) von etwa 1,0 bis 1,5 m Breite. Eintragen sind die Gesamttiefe 6 m, die Bermenbreite und die Sohle.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 42",
  "sketch": true
 },
 {
  "id": "bk043",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Was ist ein „Arbeitsraum\" und wie breit muss er sein? Skizzieren Sie je eine Baugrube mit und ohne Verbau.",
  "answer": "Der Arbeitsraum ist der freie Streifen zwischen der Außenkante des Bauwerks (z. B. Kelleraußenwand) und der Böschung oder dem Verbau. Er wird benötigt, um die Wand außen bearbeiten zu können: Schalung, Abdichtung, Dämmung, Drainage und das spätere Verfüllen. Nach DIN 4124 muss der Arbeitsraum bei geböschten Baugruben mindestens 0,50 m lichte Breite haben, bei verbauten Baugruben mindestens 0,60 m (gemessen ab dem äußersten vorstehenden Bauteil bis zur Luftseite des Verbaus).\nZwei Querschnitte:\n- Baugrube ohne Verbau: geböschte Grubenwand, davor der mind. 0,50 m breite Arbeitsraum, dann die Kelleraußenwand auf dem Fundament.\n- Baugrube mit Verbau: senkrechte Verbauwand (z. B. Trägerbohlwand oder Spundwand), davor der mind. 0,60 m breite Arbeitsraum, dann die Außenwand.\nIn beiden den Arbeitsraum bemaßen (0,50 m geböscht bzw. 0,60 m verbaut).",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 43",
  "sketch": true
 },
 {
  "id": "bk044",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Warum müssen Gebäude unterschiedlich tief gegründet werden? Benennen Sie die 2 grundsätzlichen Gründungsarten.",
  "answer": "Die Gründungstiefe hängt vom Baugrund und vom Bauwerk ab: von der Tragfähigkeit und Lage der tragfähigen Bodenschicht, von der Höhe und Verteilung der Lasten, von der Frosttiefe (frostfreie Gründung) und vom Grundwasserstand. Liegt eine tragfähige Schicht erst tief unten oder sind die Lasten sehr groß, muss tiefer gegründet werden.\nMan unterscheidet zwei grundsätzliche Gründungsarten:\n- Flachgründung: die Lasten werden in geringer Tiefe flächig über Fundamente in den tragfähigen Baugrund nahe der Oberfläche eingeleitet (Einzel-, Streifen-, Plattenfundament).\n- Tiefgründung: liegt der tragfähige Boden tief, werden die Lasten über Pfähle (Bohr-, Rammpfähle) oder Brunnen in tiefere tragfähige Schichten abgetragen, über Spitzendruck und Mantelreibung.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 44",
  "sketch": false
 },
 {
  "id": "bk045",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Welche Arten einer Flachgründung kennen Sie? Bei welchen Gebäudetypologien werden sie eingesetzt?",
  "answer": "Flachgründungen leiten die Lasten oberflächennah und flächig in den Baugrund. Drei Arten:\n- Einzelfundament: ein Block (Köcher- oder Blockfundament) unter einer einzelnen Stütze, oft quadratisch. Eingesetzt im Skelettbau, bei Hallen und punktförmig abtragenden Tragwerken, wenn die Lasten konzentriert über Stützen kommen.\n- Streifenfundament: ein durchlaufender Fundamentstreifen unter tragenden Wänden. Eingesetzt im Mauerwerks- und Massivbau (Wohnhäuser, Wandbauten), wo die Last linear über Wände eingeleitet wird.\n- Plattenfundament (Bodenplatte als Fundamentplatte, Gründungsplatte): eine durchgehende, oft bewehrte Platte unter dem gesamten Gebäude. Eingesetzt bei schlechtem oder ungleichmäßigem Baugrund, hohen Lasten, hohem Grundwasser (z. B. weiße Wanne) und bei mehrgeschossigen Bauten, da sie die Last gleichmäßig verteilt und Setzungsunterschiede ausgleicht.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 45",
  "sketch": false
 },
 {
  "id": "bk046",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Was können Sie über die Mindesthöhe eines Fundaments aussagen? (Frostfreie Gründung)",
  "answer": "Ein Fundament muss frostfrei gegründet sein, das heißt, seine Unterkante (Gründungssohle) muss unterhalb der Frosttiefe liegen. Sonst kann gefrierendes Wasser im Boden den Untergrund anheben (Frosthebung) und beim Auftauen setzen, was das Gebäude beschädigt. In Deutschland liegt die erforderliche Gründungstiefe deshalb bei mindestens 0,80 m unter Geländeoberkante, in kälteren oder höher gelegenen Regionen bis etwa 1,50 m (Frosttiefe). Die nötige Höhe des Fundamentkörpers ergibt sich daraus zusammen mit der statisch erforderlichen Höhe und der Lastausbreitung. Bei Außenfundamenten ist die Frosttiefe maßgebend, bei innenliegenden Fundamenten beheizter Gebäude ist die Anforderung geringer.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 46",
  "sketch": false
 },
 {
  "id": "bk047",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Skizzieren Sie eine Bodenplatte und ein Streifenfundament. Was ist eine „Sauberkeitsschicht\" und welche Aufgabe hat sie?",
  "answer": "Die Skizze zeigt im Schnitt eine Stahlbeton-Bodenplatte und darunter, unter einer tragenden Wand, ein verbreitertes Streifenfundament. Der Aufbau von unten: gewachsener Baugrund, kapillarbrechende Schotterschicht, Sauberkeitsschicht, Bodenplatte bzw. Fundament aus Stahlbeton, darauf die aufgehende Wand. Maße und Bewehrung andeuten.\nDie Sauberkeitsschicht ist eine dünne, unbewehrte Magerbetonschicht (rund 5 bis 10 cm) auf dem Baugrund unter dem Fundament. Ihre Aufgaben: sie schafft eine ebene, saubere und tragfähige Arbeitsfläche, verhindert das Vermischen des Frischbetons mit dem Erdreich, sichert die korrekte Lage und Betondeckung der Bewehrung und gleicht Unebenheiten der Aushubsohle aus. Sie ist nicht tragend.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 47",
  "sketch": true
 },
 {
  "id": "bk048",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Was ist die Aufgabe einer „kapillarbrechenden Schicht\"? Welche Aufgabe hat die darüber liegende Folie?",
  "answer": "Die kapillarbrechende Schicht ist eine Lage aus grobem, gewaschenem Material ohne Feinanteile (z. B. Kies oder Schotter 16/32) unter der Bodenplatte. Wegen der groben Porenräume kann Wasser darin nicht kapillar aufsteigen. Sie unterbricht damit den kapillaren Wasseraufstieg aus dem Boden und hält Feuchte von der Bodenplatte fern; zugleich wirkt sie als Drän- und Ausgleichsschicht.\nDie darüberliegende Folie (PE-Folie, Trennlage) hat zwei Aufgaben: Sie wirkt als Trennlage, sodass der Frischbeton beim Einbringen nicht in die grobe Kiesschicht einsickert und kein Wasser (Zementleim) verloren geht. Zugleich dient sie als zusätzliche Feuchtesperre und ermöglicht freie Bewegung der Platte gegenüber dem Untergrund. Sie ersetzt jedoch nicht die eigentliche Bauwerksabdichtung.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 48",
  "sketch": false
 },
 {
  "id": "bk049",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "In welcher Form und Höhe wird aufgehendes Mauerwerk vor aufsteigender Feuchtigkeit geschützt? Welche Beanspruchung besteht zudem im Sockelbereich?",
  "answer": "Aufgehendes Mauerwerk wird durch eine waagrechte Abdichtung (Horizontalsperre, Querschnittsabdichtung) gegen aufsteigende Feuchtigkeit geschützt. Sie wird in die Lagerfuge des Mauerwerks eingelegt, meist als Bitumen- oder Kunststoffbahn, und sollte aus mindestens zwei Lagen bzw. überlappend ausgeführt werden. Die Sperre liegt knapp über der Bodenplatte bzw. dem Geländeniveau und ist mit der waagrechten Abdichtung der Bodenplatte und der Außenabdichtung zu verbinden.\nIm Sockelbereich (Übergang Gelände zu Wand) ist die Abdichtung hochzuführen, in der Regel etwa 30 cm über Geländeoberkante. Hier besteht eine zusätzliche Beanspruchung durch Spritzwasser, das vom Boden hochspritzt, durch Schlagregen, Schnee und mechanische Belastung. Deshalb wird der Sockel besonders geschützt (Sockelabdichtung, Sockelputz, ggf. Perimeterdämmung).",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 49",
  "sketch": false
 },
 {
  "id": "bk050",
  "path": "baukonstruktion",
  "category": "Fundament und Bodenplatte",
  "question": "Skizzieren Sie den Fußpunkt einer Mauerwerkswand auf einer Stb.-Bodenplatte mit Streifenfundament und stellen Sie die für die Dichtigkeit nötigen Bauteilschichten dar.",
  "answer": "Die Skizze zeigt einen vertikalen Schnitt durch den Wandfußpunkt eines nicht unterkellerten Gebäudes. Aufbau von unten nach oben und von außen nach innen:\n- gewachsener Baugrund, darunter das verbreiterte Stahlbeton-Streifenfundament, frostfrei (Unterkante mind. 0,80 m unter Gelände).\n- kapillarbrechende Kiesschicht und Sauberkeitsschicht unter der Platte.\n- Stahlbeton-Bodenplatte mit darauf liegender Abdichtung der Bodenfläche und Trennlage (PE-Folie unter der Platte).\n- darüber Dämmung und Estrich des Fußbodenaufbaus (OKFF).\n- auf der Bodenplatte das aufgehende Mauerwerk mit waagrechter Horizontalsperre (Querschnittsabdichtung) in der Lagerfuge, angeschlossen an die Bodenplattenabdichtung.\n- außen die Sockelabdichtung, mindestens rund 30 cm über Geländeoberkante hochgeführt, gegen Spritzwasser, dazu Perimeterdämmung und Geländeanschluss.\nWichtig ist der lückenlose Verbund von Horizontalsperre, Bodenabdichtung und Sockelabdichtung.",
  "source": "Baukonstruktion · Fundament und Bodenplatte · Frage 50",
  "sketch": true
 },
 {
  "id": "bk051",
  "path": "baukonstruktion",
  "category": "Decken (1. Sem.)",
  "question": "Skizzieren Sie 3 hinsichtlich des Tragverhaltens unterschiedliche Deckensysteme und erläutern Sie die für Deckenöffnungen relevanten Unterschiede.",
  "answer": "Drei Deckensysteme nach Tragverhalten, je als Grundriss mit eingetragener Spannrichtung:\n- Einachsig spannende Decke: trägt nur in eine Richtung (über zwei gegenüberliegende Auflager). Pfeile zeigen die Spannrichtung. Für Deckenöffnungen gilt: Öffnungen in Spannrichtung sind unkritisch, quer dazu durchtrennen sie die tragenden Bewehrungsstäbe, hier sind Auswechslungen (Wechsel) nötig.\n- Zweiachsig spannende Decke: trägt in zwei Richtungen (Auflager auf vier Seiten), Pfeile in beide Richtungen. Öffnungen stören beide Tragrichtungen, größere Öffnungen erfordern umlaufende Verstärkung der Bewehrung.\n- Punktgestützte Decke (Flachdecke): liegt auf einzelnen Stützen, trägt biaxial mit Konzentration über den Stützen. Öffnungen müssen Abstand zu den Stützen halten, da dort die Durchstanzgefahr und die höchste Beanspruchung liegen.\nKern: Lage und Größe einer Öffnung hängen davon ab, wie viele Tragrichtungen sie durchtrennt und ob Stützenbereiche betroffen sind.",
  "source": "Baukonstruktion · Decken (1. Sem.) · Frage 51",
  "sketch": true
 },
 {
  "id": "bk052",
  "path": "baukonstruktion",
  "category": "Decken (1. Sem.)",
  "question": "Welche Arten der Herstellung von Betondecken kennen Sie?",
  "answer": "Nach dem Grad der Vorfertigung unterscheidet man drei Herstellungsarten:\n- Ortbetondecke: die Decke wird vollständig auf der Baustelle hergestellt. Man stellt eine Schalung, verlegt die Bewehrung und betoniert vor Ort. Vorteil: fugenlos, monolithisch, frei formbar. Nachteil: hoher Schalungs- und Zeitaufwand, Aushärtezeit.\n- Halbfertigteildecke (Filigran-/Elementdecke): vorgefertigte dünne Stahlbetonplatten mit Gitterträgern dienen als verlorene Schalung und untere Bewehrung; vor Ort wird die obere Bewehrung verlegt und mit Ortbeton ergänzt (Ortbetonergänzung). Verbindet Vorfertigung mit monolithischem Verbund.\n- Fertigteildecke (Vollfertigteil): die Decke wird komplett im Werk gefertigt und am Bau nur noch montiert, z. B. Hohldielen oder Spannbeton-Fertigplatten. Vorteil: sehr schnelle, witterungsunabhängige Montage, hohe Qualität, große Spannweiten. Nachteil: Fugen, Transport und Kranbedarf.",
  "source": "Baukonstruktion · Decken (1. Sem.) · Frage 52",
  "sketch": false
 },
 {
  "id": "bk053",
  "path": "baukonstruktion",
  "category": "Decken (1. Sem.)",
  "question": "Was versteht man unter einer „Filigranplatte\" und was ist ihr Vorteil? Skizzieren Sie das Auflager einer Filigrandecke auf einem Fertigteil-Unterzug.",
  "answer": "Eine Filigranplatte (Elementplatte) ist eine im Werk vorgefertigte, dünne Stahlbetonplatte (etwa 5 bis 7 cm) mit eingebauter unterer Bewehrung und aufgeschweißten Gitterträgern. Sie wird auf der Baustelle verlegt, dient als verlorene Schalung und wird mit Ortbeton zur fertigen Deckendicke ergänzt; die Gitterträger sichern den Schubverbund zwischen Fertigteil und Ortbeton.\nVorteile: keine bzw. stark reduzierte Schalung, glatte, sofort nutzbare Deckenuntersicht, schnellere und wirtschaftlichere Herstellung als reine Ortbetondecken bei zugleich monolithischem Verbund.\nDie Skizze zeigt im Schnitt den Fertigteil-Unterzug (Balken), darauf die aufgelagerte Filigranplatte mit Mindestauflagertiefe, die durchlaufenden Gitterträger und Anschlussbewehrung sowie die darüber liegende Ortbetonergänzung, die Platte und Unterzug kraftschlüssig verbindet.",
  "source": "Baukonstruktion · Decken (1. Sem.) · Frage 53",
  "sketch": true
 },
 {
  "id": "bk054",
  "path": "baukonstruktion",
  "category": "Decken (1. Sem.)",
  "question": "Was versteht man unter einem „Plattenbalken\"? Erläutern Sie dessen konstruktive Eigenschaften.",
  "answer": "Ein Plattenbalken ist ein Stahlbetonträger, bei dem die Deckenplatte und der darunterliegende Balken (Unterzug) monolithisch verbunden sind und statisch zusammenwirken. Im Querschnitt ergibt sich eine T-Form: die Platte bildet den oberen Druckgurt, der Steg (Balken) trägt die Schub- und Zugkräfte.\nKonstruktive Eigenschaften:\n- Die mitwirkende Plattenbreite wird als Druckzone genutzt, dadurch ist der Querschnitt sehr materialsparend und für große Spannweiten geeignet.\n- Im Feld liegt die Druckzone oben in der Platte, die Zugbewehrung unten im Steg. Über Zwischenauflagern kehrt sich das um (Zug oben), daher dort obere Bewehrung.\n- Der schmale Steg spart Beton und Eigengewicht gegenüber einem Rechteckbalken gleicher Tragfähigkeit.\n- Nachteil ist die nach unten vorstehende Balkenhöhe, die die lichte Raumhöhe einschränkt und die Untersicht gliedert.",
  "source": "Baukonstruktion · Decken (1. Sem.) · Frage 54",
  "sketch": false
 },
 {
  "id": "bk055",
  "path": "baukonstruktion",
  "category": "Decken (1. Sem.)",
  "question": "Skizzieren Sie eine Stahlbetonstütze mit Flachdecke und erläutern Sie Vor- und Nachteile. Wie wird die Decke hergestellt?",
  "answer": "Die Skizze zeigt eine punktförmig auf Stahlbetonstützen gelagerte Flachdecke ohne Unterzüge: die Platte läuft eben durch, die Stütze stößt direkt gegen die Deckenunterseite, im Stützenbereich ist die Durchstanzbewehrung (oder ein Stützenkopf/Verstärkung) angedeutet.\nVorteile: glatte, durchlaufende Deckenuntersicht ohne vorstehende Balken, dadurch geringe Geschosshöhe, freie Leitungsführung, freie Grundrissgestaltung und einfache Schalung.\nNachteile: hohe Beanspruchung über den Stützen mit Gefahr des Durchstanzens, daher aufwendige Durchstanzbewehrung; begrenzte wirtschaftliche Spannweiten; größere Plattendicke und höheres Eigengewicht als bei Plattenbalkendecken.\nHerstellung: in der Regel als Ortbetondecke, also Schalung stellen, Bewehrung (Feld-, Stütz- und Durchstanzbewehrung) verlegen und vor Ort betonieren; alternativ als Halbfertigteildecke mit Ortbetonergänzung.",
  "source": "Baukonstruktion · Decken (1. Sem.) · Frage 55",
  "sketch": true
 },
 {
  "id": "bk056",
  "path": "baukonstruktion",
  "category": "Decken (1. Sem.)",
  "question": "Was versteht man unter einer Hohlplatte (Hohldiele)? Erläutern Sie Vor- und Nachteile.",
  "answer": "Eine Hohlplatte (Hohldiele, Spannbeton-Hohldiele) ist ein vorgefertigtes Deckenelement aus (meist vorgespanntem) Stahlbeton mit durchlaufenden Längshohlräumen. Die Hohlräume reduzieren das Eigengewicht, ohne die Tragfähigkeit wesentlich zu mindern, da Material dort entfällt, wo es statisch kaum beansprucht ist.\nVorteile: geringes Eigengewicht bei großer Spannweite (deutlich über die einer Vollplatte), hoher Vorfertigungsgrad und schnelle, witterungsunabhängige Montage, sofort begehbar, glatte Untersicht, materialsparend.\nNachteile: einachsig spannend, also nur in eine Richtung tragend; Öffnungen und nachträgliche Durchbrüche sind nur eingeschränkt möglich; Fugen zwischen den Dielen müssen verpresst werden; Transport- und Kranbedarf wegen Gewicht und Länge; geringere Flexibilität bei unregelmäßigen Grundrissen.",
  "source": "Baukonstruktion · Decken (1. Sem.) · Frage 56",
  "sketch": false
 },
 {
  "id": "bk057",
  "path": "baukonstruktion",
  "category": "Decken (1. Sem.)",
  "question": "Was ist beim Anschluss einer Stahlbetondecke an eine einschalige Außenwand zu beachten? Skizzieren Sie den Deckenrand.",
  "answer": "Die durchlaufende Stahlbetondecke bildet am Auflager auf der einschaligen (monolithischen) Außenwand eine Wärmebrücke, weil der gut leitende Beton bis an die Außenseite reicht. Zu beachten ist daher die thermische Trennung und der Schutz vor Wärmeverlust und Tauwasser.\nDie Skizze zeigt im Vertikalschnitt den Deckenrand: die Außenwand, das Deckenauflager und davor eine Randdämmung (Deckenrandschalung mit Dämmstreifen), die den Stirnrand der Decke nach außen abdeckt, sodass die Dämmebene möglichst durchläuft. Ergänzend ist außen der Putzaufbau dargestellt.\nKonstruktive Maßnahmen: außenliegender Dämmstreifen vor der Deckenstirn, möglichst durchlaufende Dämmung der Außenwand, bei auskragenden Bauteilen (Balkon) ein tragendes Wärmedämmelement (Iso-Korb) zur thermischen Entkopplung. Außerdem Auflagertiefe, Lastabtrag und Ringanker beachten.",
  "source": "Baukonstruktion · Decken (1. Sem.) · Frage 57",
  "sketch": true
 },
 {
  "id": "bk058",
  "path": "baukonstruktion",
  "category": "Decken (1. Sem.)",
  "question": "Was versteht man unter „thermischer Entkopplung\"? Skizzieren Sie ein Beispiel (schematisch).",
  "answer": "Thermische Entkopplung bedeutet, ein durchgehendes, gut wärmeleitendes Bauteil im Bereich der Gebäudehülle zu unterbrechen, sodass keine durchgehende Wärmebrücke vom Innen- zum Außenbereich entsteht. Das verhindert erhöhten Wärmeverlust und Tauwasser- bzw. Schimmelbildung am inneren Anschluss.\nKlassisches Beispiel ist der auskragende Balkon: Würde die Stahlbetondecke ungetrennt nach außen durchlaufen, leitete der Beton die Wärme ungehindert ab. Stattdessen setzt man ein tragendes Wärmedämmelement (Iso-Korb) zwischen Geschossdecke und Balkonplatte ein. Es enthält einen Dämmkörper, durch den nur die statisch nötige Bewehrung (Zugstäbe oben, Druck- und Querkraftelemente) hindurchgeführt wird.\nDie schematische Skizze zeigt im Schnitt die innen liegende Geschossdecke, den dazwischenliegenden Dämmkörper mit durchlaufender Dämmebene der Wand und die außen anschließende, thermisch getrennte Balkonplatte.",
  "source": "Baukonstruktion · Decken (1. Sem.) · Frage 58",
  "sketch": true
 },
 {
  "id": "bk059",
  "path": "baukonstruktion",
  "category": "Decken (1. Sem.)",
  "question": "Nennen Sie einige Vorteile einer Verbunddecke im Stahlbau.",
  "answer": "Eine Stahl-Verbunddecke besteht aus einem profilierten Trapezblech und einer darüber betonierten Stahlbetonschicht, die über Verbundmittel (z. B. Kopfbolzendübel) schubfest verbunden sind, sodass Stahl und Beton gemeinsam tragen. Der Beton übernimmt den Druck, das Stahlblech und die Träger den Zug.\nVorteile:\n- Das Trapezblech dient als verlorene Schalung, eine Untergerüstung entfällt weitgehend, dadurch schnelle und wirtschaftliche Montage.\n- Geringere Bauhöhe und geringeres Eigengewicht als eine reine Stahlbetondecke bei vergleichbarer Tragfähigkeit.\n- Der Verbund nutzt die Werkstoffe optimal (Beton auf Druck, Stahl auf Zug), große Spannweiten möglich.\n- Sofort begehbare Arbeitsebene während des Baus, gute Integration von Installationen.\n- Hoher Vorfertigungsgrad und kurze Bauzeiten, passend zur Stahlskelettbauweise.",
  "source": "Baukonstruktion · Decken (1. Sem.) · Frage 59",
  "sketch": false
 },
 {
  "id": "bk060",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Skizzieren Sie 4 unterschiedliche Formen geneigter Dächer.",
  "answer": "Vier geneigte Dachformen, jeweils im Querschnitt oder als perspektivisches Schema zu zeichnen:\n- Pultdach: eine geneigte Dachfläche, hohe Traufseite gegenüber niedriger Seite, nur ein First an der Oberkante.\n- Satteldach: zwei gegeneinander geneigte Flächen, die sich am First treffen, an den Giebelseiten senkrechte Wand (Giebel).\n- Walmdach: vier geneigte Flächen, auch die Giebelseiten sind als Walmfläche abgeschrägt, dadurch umlaufende Traufe und Grate an den Ecken.\n- Mansarddach: Satteldach mit Knick, unten steile, oben flach geneigte Fläche, gewinnt nutzbaren Dachraum.\nWeitere zeichenbare Formen sind Krüppelwalm (Walm nur im oberen Giebeldreieck) und Zeltdach (vier gleich geneigte Flächen über quadratischem Grundriss, die in einer Spitze zusammenlaufen). In jeder Skizze First, Traufe und Neigungsrichtung kennzeichnen.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 60",
  "sketch": true
 },
 {
  "id": "bk061",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Skizzieren Sie ein Satteldach und ein Walmdach und benennen Sie die einzelnen Dachteile.",
  "answer": "Beide Dächer perspektivisch zeichnen und folgende Teile beschriften:\n- First: oberste waagerechte Kante, an der zwei Dachflächen zusammenstoßen.\n- Traufe: untere waagerechte Kante der Dachfläche, hier sitzt die Dachrinne.\n- Ortgang: schräge seitliche Abschlusskante der Dachfläche am Giebel (nur beim Satteldach).\n- Grat: nach außen weisende geneigte Kante, an der zwei Walmflächen zusammentreffen (Walmdach, an den Ecken).\n- Kehle: nach innen einspringende Kante zwischen zwei Dachflächen, etwa bei Anbauten.\nDas Satteldach hat zwei Dachflächen, einen First, zwei Traufen und an den Giebeln je zwei Ortgänge. Das Walmdach hat vier Dachflächen, einen verkürzten First, eine umlaufende Traufe und vier Grate an den Gebäudeecken, jedoch keinen Ortgang und keine senkrechte Giebelwand.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 61",
  "sketch": true
 },
 {
  "id": "bk062",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Welche konstruktiven Elemente eines geneigten Daches kennen Sie?",
  "answer": "Tragende und schichtbildende Elemente eines geneigten Daches:\n- Sparren: geneigte Hölzer, die die Dachlast aufnehmen und in Fallrichtung verlaufen.\n- Pfetten: waagerechte Hölzer, die Sparren stützen, als Fußpfette (Traufe), Mittelpfette und Firstpfette.\n- Kehlbalken: waagerechtes Holz, das gegenüberliegende Sparren auf halber Höhe verbindet.\n- Stuhlsäulen (Stiele), Riegel und Streben: bilden den Dachstuhl und leiten Lasten auf tragende Innenwände oder Decken.\n- Deckenbalken bzw. Zerrbalken: nehmen beim Sparrendach den Horizontalschub auf (Zugband).\n- Konterlattung und Dachlattung: tragen die Eindeckung und schaffen die Hinterlüftung.\nDazu kommen die funktionalen Schichten Unterspannbahn, Wärmedämmung, Dampfbremse und die Dacheindeckung. Längs wird das Dach durch Windrispenband oder aussteifende Verschalung stabilisiert.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 62",
  "sketch": false
 },
 {
  "id": "bk063",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Skizzieren Sie ein Sparrendach und ein Pfettendach und beschreiben Sie die Unterschiede.",
  "answer": "Beide als Querschnitt durch das Dach zeichnen.\nSparrendach: Zwei gegenüberliegende Sparren und der Deckenbalken bilden ein steifes Dreieck. Die Sparren stützen sich oben gegenseitig am First, unten liegen sie auf der Fußpfette und sind über den Deckenbalken (Zugband) gekoppelt, der den Horizontalschub aufnimmt. Es gibt keine inneren Stützen und keine Firstpfette. Vorteil ist der stützenfreie Dachraum, der Nachteil ist die begrenzte Spannweite (etwa bis 7 bis 8 m je Sparrenpaar).\nPfettendach: Die Sparren liegen auf waagerechten Pfetten auf (Fuß-, Mittel- und Firstpfette), die ihrerseits über Stuhlsäulen auf Innenwänden oder Decken abgetragen werden. Die Sparren tragen wie Balken auf mehreren Auflagern, der Schub wird über die Pfetten und Stiele aufgenommen. Vorteil sind größere Spannweiten und freie Grundrisse mit Auflagern, Gauben und Öffnungen lassen sich leichter ausbilden. Nachteil ist der innere Auflager- und Stützenbedarf.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 63",
  "sketch": true
 },
 {
  "id": "bk064",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Skizzieren Sie einen Kehlbalkendachstuhl. Welche Aufgabe hat der Kehlbalken?",
  "answer": "Querschnitt zeichnen: ein Sparrenpaar wie beim Sparrendach, das auf etwa zwei Dritteln der Höhe durch einen waagerechten Kehlbalken verbunden ist. Unten liegen die Sparren auf der Fußpfette und sind über den Deckenbalken gekoppelt.\nDer Kehlbalken verbindet die beiden gegenüberliegenden Sparren auf halber bis oberer Höhe und wirkt als zusätzliche Verbindung. Er reduziert die freie Knick- und Biegelänge der Sparren, sodass diese schlanker bemessen werden können oder größere Spannweiten möglich sind. Bei aussteifenden Kehlbalken wirkt er als Druckstrebe, bei hängenden Systemen als Zugband. Dadurch lassen sich beim Sparrendach Spannweiten erreichen, die mit einem reinen Sparrenpaar nicht mehr machbar wären. Im Dachraum entsteht ein nutzbares Geschoss mit waagerechter Begrenzung in Höhe der Kehlbalken.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 64",
  "sketch": true
 },
 {
  "id": "bk065",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Welche Möglichkeiten der Längsaussteifung eines Sparrendachs kennen Sie?",
  "answer": "Das Sparrendach ist in der Querebene durch das Sparrendreieck steif, in Längsrichtung (Firstrichtung) muss es gegen Wind und Verschieben gesondert ausgesteift werden:\n- Windrispenband: diagonal über die Sparren laufende, verschraubte oder vernagelte Stahlbänder, kreuzweise von Traufe zu First, nehmen Zugkräfte auf und verhindern das Parallelogramm-Verschieben.\n- Windrispen aus Holz (Brett oder Bohle), diagonal unter die Sparren genagelt, wirken als Zug- und Druckstreben.\n- Aussteifende Verschalung oder Beplankung: vollflächige Schalung oder Holzwerkstoffplatten auf den Sparren wirken als Scheibe.\n- Aussteifung über die angeschlossene Decken- oder Giebelscheibe, die die Längskräfte aufnimmt.\nDie Aussteifung muss die Windlasten von den Giebelwänden bis in die tragende Decke führen.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 65",
  "sketch": false
 },
 {
  "id": "bk066",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Zeichnen Sie eine Sparrenlage und ergänzen Sie das Windrispenband. Erläutern Sie dessen Aufgabe.",
  "answer": "Aufsicht oder schräge Ansicht auf eine Dachfläche zeichnen: parallele Sparren im regelmäßigen Abstand (etwa 70 bis 90 cm), darüber das Windrispenband als diagonal von der Traufe zum First laufendes Band, kreuzweise angeordnet, an jedem gekreuzten Sparren befestigt.\nDas Windrispenband steift die Dachfläche in ihrer Ebene aus und verhindert, dass sich die Sparrenlage in Längsrichtung zum Parallelogramm verschiebt. Es nimmt die auf die Giebel wirkenden Windkräfte auf und leitet sie als Zugkraft schräg bis in die Auflager und die aussteifende Decke. Da Stahlbänder nur Zug aufnehmen, wird kreuzweise gerispt, sodass für jede Windrichtung ein Band auf Zug wirkt. Die Bänder werden möglichst flach unter die Konterlattung gelegt und an jedem gekreuzten Sparren angenagelt oder verschraubt.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 66",
  "sketch": true
 },
 {
  "id": "bk067",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Nennen Sie mind. 3 Einwirkungen auf das geneigte Dach. Welche Schichten des Dachaufbaus übernehmen die jeweilige Schutzfunktion?",
  "answer": "Einwirkungen und zugeordnete Schutzschichten:\n- Eigenlast und Schneelast: aufgenommen von der Tragkonstruktion aus Sparren oder Pfetten und Lattung.\n- Wind (Druck und Sog): die Eindeckung muss sturmsicher befestigt sein, die Aussteifung (Windrispenband, Scheiben) nimmt die Längskräfte auf.\n- Regen und Schlagregen: die Dacheindeckung (Ziegel, Blech) führt das Wasser nach Schuppen- oder Falzprinzip ab, die Unterspannbahn schützt als zweite wasserführende Ebene gegen Flugschnee und durchgedrungenes Wasser.\n- Wärme und Kälte: die Wärmedämmung zwischen oder auf den Sparren begrenzt den Wärmestrom.\n- Wasserdampf aus dem Innenraum: die Dampfbremse auf der Raumseite verhindert Tauwasser in der Konstruktion.\n- Sonne und UV: die Eindeckung schützt die darunterliegenden Schichten vor Strahlung und Überhitzung.\nDie Hinterlüftung über Konterlattung führt Restfeuchte ab.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 67",
  "sketch": false
 },
 {
  "id": "bk068",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Welche Systeme lassen sich in Bezug auf die Lage der Bauteilschichten unterscheiden? (Kaltdach, Warmdach)",
  "answer": "Nach der Lage von Dämmung und Belüftung unterscheidet man zwei Systeme:\n- Kaltdach (belüftetes, zweischaliges Dach): Zwischen Wärmedämmung und Dacheindeckung liegt eine belüftete Luftschicht. Die von Traufe zu First strömende Luft führt Feuchte und Wärme ab, die Eindeckung bleibt außen kalt. Es gibt zwei getrennte Ebenen, eine tragende und dämmende sowie eine wasserführende.\n- Warmdach (unbelüftetes Dach): Die Schichten liegen ohne Luftspalt direkt aufeinander, die Dämmung reicht bis unter die wasserführende Ebene. Es gibt keine Hinterlüftung, deshalb ist eine luftdichte Dampfbremse raumseitig zwingend, damit kein Tauwasser im Querschnitt anfällt.\nDas geneigte Dach wird meist als belüftetes Kaltdach mit Konterlattung ausgeführt, das Flachdach häufig als Warmdach. Beim belüfteten Dach unterscheidet man zusätzlich einfach belüftet (nur über der Dämmung) und doppelt belüftet (zusätzlicher Spalt unter der Eindeckung).",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 68",
  "sketch": false
 },
 {
  "id": "bk069",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Skizzieren Sie einen Querschnitt durch ein einfach belüftetes Dach. Erläutern Sie die Funktion der einzelnen Schichten.",
  "answer": "Querschnitt durch das Dach mit Schichtenfolge von außen nach innen zeichnen:\n- Dacheindeckung (z. B. Dachziegel): führt Regen und Schnee nach dem Überdeckungsprinzip ab und schützt vor UV.\n- Dachlattung: trägt die Ziegel und gibt deren Abstand vor.\n- Konterlattung: schafft den belüfteten Luftspalt von der Traufe zum First, hält die Eindeckung von der Unterspannbahn ab.\n- Unterspannbahn oder Unterdeckbahn: zweite wasserableitende Ebene, diffusionsoffen, führt durchgedrungenes Wasser und Flugschnee zur Traufe.\n- Sparren mit dazwischenliegender Wärmedämmung: Tragwerk und Wärmeschutz in einer Ebene.\n- Dampfbremse: raumseitig luftdicht, begrenzt den Eintritt von Wasserdampf in die Dämmung.\n- Innere Bekleidung (Lattung mit Gipskarton oder Holzschalung): Raumabschluss, kann eine Installationsebene aufnehmen.\nEinfach belüftet bedeutet, dass die eine durchgehende Lüftungsebene zwischen Unterspannbahn und Eindeckung liegt. Die Luft tritt an der Traufe ein und am First aus.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 69",
  "sketch": true
 },
 {
  "id": "bk070",
  "path": "baukonstruktion",
  "category": "Geneigtes Dach",
  "question": "Welche Grundprinzipien lassen sich bei der Dachdeckung unterscheiden? Wovon ist die Auswahl des Deckungsmaterials abhängig?",
  "answer": "Drei Grundprinzipien der wasserableitenden Dachdeckung:\n- Überdeckung bzw. Schuppendeckung: kleinformatige Elemente überlappen sich, das Wasser läuft von Element zu Element ab (Dachziegel, Betondachstein, Schiefer, Biberschwanz). Funktioniert nur ab ausreichender Neigung.\n- Falzdeckung: Metallbahnen werden an den Rändern wasserdicht verfalzt (Stehfalz aus Titanzink, Kupfer oder Aluminium), möglich auch bei flacher Neigung.\n- Abdichtung: vollflächig wasserdichte Bahnen oder Beschichtungen (Bitumen- oder Kunststoffbahnen), nötig bei sehr geringer Neigung und beim Flachdach.\nDie Materialwahl hängt vor allem von der Dachneigung ab, jede Deckungsart hat eine Regeldachneigung, die nicht unterschritten werden darf. Weiter sind maßgebend Beanspruchung durch Wind und Schnee, Gewicht und Tragwerk, Brand- und Schallschutz, Lebensdauer und Kosten sowie Gestaltung und örtliche Bautradition.",
  "source": "Baukonstruktion · Geneigtes Dach · Frage 70",
  "sketch": false
 },
 {
  "id": "bk071",
  "path": "baukonstruktion",
  "category": "Öffnungen im Massivbau",
  "question": "Welche konstruktiven Methoden zur Herstellung von Öffnungen im Mauerwerksbau kennen Sie? Vor- und Nachteile der Materialien?",
  "answer": "Über einer Öffnung müssen die Lasten seitlich auf die Wand abgetragen werden. Gängige Sturzarten:\n- Stahlbeton-Fertigsturz: vorgefertigter Balken, einfach zu versetzen, hohe Tragfähigkeit, große Spannweiten. Nachteil ist die Wärmebrücke und das Gewicht.\n- Stahlbeton-Ortbetonsturz: vor Ort geschalt und bewehrt, frei dimensionierbar, gut für große oder unregelmäßige Öffnungen. Nachteil sind Schalung und Bauzeit.\n- Ziegelflachsturz: vorgefertigtes Ziegelelement mit bewehrtem Betonkern, materialgleiche Ansichtsfläche und geringere Wärmebrücke, daher gut im Sichtmauerwerk und monolithischen Wänden. Nachteil ist die begrenzte Tragfähigkeit, oft ist eine mittragende Übermauerung nötig.\n- Stahlträger (Walzprofil, z. B. I- oder L-Profil): schlank, hohe Tragfähigkeit, gut bei großen Spannweiten und nachträglichen Durchbrüchen. Nachteil sind Korrosions- und Brandschutz sowie die Wärmebrücke.\n- Gewölbe oder Bogen (Segment-, Rundbogen): trägt über Druck, kommt ohne Zugbewehrung aus, historisch und gestalterisch reizvoll. Nachteil ist der Horizontalschub auf die Widerlager und der hohe Aufwand.\nDie Wahl richtet sich nach Spannweite, Last, Wandaufbau, Wärmeschutz und Gestaltung.",
  "source": "Baukonstruktion · Öffnungen im Massivbau · Frage 71",
  "sketch": false
 },
 {
  "id": "bk072",
  "path": "baukonstruktion",
  "category": "Öffnungen im Massivbau",
  "question": "Skizzieren Sie zwei Möglichkeiten, einen Fenstersturz in einem einschaligen Wandaufbau auszubilden. Wie bewerten Sie die resultierenden Fensterpositionen?",
  "answer": "Zwei waagerechte Schnitte oder Vertikalschnitte durch den Sturz einer einschaligen (monolithischen) Außenwand zeichnen:\n- Variante A: durchgehender Stahlbeton-Sturz in voller Wanddicke, außen mit einer Dämmschale oder einem Dämmstein gegen die Wärmebrücke ergänzt. Das Fenster sitzt eher innen oder mittig.\n- Variante B: Ziegelflachsturz oder U-Schalenziegel mit Betonkern und vorgesetzter Dämmlage, sodass die wärmedämmende Wandebene durchläuft.\nBewertung der Fensterposition: Sitzt das Fenster zu weit außen oder innen, ohne dass die Dämmung über den Sturz und die Laibung geführt wird, entsteht eine Wärmebrücke mit erhöhtem Wärmeabfluss und Tauwasserrisiko an der inneren Laibungskante. Günstig ist die Position, bei der der Blendrahmen in der wärmetechnisch besten Ebene liegt und Sturz wie Laibung gedämmt überdeckt werden, sodass die Isothermen nicht eingeschnürt werden. Bei der monolithischen Wand übernimmt der dämmende Stein einen Teil dieser Aufgabe, kritische Stellen bleiben Sturz und Rollladenkasten.",
  "source": "Baukonstruktion · Öffnungen im Massivbau · Frage 72",
  "sketch": true
 },
 {
  "id": "bk073",
  "path": "baukonstruktion",
  "category": "Öffnungen im Massivbau",
  "question": "Skizzieren Sie je eine Fensterposition mit geringem Wärmeabfluss bei monolithischem und bei zweischaligem Wandaufbau im Mauerwerksbau.",
  "answer": "Zwei waagerechte Schnitte durch die Fensterlaibung zeichnen, jeweils mit eingetragenem Isothermenverlauf.\nMonolithische Wand (einschalig, dämmender Stein): Der Blendrahmen wird möglichst mittig in der Wand angeordnet und außen mit einem Dämmkeil oder Laibungsdämmstein überdeckt, sodass die Dämmwirkung des Steins über die Laibung an den Rahmen herangeführt wird. Der Rahmen wird etwas überdämmt, die wärmste Zone liegt am inneren Glasrand.\nZweischalige Wand (Verblendmauerwerk mit Kerndämmung oder WDVS): Der Fensterrahmen wird in die Ebene der Dämmschicht gerückt und dort befestigt (vorgesetzt auf Konsolen oder im Dämmstoff), die Außendämmung läuft über die Laibung bis an den Rahmen und überdeckt ihn leicht. So liegt der Rahmen in der durchgehenden Dämmebene, die Wärmebrücke an der Laibung wird minimiert.\nIn beiden Fällen gilt: Rahmen in der Dämmebene, Dämmung über Laibung, Sturz und Brüstung herumführen und den Rahmen außen überdämmen.",
  "source": "Baukonstruktion · Öffnungen im Massivbau · Frage 73",
  "sketch": true
 },
 {
  "id": "bk074",
  "path": "baukonstruktion",
  "category": "Holzmassivbau",
  "question": "Nennen Sie die grundlegenden Merkmale des Fachwerkbaus und des modernen Holz-Skelettbaus.",
  "answer": "Fachwerkbau (historisch): Ein Stabtragwerk aus Ständern, Schwellen, Rähm, Riegeln und diagonalen Streben oder Kopfbändern. Die Hölzer stehen in geringem Abstand, die Gefache dazwischen werden mit Lehm, Ziegel oder Stein ausgefacht. Die Aussteifung erfolgt über die schrägen Streben (Dreiecksbildung), die Verbindungen sind zimmermannsmäßige Holzverbindungen wie Zapfen, verkämmt und mit Holznägeln gesichert. Tragwerk und Ausfachung bilden eine Ebene, das Fachwerk ist außen sichtbar.\nModerner Holz-Skelettbau: Ein weitmaschiges Stütze-Träger-System aus industriell gefertigtem Brettschichtholz oder Konstruktionsvollholz mit großen Stützabständen. Die Gebäudehülle ist von der Tragstruktur getrennt, dazwischen liegen frei einteilbare Felder mit Verglasung oder gedämmten Ausfachungen. Ausgesteift wird über Verbände, Scheiben oder eingespannte Rahmen. Die Verbindungen sind ingenieurmäßig mit Stahlblechen, Stabdübeln, Bolzen und Schrauben ausgeführt. Es entstehen flexible, weitgespannte und meist mehrgeschossige Grundrisse.",
  "source": "Baukonstruktion · Holzmassivbau · Frage 74",
  "sketch": false
 },
 {
  "id": "bk075",
  "path": "baukonstruktion",
  "category": "Holzmassivbau",
  "question": "Welche Eigenschaften kennzeichnen den Holzmassivbau und was unterscheidet ihn von anderen Holzbausystemen?",
  "answer": "Im Holzmassivbau bestehen Wände und Decken aus flächigen, vollwandigen Holzbauteilen, die zugleich tragen, aussteifen und den Raum abschließen. Typische Produkte sind Brettsperrholz (CLT, kreuzweise verleimte Brettlagen), Brettstapel oder Brettschichtholzplatten sowie der traditionelle Blockbau. Merkmale sind hohe Masse und Steifigkeit, gute Scheibenwirkung in der Fläche, hohe Vorfertigung mit großen Elementen und schnelle Montage, gute Speicherfähigkeit und ein massiver Brand- und Schallschutz im Vergleich zu leichten Systemen.\nUnterschied zu anderen Systemen: Im Holzrahmen- und Holzskelettbau tragen stabförmige Elemente (Ständer oder Stützen und Träger), und die Lasten laufen über einzelne Stäbe, die Fläche wird durch Beplankung oder Ausfachung ergänzt. Im Holzmassivbau ist das Bauteil selbst flächig und vollwandig, es gibt keine Hohlräume im Tragquerschnitt. Dadurch ist der Massivbau schwerer und materialintensiver, aber steifer und einfacher in der Lastabtragung. Beim Brettsperrholz hebt die Kreuzlagigkeit das starke Quellen und Schwinden quer zur Faser weitgehend auf.",
  "source": "Baukonstruktion · Holzmassivbau · Frage 75",
  "sketch": false
 },
 {
  "id": "bk076",
  "path": "baukonstruktion",
  "category": "Holzmassivbau",
  "question": "Was gilt es beim Holzmassivbau in Bezug auf die Materialeigenschaften zu beachten?",
  "answer": "Holz ist hygroskopisch und arbeitet mit der Feuchte: Es quillt und schwindet stark quer zur Faser, längs der Faser kaum. Daraus folgt für den Holzmassivbau:\n- Holz möglichst mit Gleichgewichtsfeuchte einbauen und vor und während der Montage trocken halten, sonst entstehen Risse, Verformungen und Maßänderungen.\n- Brettsperrholz mindert durch die kreuzweise Verleimung das Quellen und Schwinden in der Plattenebene, in der Dicke bleibt das Arbeiten bestehen.\n- Konsequenter Feuchteschutz: Bauteile vor Niederschlag und aufsteigender Feuchte schützen, Schwellen auf Abdichtung absetzen, konstruktiver Holzschutz vor chemischem.\n- Anisotropie beachten: Tragfähigkeit und Steifigkeit hängen von der Faserrichtung ab, Lasten möglichst in Faserrichtung führen.\n- Setzungen und Schwindmaße bei mehrgeschossigen Bauten aufaddieren und in Anschlüssen, Installationen und Fassaden berücksichtigen.\n- Brandverhalten: Holz brennt kontrolliert mit gleichmäßigem Abbrand, der tragende Restquerschnitt lässt sich über einen Abbrandzuschlag bemessen.",
  "source": "Baukonstruktion · Holzmassivbau · Frage 76",
  "sketch": false
 },
 {
  "id": "bk077",
  "path": "baukonstruktion",
  "category": "Holzmassivbau",
  "question": "Was gilt es bei einer Außenwand in Holzmassivbauweise beim Wärmeschutz zu beachten?",
  "answer": "Eine massive Holzwand (z. B. Brettsperrholz) trägt und steift aus, erfüllt aber allein den geforderten Wärmeschutz nicht, da die Wärmeleitfähigkeit von Vollholz für die nötigen U-Werte zu hoch ist. Deshalb wird außen eine zusätzliche Wärmedämmung aufgebracht, meist als Holzfaser- oder Mineralfaserdämmung mit hinterlüfteter Bekleidung oder als Putzträgerdämmung. Die Dämmung liegt außen, damit die massive Holzschicht im warmen, taupunktsicheren Bereich liegt und als Speichermasse wirkt.\nWeiter ist zu beachten:\n- Luftdichtheit: Die Holzmassivschicht bzw. eine raumseitige Ebene muss luftdicht ausgebildet sein, Stöße und Anschlüsse sind zu verkleben.\n- Feuchteschutz: Der Aufbau sollte nach außen diffusionsoffener werden, damit Feuchte austrocknen kann, eine Hinterlüftung der Fassade unterstützt dies.\n- Wärmebrücken an Fenstern, Decken- und Wandanschlüssen vermeiden, Dämmung durchlaufen lassen.\nDa die Dämmung außen sitzt, bleibt der Holzquerschnitt sichtbar nur innen nutzbar, außen entsteht ein mehrschichtiger Aufbau.",
  "source": "Baukonstruktion · Holzmassivbau · Frage 77",
  "sketch": false
 },
 {
  "id": "bk078",
  "path": "baukonstruktion",
  "category": "Holzmassivbau",
  "question": "Benennen Sie zwei im Holzbau übliche Bauteilsysteme für tragende Wände und Decken.",
  "answer": "Zwei verbreitete Bauteilsysteme:\n- Brettsperrholz (CLT, Cross Laminated Timber, auch X-Lam): großformatige Massivholzplatten aus mindestens drei kreuzweise verleimten Brettlagen. Sie wirken als tragende und aussteifende Wand- und Deckenscheiben, sind hoch vorfertigbar und zweiachsig belastbar. Geeignet für Wände und Decken im mehrgeschossigen Holzmassivbau.\n- Brettstapel- bzw. Brettstapeldecke: hochkant nebeneinander gestellte und vernagelte, verdübelte oder verleimte Bretter, die als massive, einachsig tragende Deckenplatte wirken. Geeignet vor allem für Decken, auch als Wand möglich.\nWeitere gängige Systeme sind die Holztafel- bzw. Holzrahmenbauelemente (Ständer mit Beplankung) für Wände und Decken sowie die Brettschichtholz-Träger im Skelettbau. Für Decken kommt zudem häufig die Holz-Beton-Verbunddecke zum Einsatz, bei der eine Holzplatte oder Balkenlage mit einer Betonschicht schubfest verbunden wird.",
  "source": "Baukonstruktion · Holzmassivbau · Frage 78",
  "sketch": false
 },
 {
  "id": "bk079",
  "path": "baukonstruktion",
  "category": "Holzrahmenbau",
  "question": "Nennen Sie die Merkmale der amerikanischen Holzständerbauweisen (Balloon Frame, Platform Frame).",
  "answer": "Beide sind leichte Holzständerbauweisen mit eng stehenden, kleinquerschnittigen Hölzern (Studs) und tragender Beplankung.\nBalloon Frame (Ballonrahmen, älter): Die Ständer laufen über mehrere Geschosse durchgehend von der Schwelle bis zur Dachtraufe. Die Deckenbalken werden seitlich an die durchlaufenden Ständer angehängt, oft auf einer eingelassenen Leiste (Ribbon). Vorteil ist geringes Schwinden in der Höhe, weil wenig Querholz übereinanderliegt. Nachteil sind die langen, schwer zu beschaffenden Hölzer und die durchgehenden Hohlräume, die als Kamin im Brandfall wirken und Brandschotts erfordern.\nPlatform Frame (Plattformbauweise, heute Standard): Geschossweises Bauen, jedes Geschoss bildet mit seiner Deckenplattform den Arbeitsboden für das nächste. Die Ständer reichen nur über ein Geschoss, sie stehen auf der unteren Schwelle und tragen oben das Rähm, darauf liegt die Decke als Plattform. Vorteil sind kurze, handhabbare Hölzer, einfache Vorfertigung und geschossweise Brandabschottung. Nachteil ist das größere Schwindmaß durch mehr aufeinanderliegendes Querholz an den Schwellen und Rähmen.",
  "source": "Baukonstruktion · Holzrahmenbau · Frage 79",
  "sketch": false
 },
 {
  "id": "bk080",
  "path": "baukonstruktion",
  "category": "Holzrahmenbau",
  "question": "Beschreiben Sie die Eigenschaften des modernen Holzrahmenbaus.",
  "answer": "Der moderne Holzrahmenbau (Holztafelbau) entwickelt die Platform-Bauweise weiter. Tragendes Gerüst ist ein Rahmen aus Schwelle, Ständern und Rähm im Regelabstand, die Hohlräume zwischen den Ständern werden mit Dämmung gefüllt. Beide Seiten werden mit Holzwerkstoffplatten beplankt, diese Beplankung steift die Wand als Scheibe aus, sodass keine Diagonalstreben nötig sind.\nMerkmale:\n- Hoher Vorfertigungsgrad: ganze Wand-, Decken- und Dachtafeln werden im Werk inklusive Dämmung, Bahnen und teils Fenstern gefertigt, kurze Montagezeit auf der Baustelle.\n- Trockene Bauweise, geringes Eigengewicht, gute Wärmedämmung bei schlanken Wänden, da Konstruktion und Dämmung in einer Ebene liegen.\n- Klare Schichtung mit Dampfbremse und Installationsebene auf der Innenseite, hinterlüftete Fassade außen.\n- Maßordnung nach dem Plattenraster, meist Ständerabstand 62,5 cm.\nGrenzen sind die geringe Speichermasse, der nötige sorgfältige Feuchte- und Luftdichtheitsschutz sowie der konstruktive Schallschutz.",
  "source": "Baukonstruktion · Holzrahmenbau · Frage 80",
  "sketch": false
 },
 {
  "id": "bk081",
  "path": "baukonstruktion",
  "category": "Holzrahmenbau",
  "question": "Nennen Sie ein typisches Grundrissraster im Holzrahmenbau und begründen Sie es.",
  "answer": "Das typische Raster ist der Ständerabstand von 62,5 cm (Achsmaß), häufig auch 41,7 cm bei höheren Lasten. Begründung ist das Plattenformat der Beplankung und der Dämmstoffe: Holzwerkstoffplatten und Gipsplatten werden in der Breite 1,25 m geliefert. Bei einem Achsabstand von 62,5 cm liegen die Plattenstöße immer mittig auf einem Ständer, und eine Platte überspannt genau zwei Felder (1,25 m = 2 × 62,5 cm). So entsteht kein Verschnitt, jede Plattenkante findet eine Auflagerung und einen Befestigungsuntergrund, und der Stoß lässt sich dicht verschrauben.\nDas Maß fügt sich in die Maßordnung im Hochbau ein und gilt für Wände, Decken und Dachelemente. Der gewählte Abstand richtet sich nach der aufzunehmenden Last, der Spannweite und der Plattendicke, das Plattenformat bleibt aber das bestimmende Ordnungsmaß.",
  "source": "Baukonstruktion · Holzrahmenbau · Frage 81",
  "sketch": false
 },
 {
  "id": "bk082",
  "path": "baukonstruktion",
  "category": "Holzrahmenbau",
  "question": "Skizzieren Sie eine Außenwand in Holzrahmenbauweise und erläutern Sie die Schichten (von außen nach innen).",
  "answer": "Waagerechten Schnitt durch die Wand zeichnen, Schichten von außen nach innen:\n- Außenbekleidung (Fassade), z. B. Holzschalung oder vorgehängte Platten.\n- Hinterlüftungsspalt mit Traglattung, führt Feuchte hinter der Fassade ab.\n- Witterungsschutz und Dämmebene außen: Holzfaserplatte oder andere diffusionsoffene Putzträger- bzw. Unterdeckplatte als äußere Beplankung und Zusatzdämmung.\n- Tragender Holzrahmen aus Ständern (Regelabstand 62,5 cm) mit dazwischenliegender Wärmedämmung in voller Ständertiefe.\n- Aussteifende Beplankung aus Holzwerkstoffplatten (kann auch außen liegen, sie steift die Wand als Scheibe aus).\n- Dampfbremse bzw. luftdichte Ebene, raumseitig auf der Beplankung, verklebt.\n- Installationsebene: Lattung mit Dämmung, nimmt Leitungen auf, ohne die Dampfbremse zu durchstoßen.\n- Innere Beplankung, z. B. Gipskartonplatte, als Raumabschluss und Brandschutz.\nDie Reihenfolge folgt dem Prinzip: nach außen diffusionsoffener und wasserableitend, nach innen luftdicht und dampfbremsend.",
  "source": "Baukonstruktion · Holzrahmenbau · Frage 82",
  "sketch": true
 },
 {
  "id": "bk083",
  "path": "baukonstruktion",
  "category": "Holzrahmenbau",
  "question": "Nennen Sie zwei Möglichkeiten der inneren Bekleidung einer Holzrahmenbau-Außenwand. Welche Funktionen erfüllen die inneren Schichten?",
  "answer": "Zwei Möglichkeiten der inneren Bekleidung:\n- Gipskartonplatte oder Gipsfaserplatte auf Lattung oder direkt auf den Ständern, glatte Oberfläche, guter Brandschutz.\n- Holzwerkstoffplatte (OSB, Spanplatte) oder eine sichtbare Holzschalung als Bekleidung, kann zugleich aussteifen oder eine Sichtoberfläche bilden.\nFunktionen der inneren Schichten von der Dämmung nach innen:\n- Aussteifung: Eine raumseitige Holzwerkstoffplatte kann als Scheibe die Wand aussteifen.\n- Luftdichtheit und Dampfbremse: Eine Folie oder eine luftdicht verklebte OSB-Platte verhindert das Eindringen von Raumluftfeuchte in die Dämmung und damit Tauwasser.\n- Installationsebene: Die Lattung vor der Dampfbremse nimmt Elektro- und Sanitärleitungen auf, sodass die luftdichte Ebene nicht durchstoßen wird, der Hohlraum kann zusätzlich gedämmt werden.\n- Raumabschluss, Brand- und Schallschutz sowie Befestigungsuntergrund: Die innere Beplankung bildet die Oberfläche und trägt Lasten aus Anbauteilen.",
  "source": "Baukonstruktion · Holzrahmenbau · Frage 83",
  "sketch": false
 },
 {
  "id": "bk084",
  "path": "baukonstruktion",
  "category": "Holzrahmenbau",
  "question": "Beschreiben Sie eine Hybridbauweise mit vorgefertigten Holzbauelementen.",
  "answer": "Bei einer Holz-Hybridbauweise werden vorgefertigte Holzbauelemente mit einem anderen Baustoff kombiniert, sodass jeder Werkstoff dort eingesetzt wird, wo seine Eigenschaften am besten passen. Ein verbreitetes Beispiel ist der Holz-Beton-Hybrid: Ein massiver Kern aus Stahlbeton (Treppenhaus, Aufzug) übernimmt die Aussteifung und den Brandschutz, während die Geschossdecken und Außenwände als vorgefertigte Holzelemente (Brettsperrholz oder Holztafeln) ausgeführt werden. Häufig ist auch die Holz-Beton-Verbunddecke, bei der eine Holzplatte oder Holzbalkenlage schubfest mit einer dünnen Betonschicht verbunden wird, das Holz nimmt Zug, der Beton Druck.\nVorteile: hoher Vorfertigungsgrad und kurze Bauzeit der Holzelemente, geringes Gewicht und gute CO2-Bilanz des Holzes, dazu Steifigkeit, Schall- und Brandschutz sowie Speichermasse des Betons. Zu beachten sind die unterschiedlichen Verformungen und Schwindmaße der Werkstoffe, der Feuchteschutz des Holzes während der Bauzeit und die sorgfältige Ausbildung der Anschlüsse zwischen Holz und Beton.",
  "source": "Baukonstruktion · Holzrahmenbau · Frage 84",
  "sketch": false
 },
 {
  "id": "bk085",
  "path": "baukonstruktion",
  "category": "Holzskelettbau",
  "question": "Skizzieren Sie zwei unterschiedliche bauliche Maßnahmen zur Aussteifung eines Holzskelettbaus.",
  "answer": "Das Stütze-Träger-Gerüst des Skelettbaus ist gelenkig und muss gegen Horizontallasten ausgesteift werden. Zwei Maßnahmen zeichnen:\n- Diagonalverband: In das rechteckige Feld zwischen Stützen und Trägern werden Diagonalen eingefügt (Holzstreben oder Stahlzugstäbe, einfach oder kreuzweise). Die Diagonale bildet ein unverschiebliches Dreieck und führt die Horizontalkraft als Zug oder Druck in die Auflager. Im Aufriss ein Feld mit eingezeichnetem Andreaskreuz darstellen.\n- Aussteifende Scheibe: Ein Feld wird mit einer flächigen Beplankung aus Holzwerkstoffplatten oder Brettsperrholz geschlossen, die als Wandscheibe wirkt. Auch Decken werden als Scheiben ausgebildet, die die Kräfte zu den aussteifenden Wänden leiten.\nEine dritte Möglichkeit ist der biegesteife Rahmen mit eingespannten Stützen oder steifen Rahmenecken, der ohne Diagonale auskommt. Wichtig ist, dass in beiden waagerechten Richtungen ausgesteift wird und die Kräfte über Decken- und Wandscheiben bis in die Gründung geführt werden.",
  "source": "Baukonstruktion · Holzskelettbau · Frage 85",
  "sketch": true
 },
 {
  "id": "bk086",
  "path": "baukonstruktion",
  "category": "Holzskelettbau",
  "question": "Welche Möglichkeiten der geometrischen Konzeption eines Holzbaus kennen Sie in Bezug auf die Lage von Tragwerk und Gebäudehülle?",
  "answer": "Nach der Lage des Tragwerks zur Gebäudehülle lassen sich grundsätzlich drei Konzeptionen unterscheiden:\n- Tragwerk in der Hüllebene: Stützen und Träger liegen in der Außenwandebene, Hülle und Tragwerk fallen zusammen. Das entspricht dem Fachwerk oder einer Skelettfassade mit ausgefachten Feldern, die Konstruktion ist außen ablesbar.\n- Tragwerk innerhalb der Hülle: Die Stützen stehen hinter der Fassade, die Gebäudehülle wird als durchgehende, gedämmte Schicht vor oder zwischen das Tragwerk gesetzt. Das vermeidet Wärmebrücken und erlaubt eine freie, von der Tragstruktur unabhängige Fassade.\n- Tragwerk außerhalb der Hülle: Stützen und Träger stehen vor der wärmedämmenden Hülle (Außenskelett), die gedämmte Gebäudehülle bleibt ungestört, Wärmebrücken durch durchstoßende Bauteile werden minimiert. Nachteil ist der Witterungsschutz des außenliegenden Holzes.\nDaneben ist die Grundunterscheidung in flächige (Holzmassiv-, Holztafelbau) und stabförmige Tragsysteme (Skelettbau) zu nennen. Die Wahl beeinflusst Wärmeschutz, Fassadenfreiheit und konstruktiven Holzschutz.",
  "source": "Baukonstruktion · Holzskelettbau · Frage 86",
  "sketch": false
 },
 {
  "id": "bk087",
  "path": "baukonstruktion",
  "category": "Holzskelettbau",
  "question": "Erläutern Sie das Tragverhalten eines Einfeldträgers im Unterschied zu einem Durchlaufträger. Skizzieren Sie je eine passende Skelettbauart.",
  "answer": "Einfeldträger: Ein Träger liegt auf genau zwei Auflagern und überspannt ein Feld. Unter Last biegt er sich nach unten durch, es entsteht durchgehend positives Feldmoment mit dem Größtwert in Feldmitte, an den Auflagern ist das Moment null. Das System ist statisch bestimmt, Auflagersenkungen und Temperatur erzeugen keine Zwängungen.\nDurchlaufträger: Ein Träger läuft über mehrere Felder durch und liegt auf drei oder mehr Auflagern. Über den Innenstützen entstehen negative Stützmomente, in den Feldern kleinere positive Momente als beim Einfeldträger. Das System ist statisch unbestimmt, dadurch geringere Durchbiegung und Materialersparnis, aber empfindlich gegen Auflagersenkungen und mit aufwendigeren, biegesteifen Stößen.\nSkizzen: Für den Einfeldträger ein einfaches Feld mit zwei Stützen und einem aufgelegten, an den Enden gelenkig gelagerten Träger (Momentenfläche durchhängend, nur im Feld). Für den Durchlaufträger eine Stützenreihe mit mindestens drei Stützen und einem durchlaufenden Träger (Momentenfläche mit Hochpunkten über den Stützen und Tiefpunkten in den Feldern). Im Holzskelettbau werden Durchlaufträger oft aus Brettschichtholz ausgeführt.",
  "source": "Baukonstruktion · Holzskelettbau · Frage 87",
  "sketch": true
 },
 {
  "id": "bk088",
  "path": "baukonstruktion",
  "category": "Holzskelettbau",
  "question": "Beschreiben Sie drei im Holzskelettbau verwendete Verbindungsmittel und deren typische Eigenschaften.",
  "answer": "Drei gängige Verbindungsmittel:\n- Stabdübel und Passbolzen: glatte oder mit Gewinde versehene Stahlstifte, die durch vorgebohrte Löcher von Holz und eingeschlitzten Stahlblechen gesteckt werden. Sie übertragen große Kräfte rechtwinklig zur Stabachse (Abscheren), bilden schlanke, verdeckte Anschlüsse und werden für hoch belastete Stütze-Träger-Knoten im Brettschichtholzbau eingesetzt. Bolzen werden zusätzlich verschraubt und mit Unterlegscheiben gesichert.\n- Nägel und Schrauben: stiftförmige Mittel für tragende und aussteifende Verbindungen, vor allem zur Befestigung von Beplankungen und für kleinere Anschlüsse. Schrauben (Vollgewinde) nehmen auch Zug- und Auszugskräfte auf und kommen ohne Vorbohren aus, sie sind heute das vielseitigste Mittel.\n- Dübel besonderer Bauart (Einpressdübel, Ringdübel): metallene Ringe oder Scheiben, die zwischen die Hölzer eingepresst werden und gemeinsam mit einem Bolzen wirken. Sie vergrößern die Kontaktfläche und übertragen hohe Kräfte in der Scherfuge.\nDazu kommen Blechformteile wie Balkenschuhe, Winkel und Stahllaschen als vorgefertigte Anschlussteile. Die Wahl richtet sich nach Kraftgröße, Kraftrichtung, Sichtbarkeit und Brandschutz.",
  "source": "Baukonstruktion · Holzskelettbau · Frage 88",
  "sketch": false
 },
 {
  "id": "bk089",
  "path": "baukonstruktion",
  "category": "Holzskelettbau",
  "question": "Skizzieren Sie einen Anschlusspunkt Träger an Stütze im Holzskelettbau mit Blechformteilen.",
  "answer": "Anschluss in Ansicht und Schnitt zeichnen: eine Stütze (z. B. Brettschichtholz), an die seitlich ein Träger anschließt, verbunden über ein Blechformteil.\nDarzustellen sind:\n- Ein Balkenschuh oder Anschlusswinkel aus verzinktem Stahlblech, der an der Stütze und am Träger sitzt.\n- Die Verbindungsmittel: Nägel, Schrauben oder Stabdübel, mit denen das Blech an Stütze und Träger befestigt ist, mit eingetragenen Lochbildern.\n- Bei höheren Lasten ein in den Träger eingeschlitztes Stahlblech (Schlitzblech), das mit Stabdübeln quer durch das Holz gesichert ist und am Stützenblech anschließt, sodass die Verbindung weitgehend verdeckt liegt.\nFunktion: Das Blechformteil überträgt die Auflagerkraft des Trägers in die Stütze und sichert die Lage. Der Anschluss ist meist gelenkig (Querkraftanschluss), für eine biegesteife Ausführung wären zusätzliche, in der Höhe gespreizte Befestigungen nötig. Auf Mindestabstände der Verbindungsmittel zu Rand und Hirnholz sowie auf den Brandschutz der außenliegenden Bleche achten.",
  "source": "Baukonstruktion · Holzskelettbau · Frage 89",
  "sketch": true
 },
 {
  "id": "bk090",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Wodurch können ungleichmäßige Setzungen entstehen? Nennen Sie zwei Beispiele.",
  "answer": "Ungleichmäßige (differentielle) Setzungen entstehen, wenn sich Teile eines Bauwerks unterschiedlich stark in den Baugrund eindrücken. Das führt zu Verkantungen, Zwängungen und im Mauerwerk zu Rissen, da die Bauteile die Verformung nicht spannungsfrei mitmachen.\nUrsachen:\n- Inhomogener Baugrund: unter dem Gebäude wechseln tragfähige und weniger tragfähige Schichten (z. B. Sand neben aufgefülltem oder bindigem, setzungsempfindlichem Boden).\n- Ungleiche Lastverteilung: stark belastete Bauteile (Treppenhauskern, hohes Bauteil) setzen sich mehr als gering belastete Bereiche.\nWeitere Auslöser: Grundwasserabsenkung mit Schwinden bindiger Böden, Lasteintrag durch Nachbarbebauung, sowie unterschiedliche Gründungstiefen ohne Lastausgleich.",
  "source": "Baukonstruktion · Gründung und Keller · Frage 90",
  "sketch": false
 },
 {
  "id": "bk091",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Beschreiben Sie zwei verschiedene Methoden, einen Verbau herzustellen.",
  "answer": "Ein Verbau sichert die senkrechten Baugrubenwände gegen Einsturz und nimmt den Erddruck (und ggf. Wasserdruck) auf.\n- Trägerbohlwand (Berliner Verbau): Stahlträger (Doppel-T) werden in Abständen gerammt oder in Bohrlöcher gestellt. Mit fortschreitendem Aushub werden zwischen die Flansche Holzbohlen (Ausfachung) eingelegt. Wirtschaftlich, schnell, aber nicht wasserdicht, daher für Baugruben über dem Grundwasser.\n- Bohrpfahlwand: dicht oder überschnitten gebohrte Stahlbetonpfähle bilden eine durchgehende Wand. Tragfähig und nahezu wasserdicht (überschnitten), geeignet bei beengten Verhältnissen und Grundwasser.\nWeitere Verfahren: Spundwand (eingerüttelte/gerammte Stahlprofile, wasserdicht) und Schlitzwand (in suspensionsgestütztem Schlitz betonierte Stahlbetonwand, sehr tragfähig und dicht). Tiefe Verbauwände werden zusätzlich rückverankert oder ausgesteift.",
  "source": "Baukonstruktion · Gründung und Keller · Frage 91",
  "sketch": false
 },
 {
  "id": "bk092",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Was gilt es zu beachten, wenn ein Gebäude tiefer als ein unmittelbar angrenzendes Nachbargebäude gegründet werden soll?",
  "answer": "Das Nachbarfundament trägt seine Last über einen gedachten Lastausbreitungskegel von etwa 45 Grad in den Boden ab. Liegt die neue, tiefere Gründungssohle innerhalb dieses Bereichs, würde der Aushub dem Nachbarn den tragenden Boden entziehen, das Nachbargebäude könnte sich setzen oder rutschen.\nMaßnahmen:\n- Die neue Sohle so anordnen, dass sie außerhalb der 45-Grad-Lastausbreitung des Nachbarfundaments bleibt, oder das Nachbargebäude unterfangen (z. B. abschnittsweise Unterfangung im Pilgerschrittverfahren, Düsenstrahl- oder Bohrpfahlunterfangung).\n- Abschnittsweise und in begrenzter Länge arbeiten, damit der Boden nie auf voller Länge frei steht (Reihenfolge beachten).\n- Erddruck durch Verbau sichern, Erschütterungen begrenzen, Setzungen messtechnisch überwachen (Monitoring/Beweissicherung am Nachbargebäude).",
  "source": "Baukonstruktion · Gründung und Keller · Frage 92",
  "sketch": false
 },
 {
  "id": "bk093",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Nennen Sie 3 Schutzziele der Abdichtung einer Kellerkonstruktion.",
  "answer": "Die Kellerabdichtung soll das erdberührte Bauwerk dauerhaft gegen Feuchte und Wasser schützen. Schutzziele:\n- Schutz gegen Feuchte und Wasser: Eindringen von Bodenfeuchte, Sickerwasser oder drückendem Wasser in die Konstruktion und die Innenräume verhindern.\n- Schutz der Konstruktion: Frostschäden, Durchfeuchtung des Mauerwerks und Korrosion der Bewehrung im Stahlbeton vermeiden, damit die Tragfähigkeit erhalten bleibt.\n- Nutzbarkeit und gesundes Raumklima: trockene, nutzbare Kellerräume sicherstellen und Schimmelbildung verhindern.\nDie Anforderungen und die Wahl des Abdichtungssystems richten sich nach dem Lastfall (Wasserbeanspruchung) und der geplanten Nutzung der Räume (DIN 18533).",
  "source": "Baukonstruktion · Gründung und Keller · Frage 93",
  "sketch": false
 },
 {
  "id": "bk094",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Skizzieren Sie den Anschluss eines unterkellerten Gebäudes (Stb.-Bodenplatte, einschalige Außenwand) an das Gelände mit allen für die Dichtigkeit nötigen Bauteilschichten.",
  "answer": "Die Skizze zeigt im Schnitt den Übergang von der erdberührten Kellerwand zur aufgehenden Wand am Geländeanschluss (Sockel).\nVon unten nach oben und außen nach innen darzustellen:\n- Sauberkeitsschicht (Magerbeton) unter der Stahlbeton-Bodenplatte, darunter kapillarbrechende Schicht (Kies/Schotter).\n- Stahlbeton-Bodenplatte, darauf bzw. außen umlaufend die Abdichtung, die als durchgehende Wanne von der Bodenplatte an der Außenseite der Kellerwand hochgeführt wird.\n- Erdberührte Stahlbeton- oder Mauerwerkswand mit außenliegender, vollflächiger Abdichtung (Bitumendickbeschichtung/Bahn), davor Schutzschicht und ggf. Perimeterdämmung, außen Drainage und Verfüllung.\n- Querschnittsabdichtung (waagerechte Sperrschicht) im Wandquerschnitt, um aufsteigende Feuchte zu sperren.\n- Sockelausbildung: Abdichtung mindestens etwa 30 cm über Oberkante Gelände hochführen, mit Sockelputz/Sockeldämmung, sauberem Abschluss und Spritzwasserschutz (Kiesstreifen).\nWichtig: Das Gelände fällt vom Gebäude weg, die Abdichtung läuft ohne Unterbrechung von der Bodenplatte über die Wand bis über Gelände.",
  "source": "Baukonstruktion · Gründung und Keller · Frage 94",
  "sketch": true
 },
 {
  "id": "bk095",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Skizzieren Sie eine Kellerwand einschließlich Arbeitsraum, Drainage und Verfüllung.",
  "answer": "Die Skizze zeigt im Schnitt die erdberührte Kellerwand mit der seitlichen Baugrube (Arbeitsraum) und der fachgerechten Hinterfüllung.\nDarzustellen:\n- Kellerwand auf Streifenfundament/Bodenplatte (Sauberkeitsschicht und kapillarbrechende Schicht unter der Platte).\n- Außenseite der Wand: Abdichtung, davor Schutzschicht und Perimeterdämmung, ganz außen eine Schutz-/Noppenbahn (Dränbahn) mit Vlies.\n- Arbeitsraum: der etwa 0,50 m breite Raum zwischen Wand und Baugrubenböschung/Verbau, der das Abdichten ermöglicht.\n- Drainage am Wandfuß: Ringdränrohr (DN 100) in einem Filterkies-/Kiespaket, mit Gefälle zum Sammelschacht/Vorfluter, neben dem Fundament und unterhalb der Kellersohle liegend, mit Filtervlies gegen Verschlämmung.\n- Verfüllung des Arbeitsraums: lagenweise verdichtetes, gut durchlässiges Material, oben mit gewachsenem Boden und vom Gebäude wegfallendem Gelände sowie Spritzwasserstreifen.\nDie Drainage führt das anfallende Sickerwasser ab und entlastet die Abdichtung vom Wasserdruck.",
  "source": "Baukonstruktion · Gründung und Keller · Frage 95",
  "sketch": true
 },
 {
  "id": "bk096",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Was versteht man unter einer „Drainage\" und welche Aufgabe hat sie?",
  "answer": "Eine Drainage ist eine Entwässerungsanlage entlang der erdberührten Bauteile, die anfallendes Sicker- und Niederschlagswasser sammelt und ableitet, bevor es sich vor der Kellerwand aufstauen kann.\nAufbau: ringförmig um das Gebäude verlegtes Dränrohr (DN 100) am Fundamentfuß, eingebettet in eine durchlässige Filterschicht (Kies, ummantelt mit Filtervlies), mit Mindestgefälle zu Kontrollschächten und einem Vorfluter oder einer Versickerung.\nAufgabe: Das Wasser wird abgeleitet, sodass der Lastfall von aufstauendem oder drückendem Wasser auf nichtstauendes Sickerwasser reduziert und die Abdichtung entlastet wird.\nDie Ausführung richtet sich nach DIN 4095. Eine Drainage ist nur sinnvoll bzw. zulässig bei wenig durchlässigem (bindigem) Boden und gesichertem Ablauf; sie ersetzt nicht die erforderliche Abdichtung.",
  "source": "Baukonstruktion · Gründung und Keller · Frage 96",
  "sketch": false
 },
 {
  "id": "bk097",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Was versteht man unter „Lastfällen\" in Bezug auf die Kellerabdichtung? Wovon hängen die Anforderungen ab?",
  "answer": "Lastfälle (Wasserbeanspruchungsklassen) beschreiben, welcher Art und welchem Druck das Wasser ausgesetzt ist, gegen das abgedichtet werden muss. Danach richtet sich das erforderliche Abdichtungssystem (DIN 18533).\n- Bodenfeuchte und nichtstauendes Sickerwasser: kapillar gebundene Feuchte bzw. Wasser, das in gut durchlässigem Boden frei zur Sohle abfließt. Geringste Beanspruchung.\n- Aufstauendes Sickerwasser: in wenig durchlässigem Boden staut sich Wasser zeitweilig vor dem Bauwerk und übt vorübergehend Druck aus.\n- Drückendes Wasser (von außen drückendes Wasser): das Bauteil liegt dauerhaft im Grundwasser, es herrscht ständiger Wasserdruck.\nDie Anforderungen hängen ab von der Bodenart (Durchlässigkeit), dem Bemessungswasserstand (höchster zu erwartender Grundwasserstand), der Einbindetiefe des Bauwerks sowie der geplanten Raumnutzung. Bei drückendem Wasser sind weiße oder schwarze Wanne erforderlich.",
  "source": "Baukonstruktion · Gründung und Keller · Frage 97",
  "sketch": false
 },
 {
  "id": "bk098",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Was versteht man unter einer „weißen Wanne\" und wann wird sie angewendet? Welche Fügepunkte sind besonders gegen Wasser zu sichern und welche Lösungen gibt es?",
  "answer": "Die weiße Wanne ist eine wasserundurchlässige Konstruktion aus WU-Beton (wasserundurchlässiger Beton), bei der Bodenplatte und Wände selbst abdichten. Eine zusätzliche außenliegende Hautabdichtung entfällt; der Beton begrenzt durch dichtes Gefüge und begrenzte Rissbreiten den Wasserdurchtritt.\nAnwendung: bei drückendem Wasser und hohem Grundwasserstand, ebenso wenn eine außen liegende Abdichtung schwer auszuführen oder dauerhaft zu warten wäre.\nBesonders zu sichernde Fügepunkte sind die Fugen und Durchdringungen, da der Beton selbst dicht ist:\n- Arbeitsfugen (zwischen Bodenplatte und Wand, zwischen Betonierabschnitten): Fugenbänder, Quellbänder oder nachträglich verpressbare Injektionsschläuche.\n- Dehn-/Bewegungsfugen: außen- oder innenliegende Fugenbänder.\n- Rohr- und Bauteildurchführungen: dichte Futterrohre/Dichtflansche.\nZusätzlich ist die Rissbreite über Bewehrung und Betontechnologie zu begrenzen.",
  "source": "Baukonstruktion · Gründung und Keller · Frage 98",
  "sketch": false
 },
 {
  "id": "bk099",
  "path": "baukonstruktion",
  "category": "Gründung und Keller",
  "question": "Was versteht man unter einer „schwarzen Wanne\"? Bis auf welche Höhe ist die Abdichtung hochzuführen?",
  "answer": "Die schwarze Wanne ist eine von außen vollflächig auf das Bauwerk aufgebrachte Hautabdichtung aus bituminösen Stoffen (Bitumenbahnen, kunststoffmodifizierte Bitumendickbeschichtung) oder Kunststoff-/Elastomerbahnen. Sie umschließt Bodenplatte und Wände wannenartig und hält dem anstehenden Wasser stand; der Name kommt von der schwarzen Bitumenfarbe.\nDie Abdichtung wird ohne Unterbrechung von der Sohle über die Wände geführt und ist am oberen Rand mindestens etwa 30 cm über den Bemessungswasserstand zu führen, im Sockelbereich mindestens etwa 30 cm über das fertige Gelände, damit Spritzwasser und Stauwasser nicht hinterlaufen.\nDa sie außen liegt, muss sie vor dem Verfüllen mit einer Schutzschicht gesichert werden und ist nach dem Hinterfüllen nicht mehr zugänglich. Bei drückendem Wasser muss sie vom Erddruck gegen das Bauwerk gepresst werden (Gegenkonstruktion).",
  "source": "Baukonstruktion · Gründung und Keller · Frage 99",
  "sketch": false
 },
 {
  "id": "bk100",
  "path": "baukonstruktion",
  "category": "Decken (2. Sem.)",
  "question": "Skizzieren Sie je eine Treppenöffnung in einer Holzbalkendecke in und gegen die Spannrichtung. Wie lassen sich bei Letzterer unterschiedliche Bauteilhöhen vermeiden?",
  "answer": "Zu zeichnen sind zwei Deckenausschnitte als Draufsicht mit der Balkenlage und der rechteckigen Treppenöffnung; die Spannrichtung der Balken ist mit Pfeil zu kennzeichnen.\n- Öffnung in Spannrichtung: Die Längsseiten der Öffnung liegen parallel zu den Balken. Es genügt, den Balkenabstand an der Öffnung zu vergrößern; die Balken laufen ungestört an der Öffnung vorbei, nur am Kopf der Öffnung ist ein quer liegender Wechsel nötig.\n- Öffnung gegen die Spannrichtung: Die Öffnung schneidet Balken durch. Die unterbrochenen Balken (Stichbalken) werden an einen quer eingesetzten Wechsel angeschlossen, der die Last auf die beiden seitlichen Trägerbalken (Bordbalken) überträgt. Diese Auswechslung ist zu beschriften.\nGleiche Bauteilhöhen erreicht man, indem der Wechsel und die seitlichen Trägerbalken in der gleichen Höhe wie die normalen Deckenbalken ausgeführt werden und die Lasten über bündig eingelassene Stahlschuhe (Balkenschuhe) statt über aufgesattelte, höhere Träger eingeleitet werden. So bleibt die Deckenebene oben und unten durchgehend eben.",
  "source": "Baukonstruktion · Decken (2. Sem.) · Frage 100",
  "sketch": true
 },
 {
  "id": "bk101",
  "path": "baukonstruktion",
  "category": "Decken (2. Sem.)",
  "question": "Welche bauphysikalischen Eigenschaften kennzeichnen Balkendecken aus Holz? Nennen Sie je 2 Vor- und Nachteile.",
  "answer": "Holzbalkendecken sind leichte Konstruktionen aus parallel gespannten Balken mit Beplankung; sie haben eine geringe flächenbezogene Masse.\nVorteile:\n- Geringes Eigengewicht und großes Verhältnis von Tragfähigkeit zu Gewicht; nachwachsender Baustoff mit günstiger CO2-Bilanz.\n- Trockene, schnelle Bauweise mit hohem Vorfertigungsgrad und guter Bearbeitbarkeit.\nNachteile:\n- Schlechter Schall- und besonders Trittschallschutz wegen der geringen Masse; Verbesserung nur über schwere Beschüttung, schwimmenden Estrich oder entkoppelte Schalen.\n- Größere Durchbiegung und Schwingungsanfälligkeit bei großen Spannweiten sowie geringerer Brandwiderstand und Feuchteempfindlichkeit (Quellen/Schwinden) im Vergleich zur Massivdecke.",
  "source": "Baukonstruktion · Decken (2. Sem.) · Frage 101",
  "sketch": false
 },
 {
  "id": "bk102",
  "path": "baukonstruktion",
  "category": "Decken (2. Sem.)",
  "question": "Skizzieren Sie eine Holz-Beton-Verbunddecke und bewerten Sie ihre konstruktiven Eigenschaften qualitativ.",
  "answer": "Die Skizze zeigt im Schnitt eine Holz-Beton-Verbunddecke: unten die Holzbalken oder eine Brettstapel-/Brettsperrholzplatte, darüber eine dünne Stahlbeton-Druckplatte, beide schubfest verbunden über Schubverbinder (Kerven mit eingeklebten Schrauben, Lochbleche oder Spezialverbinder). Die Bewehrung der Betonplatte und die Verbindungsmittel sind zu kennzeichnen.\nTragverhalten: Das Holz liegt unten in der Zugzone, der Beton oben in der Druckzone; durch den schubfesten Verbund wirken beide Querschnittsteile zusammen, der innere Hebelarm wächst.\nQualitative Bewertung:\n- Höhere Tragfähigkeit und Steifigkeit, kleinere Durchbiegung und größere mögliche Spannweiten als bei der reinen Holzbalkendecke.\n- Deutlich besserer Schall- und Trittschallschutz sowie Brandverhalten durch die zusätzliche Masse des Betons; die Betonplatte wirkt zugleich aussteifende Scheibe.\n- Nachteilig: höheres Eigengewicht als reine Holzdecke, Feuchteeintrag aus dem Frischbeton ins Holz, sorgfältige Ausbildung der Verbundfuge nötig.\nEinsatz häufig bei Aufstockungen und Sanierung von Holzbalkendecken.",
  "source": "Baukonstruktion · Decken (2. Sem.) · Frage 102",
  "sketch": true
 },
 {
  "id": "bk103",
  "path": "baukonstruktion",
  "category": "Flachdach",
  "question": "Skizzieren Sie den Aufbau eines Flachdachs als a) belüftetes Dach, b) nicht belüftetes Dach, c) Umkehrdach, d) begrüntes Dach. Erläutern Sie die Funktion der einzelnen Schichten.",
  "answer": "Vier Schnittskizzen mit Schichtenfolge von unten (innen) nach oben (außen), jeweils mit Gefälle mindestens 2 Prozent.\na) Belüftetes Dach (Kaltdach): Tragdecke, Dampfsperre, Wärmedämmung, darüber eine durchlüftete Luftschicht mit Zu- und Abluftöffnungen, dann die Schalung/Tragebene und die Abdichtung. Die belüftete Schicht führt Feuchte ab. Heute selten, da Bauhöhe und Anschlüsse aufwendig.\nb) Nicht belüftetes Dach (Warmdach): Tragdecke, Dampfsperre (unter der Dämmung, raumseitig), Wärmedämmung, darüber unmittelbar die Abdichtung. Die Dampfsperre verhindert Tauwasser in der Dämmung, die Abdichtung liegt oben und schützt gegen Wasser.\nc) Umkehrdach: Tragdecke, Abdichtung direkt auf dem Tragwerk, darüber die druckfeste, wasserunempfindliche Dämmung (extrudiertes Polystyrol, XPS), darauf ein Filtervlies und eine Auflast (Kies/Platten). Die Abdichtung liegt unter der Dämmung und ist dadurch vor Temperatur und mechanischer Last geschützt.\nd) Begrüntes Dach: Warmdachaufbau mit durchwurzelungsfester Abdichtung, darüber Schutzlage, Dränschicht, Filtervlies, Substrat und Bepflanzung. Extensiv (dünnes Substrat, Sedum, geringe Last) oder intensiv (dicker Aufbau, höhere Last, begehbar). Die Begrünung speichert Wasser, schützt die Abdichtung und verbessert das Mikroklima.",
  "source": "Baukonstruktion · Flachdach · Frage 103",
  "sketch": true
 },
 {
  "id": "bk104",
  "path": "baukonstruktion",
  "category": "Flachdach",
  "question": "Skizzieren Sie den Anschluss eines Flachdachs an eine aufgehende Wand inkl. aller wesentlichen Bauteilschichten.",
  "answer": "Die Schnittskizze zeigt den Wandanschluss eines Warmdachs an eine aufgehende Wand mit hochgezogener Abdichtung.\nDarzustellen, von innen nach außen:\n- Tragdecke, Dampfsperre, Wärmedämmung, Abdichtung (mit Gefälle mindestens 2 Prozent zum Ablauf).\n- An der aufgehenden Wand wird die Dachabdichtung als Hochzug an der Wand hochgeführt, mit einer Aufkantungs-/Anschlusshöhe von mindestens 15 cm über Oberkante des fertigen Belags bzw. der Kiesschüttung.\n- Oberer Abschluss des Hochzugs: mechanische Befestigung mit Klemmschiene und Abdeckung/Anschlussprofil oder eine Wandanschlussschiene, damit kein Wasser hinterläuft; darüber Wandbekleidung mit Tropfkante.\n- Im Eckbereich Kehlausbildung mit Dreikantleiste/Hohlkehle, damit die Bahn nicht knickt.\nAlle Schichten sind zu beschriften; der Hochzug muss durchgehend und wasserdicht an die Flächenabdichtung angeschlossen sein.",
  "source": "Baukonstruktion · Flachdach · Frage 104",
  "sketch": true
 },
 {
  "id": "bk105",
  "path": "baukonstruktion",
  "category": "Flachdach",
  "question": "Was versteht man unter „Rückstauhöhe\" im Bereich einer Terrassentür? Welche Maße sind einzuhalten? Worin besteht die Herausforderung für Gestaltung und Komfort? Skizzieren Sie einen Systemschnitt.",
  "answer": "Die Rückstauhöhe ist die Höhe, bis zu der sich Wasser auf der Dach-/Terrassenfläche aufstauen kann, etwa bei Starkregen, verstopftem Ablauf oder gefrorenem Belag. Die Abdichtung muss an der Türschwelle so hoch geführt werden, dass dieses Stauwasser nicht in den Innenraum läuft.\nMaße: Am Türanschluss ist die Abdichtung in der Regel mindestens 15 cm über Oberkante Belag hochzuführen. Bei barrierefreien, schwellenlosen Übergängen darf dieses Maß reduziert werden, wenn ergänzende Maßnahmen die Sicherheit herstellen: eine vorgelagerte Entwässerungsrinne (Rinnenrost) direkt vor der Tür, ein definiertes Gefälle weg von der Tür, ein Vordach sowie ein zusätzlicher Notüberlauf, damit der Wasserstand begrenzt bleibt.\nHerausforderung: Der hohe Hochzug widerspricht dem Wunsch nach einem schwellenlosen, barrierefreien und komfortablen Übergang nach außen. Man muss zwischen Dichtigkeit und Barrierefreiheit vermitteln.\nSystemschnitt: Türschwelle, darunter die Abdichtung mit Hochzug bzw. reduziertem Hochzug, davor die Entwässerungsrinne, der Belag auf Stelzlagern/Drän mit Gefälle, dahinter der Innenfußboden auf gleicher Höhe.",
  "source": "Baukonstruktion · Flachdach · Frage 105",
  "sketch": true
 },
 {
  "id": "bk106",
  "path": "baukonstruktion",
  "category": "Flachdach",
  "question": "Skizzieren Sie einen Dachrandabschluss eines Flachdachs mit Attika inkl. Bauteilschichten. Wovon hängen die Maße von Aufkantung und Tropfabstand ab?",
  "answer": "Die Schnittskizze zeigt den Dachrand mit hochgezogener Attika.\nSchichten und Elemente:\n- Warmdachaufbau: Tragdecke, Dampfsperre, Wärmedämmung, Abdichtung mit Gefälle.\n- Attikawand (aufgehend), außen gedämmt; die Dachabdichtung wird an der Innenseite der Attika als Hochzug hochgeführt, mindestens 15 cm über Oberkante des fertigen Belags/der Kiesschüttung.\n- Oben auf der Attika eine zur Dachseite geneigte Abdeckung (Attikablech/Metallabdeckung oder Abdeckplatte mit Gefälle nach innen), mit einer wasserführenden Schicht darunter.\n- An der Außenseite eine Tropfkante (Abkantung), die das ablaufende Wasser von der Fassade abhält.\nMaßabhängigkeiten:\n- Die Höhe der Aufkantung/des Hochzugs richtet sich nach dem Mindestmaß von 15 cm über Belag bzw. der zu erwartenden Rückstau-/Wasserstandshöhe und der Belagsdicke.\n- Der Tropfabstand (Überstand der Abdeckung und Abstand der Tropfkante zur Fassade) richtet sich nach dem Spritzwasser- und Verschmutzungsschutz der Fassade sowie der Windbeanspruchung; je höher das Gebäude und je empfindlicher die Fassade, desto größer der Überstand.",
  "source": "Baukonstruktion · Flachdach · Frage 106",
  "sketch": true
 },
 {
  "id": "bk107",
  "path": "baukonstruktion",
  "category": "Flachdach",
  "question": "Welche konstruktiven Möglichkeiten zur Ausbildung einer Gefälleschicht beim Flachdach kennen Sie? Beschreiben Sie Eigenschaften und Konsequenzen für Herstellung und Eigengewicht.",
  "answer": "Das Flachdach braucht ein Mindestgefälle von 2 Prozent (etwa 1,1 Grad), damit Wasser sicher zu den Abläufen fließt. Das Gefälle lässt sich auf mehreren Ebenen erzeugen:\n- Gefälleestrich/Gefällebeton auf der Tragdecke: einfach herzustellen und robust, aber hohes Eigengewicht, das die Tragkonstruktion belastet, und längere Trocknungszeit (Feuchteeintrag).\n- Gefälledämmung (keilförmig zugeschnittene Dämmplatten): erzeugt das Gefälle in der Dämmebene, geringes Gewicht und gleichzeitig Wärmeschutz, jedoch höherer Planungs- und Verlegeaufwand und teureres Material.\n- Gefälle in der Tragstruktur selbst: geneigt eingebaute Trapezbleche oder eine schräg betonierte/aufgelagerte Decke; spart Zusatzschichten, schränkt aber die Untersicht/Innengeometrie ein.\nKonsequenzen: Estrich/Beton ist günstig, aber schwer und nass; Gefälledämmung ist leicht und energetisch günstig, aber aufwendiger und teurer. Die Wahl hängt von Tragreserve, Bauhöhe, Wärmeschutz und Bauzeit ab.",
  "source": "Baukonstruktion · Flachdach · Frage 107",
  "sketch": false
 },
 {
  "id": "bk108",
  "path": "baukonstruktion",
  "category": "Flachdach",
  "question": "Skizzieren Sie in einer schematischen Dachaufsicht das Gefälle eines rechtwinkligen Flachdachs mit Innenentwässerung. Wie viele Dachabläufe sind mindestens erforderlich und warum?",
  "answer": "Die Draufsicht zeigt das rechteckige Dach mit Gefällepfeilen, die zu den innen liegenden Tiefpunkten weisen. Die Hauptgefälleflächen fallen mit mindestens 2 Prozent zu den Abläufen, dazwischen bilden Kehlen (Gefälle in der Tieflinie) die Entwässerungsrinnen; Grate trennen die Gefällefelder. Die Dachabläufe sitzen an den Tiefpunkten, nicht am Rand.\nMindestanzahl: Bei Innenentwässerung sind mindestens zwei Entwässerungsstellen vorzusehen, damit bei Verstopfung oder Wartung eines Ablaufs noch entwässert wird. Alternativ genügt ein Dachablauf, wenn zusätzlich eine getrennte Notentwässerung (zweiter Ablauf oder Notüberlauf) vorhanden ist. Das Dach darf nie nur über eine einzige Öffnung ohne Reserve entwässert werden, weil sonst ein Ausfall zum gefährlichen Wasseraufstau (Überlastung der Decke) führt.\nIn der Skizze daher mindestens zwei Abläufe (oder ein Ablauf plus Notüberlauf an der Attika) einzeichnen und beschriften.",
  "source": "Baukonstruktion · Flachdach · Frage 108",
  "sketch": true
 },
 {
  "id": "bk109",
  "path": "baukonstruktion",
  "category": "Flachdach",
  "question": "Welche Faktoren beeinflussen die Bemessung einer Flachdach-Entwässerung?",
  "answer": "Die Entwässerung wird auf den abzuführenden Regenwasserabfluss bemessen, der sich aus mehreren Faktoren ergibt:\n- Regenspende am Standort: die maßgebende Berechnungsregenspende (örtliche Niederschlagsintensität, l/(s·ha)), unterschieden nach Bemessungs- und Jahrhundertregen für die Notentwässerung.\n- Größe und Zuschnitt der wirksamen Dachfläche, einschließlich an das Dach angrenzender, mitentwässernder Wand-/Fassadenflächen.\n- Abflussbeiwert der Oberfläche: Kiesdach, begrüntes Dach oder glatte Abdichtung halten unterschiedlich viel Wasser zurück.\n- Anzahl, Lage und hydraulische Leistung der Dachabläufe und Fallleitungen sowie das Dachgefälle.\n- System der Entwässerung (Freispiegel oder Druckströmung/Saugsystem) und die vorzusehende Notentwässerung.\nDie Berechnung folgt den anerkannten Regeln der Technik (Normen für die Gebäude- und Grundstücksentwässerung).",
  "source": "Baukonstruktion · Flachdach · Frage 109",
  "sketch": false
 },
 {
  "id": "bk110",
  "path": "baukonstruktion",
  "category": "Flachdach",
  "question": "Was versteht man unter einer „Notentwässerung\"? Welche konstruktiven Möglichkeiten für deren Ausführung kennen Sie?",
  "answer": "Die Notentwässerung ist eine von der Hauptentwässerung getrennte, zweite Entwässerungsebene, die anspringt, wenn die Hauptabläufe ausfallen oder bei Starkregen überlastet sind. Sie verhindert, dass sich Wasser bis zur statischen Überlastung der Dachdecke aufstaut, und begrenzt den Wasserstand auf ein unkritisches Maß.\nKennzeichen: Die Notentwässerung wird frei auf eine schadlos überflutbare Fläche entwässert (sichtbar ins Freie), nicht an die Grundleitung/Kanalisation angeschlossen, und ihre Einlaufhöhe liegt etwas über der der Hauptabläufe, sodass sie erst bei Aufstau wirkt.\nKonstruktive Möglichkeiten:\n- Notüberläufe (Speier) durch die Attika, die das Stauwasser frei vor die Fassade abgeben.\n- Zusätzliche Notabläufe mit Anstauelement und separater, frei auslaufender Leitung neben den Hauptabläufen.\nDie Notentwässerung wird auf den seltenen Starkregen (Jahrhundertregen) bemessen.",
  "source": "Baukonstruktion · Flachdach · Frage 110",
  "sketch": false
 },
 {
  "id": "bk111",
  "path": "baukonstruktion",
  "category": "Flachdach",
  "question": "Was ist beim Anschluss einer Brandwand an ein Flachdach zu beachten? Skizzieren Sie zwei Möglichkeiten der konstruktiven Durchbildung.",
  "answer": "Eine Brandwand muss die Brandausbreitung über das Dach hinweg auf den Nachbarabschnitt verhindern. Daher ist sie aus nichtbrennbaren Baustoffen herzustellen, standsicher auch bei einseitigem Brand, und im Anschluss an das Flachdach besonders durchzubilden.\nZwei Lösungen, je als Schnittskizze:\n- Brandwand über Dach: Die Wand wird mindestens 30 cm über die Dachoberfläche hochgeführt (überdachgeführte Brandwand) und oben mit einer nichtbrennbaren Abdeckung versehen. Die Dachabdichtung wird beidseitig als Hochzug an die Wand angeschlossen (mindestens 15 cm), Anschluss mit Klemmschiene; Funke und Flamme können die Wand nicht überspringen.\n- Anschluss in Dachebene (ohne Überstand): Die Brandwand endet unter der Dachhaut, dafür wird das Dach beidseitig der Wand über eine ausreichende Breite mit nichtbrennbaren Schichten (z. B. Mineralwolle-Dämmung statt brennbarer Dämmung, nichtbrennbare Auflast) ausgeführt und die Durchdringungen brandschutztechnisch geschlossen. Diese Lösung erfordert den Nachweis, dass der Brand nicht über die Dachfläche überspringt.\nIn beiden Fällen sind Materialien, Hochzugshöhe und die nichtbrennbare Ausbildung im Anschlussbereich zu beschriften.",
  "source": "Baukonstruktion · Flachdach · Frage 111",
  "sketch": true
 },
 {"id":"sz001","path":"staedtebau2","category":"Benevolo · Stadt des 19. Jahrhunderts","question":"Leonardo Benevolo, „Die ‚post-liberale‘ Stadt“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Nach 1848 einigen sich Verwaltung und Grundbesitz: Die Stadt baut Straßen und Leitungen, die Eigentümer bebauen den Rest. Dieses Modell, vollendet in Haussmanns Paris, prägt unsere Städte bis heute.\n**Hauptthesen**\n- Die post-liberale Stadt ist ein Kompromiss: Die öffentliche Hand kontrolliert das Netz, die Privaten kontrollieren die Grundstücke.\n- Gewinne werden privatisiert, Infrastrukturkosten vergesellschaftet. Die Stadtform dient zuerst den Grundbesitzern.\n- Die Grenze zwischen öffentlich und privat, also die Straßenfront, erzeugt die Grundstruktur der Stadt.\n- Die Mängel der Stadt treffen vor allem die Ärmeren. Die Stadt wird damit zum Instrument sozialer Diskriminierung.\n- Technik und Kunst werden getrennt: Techniker lösen Teilprobleme, Künstler gestalten die Oberfläche, niemand verantwortet das Ganze.\n- Öffentliches und privates Leben werden zu Gegensätzen. Anonymität wird zum Kennzeichen der Großstadt.","source":"Städtebau II · Leonardo Benevolo: Die „post-liberale“ Stadt (2000 (Die Geschichte der Stadt)) · Reader S. 1–10","sketch":false,"text":"benevolo"},
 {"id":"sz002","path":"staedtebau2","category":"Benevolo · Stadt des 19. Jahrhunderts","question":"Erklären Sie die Begriffe aus dem Text (Benevolo): Post-liberale Stadt · Primäre und sekundäre Infrastruktur · Straßenkorridor.","answer":"- **Post-liberale Stadt:** Stadtmodell nach 1848, in dem der Staat Infrastruktur und Bauregeln vorgibt und die Privaten innerhalb dieser Regeln frei bauen.\n- **Primäre und sekundäre Infrastruktur:** Primär: Straßen, Wasser, Kanal, Gas, Verkehr. Sekundär: Schulen, Krankenhäuser, Kasernen, Parks.\n- **Straßenkorridor:** Straße als Verkehrsschlauch mit geschlossener Bebauung und Läden im Erdgeschoss, später von Le Corbusier kritisiert.","source":"Städtebau II · Leonardo Benevolo: Die „post-liberale“ Stadt (2000 (Die Geschichte der Stadt)) · Reader S. 1–10","sketch":false,"text":"benevolo"},
 {"id":"sz003","path":"staedtebau2","category":"Benevolo · Stadt des 19. Jahrhunderts","question":"Wie teilen sich Verwaltung und private Eigentümer in der „post-liberalen“ Stadt die Zuständigkeit für den Boden auf? Welche Folge hat das für die Stadtkasse?","answer":"**Verwaltung:** besitzt nur das Minimum an Boden, das für Infrastruktur nötig ist (Straßen, Plätze, Bahn, Leitungen). Will sie Schulen oder Parks bauen, muss sie den Boden am freien Markt kaufen.\n**Eigentümer:** entscheiden allein über die Nutzung ihrer Grundstücke. Die Verwaltung wirkt nur indirekt über Bauvorschriften, etwa zu den Abmessungen der Häuser im Verhältnis zur Straße.\n**Folge:** Die Wertsteigerung durch Straßen und Leitungen geht an die Eigentümer, die Kosten bleiben bei der Stadt. Sie ist deshalb dauerhaft im Defizit.","source":"Städtebau II · Leonardo Benevolo: Die „post-liberale“ Stadt (2000 (Die Geschichte der Stadt)) · Reader S. 1–10","sketch":false,"text":"benevolo"},
 {"id":"sz004","path":"staedtebau2","category":"Benevolo · Stadt des 19. Jahrhunderts","question":"Welche Elemente umfasst der Umbau von Paris unter Haussmann (1851–1870)?","answer":"Voraussetzungen: Macht Napoleons III., Haussmann als Präfekt, gute Techniker, die Gesetze zu Enteignung (1840) und Gesundheit (1850).\n- **Straßennetz:** 95 km neue Straßen im Zentrum, 50 km alte verschwinden, weitere 70 km in der Peripherie.\n- **Primäre Infrastruktur:** Wasser, Kanalisation, Gasbeleuchtung, Pferdeomnibusse.\n- **Sekundäre Infrastruktur:** Schulen, Krankenhäuser, Kasernen und Parks, vor allem Bois de Boulogne (West) und Bois de Vincennes (Ost).\n- **Verwaltung:** Eingemeindungen und Gliederung in 20 Arrondissements.\n- **Gestaltung:** einheitliche Fassaden, Achsen, Monumente als Blickpunkte.","source":"Städtebau II · Leonardo Benevolo: Die „post-liberale“ Stadt (2000 (Die Geschichte der Stadt)) · Reader S. 1–10","sketch":true,"text":"benevolo"},
 {"id":"sz005","path":"staedtebau2","category":"Benevolo · Stadt des 19. Jahrhunderts","question":"Beschreiben Sie die räumliche Gliederung der post-liberalen Stadt vom Zentrum bis zum Rand.","answer":"- **Zentrum:** Häuser direkt an der Straßenfront, Läden im Erdgeschoss, darüber Wohnungen und Büros. Sehr dicht, laut, wenig Licht und Luft.\n- **Stadtrand zum Wohnen:** entweder Villen mit geringer Dichte für Wohlhabende oder mehrgeschossige Reihenhäuser mit hoher Dichte für untere Schichten.\n- **Vorstädtischer Ring:** Industrie, Lager und große Anlagen, eine Mischung aus Stadt und Land, die mit dem Wachstum weiter nach außen rückt.\n- **Korrekturen:** öffentliche Parks als Ersatz für die ferne Landschaft und öffentlich finanzierte Arbeitersiedlungen.","source":"Städtebau II · Leonardo Benevolo: Die „post-liberale“ Stadt (2000 (Die Geschichte der Stadt)) · Reader S. 1–10","sketch":true,"text":"benevolo"},
 {"id":"sz006","path":"staedtebau2","category":"Benevolo · Stadt des 19. Jahrhunderts","question":"Wie verändert sich laut Benevolo das Verhältnis von öffentlichem und privatem Leben in der bürgerlichen Stadt?","answer":"Früher waren beide Bereiche miteinander verbunden, jetzt werden sie zu Gegensätzen.\n- **Privat:** Wohnungen, Büros und Werkstätten sind voneinander abgeschottet. Hier entfaltet sich Individualität.\n- **Öffentlich:** Auf Gehsteigen und Boulevards geht der Einzelne in der Masse unter, niemand kennt den anderen.\n- Feste und Veranstaltungen ziehen in geschlossene Räume wie Theater und Salons und werden exklusiver.\nErgebnis ist die **anonyme Metropole**, wie sie Baudelaire, Zola und die Impressionisten schildern. Verbindung: Richard Sennett beschreibt den Verfall des öffentlichen Lebens ausführlicher.","source":"Städtebau II · Leonardo Benevolo: Die „post-liberale“ Stadt (2000 (Die Geschichte der Stadt)) · Reader S. 1–10","sketch":false,"text":"benevolo"},
 {"id":"sz007","path":"staedtebau2","category":"Niemann, Schädler · Brachen und Transformation","question":"Beate Niemann, Priscilla Schädler, „Post-industrial Urban Planning – The Revitalization of de-urban spaces“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Brachen und Restflächen sind kein Schaden, sondern Motoren der Erneuerung. Planung soll robuste räumliche Rahmen mit offenen Regeln schaffen: eine „offene Ganzheit“ statt fertiger Pläne.\n**Hauptthesen**\n- Brüche im Stadtgewebe sind Chancen für neue städtische Ausdrucksformen, keine Bedrohung.\n- Brachen sind Motoren der Stadterneuerung, wenn sie vom Hindernis zum Verbinder werden.\n- Der Stadtraum ist der dauerhafte Rahmen, die Bebauung darf sich ändern.\n- Gute Planung gibt Regeln und Rahmen vor und bleibt offen („open wholeness“).\n- Auch kleine Eingriffe von unten und Zwischennutzungen erzeugen nachhaltige Urbanität.\n- Stadtraum und Innenraum gehören zusammen und sollen als Einheit gelesen werden.","source":"Städtebau II · Beate Niemann, Priscilla Schädler: Post-industrial Urban Planning – The Revitalization of de-urban spaces (2011) · Reader S. 11–16","sketch":false,"text":"niemann-schaedler"},
 {"id":"sz008","path":"staedtebau2","category":"Niemann, Schädler · Brachen und Transformation","question":"Erklären Sie die Begriffe aus dem Text (Niemann, Schädler): De-urban spaces · Metrozonen · Open wholeness (offene Ganzheit) · Reclaimed Spaces.","answer":"- **De-urban spaces:** Brachen und Restflächen ehemaliger Industrie, Häfen, Bahnen oder Militärareale, die aus dem Stadtzusammenhang gefallen sind.\n- **Metrozonen:** Fleckenteppich aus Rand- und Restflächen zwischen Zentrum und Peripherie, eine neue Form der Zwischenstadt.\n- **Open wholeness (offene Ganzheit):** Struktur, die als Ganzes lesbar ist und trotzdem Veränderung und Widerspruch zulässt.\n- **Reclaimed Spaces:** Lücken in der Stadt, die durch informelle Nutzung, Organisation und Kommunikation zurückgewonnen werden.","source":"Städtebau II · Beate Niemann, Priscilla Schädler: Post-industrial Urban Planning – The Revitalization of de-urban spaces (2011) · Reader S. 11–16","sketch":false,"text":"niemann-schaedler"},
 {"id":"sz009","path":"staedtebau2","category":"Niemann, Schädler · Brachen und Transformation","question":"Was bedeutet „open wholeness“ (offene Ganzheit) bei Niemann und Schädler? Woran machen sie den Begriff fest?","answer":"**Offene Ganzheit** heißt: Die Stadt hat einen klaren räumlichen Rahmen und Regeln, bleibt aber veränderbar und verträgt Widersprüche.\n- Bild dafür sind die abstrakten Gemälde **Gerhard Richters**: Brüche sind sichtbar, das Bild wirkt dennoch als Einheit. Wichtig ist der Prozess, nicht das fertige Produkt.\n- Städtische Beispiele: das Raster von **Manhattan** und **Cerdàs Ensanche** in Barcelona nehmen neue Bauten auf, ohne ihre Struktur zu verlieren.\n- Für die Planung folgt daraus: Regeln und Rahmen statt fertiger Endzustände.","source":"Städtebau II · Beate Niemann, Priscilla Schädler: Post-industrial Urban Planning – The Revitalization of de-urban spaces (2011) · Reader S. 11–16","sketch":false,"text":"niemann-schaedler"},
 {"id":"sz010","path":"staedtebau2","category":"Niemann, Schädler · Brachen und Transformation","question":"Wie wird eine städtische Barriere zum Verbinder? Nennen Sie Beispiele für umgenutzte Infrastruktur.","answer":"Stillgelegte oder verlagerte Infrastruktur wird als öffentlicher Freiraum zugänglich gemacht und verknüpft getrennte Quartiere.\n- **Promenade Plantée, Paris** und **High Line, New York:** Hochbahntrassen werden zu begrünten Fußwegen und stoßen Erneuerung im Umfeld an.\n- **Big Dig, Boston:** Die Hochstraße kommt unter die Erde, darüber entstehen Freiräume, die Innenstadt ist wieder mit dem Wasser verbunden.\n- **Passeig García Fària, Barcelona:** Autos nach unten, Grünflächen nach oben, Verbindung von Stadt und Meer.","source":"Städtebau II · Beate Niemann, Priscilla Schädler: Post-industrial Urban Planning – The Revitalization of de-urban spaces (2011) · Reader S. 11–16","sketch":false,"text":"niemann-schaedler"},
 {"id":"sz011","path":"staedtebau2","category":"Niemann, Schädler · Brachen und Transformation","question":"Vergleichen Sie Central Park und das Platzprogramm von Lyon als Freiraumstrategien.","answer":"- **Central Park, New York:** ein großer, klar begrenzter Freiraum im Raster. Er prägt die Struktur der Stadt und verbindet unterschiedliche soziale Gruppen. Er steht für das ältere, feste Modell.\n- **Lyon (seit 1989):** über 150 Plätze im ganzen Stadtgebiet. Gemeinsame Regeln zu Material, Pflanzen und Ausstattung geben Zusammenhalt, jeder Platz bleibt eigenständig. Dazu kommen Licht-, Grün-, Fluss- und Farbplan.\n**Unterschied:** ein einzelner großer Körper gegen ein offenes Netz nach Regeln. Lyon entspricht der Idee der offenen Ganzheit.","source":"Städtebau II · Beate Niemann, Priscilla Schädler: Post-industrial Urban Planning – The Revitalization of de-urban spaces (2011) · Reader S. 11–16","sketch":false,"text":"niemann-schaedler"},
 {"id":"sz012","path":"staedtebau2","category":"Niemann, Schädler · Brachen und Transformation","question":"Was lässt sich aus dem Navarinou-Park in Athen lernen?","answer":"Ein Parkplatz in einem sehr dichten Viertel sollte bebaut werden. Anwohner besetzten ihn 2009 und machten ihn zu Garten, Spielplatz und Treffpunkt mit Kino, Vorträgen und Versammlungen, ohne Architekt:innen.\n**Lehre:** Stadtraum lässt sich auch durch Organisation und Kommunikation zurückgewinnen, nicht nur durch Bauen. Solche kleinen Projekte von unten brauchen wenig Geld, schließen Lücken und stärken das soziale Leben. Damit sie bleiben, helfen einfache Regeln und eine rechtliche Absicherung.","source":"Städtebau II · Beate Niemann, Priscilla Schädler: Post-industrial Urban Planning – The Revitalization of de-urban spaces (2011) · Reader S. 11–16","sketch":false,"text":"niemann-schaedler"},
 {"id":"sz013","path":"staedtebau2","category":"Fingerhuth · Transformation","question":"Carl Fingerhuth, „Notes On The Transformations Of Cities“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Nach der Moderne geht es nicht mehr um Kontrolle und Neubau, sondern um die Balance von Wandel und Kontinuität. Mittelgroße europäische Städte können das besonders gut, weil Politik und Bürger nah beieinander sind.\n**Hauptthesen**\n- Die Identität einer Stadt entsteht aus ihren kulturellen Schichten.\n- Planer:innen sind keine Propheten, sondern Übersetzer und Hebammen gesellschaftlicher Werte.\n- Grammatik ist wichtiger als Orthografie: Die Beziehungen zwischen den Elementen zählen mehr als die einzelnen Bauten.\n- Stadtplanung ist Domino, nicht Puzzle: Regeln und Ziele statt Endbild.\n- Jede Transformation balanciert Pole: zu viel Wandel zerstört, zu wenig lähmt.\n- Die „Europäische Stadt“ ist kein Exportmodell. Der Ort bestimmt, was passt.","source":"Städtebau II · Carl Fingerhuth: Notes On The Transformations Of Cities (2009) · Reader S. 17–21","sketch":false,"text":"fingerhuth"},
 {"id":"sz014","path":"staedtebau2","category":"Fingerhuth · Transformation","question":"Erklären Sie die Begriffe aus dem Text (Fingerhuth): Gestalt · Kulturelle Schichten · Grammatik und Orthografie.","answer":"- **Gestalt:** Mehr als Form: eine Ganzheit mit Bedeutung, Geschichte und kulturellem Zusammenhang, verwandt mit dem Genius Loci.\n- **Kulturelle Schichten:** Ablagerungen verschiedener Epochen, deren Zusammenspiel einer Stadt ihre eigene Identität gibt.\n- **Grammatik und Orthografie:** Grammatik: Hierarchie der öffentlichen Räume, Lage und Maßstab der Bauten. Orthografie: das einzelne Gebäude als „Wort“.","source":"Städtebau II · Carl Fingerhuth: Notes On The Transformations Of Cities (2009) · Reader S. 17–21","sketch":false,"text":"fingerhuth"},
 {"id":"sz015","path":"staedtebau2","category":"Fingerhuth · Transformation","question":"Nennen und erklären Sie Fingerhuths vier Strategien der Stadttransformation.","answer":"1. **Vom Kontrollieren zum Sich-Kümmern:** Planer:innen sind Übersetzer oder Hebammen gesellschaftlicher Werte, keine Propheten einer Idealstadt.\n2. **Vom Rechtlichen zum Politischen:** Dialog zwischen Betroffenen und Fachleuten statt starrer Vorschriften; schrittweise, rückgekoppelte Prozesse statt linearer.\n3. **Grammatik vor Orthografie:** Das Gefüge der öffentlichen Räume und Bauten zählt mehr als das einzelne Objekt.\n4. **Respekt vor der lokalen Situation:** keine universelle Doktrin. Gegenbeispiel ist die nach China verkaufte „Europäische Stadt“ mit Ost-West-Wohnungen, obwohl Feng-Shui die Südausrichtung verlangt.","source":"Städtebau II · Carl Fingerhuth: Notes On The Transformations Of Cities (2009) · Reader S. 17–21","sketch":false,"text":"fingerhuth"},
 {"id":"sz016","path":"staedtebau2","category":"Fingerhuth · Transformation","question":"Was meint Fingerhuth mit dem Vergleich von Puzzle und Domino?","answer":"- **Puzzle = Moderne:** Es gibt ein fertiges Bild. Planung legt es fest und sorgt dafür, dass jeder Schritt dazu passt. Ist das Bild fertig, ist das Spiel aus.\n- **Domino = heute:** Es gibt Ziele und Regeln, aber kein festes Endbild. Alle Beteiligten (Bewohner, Investoren, Eigentümer, Politik) spielen mit, Regeln lassen sich gemeinsam ändern, das Spiel endet nie.\nEntscheidungen sind nicht richtig oder falsch, sondern günstig oder ungünstig. Ähnlich denken Niemann/Schädler (offene Ganzheit) und Christiaanse (Regie mit offenem Ende).","source":"Städtebau II · Carl Fingerhuth: Notes On The Transformations Of Cities (2009) · Reader S. 17–21","sketch":false,"text":"fingerhuth"},
 {"id":"sz017","path":"staedtebau2","category":"Fingerhuth · Transformation","question":"Warum haben mittelgroße europäische Städte laut Fingerhuth besondere Chancen?","answer":"- Ihre überschaubare Größe bringt **Politik und Bürger** näher zusammen, Bedürfnisse kommen schneller an.\n- Ihre **kulturellen Schichten** sind noch ablesbar und geben eine starke Identität.\n- Demokratische Prozesse mit kulturellem Bewusstsein sind möglich, in Megastädten kaum.\n- Sie können **Global und Lokal**, Erneuerung und Kontinuität ausbalancieren. Auch Megastädte zerfallen in der Wahrnehmung wieder in Teilstädte mit eigener Identität, etwa Brooklyn oder SoHo.","source":"Städtebau II · Carl Fingerhuth: Notes On The Transformations Of Cities (2009) · Reader S. 17–21","sketch":false,"text":"fingerhuth"},
 {"id":"sz018","path":"staedtebau2","category":"Sieverts · Zwischenstadt","question":"Thomas Sieverts, „Zwischenstadt: Zwischen Ort und Welt, Raum und Zeit, Stadt und Land“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Die Stadtregion ist längst unser gemeinsamer Lebensraum, wir haben aber kein inneres Bild von ihr. Erst wenn die Zwischenstadt lesbar und begreifbar wird, kann sie Heimat und politischer Raum werden.\n**Hauptthesen**\n- Stadtregionen wachsen zu einem einheitlichen Lebensraum zusammen und sollten arbeitsteilig statt konkurrierend handeln.\n- Unsichere Lebensläufe machen den großen regionalen Arbeits-, Bildungs- und Kulturmarkt unverzichtbar.\n- Gerade deshalb braucht es eine neue, haltgebende Bindung an den konkreten Ort.\n- Ökologische Probleme erzwingen regionale Kooperation, und die gelingt nur mit einem positiven Bild der Region.\n- Ohne Ausgleich zerfällt die Region in sozial getrennte, abgeschottete Teilstädte.\n- Eine Region entfaltet ihren Reichtum nur, wenn sie auch als Innenbild im Kopf präsent ist.\n- Zusammengehörigkeit braucht eigene Erfahrung und eine demokratisch legitimierte regionale Selbstverwaltung.","source":"Städtebau II · Thomas Sieverts: Zwischenstadt: Zwischen Ort und Welt, Raum und Zeit, Stadt und Land (1997) · Reader S. 23–25","sketch":false,"text":"sieverts"},
 {"id":"sz019","path":"staedtebau2","category":"Sieverts · Zwischenstadt","question":"Erklären Sie die Begriffe aus dem Text (Sieverts): Zwischenstadt · Lesbarkeit und Begreifbarkeit · Innenbild.","answer":"- **Zwischenstadt:** Verstädterte Landschaft bzw. verlandschaftete Stadt zwischen altem Kern und offener Landschaft, zwischen Ort und Welt, Raum und Zeit, Stadt und Land.\n- **Lesbarkeit und Begreifbarkeit:** Voraussetzung dafür, dass Menschen die Region als eigenen Lebensraum wahrnehmen und mitgestalten.\n- **Innenbild:** Vorstellung der Region im Kopf, vergleichbar mit der Mental Map von Kevin Lynch, nur im regionalen Maßstab.","source":"Städtebau II · Thomas Sieverts: Zwischenstadt: Zwischen Ort und Welt, Raum und Zeit, Stadt und Land (1997) · Reader S. 23–25","sketch":false,"text":"sieverts"},
 {"id":"sz020","path":"staedtebau2","category":"Sieverts · Zwischenstadt","question":"Was versteht Thomas Sieverts unter „Zwischenstadt“?","answer":"Die **Zwischenstadt** ist der verstädterte Raum zwischen historischem Kern und offener Landschaft, in dem ein großer Teil der Menschen lebt und arbeitet. Der Titel nennt drei Zwischenlagen:\n- zwischen **Ort und Welt:** zwischen anschaulichem Lebensort und globalem Markt,\n- zwischen **Raum und Zeit:** Entfernungen werden in Minuten gedacht,\n- zwischen **Stadt und Land:** der Gegensatz löst sich auf.\nSieverts bewertet sie nicht als Unfall, sondern als Lebensraum, der Aufmerksamkeit, Gestaltung und ein eigenes Bild braucht.","source":"Städtebau II · Thomas Sieverts: Zwischenstadt: Zwischen Ort und Welt, Raum und Zeit, Stadt und Land (1997) · Reader S. 23–25","sketch":false,"text":"sieverts"},
 {"id":"sz021","path":"staedtebau2","category":"Sieverts · Zwischenstadt","question":"Warum ist die Lesbarkeit und Begreifbarkeit der Zwischenstadt für Sieverts mehr als eine „kulturelle Zutat“?","answer":"Weil davon praktische und politische Dinge abhängen:\n- **Kooperation:** Gemeinden ergänzen sich nur, wenn sie sich als Teil eines Ganzen verstehen.\n- **Ökologie:** Regionale Lösungen finden nur Zustimmung, wenn die Region positiv besetzt ist.\n- **Zusammenhalt:** Ein gemeinsames Bild wirkt dem Zerfall in abgeschottete Teilstädte entgegen.\n- **Halt:** In unsicheren Lebensverhältnissen kann der erlebbare Heimatort ein Anker sein.\nZiel ist, dass Gesellschaft und Raum im Alltag wieder zusammenpassen.","source":"Städtebau II · Thomas Sieverts: Zwischenstadt: Zwischen Ort und Welt, Raum und Zeit, Stadt und Land (1997) · Reader S. 23–25","sketch":false,"text":"sieverts"},
 {"id":"sz022","path":"staedtebau2","category":"Sieverts · Zwischenstadt","question":"Welche Gefahr sieht Sieverts mit Blick auf die USA, und was hält er dagegen?","answer":"**Gefahr:** Die Region zerfällt in Teilstädte nach Einkommen und Lebensstil. In den USA schotten sich wohlhabende Gemeinschaften ab, nutzen kaum kommunale Dienste und zahlen dafür auch nicht. Der öffentliche Raum dazwischen wird zum Niemandsland.\n**Dagegen:** ein Gefühl der Zusammengehörigkeit, das aus eigener Erfahrung, Neugier und Stolz wächst (z. B. Tourismus in der eigenen Region), ausgleichende Finanzierung und eine demokratisch gewählte **regionale Selbstverwaltung**.","source":"Städtebau II · Thomas Sieverts: Zwischenstadt: Zwischen Ort und Welt, Raum und Zeit, Stadt und Land (1997) · Reader S. 23–25","sketch":false,"text":"sieverts"},
 {"id":"sz023","path":"staedtebau2","category":"Michaeli · Zwischenstadt","question":"Mark Michaeli, „Zwischenstadt – Netzstadt: Die Topologie Urbaner Systeme“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Städte sind komplexe Netze. Wer sie verstehen will, muss die Verknüpfungen untersuchen (Topologie), nicht nur die einzelnen Elemente. Sieverts liefert die Beobachtung, die Netzstadt-Methode das Werkzeug.\n**Hauptthesen**\n- Eine Stadt ist mehr als die Summe ihrer Teile, wichtige Eigenschaften entstehen erst im Zusammenspiel.\n- Kein einzelnes Fach kann die Stadt allein erklären. Städtebau muss interdisziplinär arbeiten.\n- Neue Urbanität zeigt sich in der Gestalt der Netze, nicht in einzelnen Objekten.\n- Topologische Analyse macht Systemgrenzen, Konflikte und Synergien sichtbar.\n- Planung braucht dynamische Instrumente statt eines statischen Kontextbegriffs.","source":"Städtebau II · Mark Michaeli: Zwischenstadt – Netzstadt: Die Topologie Urbaner Systeme (2004) · Reader S. 27–29","sketch":false,"text":"michaeli"},
 {"id":"sz024","path":"staedtebau2","category":"Michaeli · Zwischenstadt","question":"Erklären Sie die Begriffe aus dem Text (Michaeli): Emergierende Eigenschaften · Topologie · Netzstadt.","answer":"- **Emergierende Eigenschaften:** Merkmale eines Gesamtsystems, die in den Einzelteilen nicht sichtbar sind, sondern erst durch ihre Kombination entstehen.\n- **Topologie:** Lehre von den Lage- und Verknüpfungsbeziehungen. Gefragt wird, was womit verbunden ist, nicht wie groß oder weit etwas ist.\n- **Netzstadt:** Modell und Methode von Oswald und Baccini (2003), um urbane Systeme zu analysieren und zu entwerfen.","source":"Städtebau II · Mark Michaeli: Zwischenstadt – Netzstadt: Die Topologie Urbaner Systeme (2004) · Reader S. 27–29","sketch":false,"text":"michaeli"},
 {"id":"sz025","path":"staedtebau2","category":"Michaeli · Zwischenstadt","question":"Welche drei Merkmale der Zwischenstadt hebt Michaeli nach Sieverts hervor?","answer":"1. Die Stadt wächst **in die Zwischenräume** bestehender Strukturen, der Gegensatz von Stadt und Landschaft löst sich auf.\n2. Sie **entzieht sich der Festlegung durch Planung**, weil sie sich ständig wandelt und umbaut.\n3. **Globale und lokale Maßstäbe** müssen neu ausbalanciert werden.\nDaraus leitet Sieverts einen nötigen Paradigmenwechsel der Planung ab. Ein fertiges Stadtmodell legt er bewusst nicht vor.","source":"Städtebau II · Mark Michaeli: Zwischenstadt – Netzstadt: Die Topologie Urbaner Systeme (2004) · Reader S. 27–29","sketch":false,"text":"michaeli"},
 {"id":"sz026","path":"staedtebau2","category":"Michaeli · Zwischenstadt","question":"Was ist das Netzstadt-Modell von Oswald und Baccini, und aus welchen vier Komponenten besteht es?","answer":"Ein Modell zur Analyse und Gestaltung urbaner Systeme. Es verbindet **Morphologie** (Form, Struktur) und **Physiologie** (Flüsse, Stoffwechsel) und arbeitet mit festgelegten Qualitätskriterien.\nVier Komponenten:\n- **Netzelemente**\n- **Aktivitäten**\n- **Schlüsselressourcen**\n- **Territorien**\nAblauf: zuerst Systemanalyse, dann Vereinfachung im Modell, daraus geeignete urbane Projekte ableiten. Es antwortet damit methodisch auf die Beobachtungen von Sieverts.","source":"Städtebau II · Mark Michaeli: Zwischenstadt – Netzstadt: Die Topologie Urbaner Systeme (2004) · Reader S. 27–29","sketch":true,"text":"michaeli"},
 {"id":"sz027","path":"staedtebau2","category":"Michaeli · Zwischenstadt","question":"Was leistet die topologische Untersuchung einer Stadt gegenüber der rein metrischen Beschreibung?","answer":"Die metrische Beschreibung misst Größen, Flächen und Abstände. Die **topologische** untersucht, wie Elemente verknüpft sind.\n- Sie hilft, die **Grenzen des Systems** und damit den Kontext eines Projekts zu bestimmen.\n- Sie deckt **Konflikte zwischen Nachbarschaften** und mögliche **Synergien** auf.\n- Sie erfasst die Leistungsfähigkeit von Netzen und Flüssen, z. B. im Verkehr.\nIn der Zwischenstadt ist das wichtig, weil deren Qualität in den Verbindungen steckt und nicht in einzelnen Bauten.","source":"Städtebau II · Mark Michaeli: Zwischenstadt – Netzstadt: Die Topologie Urbaner Systeme (2004) · Reader S. 27–29","sketch":false,"text":"michaeli"},
 {"id":"sz028","path":"staedtebau2","category":"Oswald · Urbanität","question":"Franz Oswald, „Die offene Stadt und ihre Gärten. Zur architektonischen Produktion von Urbanität“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Gute Stadtform ist gelebte Nachhaltigkeit. Ihr Leitbild ist die offene Stadt mit ihren Gärten: Bebautes und Unbebautes bilden ein gleichwertiges, durchlässiges Paar.\n**Hauptthesen**\n- Stadträume müssen zugleich Begegnung mit dem Fremden und Sicherheit bieten.\n- Urbanität entsteht aus dem Zusammenspiel von Dichte, Diversität und Infrastruktur.\n- Nachhaltigkeit braucht neben Ökologie, Ökonomie und Gerechtigkeit auch Ästhetik.\n- Stadt und Garten sind ein gleichwertiges Paar, ihre strikte Trennung ist überholt.\n- Grenzen sollen durchlässig und anpassungsfähig sein, sie verbinden und trennen.\n- Gute Stadtform ist ein Prozess und kein fertiger Zustand.","source":"Städtebau II · Franz Oswald: Die offene Stadt und ihre Gärten. Zur architektonischen Produktion von Urbanität (2011) · Reader S. 31–38","sketch":false,"text":"oswald"},
 {"id":"sz029","path":"staedtebau2","category":"Oswald · Urbanität","question":"Erklären Sie die Begriffe aus dem Text (Oswald): Räume der Plätze und Räume der Flüsse · Gute Stadtform · Architektur des Territoriums · Brache.","answer":"- **Räume der Plätze und Räume der Flüsse:** Zwei sich ergänzende Raumtypen: Aufenthalt und Ruhe gegenüber Bewegung und Verbindung.\n- **Gute Stadtform:** Strategie der Nachhaltigkeit, die Dichte, Vielfalt, durchlässige Grenzen und sinnliche Qualität verbindet.\n- **Architektur des Territoriums:** Der ständig umgeformte Fleckenteppich der Erdoberfläche, halb Natur-, halb Menschenwerk.\n- **Brache:** Fläche, die nicht mehr oder noch nicht genutzt wird und als Reserve dient.","source":"Städtebau II · Franz Oswald: Die offene Stadt und ihre Gärten. Zur architektonischen Produktion von Urbanität (2011) · Reader S. 31–38","sketch":false,"text":"oswald"},
 {"id":"sz030","path":"staedtebau2","category":"Oswald · Urbanität","question":"Welche drei Faktoren machen laut Oswald Urbanität aus? Erklären Sie sie kurz.","answer":"- **Dichte:** Einwohner, gebaute Nutzfläche, Arbeitsplätze oder Verkehr, bezogen auf eine Fläche zu einem Zeitpunkt. Sie ist die Voraussetzung.\n- **Diversität:** Anzahl unterschiedlicher Möglichkeiten, eine Funktion zu erfüllen, z. B. sich fortzubewegen, zu wohnen oder zu produzieren.\n- **Infrastruktur:** Erschließung und Ausstattung, die Räume und Aktivitäten verbinden und so ermöglichen oder behindern.\nErst ihr **Zusammenspiel** erzeugt Urbanität.","source":"Städtebau II · Franz Oswald: Die offene Stadt und ihre Gärten. Zur architektonischen Produktion von Urbanität (2011) · Reader S. 31–38","sketch":false,"text":"oswald"},
 {"id":"sz031","path":"staedtebau2","category":"Oswald · Urbanität","question":"Welches vierte Kriterium der Nachhaltigkeit fordert Oswald und warum?","answer":"Seit der Umweltkonferenz in Rio 1992 gelten **ecology, economy und equity** als gleichwertig. Oswald ergänzt **aesthetics**.\nBegründung: Umwelt wurde nur als Natur verstanden, Städte galten als Umweltzerstörer und nicht als Teil der Umwelt. Damit ging das seit der Antike gültige Kriterium der Schönheit verloren. Ohne sinnliche Qualität wird Stadt nicht angenommen, gepflegt und weitergebaut, sie ist also auch nicht dauerhaft.\nHinweis: Der Bezug zu Vitruvs venustas liegt nahe.","source":"Städtebau II · Franz Oswald: Die offene Stadt und ihre Gärten. Zur architektonischen Produktion von Urbanität (2011) · Reader S. 31–38","sketch":false,"text":"oswald"},
 {"id":"sz032","path":"staedtebau2","category":"Oswald · Urbanität","question":"Beschreiben Sie das Leitbild „Die offene Stadt und ihre Gärten“.","answer":"**Stadt** (bebauter Raum) und **Garten** (unbebauter Raum) bilden ein symbiotisches Paar in allen Maßstäben. Die Trennung durch die Industrialisierung wird aufgehoben.\nDrei gestalterische Leitideen:\n- Sie sind unterschiedliche, sich ergänzende Nachbarn in **leicht erreichbarer Nähe**.\n- Sie sind in ihren **Proportionen** aufeinander abgestimmt, je nach Dichte und Dynamik.\n- Beide bleiben **offen** und zeigen ihre Unterschiede und Verbindungen sinnlich erfahrbar.\nDie Stadt steht für Plätze und Speicher, der Garten für Flüsse von Luft, Licht und Wasser.","source":"Städtebau II · Franz Oswald: Die offene Stadt und ihre Gärten. Zur architektonischen Produktion von Urbanität (2011) · Reader S. 31–38","sketch":true,"text":"oswald"},
 {"id":"sz033","path":"staedtebau2","category":"Oswald · Urbanität","question":"Welche fünf Prinzipien guter Stadtform nennt Oswald?","answer":"1. **Symbiose:** Offene Stadt und Gärten gehören in allen Maßstäben zusammen.\n2. **Differenzieren und Integrieren:** Urbanität lebt davon, das Andere zu unterscheiden und zugleich aufzunehmen.\n3. **Flexible Grenzen:** Durchlass und Austausch statt Abschottung.\n4. **Sinnlich wahrnehmbare Gestaltung:** Urbane Qualität muss bewusst und einleuchtend geformt sein.\n5. **Kooperation und Verantwortung:** Urbanität ist immer auch politisch und lebt von der Beteiligung der Akteure.\nBild: eine **Bogenbrücke**, aus der kein Stein fehlen darf.","source":"Städtebau II · Franz Oswald: Die offene Stadt und ihre Gärten. Zur architektonischen Produktion von Urbanität (2011) · Reader S. 31–38","sketch":false,"text":"oswald"},
 {"id":"sz034","path":"staedtebau2","category":"Sonne · Urbanität","question":"Wolfgang Sonne, „Urbanität“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Urbanität ist ein Wertbegriff, der sich wandelt, aber nicht überholt ist. Sie umfasst acht Aspekte, von Kultur bis Gestaltung, und braucht dichte, gemischte, gut gestaltete Stadträume.\n**Hauptthesen**\n- Urbanität ist ein normativer Begriff und enthält das Versprechen eines besseren Lebens.\n- Der Begriff wandelt sich, bleibt aber gültig. Die Abgesänge auf die Urbanität haben sich nicht bewahrheitet.\n- Der Unterschied zwischen Stadt und Land besteht weiter und ist für urbanes Leben wichtig.\n- Urbanität braucht fußläufige, baulich gefasste Räume, bauliche Dichte und Nutzungsmischung.\n- Ohne gute Architektur bis ins Detail gibt es keine Urbanität.","source":"Städtebau II · Wolfgang Sonne: Urbanität (2014) · Reader S. 39–41","sketch":false,"text":"sonne"},
 {"id":"sz035","path":"staedtebau2","category":"Sonne · Urbanität","question":"Erklären Sie die Begriffe aus dem Text (Sonne): Urbanität · Urbanisierung · Urbanismus.","answer":"- **Urbanität:** Wertbegriff für die besonderen Qualitäten des Städtischen.\n- **Urbanisierung:** Sachliche Beschreibung der Verstädterung.\n- **Urbanismus:** Planender und gestaltender Zugriff auf die Stadt.","source":"Städtebau II · Wolfgang Sonne: Urbanität (2014) · Reader S. 39–41","sketch":false,"text":"sonne"},
 {"id":"sz036","path":"staedtebau2","category":"Sonne · Urbanität","question":"Grenzen Sie Urbanität, Urbanisierung und Urbanismus voneinander ab.","answer":"- **Urbanität:** Wertbegriff. Er bezeichnet die besonderen, erwünschten Qualitäten des Städtischen, auch als Haltung oder „Tugend“ der Stadtbürger.\n- **Urbanisierung:** beschreibender Begriff für Verstädterung und Stadtwachstum.\n- **Urbanismus:** das planende und gestaltende Eingreifen, also Stadtplanung und Städtebau.","source":"Städtebau II · Wolfgang Sonne: Urbanität (2014) · Reader S. 39–41","sketch":false,"text":"sonne"},
 {"id":"sz037","path":"staedtebau2","category":"Sonne · Urbanität","question":"Welche acht Aspekte umfasst Urbanität heute nach Wolfgang Sonne?","answer":"- **Kulturell:** Bildung und verfeinertes Leben, ein Bildungsversprechen für alle.\n- **Sozial:** Offenheit für verschiedene Schichten und Herkünfte, Individualität durch Trennung von privat und öffentlich.\n- **Politisch:** Selbstbestimmung der Stadtbürger, demokratische Strukturen.\n- **Ökonomisch:** vielfältige Produktion und Dienstleistung, Austausch über Märkte.\n- **Zeitlich:** Bewusstsein für Geschichte, ablesbare Schichten.\n- **Räumlich:** fußläufige, baulich gefasste Straßen und Plätze, Kontrast zur Landschaft.\n- **Funktional:** Mischung im Quartier und im Haus.\n- **Gestalterisch:** urbane Architektur bis ins Detail.\n**Merkhilfe:** vier Aspekte der Gesellschaft (Kultur, Soziales, Politik, Ökonomie) und vier der gebauten Stadt (Zeit, Raum, Funktion, Gestalt).","source":"Städtebau II · Wolfgang Sonne: Urbanität (2014) · Reader S. 39–41","sketch":false,"text":"sonne"},
 {"id":"sz038","path":"staedtebau2","category":"Sonne · Urbanität","question":"Worin unterscheiden sich die Positionen von Sonne und Sieverts zum Verhältnis von Stadt und Land?","answer":"- **Sieverts:** Der Gegensatz hat sich in der Zwischenstadt weitgehend aufgelöst. Die Stadtregion ist der reale Lebensraum, wir müssen lernen, sie zu lesen und zu gestalten.\n- **Sonne:** Die behauptete Auflösung ist Wunschdenken. Dichte Stadt und wenig bebaute Landschaft sollen klar verschieden bleiben, denn der Wechsel zwischen beiden gehört zur Urbanität.\nFolge für den Entwurf: Bei Sieverts die Qualifizierung des Dazwischen, bei Sonne die Stärkung der dichten, gefassten Stadt.","source":"Städtebau II · Wolfgang Sonne: Urbanität (2014) · Reader S. 39–41","sketch":false,"text":"sonne"},
 {"id":"sz039","path":"staedtebau2","category":"Roskamm · Dichte","question":"Nikolai Roskamm, „Bauliche Dichte. Eine Begriffsbestimmung.“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Dichte ist weder von sich aus gut noch schlecht. Der Begriff trägt zwei gegensätzliche Erzählungen in sich. Beide überschätzen, wie stark Planung über Dichte die Gesellschaft steuern kann.\n**Hauptthesen**\n- Es gibt keine allgemeingültig richtige Dichte.\n- Die Erzählungen von der schlechten und der guten Dichte bestehen bis heute nebeneinander.\n- Dichte sollte eher als Folge denn als Ursache gesellschaftlicher Entwicklung verstanden werden.\n- Das Planungsrecht trägt den Geist der Charta von Athen weiter und steht im Konflikt mit dem Leitbild der kompakten Stadt.\n- Mit dem Begriff Dichte wird Politik gemacht, auch ausgrenzende.","source":"Städtebau II · Nikolai Roskamm: Bauliche Dichte. Eine Begriffsbestimmung. (2016) · Reader S. 43–46","sketch":false,"text":"roskamm"},
 {"id":"sz040","path":"staedtebau2","category":"Roskamm · Dichte","question":"Erklären Sie die Begriffe aus dem Text (Roskamm): Bauliche Dichte · GRZ und GFZ · Moralische Dichte.","answer":"- **Bauliche Dichte:** Verhältnis von gebauter Masse zu Grundstücksfläche, im Recht als „Maß der baulichen Nutzung“.\n- **GRZ und GFZ:** Grundflächenzahl: überbaute Fläche geteilt durch Grundstücksfläche. Geschossflächenzahl: Summe der Geschossflächen geteilt durch Grundstücksfläche.\n- **Moralische Dichte:** Bei Durkheim der innere soziale Zusammenhalt einer Gesellschaft.","source":"Städtebau II · Nikolai Roskamm: Bauliche Dichte. Eine Begriffsbestimmung. (2016) · Reader S. 43–46","sketch":false,"text":"roskamm"},
 {"id":"sz041","path":"staedtebau2","category":"Roskamm · Dichte","question":"Stellen Sie die beiden Erzählungen von der „schlechten“ und der „guten“ Dichte gegenüber.","answer":"**Schlechte Dichte**\n- Vertreter: Malthus, Baumeister, klassische Moderne, Charta von Athen.\n- Argument: Zu viele Menschen auf zu wenig Raum machen krank und erzeugen Elend.\n- Folge: aufgelockerte, gegliederte Stadt, Obergrenzen im Baurecht.\n**Gute Dichte**\n- Vertreter: Durkheim, Chicago School, Jane Jacobs.\n- Argument: Dichte erzeugt Austausch, Zusammenhalt und lebendige Stadt.\n- Folge: kompakte Stadt der kurzen Wege, soziale und funktionale Mischung.\n**Gemeinsam** ist beiden die Annahme, dass Dichte die Ursache gesellschaftlicher Entwicklung sei. Genau das bezweifelt Roskamm.","source":"Städtebau II · Nikolai Roskamm: Bauliche Dichte. Eine Begriffsbestimmung. (2016) · Reader S. 43–46","sketch":false,"text":"roskamm"},
 {"id":"sz042","path":"staedtebau2","category":"Roskamm · Dichte","question":"Wie ist Dichte im deutschen Planungsrecht verankert, und welcher Widerspruch entsteht daraus?","answer":"- Seit den 1960er Jahren regeln Bundesbaugesetz (heute **BauGB**) und **BauNVO** Art und Maß der baulichen Nutzung.\n- Die BauNVO bestimmt u. a. **GRZ** und **GFZ** und nennt je Baugebietstyp Höchstwerte.\n- Funktionstrennung und Dichtebegrenzung entsprechen der Charta von Athen.\n**Widerspruch:** Die heutigen Leitbilder (kompakte Stadt, kurze Wege, Mischung) wollen Dichte herstellen, das Recht begrenzt sie. Die Lockerung zugunsten der Innenentwicklung hat den Konflikt nicht gelöst. Lockert die Planung weiter, verliert sie zugleich Einfluss.\nHinweis: Seit der BauNVO-Novelle 2021 sind die Werte Orientierungswerte statt fester Obergrenzen. Der Text von 2016 kennt das noch nicht.","source":"Städtebau II · Nikolai Roskamm: Bauliche Dichte. Eine Begriffsbestimmung. (2016) · Reader S. 43–46","sketch":false,"text":"roskamm"},
 {"id":"sz043","path":"staedtebau2","category":"Roskamm · Dichte","question":"Warum schlägt Roskamm vor, Dichte als Folge statt als Ursache zu betrachten?","answer":"Wer Dichte für die **Ursache** hält, glaubt, mit der richtigen Zahl die Gesellschaft lenken zu können. Das stützt das Bild des allwissenden Masterplaners.\nAls **Folge** gesehen, fragt man, welche Kräfte Dichte hervorbringen: Bodenmarkt, Politik, Wohnungsnot, Nutzung. Damit öffnet sich die Planungspraxis: weg von der Festlegung einer richtigen Dichte, hin zur Auseinandersetzung über die Bedingungen, unter denen sie entsteht.","source":"Städtebau II · Nikolai Roskamm: Bauliche Dichte. Eine Begriffsbestimmung. (2016) · Reader S. 43–46","sketch":false,"text":"roskamm"},
 {"id":"sz044","path":"staedtebau2","category":"Maas · Dichte","question":"Winy Maas, „Dichte – so viel wie möglich?“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Wenn die Menschheit weiter wächst, reicht die Fläche nicht. Maas (MVRDV) wirbt mit provokanten Szenarien für mehr Dichte und dafür, dass jemand Verantwortung für den Sprawl übernimmt.\n**Hauptthesen**\n- Wachsender Ressourcenbedarf zwingt langfristig zur Verdichtung oder zur Suche nach neuen Orten.\n- Provokation und Extrapolation sind Entwurfsmethoden, die neue Möglichkeiten sichtbar machen.\n- Eine dichte Stadt muss veränderbar sein, der Großteil des Bestands darf nicht zum Denkmal werden.\n- Regionen sollen sich ergänzen und Profil zeigen statt dieselben Angebote zu kopieren.\n- Sprawl ist ein Verantwortungsproblem: Niemand fühlt sich zuständig.","source":"Städtebau II · Winy Maas im Gespräch mit Jörg Seifert: Dichte – so viel wie möglich? (2006) · Reader S. 47–52","sketch":false,"text":"maas"},
 {"id":"sz045","path":"staedtebau2","category":"Maas · Dichte","question":"Erklären Sie die Begriffe aus dem Text (Maas): KM3 · Light Urbanism · Extrapolation.","answer":"- **KM3:** Studie von MVRDV zu einer dreidimensionalen, vertikal gestapelten Stadt für eine Million Menschen in einem Würfel mit fünf Kilometern Kantenlänge.\n- **Light Urbanism:** Studie zu leicht veränderbaren, wenig dauerhaften Siedlungsstrukturen als Gegenstück zur Verdichtung.\n- **Extrapolation:** Eine heutige Entwicklung wird rechnerisch zu Ende gedacht, um ihre Folgen sichtbar zu machen.","source":"Städtebau II · Winy Maas im Gespräch mit Jörg Seifert: Dichte – so viel wie möglich? (2006) · Reader S. 47–52","sketch":false,"text":"maas"},
 {"id":"sz046","path":"staedtebau2","category":"Maas · Dichte","question":"Mit welcher Begründung plädiert Winy Maas für höhere Dichte?","answer":"- **Wachstum:** Mehr Menschen mit höheren Ansprüchen brauchen mehr Raum, Nahrung, Mobilität und Freizeitflächen.\n- **Ressourcen:** Hätten alle den Verbrauch der USA, bräuchte es laut MVRDV gut vier Erden.\n- **Sprawl:** Zersiedelung verwandelt das Land in einen gleichförmigen Teppich und kostet Landschaft.\nFolgerung: neue Orte finden oder **verdichten**, und zwar dort, wo es wirksam ist, nicht überall gleich. Verdichtung heißt bei MVRDV auch **Stapeln und Mischen** in der dritten Dimension.","source":"Städtebau II · Winy Maas im Gespräch mit Jörg Seifert: Dichte – so viel wie möglich? (2006) · Reader S. 47–52","sketch":false,"text":"maas"},
 {"id":"sz047","path":"staedtebau2","category":"Maas · Dichte","question":"Welche Rolle spielt die Provokation in der Arbeit von MVRDV? Nennen Sie Beispiele.","answer":"Provokation ist ein **Weckruf**: Trends werden übertrieben weitergedacht, damit Regeln und Moralvorstellungen hinterfragt werden.\n- **PigCity:** Schweinezucht in gestapelten Türmen.\n- **KM3:** Stadt für eine Million Menschen im 5-km-Würfel.\n- **FARMAX:** Studie zu maximaler Dichte.\n- Künstliche Monde zur Erhöhung der Kapazität der Erde.\nMaas sieht auch die Kehrseite: Provokation kann verletzen und Partner verschrecken. Deshalb werden die Ideen an realen Projekten geprüft, z. B. an der Stapelung im niederländischen Expo-Pavillon Hannover 2000.","source":"Städtebau II · Winy Maas im Gespräch mit Jörg Seifert: Dichte – so viel wie möglich? (2006) · Reader S. 47–52","sketch":false,"text":"maas"},
 {"id":"sz048","path":"staedtebau2","category":"Maas · Dichte","question":"Wie passen „Light Urbanism“ und die Forderung nach Verdichtung zusammen?","answer":"Auf den ersten Blick widersprechen sie sich. Maas versteht sie als **dialektisches Paar**: Wer dichter bauen will, muss Veränderung zulassen.\nLight Urbanism fragt, ob wirklich alles Gebaute erhalten werden muss oder ob ein Großteil als veränderbar gelten kann. Leicht umbaubare Strukturen schaffen den Spielraum, den spätere Generationen für Transformation und Verdichtung brauchen.\nGegenposition im Reader: Lampugnani und sein Plädoyer für Dauerhaftigkeit.","source":"Städtebau II · Winy Maas im Gespräch mit Jörg Seifert: Dichte – so viel wie möglich? (2006) · Reader S. 47–52","sketch":false,"text":"maas"},
 {"id":"sz049","path":"staedtebau2","category":"Christiaanse · Brachen und Transformation","question":"Kees Christiaanse, „Die Stadt als Loft“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Alte Hafen- und Bahnflächen retten die Urbanität. Wie ein Loft bieten sie großzügige, robuste Räume, die man sich aneignen kann. Nicht das Programm zählt, sondern der starke Raum und ein offener Prozess.\n**Hauptthesen**\n- Neue Urbanität entsteht auf Brachen, nicht im Zentrum oder in der Peripherie.\n- Die Brache ist Nährboden für Netzwerke und darf nicht einfach vollgebaut werden.\n- Statt eines Endzustands braucht es Regie: stufenweise Entwicklung mit offenem Ende.\n- Robuste, großzügige Räume sind wertvoller als exakt auf ein Programm zugeschnittene.\n- Informelle Erstnutzer sind Katalysatoren einer nachhaltigen Mischung.\n- Radikale Mischung ist besser als strikte Trennung oder harmlose Doppelnutzung.","source":"Städtebau II · Kees Christiaanse: Die Stadt als Loft (2002) · Reader S. 53–58","sketch":false,"text":"christiaanse-loft"},
 {"id":"sz050","path":"staedtebau2","category":"Christiaanse · Brachen und Transformation","question":"Erklären Sie die Begriffe aus dem Text (Christiaanse): Waiting lands · Loft · Urban Catalyst · Stakeholder und Shareholder.","answer":"- **Waiting lands:** Brachen in Wartestellung, deren künftige Nutzung noch offen ist.\n- **Loft:** Großzügiger, charakteristischer Raum, der sich mit wenigen, wirksamen Mitteln aneignen lässt.\n- **Urban Catalyst:** Nutzung oder Akteur, der eine städtische Entwicklung anstößt, oft temporär und informell.\n- **Stakeholder und Shareholder:** Shareholder sind nur finanziell beteiligt, Stakeholder haben eigene Interessen vor Ort.","source":"Städtebau II · Kees Christiaanse: Die Stadt als Loft (2002) · Reader S. 53–58","sketch":false,"text":"christiaanse-loft"},
 {"id":"sz051","path":"staedtebau2","category":"Christiaanse · Brachen und Transformation","question":"Was bedeutet die Metapher „Die Stadt als Loft“?","answer":"Ein **Loft** ist ein großzügiger, charakteristischer Raum mit Licht, Höhe und Tiefe, den Nutzer mit wenigen Mitteln erobern. Christiaanse überträgt das auf Stadtquartiere in alten Hafen- und Bahnarealen:\n- Der **Freiraum** ist räumlich kräftig, gibt Orientierung und ist teils festgelegt, teils aneignungsfähig.\n- **Gebäude** sind robust statt neutral-flexibel und können sich mit der Nutzung verändern.\n- **Alte Materialien** wie Pflaster und Gleise kehren neu interpretiert zurück und geben historische Tiefe.\nDer Raum kommt zuerst, das Programm darf wechseln.","source":"Städtebau II · Kees Christiaanse: Die Stadt als Loft (2002) · Reader S. 53–58","sketch":false,"text":"christiaanse-loft"},
 {"id":"sz052","path":"staedtebau2","category":"Christiaanse · Brachen und Transformation","question":"Warum bieten laut Christiaanse weder Stadtzentrum noch Peripherie gute Bedingungen für neue Urbanität?","answer":"- **Zentrum:** zu teuer und dem Erlebniseinkauf überlassen.\n- **Peripherie:** zu anonym, zu weit entfernt, eindimensional und zu wenig dicht.\n- **Hafen- und Bahnbrachen** dazwischen liegen zentrumsnah, sind gut erschließbar, mischen Alt und Neu sowie Groß und Klein und lassen informelle Nutzung zu.\nVergleich: Sie spielen die Rolle, die früher Montmartre, das Quartier Latin oder SoHo hatten. Die Kehrseite ist die wandernde **Gentrifizierung**.","source":"Städtebau II · Kees Christiaanse: Die Stadt als Loft (2002) · Reader S. 53–58","sketch":false,"text":"christiaanse-loft"},
 {"id":"sz053","path":"staedtebau2","category":"Christiaanse · Brachen und Transformation","question":"Was zeigt das Beispiel der KNSM-Insel in Amsterdam?","answer":"Geplant war eine reine Wohnerweiterung. Einige alte Hallen waren aber besetzt: Bootsbauer, Theatergruppe, Händler, Klub. Stadt und Investoren mussten sie integrieren, eine Halle ging günstig an einen jungen Investor für kulturelle Nutzung mit kleinem Budget.\n**Ergebnis:** Diese Anfangsmischung machte die Insel zu einem eigenen urbanen Zentrum statt zu einem Schlafquartier.\n**Lehre:** Bestand und informelle Nutzer sind Katalysatoren. Planung soll sie einbinden statt räumen.","source":"Städtebau II · Kees Christiaanse: Die Stadt als Loft (2002) · Reader S. 53–58","sketch":false,"text":"christiaanse-loft"},
 {"id":"sz054","path":"staedtebau2","category":"Christiaanse · Brachen und Transformation","question":"Erklären Sie die Idee der „programmlosen Stadt“.","answer":"Gebäude werden besser, wenn sie **nicht genau auf eine Nutzung zugeschnitten** sind. Ein umgebauter Speicher ist für eine Agentur oft spannender als ein passgenauer Neubau.\n- Gründe: starke architektonische Charakteristik, großzügige Maße und ein gewisser Widerstand, den Nutzer überwinden müssen.\n- Gebäude und Programm passen sich gegenseitig an, das macht sie langlebig.\n- Historisch war das normal: Blöcke und öffentliche Bauten wurden bis ins frühe 20. Jahrhundert als Typen entworfen.\nVerbindung zur Gebäudelehre: nutzungsoffener gegenüber nutzungsspezifischem Raum.","source":"Städtebau II · Kees Christiaanse: Die Stadt als Loft (2002) · Reader S. 53–58","sketch":false,"text":"christiaanse-loft"},
 {"id":"sz055","path":"staedtebau2","category":"Christiaanse · Planungsinstrumente","question":"Kees Christiaanse, „Interventions in contemporary urban situations“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Eine Stadt lässt sich nicht entwerfen, nur begrenzt steuern. Wirksam ist eine Kombination aus strategischem Masterplan, Grand Projet, Entwicklungsgesellschaft und Prozesssteuerung.\n**Hauptthesen**\n- Die Stadt lässt sich nicht entwerfen, sondern nur in Grenzen steuern.\n- Europas Städte bilden ein gemeinsames Netz und ergänzen sich eher, als dass sie konkurrieren.\n- Zentralitäten sind die Ansatzpunkte, an denen Eingriffe wirken.\n- Die scheinbar chaotische Stadtlandschaft ist in Wahrheit übermäßig geregelt.\n- Große Projekte wirken nur im Rahmen einer Strategie und haben immer auch unvorhersehbare Folgen.\n- Vier Instrumente wirken am besten gemeinsam und zwischen Kontrolle und Laissez-faire.","source":"Städtebau II · Kees Christiaanse: Interventions in contemporary urban situations (2011) · Reader S. 59–65","sketch":false,"text":"christiaanse-interventions"},
 {"id":"sz056","path":"staedtebau2","category":"Christiaanse · Planungsinstrumente","question":"Erklären Sie die Begriffe aus dem Text (Christiaanse): Grand Projet · Zentralität · Teppichmetropole (carpet metropolis) · Hollow Core.","answer":"- **Grand Projet:** Großes, klar umrissenes Projekt, das wie ein chirurgischer Eingriff Veränderung auslöst.\n- **Zentralität:** Ort hoher städtischer Intensität, der über seine Umgebung hinaus wirkt.\n- **Teppichmetropole (carpet metropolis):** Westeuropa als zusammenhängendes Netz mittelgroßer Städte samt Zwischenräumen.\n- **Hollow Core:** Koolhaas’ Begriff für den verstädterten Raum zwischen Randstad, flämischem Städtedreieck und Ruhrgebiet.","source":"Städtebau II · Kees Christiaanse: Interventions in contemporary urban situations (2011) · Reader S. 59–65","sketch":false,"text":"christiaanse-interventions"},
 {"id":"sz057","path":"staedtebau2","category":"Christiaanse · Planungsinstrumente","question":"Welche vier Instrumente der Stadtentwicklung nennt Christiaanse?","answer":"1. **Strategischer Masterplan:** flexibler Rahmen und politische Vereinbarung statt starrem Zonenplan, vom regionalen Leitbild bis zum Quartier.\n2. **Grand Projet:** gezielter großer Eingriff mit Katalysatorwirkung, z. B. Øresundbrücke, Zuidas Amsterdam.\n3. **Entwicklungsgesellschaft:** kleine, unternehmerisch handelnde Einheit, z. B. Bilbao Ría 2000.\n4. **Prozesssteuerung:** Einbindung der Stakeholder und Rückkopplung.\nGemeinsam decken sie verschiedene Maßstäbe ab und mischen **Kontrolle und Freiheit** im passenden Verhältnis.","source":"Städtebau II · Kees Christiaanse: Interventions in contemporary urban situations (2011) · Reader S. 59–65","sketch":false,"text":"christiaanse-interventions"},
 {"id":"sz058","path":"staedtebau2","category":"Christiaanse · Planungsinstrumente","question":"Warum ist das „Wunder von Bilbao“ laut Christiaanse nicht allein dem Guggenheim-Museum zu verdanken?","answer":"Das Museum war nur ein Baustein und der wirksame **Katalysator** für das Bild der Stadt. Entscheidend war die umfassende räumliche und wirtschaftliche Neuausrichtung:\n- ein **Strategieplan** für die ganze Metropolregion, von lokalen Akteuren angestoßen und überwiegend lokal finanziert,\n- die schlanke Entwicklungsgesellschaft **Bilbao Ría 2000**, die Projekte umsetzte.\n**Lehre:** Ein Leuchtturm ohne Strategie erzeugt keinen Bilbao-Effekt.","source":"Städtebau II · Kees Christiaanse: Interventions in contemporary urban situations (2011) · Reader S. 59–65","sketch":false,"text":"christiaanse-interventions"},
 {"id":"sz059","path":"staedtebau2","category":"Christiaanse · Planungsinstrumente","question":"Erklären Sie die Bedeutung der Øresundbrücke als Beispiel für einen Eingriff mit unerwarteten Folgen.","answer":"Die Brücke zwischen Kopenhagen und Malmö war ein genau geplantes Verkehrsprojekt.\n**Unerwartete Folgen:** Viele Dänen zogen ins günstigere Schweden und pendelten nach Kopenhagen. Aus einer Kernstadt wurde eine internationale Agglomeration. Am Brückenkopf bildeten Flughafen und Ørestad eine neue Zentralität, die Region musste ihr Leitbild neu fassen.\n**Lehre:** Der Eingriff selbst ist kontrollierbar, seine Wirkungen sind es nicht. Planung muss nachsteuern können.","source":"Städtebau II · Kees Christiaanse: Interventions in contemporary urban situations (2011) · Reader S. 59–65","sketch":false,"text":"christiaanse-interventions"},
 {"id":"sz060","path":"staedtebau2","category":"Wall · Handel und Stadt","question":"Alex Wall, „The Shopping Centre As An Urban Innovator?“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Shopping Center sind umstritten, aber sie erfinden sich ständig neu. Richtig weiterentwickelt und kooperativ geplant könnten sie zu Bausteinen eines Netzes öffentlicher Räume werden.\n**Hauptthesen**\n- Shopping Center spiegeln gesellschaftlichen Wandel und treiben ihn an.\n- Von Gruen über Rouse zu Jerde verschiebt sich der Schwerpunkt vom Einkauf zum Erlebnis.\n- Konkurrenzdruck macht den Typ wandlungsfähiger als andere Bautypen.\n- Center-Cluster können in Megastädten der Anfang eines Netzes öffentlicher Räume sein.\n- Nachhaltige Entwicklung gelingt nur, wenn Entwickler, Stadt und Bevölkerung kooperieren.","source":"Städtebau II · Alex Wall: The Shopping Centre As An Urban Innovator? (2008) · Reader S. 67–71","sketch":false,"text":"wall"},
 {"id":"sz061","path":"staedtebau2","category":"Wall · Handel und Stadt","question":"Erklären Sie die Begriffe aus dem Text (Wall): Festival Marketplace · Urban Entertainment Center · Branded urban district.","answer":"- **Festival Marketplace:** Von James Rouse geprägter Typ: Einkauf, Gastronomie und Freizeit in historischer oder historisierender Kulisse.\n- **Urban Entertainment Center:** Einkaufszentrum mit Schwerpunkt Kino, Unterhaltung und inszeniertem Stadtraum.\n- **Branded urban district:** Stadtquartier, dessen Architektur und Raum eine Marke inszenieren, meist als öffentlich-private Partnerschaft.","source":"Städtebau II · Alex Wall: The Shopping Centre As An Urban Innovator? (2008) · Reader S. 67–71","sketch":false,"text":"wall"},
 {"id":"sz062","path":"staedtebau2","category":"Wall · Handel und Stadt","question":"Zeichnen Sie die Entwicklung des Shopping Centers von Gruen über Rouse zu Jerde nach.","answer":"- **Victor Gruen** (1950er): regionales Zentrum für die Vorstadt. Northland mit offenen Höfen, **Southdale** (1956) als erste überdachte, klimatisierte Mall. Der gemeinsame Raum wird zur Bühne.\n- **James Rouse** (1970er): **Festival Marketplace** in der Innenstadt, Einkauf plus Freizeit plus Geschichte, z. B. Boston 1976. Nutzung historischer Bauten, öffentlich-private Partnerschaft.\n- **Jon Jerde** (1980er/90er): Unterhaltung und Erlebnis im Zentrum, z. B. **Horton Plaza** in San Diego und CityWalk in Los Angeles. Kunden werden zu Akteuren auf einer Bühne.\nLinie: Versorgung, dann Erlebnis der Stadt, dann Inszenierung.","source":"Städtebau II · Alex Wall: The Shopping Centre As An Urban Innovator? (2008) · Reader S. 67–71","sketch":false,"text":"wall"},
 {"id":"sz063","path":"staedtebau2","category":"Wall · Handel und Stadt","question":"Welche Kritik wird am Shopping Center geübt, und welches Potenzial sieht Alex Wall?","answer":"**Kritik**\n- begrenzter Nutzungsmix, keine echte städtische Vielfalt\n- öffentlich wirkender Raum in Privatbesitz mit eigenen Regeln\n- Autoabhängigkeit, Abkehr vom Umfeld\n- künstliche Welt ohne soziale und politische Wirklichkeit\n**Potenzial**\n- hohe Beliebtheit und Frequenz\n- schnelle Anpassung, dadurch Raum für neue Funktionen wie Bildung, Kultur, Wohnen\n- in Partnerschaft geplant ein neues regionales Zentrum (Bern) oder Teil eines Netzes öffentlicher Räume (Jakarta)","source":"Städtebau II · Alex Wall: The Shopping Centre As An Urban Innovator? (2008) · Reader S. 67–71","sketch":false,"text":"wall"},
 {"id":"sz064","path":"staedtebau2","category":"Wall · Handel und Stadt","question":"Was schlägt Wall für die Shopping-Center-Cluster in Jakarta vor?","answer":"Die Center liegen oft direkt nebeneinander und sind praktisch die wichtigsten Treffpunkte der Stadt. Aus ihnen sollen echte **Subzentren** werden:\n- Räume **zwischen** den Gebäuden gestalten und mit den Nachbarquartieren verbinden,\n- **andere Nutzungen** ergänzen: Bildung, Kultur, Soziales,\n- Cluster, historisches Zentrum, Monumente und Ufer durch **öffentlichen Verkehr** zu einem Netz verknüpfen,\n- Zusammenarbeit von Eigentümern, Stadt und Bevölkerung.\nBeispiel **Kelapa Gading:** Ein zentraler Fußgängerboulevard bindet Einzelteile zusammen, begünstigt durch einen einzigen Eigentümer.","source":"Städtebau II · Alex Wall: The Shopping Centre As An Urban Innovator? (2008) · Reader S. 67–71","sketch":false,"text":"wall"},
 {"id":"sz065","path":"staedtebau2","category":"Christ · Handel und Stadt","question":"Wolfgang Christ, „Mitte_Mall_Media: Architektur und Städtebau des Handels im Prozess der Moderne“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Handel baut Stadt. Seit 150 Jahren bringt er die Moderne in die Stadtmitte und löst dort Streit aus. Statt ihn abzuwehren, braucht es eine Baukultur des Konsums.\n**Hauptthesen**\n- Der Handel ist der Motor, der die jeweils neueste Moderne in die Stadtmitte trägt.\n- Jeder technische Schub erzeugt seinen Handelstyp: Warenhaus, Shopping Center, Online-Handel.\n- Die Ablehnung neuer Handelsformen zielt eigentlich auf die Moderne selbst.\n- Schutzpolitik für den Einzelhandel konnte dessen Niedergang nicht verhindern.\n- Verliert die Europäische Stadt den Handel, ist sie im Kern bedroht.\n- Nötig ist eine Baukultur des Konsums mit eigener Lehre und Forschung.","source":"Städtebau II · Wolfgang Christ: Mitte_Mall_Media: Architektur und Städtebau des Handels im Prozess der Moderne (2014) · Reader S. 73–85","sketch":false,"text":"christ"},
 {"id":"sz066","path":"staedtebau2","category":"Christ · Handel und Stadt","question":"Erklären Sie die Begriffe aus dem Text (Christ): Mall · Bedürfnisprüfung · Baukultur des Konsums.","answer":"- **Mall:** Introvertierte, privat kontrollierte Ladenstraße, die den Straßenraum auf Konsum reduziert.\n- **Bedürfnisprüfung:** Staatliche Prüfung, ob ein neues Geschäft nötig ist, historisch gegen Warenhäuser eingesetzt.\n- **Baukultur des Konsums:** Anspruch, Handelsbauten städtebaulich und architektonisch so ernst zu nehmen wie Wohn- oder Kulturbauten.","source":"Städtebau II · Wolfgang Christ: Mitte_Mall_Media: Architektur und Städtebau des Handels im Prozess der Moderne (2014) · Reader S. 73–85","sketch":false,"text":"christ"},
 {"id":"sz067","path":"staedtebau2","category":"Christ · Handel und Stadt","question":"Welche drei Modernisierungsimpulse prägen laut Christ den Handel, und welcher Typ gehört jeweils dazu?","answer":"- **Mechanisierung:** Warenhaus. Eisenbahn, dichte Großstadt, gestapelte Etagen, Standort Stadtmitte.\n- **Motorisierung:** Shopping Center. Auto, Suburbia, flächige Mall, Standort grüne Wiese, später auch Innenstadt.\n- **Medialisierung:** Online-Handel. Internet und Smartphone, ortsunabhängig, Container und Computer als Symbole.\nDie Zyklen werden immer **kürzer**. Ältere Formate überleben, wenn sie sich auf ihre besonderen Stärken besinnen, z. B. der Wochenmarkt.","source":"Städtebau II · Wolfgang Christ: Mitte_Mall_Media: Architektur und Städtebau des Handels im Prozess der Moderne (2014) · Reader S. 73–85","sketch":false,"text":"christ"},
 {"id":"sz068","path":"staedtebau2","category":"Christ · Handel und Stadt","question":"Vergleichen Sie Warenhaus und Shopping Center städtebaulich und räumlich.","answer":"**Warenhaus**\n- vertikal gestapelt, Nähe und Fülle der Waren\n- in der Stadtmitte, an Bahn und U-Bahn angeschlossen\n- prägt das Stadtbild, Schaufenster zur Straße\n**Shopping Center**\n- horizontal organisiert, Mall als eigener Zwischenraum mit Abstand\n- vor der Stadt an der Autostraße, umgeben von Parkplätzen\n- nach innen gekehrt, ohne Verbindung zum Stadtnetz\n**Gemeinsam:** größter Bau am Ort, Treffpunkt, Motor der Erneuerung und jeweils heftig umstritten.","source":"Städtebau II · Wolfgang Christ: Mitte_Mall_Media: Architektur und Städtebau des Handels im Prozess der Moderne (2014) · Reader S. 73–85","sketch":true,"text":"christ"},
 {"id":"sz069","path":"staedtebau2","category":"Christ · Handel und Stadt","question":"Warum ist die Geschichte der Ablehnung des Warenhauses für Christ bis heute wichtig?","answer":"Sie zeigt ein **Muster**: Neue Handelsformen werden als Angriff auf die Stadt bekämpft, gemeint ist die Moderne insgesamt.\n- Um 1900 fordern Händler Sondersteuern und Verbote im Namen des Mittelstands.\n- In Deutschland ist der Kampf offen **antisemitisch** und mündet in Boykott, Enteignung und Gewalt.\n- Der Gedanke, Bedarf staatlich zu prüfen, wirkt in der Bundesrepublik weiter.\n- Heute ist das Warenhaus der Anker, dessen Schließung man fürchtet.\n**Folgerung:** Statt Abwehr braucht es eine sachliche Debatte über gute städtebauliche Einbindung.","source":"Städtebau II · Wolfgang Christ: Mitte_Mall_Media: Architektur und Städtebau des Handels im Prozess der Moderne (2014) · Reader S. 73–85","sketch":false,"text":"christ"},
 {"id":"sz070","path":"staedtebau2","category":"Giovinazzi, Moretti · Waterfront","question":"Orianna Giovinazzi, Marta Moretti, „Port Cities and Urban Waterfront: Transformations and Opportunities“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Die Umwandlung alter Häfen verbindet Stadt und Wasser neu. Sie gelingt mit Nutzungsmischung, öffentlichem Zugang, Identität und langem Atem, nicht durch das Kopieren von Vorbildern.\n**Hauptthesen**\n- Die Waterfront ist eine neue urbane Zentralität zwischen Stadt und Wasser.\n- Umnutzung der Ufer kann die ganze Stadt wieder zusammennähen und nachhaltige Entwicklung antreiben.\n- Nutzungsmischung, öffentlicher Zugang und historische Identität sind Voraussetzungen des Erfolgs.\n- Waterfronts sind Generationenprojekte und brauchen flexible Pläne.\n- Vorbilder lassen sich nicht einfach exportieren.","source":"Städtebau II · Orianna Giovinazzi, Marta Moretti: Port Cities and Urban Waterfront: Transformations and Opportunities (2010) · Reader S. 87–95","sketch":false,"text":"giovinazzi-moretti"},
 {"id":"sz071","path":"staedtebau2","category":"Giovinazzi, Moretti · Waterfront","question":"Erklären Sie die Begriffe aus dem Text (Giovinazzi, Moretti): Waterfront · Waterfront Redevelopment · PPP.","answer":"- **Waterfront:** Stadtbereich am Wasser, Schnittstelle zwischen Stadtgewebe und Fluss, See oder Meer.\n- **Waterfront Redevelopment:** Umwandlung aufgegebener Hafen- und Uferflächen in Stadtquartiere und Freiräume.\n- **PPP:** Public Private Partnership: Öffentliche Hand sichert Qualität und Ausgleich, Private bringen Kapital und Marktkenntnis.","source":"Städtebau II · Orianna Giovinazzi, Marta Moretti: Port Cities and Urban Waterfront: Transformations and Opportunities (2010) · Reader S. 87–95","sketch":false,"text":"giovinazzi-moretti"},
 {"id":"sz072","path":"staedtebau2","category":"Giovinazzi, Moretti · Waterfront","question":"Nennen Sie die zehn Prinzipien für die nachhaltige Entwicklung städtischer Waterfronts.","answer":"1. **Wasser- und Umweltqualität** sichern\n2. Waterfront als **Teil der bestehenden Stadt** verstehen\n3. **Historische Identität** gibt Charakter\n4. **Nutzungsmischung** hat Vorrang\n5. **Öffentlicher Zugang** ist Voraussetzung\n6. **Öffentlich-private Partnerschaft** beschleunigt\n7. **Beteiligung** der Bevölkerung\n8. **Langfristige** Projekte, schrittweise umgesetzt\n9. **Fortlaufender Prozess** mit flexiblen Plänen\n10. **Internationaler Austausch**\n**Merkhilfe:** 1–3 Ort (Wasser, Stadt, Geschichte), 4–5 Nutzung (Mischung, Zugang), 6–7 Akteure (Partner, Bürger), 8–10 Zeit und Wissen (langfristig, flexibel, vernetzt).","source":"Städtebau II · Orianna Giovinazzi, Marta Moretti: Port Cities and Urban Waterfront: Transformations and Opportunities (2010) · Reader S. 87–95","sketch":false,"text":"giovinazzi-moretti"},
 {"id":"sz073","path":"staedtebau2","category":"Giovinazzi, Moretti · Waterfront","question":"Ordnen Sie vier Waterfront-Beispiele einer Strategie zu.","answer":"- **Rotterdam, Kop van Zuid:** Hafen und Stadt entwickeln sich gemeinsam, der Fluss wird zur Mitte.\n- **Liverpool:** Hafenerbe und Kulturhauptstadt 2008 als Antrieb.\n- **Bilbao, Abandoibarra:** öffentliche Räume und Plätze am Fluss, gesteuert durch Bilbao Ría 2000.\n- **Genua, Porto Antico:** schrittweise Öffnung ab 1992, Projekte von Renzo Piano, z. B. Aquarium und Umbau der Baumwollspeicher.\n- **Marseille, Euroméditerranée:** Dialog zwischen Stadt, Hafen und Bevölkerung.\n- **Valencia und Saragossa:** Großereignisse als Motor (America’s Cup, Expo 2008).\nHinweis: Liverpool verlor den im Text genannten UNESCO-Welterbestatus 2021 wegen der Neubebauung am Hafen, ein gutes Beispiel für den Konflikt zwischen Erbe und Entwicklung.","source":"Städtebau II · Orianna Giovinazzi, Marta Moretti: Port Cities and Urban Waterfront: Transformations and Opportunities (2010) · Reader S. 87–95","sketch":false,"text":"giovinazzi-moretti"},
 {"id":"sz074","path":"staedtebau2","category":"Giovinazzi, Moretti · Waterfront","question":"Welche Chancen und Risiken haben Großereignisse als Motor der Waterfront-Entwicklung?","answer":"**Chancen**\n- viel Geld, klare Termine, politischer Wille\n- schnelle Infrastruktur und neues Image\n- Beispiele: Expo ’98 Lissabon, America’s Cup Valencia, Expo 2008 Saragossa, Genua 1992\n**Risiken**\n- Leerstand nach dem Fest, hohe Folgekosten\n- Ausrichtung auf Tourismus statt auf Bewohner\n**Bedingung laut Text:** Das Ereignis muss Teil einer langfristigen Strategie sein und die Nachnutzung von Anfang an mitdenken.\nHinweis: Lissabon und die Risiken sind Ergänzungen zum Text.","source":"Städtebau II · Orianna Giovinazzi, Marta Moretti: Port Cities and Urban Waterfront: Transformations and Opportunities (2010) · Reader S. 87–95","sketch":false,"text":"giovinazzi-moretti"},
 {"id":"sz075","path":"staedtebau2","category":"Niemann, Werner · Waterfront","question":"Beate Niemann, Theresa Werner, „Revitalisation of the Urban Waterfront in North America, Europe and Australia“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Waterfront-Projekte ähneln sich innerhalb einer Region, weil Geschichte, Recht und Wirtschaft ähnlich sind. Diese „Planning Leagues“ erklären, warum Nordamerika, Nordwesteuropa und Australien unterschiedlich bauen.\n**Hauptthesen**\n- Waterfronts lassen sich nur aus ihrem politischen, wirtschaftlichen und kulturellen Kontext verstehen.\n- Innerhalb einer Planning League ähneln sich Ursachen, Prozesse und Ergebnisse.\n- In Nordamerika steuern Investoren, in Nordwesteuropa Kommunen, in Australien Bundesstaaten.\n- Zugänglicher öffentlicher Raum am Wasser ist weltweit die wichtigste Gemeinsamkeit.\n- Die Entwicklung geht überall von Monofunktion zu gemischten Quartieren.\n- Einen einheitlichen Maßstab zur Bewertung gibt es nicht.","source":"Städtebau II · Beate Niemann, Theresa Werner: Revitalisation of the Urban Waterfront in North America, Europe and Australia (2018) · Reader S. 97–105","sketch":false,"text":"niemann-werner"},
 {"id":"sz076","path":"staedtebau2","category":"Niemann, Werner · Waterfront","question":"Erklären Sie die Begriffe aus dem Text (Niemann, Werner): Planning League · Fingerpiers · Festival Marketplace.","answer":"- **Planning League:** Gruppe von Städten mit gemeinsamer Herkunft und ähnlichen politischen, wirtschaftlichen, sozialen und rechtlichen Bedingungen.\n- **Fingerpiers:** Kammartig senkrecht zum Ufer angeordnete Anlegestege historischer Häfen.\n- **Festival Marketplace:** Tourismus- und Einkaufsort am Wasser, in den USA typisch für die erste Phase, z. B. Baltimore Inner Harbor.","source":"Städtebau II · Beate Niemann, Theresa Werner: Revitalisation of the Urban Waterfront in North America, Europe and Australia (2018) · Reader S. 97–105","sketch":false,"text":"niemann-werner"},
 {"id":"sz077","path":"staedtebau2","category":"Niemann, Werner · Waterfront","question":"Was ist eine „Planning League“, und wozu dient der Begriff?","answer":"Eine **Planning League** fasst Städte mit gemeinsamer Herkunft und ähnlichen Rahmenbedingungen zusammen: Politik, Recht, Wirtschaft, Kultur, Stadtgeschichte.\n**Nutzen:** Waterfront-Projekte werden nicht nur nach ihrer Form verglichen, sondern aus ihrem Kontext erklärt. So wird sichtbar, warum gleiche Ausgangslagen (Hafenbrachen) zu verschiedenen Ergebnissen führen.\nUntersucht werden Nordamerika, Nordwesteuropa und Australien. Für Asien sehen die Autorinnen keine eigene League, weil dort westliche Modelle übernommen wurden.","source":"Städtebau II · Beate Niemann, Theresa Werner: Revitalisation of the Urban Waterfront in North America, Europe and Australia (2018) · Reader S. 97–105","sketch":false,"text":"niemann-werner"},
 {"id":"sz078","path":"staedtebau2","category":"Niemann, Werner · Waterfront","question":"Vergleichen Sie die Waterfront-Entwicklung in Nordamerika, Nordwesteuropa und Australien.","answer":"**Nordamerika**\n- Beginn 1960er, Teil der Stadterneuerung\n- Tourismus, Festival Marketplaces, z. B. Baltimore Inner Harbor\n- Steuerung: private Investoren\n**Nordwesteuropa**\n- Beginn 1980er, zunächst Nebenprodukt\n- gemischte Quartiere mit Masterplan, z. B. HafenCity Hamburg, Kop van Zuid\n- Steuerung: Kommunen mit Entwicklungsgesellschaften\n**Australien**\n- Beginn 1980er, Auslöser Großereignisse\n- zuerst Freizeit und Handel, z. B. Darling Harbour Sydney, später Mischung\n- Steuerung: Bundesstaaten, Städte haben wenig Einfluss\n**Gemeinsam:** öffentlicher Zugang zum Wasser und Trend zur Mischung.","source":"Städtebau II · Beate Niemann, Theresa Werner: Revitalisation of the Urban Waterfront in North America, Europe and Australia (2018) · Reader S. 97–105","sketch":false,"text":"niemann-werner"},
 {"id":"sz079","path":"staedtebau2","category":"Niemann, Werner · Waterfront","question":"Wie unterscheidet sich das historische Verhältnis von Stadt und Hafen in Nordamerika und Nordwesteuropa?","answer":"- **Nordamerika:** Der Hafen ist Teil des Straßenrasters. Piers verlängern die Straßen ins Wasser, städtisches Leben reicht bis ans Ufer. Stadt und Hafen bleiben eng verbunden.\n- **Nordwesteuropa:** Vor der Industrialisierung eine Einheit. Mit Dampfschiff, Industrie und Zollgrenzen wird der Hafen durch Zäune und Mauern von der Stadt getrennt und zur Insel am Rand.\n**Folge:** In Europa muss die Umnutzung zuerst die Trennung überwinden, in Nordamerika war sie von Anfang an Teil der Innenstadterneuerung.","source":"Städtebau II · Beate Niemann, Theresa Werner: Revitalisation of the Urban Waterfront in North America, Europe and Australia (2018) · Reader S. 97–105","sketch":true,"text":"niemann-werner"},
 {"id":"sz080","path":"staedtebau2","category":"Niemann, Werner · Waterfront","question":"Welche Kritik wurde an den Londoner Docklands geübt, und wie machen es neuere europäische Projekte anders?","answer":"**Kritik Docklands:** überdimensionierte Bauten, zu viele Büros, eintönige Struktur, Planung nach Investorenwunsch.\n**Neuere Projekte** (HafenCity Hamburg, FredericiaC, Deutzer Hafen Köln):\n- flexibler Masterplan für das ganze Quartier, Wettbewerbe für die Bauten\n- Mischung aus Wohnen, Arbeiten, Handel, Freizeit, auch für unterschiedliche Einkommen\n- Erhalt maritimer Spuren und lokaler Identität\n- öffentliche Räume am Ufer und Beteiligung der Bevölkerung","source":"Städtebau II · Beate Niemann, Theresa Werner: Revitalisation of the Urban Waterfront in North America, Europe and Australia (2018) · Reader S. 97–105","sketch":false,"text":"niemann-werner"},
 {"id":"sz081","path":"staedtebau2","category":"Lampugnani · Haltung zum Entwurf","question":"Vittorio Magnago Lampugnani, „Die Modernität des Dauerhaften“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Entwerfen ist Handwerk, keine Jagd nach Neuem. Gute Architektur entsteht aus Tradition, behutsamer Erneuerung, Einfachheit und Genauigkeit. Gerade das Dauerhafte ist modern.\n**Hauptthesen**\n- Der Entwurf ist ein Handwerk mit überlieferten, lehrbaren Regeln.\n- Stil ist das Ergebnis guter Arbeit, nicht ihr Ziel.\n- Neuheit ist kein Wert an sich. Behutsame Innovation ist besser als Umsturz.\n- Intelligente Banalität ist hart erarbeitete Selbstverständlichkeit.\n- Einfachheit heißt verdichten, nicht abstrahieren.\n- Genauigkeit ist eine ästhetische und eine ethische Pflicht.\n- In einer schnellen Zeit soll der Entwurf Widerstand leisten und Verlässlichkeit bieten.","source":"Städtebau II · Vittorio Magnago Lampugnani: Die Modernität des Dauerhaften (1996) · Reader S. 107–115","sketch":false,"text":"lampugnani"},
 {"id":"sz082","path":"staedtebau2","category":"Lampugnani · Haltung zum Entwurf","question":"Erklären Sie die Begriffe aus dem Text (Lampugnani): Entwurf als Handwerk · Intelligente Banalität · Inbegriff.","answer":"- **Entwurf als Handwerk:** Tätigkeit auf der Grundlage technischer, funktionaler und kultureller Regeln, die kollektiv gewachsen sind.\n- **Intelligente Banalität:** Einfachheit, hinter der gründliche Arbeit steckt und die sich erst beim zweiten Blick zeigt.\n- **Inbegriff:** Verdichtung einer Aufgabe auf ihr Wesen: wenige, klare, richtige Ideen.","source":"Städtebau II · Vittorio Magnago Lampugnani: Die Modernität des Dauerhaften (1996) · Reader S. 107–115","sketch":false,"text":"lampugnani"},
 {"id":"sz083","path":"staedtebau2","category":"Lampugnani · Haltung zum Entwurf","question":"Warum versteht Lampugnani den Entwurf als Handwerk, und was folgt daraus für den Städtebau?","answer":"Handwerk ist ein **System gemeinsamer Regeln**, über lange Zeit erprobt und verbessert. Solche Ergebnisse sind vertraut, verständlich und dem Zweck angemessen.\n**Folgen für die Stadt:**\n- klar lesbare Grenzen, Straßen, Plätze und Parks\n- eine Hierarchie von wichtigen und weniger wichtigen Bauten\n- Häuser, die ihre konstruktive und typologische Herkunft zeigen\n- Orientierung und Dauer statt Effekt\nRegeln kann man lehren, Erfindungen nicht. Zweifel gehört als Korrektiv dazu.","source":"Städtebau II · Vittorio Magnago Lampugnani: Die Modernität des Dauerhaften (1996) · Reader S. 107–115","sketch":false,"text":"lampugnani"},
 {"id":"sz084","path":"staedtebau2","category":"Lampugnani · Haltung zum Entwurf","question":"Unterscheiden Sie „dumme“ und „intelligente“ Banalität.","answer":"**Dumme Banalität**\n- kürzt den Entwurf von vornherein um Funktion, Technik und Kultur\n- übernimmt traditionelle Formen nur äußerlich\n- geht Schwierigkeiten aus dem Weg, Ergebnis von Faulheit\n**Intelligente Banalität**\n- stimmt viele Anforderungen so lange ab, bis das Ergebnis selbstverständlich wirkt\n- nutzt Tradition als bewährte Methode, nicht als Stil\n- stellt sich den Schwierigkeiten, Ergebnis von Fleiß und Ausdauer\nKurz: Verarmung gegenüber **verdichtetem Reichtum**.","source":"Städtebau II · Vittorio Magnago Lampugnani: Die Modernität des Dauerhaften (1996) · Reader S. 107–115","sketch":false,"text":"lampugnani"},
 {"id":"sz085","path":"staedtebau2","category":"Lampugnani · Haltung zum Entwurf","question":"Worin unterscheidet sich Einfachheit von Abstraktion, und was kritisiert Lampugnani an der radikalen Moderne?","answer":"Die radikale Moderne setzte Vereinfachung mit **Abstraktion** gleich: Städte wurden zu geometrischen Schemata, Häuser zu Volumen ohne erkennbares Dach, Fenster zu Einschnitten. Der Entwurf wurde Bild oder Skulptur und verlor den Bezug zum Menschen.\n**Einfachheit** dagegen geht von der ganzen Komplexität aus und lässt Überflüssiges Schritt für Schritt weg. Bauteile bleiben, was sie sind: Ein Dach braucht Rinnen, ein Fenster eine Fensterbank.\nEinfachheit entsteht aus Gebrauch und Tradition, nicht aus einer vorgefassten Form.","source":"Städtebau II · Vittorio Magnago Lampugnani: Die Modernität des Dauerhaften (1996) · Reader S. 107–115","sketch":false,"text":"lampugnani"},
 {"id":"sz086","path":"staedtebau2","category":"Lampugnani · Haltung zum Entwurf","question":"Stellen Sie Lampugnani und Koolhaas gegenüber: Wie gehen sie mit Tradition und Wandel um?","answer":"**Lampugnani**\n- Antwort auf schnellen Wandel ist Widerstand: Dauer, Regeln, Angemessenheit\n- Tradition ist die Grundlage guter Entwürfe\n- Stadt soll lesbar sein und Orientierung geben\n**Koolhaas**\n- Wandel ist nicht aufzuhalten, man muss ihn annehmen und nutzen\n- Festhalten an der historischen Stadt ist Nostalgie\n- Planung schafft Möglichkeiten statt fester Formen\n**Gemeinsam:** Beide kritisieren die Allmachtsfantasien der Moderne. Lampugnani zieht daraus die Rückkehr zum Handwerk, Koolhaas eine neue, offenere Haltung.","source":"Städtebau II · Vittorio Magnago Lampugnani: Die Modernität des Dauerhaften (1996) · Reader S. 107–115","sketch":false,"text":"lampugnani"},
 {"id":"sz087","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Rem Koolhaas, „Was ist eigentlich aus dem Urbanismus geworden?“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Die Urbanisierung siegt weltweit, während der Städtebau als Disziplin verschwindet. Ein neuer Urbanismus soll nicht mehr ordnen, sondern Möglichkeiten eröffnen und das Bestehende annehmen.\n**Hauptthesen**\n- Der Urbanismus ist verschwunden, als die Urbanisierung triumphierte.\n- Die Moderne hat ihr Versprechen, Masse in Qualität zu verwandeln, nicht eingelöst.\n- Festhalten am alten Stadtbild führt in Nostalgie und Bedeutungslosigkeit.\n- Architektur schließt Möglichkeiten aus, Urbanismus soll sie eröffnen.\n- Neuer Urbanismus gestaltet Infrastruktur und Prozesse statt endgültiger Formen.\n- Planer sollen das Bestehende annehmen und bescheidener werden.","source":"Städtebau II · Rem Koolhaas: Was ist eigentlich aus dem Urbanismus geworden? (1995 (dt. 1996)) · Reader S. 117–120","sketch":false,"text":"koolhaas-urbanismus"},
 {"id":"sz088","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Erklären Sie die Begriffe aus dem Text (Koolhaas): Urbanismus · Möglichkeitsfeld · Hybrid.","answer":"- **Urbanismus:** Hier: Städtebau als Disziplin, die Entwicklung und Möglichkeiten der Stadt strukturiert.\n- **Möglichkeitsfeld:** Vorbereiteter Raum für Prozesse, deren endgültige Form offen bleibt.\n- **Hybrid:** Unerwartete Mischform aus Nutzungen oder Räumen, die sich nicht eindeutig zuordnen lässt.","source":"Städtebau II · Rem Koolhaas: Was ist eigentlich aus dem Urbanismus geworden? (1995 (dt. 1996)) · Reader S. 117–120","sketch":false,"text":"koolhaas-urbanismus"},
 {"id":"sz089","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Welches Paradox beschreibt Koolhaas in „Was ist eigentlich aus dem Urbanismus geworden?“","answer":"Weltweit setzt sich die **Urbanisierung** endgültig durch, doch der **Urbanismus** als Disziplin verschwindet genau in diesem Moment.\nGründe:\n- Die Planung wird mit der Menge an Menschen und dem Tempo nicht fertig.\n- Das Versprechen der Moderne, Quantität in Qualität zu verwandeln, ist gescheitert.\n- Die 68er-Generation feierte die alte Stadt und verspottete die, die Infrastruktur und neue Städte planten.\n- Die Architekten zogen sich auf das einzelne Objekt zurück.\nErgebnis: eine Welt voller Architektur ohne Städtebau.","source":"Städtebau II · Rem Koolhaas: Was ist eigentlich aus dem Urbanismus geworden? (1995 (dt. 1996)) · Reader S. 117–120","sketch":false,"text":"koolhaas-urbanismus"},
 {"id":"sz090","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Wie soll ein „neuer Urbanismus“ nach Koolhaas arbeiten?","answer":"Nicht mehr mit den Fantasien von **Ordnung und Allmacht**, sondern:\n- **Möglichkeiten** schaffen statt dauerhafter Objekte\n- Felder für **Prozesse** vorbereiten, die keine endgültige Form haben\n- mit **Infrastruktur** arbeiten: verdichten, umverteilen, vereinfachen\n- **Hybride** entdecken statt Funktionen zu trennen\n- Bestehendes **annehmen** und verändern, statt immer Neues zu fordern\nPlaner sind Unterstützer der Stadt, nicht ihre Herren. Urbanismus wird zur Denkweise und kann gelassener sein.","source":"Städtebau II · Rem Koolhaas: Was ist eigentlich aus dem Urbanismus geworden? (1995 (dt. 1996)) · Reader S. 117–120","sketch":false,"text":"koolhaas-urbanismus"},
 {"id":"sz091","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Wie unterscheidet Koolhaas Architektur und Urbanismus?","answer":"- **Architektur** definiert, begrenzt und schließt aus. Jede Festlegung verbraucht Möglichkeiten.\n- **Urbanismus** soll Möglichkeiten erzeugen und offenhalten.\nVerschwindet der Urbanismus, bleibt nur eine Ansammlung von Einzelbauten, die von einer Grundlage zehren, die niemand mehr erneuert.\nFolge für den Entwurf: zuerst über Struktur, Infrastruktur und Spielräume nachdenken, dann über das Gebäude.","source":"Städtebau II · Rem Koolhaas: Was ist eigentlich aus dem Urbanismus geworden? (1995 (dt. 1996)) · Reader S. 117–120","sketch":false,"text":"koolhaas-urbanismus"},
 {"id":"sz092","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Rem Koolhaas, „Stadt ohne Eigenschaften (The Generic City)“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Überall entstehen gleichförmige Städte ohne Zentrum, Geschichte und Identität. Koolhaas beschreibt sie nicht nur als Verlust, sondern fragt provokant, ob sie auch befreien.\n**Hauptthesen**\n- Städte gleichen sich weltweit an. Das ist kein Unfall, sondern ein Trend mit eigener Logik.\n- Identität ist auch eine Zwangsjacke. Sie bindet an Geschichte und Zentrum.\n- Die Fixierung auf das Zentrum entwertet die Peripherie, in der die Mehrheit lebt.\n- Die eigenschaftslose Stadt wächst und ersetzt sich, statt Schichten aufzubauen.\n- Geschichte wird zur Dienstleistung für den Tourismus.\n- Klassische Planung verliert ihre Wirkung, die Stadt funktioniert trotzdem.","source":"Städtebau II · Rem Koolhaas: Stadt ohne Eigenschaften (The Generic City) (1995 (dt. 1996)) · Reader S. 121–132","sketch":false,"text":"koolhaas-generic"},
 {"id":"sz093","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Erklären Sie die Begriffe aus dem Text (Koolhaas): Generic City (eigenschaftslose Stadt) · Tabula rasa · Lippenbekenntnis-Viertel · Atrium.","answer":"- **Generic City (eigenschaftslose Stadt):** Gleichförmige, austauschbare Stadt ohne prägendes Zentrum, Geschichte und Identität.\n- **Tabula rasa:** Unbeschriebene Fläche: Neubau, wo nichts war oder alles beseitigt wurde.\n- **Lippenbekenntnis-Viertel:** Koolhaas’ Spottname für das restaurierte Altstadtviertel, das Vergangenheit für Touristen inszeniert.\n- **Atrium:** Großer Innenhof der Hochhausstadt, leerer Raum, der Stadtraum im Inneren ersetzt.","source":"Städtebau II · Rem Koolhaas: Stadt ohne Eigenschaften (The Generic City) (1995 (dt. 1996)) · Reader S. 121–132","sketch":false,"text":"koolhaas-generic"},
 {"id":"sz094","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Was versteht Koolhaas unter der „Generic City“? Nennen Sie wichtige Merkmale.","answer":"Eine **austauschbare Stadt**, die sich von Zentrum, Geschichte und Identität gelöst hat.\n- wächst schnell, erweitert sich oder wird ersetzt, bildet keine Schichten\n- **Flughafen** als wichtigster und charakteristischer Ort\n- Verkehrsraum statt öffentlichem Raum, die Straße dient dem Auto\n- einzeln stehende **Hochhäuser**, große Atrien, klimatisierte Innenräume\n- **Shopping** als Hauptaktivität, Hotels als typischer Bau\n- ein kleines historisches Viertel als touristische Kulisse\nVorkommen weltweit, besonders in Asien.","source":"Städtebau II · Rem Koolhaas: Stadt ohne Eigenschaften (The Generic City) (1995 (dt. 1996)) · Reader S. 121–132","sketch":false,"text":"koolhaas-generic"},
 {"id":"sz095","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Warum kritisiert Koolhaas die Vorstellung von städtischer Identität?","answer":"- Identität beruht auf **Vergangenheit** und Substanz. Die reicht für eine wachsende Bevölkerung nicht aus und nutzt sich ab, auch durch Tourismus.\n- Starke Identität **engt ein**: Sie sperrt sich gegen Erweiterung und Erneuerung. Paris wird immer mehr zum Klischee seiner selbst.\n- Sie verlangt ein **Zentrum** und macht alle anderen Orte zur zweitrangigen Peripherie.\n**Gegenposition:** Fingerhuth, Sonne und Sieverts halten Identität, Schichten und ein inneres Bild der Stadt für unverzichtbar. Koolhaas’ Text ist bewusst provokant und ironisch zu lesen.","source":"Städtebau II · Rem Koolhaas: Stadt ohne Eigenschaften (The Generic City) (1995 (dt. 1996)) · Reader S. 121–132","sketch":false,"text":"koolhaas-generic"},
 {"id":"sz096","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Wie hängen Koolhaas’ Generic City und Augés Nicht-Orte zusammen?","answer":"**Gemeinsam:** Beide beschreiben Räume des Verkehrs und Konsums, die weltweit gleich aussehen, etwa Flughafen, Hotel, Mall. Identität und Geschichte sind kaum ablesbar.\n**Unterschied:**\n- **Augé** untersucht als Anthropologe einzelne Räume und ihre soziale Bedeutung. Er warnt vor Vereinzelung und vor der Stadt als Fiktion.\n- **Koolhaas** beschreibt als Architekt eine ganze Stadtform. Er wertet provokant um und fragt nach den Vorteilen der Gesichtslosigkeit.\nMan kann sagen: In der Generic City wird der Nicht-Ort zum Normalfall.","source":"Städtebau II · Rem Koolhaas: Stadt ohne Eigenschaften (The Generic City) (1995 (dt. 1996)) · Reader S. 121–132","sketch":false,"text":"koolhaas-generic"},
 {"id":"sz097","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Welche Rolle spielt Geschichte in der eigenschaftslosen Stadt?","answer":"Zuerst wird fast alles Alte **beseitigt**, danach folgt das Bedauern. Wenige Reste werden aufwendig restauriert und als Viertel für den Tourismus vermarktet.\nGeschichte ist damit keine gewachsene Schicht mehr, sondern eine **Dienstleistung** und Kulisse. Erinnerung wird allgemein und austauschbar.\nIm Unterschied dazu bauen historische Städte am selben Ort weiter und überlagern sich. Die Generic City gibt auf und baut nebenan neu.","source":"Städtebau II · Rem Koolhaas: Stadt ohne Eigenschaften (The Generic City) (1995 (dt. 1996)) · Reader S. 121–132","sketch":false,"text":"koolhaas-generic"},
 {"id":"sz098","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Rem Koolhaas, „Interview (Die Entfaltung der Architektur)“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Europa wird durch Schnellbahnen, Tunnel und Netze neu geordnet. Nähe misst sich in Minuten, nicht in Kilometern. Planer können Prozesse nur noch umlenken, nicht mehr bestimmen.\n**Hauptthesen**\n- Infrastruktur ordnet Europa neu. Erreichbarkeit ist wichtiger als Entfernung.\n- Das Zentrum ist keine geometrische Mitte mehr, sondern eine Frage der Zeit.\n- Prozesse lassen sich nur regulieren und umlenken, nicht verfügen.\n- Planer müssen ehrlich klären, worüber sie noch Macht haben.\n- Sehr große Programme lassen sich nicht in den historischen Kontext einfügen.\n- Ein starkes, in Worte gefasstes Konzept befreit den Entwurf.","source":"Städtebau II · Rem Koolhaas: Interview (Die Entfaltung der Architektur) (1993) · Reader S. 133–139","sketch":false,"text":"koolhaas-interview"},
 {"id":"sz099","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Erklären Sie die Begriffe aus dem Text (Koolhaas): Euralille · Blaue Banane · Kontextualismus.","answer":"- **Euralille:** Neues Bahnhofs-, Büro- und Einkaufsquartier in Lille am TGV-Knoten, Masterplan OMA (ab 1988/89).\n- **Blaue Banane:** Dicht verstädtertes und wirtschaftsstarkes Band in Europa von England bis Norditalien.\n- **Kontextualismus:** Haltung, nach der sich ein Neubau aus Maßstab, Form und Geschichte des Umfelds ableitet.","source":"Städtebau II · Rem Koolhaas: Interview (Die Entfaltung der Architektur) (1993) · Reader S. 133–139","sketch":false,"text":"koolhaas-interview"},
 {"id":"sz100","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Warum wird Lille bei Koolhaas zum Beispiel für das neue Europa?","answer":"Lille war eine eher unbedeutende Industriestadt. Mit **Ärmelkanaltunnel und TGV** liegt sie plötzlich im Knoten zwischen London, Paris und Brüssel, alle in rund einer Stunde erreichbar.\n**Aussage:** Bedeutung entsteht durch **Vernetzung**, nicht durch Größe oder Geschichte. Mitte wird in Minuten gemessen.\n**Projekt Euralille:** Bahnhof, Büros, Einkaufszentrum und Kongresshaus in einer dichten Überlagerung. Organisiert als öffentlich-private Partnerschaft, bei der die Stadt den Boden einbringt.","source":"Städtebau II · Rem Koolhaas: Interview (Die Entfaltung der Architektur) (1993) · Reader S. 133–139","sketch":false,"text":"koolhaas-interview"},
 {"id":"sz101","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Welche drei Gründe nennt Koolhaas für die Machtlosigkeit von Planern und Architekten?","answer":"1. **Intellektuelle Schwäche:** Die Wiederentdeckung der historischen Stadt wurde vom Rückblick zum Zukunftsrezept gemacht, z. B. bei der IBA Berlin. Fragen der Umsetzung wurden vernachlässigt.\n2. **Politische Schwäche:** Politik hat wenig Geld, sucht Konsens und scheut Risiko.\n3. **Developer:** Transnationales Kapital ohne Bindung an die Stadt sucht nur Gelegenheiten und schafft keine stabile Grundlage.\nFolge: Planer sollen genau bestimmen, was sie noch beeinflussen können, und dort ansetzen.","source":"Städtebau II · Rem Koolhaas: Interview (Die Entfaltung der Architektur) (1993) · Reader S. 133–139","sketch":false,"text":"koolhaas-interview"},
 {"id":"sz102","path":"staedtebau2","category":"Koolhaas · Städtebau heute","question":"Wie entsteht bei Koolhaas aus einem sprachlichen Konzept ein Entwurf? Beispiel Nationalbibliothek Paris.","answer":"Am Anfang steht ein **geschriebener Satz**, nicht eine Zeichnung. Für die Bibliothek lautete der Gedanke: Die wichtigsten Teile des Gebäudes sind Abwesenheiten von Gebautem.\n**Umsetzung (Wettbewerb 1989, nicht gebaut):** Ein massiver Block aus Magazinen, aus dem die öffentlichen Räume als **Leerräume** ausgehöhlt sind.\nWirkung: Die Leere wird zum Hauptraum. Das Prinzip ist für die Gebäudelehre wichtig, weil Raum durch Aussparung entsteht.","source":"Städtebau II · Rem Koolhaas: Interview (Die Entfaltung der Architektur) (1993) · Reader S. 133–139","sketch":true,"text":"koolhaas-interview"},
 {"id":"sz103","path":"staedtebau2","category":"Rieniets · Öffentlicher Raum","question":"Tim Rieniets, „Begegnungsräume. Öffentlich genutzte Räume als das Verbindende in der Stadt“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Entscheidend ist nicht, ob ein Raum rechtlich öffentlich ist oder so aussieht, sondern ob er Menschen und Dinge in Beziehung bringt. Rieniets spricht deshalb vom „öffentlich genutzten Raum“ und beschreibt vier Formen von Öffentlichkeit.\n**Hauptthesen**\n- Der öffentliche Raum ist das Verbindende und macht die Stadt zur Ressource.\n- Historische und rechtliche Definition des öffentlichen Raums decken sich nicht mehr.\n- Es kommt auf die Nutzung an, nicht auf Eigentum oder Bild.\n- Öffentlichkeit entsteht durch Begegnung, Bewegung, Gruppen und Zeit.\n- Ein engmaschiges Straßenraster fördert Begegnung, Sackgassen verhindern sie.\n- Ziel ist ein Netz unterschiedlicher Räume, nicht der eine Raum für alle.","source":"Städtebau II · Tim Rieniets: Begegnungsräume. Öffentlich genutzte Räume als das Verbindende in der Stadt (2014) · Reader S. 141–148","sketch":false,"text":"rieniets"},
 {"id":"sz104","path":"staedtebau2","category":"Rieniets · Öffentlicher Raum","question":"Erklären Sie die Begriffe aus dem Text (Rieniets): Öffentlich genutzter Raum · Shared Space · Teilöffentlichkeit.","answer":"- **Öffentlich genutzter Raum:** Stadtraum, der verbindet, was sonst getrennt und unbekannt ist, egal wem er gehört.\n- **Shared Space:** Straßenraum ohne getrennte Spuren, Schilder und Markierungen, in dem sich alle verständigen müssen.\n- **Teilöffentlichkeit:** Öffentlichkeit einer bestimmten Gruppe mit vertrauten Regeln.","source":"Städtebau II · Tim Rieniets: Begegnungsräume. Öffentlich genutzte Räume als das Verbindende in der Stadt (2014) · Reader S. 141–148","sketch":false,"text":"rieniets"},
 {"id":"sz105","path":"staedtebau2","category":"Rieniets · Öffentlicher Raum","question":"Welche vier Formen von Öffentlichkeit unterscheidet Rieniets?","answer":"- **Begegnungsöffentlichkeit:** direkte Begegnung Fremder am selben Ort. Braucht Dichte, Vielfalt, Zugänglichkeit.\n- **Verbindungsöffentlichkeit:** entsteht unterwegs. Das Straßennetz entscheidet, wie viele Kontakte möglich sind.\n- **Teilöffentlichkeit:** Räume einzelner Gruppen, z. B. Jugendliche, Vereine, Firmencampus. Niedrige Hemmschwelle, aber Gefahr der Abschottung.\n- **Ungleichzeitige Öffentlichkeit:** Gruppen nutzen denselben Raum nacheinander und begegnen sich über Spuren und Zeichen.\n**Merkhilfe:** Ort, Weg, Gruppe, Zeit.","source":"Städtebau II · Tim Rieniets: Begegnungsräume. Öffentlich genutzte Räume als das Verbindende in der Stadt (2014) · Reader S. 141–148","sketch":false,"text":"rieniets"},
 {"id":"sz106","path":"staedtebau2","category":"Rieniets · Öffentlicher Raum","question":"Warum ersetzt Rieniets „öffentlicher Raum“ durch „öffentlich genutzter Raum“?","answer":"Zwei gängige Definitionen greifen zu kurz:\n- **historisch-typologisch:** Agora, Markt, Boulevard. Ein Bild von Öffentlichkeit, das sich auch nachbauen lässt, wie der Markusplatz in Las Vegas.\n- **rechtlich:** öffentliches Eigentum mit garantierter Meinungs- und Versammlungsfreiheit.\nHeute findet viel öffentliches Leben in Bahnhöfen, Einkaufszentren und Flughäfen statt, die privatem Hausrecht unterliegen. Umgekehrt sind manche historischen Plätze nur noch Touristenkulisse.\nDer neue Begriff fragt nach der **Wirkung**: Bringt der Raum Getrenntes in Beziehung?","source":"Städtebau II · Tim Rieniets: Begegnungsräume. Öffentlich genutzte Räume als das Verbindende in der Stadt (2014) · Reader S. 141–148","sketch":false,"text":"rieniets"},
 {"id":"sz107","path":"staedtebau2","category":"Rieniets · Öffentlicher Raum","question":"Warum begünstigt ein Straßenraster Begegnung stärker als ein suburbanes Sackgassennetz?","answer":"**Raster**\n- viele Kreuzungen, also viele Treffpunkte, typisch das Eckcafé\n- viele Wegealternativen in alle Richtungen, daher Durchgang und wechselnde Passanten\n- lange Grenze zwischen innen und außen, gut für Läden und aktive Erdgeschosse\n**Sackgassen**\n- wenige Zugänge und Kreuzungen\n- kein Durchgangsverkehr, dadurch ruhig und sicher, aber ohne Begegnung mit Fremden\nVerbindung: Jane Jacobs forderte aus ähnlichen Gründen kurze Baublöcke.","source":"Städtebau II · Tim Rieniets: Begegnungsräume. Öffentlich genutzte Räume als das Verbindende in der Stadt (2014) · Reader S. 141–148","sketch":true,"text":"rieniets"},
 {"id":"sz108","path":"staedtebau2","category":"Rieniets · Öffentlicher Raum","question":"Nennen Sie Entwurfsregeln für öffentlich genutzte Räume, die sich aus dem Text ableiten lassen.","answer":"- **Lage:** dort, wo viele verschiedene Menschen zusammenkommen\n- **Erreichbarkeit** zu Fuß und mit anderen Verkehrsmitteln\n- **Zugänglichkeit** ohne bauliche, soziale oder finanzielle Barrieren; auch Bänke, Licht und Musik können ausschließen\n- **Angebote** zum Verweilen, Beobachten, Sprechen und Durchgehen\n- **Aneignung** durch viele statt Selbstdarstellung des Entwerfers\n- **zeitliche Offenheit** für verschiedene Gruppen, z. B. Markt, Spiel und Abendnutzung\n- Denken im **Netz** statt im einzelnen Platz","source":"Städtebau II · Tim Rieniets: Begegnungsräume. Öffentlich genutzte Räume als das Verbindende in der Stadt (2014) · Reader S. 141–148","sketch":false,"text":"rieniets"},
 {"id":"sz109","path":"staedtebau2","category":"Augé · Öffentlicher Raum","question":"Marc Augé, „Orte und Nicht-Orte in der Stadt“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Ein Ort zeigt Identität, Beziehung und Geschichte. Ein Nicht-Ort tut das nicht. Beide sind keine festen Kategorien: Derselbe Raum kann je nach Nutzung das eine oder das andere sein.\n**Hauptthesen**\n- Orte sind durch Identität, Beziehung und Geschichte bestimmt.\n- Nicht-Orte des Verkehrs, Konsums und der Kommunikation prägen die Hypermoderne.\n- Ort und Nicht-Ort sind relativ und hängen von Nutzung und Blickwinkel ab.\n- Die Stadt lebt von Gedächtnis und der Möglichkeit zur Begegnung.\n- Die Stadt droht zur Fiktion zu werden, wenn Realität nur noch Bilder nachahmt.\n- Vorstädte brauchen Anbindung und Zuwendung statt weiterer Nicht-Orte.","source":"Städtebau II · Marc Augé: Orte und Nicht-Orte in der Stadt (2000) · Reader S. 149–154","sketch":false,"text":"auge"},
 {"id":"sz110","path":"staedtebau2","category":"Augé · Öffentlicher Raum","question":"Erklären Sie die Begriffe aus dem Text (Augé): Ort (anthropologischer Ort) · Nicht-Ort · Hypermoderne · Blase der Immanenz.","answer":"- **Ort (anthropologischer Ort):** Raum, in dem Identität, Beziehung und Geschichte ablesbar sind.\n- **Nicht-Ort:** Raum, in dem weder Identität noch Beziehung noch Geschichte ablesbar sind.\n- **Hypermoderne:** Gegenwart im Übermaß: beschleunigte Geschichte, geschrumpfter Raum, Individualisierung.\n- **Blase der Immanenz:** In sich geschlossene Welt wie Freizeitpark, Hotelkette oder bewachte Wohnanlage.","source":"Städtebau II · Marc Augé: Orte und Nicht-Orte in der Stadt (2000) · Reader S. 149–154","sketch":false,"text":"auge"},
 {"id":"sz111","path":"staedtebau2","category":"Augé · Öffentlicher Raum","question":"Wie definiert Marc Augé Ort und Nicht-Ort? Nennen Sie Beispiele.","answer":"**Ort:** Raum, an dem **Identität, Beziehung und Geschichte** ablesbar sind. Man teilt Codes und versteht sich. Beispiele: Marktplatz, Dorfkern, vertrautes Quartier, Denkmal.\n**Nicht-Ort:** Raum, an dem keines davon ablesbar ist. Man nutzt ihn allein und nach Anweisung.\n- Verkehr: Flughafen, Autobahn\n- Konsum: Supermarkt, Tankstelle\n- Kommunikation: Bildschirme\n**Merkhilfe:** Prüfe drei Fragen: Wer bin ich hier? Mit wem? Seit wann?","source":"Städtebau II · Marc Augé: Orte und Nicht-Orte in der Stadt (2000) · Reader S. 149–154","sketch":false,"text":"auge"},
 {"id":"sz112","path":"staedtebau2","category":"Augé · Öffentlicher Raum","question":"Warum ist der Gegensatz von Ort und Nicht-Ort relativ? Geben Sie Beispiele.","answer":"Er hängt von **Zeit, Nutzung und Blickwinkel** ab, nicht von der Bauform.\n- Der Flughafen ist für Reisende ein Nicht-Ort, für Beschäftigte ein Ort mit Kollegen und Routinen.\n- Der Eingang eines Einkaufszentrums am Dorfrand wird für Jugendliche zum Treffpunkt.\nAußerdem ist es **kein Werturteil**: Ein Nicht-Ort gibt auch Freiheit und Anonymität, ein Ort kann durch Kontrolle einengen. Der Begriff ist ein Werkzeug, um die soziale Bedeutung von Räumen zu untersuchen.","source":"Städtebau II · Marc Augé: Orte und Nicht-Orte in der Stadt (2000) · Reader S. 149–154","sketch":false,"text":"auge"},
 {"id":"sz113","path":"staedtebau2","category":"Augé · Öffentlicher Raum","question":"Was meint Augé mit der „Stadt als Fiktion“?","answer":"Bilder und Klischees bestimmen, wie Stadt gebaut und erlebt wird.\n- **Disneyland** baut eine Stadt nach, die aus Filmen stammt, die wiederum Märchen verfilmen. Besucher filmen das Ganze.\n- Am **Times Square** gestaltet der Konzern ein Stück echter Stadt nach dieser Ästhetik.\n- **Bewachte Wohnanlagen** und Ketten bilden abgeschlossene Welten.\nFrüher ahmte die Fiktion die Wirklichkeit nach, nun ist es umgekehrt. Augé sieht darin ein Zeichen dafür, dass soziale Bindungen an konkreten Orten schwächer werden.","source":"Städtebau II · Marc Augé: Orte und Nicht-Orte in der Stadt (2000) · Reader S. 149–154","sketch":false,"text":"auge"},
 {"id":"sz114","path":"staedtebau2","category":"Augé · Öffentlicher Raum","question":"Wie lässt sich ein Nicht-Ort durch Städtebau eher zum Ort machen?","answer":"Aus Augés drei Kriterien lassen sich Maßnahmen ableiten (eigene Anwendung):\n- **Identität:** unverwechselbare Gestaltung, Bezug zum Umfeld, eigene Namen und Zeichen\n- **Beziehung:** Aufenthaltsangebote, Sitzplätze, Nutzungsmischung, Räume zum Treffen und Aneignen\n- **Geschichte:** Bestand und Spuren erhalten, Dauer ermöglichen\nDazu Anbindung an das Stadtnetz. Grenze: Gestaltung allein reicht nicht, erst die **Nutzung durch Menschen** macht den Ort. Vergleich: Rieniets’ öffentlich genutzter Raum.","source":"Städtebau II · Marc Augé: Orte und Nicht-Orte in der Stadt (2000) · Reader S. 149–154","sketch":false,"text":"auge"},
 {"id":"sz115","path":"staedtebau2","category":"Sennett · Öffentlicher Raum","question":"Richard Sennett, „Verfall und Ende des öffentlichen Lebens“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Stadt ist der Ort, an dem sich Fremde begegnen. Wie im Theater müssen sie mit ihrem Auftritt glaubwürdig wirken. Gemeinsame Regeln dafür schaffen öffentliches Leben, der Rückzug ins Private zerstört es.\n**Hauptthesen**\n- Stadt macht die Begegnung von Fremden wahrscheinlich.\n- Städter und Schauspieler haben dieselbe Aufgabe: Sie müssen vor Fremden glaubwürdig auftreten.\n- Gemeinsame Regeln des Auftretens schaffen eine öffentliche Geografie.\n- Öffentlichkeit braucht Rolle und Distanz, nicht Intimität.\n- Der Rückzug ins Private schwächt die gesellschaftliche Vorstellungskraft.","source":"Städtebau II · Richard Sennett: Verfall und Ende des öffentlichen Lebens (1977 (dt. 1986)) · Reader S. 155–157","sketch":false,"text":"sennett"},
 {"id":"sz116","path":"staedtebau2","category":"Sennett · Öffentlicher Raum","question":"Erklären Sie die Begriffe aus dem Text (Sennett): Theatrum mundi · Öffentliche Geografie · Tyrannei der Intimität.","answer":"- **Theatrum mundi:** Alte Vorstellung von der Welt als Theater, in dem jeder eine Rolle spielt.\n- **Öffentliche Geografie:** Bereich außerhalb von Familie und Freunden, in dem gemeinsame Regeln den Umgang mit Fremden ermöglichen.\n- **Tyrannei der Intimität:** Sennetts Formel (Untertitel des Buchs) dafür, dass persönliche Nähe zum Maßstab für alles wird.","source":"Städtebau II · Richard Sennett: Verfall und Ende des öffentlichen Lebens (1977 (dt. 1986)) · Reader S. 155–157","sketch":false,"text":"sennett"},
 {"id":"sz117","path":"staedtebau2","category":"Sennett · Öffentlicher Raum","question":"Wie definiert Richard Sennett Stadt, und welche Voraussetzungen nennt er?","answer":"Stadt ist eine Siedlungsform, die die **Begegnung einander fremder Menschen wahrscheinlich** macht.\nVoraussetzungen:\n- große und **heterogene** Bevölkerung\n- **Dichte**, man lebt eng beieinander\n- **Austausch** wie auf einem Markt\nFolge für den Städtebau: Räume schaffen, in denen sich Unbekannte begegnen können, ohne sich vertraut sein zu müssen. Oswald und Rieniets bauen auf diesem Gedanken auf.","source":"Städtebau II · Richard Sennett: Verfall und Ende des öffentlichen Lebens (1977 (dt. 1986)) · Reader S. 155–157","sketch":false,"text":"sennett"},
 {"id":"sz118","path":"staedtebau2","category":"Sennett · Öffentlicher Raum","question":"Worin gleichen sich Bühne und Straße nach Sennett?","answer":"In beiden Fällen tritt jemand vor ein **Publikum von Fremden**, das seine Vorgeschichte nicht kennt.\n- Glaubwürdigkeit entsteht allein im Auftritt: Sprache, Gestik, Kleidung, Zuhören.\n- In der Stadt kennt man den anderen nicht, im Theater tut man so, als kenne man ihn nicht.\n- Beide brauchen gemeinsame **Regeln**.\nBeispiel Paris im 18. Jahrhundert: Kleidung machte auf der Straße wie auf der Bühne die Rolle erkennbar.\nBegriff dafür: **Theatrum mundi**.","source":"Städtebau II · Richard Sennett: Verfall und Ende des öffentlichen Lebens (1977 (dt. 1986)) · Reader S. 155–157","sketch":false,"text":"sennett"},
 {"id":"sz119","path":"staedtebau2","category":"Sennett · Öffentlicher Raum","question":"Warum führt nach Sennett der Vorrang der Intimität zum Verfall des öffentlichen Lebens?","answer":"Wenn nur noch das „echte“, private Ich als glaubwürdig gilt, erscheint Rollenspiel als unecht. Dann fehlen die Regeln, mit denen Fremde unbefangen miteinander umgehen.\nFolgen:\n- Man meidet Fremde und zieht sich in Gleichartiges zurück.\n- Die **Vorstellungskraft** für andere Lebensweisen schrumpft.\n- Der öffentliche Raum wird bloßer Durchgang.\nAnschluss an andere Texte: Nicht-Orte bei Augé, Teilöffentlichkeiten bei Rieniets, abgeschottete Teilstädte bei Sieverts.","source":"Städtebau II · Richard Sennett: Verfall und Ende des öffentlichen Lebens (1977 (dt. 1986)) · Reader S. 155–157","sketch":false,"text":"sennett"},
 {"id":"sz120","path":"staedtebau2","category":"Läpple · Globale Stadtentwicklung","question":"Dieter Läpple, „Das Jahrhundert der Städte und die Diversität städtischer Entwicklungsmuster“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Die Welt wird städtisch, aber nicht überall gleich. Wachstum und Schrumpfung, Reichtum und Armut stehen nebeneinander. Es gibt deshalb kein einheitliches Modell der Stadtentwicklung.\n**Hauptthesen**\n- Verstädterung ist weltweit, verläuft aber nach sehr unterschiedlichen Mustern.\n- Die Stadt siegt über das Land und verliert dabei ihre klare Kontur.\n- Nicht die Megastädte wachsen am schnellsten, sondern die mittleren und kleineren Städte.\n- Globalisierung zerstreut Routinearbeit und konzentriert hochwertige Arbeit.\n- Informelle Siedlungen sind auch Orte der Hoffnung und der Wirtschaft.\n- Die Rückkehr in die Stadt hat eine Kehrseite: Gentrifizierung und Verdrängung.\n- Wachstum und Schrumpfung finden gleichzeitig statt.\n- Die gute Stadt ist vielfältig und bleibt ein Möglichkeitsraum.","source":"Städtebau II · Dieter Läpple: Das Jahrhundert der Städte und die Diversität städtischer Entwicklungsmuster (2011) · Reader S. 159–172","sketch":false,"text":"laepple-staedte"},
 {"id":"sz121","path":"staedtebau2","category":"Läpple · Globale Stadtentwicklung","question":"Erklären Sie die Begriffe aus dem Text (Läpple): Global City · Standortparadox · Intermediäre Stadt · Gentrifizierung · Amalgame Stadt.","answer":"- **Global City:** Von Saskia Sassen geprägter Begriff für Städte, in denen die Steuerung der Weltwirtschaft gebündelt ist, z. B. New York, London, Tokio.\n- **Standortparadox:** Nach Michael Porter: Je globaler die Wirtschaft, desto wichtiger werden lokale Vorteile wie Wissen, Netzwerke und Nähe.\n- **Intermediäre Stadt:** Stadt mittlerer Größe zwischen Dorf und Metropole, im Text unter 500.000 Einwohnern.\n- **Gentrifizierung:** Aufwertung eines Quartiers, bei der ärmere Bewohner durch wohlhabendere verdrängt werden.\n- **Amalgame Stadt:** Bild für eine Stadt, in der sich viele Nutzungen, Gruppen und Zeiten vermischen.","source":"Städtebau II · Dieter Läpple: Das Jahrhundert der Städte und die Diversität städtischer Entwicklungsmuster (2011) · Reader S. 159–172","sketch":false,"text":"laepple-staedte"},
 {"id":"sz122","path":"staedtebau2","category":"Läpple · Globale Stadtentwicklung","question":"Was meint Läpple mit dem „Jahrhundert der Städte“, und welcher Widerspruch steckt darin?","answer":"Zum ersten Mal lebt die **Mehrheit der Menschheit in Städten**. Anfang des 19. Jahrhunderts waren es unter 3 %, Anfang des 20. Jahrhunderts etwa 10 %.\n**Der Widerspruch**\n- Die Stadt setzt sich weltweit gegen das Land durch.\n- Gleichzeitig verschwimmt, was eine Stadt überhaupt ist: Sie zerfließt in die Region, Stadt und Land sind kaum noch zu trennen.\n**Folge:** Statt eines Modells gibt es viele Entwicklungsmuster nebeneinander.","source":"Städtebau II · Dieter Läpple: Das Jahrhundert der Städte und die Diversität städtischer Entwicklungsmuster (2011) · Reader S. 159–172","sketch":false,"text":"laepple-staedte"},
 {"id":"sz123","path":"staedtebau2","category":"Läpple · Globale Stadtentwicklung","question":"Vergleichen Sie die Stadtentwicklung im globalen Süden und im globalen Norden.","answer":"**Süden**\n- starkes Wachstum: 2,3 Mrd. (2005) auf 5,3 Mrd. (2050, Prognose im Text)\n- am schnellsten in Städten unter 500.000 Einwohnern\n- viele informelle Siedlungen, etwa 1 Mrd. Menschen\n**Norden**\n- lange Suburbanisierung, rund 40 % der Städte schrumpften\n- heute Renaissance der Innenstädte, aber nicht überall\n**Kritik an der Formel** „Armut treibt die Verstädterung, Reichtum löst die Stadt auf“: zu einfach. In beiden Teilen gibt es Wachstum, Schrumpfung, Armut und Reichtum nebeneinander.","source":"Städtebau II · Dieter Läpple: Das Jahrhundert der Städte und die Diversität städtischer Entwicklungsmuster (2011) · Reader S. 159–172","sketch":false,"text":"laepple-staedte"},
 {"id":"sz124","path":"staedtebau2","category":"Läpple · Globale Stadtentwicklung","question":"Warum macht die Globalisierung Städte nicht überflüssig? Erklären Sie das Standortparadox.","answer":"- **Flache Welt:** Einfache, standardisierte Arbeit lässt sich fast überall erledigen und verteilt sich.\n- **Spitze Welt:** Forschung, Finanzen, Entscheidungen und Kreativarbeit konzentrieren sich an wenigen Orten.\n**Standortparadox (Porter):** Was überall verfügbar ist, bringt keinen Vorteil mehr. Entscheidend wird, was an einen Ort gebunden ist: Wissen, Vertrauen, Netzwerke, persönliche Begegnung.\n**Beispiel:** Global Cities wie New York, London oder Tokio als Steuerungszentralen (Sassen).","source":"Städtebau II · Dieter Läpple: Das Jahrhundert der Städte und die Diversität städtischer Entwicklungsmuster (2011) · Reader S. 159–172","sketch":false,"text":"laepple-staedte"},
 {"id":"sz125","path":"staedtebau2","category":"Läpple · Globale Stadtentwicklung","question":"Welche Gründe nennt Läpple für die Renaissance der Stadt, und welche Kehrseiten hat sie?","answer":"**Gründe**\n- Wissens- und Kreativwirtschaft braucht Nähe und Austausch\n- die Stadt als vielfältiger Arbeitsmarkt, wichtig bei unsicheren Berufswegen\n- Haushalte mit zwei Berufstätigen brauchen kurze Wege\n- der Traum vom Eigenheim im Umland verblasst\n**Kehrseiten**\n- Gentrifizierung und Verdrängung\n- wachsende soziale Spaltung\n- schrumpfende Städte und Regionen bleiben zurück\nReurbanisierung und Suburbanisierung laufen zugleich weiter.","source":"Städtebau II · Dieter Läpple: Das Jahrhundert der Städte und die Diversität städtischer Entwicklungsmuster (2011) · Reader S. 159–172","sketch":false,"text":"laepple-staedte"},
 {"id":"sz126","path":"staedtebau2","category":"Läpple · Globale Stadtentwicklung","question":"Wie bewertet Läpple informelle Siedlungen? Nennen Sie ein Beispiel.","answer":"Er sieht **Elend und Potenzial zugleich** und unterscheidet Slums der Verzweiflung und Slums der Hoffnung.\n**Beispiel Dharavi, Mumbai**\n- sehr dicht, schlechte Infrastruktur\n- im Text rund 15.000 Kleinbetriebe\n- großer Teil der Recyclingwirtschaft der Stadt, enge Verbindung von Wohnen und Arbeiten\n**Folge für die Planung:** eher schrittweise verbessern als abreißen, weil sonst Existenzen und Netzwerke verloren gehen (eigene Schlussfolgerung).","source":"Städtebau II · Dieter Läpple: Das Jahrhundert der Städte und die Diversität städtischer Entwicklungsmuster (2011) · Reader S. 159–172","sketch":false,"text":"laepple-staedte"},
 {"id":"sz127","path":"staedtebau2","category":"Läpple · Produktive Stadt","question":"Dieter Läpple, „Produktion zurück in die Stadt. Ein Plädoyer“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Wer nur Wohnungen baut, baut keine Stadt. Neue, leise und kleinteilige Produktion kann in die Stadt zurückkehren und bringt Arbeit, Mischung und Integration.\n**Hauptthesen**\n- Reiner Wohnungsbau schafft Siedlungen, aber keine Stadt.\n- Funktionstrennung passt nicht mehr zu heutiger, verträglicher Produktion.\n- Integration braucht Arbeit, auch einfache Arbeit in der Nähe.\n- Die postindustrielle Stadt ist ein Mythos, Industrie und Dienstleistung gehören zusammen.\n- Neue Technik macht Produktion stadtverträglich und stapelbar.\n- Lokale Betriebe brauchen bezahlbare Räume und Unterstützung vor Ort.\n- Leitbild ist das Sowohl-als-auch von Wohnen und Arbeiten.","source":"Städtebau II · Dieter Läpple: Produktion zurück in die Stadt. Ein Plädoyer (2016) · Reader S. 173–181","sketch":false,"text":"laepple-produktion"},
 {"id":"sz128","path":"staedtebau2","category":"Läpple · Produktive Stadt","question":"Erklären Sie die Begriffe aus dem Text (Läpple): Produktive Stadt · Urban Manufacturing · FabLab · Trennungsgrundsatz.","answer":"- **Produktive Stadt:** Stadt, in der Handwerk und Industrie wieder mitten zwischen Wohnen, Kultur und Handel Platz haben.\n- **Urban Manufacturing:** Kleinteilige, oft handwerkliche oder digitale Fertigung in der Stadt, nah an Kunden und Kreativen.\n- **FabLab:** Offene Werkstatt mit digitalen Maschinen wie 3-D-Drucker und Lasercutter.\n- **Trennungsgrundsatz:** Planungsregel, nach der störende und empfindliche Nutzungen räumlich getrennt werden.","source":"Städtebau II · Dieter Läpple: Produktion zurück in die Stadt. Ein Plädoyer (2016) · Reader S. 173–181","sketch":false,"text":"laepple-produktion"},
 {"id":"sz129","path":"staedtebau2","category":"Läpple · Produktive Stadt","question":"Warum kritisiert Läpple eine Politik, die nur auf Wohnungsbau setzt?","answer":"- Es entstehen **monofunktionale Siedlungen** ohne Arbeit, Handwerk und Leben im Erdgeschoss.\n- Alte Fehler der funktionsgetrennten Stadt wiederholen sich.\n- Wohnungsbau verdrängt bezahlbare Gewerbeflächen.\n- Integration gelingt nicht allein durch Wohnraum, sondern vor allem durch **Arbeit**.\n**Forderung:** „Wohnen und mehr“, also gemischte Quartiere mit gewerblich oder gemeinschaftlich nutzbaren Erdgeschossen.","source":"Städtebau II · Dieter Läpple: Produktion zurück in die Stadt. Ein Plädoyer (2016) · Reader S. 173–181","sketch":false,"text":"laepple-produktion"},
 {"id":"sz130","path":"staedtebau2","category":"Läpple · Produktive Stadt","question":"Erklären Sie die drei Wege, auf denen Produktion in die Stadt zurückkehren kann.","answer":"**1. Stadtverträgliche Industrie**\n- digital gesteuert, leise, emissionsarm\n- in Geschossen gestapelt, spart Fläche\n- Beispiel: Wittenstein in Fellbach\n**2. Lokal eingebettete Ökonomie**\n- Handwerk, Reparatur, migrantische Betriebe\n- braucht günstige Räume und Ansprechpartner\n- Beispiel: Weltgewerbehof, IBA Hamburg-Wilhelmsburg\n**3. Urban Manufacturing**\n- Manufakturen, Maker, FabLabs\n- eng verbunden mit Design und Kreativwirtschaft","source":"Städtebau II · Dieter Läpple: Produktion zurück in die Stadt. Ein Plädoyer (2016) · Reader S. 173–181","sketch":false,"text":"laepple-produktion"},
 {"id":"sz131","path":"staedtebau2","category":"Läpple · Produktive Stadt","question":"Was meint Läpple mit dem „Mythos der postindustriellen Stadt“?","answer":"Der Mythos: Dienstleistung **ersetzt** Industrie, Städte kommen ohne Produktion aus.\n**Läpples Gegenargument**\n- Industrie und Dienstleistung **ergänzen** sich: Entwicklung, Wartung, Logistik und Design hängen an der Produktion.\n- Wandert die Produktion ab, folgen Wissen und Dienstleistungen.\n- Die Deindustrialisierung der USA dient als Warnung.\n**Folge:** Flächen für Produktion in der Stadt sichern.","source":"Städtebau II · Dieter Läpple: Produktion zurück in die Stadt. Ein Plädoyer (2016) · Reader S. 173–181","sketch":false,"text":"laepple-produktion"},
 {"id":"sz132","path":"staedtebau2","category":"Läpple · Produktive Stadt","question":"Welche planungsrechtliche Hürde steht der produktiven Stadt entgegen, und was hat sich seitdem geändert?","answer":"**Hürde:** Der Trennungsgrundsatz und die Gebietstypen der BauNVO halten Wohnen und Gewerbe auseinander. Das stammt aus einer Zeit lauter und schmutziger Industrie.\n**Ergänzung (nicht im Text):** Seit 2017 gibt es das **Urbane Gebiet (MU, § 6a BauNVO)**. Es erlaubt Wohnen, Gewerbe und soziale Einrichtungen in dichter Mischung. Die Mischung muss nicht gleichgewichtig sein.\n**Offen bleibt:** Lärmschutz, Bodenpreise und der Schutz bezahlbarer Gewerberäume.","source":"Städtebau II · Dieter Läpple: Produktion zurück in die Stadt. Ein Plädoyer (2016) · Reader S. 173–181","sketch":false,"text":"laepple-produktion"},
 {"id":"sz133","path":"staedtebau2","category":"Wolfrum · Nachhaltige Stadt","question":"Sophie Wolfrum, „Post-Oil City. Das Kapsel-Denken überwinden“: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Eine Stadt ist keine abgeschlossene Kapsel. Wer eine Stadt „emissionsfrei“ nennt, muss sagen, wo die Systemgrenze liegt. Nachhaltigkeit braucht keine Rezepte, sondern sorgfältige Arbeit am Bestand und am Ort.\n**Hauptthesen**\n- Die Stadt ist ein offenes System, keine Kapsel.\n- Ob eine Stadt CO₂-frei ist, hängt davon ab, wo man die Systemgrenze zieht.\n- Städte waren nie allein nachhaltig, sie brauchen ihr Hinterland.\n- Der Begriff Nachhaltigkeit muss enger gefasst werden, sonst wird er beliebig.\n- Technik wie das Elektroauto reicht nicht, auch Siedlungs- und Lebensmuster müssen sich ändern.\n- Nachhaltiger Städtebau ist vor allem Reparatur der funktionsgetrennten Moderne.\n- Es gibt keine Patentrezepte, gefragt ist Sorgfalt für den einzelnen Ort.","source":"Städtebau II · Sophie Wolfrum: Post-Oil City. Das Kapsel-Denken überwinden (2011) · Reader S. 183–187","sketch":false,"text":"wolfrum"},
 {"id":"sz134","path":"staedtebau2","category":"Wolfrum · Nachhaltige Stadt","question":"Erklären Sie die Begriffe aus dem Text (Wolfrum): Post-Oil City · Systemgrenze · Kapsel-Denken · Hinterland.","answer":"- **Post-Oil City:** Stadt nach dem Erdölzeitalter, deren Energie, Verkehr und Form nicht mehr von fossilen Brennstoffen abhängen.\n- **Systemgrenze:** Festlegung, was bei einer Bilanz mitgezählt wird. Sie entscheidet über das Ergebnis.\n- **Kapsel-Denken:** Vorstellung, eine Stadt lasse sich als geschlossenes, technisch geregeltes System von der Umwelt trennen.\n- **Hinterland:** Umland und ferne Gebiete, aus denen eine Stadt Nahrung, Energie, Wasser und Arbeitskräfte bezieht.","source":"Städtebau II · Sophie Wolfrum: Post-Oil City. Das Kapsel-Denken überwinden (2011) · Reader S. 183–187","sketch":false,"text":"wolfrum"},
 {"id":"sz135","path":"staedtebau2","category":"Wolfrum · Nachhaltige Stadt","question":"Erklären Sie das „Kapsel-Denken“ und warum Wolfrum es überwinden will.","answer":"**Kapsel-Denken:** Die Stadt wird als geschlossenes, technisch geregeltes Objekt verstanden, das unabhängig von seiner Umwelt funktioniert.\n**Bilder dafür**\n- Buckminster Fullers Kuppel über Manhattan\n- Walking City von Archigram (Ron Herron, 1964)\n- in Teilen Masdar City\n**Kritik**\n- Städte tauschen ständig Energie, Waren, Wasser und Menschen mit der Umgebung aus.\n- Eine Kapsel blendet Kosten und Abhängigkeiten aus.\n- Stadt muss als offenes, verflochtenes System geplant werden.","source":"Städtebau II · Sophie Wolfrum: Post-Oil City. Das Kapsel-Denken überwinden (2011) · Reader S. 183–187","sketch":true,"text":"wolfrum"},
 {"id":"sz136","path":"staedtebau2","category":"Wolfrum · Nachhaltige Stadt","question":"Diskutieren Sie Masdar City: Ist sie eine nachhaltige Stadt?","answer":"**Projekt:** Planstadt bei Abu Dhabi, Entwurf Foster + Partners, Ziel „zero carbon“.\n**Dafür**\n- lehrreiches Experiment für Energie und Verkehr\n- enge, verschattete Gassen nach dem Vorbild traditioneller Bauweise\n**Dagegen**\n- Flughafen, Parkhäuser, Pendler und Bauarbeiter werden nicht mitgerechnet\n- eher Projekt oder Themenpark als gewachsene Stadt\n**Fazit:** Die Bilanz stimmt nur wegen der eng gezogenen Systemgrenze. Als Versuch wertvoll, als Modell für die nachhaltige Stadt nicht ausreichend.","source":"Städtebau II · Sophie Wolfrum: Post-Oil City. Das Kapsel-Denken überwinden (2011) · Reader S. 183–187","sketch":false,"text":"wolfrum"},
 {"id":"sz137","path":"staedtebau2","category":"Wolfrum · Nachhaltige Stadt","question":"Welche Leitbilder führten zur postfossilen Stadt? Ordnen Sie zeitlich.","answer":"- **Ende 19. Jh.: gesunde Stadt.** Hygiene, Licht, Luft, später Funktionstrennung\n- **1972:** Club of Rome, Grenzen des Wachstums\n- **1970er/80er: Stadtökologie**\n- **1987:** Brundtland-Bericht, Begriff der nachhaltigen Entwicklung\n- **1992:** Agenda 21, Rio\n- **1994:** Aalborg-Charta europäischer Städte\n- **1996:** Habitat II, Istanbul\n- **danach: postfossile Stadt** als engere, auf Energie und Stoffe bezogene Frage","source":"Städtebau II · Sophie Wolfrum: Post-Oil City. Das Kapsel-Denken überwinden (2011) · Reader S. 183–187","sketch":false,"text":"wolfrum"},
 {"id":"sz138","path":"staedtebau2","category":"Wolfrum · Nachhaltige Stadt","question":"Warum nennt Wolfrum nachhaltigen Städtebau eine Reparatur der Moderne?","answer":"Die moderne Stadt trennte Funktionen, baute locker und setzte auf das Auto. Sie ist damit vom **Erdöl abhängig**.\n**Die heutigen Ziele kehren das um:**\n- Dichte statt Auflockerung\n- Mischung statt Trennung\n- kurze Wege und Netze statt Autoverkehr\n- kleine Kreisläufe für Energie, Wasser, Nahrung\n- Landschaft als Teil des Entwurfs (Landscape Urbanism)\nEin neuer Antrieb allein ändert das Siedlungsmuster nicht.","source":"Städtebau II · Sophie Wolfrum: Post-Oil City. Das Kapsel-Denken überwinden (2011) · Reader S. 183–187","sketch":false,"text":"wolfrum"},
 {"id":"sz139","path":"staedtebau2","category":"BMI · Nachhaltige Stadt","question":"Neue Leipzig-Charta: Nennen Sie die Kernaussage und die Hauptthesen.","answer":"**Kernaussage:** Europas Leitdokument für Stadtentwicklung: Städte sollen gerecht, grün und produktiv sein. Dafür planen sie integriert, beteiligen die Menschen und bleiben als Kommune handlungsfähig.\n**Hauptthesen**\n- Städte haben die Kraft, den Wandel zum Nutzen aller zu gestalten.\n- Eine gute Stadt ist gerecht, grün und produktiv zugleich.\n- Probleme lassen sich nur integriert lösen, also über Fachgrenzen hinweg.\n- Beteiligung heißt auch Koproduktion: Menschen gestalten mit, statt nur gefragt zu werden.\n- Planung muss Quartier, Stadt und Region zusammendenken.\n- Kommunen brauchen Recht, Geld, Personal und Zugriff auf Boden.\n- Digitalisierung ist Werkzeug und Gestaltungsaufgabe, kein Selbstzweck.","source":"Städtebau II · BMI (Hrsg.): Neue Leipzig-Charta. Die transformative Kraft der Städte für das Gemeinwohl (2020) · Reader S. 189–197","sketch":false,"text":"leipzig-charta"},
 {"id":"sz140","path":"staedtebau2","category":"BMI · Nachhaltige Stadt","question":"Erklären Sie die Begriffe aus dem Text (BMI): Gemeinwohl · Integrierte Stadtentwicklung · Koproduktion · Funktional zusammenhängender Raum · Daseinsvorsorge.","answer":"- **Gemeinwohl:** Das, was der Allgemeinheit dient, im Unterschied zu Einzelinteressen.\n- **Integrierte Stadtentwicklung:** Planung, die soziale, ökologische, wirtschaftliche und räumliche Fragen gemeinsam betrachtet und abwägt.\n- **Koproduktion:** Bewohner, Vereine, Wirtschaft und Verwaltung entwickeln und tragen Projekte gemeinsam.\n- **Funktional zusammenhängender Raum:** Stadt und Umland, die durch Pendeln, Versorgung oder Landschaft verbunden sind, auch über Gemeindegrenzen hinweg.\n- **Daseinsvorsorge:** Grundversorgung mit Wasser, Energie, Verkehr, Bildung, Gesundheit und Ähnlichem.","source":"Städtebau II · BMI (Hrsg.): Neue Leipzig-Charta. Die transformative Kraft der Städte für das Gemeinwohl (2020) · Reader S. 189–197","sketch":false,"text":"leipzig-charta"},
 {"id":"sz141","path":"staedtebau2","category":"BMI · Nachhaltige Stadt","question":"Nennen und erklären Sie die drei Dimensionen der Neuen Leipzig-Charta.","answer":"**Gerechte Stadt**\n- Chancengleichheit, bezahlbares Wohnen\n- Zugang zu Bildung, Gesundheit und Versorgung für alle\n**Grüne Stadt**\n- Klimaschutz und Klimaanpassung\n- Grün- und Wasserflächen, saubere Luft, Kreislaufwirtschaft, klimafreundlicher Verkehr\n**Produktive Stadt**\n- vielfältige Wirtschaft, Arbeitsplätze, Innovation\n- Handwerk, kleine Betriebe und verträgliche Produktion in der Stadt\n**Quer dazu:** Digitalisierung.","source":"Städtebau II · BMI (Hrsg.): Neue Leipzig-Charta. Die transformative Kraft der Städte für das Gemeinwohl (2020) · Reader S. 189–197","sketch":false,"text":"leipzig-charta"},
 {"id":"sz142","path":"staedtebau2","category":"BMI · Nachhaltige Stadt","question":"Nennen Sie die fünf Prinzipien guter Stadtentwicklung nach der Neuen Leipzig-Charta.","answer":"1. **Gemeinwohlorientierung:** Entscheidungen im Interesse der Allgemeinheit.\n2. **Integrierter Ansatz:** soziale, ökologische und wirtschaftliche Belange gemeinsam planen.\n3. **Beteiligung und Koproduktion:** Menschen früh einbinden und mitmachen lassen.\n4. **Mehrebenen-Ansatz:** Kommune, Region, Land, Bund und EU arbeiten zusammen.\n5. **Ortsbezogener Ansatz:** vom konkreten Ort und seinen Bedingungen ausgehen.","source":"Städtebau II · BMI (Hrsg.): Neue Leipzig-Charta. Die transformative Kraft der Städte für das Gemeinwohl (2020) · Reader S. 189–197","sketch":false,"text":"leipzig-charta"},
 {"id":"sz143","path":"staedtebau2","category":"BMI · Nachhaltige Stadt","question":"Auf welchen drei räumlichen Ebenen soll Stadtentwicklung ansetzen? Was wird wo gelöst?","answer":"- **Quartier:** Hier werden Probleme zuerst spürbar. Ort für Beteiligung und Experimente.\n- **Gesamte Kommune:** Hier entstehen verbindliche Strategien und Pläne. Sie gleicht zwischen Quartieren aus.\n- **Funktional zusammenhängender Raum:** Stadt und Umland. Hier werden Verkehr, Wohnungsmarkt, Freiraum, Energie und Versorgung abgestimmt.\n**Merksatz:** Quartier, Stadt, Region.","source":"Städtebau II · BMI (Hrsg.): Neue Leipzig-Charta. Die transformative Kraft der Städte für das Gemeinwohl (2020) · Reader S. 189–197","sketch":true,"text":"leipzig-charta"},
 {"id":"sz144","path":"staedtebau2","category":"BMI · Nachhaltige Stadt","question":"Was brauchen Kommunen nach der Neuen Leipzig-Charta, um handlungsfähig zu sein?","answer":"- **passende Rechtsrahmen** auf allen Ebenen\n- **Investitionsmittel**, eigene Einnahmen und Förderung\n- **qualifiziertes Personal**\n- **Steuerung** von Infrastruktur, Daseinsvorsorge und Wohlfahrt\n**Zwei zentrale Handlungsfelder**\n- aktive, strategische Bodenpolitik und Flächennutzungsplanung\n- aktive Gestaltung des digitalen Wandels\n**Zusammenhang:** Ohne Zugriff auf Boden bleiben Ziele wie bezahlbares Wohnen Wunschdenken.","source":"Städtebau II · BMI (Hrsg.): Neue Leipzig-Charta. Die transformative Kraft der Städte für das Gemeinwohl (2020) · Reader S. 189–197","sketch":false,"text":"leipzig-charta"},
 {"id":"sz145","path":"staedtebau2","category":"BMI · Nachhaltige Stadt","question":"Was ist neu gegenüber der Leipzig-Charta von 2007, und was bleibt gleich?","answer":"**Gleich:** integrierte Stadtentwicklung als Kern, Aufmerksamkeit für benachteiligte Quartiere, Leitbild der europäischen Stadt.\n**Neu oder stärker betont**\n- Gemeinwohl als Leitbegriff\n- die drei Dimensionen gerecht, grün, produktiv\n- Klima, Digitalisierung, Pandemien\n- Koproduktion\n- aktive Bodenpolitik\n- Bezug auf Agenda 2030 (SDG 11), Pariser Abkommen und Urbane Agenda der EU","source":"Städtebau II · BMI (Hrsg.): Neue Leipzig-Charta. Die transformative Kraft der Städte für das Gemeinwohl (2020) · Reader S. 189–197","sketch":false,"text":"leipzig-charta"},
 {"id":"sz146","path":"staedtebau2","category":"Vergleich · Überblick","question":"Vergleichen Sie die Haltungen von Maas und Roskamm zur baulichen Dichte.","answer":"**Winy Maas (MVRDV)**\n- Dichte als **Entwurfswerkzeug**: stapeln, Fläche sparen, Extreme testen\n- Interesse an neuen Raumqualitäten durch Verdichtung\n**Nikolai Roskamm**\n- Dichte als **Begriff**: ein Verhältnis von Baumasse zu Fläche\n- Ergebnis hängt von der Bezugsfläche ab, Bewertung vom Zeitgeist\n- Warnung davor, aus Dichte automatisch Urbanität oder soziale Folgen abzuleiten\n**Gemeinsam:** Eine Zahl allein sagt nichts über Qualität. Entscheidend ist, wie die Dichte räumlich organisiert ist.","source":"Städtebau II · Reader · textübergreifend","sketch":false,"text":"vergleich"},
 {"id":"sz147","path":"staedtebau2","category":"Vergleich · Überblick","question":"Vergleichen Sie Sieverts und Sonne: Was ist für sie Stadt?","answer":"**Sieverts, Zwischenstadt**\n- verstreute Stadtlandschaft als Lebenswirklichkeit vieler Menschen\n- weder Stadt noch Land, aber gestaltbar\n- Aufgabe: lesbar machen, Landschaft als Bindeglied\n**Sonne, Urbanität**\n- Stadt braucht dichten, gemischten, gefassten Stadtraum\n- bauliche Form ist Teil der Urbanität, sie entsteht nicht allein aus Lebensstil\n**Kern des Streits:** Soll man die Zersiedelung annehmen und verbessern, oder ihr das Modell der dichten Stadt entgegensetzen?","source":"Städtebau II · Reader · textübergreifend","sketch":false,"text":"vergleich"},
 {"id":"sz148","path":"staedtebau2","category":"Vergleich · Überblick","question":"Wie beurteilen Sennett, Augé und Rieniets den öffentlichen Raum?","answer":"- **Sennett (1977):** Das öffentliche Leben verfällt. Die Menschen ziehen sich ins Private zurück, der Raum dient nur noch der Bewegung.\n- **Augé (2000):** Es entstehen **Nicht-Orte** wie Flughäfen, Autobahnen und Einkaufszentren, ohne Geschichte und Beziehung. Ob etwas ein Ort ist, hängt auch von der Person ab.\n- **Rieniets (2014):** Begegnung findet weiter statt, oft an alltäglichen, öffentlich **genutzten** Räumen, egal wem sie gehören.\n**Entwicklung:** vom Verlust über die neutrale Beschreibung zur Entwurfsaufgabe.","source":"Städtebau II · Reader · textübergreifend","sketch":false,"text":"vergleich"},
 {"id":"sz149","path":"staedtebau2","category":"Vergleich · Überblick","question":"Was verbindet Niemann und Schädler, Fingerhuth und Christiaanse in ihrem Verständnis von Planung?","answer":"Alle drei verstehen Stadt als **Prozess im Bestand**, nicht als fertiges Bild.\n- **Niemann und Schädler:** Brachen schrittweise aktivieren, auch mit Zwischennutzung und vielen Beteiligten\n- **Fingerhuth:** Stadt verändert sich ständig, Planung begleitet Transformation\n- **Christiaanse:** die Stadt als Loft, ein robustes Gerüst mit offenen Nutzungen und wenigen klaren Regeln\n**Gegenposition:** Lampugnani betont Dauer und feste handwerkliche Regeln.\n**Verbindung:** Offenheit funktioniert nur mit einem stabilen Rahmen.","source":"Städtebau II · Reader · textübergreifend","sketch":false,"text":"vergleich"},
 {"id":"sz150","path":"staedtebau2","category":"Vergleich · Überblick","question":"Vergleichen Sie Koolhaas und Lampugnani: Wie sollen Architekten mit Neuem und mit Tradition umgehen?","answer":"**Koolhaas**\n- Die heutige Stadt entsteht ohne Rücksicht auf Identität und Geschichte.\n- Identität kann auch einengen.\n- Städtebau soll Möglichkeiten eröffnen und Unsicherheit annehmen.\n**Lampugnani**\n- Entwurf ist Handwerk mit überlieferten Regeln.\n- Neuheit ist kein Wert an sich, Dauer schon.\n- Stadt braucht lesbare Räume und intelligente Banalität.\n**Gemeinsam:** Beide misstrauen der bloßen Form um der Form willen.","source":"Städtebau II · Reader · textübergreifend","sketch":false,"text":"vergleich"},
 {"id":"sz151","path":"staedtebau2","category":"Vergleich · Überblick","question":"Mall und Waterfront: Welche ähnlichen Chancen und Gefahren zeigen die Texte?","answer":"**Chancen**\n- Impuls für Zentren, Investitionen, neue öffentliche Räume\n- Umnutzung großer Flächen in guter Lage\n**Gefahren**\n- Privatisierung, Kontrolle, nur Konsum\n- überall gleiche Bilder statt Eigenart des Ortes\n- Verdrängung und Abkopplung von der übrigen Stadt\n**Qualitätskriterien**\n- Anbindung an das Stadtnetz\n- Nutzungsmischung, auch Wohnen und Arbeit\n- öffentliche Zugänglichkeit\n- Bezug zur Geschichte des Ortes","source":"Städtebau II · Reader · textübergreifend","sketch":false,"text":"vergleich"},
 {"id":"sz152","path":"staedtebau2","category":"Vergleich · Überblick","question":"Zeigen Sie an vier Texten, wie sich die Kritik an der Funktionstrennung entwickelt.","answer":"- **Benevolo:** Die ungesunde Industriestadt ist der Anlass, Stadt neu zu ordnen.\n- **Sonne:** Urbanität braucht Mischung und gefassten Raum, die aufgelockerte Stadt verliert beides.\n- **Läpple (2016):** Produktion ist heute leise genug, um in die Stadt zurückzukehren.\n- **Neue Leipzig-Charta (2020):** Die gemischte, kompakte Stadt wird europäisches Leitbild.\n**Logik:** Die Trennung war eine Antwort auf reale Missstände. Die Gründe sind weitgehend entfallen, die Folgen sind geblieben.","source":"Städtebau II · Reader · textübergreifend","sketch":false,"text":"vergleich"},
 {"id":"sz153","path":"staedtebau2","category":"Vergleich · Überblick","question":"Entwerfen Sie ein altes Hafen- oder Bahnareal neu. Welche Lehren aus dem Reader wenden Sie an?","answer":"1. **Bestand lesen:** Spuren und robuste Gebäude erhalten (Christiaanse, Fingerhuth).\n2. **Offen planen:** Zwischennutzung und Phasen statt fertigem Bild (Niemann und Schädler).\n3. **Anbinden:** Wege und Blickachsen in die Stadt, Ufer öffentlich (Giovinazzi und Moretti, Niemann und Werner).\n4. **Mischen:** Wohnen, Kultur und Produktion (Läpple).\n5. **Dichte prüfen:** nach räumlicher Qualität, nicht nur nach Kennzahl (Roskamm, Maas).\n6. **Begegnung ermöglichen:** alltägliche Räume für alle (Rieniets).\n7. **Gemeinwohl sichern:** Bodenpolitik und Beteiligung (Neue Leipzig-Charta).","source":"Städtebau II · Reader · textübergreifend","sketch":true,"text":"vergleich"},
 {"id":"gz001","path":"gebaeudelehre2","category":"Theater","question":"Welche Bühnentypen kennen Sie?","answer":"Vier Grundtypen, geordnet nach dem Verhältnis von Bühne und Publikum:\n- **Guckkastenbühne (Konkavbühne):** Zuschauer sitzen vor einer gerahmten Bühnenöffnung.\n- **Theatron (Konvexbühne):** Die Bühne ragt vor, Zuschauer umgeben sie auf drei Seiten.\n- **Arena (Rundbühne):** Zuschauer sitzen rundherum.\n- **Raumbühne:** Bühne und Publikum teilen einen Raum ohne feste Trennung.\nDazu kommen **flexible Bühnen**, die zwischen den Typen wechseln, und Sonderformen wie die Simultanbühne des Mittelalters.","source":"Gebäudelehre II · Theater · Frage 1","sketch":false},
 {"id":"gz002","path":"gebaeudelehre2","category":"Theater","question":"Mit welchem anderen Begriff kann man eine „Rundbühne“ bezeichnen? Beschreiben Sie diese und nennen Sie ein Beispiel.","answer":"Anderer Begriff: **Arenabühne** (Arena, englisch „theatre in the round“).\n- Die Spielfläche liegt in der Mitte, das Publikum sitzt **rundherum**.\n- große Nähe, viele Plätze mit kurzem Abstand\n- keine bevorzugte Ansicht, kaum Kulissen, Auftritte durch das Publikum\n**Beispiel:** Arena Stage in Washington (Harry Weese, 1961). Historisches Vorbild ist das Amphitheater, z. B. das Kolosseum.","source":"Gebäudelehre II · Theater · Frage 2","sketch":true},
 {"id":"gz003","path":"gebaeudelehre2","category":"Theater","question":"Mit welchem anderen Begriff kann man eine „Konvexbühne“ bezeichnen? Beschreiben Sie diese und nennen Sie ein Beispiel.","answer":"Anderer Begriff: **Theatron** (auch offene Bühne, englisch „thrust stage“).\n- Die Bühne wölbt oder schiebt sich **in den Zuschauerraum vor**.\n- Das Publikum umgibt sie auf etwa drei Seiten, oft in ansteigenden Reihen.\n- wenig Kulisse, der Spieler wirkt plastisch, Zuschauer sehen einander\n**Beispiele:** Theater von Epidauros, Globe Theatre in London, Olivier Theatre im National Theatre London.","source":"Gebäudelehre II · Theater · Frage 3","sketch":true},
 {"id":"gz004","path":"gebaeudelehre2","category":"Theater","question":"Mit welchem anderen Begriff kann man eine „Konkavbühne“ bezeichnen? Beschreiben Sie diese und nennen Sie ein Beispiel.","answer":"Anderer Begriff: **Guckkastenbühne** (Rahmen- oder Proszeniumsbühne).\n- Die Bühne liegt **hinter einer gerahmten Öffnung**, dem Bühnenportal.\n- Das Publikum blickt frontal darauf wie durch eine fehlende „vierte Wand“.\n- Platz für Kulissen, Bühnenturm, Seiten- und Hinterbühne, starke Illusion\n- klare Trennung von Spiel und Publikum, meist durch Orchestergraben und Vorhang\n**Beispiele:** Teatro Farnese in Parma (frühes festes Portal), Opéra Garnier in Paris, Festspielhaus Bayreuth.","source":"Gebäudelehre II · Theater · Frage 4","sketch":true},
 {"id":"gz005","path":"gebaeudelehre2","category":"Theater","question":"Beschreiben Sie eine Raumbühne und nennen Sie ein Beispiel.","answer":"Bei der **Raumbühne** gibt es keine feste Grenze zwischen Bühne und Zuschauerraum. Der ganze Raum kann Spielort sein.\n- Spiel an mehreren Stellen, auf mehreren Ebenen oder um das Publikum herum\n- kaum Kulisse, Raum, Licht und Bewegung wirken selbst\n- keine feste Blickrichtung, das Publikum wird Teil des Geschehens\n**Beispiele**\n- Friedrich Kieslers Raumbühne, Wien 1924\n- Festspielhaus Hellerau als gemeinsamer Saal für Spiel und Publikum","source":"Gebäudelehre II · Theater · Frage 5","sketch":false},
 {"id":"gz006","path":"gebaeudelehre2","category":"Theater","question":"Nennen Sie ein Beispiel für eine flexible Bühne.","answer":"**Schaubühne am Lehniner Platz, Berlin**\n- Umbau des Kinos „Universum“ von Erich Mendelsohn (1928) durch Jürgen Sawade, Eröffnung 1981\n- Der Saal lässt sich in bis zu drei Räume teilen.\n- Hebbare Bodenflächen erlauben Guckkasten, Arena und Raumbühne.\n**Weitere Beispiele**\n- Totaltheater von Walter Gropius, 1927, nicht gebaut\n- Wyly Theatre in Dallas, REX/OMA, 2009","source":"Gebäudelehre II · Theater · Frage 6","sketch":false},
 {"id":"gz007","path":"gebaeudelehre2","category":"Theater","question":"Skizzieren Sie den Grundriss des Theaters von Epidauros und benennen Sie die Elemente.","answer":"**So skizzieren:** Zuerst den Kreis der Orchestra. Darum fächerförmig die Ränge, etwas mehr als ein Halbkreis. Davor quer das Rechteck des Bühnenhauses.\n**Elemente**\n- **Orchestra:** runde Spielfläche, etwa 20 m, in der Mitte der Altarstein (Thymele)\n- **Theatron:** Zuschauerraum im Hang\n- **Kerkides:** Keile, getrennt durch strahlenförmige Treppen\n- **Diazoma:** waagerechter Umgang zwischen unterem und oberem Rang\n- **Skene mit Proskenion:** Bühnenhaus mit vorgelagerter Spielzone\n- **Parodoi:** seitliche Zugänge\n**Fakten:** spätes 4. Jh. v. Chr., Polyklet dem Jüngeren zugeschrieben, 55 Reihen, bis etwa 14.000 Plätze, berühmte Akustik.","source":"Gebäudelehre II · Theater · Frage 7","sketch":true},
 {"id":"gz008","path":"gebaeudelehre2","category":"Theater","question":"Skizzieren Sie den Grundriss des „Teatro Olimpico“ und benennen Sie die Elemente.","answer":"**So skizzieren:** Ein querliegendes Rechteck. Unten eine **halbe Ellipse** mit Stufen, darüber ein schmaler rechteckiger Bühnenstreifen, dahinter eine Wand mit Öffnungen und strahlenförmigen Gassen.\n**Elemente**\n- **Cavea:** halbelliptische Sitzstufen, oben von einer Kolonnade abgeschlossen\n- **Orchestra:** kleine Fläche davor\n- **Proscenium:** breite, flache Spielfläche\n- **Scenae frons:** feste, prunkvolle Bühnenwand\n- **Porta regia:** großes Mitteltor, dazu Seitentore\n- **Perspektivgassen:** sieben Straßen, die sich nach hinten verkürzen","source":"Gebäudelehre II · Theater · Frage 8","sketch":true},
 {"id":"gz009","path":"gebaeudelehre2","category":"Theater","question":"Skizzieren Sie Grundriss und Schnitt des „Teatro Olimpico“ und beschreiben Sie das Gebäude. Wer hat es entworfen? Was sind die Besonderheiten?","answer":"**Entwurf:** Andrea Palladio, Vicenza, ab 1580. Nach seinem Tod vollendete **Vincenzo Scamozzi** den Bau mit den Kulissengassen, Eröffnung 1585.\n**Grundriss:** halbelliptische Cavea, schmale Bühne, feste Bühnenwand mit Gassen.\n**Schnitt:** steile Sitzstufen mit Kolonnade und Statuen, Bühnenwand in mehreren Geschossen, gemalter Himmel als Decke. Der Boden der Gassen steigt nach hinten an.\n**Besonderheiten**\n- ältestes erhaltenes überdachtes Theater der Neuzeit\n- römisches Theater als Innenraum, Außenraum wird nach innen geholt\n- gebaute Scheinperspektive aus Holz und Stuck zeigt die Straßen Thebens\n- ideale Sicht in die Gassen nur von wenigen Plätzen","source":"Gebäudelehre II · Theater · Frage 9","sketch":true},
 {"id":"gz010","path":"gebaeudelehre2","category":"Theater","question":"Skizzieren Sie den Grundriss des „Teatro Farnese“ und beschreiben Sie das Gebäude. Wer hat es entworfen? Was sind die Besonderheiten?","answer":"**Entwurf:** Giovanni Battista Aleotti, Parma, 1618, eingeweiht 1628. Im Palazzo della Pilotta für die Farnese gebaut.\n**So skizzieren:** Ein langes Rechteck. Ein **U aus Sitzstufen** umschließt eine große freie Fläche. Am offenen Ende steht das Portal, dahinter liegt die tiefe Bühne.\n**Besonderheiten**\n- frühes **festes Proszenium** mit Rahmen, Schritt zur Guckkastenbühne\n- bewegliche Kulissen statt fester Bühnenwand\n- die Mitte diente auch für Turniere und Wasserspiele\n- Holzbau, 1944 durch Bomben zerstört, danach wieder aufgebaut\n**Vergleich:** Olimpico mit fester Stadtkulisse, Farnese mit Rahmen und wechselnden Bildern.","source":"Gebäudelehre II · Theater · Frage 10","sketch":true},
 {"id":"gz011","path":"gebaeudelehre2","category":"Theater","question":"Skizzieren Sie den Grundriss des „Globe Theater“ und beschreiben Sie das Gebäude. Welcher Bühnentyp ist es?","answer":"**Bühnentyp:** Konvexbühne (Theatron, „thrust stage“).\n**So skizzieren:** Ein Ring als Vieleck, fast rund. Darin ein offener Hof. Eine rechteckige Bühne ragt vom Rand bis in die Mitte, dahinter das Garderobenhaus.\n**Beschreibung**\n- London 1599, Theater der Truppe Shakespeares, Holzbau, 1613 abgebrannt und wieder aufgebaut\n- drei Ränge überdachter Galerien\n- Hof (Yard) unter freiem Himmel mit Stehplätzen für die „Groundlings“\n- Bühnendach auf zwei Säulen, Balkon, Falltür\n- fast keine Kulissen, Spiel bei Tageslicht, große Nähe\n**Heute:** Nachbau „Shakespeare's Globe“, 1997.","source":"Gebäudelehre II · Theater · Frage 11","sketch":true},
 {"id":"gz012","path":"gebaeudelehre2","category":"Theater","question":"Welcher Bühnentyp findet sich im „Festspielhaus Hellerau“? Was ist das Besondere?","answer":"**Bühnentyp: Raumbühne.** Ein großer, offener Saal nimmt Spiel und Publikum gemeinsam auf.\n**Fakten:** Heinrich Tessenow, 1911–12, Gartenstadt Hellerau bei Dresden, gebaut für die Schule für rhythmische Gymnastik von Émile Jaques-Dalcroze. Raumidee mit Adolphe Appia.\n**Besonderheiten**\n- **kein Portal, kein Vorhang**, keine Rampe\n- bewegliche Podeste und Treppen, Tribüne frei anpassbar\n- Licht als gestaltendes Element: durchscheinend bespannte Wände und Decke mit Lampen dahinter (Alexander von Salzmann)\n- außen klarer, tempelartiger Bau mit Giebel und schlanken Pfeilern\n**Wirkung:** wichtiger Impuls für das moderne Theater.","source":"Gebäudelehre II · Theater · Frage 12","sketch":false},
 {"id":"gz013","path":"gebaeudelehre2","category":"Theater","question":"Grundriss mit mehreren Bühnen in einem Haus (1. Abbildung): Markieren Sie die unterschiedlichen Bühnen, benennen Sie diese und beschreiben Sie das Gebäude. Wie heißt es, wer hat es entworfen, was ist besonders?","answer":"**Annahme:** Die Abbildung fehlt in Vitruv. Gut passend ist das **National Theatre London**, Denys Lasdun, 1976. Bitte mit der Vorlesung abgleichen.\n**Drei Bühnen, drei Typen**\n- **Olivier:** offene Bühne, fächerförmiger Saal nach dem Vorbild Epidauros, rund 1.150 Plätze, also Konvexbühne\n- **Lyttelton:** Portalbühne, rund 890 Plätze, also Guckkasten\n- **Cottesloe, heute Dorfman:** flexibler Raum mit Galerien an drei Seiten, rund 400 Plätze\n**Besonderheiten**\n- Sichtbeton, gestaffelte Terrassen als „Schichten“ zur Themse\n- Foyers als öffentlicher Stadtraum, auch ohne Karte zugänglich\n**Vorgehen bei jedem Grundriss:** Spielfläche suchen, Lage des Publikums prüfen (vor, um drei Seiten, ringsum), Typ benennen.","source":"Gebäudelehre II · Theater · Frage 13","sketch":true},
 {"id":"gz014","path":"gebaeudelehre2","category":"Theater","question":"Grundriss mit mehreren Bühnen in einem Saal (2. Abbildung): Markieren Sie die unterschiedlichen Bühnen, benennen Sie diese und beschreiben Sie das Gebäude. Wie heißt es, wer hat es entworfen, was ist besonders?","answer":"**Annahme:** Die Abbildung fehlt in Vitruv. Gut passend ist das **Totaltheater von Walter Gropius**, 1927 für Erwin Piscator entworfen, nie gebaut. Bitte mit der Vorlesung abgleichen.\n**Bühnen im ovalen Saal**\n- **Tiefenbühne:** hinten, dreiteilig, wie ein Guckkasten\n- **Proszenium:** kleine runde Scheibe vor dem Publikum, dreiseitig umgeben\n- **Arena:** Ein großer drehbarer Teil des Parketts wandert mit der Scheibe in die Mitte, das Publikum sitzt ringsum.\n- **Umgang:** Spielfläche hinter den Zuschauern\n**Besonderheiten**\n- ein Raum für alle drei Grundformen, Wechsel sogar während der Vorstellung\n- Projektionen auf Leinwände rundum\n- Ziel: das Publikum ins Geschehen hineinziehen","source":"Gebäudelehre II · Theater · Frage 14","sketch":true},
 {"id":"gz015","path":"gebaeudelehre2","category":"Theater","question":"Skizzieren Sie das Konzeptdiagramm des „Wyly Theatre“ und beschreiben Sie das Gebäude und die Besonderheiten.","answer":"**Fakten:** Dee and Charles Wyly Theater, Dallas, 2009, REX (Joshua Prince-Ramus) und OMA (Rem Koolhaas).\n**So skizzieren:** Links das übliche Theater: Foyer, Saal und Nebenräume liegen **nebeneinander** um den Saal. Rechts das Wyly: alles **übereinander**, Foyer darunter, Nebenräume darüber, der Saal liegt frei auf Straßenniveau.\n**Besonderheiten**\n- Stapelung macht den Saal an allen Seiten frei, Glas statt Nebenräume\n- Der Saal öffnet sich zur Stadt oder wird verdunkelt.\n- Tribünen, Balkone und Portal lassen sich wegziehen, schnell wechselnde Bühnentypen\n- kompakter Turm mit Hülle aus Aluminiumrohren\n**Kernidee:** Das Theater wird zur „Maschine“ für Flexibilität.","source":"Gebäudelehre II · Theater · Frage 15","sketch":true},
 {"id":"gz016","path":"gebaeudelehre2","category":"Theater","question":"Skizzieren Sie das Konzeptdiagramm des Taipei Performing Arts Centre und beschreiben Sie das Gebäude und die Besonderheiten.","answer":"**Fakten:** OMA (Rem Koolhaas, David Gianotten), Taipeh, eröffnet 2022.\n**So skizzieren:** In der Mitte ein **Würfel**. Drei Säle stecken seitlich darin und kragen aus: eine **Kugel**, ein schräger Kasten und ein weiterer Kasten.\n**Säle**\n- **Globe Playhouse:** Kugel, 800 Plätze\n- **Grand Theater:** rund 1.500 Plätze\n- **Blue Box:** rund 800 Plätze, für Experimente\n**Besonderheiten**\n- Bühnen und Technik liegen gebündelt im Würfel.\n- Grand Theater und Blue Box lassen sich zum **Super Theater** verbinden.\n- Ein **Public Loop** führt Besucher ohne Karte durch Technik und Hinterbühne.\n- Der Boden bleibt frei für die Stadt und den Nachtmarkt.","source":"Gebäudelehre II · Theater · Frage 16","sketch":true},
 {"id":"gz017","path":"gebaeudelehre2","category":"Theater","question":"Welche räumlichen Beziehungen können zwischen Bühne und Zuschauerraum entstehen und welche Auswirkungen haben sie auf das Theatererlebnis?","answer":"**1. Gegenüber (Guckkasten)**\n- Trennung, gelenkter Blick, Illusion\n- Zuschauer als stille Beobachter\n**2. Dreiseitig umfasst (Theatron)**\n- Nähe, plastischer Spieler, Publikum sieht sich gegenseitig\n**3. Ringsum (Arena)**\n- Gemeinschaft, höchste Intensität, kein „Hinten“ und wenig Kulisse\n**4. Gemeinsamer Raum (Raumbühne)**\n- keine Grenze, Bewegung, Teilhabe\n**Weitere Faktoren:** Abstand, Sichtlinien, Höhenunterschied, Licht, Akustik.\n**Merksatz:** Je weniger Trennung, desto mehr Beteiligung und desto weniger Illusion.","source":"Gebäudelehre II · Theater · Frage 17","sketch":false},
 {"id":"gz018","path":"gebaeudelehre2","category":"Theater","question":"Wie hat sich die Typologie des Theaters im Laufe der Zeit verändert? Welche gesellschaftlichen, künstlerischen und technischen Entwicklungen haben diese Veränderungen beeinflusst?","answer":"- **Griechenland:** Theater im Hang, Fest der ganzen Stadt (Epidauros)\n- **Rom:** frei stehender Bau, geschlossene Bühnenwand\n- **Mittelalter:** Spiel auf Plätzen, vor Kirchen, auf Wagen\n- **Renaissance:** überdachtes Hoftheater, Perspektive (Olimpico, Farnese); in London das offene Volkstheater (Globe)\n- **Barock bis 19. Jh.:** Rangtheater mit Logen, Bühnenmaschinen, Foyers als Bühne der Gesellschaft (Opéra Garnier)\n- **Bayreuth 1876:** gleichwertige Sicht, dunkler Saal, verdeckter Graben\n- **20. Jh.:** Raumbühne, Totaltheater, Auflösung der Grenze\n- **Heute:** flexible Häuser, offen für die Stadt (Wyly, Taipei)\n**Treiber:** Gesellschaft (Kult, Hof, Bürgertum, Demokratie), Kunst (Perspektive, Illusion, Teilhabe), Technik (Maschinen, Gas- und elektrisches Licht, bewegliche Böden).","source":"Gebäudelehre II · Theater · Frage 18","sketch":false},
 {"id":"gz019","path":"gebaeudelehre2","category":"Museum","question":"Skizzieren Sie den Grundriss des „Alten Museums“ in Berlin. Markieren und erläutern Sie 3 architektonische Motive, die Schinkel beim Entwurf einsetzt.","answer":"**Fakten:** Karl Friedrich Schinkel, 1823–30, am Lustgarten.\n**So skizzieren:** Ein breites Rechteck. Vorn über die ganze Breite eine Säulenreihe, in der Mitte ein Kreis, links und rechts davon je ein Innenhof, außen herum Säle.\n**3 Motive**\n- **Säulenhalle (Stoa):** 18 ionische Säulen zwischen Eckpfeilern. Öffentliche, einladende Front zur Stadt.\n- **Rotunde (Pantheon):** überkuppelter Mittelraum mit Oberlicht für Skulpturen. Ort der Sammlung, von außen nicht sichtbar.\n- **Freitreppe und offenes Treppenhaus:** Schwelle zwischen Stadt und Museum mit Blick zurück auf den Lustgarten.\n**Idee:** Das Museum ist ein Bildungsort für Bürger.","source":"Gebäudelehre II · Museum · Frage 1","sketch":true},
 {"id":"gz020","path":"gebaeudelehre2","category":"Museum","question":"Vergleichen Sie die beiden Grundrisse der „Alten Pinakothek“ in München miteinander und erklären Sie den Zusammenhang.","answer":"**Fakten:** Leo von Klenze, 1826–36. Wiederaufbau durch Hans Döllgast, 1952–57.\n**Erdgeschoss und Obergeschoss**\n- **EG:** kleinteiliger, tragende Wände, ursprünglich Nebenräume und weitere Sammlungen\n- **OG:** eigentliche Gemäldegalerie in drei Zonen: im Norden kleine **Kabinette** mit Seitenlicht, in der Mitte große **Säle mit Oberlicht**, im Süden die **Loggia** als Gang\n- **Zusammenhang:** Oberlicht gibt es nur oben, deshalb hängt dort die Kunst. Die Wände des EG tragen die Säle.\n**Falls die Abbildung vorher und nachher zeigt:** Klenzes Treppe lag am Ostende. Döllgast erschließt den Bau von der Mitte und legt zwei lange, gegenläufige **Treppen in die ehemalige Loggia**. Aus dem Gang wird die Treppenhalle.\n**Hinweis:** Welche beiden Grundrisse gemeint sind, mit der Vorlesung abgleichen.","source":"Gebäudelehre II · Museum · Frage 2","sketch":true},
 {"id":"gz021","path":"gebaeudelehre2","category":"Museum","question":"Vergleichen Sie die Grundrisse des „Alten Museums“ von Schinkel mit der „Alten Pinakothek“ von Leo von Klenze.","answer":"**Altes Museum, Berlin (1823–30)**\n- kompakter Block mit zentraler **Rotunde** und zwei Höfen\n- Säle ringförmig darum, Rundgang\n- repräsentative Säulenhalle zum Lustgarten\n- Skulpturen und Gemälde, Licht vor allem von der Seite\n**Alte Pinakothek, München (1826–36)**\n- **langer, linearer** Riegel mit Kopfbauten\n- drei parallele Zonen: Kabinette, Oberlichtsäle, Loggia\n- jeder Saal einzeln über die Loggia erreichbar\n- reine Gemäldegalerie, vom **Licht** aus entworfen\n**Fazit:** Schinkel entwirft von der Mitte und der Stadt her, Klenze von der Funktion und Belichtung her. Beide Typen wurden Vorbilder für spätere Museen.","source":"Gebäudelehre II · Museum · Frage 3","sketch":true},
 {"id":"gz022","path":"gebaeudelehre2","category":"Museum","question":"Zu welchem Museum gehören dieser Grundriss und Schnitt? Benennen und beschreiben Sie das Gebäude.","answer":"**Annahme:** Die Abbildung fehlt in Vitruv. Gut passend ist das **Solomon R. Guggenheim Museum**, New York, Frank Lloyd Wright, 1959. Bitte mit der Vorlesung abgleichen.\n**Woran man es erkennt**\n- Grundriss: runder Raum mit spiralförmiger Rampe um ein leeres Zentrum, kleinerer Rundbau daneben\n- Schnitt: Hohlraum, der sich nach oben weitet, Glaskuppel als Abschluss\n**Beschreibung**\n- Der Aufzug bringt Besucher nach oben, sie gehen die Rampe hinunter.\n- Weg und Ausstellung sind eins, Blick über das ganze Haus.\n- Stahlbeton als plastische Form, starker Gegensatz zum Straßenraster\n**Kritik:** Schräger Boden und geneigte Wände erschweren das Hängen von Bildern.","source":"Gebäudelehre II · Museum · Frage 4","sketch":true},
 {"id":"gz023","path":"gebaeudelehre2","category":"Museum","question":"Skizzieren Sie den Schnitt des „Kimbell Art Museums“ und beschreiben Sie das Gebäude.","answer":"**Fakten:** Louis Kahn, Fort Worth, Texas, 1966–72.\n**So skizzieren:** Mehrere flache **Tonnengewölbe** nebeneinander. Oben in jedem Scheitel ein Schlitz, darunter ein flügelförmiger Reflektor. Zwischen den Tonnen flache Decken.\n**Beschreibung**\n- parallele Tonnen in Form einer **Zykloide**, je etwa 30 × 7 m\n- Tageslicht fällt durch den Schlitz, der Reflektor lenkt es an die Betonschale: silbriges, weiches Licht\n- tragende Schale auf nur vier Stützen je Tonne, dadurch flexible Räume\n- **dienende und bediente Räume:** Technik in den flachen Zonen dazwischen\n- Lichthöfe, Beton, Travertin und Eiche","source":"Gebäudelehre II · Museum · Frage 5","sketch":true},
 {"id":"gz024","path":"gebaeudelehre2","category":"Museum","question":"Beschreiben Sie das Konzept des „Centre Pompidou“.","answer":"**Fakten:** Renzo Piano und Richard Rogers, Paris, 1971–77, Ingenieure Ove Arup & Partners.\n- **Innen nach außen:** Tragwerk, Rolltreppen und Leitungen liegen an der Fassade.\n- **Farbcode:** Blau Luft, Grün Wasser, Gelb Strom, Rot Bewegung von Menschen.\n- **Freie Geschosse:** stützenfrei, etwa 48 m breit, veränderbar\n- **Platz:** Nur rund die Hälfte des Grundstücks ist bebaut, der Rest ist öffentlicher Raum.\n- **Kulturzentrum:** Museum, Bibliothek, Kino und Musik unter einem Dach\n**Idee:** Kultur für alle, das Museum als offene Maschine statt als Tempel.","source":"Gebäudelehre II · Museum · Frage 6","sketch":false},
 {"id":"gz025","path":"gebaeudelehre2","category":"Museum","question":"Welches Gebäude könnte James Stirling beim Entwurf der „Neuen Staatsgalerie“ in Stuttgart als Vorbild genommen haben? Welches Motiv ist damit gemeint? Skizzieren und beschreiben Sie es und erklären Sie die unterschiedliche Ausführung.","answer":"**Vorbild:** Altes Museum in Berlin von Schinkel. **Motiv: die Rotunde** in der Mitte eines Rechtecks oder U.\n**Schinkel (1830)**\n- überkuppelter **Innenraum** nach dem Pantheon\n- ruhiges Zentrum und Ziel des Rundgangs\n**Stirling, Michael Wilford (1984)**\n- **offener Hof ohne Dach**, der Himmel ersetzt die Kuppel\n- Skulpturenhof, um den ein **öffentlicher Fußweg** führt, ohne Eintritt\n- Travertin und Sandstein, dazu grelle Stahlteile: ironisches Zitat der Postmoderne\n**Skizze:** Zweimal ein Kreis im Rechteck. Bei Schinkel mit Kuppel, bei Stirling offen und mit einer Weglinie am Rand entlang.\n**Kern:** Aus dem feierlichen Zentrum wird ein Stück Stadt.","source":"Gebäudelehre II · Museum · Frage 7","sketch":true},
 {"id":"gz026","path":"gebaeudelehre2","category":"Museum","question":"Beschreiben Sie das räumliche Konzept der „Kunsthal Rotterdam“.","answer":"**Fakten:** OMA, Rem Koolhaas, 1992, zwischen Deich (Maasboulevard) und Museumpark.\n- Fast quadratischer Bau, von **zwei Wegen gekreuzt**: einer Straße parallel zum Deich und einer öffentlichen **Rampe** vom Deich zum Park.\n- Dadurch entstehen vier Teile, die ein **durchlaufender Weg** aus Rampen verbindet.\n- Innenrampe und Außenrampe laufen gegenläufig aneinander vorbei, getrennt durch Glas.\n- schräger Hörsaal als Teil des Weges\n- keine eigene Sammlung, sehr verschiedene Hallen\n- einfache Materialien, jede Seite sieht anders aus\n**Idee:** Der Weg ist der Raum, das Gebäude ein Schalter zwischen Stadt und Park.","source":"Gebäudelehre II · Museum · Frage 8","sketch":false},
 {"id":"gz027","path":"gebaeudelehre2","category":"Museum","question":"Skizzieren und beschreiben Sie das räumliche Konzept des „21st Century Museum of Contemporary Art“.","answer":"**Fakten:** SANAA (Kazuyo Sejima, Ryue Nishizawa), Kanazawa, Japan, 2004.\n**So skizzieren:** Ein großer **Kreis**. Darin viele frei stehende Rechtecke, Quadrate und einzelne Kreise verschiedener Größe. Dazwischen bleiben Gänge.\n**Konzept**\n- Kreis, etwa 113 m Durchmesser, **ohne Vorder- und Rückseite**, Zugang aus mehreren Richtungen\n- Ausstellungsräume als einzelne Kisten mit eigenen Proportionen und Höhen\n- vier gläserne Innenhöfe bringen Licht\n- freier äußerer Ring für alle, bezahlter Bereich in der Mitte\n- kein fester Rundgang, jeder wählt seinen Weg\n- Glasfassade ringsum: durchlässig zur Stadt\n**Prinzip:** Raum in Raum, das Museum als kleine Stadt.","source":"Gebäudelehre II · Museum · Frage 9","sketch":true},
 {"id":"gz028","path":"gebaeudelehre2","category":"Museum","question":"Welche unterschiedlichen räumlichen Prinzipien der Organisation und Erschließung von Museen kennen Sie? Welche Auswirkungen hat die jeweilige Struktur auf die Ausstellung und die Bewegung der Besucherinnen und Besucher?","answer":"- **Enfilade oder Rundgang** (Altes Museum): Säle hintereinander, geführte Erzählung, wenig Wahl\n- **Linear mit Parallelgang** (Alte Pinakothek): Säle einzeln erreichbar, Abkürzungen möglich\n- **Zentraler Raum** (Altes Museum, Staatsgalerie): gute Orientierung, man kehrt zur Mitte zurück\n- **Spirale oder Rampe** (Guggenheim, Kunsthal): ein fließender Weg, der Raum bestimmt das Tempo\n- **Offener Großraum** (Centre Pompidou): sehr flexibel, dafür braucht jede Ausstellung eigene Einbauten\n- **Räume als Inseln** (Kanazawa): freie Wahl des Weges, viele Begegnungen, schwächere Führung\n**Merksatz:** Je fester der Weg, desto klarer die Erzählung. Je offener, desto freier der Besucher.","source":"Gebäudelehre II · Museum · Frage 10","sketch":false},
 {"id":"gz029","path":"gebaeudelehre2","category":"Museum","question":"Diskutieren Sie das Spannungsverhältnis zwischen der Gestaltung eines architektonisch eindrucksvollen Museumsgebäudes und der angemessenen Präsentation der ausgestellten Kunst. Welche Entwurfsansätze gibt es?","answer":"**Die Spannung:** Starke Architektur zieht Menschen an, kann aber mit der Kunst konkurrieren. Ein neutraler Raum dient der Kunst, bleibt aber leicht ohne Charakter.\n**Ansätze**\n- **Zurückhaltung, White Cube:** neutrale Räume, gutes Licht (Kanazawa innen)\n- **Architektur als Ereignis:** Guggenheim New York und Bilbao\n- **Licht als Vermittler:** starker Raum, der die Kunst dennoch trägt (Kimbell)\n- **Trennung:** ausdrucksstarke Hülle und Foyers, ruhige Säle (Neue Staatsgalerie)\n- **Flexibler Rahmen:** Centre Pompidou\n- **Raum für ein bestimmtes Werk:** eigens zugeschnittene Säle\n**Haltung:** Architektur darf eine Stimme haben, wenn Licht, Maßstab und Wandflächen der Kunst dienen.","source":"Gebäudelehre II · Museum · Frage 11","sketch":false},
 {"id":"gz030","path":"gebaeudelehre2","category":"Museum","question":"Wie könnte sich die Typologie des Museums zukünftig weiterentwickeln? Welche gesellschaftlichen, kulturellen und technologischen Veränderungen sind entscheidend?","answer":"**Richtungen**\n- **Treffpunkt:** freie Zonen, Werkstätten, Café, Veranstaltungen ohne Eintritt\n- **Offenes Depot:** Lager werden sichtbar, z. B. Depot Boijmans Van Beuningen, MVRDV, Rotterdam 2021\n- **Umbau statt Neubau:** Industriebauten werden Museen, z. B. Tate Modern\n- **Digital und vor Ort:** Projektion, Archive, Teilnahme aus der Ferne\n**Treiber**\n- Gesellschaft: Teilhabe, Barrierefreiheit, Vielfalt\n- Kultur: Herkunft der Sammlungen, Rückgabe, neue Kunstformen\n- Technik und Klima: digitale Medien, weniger strenge und sparsamere Klimatisierung\n**Räumliche Folge:** robuste, veränderbare Räume und ein offenes Erdgeschoss.","source":"Gebäudelehre II · Museum · Frage 12","sketch":false},
 {"id":"gz031","path":"gebaeudelehre2","category":"Bibliothek","question":"Welches Element ist in der „Biblioteca Medicea Laurenziana“ prägend und welche Wirkung wird damit erzielt? Nennen Sie ein weiteres Beispiel, bei dem dieses Motiv verwendet wurde.","answer":"**Element: die Treppe** im Vorraum (Ricetto). Michelangelo, Florenz, ab 1524, Treppe 1559 von Bartolomeo Ammannati ausgeführt.\n**Wirkung**\n- Sie füllt den hohen, engen Vorraum fast ganz aus und wirkt wie eine **Skulptur**.\n- Geschwungene Stufen scheinen herabzufließen, der Aufstieg geht gegen den Strom.\n- Inszenierter Übergang vom engen, dunklen Raum in den langen, ruhigen, hellen Lesesaal.\n**Weitere Beispiele: Treppe als Inszenierung**\n- Opéra Garnier, Paris\n- Stadtbibliothek Stockholm: schmaler, dunkler Aufstieg in die helle Rotunde","source":"Gebäudelehre II · Bibliothek · Frage 1","sketch":false},
 {"id":"gz032","path":"gebaeudelehre2","category":"Bibliothek","question":"Erzählen Sie etwas über Étienne-Louis Boullée.","answer":"**Person:** französischer Architekt und Lehrer, 1728–1799, Vertreter der **Revolutionsarchitektur**.\n**Haltung**\n- reine geometrische Körper: Kugel, Würfel, Zylinder\n- gewaltiger Maßstab, Licht und Schatten als Mittel\n- Architektur soll sprechen („architecture parlante“) und Gefühle auslösen\n- baute wenig, wirkte durch Zeichnungen und den Text „Architecture. Essai sur l'art“\n**Projekte**\n- **Kenotaph für Newton**, 1784: riesige Hohlkugel mit Sternenhimmel durch kleine Öffnungen\n- **Erweiterung der Königlichen Bibliothek**, Paris 1785: riesiger Lesesaal unter einer Tonne mit Oberlicht, Bücher als abgestufte Wände, ein „Amphitheater der Bücher“\n**Bedeutung:** Vorbild für große, einheitliche Lesesäle.","source":"Gebäudelehre II · Bibliothek · Frage 2","sketch":false},
 {"id":"gz033","path":"gebaeudelehre2","category":"Bibliothek","question":"Welche 2 richtungsweisenden Bauten hat Henri Labrouste entworfen? Nennen Sie die Hauptmerkmale.","answer":"**1. Bibliothèque Sainte-Geneviève, Paris (gebaut 1843–50)**\n- ein großer Lesesaal über das ganze Obergeschoss\n- zwei Tonnen aus **sichtbaren Eisenbögen** auf einer schlanken mittleren Säulenreihe\n- außen Stein, Namen von Autoren an der Fassade\n- Bücher unten und an den Wänden\n**2. Bibliothèque nationale, Paris, Lesesaal (1861–68)**\n- quadratischer Saal mit **neun Kuppeln** auf 16 schlanken Eisensäulen, Oberlichter\n- eigenes **Büchermagazin** aus Eisen mit Gitterböden, Licht fällt durch mehrere Ebenen\n**Richtungsweisend**\n- Eisen sichtbar in einem Repräsentationsbau\n- Trennung von Lesen und Magazin\n- viel Licht, helle, weite Räume","source":"Gebäudelehre II · Bibliothek · Frage 3","sketch":false},
 {"id":"gz034","path":"gebaeudelehre2","category":"Bibliothek","question":"Skizzieren Sie diagrammatisch den Grundriss der Stadtbibliothek in Stockholm. Was sind die Besonderheiten?","answer":"**Fakten:** Gunnar Asplund, eröffnet 1928.\n**So skizzieren:** Ein **Kreis im Quadrat**. Der Kreis ist der zentrale Büchersaal, rundherum liegen als U rechteckige Lesesäle. Dazwischen Treppen, vorne der Eingang in der Achse.\n**Besonderheiten**\n- Zylinder über einem kubischen Sockel, einfache Grundkörper, nordischer Klassizismus\n- Bücher **ringsum auf drei Ebenen** in der Rotunde: Das Buch ist das Zentrum.\n- Freihandausleihe, Besucher gehen selbst an das Regal\n- Weg aus der Dunkelheit der Treppe ins Licht\n- hohe Fenster oben im Zylinder\n**Bezug:** Rotunde wie im Pantheon und bei Boullée.","source":"Gebäudelehre II · Bibliothek · Frage 4","sketch":true},
 {"id":"gz035","path":"gebaeudelehre2","category":"Bibliothek","question":"Nennen Sie 3 Hauptcharakteristika der „Beinecke Rare Book & Manuscript Library“.","answer":"**Fakten:** Gordon Bunshaft (SOM), Yale University, New Haven, 1963.\n- **1. Durchscheinende Marmorhülle:** etwa 3 cm dünne Platten in einem Raster aus Granit. Sie filtern das Licht, schützen die Bücher und leuchten innen warm.\n- **2. Bücherturm aus Glas:** sechs Geschosse frei im Raum, klimatisiert, rund 180.000 Bände. Ein Haus im Haus, der Bestand wird zum Ausstellungsstück.\n- **3. Schwebender Kubus auf vier Eckpfeilern:** fensterlos, darunter ein verglastes Erdgeschoss. Lesesaal, Büros und weitere Magazine liegen unter dem Platz an einem abgesenkten Hof mit Skulpturen von Isamu Noguchi.","source":"Gebäudelehre II · Bibliothek · Frage 5","sketch":false},
 {"id":"gz036","path":"gebaeudelehre2","category":"Bibliothek","question":"Welches Gebäude erkennen Sie in dem Grundriss (Bibliothek)? Erklären Sie die Grundrissstruktur und erläutern Sie das Gebäude.","answer":"**Annahme:** Die Abbildung fehlt in Vitruv. Gut passend ist die **Phillips Exeter Academy Library**, Louis Kahn, Exeter (New Hampshire), 1965–72. Bitte mit der Vorlesung abgleichen.\n**Struktur: drei Schichten, quadratisch von innen nach außen**\n- **Mitte:** hohe leere Halle mit großen Kreisöffnungen in Beton, Oberlicht. Man sieht die Bücher ringsum.\n- **Mittlerer Ring:** Bücherregale im Dunkeln, Tragwerk aus Stahlbeton\n- **Äußerer Ring:** Leseplätze (Carrels) aus Eiche direkt am Fenster, Tragwerk aus Ziegel\n- vier Ecken für Treppen und Nebenräume, außen abgeschrägt\n**Idee:** Man nimmt ein Buch und geht damit zum Licht.\n**Vergleich:** In Exeter bleibt die Mitte leer, in Stockholm ist sie der genutzte Büchersaal.","source":"Gebäudelehre II · Bibliothek · Frage 6","sketch":true},
 {"id":"gz037","path":"gebaeudelehre2","category":"Bibliothek","question":"Erklären Sie die Grundrissstruktur und erläutern Sie das Gebäude: die Mediathek.","answer":"**Annahme:** Gemeint ist wahrscheinlich die **Sendai Mediatheque**, Toyo Ito, Sendai, Japan, 2001. Bitte mit der Vorlesung abgleichen.\n**Struktur: Platten, Röhren, Haut**\n- **Platten:** quadratische, dünne Stahldecken, etwa 50 × 50 m, ohne Unterzüge\n- **Röhren:** 13 gitterartige Stahlröhren, unregelmäßig verteilt wie Seegras. Sie tragen und enthalten Licht, Luft, Aufzüge, Treppen und Leitungen.\n- **Haut:** gläserne, doppelte Fassade zur Straße\n**Wirkung**\n- keine festen Räume und Flure, Zonen entstehen um die Röhren\n- jede Ebene mit eigener Höhe, Möblierung und Nutzung\n- Bibliothek, Galerie, Kino und Medien gemischt\n**Bedeutung:** neuer Typ, die Bibliothek als offener Medien- und Treffpunkt. Bei dem Erdbeben 2011 blieb das Tragwerk stabil.","source":"Gebäudelehre II · Bibliothek · Frage 7","sketch":true},
 {"id":"gz038","path":"gebaeudelehre2","category":"Bibliothek","question":"Erklären Sie anhand des Diagramms das Konzept der „Seattle Central Library“.","answer":"**Fakten:** OMA (Rem Koolhaas, Joshua Prince-Ramus) mit LMN, 2004.\n**Diagramm lesen:** Alle Nutzungen werden sortiert und gestapelt. Es gibt **fünf feste** und **vier offene** Zonen im Wechsel.\n- **Feste Plattformen:** Parken, Personal, Versammlung, Bücherspirale, Verwaltung. Sie sind auf ihren Zweck zugeschnitten.\n- **Räume dazwischen:** Kinder, Living Room, Mixing Chamber, Lesesaal. Sie sind offen für Lesen, Treffen, Arbeiten.\n**Konzept**\n- Die Plattformen sind gegeneinander **verschoben**, je nach Licht, Aussicht und Schatten.\n- Eine Haut aus Stahl und Glas spannt sich darüber, so entsteht die Form.\n- **Books Spiral:** durchlaufende Rampe über mehrere Ebenen, der Bestand wächst ohne Umsortieren.\n**Kern:** Stabilität für Bücher, Freiheit für Menschen.","source":"Gebäudelehre II · Bibliothek · Frage 8","sketch":true},
 {"id":"gz039","path":"gebaeudelehre2","category":"Bibliothek","question":"Wie hat sich das räumliche Verhältnis zwischen Buchbestand, Lesebereich und gemeinschaftlich genutzten Räumen im Laufe der Zeit verändert?","answer":"- **Kloster und Renaissance** (Laurenziana): Bücher und Leseplatz sind eins, die Bücher liegen am Pult.\n- **Saalbibliothek, Barock:** Regale an den Wänden, Leser in der Mitte, Bestand als Repräsentation\n- **19. Jh.** (Labrouste): Magazin und Lesesaal werden **getrennt**, das Personal holt die Bücher.\n- **Anfang 20. Jh.** (Stockholm): Freihand, Leser gehen wieder an das Regal.\n- **1960er/70er** (Exeter, Beinecke): Schichten für Bücher und Leser, oder der Bestand als geschütztes Ausstellungsstück\n- **Heute** (Sendai, Seattle): Gemeinschaftsflächen nehmen zu, der Bestand wird gebündelt oder digital.\n**Fazit:** vom Speicher der Bücher zum Ort der Menschen.","source":"Gebäudelehre II · Bibliothek · Frage 9","sketch":false},
 {"id":"gz040","path":"gebaeudelehre2","category":"Bibliothek","question":"Welche Anforderungen stellt eine zeitgenössische Bibliothek an die räumliche Organisation und wie lassen sich diese miteinander vereinbaren?","answer":"**Anforderungen**\n- ruhiges Lesen **und** lautes Lernen in Gruppen\n- offener Zugang **und** Schutz des Bestands\n- Orientierung, Barrierefreiheit, lange Öffnungszeiten\n- Tageslicht für Menschen, wenig direktes Licht für Bücher\n- Technik und Veränderbarkeit\n**Wege, sie zu vereinen**\n- **Zonierung nach Lautstärke:** laut unten am Eingang, ruhig oben\n- **Schichtung:** Bücher innen, Plätze am Fenster (Exeter)\n- **Stapelung mit offenen Zwischenräumen** (Seattle)\n- **Haus im Haus:** Glasboxen für Gruppen, akustisch getrennt und offen sichtbar\n- robustes Tragwerk mit freiem Grundriss (Sendai)","source":"Gebäudelehre II · Bibliothek · Frage 10","sketch":false},
 {"id":"gz041","path":"gebaeudelehre2","category":"Bibliothek","question":"Haben Bibliotheken noch eine Relevanz? Inwiefern? Wie könnte sich diese Typologie zukünftig weiterentwickeln?","answer":"**Ja, aber mit neuer Aufgabe.**\n- freier Zugang zu Wissen, Internet und Beratung für alle\n- **dritter Ort** neben Wohnung und Arbeit, ohne Zwang zum Konsum\n- konzentriertes Arbeiten, Begegnung, Sprachförderung\n- verlässliche Information in Zeiten digitaler Flut\n**Weiterentwicklung**\n- weniger Regale, mehr Arbeits-, Werkstatt- und Veranstaltungsräume\n- „Bibliothek der Dinge“, Makerspaces, Studios\n- Verbindung mit Bürgerservice, Volkshochschule, Café\n- Beispiele: **Dokk1** in Aarhus (Schmidt Hammer Lassen, 2015), **Oodi** in Helsinki (ALA, 2018)\n**Räumlich:** offenes Erdgeschoss, veränderbare Flächen, klare Ruhezonen.","source":"Gebäudelehre II · Bibliothek · Frage 11","sketch":false},
 {"id":"gz042","path":"gebaeudelehre2","category":"Bildung","question":"Beschreiben Sie anhand des Grundrisses die Freiluftschule in Amsterdam.","answer":"**Fakten:** Eerste Openluchtschool, Jan Duiker (mit Bernard Bijvoet), Cliostraat, 1927–30.\n**Grundriss**\n- Ein **Quadrat in vier Viertel** geteilt, um 45° gedreht in einem Wohnhof.\n- Je Geschoss liegen zwei Klassenräume an einer gemeinsamen **offenen Terrasse**.\n- Das Treppenhaus sitzt diagonal in der Mitte.\n- Das Erdgeschoss ist freier geformt, mit Turnsaal, ein Torhaus bildet den Eingang.\n**Konstruktion:** Stahlbetonskelett. Die Stützen stehen in der Mitte der Seiten, die **Ecken bleiben frei** und verglast.\n**Idee:** Licht, Luft und Sonne für gesunde Kinder, offener Unterricht, Vorbild des Neuen Bauens.","source":"Gebäudelehre II · Bildung · Frage 1","sketch":true},
 {"id":"gz043","path":"gebaeudelehre2","category":"Bildung","question":"Beschreiben Sie die Grundrissstruktur der „Montessori School Delft“ und welche Auswirkungen diese auf die Nutzung und Aneignung der Kinder hat.","answer":"**Fakten:** Herman Hertzberger, Delft, 1960–66, später mehrfach erweitert.\n**Struktur**\n- **L-förmige Klassenräume** als eigene Einheiten, versetzt aneinandergereiht\n- Dazwischen eine Halle wie eine **Straße**, statt eines Flurs\n- Schwellen vor jeder Klasse mit Glastür, Garderobe und Ablage\n**Auswirkungen auf die Kinder**\n- Das L schafft ruhige und laute Zonen: verschiedene Arbeiten zugleich, passend zu Montessori.\n- Die Klasse wirkt wie ein eigenes Haus, die Halle wie Öffentlichkeit.\n- **Podest** in der Halle und **Sandkuhle mit Holzblöcken** laden zum Umdeuten ein: Bühne, Sitz, Haus.\n- Kinder eignen sich den Raum an und übernehmen Verantwortung.\n**Begriff:** Strukturalismus, feste Struktur mit offener Deutung.","source":"Gebäudelehre II · Bildung · Frage 2","sketch":true},
 {"id":"gz044","path":"gebaeudelehre2","category":"Bildung","question":"Erläutern Sie den Begriff „Matt-Building“ und nennen Sie ein bekanntes realisiertes Beispiel aus Deutschland.","answer":"**Begriff:** „Mat-building“, geprägt von **Alison Smithson**, 1974. Ein Gebäude wie ein **Teppich**: flach, dicht, gewebt.\n**Merkmale**\n- Raster aus Wegen, Höfen und Räumen statt eines Einzelkörpers\n- niedrig, meist zwei bis drei Geschosse\n- wächst und verändert sich, kein fertiges Bild\n- viele Verbindungen, kein Zentrum, keine Hauptfassade\n- Vorbild auch die arabische Medina\n**Beispiel:** **Freie Universität Berlin**, „Rostlaube“, Candilis, Josic, Woods und Schiedhelm, Wettbewerb 1963, erster Abschnitt 1973. Innere Straßen und Höfe, Fassade aus Cortenstahl mit Jean Prouvé. Später Philologische Bibliothek von Foster (2005) eingefügt.","source":"Gebäudelehre II · Bildung · Frage 3","sketch":true},
 {"id":"gz045","path":"gebaeudelehre2","category":"Bildung","question":"Welches Entwurfsprinzip liegt dem „Educatorium“ in Utrecht zugrunde?","answer":"**Fakten:** OMA (Rem Koolhaas, Christophe Cornubert), Campus De Uithof, 1997.\n**Prinzip: die gefaltete Ebene**\n- Zwei Betonplatten greifen ineinander. Der Boden steigt an, wird zur **Decke** und kehrt gebogen zurück.\n- Boden, Wand und Dach sind eine **durchgehende Fläche**.\n- Mensa unten, Hörsäle in der Schräge darüber, Prüfungssäle oben\n**Ziel**\n- Lernen als **Weg und Begegnung**: Rampen und Foyers sind Orte zum Reden, nicht nur Verkehr.\n- ein sozialer Treffpunkt für den ganzen Campus\n**Skizze:** ein liegendes „U“ im Schnitt, die Kurve an der Seite sichtbar.","source":"Gebäudelehre II · Bildung · Frage 4","sketch":true},
 {"id":"gz046","path":"gebaeudelehre2","category":"Bildung","question":"Nennen und erläutern Sie 2 Entwurfsprinzipien, die im „Schulhaus in Paspels“ angewendet werden.","answer":"**Fakten:** Valerio Olgiati, Paspels (Graubünden), 1996–98.\n**1. Das leicht verzogene Quadrat**\n- Die Winkel weichen höchstens etwa 5° vom rechten Winkel ab.\n- Klassen liegen in den vier Ecken, dazwischen bleibt ein **kreuzförmiger Flur** mit Licht aus allen Richtungen.\n- Das zweite Schulgeschoss ist gegenüber dem ersten gedreht. Jeder Raum hat eine eigene Aussicht.\n**2. Gegensatz der Materialien**\n- Flure und Treppen aus **rohem Beton:** kühl, hart, gemeinschaftlich\n- Klassenzimmer mit **Lärchenholz** ausgekleidet: warm, geborgen\n- Der Wechsel macht den Übergang spürbar.\n**Dazu:** Fenster zeigen außen, was innen liegt: Klassenräume und Flure sind verschieden ausgebildet.","source":"Gebäudelehre II · Bildung · Frage 5","sketch":true},
 {"id":"gz047","path":"gebaeudelehre2","category":"Bildung","question":"Markieren Sie die charakteristischen räumlichen Elemente im Grundriss des „Volta Schulhauses“.","answer":"**Fakten:** Miller & Maranta mit Conzett Bronzini Gartmann, Basel, 1996–2000.\n**Zu markieren**\n- **Vier parallele Raumschichten:** gebäudehohe Wandscheiben teilen den tiefen, kompakten Bau.\n- **Vier Innenhöfe:** versetzt angeordnet, bringen Licht in die Mitte und gliedern den Flur.\n- **Klassenräume:** liegen abwechselnd zur Außenfassade und zu den Höfen.\n- **Mäandernde Erschließung** zwischen den Höfen, mehr Raum als Gang\n- **Doppelturnhalle** im Untergeschoss\n**Besonderheit:** Die Betonscheiben tragen als Wandträger und überspannen die Turnhalle, sodass Schule über Sport gestapelt werden kann. Tragwerk und Raum sind eins.","source":"Gebäudelehre II · Bildung · Frage 6","sketch":true},
 {"id":"gz048","path":"gebaeudelehre2","category":"Bildung","question":"Beschreiben Sie das „Rolex Learning Center“ in Lausanne.","answer":"**Fakten:** SANAA, Campus der EPFL, 2010.\n- ein einziger, durchgehender Raum, rund 166 × 121 m, eingeschossig\n- Boden und Dach **wellen sich** parallel, wie eine Landschaft mit Hügeln und Tälern\n- **14 Patios** in verschiedener Größe bringen Licht und Ausblick\n- keine Trennwände: Höhe, Neigung und Höfe bilden Zonen für Bibliothek, Arbeiten, Café, Saal\n- Unter den Wölbungen gelangt man von allen Seiten zum Eingang in der Mitte.\n**Idee:** offenes Lernen, Zufall und Begegnung statt Flur und Raum.\n**Kritik:** schräge Flächen, aufwendige Barrierefreiheit, großer Aufwand für die Betonschalen, Lärm.","source":"Gebäudelehre II · Bildung · Frage 7","sketch":true},
 {"id":"gz049","path":"gebaeudelehre2","category":"Bildung","question":"Beschreiben Sie die räumliche Struktur des „Ørestad Gymnasiums“ in Kopenhagen.","answer":"**Fakten:** 3XN, Kopenhagen, 2007.\n- **Vier Decks in Form eines Bumerangs**, je Geschoss gegeneinander gedreht\n- Durch die Drehung entsteht in der Mitte ein **hoher offener Raum** über alle Ebenen.\n- Eine breite **Wendeltreppe** verbindet die Ebenen, sie ist Treffpunkt und Bühne.\n- **Runde Räume** (Trommeln) dienen als Hörsäle, ihre Dächer sind Sitzinseln mit Kissen.\n- wenig klassische Klassenzimmer, viele offene Lernzonen\n- Fassade mit farbigen, drehbaren Glaslamellen\n**Pädagogik:** selbstständiges, digitales und fächerübergreifendes Lernen, Vorbereitung auf das Studium.\n**Herausforderung:** Akustik und Rückzug.","source":"Gebäudelehre II · Bildung · Frage 8","sketch":true},
 {"id":"gz050","path":"gebaeudelehre2","category":"Bildung","question":"Welche Zusammenhänge bestehen zwischen pädagogischen Konzepten und der räumlichen Organisation von Bildungsbauten? Erläutern Sie anhand verschiedener Organisationsprinzipien.","answer":"- **Frontalunterricht → Flurschule:** gleiche Klassen am Gang, Kontrolle, wenig Austausch\n- **Reform und Hygiene → Freiluftschule** (Amsterdam): Licht, Luft, Terrasse als zweiter Klassenraum\n- **Montessori → gegliederter Klassenraum** (Delft): Nischen für eigene Tätigkeit, Halle als Straße\n- **Lernen in Gruppen → Cluster:** mehrere Klassen um eine gemeinsame Mitte\n- **Selbstständiges Lernen → offene Lernlandschaft** (Ørestad, Rolex Learning Center)\n- **Interdisziplinäre Universität → Netz aus Wegen und Höfen** (FU Berlin)\n**Fazit:** Raum macht keine Pädagogik, aber er erleichtert oder verhindert sie. Er gilt als „dritter Pädagoge“.","source":"Gebäudelehre II · Bildung · Frage 9","sketch":false},
 {"id":"gz051","path":"gebaeudelehre2","category":"Bildung","question":"Welche Bedeutung haben Erschließungs-, Gemeinschafts- und Zwischenräume in Bildungsbauten? Diskutieren Sie ihr Potenzial als aktive Lern- und Aufenthaltsräume.","answer":"**Bedeutung:** Hier findet informelles Lernen statt: reden, beobachten, warten, spielen.\n**Potenzial**\n- Fläche, die ohnehin gebaut wird, doppelt nutzen\n- Begegnung zwischen Klassen und Altersstufen\n- Lernplätze neben dem Klassenraum, einsehbar durch Glas\n**Beispiele**\n- Montessori-Schule Delft: Halle mit Podest als Straße\n- Paspels: Flurkreuz mit Tageslicht\n- Educatorium: Rampen als Treffpunkt\n- Ørestad: Treppe als Bühne\n**Voraussetzungen**\n- Tageslicht, Akustik, Möbel, genügend Breite\n- **Brandschutz:** Rettungswege ohne Brandlast, Nutzung früh im Konzept klären\n- auch ruhige Orte anbieten","source":"Gebäudelehre II · Bildung · Frage 10","sketch":false},
 {"id":"gz052","path":"gebaeudelehre2","category":"Bildung","question":"Wie könnte sich die Typologie der Bildungsbauten zukünftig weiterentwickeln? Welche gesellschaftlichen, pädagogischen und technologischen Veränderungen sind entscheidend?","answer":"**Richtungen**\n- **Cluster und Lernlandschaft** statt Flurschule\n- **Schule als Quartierszentrum:** Mensa, Sporthalle und Bibliothek stehen auch Nachbarn offen\n- **Umbau** von Bestand, z. B. Büros und Kaufhäuser\n- **Mischung und Stapelung** auf engen Grundstücken, Pausenhof auf dem Dach\n**Treiber**\n- Gesellschaft: Ganztag, Inklusion, Zuwanderung, Fachkräftemangel\n- Pädagogik: Projektarbeit, individuelles Lernen, Teams\n- Technik: digitale Medien, Lernen überall\n- Klima: Holzbau, gute Luft, Hitzeschutz\n**Räumliche Folge:** einfache, robuste Struktur mit verschieden großen Räumen und veränderbaren Wänden.","source":"Gebäudelehre II · Bildung · Frage 11","sketch":false},
 {"id":"gz053","path":"gebaeudelehre2","category":"Typologieübergreifend","question":"Erläutern Sie das Entwurfskonzept „Raum in Raum“ anhand zweier Gebäude unterschiedlicher Typologie.","answer":"**Prinzip:** In einer großen Hülle steht ein eigener, ablesbarer Raum. Der Raum dazwischen wird Weg, Puffer oder Treffpunkt.\n**1. Bibliothek: Beinecke Library, Yale (SOM, 1963)**\n- gläserner Bücherturm in der Marmorhülle\n- klimatischer Schutz innen, Ausstellungsgang ringsum\n**2. Museum: 21st Century Museum, Kanazawa (SANAA, 2004)**\n- viele Ausstellungskisten in einem gläsernen Kreis\n- der Zwischenraum ist öffentlicher Weg\n**Vorteile**\n- verschiedene Klima-, Licht- und Schallzonen\n- klare Orientierung, Spannung zwischen innen und außen\n**Unterschied:** Beinecke hat ein Zentrum, Kanazawa viele gleichwertige Räume.","source":"Gebäudelehre II · Typologieübergreifend · Frage 1","sketch":true},
 {"id":"gz054","path":"gebaeudelehre2","category":"Typologieübergreifend","question":"Erklären Sie die vertikale Programmstapelung anhand zweier Beispiele.","answer":"**Prinzip:** Nutzungen liegen übereinander statt nebeneinander. Das spart Grundfläche und schafft neue Nachbarschaften im Schnitt.\n**1. Seattle Central Library (OMA, 2004)**\n- fünf feste Plattformen, dazwischen vier offene Räume\n- Verschieben der Ebenen ergibt Form, Schatten und Ausblick\n**2. Wyly Theatre, Dallas (REX/OMA, 2009)**\n- Foyer unter, Nebenräume über dem Saal\n- der Saal wird an allen Seiten frei und offen zur Stadt\n**Zu lösen:** Tragwerk, Aufzüge, Rettungswege, Schallschutz.\n**Auch passend:** Volta-Schulhaus, Klassen über der Turnhalle.","source":"Gebäudelehre II · Typologieübergreifend · Frage 2","sketch":true},
 {"id":"gz055","path":"gebaeudelehre2","category":"Typologieübergreifend","question":"Erläutern Sie anhand von drei Beispielen die Bedeutung des Raums zwischen den eigentlichen Funktionsräumen.","answer":"**These:** Der Zwischenraum ist kein Rest, er bildet Gemeinschaft und Charakter.\n- **21st Century Museum, Kanazawa:** Die Gänge zwischen den Ausstellungskisten sind Straßen einer kleinen Stadt. Der Besucher bestimmt den Weg.\n- **Montessori-Schule Delft:** Die Halle zwischen den Klassen ist Spielstraße, Bühne und Arbeitsplatz.\n- **Seattle Central Library:** Die offenen Ebenen zwischen den festen Plattformen sind Wohnzimmer, Treffpunkt und Lesesaal.\n**Funktionen des Zwischenraums:** Orientierung, Begegnung, Puffer für Klima und Schall, Reserve für neue Nutzungen.","source":"Gebäudelehre II · Typologieübergreifend · Frage 3","sketch":false},
 {"id":"gz056","path":"gebaeudelehre2","category":"Typologieübergreifend","question":"Welche Strategien für öffentliche Durchwegung von Gebäuden kennen Sie?","answer":"- **Rampe durch das Haus:** Kunsthal Rotterdam, Weg vom Deich zum Park\n- **Öffentlicher Weg um einen Hof:** Neue Staatsgalerie Stuttgart, Fußweg an der Rotunde entlang\n- **Rundgang mit Einblicken:** Public Loop im Taipei Performing Arts Center\n- **Haus anheben:** Rolex Learning Center, Zugang unter den Wölbungen hindurch\n- **Weg über das Dach:** Opernhaus Oslo (Snøhetta, 2008), Dach als begehbarer Platz\n- **Innere Straße oder Passage:** FU Berlin, Einkaufspassagen des 19. Jahrhunderts\n- **Durchlässiges Erdgeschoss mit vielen Eingängen:** Kanazawa\n**Voraussetzungen:** echte Ziele an beiden Enden, lange Öffnungszeiten, klare Grenze zur bezahlten Zone, barrierefrei.","source":"Gebäudelehre II · Typologieübergreifend · Frage 4","sketch":false},
 {"id":"gz057","path":"gebaeudelehre2","category":"Typologieübergreifend","question":"Nennen Sie zwei Beispiele, bei denen die Erschließung zum raumbildenden Entwurfselement wird, und erläutern Sie diese.","answer":"**1. Guggenheim Museum, New York (Frank Lloyd Wright, 1959)**\n- Die Spiralrampe ist Weg, Ausstellung und Tragform zugleich.\n- Sie umschließt den zentralen Luftraum und prägt die äußere Gestalt.\n**2. Kunsthal Rotterdam (OMA, 1992)**\n- Rampen verbinden alle Säle zu einem durchlaufenden Weg.\n- Schräge Ebenen dienen auch als Hörsaal.\n- Die öffentliche Rampe teilt das Gebäude.\n**Unterschied:** Wright führt entlang einer Form um eine Mitte, Koolhaas faltet einen Weg mit wechselnden Bildern.\n**Weitere Beispiele:** Treppe der Laurenziana, Wendeltreppe im Ørestad Gymnasium.","source":"Gebäudelehre II · Typologieübergreifend · Frage 5","sketch":true},
 {"id":"gz058","path":"gebaeudelehre2","category":"Typologieübergreifend","question":"Erläutern Sie den Unterschied zwischen einem nutzungsspezifischen und einem nutzungsoffenen Raum anhand eines konkreten Gebäudes.","answer":"**Nutzungsspezifisch:** Größe, Licht, Akustik und Ausstattung sind auf eine Aufgabe zugeschnitten. Sehr gut für sie, schwer umzunutzen.\n**Nutzungsoffen:** neutrale oder anregende Räume ohne festen Zweck. Anpassbar, aber mit Kompromissen und Bedarf an Organisation.\n**Beispiel: Seattle Central Library (OMA, 2004)**\n- **spezifisch:** Bücherspirale, Parken, Verwaltung und Versammlung in festen Plattformen\n- **offen:** Living Room, Mixing Chamber und Lesesaal dazwischen\n**Erkenntnis:** Beides braucht sich. Die festen Teile entlasten die offenen, die offenen verbinden das Haus.\n**Hinweis:** Nutzungsoffen heißt nicht beliebig. Gute offene Räume haben Licht, Maß und Charakter.","source":"Gebäudelehre II · Typologieübergreifend · Frage 6","sketch":false},
 {"id":"gz059","path":"gebaeudelehre2","category":"Typologieübergreifend","question":"Was macht ein öffentliches Gebäude zu einem öffentlichen Ort? Welche architektonischen und räumlichen Strategien können dazu beitragen?","answer":"**Unterschied:** Ein öffentliches Gebäude gehört oder dient der Allgemeinheit. Ein öffentlicher Ort wird von Menschen **angeeignet**, auch ohne Anlass und Eintritt.\n**Strategien**\n- **Schwelle abbauen:** offenes, einsehbares Erdgeschoss, viele Eingänge (Kanazawa)\n- **Vorplatz:** Raum an die Stadt abgeben (Centre Pompidou)\n- **Durchwegung:** Haus als Teil des Wegenetzes (Kunsthal, Staatsgalerie)\n- **Freie Zonen:** Foyer ohne Karte nutzbar (National Theatre London)\n- **Mischung:** Café, Lernen, Veranstaltung über den ganzen Tag\n- **Aufenthalt:** Sitzstufen, Schatten, Wetterschutz, kein Zwang zum Konsum\n- **Einblicke:** Arbeit und Technik zeigen (Taipei)\n**Bezug zum Städtebau II:** Rieniets, entscheidend ist die Nutzung, nicht das Eigentum.","source":"Gebäudelehre II · Typologieübergreifend · Frage 7","sketch":false}
];

// Lesetexte: Zusammenfassung, Hauptthesen und Begriffe je Text (Karten verweisen über "text")
window.SUMMARIES = [
 {"id":"benevolo","author":"Leonardo Benevolo","title":"Die „post-liberale“ Stadt","year":"2000 (Die Geschichte der Stadt)","pages":"1–10","topic":"Stadt des 19. Jahrhunderts","kern":"Nach 1848 einigen sich Verwaltung und Grundbesitz: Die Stadt baut Straßen und Leitungen, die Eigentümer bebauen den Rest. Dieses Modell, vollendet in Haussmanns Paris, prägt unsere Städte bis heute.","summary":["Nach der Revolution von 1848 gibt das siegreiche Bürgertum das Prinzip der völligen Nichteinmischung des Staates auf. Der Staat greift nun mit Bauvorschriften und öffentlichen Bauten ein, innerhalb dieser Grenzen bleibt der Bauherr aber frei. Benevolo nennt das den Übergang von der liberalen zur post-liberalen Stadt.","Das Modell beruht auf einer klaren Aufteilung. Der Verwaltung gehört nur das Minimum an Boden für Straßen, Plätze und Leitungen. Alles andere verwerten die Eigentümer. Die Wertsteigerung bleibt privat, die Kosten der Infrastruktur bleiben öffentlich, deshalb sind die Städte ständig im Defizit.","Die Straßenfront als Grenze zwischen öffentlich und privat bestimmt die Stadtstruktur: ein dichtes Zentrum mit Läden an der Korridorstraße, am Rand Villen für Wohlhabende und dichte Reihenhäuser für ärmere Schichten, ganz außen Industrie und Lager. Parks und Arbeitersiedlungen sollen die Mängel ausgleichen, beheben sie aber nicht.","Hauptbeispiel ist Paris unter Napoleon III. und dem Präfekten Haussmann (1851–1870): neue Straßendurchbrüche, Wasser, Kanalisation, Gaslicht, Schulen, Parks und die Gliederung in 20 Arrondissements. Einheitliche Fassaden und Monumente als Blickpunkte sollen Ordnung schaffen. Der Maßstab und der Verkehr lösen diese Einheit aber wieder auf, es entsteht die anonyme moderne Metropole.","Andere Städte übernehmen das Modell: Wien mit der Ringstraße (ab 1857), Barcelona mit Cerdàs Plan (1859), Florenz (ab 1864), dazu Kolonialstädte und nordamerikanische Städte."],"thesen":["Die post-liberale Stadt ist ein Kompromiss: Die öffentliche Hand kontrolliert das Netz, die Privaten kontrollieren die Grundstücke.","Gewinne werden privatisiert, Infrastrukturkosten vergesellschaftet. Die Stadtform dient zuerst den Grundbesitzern.","Die Grenze zwischen öffentlich und privat, also die Straßenfront, erzeugt die Grundstruktur der Stadt.","Die Mängel der Stadt treffen vor allem die Ärmeren. Die Stadt wird damit zum Instrument sozialer Diskriminierung.","Technik und Kunst werden getrennt: Techniker lösen Teilprobleme, Künstler gestalten die Oberfläche, niemand verantwortet das Ganze.","Öffentliches und privates Leben werden zu Gegensätzen. Anonymität wird zum Kennzeichen der Großstadt."],"begriffe":[["Post-liberale Stadt","Stadtmodell nach 1848, in dem der Staat Infrastruktur und Bauregeln vorgibt und die Privaten innerhalb dieser Regeln frei bauen."],["Primäre und sekundäre Infrastruktur","Primär: Straßen, Wasser, Kanal, Gas, Verkehr. Sekundär: Schulen, Krankenhäuser, Kasernen, Parks."],["Straßenkorridor","Straße als Verkehrsschlauch mit geschlossener Bebauung und Läden im Erdgeschoss, später von Le Corbusier kritisiert."]],"path":"staedtebau2"},
 {"id":"niemann-schaedler","author":"Beate Niemann, Priscilla Schädler","title":"Post-industrial Urban Planning – The Revitalization of de-urban spaces","year":"2011","pages":"11–16","topic":"Brachen und Transformation","kern":"Brachen und Restflächen sind kein Schaden, sondern Motoren der Erneuerung. Planung soll robuste räumliche Rahmen mit offenen Regeln schaffen: eine „offene Ganzheit“ statt fertiger Pläne.","summary":["Die Autorinnen beginnen mit Gerhard Richters abstrakten Bildern: Brüche bleiben sichtbar, trotzdem wirkt das Bild als Ganzes. Das übertragen sie auf die Stadt. Widersprüche im Stadtgewebe sind keine Störung, sondern Chancen.","Nach dem Ende der Industrie entstehen Brachen: Bahnflächen, Häfen, Flughäfen, Militärgelände. Diese „de-urban spaces“ liegen oft zentrumsnah und trennen Quartiere. Werden sie neu verknüpft, wird aus der Barriere ein Verbinder. Die Autorinnen sprechen von einer Art Dekolonisierung.","Eine Stadt lässt sich nicht als Ganzes planen. Entscheidend ist der Stadtraum als Rahmen. Der Nolli-Plan (1748) zeigt Stadt- und Innenräume als ein Raumkontinuum. Das Raster von Manhattan und Cerdàs Ensanche in Barcelona sind stabile Rahmen, die über lange Zeit Veränderung und „Fremdkörper“ aufnehmen.","Beispiele für Freiraum und Infrastruktur: Central Park, das Platzprogramm von Lyon (seit 1989 über 150 Plätze nach gemeinsamen Regeln), High Line und Promenade Plantée, der Big Dig in Boston und der Passeig García Fària in Barcelona. Im Kleinen steht der Navarinou-Park in Athen, den Anwohner auf einem Parkplatz selbst geschaffen haben.","Planung wird so zum räumlichen Management mit Regeln für Einzelbausteine. Übergeordnete Kontrolle soll auf projektbezogene Entscheidungen beschränkt sein, und Innen- und Außenräume sollen zusammen gelesen werden."],"thesen":["Brüche im Stadtgewebe sind Chancen für neue städtische Ausdrucksformen, keine Bedrohung.","Brachen sind Motoren der Stadterneuerung, wenn sie vom Hindernis zum Verbinder werden.","Der Stadtraum ist der dauerhafte Rahmen, die Bebauung darf sich ändern.","Gute Planung gibt Regeln und Rahmen vor und bleibt offen („open wholeness“).","Auch kleine Eingriffe von unten und Zwischennutzungen erzeugen nachhaltige Urbanität.","Stadtraum und Innenraum gehören zusammen und sollen als Einheit gelesen werden."],"begriffe":[["De-urban spaces","Brachen und Restflächen ehemaliger Industrie, Häfen, Bahnen oder Militärareale, die aus dem Stadtzusammenhang gefallen sind."],["Metrozonen","Fleckenteppich aus Rand- und Restflächen zwischen Zentrum und Peripherie, eine neue Form der Zwischenstadt."],["Open wholeness (offene Ganzheit)","Struktur, die als Ganzes lesbar ist und trotzdem Veränderung und Widerspruch zulässt."],["Reclaimed Spaces","Lücken in der Stadt, die durch informelle Nutzung, Organisation und Kommunikation zurückgewonnen werden."]],"path":"staedtebau2"},
 {"id":"fingerhuth","author":"Carl Fingerhuth","title":"Notes On The Transformations Of Cities","year":"2009","pages":"17–21","topic":"Transformation","kern":"Nach der Moderne geht es nicht mehr um Kontrolle und Neubau, sondern um die Balance von Wandel und Kontinuität. Mittelgroße europäische Städte können das besonders gut, weil Politik und Bürger nah beieinander sind.","summary":["Fingerhuth stellt den Megastädten die mittelgroßen europäischen Städte gegenüber. Ihre Stärke liegt in den kulturellen Schichten, die eine Stadt über Jahrhunderte aufbaut und die ihr „Gestalt“ geben, also Form mit Bedeutung. Beispiel ist Zürich, wo keltischer Hügel, Mittelalter, 19. und 20. Jahrhundert ablesbar bleiben.","Mit dem Philosophen Watsuji Tetsurō erklärt er Kultur auch aus dem Klima: Wüsten-, Monsun- und Wiesenklima. In Nordeuropa trifft eine naturverbundene Wiesenkultur auf die von Trennung geprägte Wüstenkultur von Judentum und Christentum. Dieser Konflikt erklärt die Liebe zu Bäumen und Einfamilienhaus und ist zugleich eine Quelle von Kreativität.","Die Dogmen der Moderne (Kontrolle, Einheitlichkeit, Funktionalität, Neuheit, Größe) haben ausgedient. Statt richtig oder falsch gilt „zu viel“ oder „nicht genug“. Fingerhuth nennt vier Strategien für die Stadttransformation.","Sein Bild dafür: Die Moderne spielte Puzzle, mit einem fertigen Bild als Ziel. Heute spielen wir Domino, mit Regeln und Zielen, aber ohne festes Endbild und ohne Ende.","Globalisierung erzeugt immer auch eine Gegenkraft: Je globaler die Welt, desto wichtiger wird das Lokale. Die Bewahrung lokaler Identität ist deshalb eine Schlüsselaufgabe."],"thesen":["Die Identität einer Stadt entsteht aus ihren kulturellen Schichten.","Planer:innen sind keine Propheten, sondern Übersetzer und Hebammen gesellschaftlicher Werte.","Grammatik ist wichtiger als Orthografie: Die Beziehungen zwischen den Elementen zählen mehr als die einzelnen Bauten.","Stadtplanung ist Domino, nicht Puzzle: Regeln und Ziele statt Endbild.","Jede Transformation balanciert Pole: zu viel Wandel zerstört, zu wenig lähmt.","Die „Europäische Stadt“ ist kein Exportmodell. Der Ort bestimmt, was passt."],"begriffe":[["Gestalt","Mehr als Form: eine Ganzheit mit Bedeutung, Geschichte und kulturellem Zusammenhang, verwandt mit dem Genius Loci."],["Kulturelle Schichten","Ablagerungen verschiedener Epochen, deren Zusammenspiel einer Stadt ihre eigene Identität gibt."],["Grammatik und Orthografie","Grammatik: Hierarchie der öffentlichen Räume, Lage und Maßstab der Bauten. Orthografie: das einzelne Gebäude als „Wort“."]],"path":"staedtebau2"},
 {"id":"sieverts","author":"Thomas Sieverts","title":"Zwischenstadt: Zwischen Ort und Welt, Raum und Zeit, Stadt und Land","year":"1997","pages":"23–25","topic":"Zwischenstadt","kern":"Die Stadtregion ist längst unser gemeinsamer Lebensraum, wir haben aber kein inneres Bild von ihr. Erst wenn die Zwischenstadt lesbar und begreifbar wird, kann sie Heimat und politischer Raum werden.","summary":["Sieverts stellt sieben Thesen auf, warum die Zwischenstadt begreifbar werden muss. Sie ist die Ebene zwischen dem anschaulichen Wohnort und dem abstrakten Weltmarkt.","Städte und Umland wachsen zu einem gemeinsamen Arbeits- und Freizeitraum zusammen. Trotzdem bietet jede Gemeinde das Gleiche an, statt sich zu ergänzen, weil ein gemeinsames Bild der Region fehlt.","Familienbindungen und lebenslange Berufe lösen sich auf. Menschen brauchen den großen regionalen Arbeits- und Bildungsmarkt und zugleich neuen Halt in einem konkreten Ort, den man mit den Sinnen erlebt und mitgestaltet.","Umweltprobleme wie Müll, Wasser, Energie und Verkehr lassen sich nur regional lösen. Dafür braucht es positive Bilder der Region, nicht nur Zweckverbände.","Ohne Gemeinschaftsgefühl droht der Zerfall in abgeschottete Teilstädte nach Einkommen, wie in den USA. Zusammengehörigkeit entsteht aus Neugier und Stolz und braucht am Ende eine demokratisch gewählte regionale Selbstverwaltung."],"thesen":["Stadtregionen wachsen zu einem einheitlichen Lebensraum zusammen und sollten arbeitsteilig statt konkurrierend handeln.","Unsichere Lebensläufe machen den großen regionalen Arbeits-, Bildungs- und Kulturmarkt unverzichtbar.","Gerade deshalb braucht es eine neue, haltgebende Bindung an den konkreten Ort.","Ökologische Probleme erzwingen regionale Kooperation, und die gelingt nur mit einem positiven Bild der Region.","Ohne Ausgleich zerfällt die Region in sozial getrennte, abgeschottete Teilstädte.","Eine Region entfaltet ihren Reichtum nur, wenn sie auch als Innenbild im Kopf präsent ist.","Zusammengehörigkeit braucht eigene Erfahrung und eine demokratisch legitimierte regionale Selbstverwaltung."],"begriffe":[["Zwischenstadt","Verstädterte Landschaft bzw. verlandschaftete Stadt zwischen altem Kern und offener Landschaft, zwischen Ort und Welt, Raum und Zeit, Stadt und Land."],["Lesbarkeit und Begreifbarkeit","Voraussetzung dafür, dass Menschen die Region als eigenen Lebensraum wahrnehmen und mitgestalten."],["Innenbild","Vorstellung der Region im Kopf, vergleichbar mit der Mental Map von Kevin Lynch, nur im regionalen Maßstab."]],"path":"staedtebau2"},
 {"id":"michaeli","author":"Mark Michaeli","title":"Zwischenstadt – Netzstadt: Die Topologie Urbaner Systeme","year":"2004","pages":"27–29","topic":"Zwischenstadt","kern":"Städte sind komplexe Netze. Wer sie verstehen will, muss die Verknüpfungen untersuchen (Topologie), nicht nur die einzelnen Elemente. Sieverts liefert die Beobachtung, die Netzstadt-Methode das Werkzeug.","summary":["Der Städtebau hat keine eigene Kernwissenschaft, sondern leiht sich Methoden aus vielen Fächern. Einzelne Zugänge erfassen aber die „emergierenden“ Eigenschaften nicht, die erst im Zusammenspiel der Teile entstehen. Deshalb braucht es interdisziplinäre Modelle.","Sieverts’ Zwischenstadt (1997) beschreibt drei Merkmale heutiger Stadtstrukturen und fordert ein Umdenken der Planung, verzichtet aber bewusst auf ein Modell.","Franz Oswald und Peter Baccini liefern mit „Netzstadt“ (2003) ein solches Modell. Es verbindet Morphologie (Form) und Physiologie (Stoffflüsse) und bildet die Stadt in vier Komponenten ab.","Die neue Urbanität zeigt sich weniger in den Elementen als in deren Verbindungen. Topologische Untersuchungen helfen, Systemgrenzen zu bestimmen und Konflikte zwischen Nachbarn sowie Synergien zu erkennen.","Die Praxis arbeitet noch mit einem zu statischen Kontextbegriff. Gefragt sind dynamische, flexible Instrumente, die Gestaltbarkeit zurückgewinnen."],"thesen":["Eine Stadt ist mehr als die Summe ihrer Teile, wichtige Eigenschaften entstehen erst im Zusammenspiel.","Kein einzelnes Fach kann die Stadt allein erklären. Städtebau muss interdisziplinär arbeiten.","Neue Urbanität zeigt sich in der Gestalt der Netze, nicht in einzelnen Objekten.","Topologische Analyse macht Systemgrenzen, Konflikte und Synergien sichtbar.","Planung braucht dynamische Instrumente statt eines statischen Kontextbegriffs."],"begriffe":[["Emergierende Eigenschaften","Merkmale eines Gesamtsystems, die in den Einzelteilen nicht sichtbar sind, sondern erst durch ihre Kombination entstehen."],["Topologie","Lehre von den Lage- und Verknüpfungsbeziehungen. Gefragt wird, was womit verbunden ist, nicht wie groß oder weit etwas ist."],["Netzstadt","Modell und Methode von Oswald und Baccini (2003), um urbane Systeme zu analysieren und zu entwerfen."]],"path":"staedtebau2"},
 {"id":"oswald","author":"Franz Oswald","title":"Die offene Stadt und ihre Gärten. Zur architektonischen Produktion von Urbanität","year":"2011","pages":"31–38","topic":"Urbanität","kern":"Gute Stadtform ist gelebte Nachhaltigkeit. Ihr Leitbild ist die offene Stadt mit ihren Gärten: Bebautes und Unbebautes bilden ein gleichwertiges, durchlässiges Paar.","summary":["Ausgangspunkt ist Richard Sennetts Bild der Stadt als Ort, an dem man Fremden begegnet. Oswald ergänzt: Stadträume müssen Berührung und Sicherheit zugleich geben. Die heutige Stadt hat aber keine fassbare Form mehr, Begriffe wie Zentrum und Peripherie greifen nicht.","Deshalb spricht er von Urbanität. Sie beruht auf Dichte, Diversität und Infrastruktur. Heute ist sie ein weltweites Netz aus dichten Orten und dichten Flüssen, das die ganze Erde als Hinterland beansprucht.","Urbane Räume sind entweder Räume der Plätze (Ruhe, Aufenthalt) oder Räume der Flüsse (Bewegung, Verbindung). Als Bilder nutzt er Keramik (Gefäß, viele Menschen) und Textil (Netz, Hülle des Einzelnen).","Nachhaltigkeit wird seit Rio 1992 über ecology, economy und equity definiert. Oswald fordert ein viertes Kriterium: aesthetics. Ohne Schönheit gibt es keine gute Stadtform.","Sein Leitbild hebt die strikte Trennung von Stadt und Landschaft auf. Stadt und Garten sind komplementäre Nachbarn mit beweglichen Grenzen. Daraus leitet er fünf Prinzipien guter Stadtform ab, die wie die Steine einer Bogenbrücke zusammenhalten."],"thesen":["Stadträume müssen zugleich Begegnung mit dem Fremden und Sicherheit bieten.","Urbanität entsteht aus dem Zusammenspiel von Dichte, Diversität und Infrastruktur.","Nachhaltigkeit braucht neben Ökologie, Ökonomie und Gerechtigkeit auch Ästhetik.","Stadt und Garten sind ein gleichwertiges Paar, ihre strikte Trennung ist überholt.","Grenzen sollen durchlässig und anpassungsfähig sein, sie verbinden und trennen.","Gute Stadtform ist ein Prozess und kein fertiger Zustand."],"begriffe":[["Räume der Plätze und Räume der Flüsse","Zwei sich ergänzende Raumtypen: Aufenthalt und Ruhe gegenüber Bewegung und Verbindung."],["Gute Stadtform","Strategie der Nachhaltigkeit, die Dichte, Vielfalt, durchlässige Grenzen und sinnliche Qualität verbindet."],["Architektur des Territoriums","Der ständig umgeformte Fleckenteppich der Erdoberfläche, halb Natur-, halb Menschenwerk."],["Brache","Fläche, die nicht mehr oder noch nicht genutzt wird und als Reserve dient."]],"path":"staedtebau2"},
 {"id":"sonne","author":"Wolfgang Sonne","title":"Urbanität","year":"2014","pages":"39–41","topic":"Urbanität","kern":"Urbanität ist ein Wertbegriff, der sich wandelt, aber nicht überholt ist. Sie umfasst acht Aspekte, von Kultur bis Gestaltung, und braucht dichte, gemischte, gut gestaltete Stadträume.","summary":["Urbanität beschreibt nicht nur, sondern bewertet: Das Städtische gilt als etwas Wünschenswertes. Darin unterscheidet sie sich von Urbanisierung (der sachlichen Beschreibung von Verstädterung) und Urbanismus (der planenden Gestaltung der Stadt).","Der Begriff wandelt sich historisch, ist deshalb aber nicht unbrauchbar. Sonne widerspricht allen, die das Ende der Urbanität ausrufen: Weder Suburbanisierung noch digitale Revolution haben die Großstadt aufgelöst.","Auch die These, Stadt und Land glichen sich an, hält er für falsch. Selbst im Ruhrgebiet, dem Musterfall der Netzstadt, bleiben die Unterschiede sichtbar, Urbanität findet sich dort in den alten Kernstädten.","Heute umfasst Urbanität acht Aspekte: kulturell, sozial, politisch, ökonomisch, zeitlich, räumlich, funktional und gestalterisch."],"thesen":["Urbanität ist ein normativer Begriff und enthält das Versprechen eines besseren Lebens.","Der Begriff wandelt sich, bleibt aber gültig. Die Abgesänge auf die Urbanität haben sich nicht bewahrheitet.","Der Unterschied zwischen Stadt und Land besteht weiter und ist für urbanes Leben wichtig.","Urbanität braucht fußläufige, baulich gefasste Räume, bauliche Dichte und Nutzungsmischung.","Ohne gute Architektur bis ins Detail gibt es keine Urbanität."],"begriffe":[["Urbanität","Wertbegriff für die besonderen Qualitäten des Städtischen."],["Urbanisierung","Sachliche Beschreibung der Verstädterung."],["Urbanismus","Planender und gestaltender Zugriff auf die Stadt."]],"path":"staedtebau2"},
 {"id":"roskamm","author":"Nikolai Roskamm","title":"Bauliche Dichte. Eine Begriffsbestimmung.","year":"2016","pages":"43–46","topic":"Dichte","kern":"Dichte ist weder von sich aus gut noch schlecht. Der Begriff trägt zwei gegensätzliche Erzählungen in sich. Beide überschätzen, wie stark Planung über Dichte die Gesellschaft steuern kann.","summary":["Dichte kommt aus Philosophie und Physik (Masse pro Volumen). Im 19. Jahrhundert wird daraus die Bevölkerungsdichte: Menschen pro Fläche. Malthus (1798) sieht in zu vielen Menschen eine Bedrohung, hohe Dichte gilt als schlecht.","Die Gegenposition vertritt Émile Durkheim: Materielle Dichte und „moralische“ Dichte, also der soziale Zusammenhalt, bedingen sich gegenseitig. Dichte ist eine Ursache gesellschaftlichen Fortschritts.","Der Städtebau übernimmt zuerst die negative Lesart. Reinhard Baumeister fasst Eingriffe gegen Missstände unter „Baudichtigkeit“ zusammen. Leitbild wird die aufgelockerte und gegliederte Stadt im Sinn der Charta von Athen.","Seit den 1960er Jahren stehen Obergrenzen der Dichte im Planungsrecht: Maß der baulichen Nutzung, GRZ und GFZ in der Baunutzungsverordnung. Zur gleichen Zeit fordert Jane Jacobs (1961) hohe Dichte als Bedingung lebendiger Stadt.","Beide Lesarten bestehen bis heute nebeneinander. Das Recht begrenzt Dichte, die Leitbilder der kompakten Stadt fordern sie. Roskamm warnt vor Schlagworten wie „Dichtestress“ und plädiert für neuen öffentlichen Wohnungsbau."],"thesen":["Es gibt keine allgemeingültig richtige Dichte.","Die Erzählungen von der schlechten und der guten Dichte bestehen bis heute nebeneinander.","Dichte sollte eher als Folge denn als Ursache gesellschaftlicher Entwicklung verstanden werden.","Das Planungsrecht trägt den Geist der Charta von Athen weiter und steht im Konflikt mit dem Leitbild der kompakten Stadt.","Mit dem Begriff Dichte wird Politik gemacht, auch ausgrenzende."],"begriffe":[["Bauliche Dichte","Verhältnis von gebauter Masse zu Grundstücksfläche, im Recht als „Maß der baulichen Nutzung“."],["GRZ und GFZ","Grundflächenzahl: überbaute Fläche geteilt durch Grundstücksfläche. Geschossflächenzahl: Summe der Geschossflächen geteilt durch Grundstücksfläche."],["Moralische Dichte","Bei Durkheim der innere soziale Zusammenhalt einer Gesellschaft."]],"path":"staedtebau2"},
 {"id":"maas","author":"Winy Maas im Gespräch mit Jörg Seifert","title":"Dichte – so viel wie möglich?","year":"2006","pages":"47–52","topic":"Dichte","kern":"Wenn die Menschheit weiter wächst, reicht die Fläche nicht. Maas (MVRDV) wirbt mit provokanten Szenarien für mehr Dichte und dafür, dass jemand Verantwortung für den Sprawl übernimmt.","summary":["Maas will die „urbane Kapazität“ des Planeten erhöhen. Mehr Menschen brauchen mehr Raum, Nahrung, Mobilität und Freizeit. Entweder finden wir neue Orte, oder wir verdichten.","Provokation ist für ihn ein Weckruf. Studien wie FARMAX, PigCity oder KM3 übertreiben Entwicklungen bewusst, um Regeln und Denkgewohnheiten zu hinterfragen. Überprüft werden die Ideen an gebauten Projekten.","Zur Verdichtung gehört auch die Gegenthese „Light Urbanism“: Nur wenn der größte Teil des Bestands veränderbar bleibt, kann sich die Stadt anpassen.","Nicht jede Region soll dasselbe tun. Statt überall Opernhäuser und Wissensparks zu bauen, sollen Regionen kooperieren und ein eigenes Profil entwickeln. Für eine alte Bergbauregion in Burgund schlägt er Aufforstung statt Investorensuche vor.","Sprawl ist der Weg des geringsten Widerstands. Niemand ist zufrieden, niemand fühlt sich zuständig. Verdichtung soll dieses Verantwortungsgefühl wecken. Gestapelte, gemischte Nutzung in drei Dimensionen ist die Antwort auf den Teppich der Mittelmäßigkeit."],"thesen":["Wachsender Ressourcenbedarf zwingt langfristig zur Verdichtung oder zur Suche nach neuen Orten.","Provokation und Extrapolation sind Entwurfsmethoden, die neue Möglichkeiten sichtbar machen.","Eine dichte Stadt muss veränderbar sein, der Großteil des Bestands darf nicht zum Denkmal werden.","Regionen sollen sich ergänzen und Profil zeigen statt dieselben Angebote zu kopieren.","Sprawl ist ein Verantwortungsproblem: Niemand fühlt sich zuständig."],"begriffe":[["KM3","Studie von MVRDV zu einer dreidimensionalen, vertikal gestapelten Stadt für eine Million Menschen in einem Würfel mit fünf Kilometern Kantenlänge."],["Light Urbanism","Studie zu leicht veränderbaren, wenig dauerhaften Siedlungsstrukturen als Gegenstück zur Verdichtung."],["Extrapolation","Eine heutige Entwicklung wird rechnerisch zu Ende gedacht, um ihre Folgen sichtbar zu machen."]],"path":"staedtebau2"},
 {"id":"christiaanse-loft","author":"Kees Christiaanse","title":"Die Stadt als Loft","year":"2002","pages":"53–58","topic":"Brachen und Transformation","kern":"Alte Hafen- und Bahnflächen retten die Urbanität. Wie ein Loft bieten sie großzügige, robuste Räume, die man sich aneignen kann. Nicht das Programm zählt, sondern der starke Raum und ein offener Prozess.","summary":["Urbanität entsteht für Christiaanse, wenn sich aus alten Netzwerken neue, unerwartete bilden. Das passiert heute auf ehemaligen Hafen- und Bahnflächen. Das Zentrum ist zu teuer und zum Erlebnispark geworden, die Peripherie zu anonym und eintönig.","Diese „waiting lands“ sind verletzlich, weil ihre frühe Nutzung oft inoffiziell ist. Traditionelle Planung zerstört sie durch Vollbauen. Nötig ist eine Regie der schrittweisen Entwicklung mit offenem Ende, die vorhandene Räume und Aktivitäten als Kapital begreift.","Der Loft ist ein charakteristischer, großzügiger Raum, den man mit wenigen Mitteln erobert. Christiaanse überträgt das auf die Stadt: Kräftige Freiräume geben Orientierung, alte Materialien geben historische Tiefe, Gebäude sind robust und aneignungsfähig.","Beispiele: Auf der KNSM-Insel in Amsterdam mussten besetzte Hallen bleiben, gerade diese Mischung machte die Insel zum urbanen Zentrum. Für den Magdeburger Hafen schlug er vor, Gebäude zu kategorisieren, günstig zu vergeben und Leerflächen als Weide oder Rapsfeld zu nutzen.","„Programmlose Stadt“: Umgebaute Speicher funktionieren oft besser als maßgeschneiderte Neubauten, weil Nutzer und Raum sich aneinander anpassen müssen. Als Vorbild für den Umgang mit Kulturlandschaft lobt er die IBA Emscher Park."],"thesen":["Neue Urbanität entsteht auf Brachen, nicht im Zentrum oder in der Peripherie.","Die Brache ist Nährboden für Netzwerke und darf nicht einfach vollgebaut werden.","Statt eines Endzustands braucht es Regie: stufenweise Entwicklung mit offenem Ende.","Robuste, großzügige Räume sind wertvoller als exakt auf ein Programm zugeschnittene.","Informelle Erstnutzer sind Katalysatoren einer nachhaltigen Mischung.","Radikale Mischung ist besser als strikte Trennung oder harmlose Doppelnutzung."],"begriffe":[["Waiting lands","Brachen in Wartestellung, deren künftige Nutzung noch offen ist."],["Loft","Großzügiger, charakteristischer Raum, der sich mit wenigen, wirksamen Mitteln aneignen lässt."],["Urban Catalyst","Nutzung oder Akteur, der eine städtische Entwicklung anstößt, oft temporär und informell."],["Stakeholder und Shareholder","Shareholder sind nur finanziell beteiligt, Stakeholder haben eigene Interessen vor Ort."]],"path":"staedtebau2"},
 {"id":"christiaanse-interventions","author":"Kees Christiaanse","title":"Interventions in contemporary urban situations","year":"2011","pages":"59–65","topic":"Planungsinstrumente","kern":"Eine Stadt lässt sich nicht entwerfen, nur begrenzt steuern. Wirksam ist eine Kombination aus strategischem Masterplan, Grand Projet, Entwicklungsgesellschaft und Prozesssteuerung.","summary":["Der Titel enthält zwei Schlüsselwörter. „Intervention“ heißt: Einfluss nehmen durch gezielte Eingriffe auf begrenztem Feld. „Situation“ heißt: Jeder städtische Zustand ist ein vorübergehendes Gleichgewicht der Kräfte.","Typisch für Europa ist das dichte Netz mittelgroßer Städte. Christiaanse sieht es als „Teppichmetropole“, also als zusammenhängenden, widerstandsfähigen Organismus. Die Städte konkurrieren weniger, als dass sie sich ergänzen.","Mit Christaller (Zentrale Orte) und Abercrombie (Plan für Greater London) liest er die Stadt als Netz von Zentralitäten. Heute zählen dazu auch Airport City, Kreativquartier oder Science Campus. An solchen Zentralitäten setzt Steuerung an.","Die Stadtlandschaft wirkt chaotisch, ist aber stark geregelt. Auch informelle Siedlungen folgen vorhersagbaren Mustern. Wer steuern will, muss bei diesen Regeln ansetzen.","Beispiele: Die Øresundbrücke machte aus Kopenhagen eine grenzüberschreitende Agglomeration, mit unerwarteten Folgen. In Bilbao war nicht das Guggenheim allein entscheidend, sondern der Strategieplan und die Gesellschaft Bilbao Ría 2000. Almere wuchs anders als geplant und bekam später ein neues Zentrum von OMA."],"thesen":["Die Stadt lässt sich nicht entwerfen, sondern nur in Grenzen steuern.","Europas Städte bilden ein gemeinsames Netz und ergänzen sich eher, als dass sie konkurrieren.","Zentralitäten sind die Ansatzpunkte, an denen Eingriffe wirken.","Die scheinbar chaotische Stadtlandschaft ist in Wahrheit übermäßig geregelt.","Große Projekte wirken nur im Rahmen einer Strategie und haben immer auch unvorhersehbare Folgen.","Vier Instrumente wirken am besten gemeinsam und zwischen Kontrolle und Laissez-faire."],"begriffe":[["Grand Projet","Großes, klar umrissenes Projekt, das wie ein chirurgischer Eingriff Veränderung auslöst."],["Zentralität","Ort hoher städtischer Intensität, der über seine Umgebung hinaus wirkt."],["Teppichmetropole (carpet metropolis)","Westeuropa als zusammenhängendes Netz mittelgroßer Städte samt Zwischenräumen."],["Hollow Core","Koolhaas’ Begriff für den verstädterten Raum zwischen Randstad, flämischem Städtedreieck und Ruhrgebiet."]],"path":"staedtebau2"},
 {"id":"wall","author":"Alex Wall","title":"The Shopping Centre As An Urban Innovator?","year":"2008","pages":"67–71","topic":"Handel und Stadt","kern":"Shopping Center sind umstritten, aber sie erfinden sich ständig neu. Richtig weiterentwickelt und kooperativ geplant könnten sie zu Bausteinen eines Netzes öffentlicher Räume werden.","summary":["Kritik am Shopping Center: schmaler Nutzungsmix, privat kontrollierter Raum, Autoabhängigkeit, künstliche Welt. Trotzdem ist es beliebt und passt sich unter Marktdruck ständig an. Wall fragt, ob es ein positiver Motor sein kann.","Entwicklungslinie in den USA: Victor Gruen schafft mit Northland (1954) und Southdale (1956, erste überdachte Mall) ein neues Zentrum für die Vorstadt. James Rouse verbindet mit Festival Marketplaces Einkauf, Freizeit und Geschichte (Boston 1976). Jon Jerde macht Unterhaltung und Erlebnis zum Kern (Horton Plaza 1985, CityWalk 1993).","Danach kehrt der Typ als Lifestyle Center in die Vorstadt zurück. In Europa entstehen markenbezogene Stadtquartiere in Zusammenarbeit von öffentlicher Hand und Privaten, z. B. Westside in Bern von Daniel Libeskind.","In Jakarta sind Center nahezu die einzigen Treffpunkte außerhalb der Wohnung. Weil viele nebeneinander liegen, schlägt Wall vor, diese Cluster durch öffentliche Räume und Nahverkehr zu verknüpfen. Beispiel ist Kelapa Gading mit einem zentralen Fußgängerboulevard.","Konsum ist für ihn heute eine Form der Selbstwahrnehmung. Ob daraus Stadt entsteht, hängt von der Zusammenarbeit aller Beteiligten und der Öffnung zum Umfeld ab."],"thesen":["Shopping Center spiegeln gesellschaftlichen Wandel und treiben ihn an.","Von Gruen über Rouse zu Jerde verschiebt sich der Schwerpunkt vom Einkauf zum Erlebnis.","Konkurrenzdruck macht den Typ wandlungsfähiger als andere Bautypen.","Center-Cluster können in Megastädten der Anfang eines Netzes öffentlicher Räume sein.","Nachhaltige Entwicklung gelingt nur, wenn Entwickler, Stadt und Bevölkerung kooperieren."],"begriffe":[["Festival Marketplace","Von James Rouse geprägter Typ: Einkauf, Gastronomie und Freizeit in historischer oder historisierender Kulisse."],["Urban Entertainment Center","Einkaufszentrum mit Schwerpunkt Kino, Unterhaltung und inszeniertem Stadtraum."],["Branded urban district","Stadtquartier, dessen Architektur und Raum eine Marke inszenieren, meist als öffentlich-private Partnerschaft."]],"path":"staedtebau2"},
 {"id":"christ","author":"Wolfgang Christ","title":"Mitte_Mall_Media: Architektur und Städtebau des Handels im Prozess der Moderne","year":"2014","pages":"73–85","topic":"Handel und Stadt","kern":"Handel baut Stadt. Seit 150 Jahren bringt er die Moderne in die Stadtmitte und löst dort Streit aus. Statt ihn abzuwehren, braucht es eine Baukultur des Konsums.","summary":["Christ beschreibt drei Modernisierungsschübe mit je eigenem Handelstyp: Mechanisierung und Warenhaus, Motorisierung und Shopping Center, Medialisierung und Online-Handel. Die Zyklen werden kürzer. Alte Formate verschwinden nicht, sie suchen sich eine neue Rolle.","Das Warenhaus gehört zur dichten Eisenbahnstadt des 19. Jahrhunderts. Es stapelt Waren auf vielen Etagen, nutzt neueste Technik und prägt als „Kathedrale“ des Konsums die Mitte.","Das Shopping Center gehört zur Autostadt. Die Mall organisiert Verkauf in der Fläche wie ein Fließband, ist nach innen gekehrt und wird zum Rückgrat von Suburbia. Zugleich ist sie einer der wenigen Orte, an denen sich noch alle begegnen.","Der Online-Handel löst den Einkauf vom Ort. Damit steht die Einheit von Markt, Mitte und Stadt auf dem Spiel.","Der Kampf gegen das Warenhaus war in Deutschland von Mittelstandspolitik und offenem Antisemitismus geprägt, bis hin zu Boykott, „Arisierung“ und Pogrom. Bedürfnisprüfungen aus dieser Zeit wirkten lange nach. Heute gilt das einst bekämpfte Warenhaus als schützenswerter Anker der Innenstadt.","Christ fordert Lehre und Forschung zum Handelsbau, Beteiligung der Bürger und gute Architektur, damit der Handel die Stadt weiter erneuern kann."],"thesen":["Der Handel ist der Motor, der die jeweils neueste Moderne in die Stadtmitte trägt.","Jeder technische Schub erzeugt seinen Handelstyp: Warenhaus, Shopping Center, Online-Handel.","Die Ablehnung neuer Handelsformen zielt eigentlich auf die Moderne selbst.","Schutzpolitik für den Einzelhandel konnte dessen Niedergang nicht verhindern.","Verliert die Europäische Stadt den Handel, ist sie im Kern bedroht.","Nötig ist eine Baukultur des Konsums mit eigener Lehre und Forschung."],"begriffe":[["Mall","Introvertierte, privat kontrollierte Ladenstraße, die den Straßenraum auf Konsum reduziert."],["Bedürfnisprüfung","Staatliche Prüfung, ob ein neues Geschäft nötig ist, historisch gegen Warenhäuser eingesetzt."],["Baukultur des Konsums","Anspruch, Handelsbauten städtebaulich und architektonisch so ernst zu nehmen wie Wohn- oder Kulturbauten."]],"path":"staedtebau2"},
 {"id":"giovinazzi-moretti","author":"Orianna Giovinazzi, Marta Moretti","title":"Port Cities and Urban Waterfront: Transformations and Opportunities","year":"2010","pages":"87–95","topic":"Waterfront","kern":"Die Umwandlung alter Häfen verbindet Stadt und Wasser neu. Sie gelingt mit Nutzungsmischung, öffentlichem Zugang, Identität und langem Atem, nicht durch das Kopieren von Vorbildern.","summary":["Waterfront Redevelopment ist eines der weltweit verbreitetsten Phänomene heutiger Stadtentwicklung. Der Uferbereich ist eine Schnittstelle zwischen Land und Wasser, Stadt und Hafen, Erinnerung und Erneuerung.","Aus früher unzugänglichen Hafenflächen werden wertvolle Lagen. Interessen, Zuständigkeiten und Fachgebiete treffen hier aufeinander, deshalb sind die Projekte komplex.","Zentral sind die zehn Prinzipien für nachhaltige Waterfront-Entwicklung, die das Zentrum „Cities on Water“ in Venedig mit der Wasserstadt GmbH Berlin erarbeitet hat und die im Jahr 2000 im Rahmen der Konferenz URBAN 21 angenommen wurden.","Beispiele stehen für verschiedene Strategien: Berlin (Wohnen und Landschaft am Wasser), Rotterdam (Hafen und Stadt zusammen, Kop van Zuid), Liverpool (Hafenerbe), Amsterdam Oosterdok (Funktionsmischung), Bilbao (öffentliche Räume), Marseille (Beteiligung, Euroméditerranée), Genua (Flexibilität, Porto Antico von Renzo Piano), Valencia und Saragossa (Großereignisse).","Erfolgreiche Modelle lassen sich nur in Teilen übertragen. Wichtiger als feste Formen sind Beziehungen, kleine Schritte und flexible Strategien."],"thesen":["Die Waterfront ist eine neue urbane Zentralität zwischen Stadt und Wasser.","Umnutzung der Ufer kann die ganze Stadt wieder zusammennähen und nachhaltige Entwicklung antreiben.","Nutzungsmischung, öffentlicher Zugang und historische Identität sind Voraussetzungen des Erfolgs.","Waterfronts sind Generationenprojekte und brauchen flexible Pläne.","Vorbilder lassen sich nicht einfach exportieren."],"begriffe":[["Waterfront","Stadtbereich am Wasser, Schnittstelle zwischen Stadtgewebe und Fluss, See oder Meer."],["Waterfront Redevelopment","Umwandlung aufgegebener Hafen- und Uferflächen in Stadtquartiere und Freiräume."],["PPP","Public Private Partnership: Öffentliche Hand sichert Qualität und Ausgleich, Private bringen Kapital und Marktkenntnis."]],"path":"staedtebau2"},
 {"id":"niemann-werner","author":"Beate Niemann, Theresa Werner","title":"Revitalisation of the Urban Waterfront in North America, Europe and Australia","year":"2018","pages":"97–105","topic":"Waterfront","kern":"Waterfront-Projekte ähneln sich innerhalb einer Region, weil Geschichte, Recht und Wirtschaft ähnlich sind. Diese „Planning Leagues“ erklären, warum Nordamerika, Nordwesteuropa und Australien unterschiedlich bauen.","summary":["Häfen zogen seit der Mitte des 20. Jahrhunderts aus den Innenstädten weg: Container, größere Schiffe, veraltete Anlagen. Zurück blieben zentrale Brachen am Wasser. Die Autorinnen vergleichen ihre Umnutzung über „Planning Leagues“, also Regionen mit ähnlichen Bedingungen.","Nordamerika: junge Rasterstädte, Hafen als Verlängerung des Rasters mit kammartigen Piers, Stadt und Hafen eng verbunden. Umnutzung ab den 1960er Jahren als Teil der Stadterneuerung, mit Festival Marketplaces, Tourismus und starkem Einfluss privater Investoren. Heute mehr Mischung und öffentliche Promenaden, aber teures Wohnen.","Nordwesteuropa: gewachsene Städte, seit der Industrialisierung Trennung von Stadt und Hafen durch Zoll und Zäune. Umnutzung ab den 1980er Jahren, heute ganze gemischte Quartiere nach Masterplan und Wettbewerb, Rücksicht auf maritime Identität, Beteiligung und kommunale Entwicklungsgesellschaften, z. B. HafenCity Hamburg.","Australien: junge Küstenstädte, britisch geprägt, mit Hochhauszentrum und Vorstädten. Umnutzung ab den 1980er Jahren, angestoßen durch Großereignisse, zuerst mit Freizeit und Einkauf. Heute langfristige, regionale Strategien, die aber die Bundesstaaten und nicht die Städte steuern.","Gemeinsam ist allen: öffentlicher Raum am Wasser als Kern, Wandel von Monofunktion zu Mischung, Lernen aus Fehlern. Eine einheitliche Bewertung ist wegen der verschiedenen Bedingungen nicht möglich."],"thesen":["Waterfronts lassen sich nur aus ihrem politischen, wirtschaftlichen und kulturellen Kontext verstehen.","Innerhalb einer Planning League ähneln sich Ursachen, Prozesse und Ergebnisse.","In Nordamerika steuern Investoren, in Nordwesteuropa Kommunen, in Australien Bundesstaaten.","Zugänglicher öffentlicher Raum am Wasser ist weltweit die wichtigste Gemeinsamkeit.","Die Entwicklung geht überall von Monofunktion zu gemischten Quartieren.","Einen einheitlichen Maßstab zur Bewertung gibt es nicht."],"begriffe":[["Planning League","Gruppe von Städten mit gemeinsamer Herkunft und ähnlichen politischen, wirtschaftlichen, sozialen und rechtlichen Bedingungen."],["Fingerpiers","Kammartig senkrecht zum Ufer angeordnete Anlegestege historischer Häfen."],["Festival Marketplace","Tourismus- und Einkaufsort am Wasser, in den USA typisch für die erste Phase, z. B. Baltimore Inner Harbor."]],"path":"staedtebau2"},
 {"id":"lampugnani","author":"Vittorio Magnago Lampugnani","title":"Die Modernität des Dauerhaften","year":"1996","pages":"107–115","topic":"Haltung zum Entwurf","kern":"Entwerfen ist Handwerk, keine Jagd nach Neuem. Gute Architektur entsteht aus Tradition, behutsamer Erneuerung, Einfachheit und Genauigkeit. Gerade das Dauerhafte ist modern.","summary":["Lampugnani lässt den Streit, ob Entwerfen Kunst oder Wissenschaft sei, hinter sich und nennt es ein Handwerk: ein System praktischer Regeln, das viele Generationen entwickelt haben. Solche Regeln machen Städte, Häuser und Dinge verständlich und vertraut. Sie lassen sich lehren und diskutieren, die Erfindung nicht.","Stil war früher nie das Ziel eines Entwurfs, sondern stellte sich ein. Erst im 19. Jahrhundert wurde er zur Verkleidung. Auch die Avantgarden tauschten nur ein Kostüm gegen ein anderes: Häuser wie Dampfer, Wohnungen wie Labore.","Neuheit als Wert ist eine Erfindung der Romantik. Lampugnani fordert stattdessen behutsame Innovation, also kleine Verbesserungen auf einem festen Fundament. Das ist kein Schritt zurück, die Moderne gehört selbst zur Tradition.","Er unterscheidet dumme und intelligente Banalität. Die dumme übernimmt gedankenlos Formen. Die intelligente ist das Ergebnis langer Arbeit und wirkt am Ende selbstverständlich.","Einfachheit ist nicht Abstraktion. Die radikale Moderne machte aus Entwürfen Bilder und Skulpturen, dabei bleibt ein Dach ein Dach und ein Fenster ein Fenster. Je reduzierter ein Entwurf, desto genauer muss er sein. Ziel ist der Inbegriff einer Sache: wenige starke Ideen, wie bei der chinesischen Krabbenzeichnung, die nach zehn Jahren Vorbereitung in einem Zug entsteht."],"thesen":["Der Entwurf ist ein Handwerk mit überlieferten, lehrbaren Regeln.","Stil ist das Ergebnis guter Arbeit, nicht ihr Ziel.","Neuheit ist kein Wert an sich. Behutsame Innovation ist besser als Umsturz.","Intelligente Banalität ist hart erarbeitete Selbstverständlichkeit.","Einfachheit heißt verdichten, nicht abstrahieren.","Genauigkeit ist eine ästhetische und eine ethische Pflicht.","In einer schnellen Zeit soll der Entwurf Widerstand leisten und Verlässlichkeit bieten."],"begriffe":[["Entwurf als Handwerk","Tätigkeit auf der Grundlage technischer, funktionaler und kultureller Regeln, die kollektiv gewachsen sind."],["Intelligente Banalität","Einfachheit, hinter der gründliche Arbeit steckt und die sich erst beim zweiten Blick zeigt."],["Inbegriff","Verdichtung einer Aufgabe auf ihr Wesen: wenige, klare, richtige Ideen."]],"path":"staedtebau2"},
 {"id":"koolhaas-urbanismus","author":"Rem Koolhaas","title":"Was ist eigentlich aus dem Urbanismus geworden?","year":"1995 (dt. 1996)","pages":"117–120","topic":"Städtebau heute","kern":"Die Urbanisierung siegt weltweit, während der Städtebau als Disziplin verschwindet. Ein neuer Urbanismus soll nicht mehr ordnen, sondern Möglichkeiten eröffnen und das Bestehende annehmen.","summary":["Koolhaas beschreibt ein Paradox: Gerade als sich die städtische Lebensweise überall durchsetzt, verschwindet der Urbanismus als Beruf. Städte wie Lagos, Istanbul oder in China wachsen in einem Tempo, dem die Planung nicht gewachsen ist.","Das Versprechen der Moderne, Quantität durch Abstraktion und Wiederholung in Qualität zu verwandeln, ist gescheitert. Trotzdem ist die Stadt vital und entwickelt sich weiter, unabhängig von allen Prognosen.","„Die“ Stadt gibt es nicht mehr. Wer an ihrem alten Bild festhält, landet in Nostalgie. Schuld gibt er auch der eigenen 68er-Generation: Sie entdeckte die historische Stadt neu und machte gleichzeitig alle lächerlich, die Flughäfen, Trabantenstädte und Infrastruktur planten.","Übrig bleibt nur Architektur. Sie legt fest und grenzt aus und verbraucht damit Möglichkeiten, die nur der Städtebau schaffen kann.","Ein neuer Urbanismus inszeniert Unsicherheit, bereitet Felder für Prozesse vor, arbeitet mit Infrastruktur, sucht Hybride und erweitert Begriffe. Er ist weniger Beruf als Denkweise: Planer sind nicht Herren der Stadt, sondern ihre Unterstützer."],"thesen":["Der Urbanismus ist verschwunden, als die Urbanisierung triumphierte.","Die Moderne hat ihr Versprechen, Masse in Qualität zu verwandeln, nicht eingelöst.","Festhalten am alten Stadtbild führt in Nostalgie und Bedeutungslosigkeit.","Architektur schließt Möglichkeiten aus, Urbanismus soll sie eröffnen.","Neuer Urbanismus gestaltet Infrastruktur und Prozesse statt endgültiger Formen.","Planer sollen das Bestehende annehmen und bescheidener werden."],"begriffe":[["Urbanismus","Hier: Städtebau als Disziplin, die Entwicklung und Möglichkeiten der Stadt strukturiert."],["Möglichkeitsfeld","Vorbereiteter Raum für Prozesse, deren endgültige Form offen bleibt."],["Hybrid","Unerwartete Mischform aus Nutzungen oder Räumen, die sich nicht eindeutig zuordnen lässt."]],"path":"staedtebau2"},
 {"id":"koolhaas-generic","author":"Rem Koolhaas","title":"Stadt ohne Eigenschaften (The Generic City)","year":"1995 (dt. 1996)","pages":"121–132","topic":"Städtebau heute","kern":"Überall entstehen gleichförmige Städte ohne Zentrum, Geschichte und Identität. Koolhaas beschreibt sie nicht nur als Verlust, sondern fragt provokant, ob sie auch befreien.","summary":["Koolhaas fragt: Ist die moderne Stadt wie der Flughafen, überall gleich? Und wäre das schlimm? Identität entsteht aus Geschichte, Substanz und Kontext, doch bei wachsender Weltbevölkerung reicht die Vergangenheit nicht für alle. Je stärker die Identität, desto enger wird sie, bis hin zur Karikatur ihrer selbst.","Identität fixiert auf ein Zentrum. Dieses soll zugleich ältester und modernster Teil der Stadt sein und wird deshalb ständig umgebaut. Die Peripherie erscheint daneben als minderwertig, obwohl dort die meisten leben.","Die eigenschaftslose Stadt hat sich vom Zentrum und vom Zwang zur Identität befreit. Sie wächst einfach weiter oder wird ersetzt, statt Schichten zu bilden. Sie ist weltweit verbreitet, besonders in Asien.","Merkmale: Flughafen als prägender Ort, Straße nur für Autos, ruhige statt geschäftige Stimmung, einzeln stehende Hochhäuser, Atrien, Shopping als Hauptaktivität, Hotels als typischer Bau. Ein kleines Altstadtviertel dient als Kulisse für den Tourismus.","Planung findet statt, bleibt aber wirkungslos, und trotzdem funktioniert die Stadt. Der Text endet mit dem Bild eines rückwärts laufenden Films, in dem sich der Marktplatz leert: Die Geschichte der alten Stadt ist vorbei. Der Ton ist ironisch, das Urteil bleibt offen."],"thesen":["Städte gleichen sich weltweit an. Das ist kein Unfall, sondern ein Trend mit eigener Logik.","Identität ist auch eine Zwangsjacke. Sie bindet an Geschichte und Zentrum.","Die Fixierung auf das Zentrum entwertet die Peripherie, in der die Mehrheit lebt.","Die eigenschaftslose Stadt wächst und ersetzt sich, statt Schichten aufzubauen.","Geschichte wird zur Dienstleistung für den Tourismus.","Klassische Planung verliert ihre Wirkung, die Stadt funktioniert trotzdem."],"begriffe":[["Generic City (eigenschaftslose Stadt)","Gleichförmige, austauschbare Stadt ohne prägendes Zentrum, Geschichte und Identität."],["Tabula rasa","Unbeschriebene Fläche: Neubau, wo nichts war oder alles beseitigt wurde."],["Lippenbekenntnis-Viertel","Koolhaas’ Spottname für das restaurierte Altstadtviertel, das Vergangenheit für Touristen inszeniert."],["Atrium","Großer Innenhof der Hochhausstadt, leerer Raum, der Stadtraum im Inneren ersetzt."]],"path":"staedtebau2"},
 {"id":"koolhaas-interview","author":"Rem Koolhaas","title":"Interview (Die Entfaltung der Architektur)","year":"1993","pages":"133–139","topic":"Städtebau heute","kern":"Europa wird durch Schnellbahnen, Tunnel und Netze neu geordnet. Nähe misst sich in Minuten, nicht in Kilometern. Planer können Prozesse nur noch umlenken, nicht mehr bestimmen.","summary":["Europa erlebt eine zweite Modernisierung. Die alte Bindung von Geografie und Verkehr löst sich durch Autobahnen, Tunnel, Hochgeschwindigkeitszüge und Medien auf. Besonders intensiv ist das im Entwicklungsband von London bis Norditalien.","Beispiel ist Lille. Durch Ärmelkanaltunnel und TGV wird die Industriestadt plötzlich zum Knoten zwischen London, Paris und Brüssel. Mitte ist nicht mehr geometrisch, sondern wird in Zeit gemessen.","Die Macht der Planer schwindet aus drei Gründen: eine intellektuelle Schwäche (die Wiederentdeckung der historischen Stadt wird fälschlich zum Rezept für die Zukunft), eine politische Schwäche (kein Geld, wenig Mut) und Developer als ortloses, wanderndes Kapital.","Euralille entstand als öffentlich-private Partnerschaft: Die Stadt bringt Boden ein, Private das Geld, ein geschickter Vermittler und enormer Zeitdruck halten alles zusammen.","Kontextualismus hält er bei sehr großen Programmen für eine Illusion. Als Haltung empfiehlt er, das Urteil möglichst lange aufzuschieben. Seine Entwürfe beginnen mit Sprache: Bei der Nationalbibliothek in Paris (Wettbewerb 1989) sind die öffentlichen Räume Leerräume, die aus einer Masse von Büchern ausgehöhlt sind."],"thesen":["Infrastruktur ordnet Europa neu. Erreichbarkeit ist wichtiger als Entfernung.","Das Zentrum ist keine geometrische Mitte mehr, sondern eine Frage der Zeit.","Prozesse lassen sich nur regulieren und umlenken, nicht verfügen.","Planer müssen ehrlich klären, worüber sie noch Macht haben.","Sehr große Programme lassen sich nicht in den historischen Kontext einfügen.","Ein starkes, in Worte gefasstes Konzept befreit den Entwurf."],"begriffe":[["Euralille","Neues Bahnhofs-, Büro- und Einkaufsquartier in Lille am TGV-Knoten, Masterplan OMA (ab 1988/89)."],["Blaue Banane","Dicht verstädtertes und wirtschaftsstarkes Band in Europa von England bis Norditalien."],["Kontextualismus","Haltung, nach der sich ein Neubau aus Maßstab, Form und Geschichte des Umfelds ableitet."]],"path":"staedtebau2"},
 {"id":"rieniets","author":"Tim Rieniets","title":"Begegnungsräume. Öffentlich genutzte Räume als das Verbindende in der Stadt","year":"2014","pages":"141–148","topic":"Öffentlicher Raum","kern":"Entscheidend ist nicht, ob ein Raum rechtlich öffentlich ist oder so aussieht, sondern ob er Menschen und Dinge in Beziehung bringt. Rieniets spricht deshalb vom „öffentlich genutzten Raum“ und beschreibt vier Formen von Öffentlichkeit.","summary":["Stadt ist mehr als Dichte. Sie entsteht aus den Beziehungen zwischen ihren Teilen. Der öffentliche Raum stellt diese her, geplant oder zufällig. Damit wird er zur Ressource, aus der gegenseitiger Nutzen und ein gemeinsames gesellschaftliches Bewusstsein entstehen.","Zwei übliche Definitionen reichen nicht mehr. Die historisch-typologische denkt an Agora, Marktplatz und Boulevard. Die rechtliche fragt nach öffentlichem Eigentum und Grundrechten. Früher fielen beide zusammen, durch Privatisierung und neue Räume wie Bahnhöfe, Malls und Flughäfen lösen sie sich voneinander.","Er schlägt daher den Begriff „öffentlich genutzter Raum“ vor, unabhängig von Geschichte, Aussehen und Rechtsstatus, und unterscheidet vier Öffentlichkeiten.","Begegnungsöffentlichkeit braucht Dichte, Vielfalt, Erreichbarkeit und Zugänglichkeit. Verbindungsöffentlichkeit entsteht durch Bewegung und hängt vom Straßennetz ab. Teilöffentlichkeiten sind Räume einzelner Gruppen. Ungleichzeitige Öffentlichkeit entsteht, wenn Gruppen denselben Raum zu verschiedenen Zeiten nutzen und Spuren hinterlassen.","Folgerung: Man entwirft nicht den einen Platz für alle, sondern ein Netz vieler zugänglicher Räume. Das ist Teil jeder städtebaulichen Aufgabe."],"thesen":["Der öffentliche Raum ist das Verbindende und macht die Stadt zur Ressource.","Historische und rechtliche Definition des öffentlichen Raums decken sich nicht mehr.","Es kommt auf die Nutzung an, nicht auf Eigentum oder Bild.","Öffentlichkeit entsteht durch Begegnung, Bewegung, Gruppen und Zeit.","Ein engmaschiges Straßenraster fördert Begegnung, Sackgassen verhindern sie.","Ziel ist ein Netz unterschiedlicher Räume, nicht der eine Raum für alle."],"begriffe":[["Öffentlich genutzter Raum","Stadtraum, der verbindet, was sonst getrennt und unbekannt ist, egal wem er gehört."],["Shared Space","Straßenraum ohne getrennte Spuren, Schilder und Markierungen, in dem sich alle verständigen müssen."],["Teilöffentlichkeit","Öffentlichkeit einer bestimmten Gruppe mit vertrauten Regeln."]],"path":"staedtebau2"},
 {"id":"auge","author":"Marc Augé","title":"Orte und Nicht-Orte in der Stadt","year":"2000","pages":"149–154","topic":"Öffentlicher Raum","kern":"Ein Ort zeigt Identität, Beziehung und Geschichte. Ein Nicht-Ort tut das nicht. Beide sind keine festen Kategorien: Derselbe Raum kann je nach Nutzung das eine oder das andere sein.","summary":["Der Anthropologe Marc Augé definiert Orte als Räume, an denen sich Identität, soziale Beziehungen und Geschichte ablesen lassen. Dazu gehören gemeinsame Codes, die man ohne viele Worte versteht.","Nicht-Orte sind Räume des Verkehrs, der Kommunikation und des Konsums: Flughafen, Autobahn, Supermarkt, Bildschirm. Menschen nutzen sie meist allein und schweigend, gelenkt durch Gebrauchsanweisungen. Sie gehören zur „Hypermoderne“ mit beschleunigter Geschichte, schrumpfender Welt und individualisierten Lebenswegen.","Der Gegensatz ist relativ. Der Eingang eines Einkaufszentrums kann für Jugendliche ein Treffpunkt sein, der Flughafen ist für Beschäftigte ein Ort. Es geht auch nicht um gut und böse, denn zu viel soziale Bedeutung wäre ebenso unerträglich wie zu viel Freiheit.","Die Stadt ist Ort, weil sie Gedächtnis und Begegnung vereint. Durch die weltweite Verstädterung verschwimmen aber Grenzen. In den Vorstädten beobachtet Augé eine Überbindung an enge Territorien, während die Kernstadt nur noch als Bild erscheint.","Die Stadt wird zur Fiktion: bewachte Wohninseln, Freizeitparks, Disney am Times Square. Realität ahmt Fiktion nach. Dagegen hilft nur Politik, die Vorstädte wieder anbindet und Bedingungen für soziale Beziehungen schafft."],"thesen":["Orte sind durch Identität, Beziehung und Geschichte bestimmt.","Nicht-Orte des Verkehrs, Konsums und der Kommunikation prägen die Hypermoderne.","Ort und Nicht-Ort sind relativ und hängen von Nutzung und Blickwinkel ab.","Die Stadt lebt von Gedächtnis und der Möglichkeit zur Begegnung.","Die Stadt droht zur Fiktion zu werden, wenn Realität nur noch Bilder nachahmt.","Vorstädte brauchen Anbindung und Zuwendung statt weiterer Nicht-Orte."],"begriffe":[["Ort (anthropologischer Ort)","Raum, in dem Identität, Beziehung und Geschichte ablesbar sind."],["Nicht-Ort","Raum, in dem weder Identität noch Beziehung noch Geschichte ablesbar sind."],["Hypermoderne","Gegenwart im Übermaß: beschleunigte Geschichte, geschrumpfter Raum, Individualisierung."],["Blase der Immanenz","In sich geschlossene Welt wie Freizeitpark, Hotelkette oder bewachte Wohnanlage."]],"path":"staedtebau2"},
 {"id":"sennett","author":"Richard Sennett","title":"Verfall und Ende des öffentlichen Lebens","year":"1977 (dt. 1986)","pages":"155–157","topic":"Öffentlicher Raum","kern":"Stadt ist der Ort, an dem sich Fremde begegnen. Wie im Theater müssen sie mit ihrem Auftritt glaubwürdig wirken. Gemeinsame Regeln dafür schaffen öffentliches Leben, der Rückzug ins Private zerstört es.","summary":["Sennett geht von einer sehr allgemeinen Definition aus: Stadt ist eine Siedlungsform, die Begegnungen zwischen Fremden wahrscheinlich macht. Voraussetzungen sind eine große, vielfältige Bevölkerung, Dichte und Austausch wie auf einem Markt.","Fremde wissen nichts über die Vorgeschichte des anderen. Glaubwürdig ist man nur durch den Auftritt selbst: Sprache, Gestik, Kleidung. Das ist dieselbe Aufgabe wie die eines Schauspielers auf der Bühne.","Zwischen Bühne und Straße bestehen vier Zusammenhänge: das gemeinsame Problem des Publikums, gemeinsame Regeln der Glaubwürdigkeit, die daraus entstehende „öffentliche Geografie“ und der Ausdruck als Darstellung von Gefühlen statt als bloßes Zeigen des Inneren.","Welche Regeln gelten, ist je nach Gesellschaft verschieden. Im Paris des 18. Jahrhunderts war der Körper ein Träger für Kleidung, auf der Straße wie auf der Bühne. Zu Hause kleidete man sich zwanglos.","Öffentliches Leben erweitert die Vorstellungskraft, weil man sich auf Unbekanntes einlässt. Wird Rollenspiel als unecht abgelehnt und zählt nur noch Intimität, verarmt diese Fähigkeit."],"thesen":["Stadt macht die Begegnung von Fremden wahrscheinlich.","Städter und Schauspieler haben dieselbe Aufgabe: Sie müssen vor Fremden glaubwürdig auftreten.","Gemeinsame Regeln des Auftretens schaffen eine öffentliche Geografie.","Öffentlichkeit braucht Rolle und Distanz, nicht Intimität.","Der Rückzug ins Private schwächt die gesellschaftliche Vorstellungskraft."],"begriffe":[["Theatrum mundi","Alte Vorstellung von der Welt als Theater, in dem jeder eine Rolle spielt."],["Öffentliche Geografie","Bereich außerhalb von Familie und Freunden, in dem gemeinsame Regeln den Umgang mit Fremden ermöglichen."],["Tyrannei der Intimität","Sennetts Formel (Untertitel des Buchs) dafür, dass persönliche Nähe zum Maßstab für alles wird."]],"path":"staedtebau2"},
 {"id":"laepple-staedte","author":"Dieter Läpple","title":"Das Jahrhundert der Städte und die Diversität städtischer Entwicklungsmuster","year":"2011","pages":"159–172","topic":"Globale Stadtentwicklung","kern":"Die Welt wird städtisch, aber nicht überall gleich. Wachstum und Schrumpfung, Reichtum und Armut stehen nebeneinander. Es gibt deshalb kein einheitliches Modell der Stadtentwicklung.","summary":["Anfang des 19. Jahrhunderts lebten weniger als drei Prozent der Menschen in Städten, hundert Jahre später rund zehn Prozent, heute ist es die Mehrheit. Darin steckt ein Widerspruch: Die Stadt setzt sich gegen das Land durch, und zugleich löst sich der klare Begriff von Stadt auf.","Die Entwicklung ist gespalten. Im globalen Süden wächst die Stadtbevölkerung nach den Prognosen im Text von 2,3 Milliarden (2005) auf 5,3 Milliarden (2050). Im Norden schrumpften dagegen rund 40 Prozent der Städte. Das meiste Wachstum findet nicht in den Megastädten statt, sondern in kleineren und mittleren Städten unter 500.000 Einwohnern.","Eine bekannte Formel lautet: Im Süden treibt die Armut die Verstädterung an, im Norden hat der Reichtum die Stadt aufgelöst, nämlich durch Suburbanisierung. Läpple hält das für zu einfach.","Die Globalisierung macht die Welt zugleich flach und spitz. Routinearbeit verteilt sich weltweit, hochwertige Arbeit konzentriert sich an wenigen Orten. Gerade weil vieles überall verfügbar ist, werden besondere Orte und persönliche Kontakte wichtiger.","Rund eine Milliarde Menschen lebt in informellen Siedlungen. Sie sind nicht nur Orte der Verzweiflung. Dharavi in Mumbai hat Tausende Kleinbetriebe und eine große Recyclingwirtschaft. China steht für das Gegenstück, die Verstädterung im Zeitraffer: Shenzhen wuchs in wenigen Jahrzehnten von etwa 30.000 auf rund 9 Millionen Einwohner.","Im Norden erlebt die Stadt eine Renaissance. Gründe sind die Wissensökonomie, der städtische Arbeitsmarkt, Haushalte mit zwei Berufstätigen und kurze Wege. Die Kehrseite sind Gentrifizierung und Verdrängung. Eine gute Stadt ist für Läpple eine gemischte Stadt, die Verschiedenes gleichzeitig zulässt und Zufälle und Chancen ermöglicht."],"thesen":["Verstädterung ist weltweit, verläuft aber nach sehr unterschiedlichen Mustern.","Die Stadt siegt über das Land und verliert dabei ihre klare Kontur.","Nicht die Megastädte wachsen am schnellsten, sondern die mittleren und kleineren Städte.","Globalisierung zerstreut Routinearbeit und konzentriert hochwertige Arbeit.","Informelle Siedlungen sind auch Orte der Hoffnung und der Wirtschaft.","Die Rückkehr in die Stadt hat eine Kehrseite: Gentrifizierung und Verdrängung.","Wachstum und Schrumpfung finden gleichzeitig statt.","Die gute Stadt ist vielfältig und bleibt ein Möglichkeitsraum."],"begriffe":[["Global City","Von Saskia Sassen geprägter Begriff für Städte, in denen die Steuerung der Weltwirtschaft gebündelt ist, z. B. New York, London, Tokio."],["Standortparadox","Nach Michael Porter: Je globaler die Wirtschaft, desto wichtiger werden lokale Vorteile wie Wissen, Netzwerke und Nähe."],["Intermediäre Stadt","Stadt mittlerer Größe zwischen Dorf und Metropole, im Text unter 500.000 Einwohnern."],["Gentrifizierung","Aufwertung eines Quartiers, bei der ärmere Bewohner durch wohlhabendere verdrängt werden."],["Amalgame Stadt","Bild für eine Stadt, in der sich viele Nutzungen, Gruppen und Zeiten vermischen."]],"path":"staedtebau2"},
 {"id":"laepple-produktion","author":"Dieter Läpple","title":"Produktion zurück in die Stadt. Ein Plädoyer","year":"2016","pages":"173–181","topic":"Produktive Stadt","kern":"Wer nur Wohnungen baut, baut keine Stadt. Neue, leise und kleinteilige Produktion kann in die Stadt zurückkehren und bringt Arbeit, Mischung und Integration.","summary":["Der Wohnungsmangel führt zu einer Politik, die nur noch Wohnungen zählt. Läpple warnt vor neuen reinen Wohnsiedlungen und damit vor den Fehlern der Vergangenheit. Er fordert „Wohnen und mehr“, zum Beispiel Erdgeschosse, die sich für Gewerbe und Gemeinschaft eignen.","Der Arbeitsmarkt schließt sich nach unten: Einfache Arbeitsplätze verschwinden. Weil Integration vor allem über Arbeit gelingt, braucht die Stadt auch Arbeit für Menschen ohne hohe Abschlüsse.","Die postindustrielle Stadt hält er für einen Mythos. Dienstleistung ersetzt Industrie nicht, beide sind aufeinander angewiesen. Wo die Produktion ganz verschwindet, gehen auch Wissen und Dienstleistungen verloren. Die USA nennt er als Warnung.","Drei Wege führen zurück. Erstens stadtverträgliche Industrie: digital gesteuert, leise, sauber und gestapelt. Zweitens lokale Ökonomien wie Handwerk, Reparatur und migrantische Betriebe, die bezahlbare Räume brauchen. Beispiel ist der Weltgewerbehof der IBA Hamburg in Wilhelmsburg. Drittens Urban Manufacturing: kleine Manufakturen, Maker und FabLabs.","Das Planungsrecht trennt noch Nutzungen, die sich heute vertragen. Läpple plädiert dafür, das Entweder-oder durch ein Sowohl-als-auch zu ersetzen."],"thesen":["Reiner Wohnungsbau schafft Siedlungen, aber keine Stadt.","Funktionstrennung passt nicht mehr zu heutiger, verträglicher Produktion.","Integration braucht Arbeit, auch einfache Arbeit in der Nähe.","Die postindustrielle Stadt ist ein Mythos, Industrie und Dienstleistung gehören zusammen.","Neue Technik macht Produktion stadtverträglich und stapelbar.","Lokale Betriebe brauchen bezahlbare Räume und Unterstützung vor Ort.","Leitbild ist das Sowohl-als-auch von Wohnen und Arbeiten."],"begriffe":[["Produktive Stadt","Stadt, in der Handwerk und Industrie wieder mitten zwischen Wohnen, Kultur und Handel Platz haben."],["Urban Manufacturing","Kleinteilige, oft handwerkliche oder digitale Fertigung in der Stadt, nah an Kunden und Kreativen."],["FabLab","Offene Werkstatt mit digitalen Maschinen wie 3-D-Drucker und Lasercutter."],["Trennungsgrundsatz","Planungsregel, nach der störende und empfindliche Nutzungen räumlich getrennt werden."]],"path":"staedtebau2"},
 {"id":"wolfrum","author":"Sophie Wolfrum","title":"Post-Oil City. Das Kapsel-Denken überwinden","year":"2011","pages":"183–187","topic":"Nachhaltige Stadt","kern":"Eine Stadt ist keine abgeschlossene Kapsel. Wer eine Stadt „emissionsfrei“ nennt, muss sagen, wo die Systemgrenze liegt. Nachhaltigkeit braucht keine Rezepte, sondern sorgfältige Arbeit am Bestand und am Ort.","summary":["Wolfrum zeigt, wie sich die Leitbilder ablösten: die gesunde Stadt mit Licht, Luft und Hygiene Ende des 19. Jahrhunderts, die Stadtökologie der 1970er und 80er Jahre, die nachhaltige Stadt seit dem Brundtland-Bericht 1987 und zuletzt die postfossile Stadt.","Der Begriff Nachhaltigkeit wird so breit benutzt, dass er beliebig zu werden droht. Wolfrum will ihn enger fassen und auf den dauerhaften Stoffwechsel zwischen Gesellschaft und Umwelt beziehen.","An Masdar City bei Abu Dhabi, geplant von Foster, prüft sie das Versprechen der CO₂-freien Stadt. Es geht nur auf, wenn man die Grenze sehr eng zieht: Flughafen, Parkhäuser am Rand, Pendler und Bauarbeiter bleiben außen vor. Als Experiment, das auch traditionelles klimagerechtes Bauen aufgreift, ist Masdar trotzdem lohnend.","Städte waren nie aus sich heraus nachhaltig, sie lebten immer von ihrem Hinterland. Entscheidend ist deshalb der größere Zusammenhang: Region, Mobilität, Lebensstil. Vom Erdöl abhängig sind auch ganze Siedlungsmuster, etwa die Ferienküsten am Mittelmeer.","Vieles, was heute nachhaltig heißt, repariert die Stadt der Moderne: Dichte, Mischung, kurze Wege, Netze und kleine Kreisläufe. Die Vorstellung einer Kapsel, wie bei Buckminster Fullers Kuppel über Manhattan oder der Walking City von Archigram, führt in die Irre. Die Stadt ist ein offenes, mit der Umwelt verflochtenes System."],"thesen":["Die Stadt ist ein offenes System, keine Kapsel.","Ob eine Stadt CO₂-frei ist, hängt davon ab, wo man die Systemgrenze zieht.","Städte waren nie allein nachhaltig, sie brauchen ihr Hinterland.","Der Begriff Nachhaltigkeit muss enger gefasst werden, sonst wird er beliebig.","Technik wie das Elektroauto reicht nicht, auch Siedlungs- und Lebensmuster müssen sich ändern.","Nachhaltiger Städtebau ist vor allem Reparatur der funktionsgetrennten Moderne.","Es gibt keine Patentrezepte, gefragt ist Sorgfalt für den einzelnen Ort."],"begriffe":[["Post-Oil City","Stadt nach dem Erdölzeitalter, deren Energie, Verkehr und Form nicht mehr von fossilen Brennstoffen abhängen."],["Systemgrenze","Festlegung, was bei einer Bilanz mitgezählt wird. Sie entscheidet über das Ergebnis."],["Kapsel-Denken","Vorstellung, eine Stadt lasse sich als geschlossenes, technisch geregeltes System von der Umwelt trennen."],["Hinterland","Umland und ferne Gebiete, aus denen eine Stadt Nahrung, Energie, Wasser und Arbeitskräfte bezieht."]],"path":"staedtebau2"},
 {"id":"leipzig-charta","author":"BMI (Hrsg.)","title":"Neue Leipzig-Charta. Die transformative Kraft der Städte für das Gemeinwohl","year":"2020","pages":"189–197","topic":"Nachhaltige Stadt","kern":"Europas Leitdokument für Stadtentwicklung: Städte sollen gerecht, grün und produktiv sein. Dafür planen sie integriert, beteiligen die Menschen und bleiben als Kommune handlungsfähig.","summary":["Die Neue Leipzig-Charta wurde 2020 von den für Stadtentwicklung zuständigen Ministerinnen und Ministern der EU beschlossen. Sie entwickelt die Leipzig-Charta von 2007 weiter und reagiert auf Klimawandel, Artenverlust, knappe Ressourcen, Migration, demografischen Wandel, Pandemien und Digitalisierung.","Sie arbeitet auf drei räumlichen Ebenen: im Quartier, in der gesamten Kommune und im funktional zusammenhängenden Raum, also der Stadt mit ihrem Umland.","Drei Dimensionen beschreiben das Ziel. Die gerechte Stadt bietet allen Zugang zu Wohnen, Bildung, Gesundheit und Versorgung. Die grüne Stadt schützt Klima, Natur und Ressourcen. Die produktive Stadt sichert eine vielfältige, auch kleinteilige Wirtschaft. Digitalisierung wirkt quer durch alle drei.","Fünf Prinzipien beschreiben den Weg: Gemeinwohlorientierung, integrierter Ansatz, Beteiligung und Koproduktion, Mehrebenen-Ansatz und ortsbezogener Ansatz.","Damit das gelingt, brauchen Kommunen passende Gesetze, Geld, Personal und Einfluss auf Infrastruktur und Daseinsvorsorge. Wichtig sind eine aktive Bodenpolitik und die eigene Gestaltung des digitalen Wandels. Angestrebt wird eine polyzentrische, kompakte Siedlungsstruktur mit Innenentwicklung, Mischung und bezahlbarem Wohnen."],"thesen":["Städte haben die Kraft, den Wandel zum Nutzen aller zu gestalten.","Eine gute Stadt ist gerecht, grün und produktiv zugleich.","Probleme lassen sich nur integriert lösen, also über Fachgrenzen hinweg.","Beteiligung heißt auch Koproduktion: Menschen gestalten mit, statt nur gefragt zu werden.","Planung muss Quartier, Stadt und Region zusammendenken.","Kommunen brauchen Recht, Geld, Personal und Zugriff auf Boden.","Digitalisierung ist Werkzeug und Gestaltungsaufgabe, kein Selbstzweck."],"begriffe":[["Gemeinwohl","Das, was der Allgemeinheit dient, im Unterschied zu Einzelinteressen."],["Integrierte Stadtentwicklung","Planung, die soziale, ökologische, wirtschaftliche und räumliche Fragen gemeinsam betrachtet und abwägt."],["Koproduktion","Bewohner, Vereine, Wirtschaft und Verwaltung entwickeln und tragen Projekte gemeinsam."],["Funktional zusammenhängender Raum","Stadt und Umland, die durch Pendeln, Versorgung oder Landschaft verbunden sind, auch über Gemeindegrenzen hinweg."],["Daseinsvorsorge","Grundversorgung mit Wasser, Energie, Verkehr, Bildung, Gesundheit und Ähnlichem."]],"path":"staedtebau2"},
 {"id":"vergleich","author":"Übergreifend","title":"Die Texte im Vergleich","year":"","pages":"alle","topic":"Überblick","kern":"Hier hängen die 26 Texte zusammen. Wer diese Vergleiche erklären kann, hat den Reader verstanden.","summary":["**Der rote Faden.** Die Industriestadt des 19. Jahrhunderts ist der Ausgangspunkt (Benevolo). Die Moderne antwortet mit Trennung, Licht und Luft. Fast alle späteren Texte fragen, wie man mit den Folgen umgeht: mit Brachen, Zwischenstadt, Malls, Verkehr und leeren öffentlichen Räumen.","**Streitfrage 1: Was ist Stadt heute?** Sieverts und Michaeli nehmen die verstreute Stadtlandschaft als Wirklichkeit an. Sonne hält am dichten, gemischten europäischen Stadtraum fest. Koolhaas beschreibt die Stadt ohne Eigenschaften ohne Bedauern.","**Streitfrage 2: Wie viel kann Planung festlegen?** Niemann und Schädler, Fingerhuth und Christiaanse setzen auf offene Prozesse und robuste Regeln. Lampugnani setzt auf Dauer und handwerkliche Regeln. Koolhaas will Möglichkeiten eröffnen statt endgültige Formen festlegen.","**Streitfrage 3: Was ist öffentlicher Raum?** Sennett beklagt den Verfall des öffentlichen Lebens. Augé beschreibt Nicht-Orte ohne Geschichte und Beziehung. Rieniets sucht Begegnung an alltäglichen, auch privaten Orten.","**Streitfrage 4: Wie dicht?** Maas nutzt Dichte als Entwurfswerkzeug. Roskamm zeigt, dass Dichte immer eine Konstruktion ist, die von der Bezugsfläche und vom Zeitgeist abhängt.","**Die Aufgabe heute.** Läpple, Wolfrum und die Neue Leipzig-Charta fordern die gemischte, produktive, gerechte und postfossile Stadt. Das ist die Gegenbewegung zur Funktionstrennung."],"thesen":["Die Kritik an der Funktionstrennung verbindet fast alle Texte.","Bestand gilt heute als Chance, nicht als Hindernis.","Planung wird als offener Prozess verstanden, braucht aber feste Regeln.","Dichte allein macht keine Urbanität, dazu gehören Mischung und öffentlicher Raum.","Stadt und Land lassen sich nicht mehr klar trennen."],"begriffe":[["Funktionstrennung","Räumliche Trennung von Wohnen, Arbeiten, Erholung und Verkehr, verbreitet durch die Charta von Athen."],["Europäische Stadt","Leitbild der dichten, gemischten Stadt mit klaren öffentlichen Räumen und erkennbarem Zentrum."],["Transformation","Umbau und Weiterentwicklung des Vorhandenen statt Neubau auf freier Fläche."]],"path":"staedtebau2"}
];
