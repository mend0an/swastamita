#!/usr/bin/env node
// Mengubah hasil Overpass (out tags geom) menjadi JSON ringkas untuk scene 3D.
// Pakai: node osm-to-scene.mjs masukan.json keluaran.json --center lat,lon --radius 400
//        node osm-to-scene.mjs --query --center lat,lon --radius 400   (mencetak kueri Overpass)
// Satuan meter. X ke timur, Z ke selatan, titik nol di --center.
import fs from 'node:fs';
const a = process.argv.slice(2), opt = n => { const i = a.indexOf('--' + n); return i < 0 ? undefined : a[i + 1]; };
const pos = a.filter((v, i) => !v.startsWith('--') && !(a[i - 1] ?? '').match(/^--(center|radius)$/));
const [LAT, LON] = (opt('center') ?? '').split(',').map(Number), R = Number(opt('radius') ?? 400);
if (!Number.isFinite(LAT) || !Number.isFinite(LON) || !(R > 0)) { console.error('Butuh --center lat,lon dan --radius meter'); process.exit(1); }
const MLAT = 110580, MLON = 111320 * Math.cos(LAT * Math.PI / 180);
if (a.includes('--query')) {
  const b = [LAT - R / MLAT, LON - R / MLON, LAT + R / MLAT, LON + R / MLON].map(v => v.toFixed(6)).join(',');
  console.log(`[out:json][timeout:60];(${['way["building"]', 'relation["building"]', 'way["highway"]', 'way["railway"="rail"]', 'way["natural"="water"]', 'way["waterway"]', 'way["leisure"~"park|garden|pitch"]', 'way["landuse"~"grass|forest|cemetery"]', 'node["natural"="tree"]', 'way["place"="square"]', 'way["man_made"~"tower|dome"]'].map(q => `${q}(${b});`).join('')});out tags geom;`);
  process.exit(0);
}
if (pos.length < 2) { console.error('Butuh berkas masukan dan keluaran'); process.exit(1); }
const xz = g => [+((g.lon - LON) * MLON).toFixed(2), +((LAT - g.lat) * MLAT).toFixed(2)];
const area = p => p.reduce((s, [x, z], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * z; }, 0) / 2;
const tidy = p => { // buang titik kembar dan titik yang segaris
  p = p.filter((q, i) => { const n = p[(i + 1) % p.length]; return Math.hypot(q[0] - n[0], q[1] - n[1]) > .2; });
  return p.filter((q, i) => { const o = p[(i + p.length - 1) % p.length], n = p[(i + 1) % p.length], l = Math.hypot(n[0] - o[0], n[1] - o[1]) || 1; return Math.abs((n[0] - o[0]) * (q[1] - o[1]) - (n[1] - o[1]) * (q[0] - o[0])) / l > .08; });
};
const near = p => p.some(([x, z]) => Math.hypot(x, z) < R);
const W = { trunk: 13, primary: 11, secondary: 8, tertiary: 7, residential: 5, unclassified: 5, living_street: 4, service: 3.6, pedestrian: 4, footway: 1.8, path: 1.5 };
const out = { attribution: '© OpenStreetMap contributors, ODbL 1.0', center: [LAT, LON], radius: R, buildings: [], roads: [], water: [], parks: [], trees: [], rail: [], areas: [] };
const seen = new Set();
for (const e of JSON.parse(fs.readFileSync(pos[0], 'utf8')).elements) {
  const t = e.tags ?? {}, id = e.type + e.id; if (seen.has(id)) continue; seen.add(id);
  if (e.type === 'node') { if (t.natural === 'tree') { const p = xz(e); if (near([p])) out.trees.push(p); } continue; }
  let g = e.geometry;
  if (e.type === 'relation') g = e.members?.filter(m => m.role === 'outer' && m.geometry).sort((x, y) => y.geometry.length - x.geometry.length)[0]?.geometry;
  if (!g || g.length < 2 || g.some(p => !p)) continue;
  const p = g.map(xz); if (!near(p)) continue;
  const ring = () => { const r = tidy(p); if (area(r) < 0) r.reverse(); return r; };
  if (t.building) {
    const r = ring(); if (r.length < 3 || area(r) < 6) continue;
    out.buildings.push({ id: e.id, p: r.flat(), a: Math.round(area(r)), l: parseFloat(t['building:levels']) || 0, h: parseFloat(t.height) || 0, k: t.building, ...(t.name && { n: t.name }), ...(t['name:en'] && { e: t['name:en'] }), ...(t.man_made && { m: t.man_made }), ...(t.tourism && { t: t.tourism }), ...(t['roof:shape'] && { r: t['roof:shape'] }), ...(/mosque|worship/.test(t.building + t.amenity) && { w: t.religion ?? t.building }) });
  } else if (t.highway) { if (t.area === 'yes') { const r = ring(); if (r.length > 2) out.areas.push({ p: r.flat(), k: t.highway, ...(t.name && { n: t.name }) }); } else if (t.highway !== 'construction' && !(t.tunnel && t.tunnel !== 'no')) out.roads.push({ p: p.flat(), w: Math.min(16, parseFloat(t.width) || W[t.highway] || 3), k: t.highway, ...(t.name && { n: t.name }), ...(t.surface && { s: t.surface }) }); }
  else if (t.railway) out.rail.push(p.flat());
  else if (t.place === 'square') { const r = ring(); if (r.length > 2) out.areas.push({ p: r.flat(), k: 'square', ...(t.name && { n: t.name }) }); }
  else if (t.natural === 'water') { const r = ring(); if (r.length > 2) out.water.push(r.flat()); }
  else if (t.leisure || t.landuse) { const r = ring(); if (r.length > 2) out.parks.push({ p: r.flat(), k: t.leisure ?? t.landuse, ...(t.name && { n: t.name }) }); }
}
fs.writeFileSync(pos[1], JSON.stringify(out));
console.log(Object.entries(out).filter(([, v]) => Array.isArray(v)).map(([k, v]) => `${k}: ${v.length}`).join(', '), `| ${(fs.statSync(pos[1]).size / 1024).toFixed(0)} KB`);
