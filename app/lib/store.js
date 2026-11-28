// store.js — indicator search, filtering, and comparison.
// Pure functions over data/stats.js; nothing is stored outside memory.

import { INDICATORS, TOPICS, byId, topicById } from '../data/stats.js';

// Find indicators by keyword (name, unit, WDI code, topic).
export function searchIndicators(q) {
  const needle = (q || '').trim().toLowerCase();
  if (!needle) return INDICATORS;
  return INDICATORS.filter((d) => {
    const t = topicById(d.topic);
    const hay = [d.name, d.unit, d.wb, d.id, t ? t.name : ''].join(' ').toLowerCase();
    return needle.split(/\s+/).every((w) => hay.includes(w));
  });
}

// Indicators in one topic, in the order of the data file.
export function topicIndicators(topicId) {
  return INDICATORS.filter((d) => d.topic === topicId);
}

// Topics with their indicator counts (for the home topic cards).
export function topicSummary() {
  return TOPICS.map((t) => ({ ...t, count: topicIndicators(t.id).length }));
}

// A series cut to the year range [from, to].
export function sliceYears(ind, from, to) {
  return ind.series.filter(([y]) => y >= from && y <= to);
}

// Minimum and maximum years available across all data.
export function globalYearRange() {
  let lo = Infinity, hi = -Infinity;
  for (const d of INDICATORS) for (const [y] of d.series) { if (y < lo) lo = y; if (y > hi) hi = y; }
  return [lo, hi];
}

// Prepare compare data: two indicators + the years both have.
export function comparePair(aId, bId) {
  const a = byId(aId), b = byId(bId);
  if (!a || !b) return null;
  const bYears = new Set(b.series.map(([y]) => y));
  const aRows = a.series.filter(([y]) => bYears.has(y));
  const bRows = b.series.filter(([y]) => aRows.some(([y2]) => y2 === y));
  return { a, b, years: aRows.map(([y]) => y), aRows, bRows };
}

// Download CSV: one indicator's series as CSV text.
export function indicatorCsv(ind) {
  const lines = ['year,value,unit', ...ind.series.map(([y, v]) => `${y},${v},"${ind.unit}"`)];
  return lines.join('\n');
}

// Download CSV: several indicators side by side per year.
export function multiCsv(inds) {
  const years = [...new Set(inds.flatMap((d) => d.series.map(([y]) => y)))].sort((x, y) => x - y);
  const head = ['year', ...inds.map((d) => `"${d.name} (${d.unit})"`)].join(',');
  const lines = years.map((y) => {
    const vals = inds.map((d) => {
      const row = d.series.find(([yy]) => yy === y);
      return row ? row[1] : '';
    });
    return [y, ...vals].join(',');
  });
  return [head, ...lines].join('\n');
}
