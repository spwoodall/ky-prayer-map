import fs from 'node:fs';
import * as topo from 'topojson-client';
import * as d3 from 'd3-geo';
const [,, src, out] = process.argv;
const us = JSON.parse(fs.readFileSync(src, 'utf8'));
const geoms = us.objects.counties.geometries.filter(g => String(g.id).startsWith('21'));
const fc = topo.feature(us, { type: 'GeometryCollection', geometries: geoms });
const W = 1000, H = 440;
const proj = d3.geoConicConformal().parallels([37.08, 38.67]).rotate([85.75, 0]).fitExtent([[8, 8], [W - 8, H - 8]], fc);
const path = d3.geoPath(proj);
const round = s => s.replace(/(\d+\.\d{1})\d+/g, '$1');
const counties = fc.features.map(f => {
  const [cx, cy] = path.centroid(f);
  return { fips: f.id, name: f.properties.name, d: round(path(f)), cx: +cx.toFixed(1), cy: +cy.toFixed(1), area: +path.area(f).toFixed(0) };
}).sort((a, b) => a.name.localeCompare(b.name));
const state = round(path(topo.merge(us, geoms)));
fs.writeFileSync(out, JSON.stringify({ w: W, h: H, state, counties }));
console.log(counties.length, 'counties', fs.statSync(out).size, 'bytes');
