// Deal Beacon — a Black Friday deal finder for black-friday-deal-finder-01.
// The site itself is plain static files in app/ (ES modules, CSS, no build
// step): a browser opens app/index.html and everything it runs, styles or
// shows comes from that folder, while each deal links out to its store.
// This program is the hand-in: it copies app/ and screenshots/ from beside
// this file into /output and writes /output/dossier.json, the summary the
// judge reads (the screenshots, the first load's files and bytes, and the
// source), using the vendored make.fun library. Leave
// vendor/makefun-frontend.ts untouched: the scorer rebuilds the dossier with
// its own copy and requires the two to match byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's caps, as the starter states them: the text is capped at
// 160 KiB, at most 4 screenshots of 256 KiB each, at most 993 files and
// directories in app/ totalling 16 MiB, inside /output's own cap of 1,000
// entries and 64 MiB shared by app/, screenshots/ and dossier.json.
const dossierPath = join(out, "dossier.json");
writeFileSync(
  dossierPath,
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Read the dossier back and confirm it is the JSON buildDossier wrote, so a
// silent write failure can never pass as a hand-in.
const dossier = JSON.parse(readFileSync(dossierPath, "utf8"));
const indexSize = statSync(join(out, "app", "index.html")).size;
console.log(
  `hand-in ready in ${out}: dossier.json ${statSync(dossierPath).size} bytes, ` +
    `app/index.html ${indexSize} bytes, ${Object.keys(dossier).length} dossier fields`,
);
