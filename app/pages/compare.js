// pages/compare.js — Bandingkan dua indikator dalam satu grafik dan tabel
// berdampingan, lalu unduh CSV gabungannya.

import { META, INDICATORS, byId } from '../data/stats.js';
import { num, yearRange } from '../lib/format.js';
import { multiLineChart } from '../lib/charts.js';
import { comparePair, multiCsv } from '../lib/store.js';
import { chartCard } from '../ui/components.js';

function options(sel) {
  return INDICATORS.map((d) => `<option value="${d.id}" ${d.id === sel ? 'selected' : ''}>${d.name} (${d.unit})</option>`).join('');
}

export function renderCompare(query) {
  const aId = (query && query.a) || 'gdp-growth';
  const bId = (query && query.b) || 'inflation';
  const pair = comparePair(aId, bId);
  if (!pair) return `<p class="empty">Indikator tidak ditemukan. <a href="#/jelajah">Pilih dari Jelajah Data</a>.</p>`;
  const { a, b, years, aRows, bRows } = pair;
  const sameUnit = a.unit === b.unit;
  const chart = multiLineChart([
    { series: aRows, color: '#1d5fae', name: a.name },
    { series: bRows, color: '#dc4a3a', name: b.name },
  ], { label: a.name + ' vs ' + b.name });
  const rows = years.map((y, i) => `<tr><td>${y}</td><td>${num(aRows[i][1])}</td><td>${num(bRows[i][1])}</td></tr>`).join('');
  return `
  <div class="crumbs"><a href="#/">Beranda</a> › Bandingkan</div>
  <div class="page-head"><h1>Bandingkan indikator</h1><p>Dua deret dalam satu grafik, pada tahun yang sama-sama tersedia (${years[0]}–${years[years.length - 1]}).</p></div>
  ${!sameUnit ? `<div class="note"><b>Perhatian:</b> kedua indikator memakai satuan berbeda (${a.unit} vs ${b.unit}) — grafik memakai satu sumbu yang sama, jadi bandingkan bentuk trennya, bukan nilai mutlaknya.</div>` : ''}
  <div class="controls">
    <div class="field"><label for="cp-a">Indikator pertama</label><select id="cp-a">${options(a.id)}</select></div>
    <div class="field"><label for="cp-b">Indikator kedua</label><select id="cp-b">${options(b.id)}</select></div>
    <button class="btn teal" id="cp-apply" type="button">Bandingkan</button>
  </div>
  ${chartCard(a.name + ' vs ' + b.name, `${a.unit} vs ${b.unit} · ${years.length} tahun bersama`, chart,
    `${META.sourceName} · ${a.wb} &amp; ${b.wb} · diambil ${META.retrieved}`)}
  <div style="height:1rem"></div>
  <div class="card">
    <h3>Tabel berdampingan</h3>
    <div class="table-wrap"><table class="data"><thead><tr><th>Tahun</th><th>${a.name} (${a.unit})</th><th>${b.name} (${b.unit})</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div style="margin-top:.8rem"><button class="btn" id="cp-csv" type="button">Unduh CSV gabungan</button></div>
  </div>`;
}

export function afterCompare() {
  document.getElementById('cp-apply').addEventListener('click', () => {
    const a = document.getElementById('cp-a').value;
    const b = document.getElementById('cp-b').value;
    location.hash = '#/banding?a=' + a + '&b=' + b;
  });
  const btn = document.getElementById('cp-csv');
  if (btn) btn.addEventListener('click', () => {
    const a = byId(document.getElementById('cp-a').value);
    const b = byId(document.getElementById('cp-b').value);
    const blob = new Blob([multiCsv([a, b])], { type: 'text/csv;charset=utf-8' });
    const dl = document.createElement('a');
    dl.href = URL.createObjectURL(blob);
    dl.download = 'banding-' + a.id + '-' + b.id + '.csv';
    dl.click();
    setTimeout(() => URL.revokeObjectURL(dl.href), 1000);
  });
}
