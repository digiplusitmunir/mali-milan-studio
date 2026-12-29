// Compacts Natural Earth country outlines into data/geo.js: window.GEO = { world: [ring...], region: [ring...] }
// world = 110m, every country (for the spinning globe); region = 50m, South Asia only (for the zoomed-in map).
// A ring is a flat [lon, lat, lon, lat, ...] array.   node geo_build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const rings = (f, keep, dp) => {
  const out = [], r = v => +v.toFixed(dp);
  for (const ft of JSON.parse(readFileSync(f)).features) {
    const g = ft.geometry; if (!g) continue;
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
    for (const p of polys) { const ring = p[0]; if (!keep(ring)) continue; out.push(ring.flatMap(([x, y]) => [r(x), r(y)])); }
  }
  return out;
};
const inBox = ring => ring.some(([x, y]) => x > 55 && x < 105 && y > 0 && y < 42);
const world = rings('data/ne110.geojson', () => true, 1), region = rings('data/ne50.geojson', inBox, 2);
writeFileSync('data/geo.js', 'window.GEO=' + JSON.stringify({ world, region }) + ';');
console.log('world rings', world.length, 'region rings', region.length, 'bytes', readFileSync('data/geo.js').length);
