// components.js — potongan UI bersama: header, footer, kartu KPI,
// kartu grafik, dan tabel data. Dipakai semua halaman.

import { META, byId, latest, lastChange } from '../data/stats.js';
import { compact, full, num, changeText, changeDir, yearRange } from '../lib/format.js';
import { sparkline } from '../lib/charts.js';

const NAV = [
  ['#/', 'Beranda'],
  ['#/jelajah', 'Jelajah Data'],
  ['#/banding', 'Bandingkan'],
  ['#/metodologi', 'Metodologi & Sumber'],
  ['#/tentang', 'Tentang'],
];

export function header(active) {
  const links = NAV.map(([href, label]) =>
    `<a href="${href}" class="${active === href ? 'active' : ''}" ${active === href ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  return `<header class="site-header"><div class="header-inner">
    <a class="brand" href="#/"><span class="brand-mark">N</span><span><span class="brand-name">Nusantara Data</span><span class="brand-sub">Statistik Indonesia · ${META.country}</span></span></a>
    <nav class="main-nav" aria-label="Navigasi utama">${links}</nav>
  </div></header>`;
}

export function footer() {
  return `<footer class="site-footer"><div class="footer-inner">
    <nav aria-label="Navigasi bawah">
      <a href="#/">Beranda</a><a href="#/jelajah">Jelajah Data</a><a href="#/banding">Bandingkan</a>
      <a href="#/metodologi">Metodologi &amp; Sumber</a><a href="#/tentang">Tentang</a>
    </nav>
    <p><b>Nusantara Data</b> — situs statistik Indonesia yang independen dan orisinal. Data: ${META.sourceName} (lisensi ${META.sourceLicense}), diambil ${META.retrieved}. Angka ditampilkan apa adanya; tahun yang kosong dibiarkan kosong.</p>
    <p>Situs ini statis dan bekerja tanpa jaringan. Dibangun untuk bounty “Make the best national statistics site” di make.fun.</p>
  </div></footer>`;
}

// Kartu indikator kunci di beranda: nilai terbaru + tahun + perubahan + sparkline.
// Perubahan ditampilkan sebagai "poin" untuk satuan laju/persen, dan sebagai
// selisih absolut untuk satuan jumlah (jiwa, USD, kg).
export function kpiCard(ind, why) {
  const [y, v] = latest(ind);
  const d = lastChange(ind);
  const dir = changeDir(d);
  const isPointUnit = /%|indeks|tahun|kelahiran|per 1\.000|per 100\.000|per 100 penduduk/.test(ind.unit);
  let change = null;
  if (d !== null && d !== undefined) {
    if (isPointUnit) change = changeText(d);
    else change = (d > 0 ? '+' : d < 0 ? '−' : '') + compact(Math.abs(d)) + ' ' + ind.unit;
  }
  const val = Math.abs(v) >= 10000 ? compact(v) : num(v);
  return `<a class="card kpi-card" href="#/indikator/${ind.id}">
    <div class="kpi-label">${ind.name}</div>
    <div class="kpi-value">${val} <span class="kpi-unit">${ind.unit}</span></div>
    <div>${change ? `<span class="kpi-change ${dir || ''}">${change} vs ${y - 1}</span>` : '<span class="kpi-change flat">tanpa perubahan tahunan</span>'}
    <span class="kpi-year"> · ${y}</span></div>
    <div class="kpi-why">${why || ''}</div>
    ${sparkline(ind.series, { color: '#1d5fae' })}
  </a>`;
}

// Kartu grafik: judul, subjudul, isi SVG, sumber, dan catatan bila ada.
export function chartCard(title, sub, svg, sourceText, note) {
  return `<section class="card chart-card">
    <h3>${title}</h3>
    <div class="chart-sub">${sub}</div>
    ${svg}
    ${note ? `<div class="note"><b>Catatan:</b> ${note}</div>` : ''}
    <div class="source">Sumber: ${sourceText}</div>
  </section>`;
}

// Tabel deret waktu satu indikator.
export function seriesTable(ind, rows) {
  const data = rows || ind.series;
  const body = data.map(([y, v]) =>
    `<tr><td>${y}</td><td>${full(Math.round(v * 100) / 100)}</td></tr>`).join('');
  return `<div class="table-wrap"><table class="data">
    <thead><tr><th>Tahun</th><th>${ind.name} (${ind.unit})</th></tr></thead>
    <tbody>${body}</tbody></table></div>
  <div class="source">Rentang data: ${yearRange(ind.series)} · ${ind.series.length} tahun tersedia · Sumber: ${META.sourceName} (${ind.wb}).</div>`;
}

export function sourceLine(ind) {
  return `${META.sourceName} · kode WDI ${ind.wb} · diambil ${META.retrieved}`;
}
