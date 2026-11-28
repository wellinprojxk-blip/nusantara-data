// pages/methods.js — Methodology & Sources: where the figures come from,
// how this site is built, what it does not do, and the full source list.

import { META, INDICATORS, TOPICS } from '../data/stats.js';
import { yearRange } from '../lib/format.js';

export function renderMethods() {
  const rows = INDICATORS.map((d) => {
    const t = TOPICS.find((x) => x.id === d.topic);
    return `<tr><td>${d.name}</td><td>${t.name}</td><td>${d.wb}</td><td>${yearRange(d.series)}</td><td>${d.series.length} yrs</td></tr>`;
  }).join('');
  return `
  <div class="crumbs"><a href="#/">Home</a> › Methodology &amp; Sources</div>
  <div class="page-head"><h1>Methodology &amp; Sources</h1><p>Every figure on this site can be traced to its source. No figure is guessed, estimated, or filled from memory.</p></div>

  <div class="card"><h3>Where the data comes from</h3>
    <p>All 44 indicators come from <b>${META.sourceName}</b> via its official API (<code>api.worldbank.org/v2/country/IDN/indicator/…</code>) on <b>${META.retrieved}</b>. The World Bank compiles these figures from Statistics Indonesia (BPS), the relevant ministries, and UN agencies. Data licence: <b>${META.sourceLicense}</b> — free to use with attribution.</p>
    <p>Cross-check: ${META.crossCheck}</p>
    <p>The 2024 population pyramid is computed from age-group shares by sex times the population by sex (both from the World Bank), rounded to the nearest thousand; male + female equals the total population.</p>
  </div>
  <div style="height:1rem"></div>
  <div class="card"><h3>What we do not do</h3>
    <ul>
      <li><b>No filling gaps.</b> Years the source has not published stay blank in charts and tables — never interpolated, never estimated.</li>
      <li><b>No changing figures.</b> Values are shown as published; only rounded for readability (percentages to 2 decimals, large counts to whole numbers).</li>
      <li><b>No copying anyone's look.</b> The name, design, text, and icons of this site are original; only the figures (facts) come from the source, with attribution.</li>
      <li><b>No network.</b> This site is static: every file loads from the same server, with no CDN, remote fonts, or trackers.</li>
    </ul>
  </div>
  <div style="height:1rem"></div>
  <div class="card"><h3>Notes per indicator</h3>
    <p>Some indicators stop before 2024 because the source has not published newer figures, or only publishes certain survey years. Those notes appear on each indicator's own page.</p>
    <ul>
      <li>Education spending: the drop after 2015 reflects a change in the World Bank data coverage.</li>
      <li>Life expectancy and maternal mortality: the rise in 2020–2021 reflects the COVID-19 pandemic.</li>
      <li>Primary/secondary school enrolment: last published 2018; adult literacy: last published 2020.</li>
    </ul>
  </div>
  <div style="height:1rem"></div>
  <div class="card">
    <h3>Full source list (${INDICATORS.length} indicators)</h3>
    <div class="table-wrap"><table class="data">
      <thead><tr><th style="text-align:left">Indicator</th><th style="text-align:left">Topic</th><th style="text-align:left">WDI code</th><th>Range</th><th>Years</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <div class="source">Source: ${META.sourceName} · ${META.sourceUrl} · Retrieved ${META.retrieved} · Licence ${META.sourceLicense}.</div>
  </div>`;
}
