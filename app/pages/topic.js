// pages/topic.js — one topic page: varied charts + indicator list.
// The special chart per topic is chosen so each page has its own visual
// story (pyramid in demographics, stacked bars in labour, donut in
// demographics, dual lines in economy).

import { META, TOPICS, PYRAMID_2024, byId, byTopic, latest, topicById } from '../data/stats.js';
import { compact, num, yearRange } from '../lib/format.js';
import { lineChart, barChart, multiLineChart, stackedBars, donutChart, pyramidChart, PALETTE } from '../lib/charts.js';
import { chartCard, seriesTable, sourceLine } from '../ui/components.js';

function indRow(d) {
  const [y, v] = latest(d);
  const val = Math.abs(v) >= 10000 ? compact(v) : num(v);
  return `<a class="ind-row" href="#/indicator/${d.id}">
    <span><span class="nm">${d.name}</span><br><span style="color:#64748b;font-size:.85rem">${d.unit} · ${yearRange(d.series)}</span></span>
    <span><span class="val">${val} ${d.unit}</span> <span class="yr">(${y})</span></span>
  </a>`;
}

function topicCharts(t) {
  const g = (id) => byId(id);
  const cards = [];
  if (t.id === 'demographics') {
    cards.push(chartCard('Population pyramid 2024',
      'Three age groups × sex · people',
      pyramidChart(PYRAMID_2024.bands, { year: 2024 }),
      'World Bank WDI (age shares SP.POP.0014/1564/65UP.MA/FE.ZS × population SP.POP.TOTL.MA/FE.IN) · 2024',
      'Each group count is computed from share × population by sex, rounded to the nearest thousand.'));
    const p = g('pop-0-14'), m = g('pop-15-64'), o = g('pop-65plus');
    const [y] = latest(p);
    cards.push(chartCard('Age structure ' + y,
      'Share of population by age group · %',
      donutChart([
        { name: '0–14 years', value: latest(p)[1], color: '#1d5fae' },
        { name: '15–64 years', value: latest(m)[1], color: '#0e8a7b' },
        { name: '65+ years', value: latest(o)[1], color: '#d97706' },
      ], { center: latest(m)[1].toFixed(1) + '%', centerSub: 'working age' }),
      sourceLine(p)));
    cards.push(chartCard('Population growth', '% per year · ' + yearRange(g('pop-growth').series),
      barChart(g('pop-growth').series, { label: 'Population growth', color: '#1d5fae' }), sourceLine(g('pop-growth'))));
    cards.push(chartCard('Urban population', '% of total population · ' + yearRange(g('pop-urban').series),
      lineChart(g('pop-urban').series, { label: 'Urban population', color: '#6d4fc2' }), sourceLine(g('pop-urban'))));
  } else if (t.id === 'economy') {
    cards.push(chartCard('Nominal GDP', 'USD · ' + yearRange(g('gdp').series),
      lineChart(g('gdp').series, { label: 'Nominal GDP', color: '#1d5fae' }), sourceLine(g('gdp')), g('gdp').note));
    cards.push(chartCard('GDP growth', '% per year · ' + yearRange(g('gdp-growth').series),
      barChart(g('gdp-growth').series, { label: 'GDP growth', color: '#0e8a7b' }), sourceLine(g('gdp-growth')), g('gdp-growth').note));
    cards.push(chartCard('Exports vs imports', '% of GDP · ' + yearRange(g('exports').series),
      multiLineChart([
        { series: g('exports').series, color: '#1d5fae', name: 'Exports' },
        { series: g('imports').series, color: '#dc4a3a', name: 'Imports' },
      ], { label: 'Exports vs imports' }), sourceLine(g('exports'))));
    cards.push(chartCard('Inflation', '% per year · ' + yearRange(g('inflation').series),
      lineChart(g('inflation').series, { label: 'Inflation', color: '#d97706' }), sourceLine(g('inflation'))));
  } else if (t.id === 'labour') {
    const a = g('emp-agriculture'), b = g('emp-industry'), c = g('emp-services');
    const rows = [2009, 2012, 2015, 2018, 2021, 2024].map((y) => ({
      label: String(y),
      parts: [
        { name: 'Agriculture', value: a.series.find(([yy]) => yy === y)[1], color: '#2e7d32' },
        { name: 'Industry', value: b.series.find(([yy]) => yy === y)[1], color: '#1d5fae' },
        { name: 'Services', value: c.series.find(([yy]) => yy === y)[1], color: '#d97706' },
      ],
    }));
    cards.push(chartCard('Workers by sector', 'Share of workers by sector · % · selected years',
      stackedBars(rows, { label: 'Workers by sector' }), sourceLine(a),
      'The three sectors sum to ≈100% each year.'));
    cards.push(chartCard('Unemployment', '% of labour force · ' + yearRange(g('unemployment').series),
      lineChart(g('unemployment').series, { label: 'Unemployment', color: '#dc4a3a' }), sourceLine(g('unemployment')), g('unemployment').note));
    cards.push(chartCard('Labour force', 'People · ' + yearRange(g('labour-force').series),
      lineChart(g('labour-force').series, { label: 'Labour force', color: '#1d5fae' }), sourceLine(g('labour-force'))));
  } else if (t.id === 'poverty') {
    cards.push(chartCard('People in poverty', '% of population · ' + yearRange(g('poverty').series),
      lineChart(g('poverty').series, { label: 'People in poverty', color: '#dc4a3a' }), sourceLine(g('poverty'))));
    cards.push(chartCard('Gini index', 'Index 0–100 · ' + yearRange(g('gini').series),
      lineChart(g('gini').series, { label: 'Gini index', color: '#6d4fc2' }), sourceLine(g('gini')), g('gini').note));
    cards.push(chartCard('Income share of the richest 10%', '% of total income · ' + yearRange(g('income-top10').series),
      barChart(g('income-top10').series, { label: 'Top 10% income share', color: '#d97706' }), sourceLine(g('income-top10'))));
  } else if (t.id === 'health') {
    cards.push(chartCard('Life expectancy', 'Years · ' + yearRange(g('life-expectancy').series),
      lineChart(g('life-expectancy').series, { label: 'Life expectancy', color: '#0e8a7b' }), sourceLine(g('life-expectancy')), g('life-expectancy').note));
    cards.push(chartCard('Under-five mortality', 'Per 1,000 live births · ' + yearRange(g('under5-mortality').series),
      lineChart(g('under5-mortality').series, { label: 'Under-five mortality', color: '#dc4a3a' }), sourceLine(g('under5-mortality'))));
    cards.push(chartCard('Maternal mortality', 'Per 100,000 live births · ' + yearRange(g('maternal-mortality').series),
      lineChart(g('maternal-mortality').series, { label: 'Maternal mortality', color: '#6d4fc2' }), sourceLine(g('maternal-mortality')), g('maternal-mortality').note));
    cards.push(chartCard('Measles immunisation', '% of children 12–23 months · ' + yearRange(g('measles-immun').series),
      barChart(g('measles-immun').series, { label: 'Measles immunisation', color: '#2e7d32' }), sourceLine(g('measles-immun'))));
  } else if (t.id === 'education') {
    cards.push(chartCard('School enrolment', '% · ' + yearRange(g('enrol-tertiary').series),
      multiLineChart([
        { series: g('enrol-primary').series, color: '#1d5fae', name: 'Primary (net)' },
        { series: g('enrol-secondary').series, color: '#0e8a7b', name: 'Secondary (net)' },
        { series: g('enrol-tertiary').series, color: '#d97706', name: 'Tertiary (gross)' },
      ], { label: 'School enrolment' }), sourceLine(g('enrol-tertiary')),
      'Primary and secondary enrolment were last published in 2018; tertiary runs to 2023.'));
    cards.push(chartCard('Adult literacy', '% of population 15+ · ' + yearRange(g('literacy').series),
      lineChart(g('literacy').series, { label: 'Adult literacy', color: '#2e7d32' }), sourceLine(g('literacy')), g('literacy').note));
    cards.push(chartCard('Government education spending', '% of GDP · ' + yearRange(g('education-spending').series),
      barChart(g('education-spending').series, { label: 'Education spending', color: '#6d4fc2' }), sourceLine(g('education-spending')), g('education-spending').note));
  } else if (t.id === 'energy') {
    cards.push(chartCard('Access to electricity', '% of population · ' + yearRange(g('electricity-access').series),
      lineChart(g('electricity-access').series, { label: 'Access to electricity', color: '#d97706' }), sourceLine(g('electricity-access'))));
    cards.push(chartCard('Energy use per capita', 'kg of oil equivalent · ' + yearRange(g('energy-use').series),
      lineChart(g('energy-use').series, { label: 'Energy use', color: '#1d5fae' }), sourceLine(g('energy-use'))));
    cards.push(chartCard('Forest area', '% of land area · ' + yearRange(g('forest-area').series),
      lineChart(g('forest-area').series, { label: 'Forest area', color: '#2e7d32' }), sourceLine(g('forest-area'))));
    cards.push(chartCard('Renewable energy', '% of final energy consumption · ' + yearRange(g('renewable-share').series),
      barChart(g('renewable-share').series, { label: 'Renewable energy', color: '#0e8a7b' }), sourceLine(g('renewable-share')), g('renewable-share').note));
  } else if (t.id === 'technology') {
    cards.push(chartCard('Internet users', '% of population · ' + yearRange(g('internet-users').series),
      lineChart(g('internet-users').series, { label: 'Internet users', color: '#6d4fc2' }), sourceLine(g('internet-users'))));
    cards.push(chartCard('Mobile subscriptions', 'Per 100 people · ' + yearRange(g('mobile-subs').series),
      lineChart(g('mobile-subs').series, { label: 'Mobile subscriptions', color: '#1d5fae' }), sourceLine(g('mobile-subs'))));
    cards.push(chartCard('Fixed broadband subscriptions', 'Per 100 people · ' + yearRange(g('broadband').series),
      barChart(g('broadband').series, { label: 'Fixed broadband', color: '#0e8a7b' }), sourceLine(g('broadband'))));
  }
  return cards.join('');
}

export function renderTopic(id) {
  const t = topicById(id);
  if (!t) return `<p class="empty">Topic not found. <a href="#/">Back to home</a>.</p>`;
  const inds = byTopic(id);
  return `
  <div class="crumbs"><a href="#/">Home</a> › ${t.name}</div>
  <div class="page-head"><h1>${t.icon} ${t.name}</h1><p>${t.blurb} ${inds.length} indicators below, each with its own time series.</p></div>
  <div class="grid charts">${topicCharts(t)}</div>
  <h2 class="section-title">All indicators: ${t.name}</h2>
  <p class="section-sub">Click to see the full series, table, and CSV download.</p>
  <div class="ind-list">${inds.map(indRow).join('')}</div>`;
}
