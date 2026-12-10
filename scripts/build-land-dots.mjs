/**
 * Generates lib/land-dots.json: a dot-matrix land mask on an equirectangular
 * grid (STEP degrees). Run: node scripts/build-land-dots.mjs
 * Source: Natural Earth 110m via world-atlas (public domain).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const require = createRequire(import.meta.url);
const topo = JSON.parse(readFileSync(require.resolve("world-atlas/land-110m.json"), "utf8"));
const land = feature(topo, topo.objects.land);

const STEP = 2;
const dots = [];
for (let lat = 84; lat >= -58; lat -= STEP) {
  for (let lon = -180 + STEP / 2; lon < 180; lon += STEP) {
    if (geoContains(land, [lon, lat])) dots.push([lon, lat]);
  }
}
writeFileSync("lib/land-dots.json", JSON.stringify({ step: STEP, dots }));
console.log(`${dots.length} dots`);
