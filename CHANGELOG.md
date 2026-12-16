# Änderungen

## 1.7.0

- Notfallmodus unter Caesar, Vokabeln: 120 wichtige Basis- und Caesar-Wörter in drei Stufen, mit schnellen Achterrunden und Testlauf
- Behoben: Der Lernmodus zeigte bei neuen Wörtern sofort die Lösung. Jetzt überlegst du erst und deckst sie dann auf
- In den Caesar-Wortlisten ist das Deutsche anfangs verdeckt; antippen zeigt ein Wort, der Knopf alle

## 1.6.0

**Caesar-Bereich**
- Der Caesar-Tab ist jetzt in Texte, Vokabeln, Grammatik und Lernplan geteilt; in der Seitenleiste sind alle vier direkt anklickbar
- Texte: alle Kapitel nach Büchern, Text, Vokabeln und Grammatikaufgaben jeweils mit einem Klick
- Grammatik: Erklärseiten und Aufgaben nur zu Caesar, nach Zweck sortiert
- Der bisherige Lernplan ist unverändert unter „Lernplan“ zu finden

**Caesar-Vokabeln**
- Neuer Grundwortschatz: 647 häufige Wörter des Bellum Gallicum in 23 Themenpaketen, viele mit Merkhilfe
- Neuer Lernmodus: sechs Wörter ansehen, erkennen, schreiben; danach kommen sie als Karteikarten wieder
- Auch für den Wortschatz jedes Kapitels, dazu Suche und Wortlisten mit verdeckbarem Deutsch
- Vokabelrunden kehren zu dem Bereich zurück, aus dem sie gestartet wurden

## 1.5.0

**Neues Aussehen: das Heft**
- Karopapier mit rotem Rand, Königsblau wie Füllertinte, Rotstift und Textmarker statt Sternenhimmel
- Neues Logo: ein Papierschiff (navigium heißt Schiff)
- Lektionen sind ein Raster aus Kästchen: Der Textmarker füllt sie, je besser die Wörter sitzen, ausgewählte Lektionen kreist der Rotstift ein
- Karteikarten sehen aus wie echte Karteikarten mit Linien
- Caesar-Lernplan mit einer gezeichneten Karte der drei Teile Galliens aus 1,1
- Schriften: Bricolage Grotesque für die Oberfläche, Literata für Latein, Caveat für Handschrift
- Hell als Standard, dunkler Modus „Tinte“; umschaltbar unter Fortschritt → Darstellung
- Papierstruktur per WebGPU (Shaders, MIT), wird einmal gezeichnet und kostet danach keine Leistung

## 1.4.0

**Caesar-Lernplan**
- Caesar ist jetzt ein geführter Lernmodus mit fünf Ordnern: Start, Buch 1, Buch 4, Buch 6, Wiederholen und Klausur
- Jedes Kapitel hat dieselben Schritte: Vokabeln, Übersetzen, Grammatik, Partizipien, Interpretation, optional eine Probeklausur
- Fortschritt wird automatisch abgehakt, „Weiterlernen“ springt immer zum nächsten offenen Schritt
- Mit dem Datum der Klassenarbeit verteilt der Plan die offenen Schritte auf die verbleibenden Tage

**Gestaltung**
- Ruhiger WebGPU-Hintergrund und Caesars roter Feldherrnmantel im Kopf des Lernplans (Shaders, MIT)
- Ohne WebGPU bleibt die bisherige Darstellung

## 1.3.0

**Caesar, De bello Gallico** und neues Layout mit Seitenleiste

## 1.2.1

**Mobile Optimierungen**
- Layout-Überlauf auf sehr schmalen Smartphones behoben
- Größere Touch-Ziele für Navigation, Filter und Auswahlaktionen
- Schnellaktionen, Auswahlfelder und Lern-Dock passen sich kleinen Displays an
- Kompaktere Navigation im Querformat
- Dialoge und Wortkarten bleiben auch auf kurzen Displays scrollbar und bedienbar

## 1.2.0

**Grammatik-Erklärungen**
- 10 Erklärseiten mit Formentabellen, Fabel-Beispielen, Eselsbrücken, Schritt-für-Schritt-Anleitungen und typischen Fehlern
- Jedes Beispiel zeigt den Vers mit Markierung und Übersetzung und öffnet die Fabel
- Im Quiz führt „Regel nachlesen“ zur passenden Seite und wieder zurück zur Aufgabe

**Konjunktiv**
- Eigenes Übungsthema mit 36 Aufgaben: Bildung, Zeitenfolge, Irrealis, Konjunktiv im Hauptsatz
- Das bisherige Thema „Nebensätze & Konjunktiv“ heißt jetzt „Nebensätze“; der Lernstand wird automatisch übernommen

**Weitere Aufgaben**
- 6 zusätzliche Aufgaben zum Ablativus absolutus
- Aufgaben ohne Fabelvers sind möglich (allgemeine Regelfragen)

## 1.1.0

- Partizip-Training: 161 Aufgaben zu 55 von Hand geprüften Partizipstellen (PPP, PPA, PFA, PC, Abl. abs.)
- Klausur-Kandidaten werden nach Wortzahl, Lektion 26–30 und Partizip-Bilanz sortiert

## 1.0.0

Erste Fassung.

**Vokabeln**
- 1.032 Cursus-Vokabeln (Lektion 1–36) mit Stammformen und Bedeutungen
- SM-2-Wiederholungsalgorithmus, Auswahl nach Lektion, Fabel, Thema, Wortart
- Sternenkarte der Lektionen, Eintippmodus, Blitzrunde, Problemwörter

**Phaedrus**
- 18 Fabeln mit Übersetzung, Aufbau, Stilmitteln, Interpretationsfragen, Vokabeln
- Probeklausur mit Timer, Erwartungshorizont und Note
- Wissens-Check mit 15 Fragen zum Autor und zur Gattung
- 11 Fabeln als Klausur-Kandidaten markiert (50–70 Wörter, Vokabeln aus Lektion 26–30)

**Grammatik**
- 149 Aufgaben am Fabeltext, sieben Themengebiete, Erklärung zu jeder Antwort

**Werkzeuge**
- Skripte zum Zählen, Abgleichen und Prüfen der Fabeltexte
- Smoke-Test für Datenintegrität und einen Durchlauf im Browser
# 1.3.0

- Alle fünf Substantivdeklinationen mit Varianten, Adjektiven und Sonderformen.
- Alle regulären Konjugationsklassen: Indikativ und Konjunktiv, Aktiv/Passiv, Imperative, Infinitive, Partizipien und Verbalnomina; wichtige unregelmäßige Verben und Deponentien.
- Die Ameise und die Grille (Appendix 28) mit eigener Übersetzung, Vokabeln, Interpretation und Aufgaben.
- Passende Formenübungen pro neuer Grammatikseite; mobil horizontal scrollbar.
