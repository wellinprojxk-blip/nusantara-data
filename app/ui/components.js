// components.js — shared UI pieces: header, footer, KPI cards,
// chart cards, and data tables. Used by every page.

import { META, byId, latest, lastChange } from '../data/stats.js';
import { compact, full, num, changeText, changeDir, yearRange } from '../lib/format.js';
import { sparkline } from '../lib/charts.js';

const NAV = [
  ['#/', 'Home'],
  ['#/explorer', 'Data Explorer'],
  ['#/compare', 'Compare'],
  ['#/methodology', 'Methodology & Sources'],
  ['#/about', 'About'],
];

export function header(active) {
  const links = NAV.map(([href, label]) =>
    `<a href="${href}" class="${active === href ? 'active' : ''}" ${active === href ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  return `<header class="site-header"><div class="header-inner">
    <a class="brand" href="#/"><span class="brand-mark">N</span><span><span class="brand-name">Nusantara Data</span><span class="brand-sub">Indonesia Statistics · ${META.country}</span></span></a>
    <nav class="main-nav" aria-label="Main navigation">${links}</nav>
  </div></header>`;
}

export function footer() {
  return `<footer class="site-footer"><div class="footer-inner">
    <nav aria-label="Footer navigation">
      <a href="#/">Home</a><a href="#/explorer">Data Explorer</a><a href="#/compare">Compare</a>
      <a href="#/methodology">Methodology &amp; Sources</a><a href="#/about">About</a>
    </nav>
    <p><b>Nusantara Data</b> — an independent, original statistics site for Indonesia. Data: ${META.sourceName} (licence ${META.sourceLicense}), retrieved ${META.retrieved}. Figures are shown as published; years with no data are left blank.</p>
    <p>This site is static and works without a network connection. Built for the “Make the best national statistics site” bounty on make.fun.</p>
  </div></footer>`;
}

// Key indicator card on the home page: latest value + year + change + sparkline.
// The change is shown in "points" for rate/percent units, and as an
// absolute difference for count units (people, USD, kg).
export function kpiCard(ind, why) {
  const [y, v] = latest(ind);
  const d = lastChange(ind);
  const dir = changeDir(d);
  const isPointUnit = /%|index|years|birth|per 1,000|per 100,000|per 100 people/.test(ind.unit);
  let change = null;
  if (d !== null && d !== undefined) {
    if (isPointUnit) change = changeText(d);
    else change = (d > 0 ? '+' : d < 0 ? '−' : '') + compact(Math.abs(d)) + ' ' + ind.unit;
  }
  const val = Math.abs(v) >= 10000 ? compact(v) : num(v);
  return `<a class="card kpi-card" href="#/indicator/${ind.id}">
    <div class="kpi-label">${ind.name}</div>
    <div class="kpi-value">${val} <span class="kpi-unit">${ind.unit}</span></div>
    <div>${change ? `<span class="kpi-change ${dir || ''}">${change} vs ${y - 1}</span>` : '<span class="kpi-change flat">no year-on-year change</span>'}
    <span class="kpi-year"> · ${y}</span></div>
    <div class="kpi-why">${why || ''}</div>
    ${sparkline(ind.series, { color: '#1d5fae' })}
  </a>`;
}

// Chart card: title, subtitle, SVG content, source, and a note when present.
export function chartCard(title, sub, svg, sourceText, note) {
  return `<section class="card chart-card">
    <h3>${title}</h3>
    <div class="chart-sub">${sub}</div>
    ${svg}
    ${note ? `<div class="note"><b>Note:</b> ${note}</div>` : ''}
    <div class="source">Source: ${sourceText}</div>
  </section>`;
}

// Time series table for one indicator.
export function seriesTable(ind, rows) {
  const data = rows || ind.series;
  const body = data.map(([y, v]) =>
    `<tr><td>${y}</td><td>${full(Math.round(v * 100) / 100)}</td></tr>`).join('');
  return `<div class="table-wrap"><table class="data">
    <thead><tr><th>Year</th><th>${ind.name} (${ind.unit})</th></tr></thead>
    <tbody>${body}</tbody></table></div>
  <div class="source">Data range: ${yearRange(ind.series)} · ${ind.series.length} years available · Source: ${META.sourceName} (${ind.wb}).</div>`;
}

export function sourceLine(ind) {
  return `${META.sourceName} · WDI code ${ind.wb} · retrieved ${META.retrieved}`;
}
