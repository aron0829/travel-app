// Erzeugt app/src/geo.json für die Karte in der Reise-App: ganz Mittel- und Südamerika.
// Maßstab wie die frühere Ausschnittskarte (Bolivien bis Costa Rica), damit Zoomstufen,
// Routenbögen und Beschriftungen in der App gleich groß bleiben.
// Aufruf in karte/src:  npm install && node gen-app.mjs
import fs from 'fs';
import {feature} from 'topojson-client';
import {geoMercator, geoPath} from 'd3-geo';
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const fc = feature(topo, topo.objects.countries);
const mp = c => ({type: 'Feature', geometry: {type: 'MultiPoint', coordinates: c}});
// Maßstab aus dem alten Ausschnitt übernehmen
const ref = geoMercator().fitExtent([[10, 10], [990, 1240]], mp([[-88, 15], [-60, -25]]));
const proj = geoMercator().scale(ref.scale()).translate([0, 0]);
// Gesamtgebiet: Südmexiko/Karibik bis Kap Hoorn
const [[x0, y0], [x1, y1]] = geoPath(proj).bounds(mp([[-110, 24], [-33, -56.5]]));
const pad = 20;
proj.translate([pad - x0, pad - y0]);
const W = Math.round(x1 - x0 + 2 * pad), H = Math.round(y1 - y0 + 2 * pad);
proj.clipExtent([[-20, -20], [W + 20, H + 20]]);
const path = geoPath(proj).digits(1);
const keep = fc.features.filter(f => {
  const [[a, b], [c, d]] = geoPath(proj).bounds(f);
  return c > -200 && a < W + 200 && d > -200 && b < H + 200;
});
const countries = keep.map(f => ({n: f.properties.name, d: path(f)})).filter(c => c.d);
const stops = JSON.parse(fs.readFileSync('stops.json'));
for (const s of stops) { const [x, y] = proj([s.lon, s.lat]); s.x = +x.toFixed(1); s.y = +y.toFixed(1); }
const out = JSON.stringify({W, H, countries, stops});
fs.writeFileSync('../../app/src/geo.json', out);
console.log(W, H, countries.length, 'Länder', Math.round(out.length / 1024), 'KB');
