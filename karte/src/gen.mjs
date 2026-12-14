import fs from 'fs';
import {feature} from 'topojson-client';
import {geoMercator, geoPath} from 'd3-geo';
const topo=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const fc=feature(topo,topo.objects.countries);
const W=1000,H=1250;
const bbox={type:'Feature',geometry:{type:'MultiPoint',coordinates:[[-88,15],[-60,-25]]}};
const proj=geoMercator().fitExtent([[10,10],[W-10,H-10]],bbox).clipExtent([[-20,-20],[W+20,H+20]]);
const path=geoPath(proj).digits(1);
const keep=fc.features.filter(f=>{const [[x0,y0],[x1,y1]]=geoPath(proj).bounds(f);return x1>-200&&x0<W+200&&y1>-200&&y0<H+200;});
const countries=keep.map(f=>({n:f.properties.name,d:path(f)})).filter(c=>c.d);
const stops=JSON.parse(fs.readFileSync('stops.json'));
for(const s of stops){const [x,y]=proj([s.lon,s.lat]);s.x=+x.toFixed(1);s.y=+y.toFixed(1);}
fs.writeFileSync('geo.json',JSON.stringify({W,H,countries,stops}));
console.log(countries.map(c=>c.n).join(', '));
