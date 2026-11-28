// pages/indicator.js — one indicator page: big chart, number cards,
// full table, CSV download, and related indicators from the same topic.

import { META, byId, byTopic, latest, topicById } from '../data/stats.js';
import { compact, num, changeText, changeDir, yearRange } from '../lib/format.js';
import { lineChart, barChart } from '../lib/charts.js';
import { chartCard, seriesTable, sourceLine } from '../ui/components.js';
import { indicatorCsv } from '../lib/store.js';

export function renderIndicator(id) {
  const d = byId(id);
  if (!d) return `<p class="empty">Indicator not found. <a href="#/explorer">Search in the Data Explorer</a>.</p>`;
  const t = topicById(d.topic);
  const [y, v] = latest(d);
  const val = Math.abs(v) >= 10000 ? compact(v) : num(v);
  const useBar = d.id === 'gdp-growth' || d.id === 'inflation' || d.id === 'pop-growth';
  const chart = useBar
    ? barChart(d.series, { label: d.name, color: '#0e8a7b' })
    : lineChart(d.series, { label: d.name, color: '#1d5fae' });
  const related = byTopic(d.topic).filter((x) => x.id !== d.id).slice(0, 5);
  return `
  <div class="crumbs"><a href="#/">Home</a> › <a href="#/topic/${t.id}">${t.name}</a> › ${d.name}</div>
  <div class="page-head">
    <h1>${d.name}</h1>
    <p>${t.name} · Unit: ${d.unit} · Source code: ${d.wb} · Data range: ${yearRange(d.series)} (${d.series.length} years available).</p>
  </div>
  <div class="grid three">
    <div class="card"><div class="kpi-label">Latest value</div><div class="kpi-value">${val} <span class="kpi-unit">${d.unit}</span></div><div class="kpi-year">Year ${y}</div></div>
    <div class="card"><div class="kpi-label">First value</div><div class="kpi-value">${Math.abs(d.series[0][1]) >= 10000 ? compact(d.series[0][1]) : num(d.series[0][1])} <span class="kpi-unit">${d.unit}</span></div><div class="kpi-year">Year ${d.series[0][0]}</div></div>
    <div class="card"><div class="kpi-label">Overall change</div><div class="kpi-value">${changeText(d.series[d.series.length - 1][1] - d.series[0][1]) || '—'}</div><div class="kpi-year">${d.series[0][0]} → ${y}</div></div>
  </div>
  ${d.note ? `<div class="note"><b>Note:</b> ${d.note}</div>` : ''}
  <div style="height:1rem"></div>
  ${chartCard(d.name, `${d.unit} · ${yearRange(d.series)}`, chart, sourceLine(d), d.note)}
  <div style="height:1rem"></div>
  <div class="card">
    <h3>Data table</h3>
    ${seriesTable(d)}
    <div style="margin-top:.8rem"><button class="btn" id="dl-csv" type="button">Download CSV</button>
    <a class="btn ghost" href="#/compare?a=${d.id}">Compare with another indicator</a></div>
  </div>
  <h2 class="section-title">Related indicators: ${t.name}</h2>
  <div class="ind-list">${related.map((x) => {
    const [yy, vv] = latest(x);
    return `<a class="ind-row" href="#/indicator/${x.id}"><span><span class="nm">${x.name}</span><br><span style="color:#64748b;font-size:.85rem">${x.unit}</span></span><span><span class="val">${Math.abs(vv) >= 10000 ? compact(vv) : num(vv)} ${x.unit}</span> <span class="yr">(${yy})</span></span></a>`;
  }).join('')}</div>`;
}

export function afterIndicator(id) {
  const d = byId(id);
  const btn = document.getElementById('dl-csv');
  if (!d || !btn) return;
  btn.addEventListener('click', () => {
    const blob = new Blob([indicatorCsv(d)], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = d.id + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
}
