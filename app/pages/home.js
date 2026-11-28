// pages/home.js — beranda: ringkasan negara, kartu indikator kunci,
// kartu topik, dan empat grafik sorotan.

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
    <a class="card topic-card" href="#/topik/${t.id}">
      <div class="topic-icon" aria-hidden="true">${t.icon}</div>
      <h3>${t.name}</h3>
      <p>${t.blurb}</p>
      <div class="topic-count">${t.count} indikator →</div>
    </a>`).join('');

  const gdpInd = byId('gdp-growth'), pov = byId('poverty'), net = byId('internet-users');
  const charts = [
    chartCard('Pertumbuhan PDB', 'Tahunan, % · ' + yearRange(gdpInd.series),
      barChart(gdpInd.series, { label: 'Pertumbuhan PDB', color: '#0e8a7b', showValues: false }),
      sourceLine(gdpInd), gdpInd.note),
    chartCard('Jumlah penduduk', 'Jiwa · ' + yearRange(pop.series),
      lineChart(pop.series, { label: 'Jumlah penduduk', color: '#1d5fae' }),
      sourceLine(pop)),
    chartCard('Penduduk miskin', '% penduduk · garis kemiskinan nasional · ' + yearRange(pov.series),
      lineChart(pov.series, { label: 'Penduduk miskin', color: '#dc4a3a' }),
      sourceLine(pov)),
    chartCard('Pengguna internet', '% penduduk · ' + yearRange(net.series),
      lineChart(net.series, { label: 'Pengguna internet', color: '#6d4fc2' }),
      sourceLine(net)),
  ].join('');

  return `
  <section class="hero">
    <h1>Indonesia dalam angka</h1>
    <p>${compact(popV)} jiwa tinggal di kepulauan terbesar di dunia. PDB ${compact(gdpV)} dolar AS, tumbuh 5,03% pada ${gdpY}. Situs ini menyajikan 44 indikator resmi dari ${META.sourceName} — gratis, terbuka, dan bisa dijelajahi tanpa akun.</p>
    <div class="meta">Data terakhir: <b>${popY}</b> · ${META.sourceName} · Diambil ${META.retrieved} · <a href="#/metodologi" style="color:#fff;text-decoration:underline">Lihat sumber &amp; metode</a></div>
  </section>

  <h2 class="section-title">Indikator kunci</h2>
  <p class="section-sub">Nilai terbaru dari delapan indikator yang paling sering dicari. Klik kartu untuk melihat deret lengkapnya.</p>
  <div class="grid kpi">${kpis}</div>

  <h2 class="section-title">Jelajahi per topik</h2>
  <p class="section-sub">Delapan topik, 44 indikator, deret 2009–2024 bila tersedia.</p>
  <div class="grid topics">${topics}</div>

  <h2 class="section-title">Sorotan</h2>
  <p class="section-sub">Empat cerita dari data: ekonomi yang pulih, penduduk yang terus tumbuh, kemiskinan yang turun, dan internet yang merambah.</p>
  <div class="grid charts">${charts}</div>

  <h2 class="section-title">Cari indikator</h2>
  <p class="section-sub">Ketik kata kunci — mis. “inflasi”, “kemiskinan”, atau “internet” — lalu bandingkan dan unduh datanya.</p>
  <div class="controls">
    <div class="field search-box"><label for="home-search">Cari indikator</label>
      <input id="home-search" type="text" placeholder="mis. inflasi, PDB, melek huruf…" autocomplete="off"></div>
    <button class="btn teal" id="home-search-go" type="button">Cari</button>
    <a class="btn ghost" href="#/jelajah">Buka Jelajah Data</a>
  </div>`;
}

// Perilaku beranda: tombol cari melompat ke Jelajah Data dengan kata kunci.
export function afterHome() {
  const input = document.getElementById('home-search');
  const go = document.getElementById('home-search-go');
  if (!input || !go) return;
  const jump = () => {
    const q = encodeURIComponent(input.value.trim());
    location.hash = '#/jelajah' + (q ? '?q=' + q : '');
  };
  go.addEventListener('click', jump);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') jump(); });
}
