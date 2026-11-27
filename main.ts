// LEDGERLY — hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML,
// CSS and JavaScript that a browser runs with no build step and no network.
// This program hands it in. It copies app/ and screenshots/ into the output
// directory and writes dossier.json there — the summary the judges read
// (the screenshots, the first load's files and bytes, and the site's
// source) — using buildDossier from the vendored make.fun library.
//
// vendor/makefun-frontend.ts is the kit's copy and must stay byte for byte
// as it came: the scorer rebuilds the dossier with its own copy and
// compares the two.
//
// Run it the way the grader does, with MAKEFUN_OUTPUT_DIR standing in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with `node serve.ts`, then open
// http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps the scorer itself enforces, passed to the dossier builder so an
// entry it would refuse is refused here first: at most 4 screenshots of
// 256 KiB each, at most 993 files and directories in app/, at most 16 MiB
// of app files.
const dossierPath = join(out, 'dossier.json');
writeFileSync(
  dossierPath,
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Read the hand-in back and prove it is whole before reporting success:
// the dossier must exist and parse, the site's front page must have been
// copied, and the screenshots folder must hold the 3 or 4 shots the rules
// ask for. Anything missing throws, so a broken hand-in never exits 0.
const dossier = JSON.parse(readFileSync(dossierPath, 'utf8'));
if (typeof dossier !== 'object' || dossier === null) {
  throw new Error('dossier.json was written but does not parse as an object');
}
if (!existsSync(join(out, 'app', 'index.html'))) {
  throw new Error('app/index.html is missing from the output');
}
const shotCount = readdirSync(join(out, 'screenshots')).filter(
  (name) => !name.startsWith('.') && /\.(png|jpe?g)$/i.test(name),
).length;
if (shotCount < 3 || shotCount > 4) {
  throw new Error(`expected 3 or 4 screenshots in the output, found ${shotCount}`);
}
console.log(`LEDGERLY handed in: dossier.json written, ${shotCount} screenshots, app/ copied to ${out}`);
