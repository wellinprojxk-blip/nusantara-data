// pages/home.js — home page: country summary, key indicator cards,
// topic cards, and four highlight charts.

import { META, TOPICS, HEADLINES, byId, byTopic, latest } from '../data/stats.js';
import { compact, num, yearRange } from '../lib/format.js';
import { lineChart, barChart } from '../lib/charts.js';
import { topicSummary } from '../lib/store.js';
import { kpiCard, chartCard, sourceLine } from '../ui/components.js';

export function renderHome() {
  const pop = byId('pop-total'), gdp = byId('gdp');
  const [popY, popV] = latest(pop), [gdpY, gdpV] = latest(gdp);

  const kpis = HEADLINES.map((h) => kpiCard(byId(h.id), h.why)).join('');

  const topics = topicSummary().map((t) => `
    <a class="card topic-card" href="#/topic/${t.id}">
      <div class="topic-icon" aria-hidden="true">${t.icon}</div>
      <h3>${t.name}</h3>
      <p>${t.blurb}</p>
      <div class="topic-count">${t.count} indicators →</div>
    </a>`).join('');

  const gdpInd = byId('gdp-growth'), pov = byId('poverty'), net = byId('internet-users');
  const charts = [
    chartCard('GDP growth', 'Annual, % · ' + yearRange(gdpInd.series),
      barChart(gdpInd.series, { label: 'GDP growth', color: '#0e8a7b', showValues: false }),
      sourceLine(gdpInd), gdpInd.note),
    chartCard('Total population', 'People · ' + yearRange(pop.series),
      lineChart(pop.series, { label: 'Total population', color: '#1d5fae' }),
      sourceLine(pop)),
    chartCard('People in poverty', '% of population · national poverty line · ' + yearRange(pov.series),
      lineChart(pov.series, { label: 'People in poverty', color: '#dc4a3a' }),
      sourceLine(pov)),
    chartCard('Internet users', '% of population · ' + yearRange(net.series),
      lineChart(net.series, { label: 'Internet users', color: '#6d4fc2' }),
      sourceLine(net)),
  ].join('');

  return `
  <section class="hero">
    <h1>Indonesia in numbers</h1>
    <p>${compact(popV)} people live in the world's largest archipelago. GDP of ${compact(gdpV)} US dollars, up 5.03% in ${gdpY}. This site presents 44 official indicators from ${META.sourceName} — free, open, and explorable without an account.</p>
    <div class="meta">Latest data: <b>${popY}</b> · ${META.sourceName} · Retrieved ${META.retrieved} · <a href="#/methodology" style="color:#fff;text-decoration:underline">See sources &amp; methods</a></div>
  </section>

  <h2 class="section-title">Key indicators</h2>
  <p class="section-sub">The latest values of the eight most-searched indicators. Click a card to see its full series.</p>
  <div class="grid kpi">${kpis}</div>

  <h2 class="section-title">Explore by topic</h2>
  <p class="section-sub">Eight topics, 44 indicators, 2009–2024 series where available.</p>
  <div class="grid topics">${topics}</div>

  <h2 class="section-title">Highlights</h2>
  <p class="section-sub">Four stories from the data: a recovering economy, a still-growing population, falling poverty, and the internet reaching further.</p>
  <div class="grid charts">${charts}</div>

  <h2 class="section-title">Search indicators</h2>
  <p class="section-sub">Type a keyword — e.g. “inflation”, “poverty”, or “internet” — then compare and download the data.</p>
  <div class="controls">
    <div class="field search-box"><label for="home-search">Search indicators</label>
      <input id="home-search" type="text" placeholder="e.g. inflation, GDP, literacy…" autocomplete="off"></div>
    <button class="btn teal" id="home-search-go" type="button">Search</button>
    <a class="btn ghost" href="#/explorer">Open Data Explorer</a>
  </div>`;
}

// Home behaviour: the search button jumps to the Data Explorer with the keyword.
export function afterHome() {
  const input = document.getElementById('home-search');
  const go = document.getElementById('home-search-go');
  if (!input || !go) return;
  const jump = () => {
    const q = encodeURIComponent(input.value.trim());
    location.hash = '#/explorer' + (q ? '?q=' + q : '');
  };
  go.addEventListener('click', jump);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') jump(); });
}
