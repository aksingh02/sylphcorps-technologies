// After `next build` (static export): copy each page's prefetch data file to the
// flat name the browser requests.
//
// Next.js 16.5 writes these files nested, e.g. insights/__next.insights/__PAGE__.txt,
// but the client router fetches insights/__next.insights.__PAGE__.txt. Static hosts
// (GitHub Pages) answer 404, so page-to-page navigation loses its prefetch. The
// nested originals are kept; this only adds the flat copies.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = "out";
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(path, dir);
    else walk(path);
  }
}

// Copy every file under a __next.* folder to <parent>/<folder>.<sub>.<path>.
function flatten(segmentDir, parent) {
  for (const name of readdirSync(segmentDir, { recursive: true })) {
    const path = join(segmentDir, name);
    if (statSync(path).isDirectory()) continue;
    const flat = relative(parent, path).split(sep).join(".");
    copyFileSync(path, join(parent, flat));
    copied++;
  }
}

walk(out);
console.log(`flatten-segment-data: ${copied} prefetch file(s) copied`);
