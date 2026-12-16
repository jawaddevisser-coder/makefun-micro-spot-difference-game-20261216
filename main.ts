// Hand-in program for The Cartographer's Atlas (Node 22, standard library
// only). It empties the output directory item by item (never removing the
// directory itself), copies game/ and screenshots/ from beside this file
// into it with explicit modes — folders 0755, files 0644 — and writes
// dossier.json with the kit's buildDossier. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output. Both grader runs write the
// same bytes: the copy is a pure function of the repository.

import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Recursively copy a directory tree, stamping modes as it goes. */
function copyTree(source: string, target: string): void {
  mkdirSync(target, { recursive: true });
  chmodSync(target, 0o755);
  const entries = readdirSync(source, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const from = join(source, entry.name);
    const to = join(target, entry.name);
    if (entry.isDirectory()) {
      copyTree(from, to);
    } else if (entry.isFile()) {
      writeFileSync(to, readFileSync(from));
      chmodSync(to, 0o644);
    } else {
      throw new Error(`refusing to copy non-file entry: ${from}`);
    }
  }
}

mkdirSync(out, { recursive: true });
// Never chmod the output directory itself: the grader owns it, and the
// hand-in only needs the modes of what goes inside.
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}

copyTree(join(here, 'game'), join(out, 'game'));
if (existsSync(join(here, 'screenshots'))) {
  copyTree(join(here, 'screenshots'), join(out, 'screenshots'));
} else {
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  chmodSync(join(out, 'screenshots'), 0o755);
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  chmodSync(join(out, 'dossier.json'), 0o644);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

// Sanity: the hand-in is the game, its screenshots and the dossier, and
// nothing else. A stray file here would mean the copy above went wrong.
const handed = readdirSync(out).sort();
const expected = ['dossier.json', 'game', 'screenshots'];
if (JSON.stringify(handed) !== JSON.stringify(expected) && process.exitCode !== 1) {
  console.error(`main.ts: unexpected output contents: ${handed.join(', ')}`);
  process.exitCode = 1;
}
if (existsSync(join(out, 'game', 'index.html')) && !statSync(join(out, 'game', 'index.html')).isFile()) {
  console.error('main.ts: game/index.html is not a regular file');
  process.exitCode = 1;
}
