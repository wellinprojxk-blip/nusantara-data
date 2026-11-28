// pages/explorer.js — Data Explorer: search, filter by topic, pick an
// indicator, set the year range and chart type, view the table, download CSV.

import { META, TOPICS, byId, latest } from '../data/stats.js';
import { compact, num, yearRange } from '../lib/format.js';
import { lineChart, barChart } from '../lib/charts.js';
import { searchIndicators, sliceYears, globalYearRange, indicatorCsv, multiCsv } from '../lib/store.js';
import { chartCard, sourceLine } from '../ui/components.js';

const state = { q: '', topic: 'all', id: 'pop-total', from: 2009, to: 2024, type: 'line' };

export function renderExplorer(query) {
  const [gLo, gHi] = globalYearRange();
  if (query && query.q) state.q = decodeURIComponent(query.q);
  const list = searchIndicators(state.q).filter((d) => state.topic === 'all' || d.topic === state.topic);
  const ind = byId(state.id) || list[0];
  if (ind) state.id = ind.id;
  const rows = ind ? sliceYears(ind, state.from, state.to) : [];
  const chart = ind ? (state.type === 'bar'
    ? barChart(rows, { label: ind.name, color: '#0e8a7b' })
    : lineChart(rows, { label: ind.name, color: '#1d5fae' })) : '';
  const topicOpts = ['<option value="all">All topics</option>'].concat(
    TOPICS.map((t) => `<option value="${t.id}" ${state.topic === t.id ? 'selected' : ''}>${t.name}</option>`)).join('');
  const yearOpts = (sel) => {
    let o = '';
    for (let y = gLo; y <= gHi; y++) o += `<option value="${y}" ${y === sel ? 'selected' : ''}>${y}</option>`;
    return o;
  };
  const listHtml = list.length ? list.map((d) => {
    const [y, v] = latest(d);
    const val = Math.abs(v) >= 10000 ? compact(v) : num(v);
    return `<button type="button" class="ind-row" data-id="${d.id}" style="width:100%;text-align:left;cursor:pointer;font:inherit">
      <span><span class="nm">${d.name}</span><br><span style="color:#64748b;font-size:.85rem">${d.unit} · ${yearRange(d.series)}</span></span>
      <span><span class="val">${val} ${d.unit}</span> <span class="yr">(${y})</span></span>
    </button>`;
  }).join('') : '<p class="empty">No indicators match. Try different keywords.</p>';
  const tableRows = rows.map(([y, v]) => `<tr><td>${y}</td><td>${v.toLocaleString('en-US')}</td></tr>`).join('');
  return `
  <div class="crumbs"><a href="#/">Home</a> › Data Explorer</div>
  <div class="page-head"><h1>Data Explorer</h1><p>Pick an indicator, set the year range and chart type, then download the data. All ${''}indicators come from ${META.sourceName}.</p></div>
  <div class="controls">
    <div class="field search-box"><label for="ex-q">Search indicators</label>
      <input id="ex-q" type="text" value="${state.q.replace(/"/g, '&quot;')}" placeholder="e.g. inflation, GDP, internet…" autocomplete="off"></div>
    <div class="field"><label for="ex-topic">Topic</label><select id="ex-topic">${topicOpts}</select></div>
    <div class="field"><label for="ex-from">From year</label><select id="ex-from">${yearOpts(state.from)}</select></div>
    <div class="field"><label for="ex-to">To year</label><select id="ex-to">${yearOpts(state.to)}</select></div>
    <div class="field"><label for="ex-type">Chart type</label>
      <select id="ex-type"><option value="line" ${state.type === 'line' ? 'selected' : ''}>Line</option><option value="bar" ${state.type === 'bar' ? 'selected' : ''}>Bar</option></select></div>
    <button class="btn teal" id="ex-apply" type="button">Apply</button>
  </div>
  ${ind ? `
  ${chartCard(ind.name, `${ind.unit} · ${state.from}–${state.to} · ${rows.length} years shown`, chart, sourceLine(ind), ind.note)}
  <div style="height:1rem"></div>
  <div class="card">
    <h3>Table: ${ind.name}</h3>
    <div class="table-wrap"><table class="data"><thead><tr><th>Year</th><th>${ind.name} (${ind.unit})</th></tr></thead><tbody>${tableRows || '<tr><td colspan="2">No data in this range.</td></tr>'}</tbody></table></div>
    <div style="margin-top:.8rem;display:flex;gap:.6rem;flex-wrap:wrap">
      <button class="btn" id="ex-csv" type="button">Download CSV (this range)</button>
      <a class="btn ghost" href="#/indicator/${ind.id}">Indicator page</a>
      <a class="btn ghost" href="#/compare?a=${ind.id}">Compare</a>
    </div>
  </div>` : '<p class="empty">Pick an indicator from the list below.</p>'}
  <h2 class="section-title">Indicators (${list.length})</h2>
  <div class="ind-list" id="ex-list">${listHtml}</div>`;
}

export function afterExplorer() {
  const apply = () => {
    state.q = document.getElementById('ex-q').value.trim();
    state.topic = document.getElementById('ex-topic').value;
    state.from = parseInt(document.getElementById('ex-from').value, 10);
    state.to = parseInt(document.getElementById('ex-to').value, 10);
    state.type = document.getElementById('ex-type').value;
    if (state.from > state.to) { const t = state.from; state.from = state.to; state.to = t; }
    window.dispatchEvent(new Event('rerender'));
  };
  document.getElementById('ex-apply').addEventListener('click', apply);
  document.getElementById('ex-q').addEventListener('keydown', (e) => { if (e.key === 'Enter') apply(); });
  document.getElementById('ex-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-id]');
    if (!btn) return;
    state.id = btn.getAttribute('data-id');
    window.dispatchEvent(new Event('rerender'));
    window.scrollTo({ top: 0 });
  });
  const csvBtn = document.getElementById('ex-csv');
  if (csvBtn) csvBtn.addEventListener('click', () => {
    const ind = byId(state.id);
    const blob = new Blob([indicatorCsv({ ...ind, series: sliceYears(ind, state.from, state.to) })], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = ind.id + '-' + state.from + '-' + state.to + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
}

export { multiCsv };
