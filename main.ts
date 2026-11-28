// main.ts — program yang menyerahkan situs Nusantara Data.
// Menyalin app/ dan screenshots/ dari samping file ini ke /output, lalu
// menulis /output/dossier.json dengan pustaka vendored make.fun
// (vendor/makefun-frontend.ts, tidak diubah). Di luar grader, variabel
// MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Batas yang dipakai adalah batas scorer (lihat RULES.txt): app/ paling
// banyak 993 entri dan 16 MiB, index.html paling banyak 1 MiB, screenshot
// paling banyak 4 file @ 256 KiB, dan dossier.json paling banyak 1,5 MiB.
// Bila ada yang melanggar, program keluar dengan kode 1 dan mencetak
// setiap pelanggarannya.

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
  console.error(`main.ts: dossier.json tidak ditulis (${listRefusals(out).join('\n  ') || 'tidak ada rincian'})\n(buildDossier berhenti di: ${err.message})`);
  process.exitCode = 1;
}

// ---- Pemeriksaan batas: daftar semua pelanggaran, satu baris tiap item ----

function listRefusals(dir: string): string[] {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const appDir = join(dir, 'app');
  let entries = 0, bytes = 0, largest: { path: string; bytes: number }[] = [];
  const walk = (rel: string) => {
    let items;
    try { items = readdirSync(rel === '' ? appDir : join(appDir, rel), { withFileTypes: true }); }
    catch { found.push(`dossier: app/${rel} tidak bisa dibaca`); return; }
    for (const e of items) {
      const path = rel === '' ? e.name : `${rel}/${e.name}`;
      entries++;
      if (Buffer.byteLength(path) > APP_PATH_MAX_BYTES) found.push(`dossier cap: app/${path} jalurnya ${n(Buffer.byteLength(path))} byte (maks ${n(APP_PATH_MAX_BYTES)})`);
      const st = lstatSync(join(appDir, path));
      if (st.isDirectory()) walk(path);
      else if (st.isFile()) {
        bytes += st.size;
        largest.push({ path, bytes: st.size });
        if (path === 'index.html' && st.size > INDEX_HTML_MAX_BYTES) found.push(`dossier cap: app/index.html ${n(st.size)} byte (maks ${n(INDEX_HTML_MAX_BYTES)})`);
      } else found.push(`dossier: app/${path} bukan file biasa`);
    }
  };
  if (!existsSync(appDir)) found.push('dossier: app/ tidak ada');
  else {
    walk('');
    if (entries > (caps.app_max_files ?? Infinity)) found.push(`dossier cap: app/ punya ${n(entries)} entri (maks ${n(caps.app_max_files!)})`);
    if (bytes > (caps.app_max_bytes ?? Infinity)) {
      largest = largest.sort((a, b) => b.bytes - a.bytes).slice(0, 3);
      found.push(`dossier cap: app/ total ${n(bytes)} byte (maks ${n(caps.app_max_bytes!)}); terbesar: ${largest.map((f) => `app/${f.path} (${n(f.bytes)})`).join(', ')}`);
    }
  }
  const shotsDir = join(dir, 'screenshots');
  if (!existsSync(shotsDir)) found.push('dossier: screenshots/ tidak ada');
  else {
    const shots = readdirSync(shotsDir, { withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith('.')).map((e) => e.name).sort();
    if (shots.length === 0) found.push('dossier: screenshots/ kosong');
    if (shots.length > 4) found.push(`dossier cap: screenshots/ punya ${shots.length} file (maks 4)`);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const p = join(shotsDir, name);
      const size = lstatSync(p).size;
      if (size > DOSSIER_MAX_BYTES) found.push(`dossier cap: screenshots/${name} ${n(size)} byte (maks ${n(DOSSIER_MAX_BYTES)})`);
      const head = Buffer.alloc(8);
      const fd = openSync(p, 'r');
      try { readSync(fd, head, 0, 8, 0); } finally { closeSync(fd); }
      const isPng = head.equals(png);
      const isJpg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
      if (!isPng && !isJpg) found.push(`dossier: screenshots/${name} bukan PNG atau JPEG`);
    }
  }
  return found;
}
