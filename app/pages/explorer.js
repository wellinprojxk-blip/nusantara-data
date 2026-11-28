// pages/explorer.js — Jelajah Data: cari, saring per topik, pilih indikator,
// atur rentang tahun dan jenis grafik, lihat tabel, unduh CSV.

import { META, TOPICS, byId, latest } from '../data/stats.js';
import { compact, num, yearRange } from '../lib/format.js';
import { lineChart, barChart } from '../lib/charts.js';
import { searchIndicators, sliceYears, globalYearRange, indicatorCsv, multiCsv } from '../lib/store.js';
import { chartCard, sourceLine } from '../ui/components.js';

const state = { q: '', topic: 'semua', id: 'pop-total', from: 2009, to: 2024, type: 'garis' };

export function renderExplorer(query) {
  const [gLo, gHi] = globalYearRange();
  if (query && query.q) state.q = decodeURIComponent(query.q);
  const list = searchIndicators(state.q).filter((d) => state.topic === 'semua' || d.topic === state.topic);
  const ind = byId(state.id) || list[0];
  if (ind) state.id = ind.id;
  const rows = ind ? sliceYears(ind, state.from, state.to) : [];
  const chart = ind ? (state.type === 'batang'
    ? barChart(rows, { label: ind.name, color: '#0e8a7b' })
    : lineChart(rows, { label: ind.name, color: '#1d5fae' })) : '';
  const topicOpts = ['<option value="semua">Semua topik</option>'].concat(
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
  }).join('') : '<p class="empty">Tidak ada indikator yang cocok. Coba kata kunci lain.</p>';
  const tableRows = rows.map(([y, v]) => `<tr><td>${y}</td><td>${v.toLocaleString('id-ID')}</td></tr>`).join('');
  return `
  <div class="crumbs"><a href="#/">Beranda</a> › Jelajah Data</div>
  <div class="page-head"><h1>Jelajah Data</h1><p>Pilih indikator, atur rentang tahun dan jenis grafik, lalu unduh datanya. Semua ${''}indikator bersumber dari ${META.sourceName}.</p></div>
  <div class="controls">
    <div class="field search-box"><label for="ex-q">Cari indikator</label>
      <input id="ex-q" type="text" value="${state.q.replace(/"/g, '&quot;')}" placeholder="mis. inflasi, PDB, internet…" autocomplete="off"></div>
    <div class="field"><label for="ex-topic">Topik</label><select id="ex-topic">${topicOpts}</select></div>
    <div class="field"><label for="ex-from">Dari tahun</label><select id="ex-from">${yearOpts(state.from)}</select></div>
    <div class="field"><label for="ex-to">Sampai tahun</label><select id="ex-to">${yearOpts(state.to)}</select></div>
    <div class="field"><label for="ex-type">Jenis grafik</label>
      <select id="ex-type"><option value="garis" ${state.type === 'garis' ? 'selected' : ''}>Garis</option><option value="batang" ${state.type === 'batang' ? 'selected' : ''}>Batang</option></select></div>
    <button class="btn teal" id="ex-apply" type="button">Terapkan</button>
  </div>
  ${ind ? `
  ${chartCard(ind.name, `${ind.unit} · ${state.from}–${state.to} · ${rows.length} tahun ditampilkan`, chart, sourceLine(ind), ind.note)}
  <div style="height:1rem"></div>
  <div class="card">
    <h3>Tabel: ${ind.name}</h3>
    <div class="table-wrap"><table class="data"><thead><tr><th>Tahun</th><th>${ind.name} (${ind.unit})</th></tr></thead><tbody>${tableRows || '<tr><td colspan="2">Tidak ada data pada rentang ini.</td></tr>'}</tbody></table></div>
    <div style="margin-top:.8rem;display:flex;gap:.6rem;flex-wrap:wrap">
      <button class="btn" id="ex-csv" type="button">Unduh CSV (rentang ini)</button>
      <a class="btn ghost" href="#/indikator/${ind.id}">Halaman indikator</a>
      <a class="btn ghost" href="#/banding?a=${ind.id}">Bandingkan</a>
    </div>
  </div>` : '<p class="empty">Pilih indikator dari daftar di bawah.</p>'}
  <h2 class="section-title">Indikator (${list.length})</h2>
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
