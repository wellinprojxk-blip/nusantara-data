// pages/about.js — About this site + a glossary of statistics terms.

import { META, INDICATORS } from '../data/stats.js';

const GLOSSARY = [
  ['GDP', 'Gross Domestic Product — the value of all goods and services a country produces in a year.'],
  ['GDP per capita', 'GDP divided by population — a rough measure of average prosperity per person.'],
  ['PPP', 'Purchasing power parity — an adjustment that lets cross-country comparisons account for price differences.'],
  ['Inflation', 'A general rise in the prices of goods and services, measured by the consumer price index.'],
  ['Gini index', 'A measure of income inequality, 0 (everyone equal) to 100 (one person holds everything).'],
  ['National poverty line', 'The minimum spending level set by BPS for a decent life; below it a person counts as poor.'],
  ['Labour force', 'Working-age people who are employed or looking for work.'],
  ['Life expectancy', 'The average years a baby born that year is expected to live, if health conditions do not change.'],
  ['Net school enrolment', 'The share of school-age children actually attending that level.'],
  ['Gross enrolment', 'The share of the school-age population enrolled, including those older or younger than the official age for that level.'],
  ['Renewable energy', 'The share of energy from sources that replenish themselves (water, sun, wind, geothermal, biomass).'],
];

export function renderAbout() {
  const terms = GLOSSARY.map(([t, d]) => `<tr><td style="text-align:left"><b>${t}</b></td><td style="text-align:left">${d}</td></tr>`).join('');
  return `
  <div class="crumbs"><a href="#/">Home</a> › About</div>
  <div class="page-head"><h1>About Nusantara Data</h1>
  <p>This site was built to answer one simple question: how is Indonesia doing, in figures anyone can check?</p></div>
  <div class="card"><h3>What is Nusantara Data</h3>
    <p><b>Nusantara Data</b> is an independent, original portal for Indonesia's statistics — not a government site, not a copy of any other site. It presents ${INDICATORS.length} indicators from ${META.sourceName}, covering eight topics: population, economy, labour market, poverty, health, education, energy, and technology.</p>
    <p>The site is static and works entirely offline: no trackers, no ads, no accounts. Every chart is drawn from data stored on the site itself.</p>
    <p>Built for the “Make the best national statistics site” bounty on make.fun, November 2026.</p>
  </div>
  <div style="height:1rem"></div>
  <div class="card"><h3>How to use this site</h3>
    <ul>
      <li><b>Home</b> — eight key indicators and four highlight charts.</li>
      <li><b>Topics</b> — one page per topic with charts and the full indicator list.</li>
      <li><b>Data Explorer</b> — search indicators, set the year range and chart type, download CSV.</li>
      <li><b>Compare</b> — two indicators in one chart and a side-by-side table.</li>
      <li><b>Methodology &amp; Sources</b> — where every figure comes from and what is not done.</li>
    </ul>
  </div>
  <div style="height:1rem"></div>
  <div class="card"><h3>Glossary</h3>
    <div class="table-wrap"><table class="data"><tbody>${terms}</tbody></table></div>
  </div>`;
}
