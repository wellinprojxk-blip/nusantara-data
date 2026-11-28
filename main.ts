// main.ts — the program that hands over the Nusantara Data site.
// Copies app/ and screenshots/ from beside this file to /output, then
// writes /output/dossier.json with the vendored make.fun library
// (vendor/makefun-frontend.ts, unchanged). Outside the grader, the
// MAKEFUN_OUTPUT_DIR variable replaces /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The caps used are the scorer's caps (see RULES.txt): app/ at most
// 993 entries and 16 MiB, index.html at most 1 MiB, at most 4 screenshots
// at 256 KiB each, and dossier.json at most 1.5 MiB. On any violation the
// program exits with code 1 and prints each violation.

import { closeSync, cpSync, existsSync, lstatSync, mkdirSync, openSync, readdirSync, readSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  APP_PATH_MAX_BYTES, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, INDEX_HTML_MAX_BYTES,
  buildDossier, type DossierCaps,
} from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: dossier.json not written (${listRefusals(out).join('\n  ') || 'no details'})\n(buildDossier stopped at: ${err.message})`);
  process.exitCode = 1;
}

// ---- Cap check: list every violation, one line per item ----

function listRefusals(dir: string): string[] {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const appDir = join(dir, 'app');
  let entries = 0, bytes = 0, largest: { path: string; bytes: number }[] = [];
  const walk = (rel: string) => {
    let items;
    try { items = readdirSync(rel === '' ? appDir : join(appDir, rel), { withFileTypes: true }); }
    catch { found.push(`dossier: app/${rel} cannot be read`); return; }
    for (const e of items) {
      const path = rel === '' ? e.name : `${rel}/${e.name}`;
      entries++;
      if (Buffer.byteLength(path) > APP_PATH_MAX_BYTES) found.push(`dossier cap: app/${path} path is ${n(Buffer.byteLength(path))} bytes (max ${n(APP_PATH_MAX_BYTES)})`);
      const st = lstatSync(join(appDir, path));
      if (st.isDirectory()) walk(path);
      else if (st.isFile()) {
        bytes += st.size;
        largest.push({ path, bytes: st.size });
        if (path === 'index.html' && st.size > INDEX_HTML_MAX_BYTES) found.push(`dossier cap: app/index.html ${n(st.size)} bytes (max ${n(INDEX_HTML_MAX_BYTES)})`);
      } else found.push(`dossier: app/${path} is not a regular file`);
    }
  };
  if (!existsSync(appDir)) found.push('dossier: app/ missing');
  else {
    walk('');
    if (entries > (caps.app_max_files ?? Infinity)) found.push(`dossier cap: app/ has ${n(entries)} entries (max ${n(caps.app_max_files!)})`);
    if (bytes > (caps.app_max_bytes ?? Infinity)) {
      largest = largest.sort((a, b) => b.bytes - a.bytes).slice(0, 3);
      found.push(`dossier cap: app/ total ${n(bytes)} bytes (max ${n(caps.app_max_bytes!)}); largest: ${largest.map((f) => `app/${f.path} (${n(f.bytes)})`).join(', ')}`);
    }
  }
  const shotsDir = join(dir, 'screenshots');
  if (!existsSync(shotsDir)) found.push('dossier: screenshots/ missing');
  else {
    const shots = readdirSync(shotsDir, { withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith('.')).map((e) => e.name).sort();
    if (shots.length === 0) found.push('dossier: screenshots/ empty');
    if (shots.length > 4) found.push(`dossier cap: screenshots/ has ${shots.length} files (max 4)`);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const p = join(shotsDir, name);
      const size = lstatSync(p).size;
      if (size > DOSSIER_MAX_BYTES) found.push(`dossier cap: screenshots/${name} ${n(size)} bytes (max ${n(DOSSIER_MAX_BYTES)})`);
      const head = Buffer.alloc(8);
      const fd = openSync(p, 'r');
      try { readSync(fd, head, 0, 8, 0); } finally { closeSync(fd); }
      const isPng = head.equals(png);
      const isJpg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
      if (!isPng && !isJpg) found.push(`dossier: screenshots/${name} is not PNG or JPEG`);
    }
  }
  return found;
}
