# ZoomInArt

Ein tägliches Kunsträtsel (inspiriert von Wordle).
Jeden Tag bekommen alle dasselbe Kunstwerk aus einer Museums-API, zuerst ein stark herangezoomter Ausschnitt.
Man rät Epoche, Herkunftsland und Künstler; mit jedem Versuch zoomt das Bild weiter heraus.
Die Punkte richten sich danach, wie nah man zeitlich, geografisch und beim Künstler lag.
Danach zeigt eine kurze Infokarte das Kunstwerk und seinen historischen Kontext.

## Projekt starten
Da JavaScript ES-Module (`type="module"`) genutzt werden, muss das Projekt über einen lokalen Webserver gestartet werden (nicht direkt per Doppelklick / `file://`):
- VS Code: Extension *Live Server* nutzen → Rechtsklick auf `index.html` → *Open with Live Server*
- Alternativ per Terminal: Im Projektordner `python -m http.server 8000` ausführen und `http://localhost:8000` im Browser öffnen.

## Struktur & aktueller Stand
- index.html: Startseite mit Modus-Auswahl (Classic / Casual) und Navigation zur Galerie
- pages/game.html: Spielansicht mit Zoom-Stufen, Eingabeformular, Leaderboard und Auflösungsbox
- pages/gallery.html: Übersicht bisher gespielter Kunstwerke inkl. Sortierauswahl
- css/ & js/: Getrennte Styles für Menü, Spiel (zoom.js, scoring.js, game.js), Galerie und API

In Bearbeitung: 
- Anbindung der Metropolitan Museum of Art API, 
- Punkteberechnung nach zeitlicher/geografischer Nähe
- Speichern via localStorage
- Design

## Team

Kelvin, Max, Tahar, Zaid
