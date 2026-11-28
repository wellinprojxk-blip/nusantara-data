// store.js — pencarian, penyaringan, dan perbandingan indikator.
// Murni fungsi atas data/stats.js; tidak menyimpan apa pun di luar memori.

import { INDICATORS, TOPICS, byId, topicById } from '../data/stats.js';

// Cari indikator berdasarkan kata kunci (nama, unit, kode WDI, topik).
export function searchIndicators(q) {
  const needle = (q || '').trim().toLowerCase();
  if (!needle) return INDICATORS;
  return INDICATORS.filter((d) => {
    const t = topicById(d.topic);
    const hay = [d.name, d.unit, d.wb, d.id, t ? t.name : ''].join(' ').toLowerCase();
    return needle.split(/\s+/).every((w) => hay.includes(w));
  });
}

// Indikator dalam satu topik, diurutkan seperti di file data.
export function topicIndicators(topicId) {
  return INDICATORS.filter((d) => d.topic === topicId);
}

// Daftar topik beserta jumlah indikatornya (untuk kartu beranda).
export function topicSummary() {
  return TOPICS.map((t) => ({ ...t, count: topicIndicators(t.id).length }));
}

// Deret yang dipotong ke rentang tahun [from, to].
export function sliceYears(ind, from, to) {
  return ind.series.filter(([y]) => y >= from && y <= to);
}

// Tahun minimum dan maksimum yang tersedia di seluruh data.
export function globalYearRange() {
  let lo = Infinity, hi = -Infinity;
  for (const d of INDICATORS) for (const [y] of d.series) { if (y < lo) lo = y; if (y > hi) hi = y; }
  return [lo, hi];
}

// Siapkan data banding: dua indikator + tahun yang sama-sama tersedia.
export function comparePair(aId, bId) {
  const a = byId(aId), b = byId(bId);
  if (!a || !b) return null;
  const bYears = new Set(b.series.map(([y]) => y));
  const aRows = a.series.filter(([y]) => bYears.has(y));
  const bRows = b.series.filter(([y]) => aRows.some(([y2]) => y2 === y));
  return { a, b, years: aRows.map(([y]) => y), aRows, bRows };
}

// Unduh CSV: deret satu indikator sebagai teks CSV.
export function indicatorCsv(ind) {
  const lines = ['tahun,nilai,satuan', ...ind.series.map(([y, v]) => `${y},${v},"${ind.unit}"`)];
  return lines.join('\n');
}

// Unduh CSV: beberapa indikator berdampingan per tahun.
export function multiCsv(inds) {
  const years = [...new Set(inds.flatMap((d) => d.series.map(([y]) => y)))].sort((x, y) => x - y);
  const head = ['tahun', ...inds.map((d) => `"${d.name} (${d.unit})"`)].join(',');
  const lines = years.map((y) => {
    const vals = inds.map((d) => {
      const row = d.series.find(([yy]) => yy === y);
      return row ? row[1] : '';
    });
    return [y, ...vals].join(',');
  });
  return [head, ...lines].join('\n');
}
