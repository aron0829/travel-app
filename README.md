# Reise-App Südamerika 2027

- `app/reise-app.html`: die Handy-App (eine Datei, läuft offline im Browser). Notizen werden im Browser gespeichert.
- `app/src/`: Quellen der App. `trip.json` enthält alle Tage, `script.js` und `tpl2.html` die Oberfläche, `img.json` die Ortsfotos (Wikimedia Commons, Quellen in `imgsrc.json`). `python app/src/build.py` baut `reise-app.html` neu (nur Python 3).
- `app/src/geo.json`: Kartendaten der App (ganz Mittel- und Südamerika), erzeugt mit `node gen-app.mjs` in `karte/src` (vorher `npm install`).
- Profil (Name, Reisen, Einstellungen) und Notizen liegen vorerst nur im Browser (`localStorage`, Schlüssel `profile` und `note-*`).
- `karte/routenkarte.html`: die Routenkarte. `karte/src/` enthält die Quellen (`gen.mjs` braucht Node und d3-geo/topojson).
- `tabelle/Reiseplan_Suedamerika_2027.xlsx`: der Tag-für-Tag-Plan mit Kosten (März, April, Mai, Übersicht).
- Online-Versionen: App https://claude.ai/artifact/UHWs85NPz4Dh71tAnbJsB9 · Tabelle https://claude.ai/artifact/DLKqqGXcswx3FRZJdxC6Vj · Karte https://claude.ai/artifact/2zzGhtLxKNMoMQknuEgGAZ

## Online

- App: https://travel.mercao.de
- Karte: https://travel.mercao.de/karte/

Jeder Push auf `main` baut die Seite über GitHub Actions (`.github/workflows/deploy.yml`) und veröffentlicht sie auf GitHub Pages. Zusätzliche statische Dateien (z. B. `CNAME`) liegen in `web/`.
