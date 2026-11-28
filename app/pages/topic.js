// pages/topic.js — halaman per topik: grafik beragam + daftar indikator.
// Grafik khusus per topik dipilih agar tiap halaman punya cerita visualnya
// sendiri (piramida di demografi, bertumpuk di pasar kerja, donat di
// demografi, garis ganda di ekonomi).

import { META, TOPICS, PYRAMID_2024, byId, byTopic, latest, topicById } from '../data/stats.js';
import { compact, num, yearRange } from '../lib/format.js';
import { lineChart, barChart, multiLineChart, stackedBars, donutChart, pyramidChart, PALETTE } from '../lib/charts.js';
import { chartCard, seriesTable, sourceLine } from '../ui/components.js';

function indRow(d) {
  const [y, v] = latest(d);
  const val = Math.abs(v) >= 10000 ? compact(v) : num(v);
  return `<a class="ind-row" href="#/indikator/${d.id}">
    <span><span class="nm">${d.name}</span><br><span style="color:#64748b;font-size:.85rem">${d.unit} · ${yearRange(d.series)}</span></span>
    <span><span class="val">${val} ${d.unit}</span> <span class="yr">(${y})</span></span>
  </a>`;
}

function topicCharts(t) {
  const g = (id) => byId(id);
  const cards = [];
  if (t.id === 'demografi') {
    cards.push(chartCard('Piramida penduduk 2024',
      'Tiga kelompok umur × jenis kelamin · jiwa',
      pyramidChart(PYRAMID_2024.bands, { year: 2024 }),
      'World Bank WDI (pangsa umur SP.POP.0014/1564/65UP.MA/FE.ZS × jumlah penduduk SP.POP.TOTL.MA/FE.IN) · 2024',
      'Jumlah per kelompok dihitung dari pangsa × jumlah penduduk per jenis kelamin, dibulatkan ke ribuan terdekat.'));
    const p = g('pop-0-14'), m = g('pop-15-64'), o = g('pop-65plus');
    const [y] = latest(p);
    cards.push(chartCard('Struktur umur ' + y,
      'Pangsa penduduk per kelompok umur · %',
      donutChart([
        { name: '0–14 tahun', value: latest(p)[1], color: '#1d5fae' },
        { name: '15–64 tahun', value: latest(m)[1], color: '#0e8a7b' },
        { name: '65+ tahun', value: latest(o)[1], color: '#d97706' },
      ], { center: latest(m)[1].toFixed(1) + '%', centerSub: 'usia kerja' }),
      sourceLine(p)));
    cards.push(chartCard('Pertumbuhan penduduk', '% per tahun · ' + yearRange(g('pop-growth').series),
      barChart(g('pop-growth').series, { label: 'Pertumbuhan penduduk', color: '#1d5fae' }), sourceLine(g('pop-growth'))));
    cards.push(chartCard('Penduduk perkotaan', '% dari total penduduk · ' + yearRange(g('pop-urban').series),
      lineChart(g('pop-urban').series, { label: 'Penduduk perkotaan', color: '#6d4fc2' }), sourceLine(g('pop-urban'))));
  } else if (t.id === 'ekonomi') {
    cards.push(chartCard('PDB nominal', 'USD · ' + yearRange(g('gdp').series),
      lineChart(g('gdp').series, { label: 'PDB nominal', color: '#1d5fae' }), sourceLine(g('gdp')), g('gdp').note));
    cards.push(chartCard('Pertumbuhan PDB', '% per tahun · ' + yearRange(g('gdp-growth').series),
      barChart(g('gdp-growth').series, { label: 'Pertumbuhan PDB', color: '#0e8a7b' }), sourceLine(g('gdp-growth')), g('gdp-growth').note));
    cards.push(chartCard('Ekspor vs impor', '% dari PDB · ' + yearRange(g('exports').series),
      multiLineChart([
        { series: g('exports').series, color: '#1d5fae', name: 'Ekspor' },
        { series: g('imports').series, color: '#dc4a3a', name: 'Impor' },
      ], { label: 'Ekspor vs impor' }), sourceLine(g('exports'))));
    cards.push(chartCard('Inflasi', '% per tahun · ' + yearRange(g('inflation').series),
      lineChart(g('inflation').series, { label: 'Inflasi', color: '#d97706' }), sourceLine(g('inflation'))));
  } else if (t.id === 'kerja') {
    const a = g('emp-agriculture'), b = g('emp-industry'), c = g('emp-services');
    const rows = [2009, 2012, 2015, 2018, 2021, 2024].map((y) => ({
      label: String(y),
      parts: [
        { name: 'Pertanian', value: a.series.find(([yy]) => yy === y)[1], color: '#2e7d32' },
        { name: 'Industri', value: b.series.find(([yy]) => yy === y)[1], color: '#1d5fae' },
        { name: 'Jasa', value: c.series.find(([yy]) => yy === y)[1], color: '#d97706' },
      ],
    }));
    cards.push(chartCard('Pekerja menurut sektor', 'Pangsa pekerja per sektor · % · tahun terpilih',
      stackedBars(rows, { label: 'Pekerja menurut sektor' }), sourceLine(a),
      'Tiga sektor dijumlahkan ≈100% setiap tahun.'));
    cards.push(chartCard('Pengangguran', '% dari angkatan kerja · ' + yearRange(g('unemployment').series),
      lineChart(g('unemployment').series, { label: 'Pengangguran', color: '#dc4a3a' }), sourceLine(g('unemployment')), g('unemployment').note));
    cards.push(chartCard('Angkatan kerja', 'Jiwa · ' + yearRange(g('labour-force').series),
      lineChart(g('labour-force').series, { label: 'Angkatan kerja', color: '#1d5fae' }), sourceLine(g('labour-force'))));
  } else if (t.id === 'kemiskinan') {
    cards.push(chartCard('Penduduk miskin', '% penduduk · ' + yearRange(g('poverty').series),
      lineChart(g('poverty').series, { label: 'Penduduk miskin', color: '#dc4a3a' }), sourceLine(g('poverty'))));
    cards.push(chartCard('Indeks Gini', 'Indeks 0–100 · ' + yearRange(g('gini').series),
      lineChart(g('gini').series, { label: 'Indeks Gini', color: '#6d4fc2' }), sourceLine(g('gini')), g('gini').note));
    cards.push(chartCard('Pangsa pendapatan 10% terkaya', '% dari total pendapatan · ' + yearRange(g('income-top10').series),
      barChart(g('income-top10').series, { label: 'Pangsa 10% terkaya', color: '#d97706' }), sourceLine(g('income-top10'))));
  } else if (t.id === 'kesehatan') {
    cards.push(chartCard('Harapan hidup', 'Tahun · ' + yearRange(g('life-expectancy').series),
      lineChart(g('life-expectancy').series, { label: 'Harapan hidup', color: '#0e8a7b' }), sourceLine(g('life-expectancy')), g('life-expectancy').note));
    cards.push(chartCard('Kematian balita', 'Per 1.000 kelahiran hidup · ' + yearRange(g('under5-mortality').series),
      lineChart(g('under5-mortality').series, { label: 'Kematian balita', color: '#dc4a3a' }), sourceLine(g('under5-mortality'))));
    cards.push(chartCard('Kematian ibu', 'Per 100.000 kelahiran hidup · ' + yearRange(g('maternal-mortality').series),
      lineChart(g('maternal-mortality').series, { label: 'Kematian ibu', color: '#6d4fc2' }), sourceLine(g('maternal-mortality')), g('maternal-mortality').note));
    cards.push(chartCard('Imunisasi campak', '% anak 12–23 bulan · ' + yearRange(g('measles-immun').series),
      barChart(g('measles-immun').series, { label: 'Imunisasi campak', color: '#2e7d32' }), sourceLine(g('measles-immun'))));
  } else if (t.id === 'pendidikan') {
    cards.push(chartCard('Partisipasi sekolah', '% · ' + yearRange(g('enrol-tertiary').series),
      multiLineChart([
        { series: g('enrol-primary').series, color: '#1d5fae', name: 'Dasar (neto)' },
        { series: g('enrol-secondary').series, color: '#0e8a7b', name: 'Menengah (neto)' },
        { series: g('enrol-tertiary').series, color: '#d97706', name: 'Tinggi (bruto)' },
      ], { label: 'Partisipasi sekolah' }), sourceLine(g('enrol-tertiary')),
      'Partisipasi dasar dan menengah terakhir diterbitkan 2018; tinggi sampai 2023.'));
    cards.push(chartCard('Melek huruf dewasa', '% penduduk 15+ · ' + yearRange(g('literacy').series),
      lineChart(g('literacy').series, { label: 'Melek huruf dewasa', color: '#2e7d32' }), sourceLine(g('literacy')), g('literacy').note));
    cards.push(chartCard('Belanja pendidikan pemerintah', '% dari PDB · ' + yearRange(g('education-spending').series),
      barChart(g('education-spending').series, { label: 'Belanja pendidikan', color: '#6d4fc2' }), sourceLine(g('education-spending')), g('education-spending').note));
  } else if (t.id === 'energi') {
    cards.push(chartCard('Akses listrik', '% penduduk · ' + yearRange(g('electricity-access').series),
      lineChart(g('electricity-access').series, { label: 'Akses listrik', color: '#d97706' }), sourceLine(g('electricity-access'))));
    cards.push(chartCard('Konsumsi energi per kapita', 'Kg setara minyak · ' + yearRange(g('energy-use').series),
      lineChart(g('energy-use').series, { label: 'Konsumsi energi', color: '#1d5fae' }), sourceLine(g('energy-use'))));
    cards.push(chartCard('Luas hutan', '% dari luas daratan · ' + yearRange(g('forest-area').series),
      lineChart(g('forest-area').series, { label: 'Luas hutan', color: '#2e7d32' }), sourceLine(g('forest-area'))));
    cards.push(chartCard('Energi terbarukan', '% dari konsumsi energi akhir · ' + yearRange(g('renewable-share').series),
      barChart(g('renewable-share').series, { label: 'Energi terbarukan', color: '#0e8a7b' }), sourceLine(g('renewable-share')), g('renewable-share').note));
  } else if (t.id === 'teknologi') {
    cards.push(chartCard('Pengguna internet', '% penduduk · ' + yearRange(g('internet-users').series),
      lineChart(g('internet-users').series, { label: 'Pengguna internet', color: '#6d4fc2' }), sourceLine(g('internet-users'))));
    cards.push(chartCard('Langganan seluler', 'Per 100 penduduk · ' + yearRange(g('mobile-subs').series),
      lineChart(g('mobile-subs').series, { label: 'Langganan seluler', color: '#1d5fae' }), sourceLine(g('mobile-subs'))));
    cards.push(chartCard('Langganan pita lebar tetap', 'Per 100 penduduk · ' + yearRange(g('broadband').series),
      barChart(g('broadband').series, { label: 'Pita lebar tetap', color: '#0e8a7b' }), sourceLine(g('broadband'))));
  }
  return cards.join('');
}

export function renderTopic(id) {
  const t = topicById(id);
  if (!t) return `<p class="empty">Topik tidak ditemukan. <a href="#/">Kembali ke beranda</a>.</p>`;
  const inds = byTopic(id);
  return `
  <div class="crumbs"><a href="#/">Beranda</a> › ${t.name}</div>
  <div class="page-head"><h1>${t.icon} ${t.name}</h1><p>${t.blurb} ${inds.length} indikator di bawah ini, masing-masing dengan deret waktunya sendiri.</p></div>
  <div class="grid charts">${topicCharts(t)}</div>
  <h2 class="section-title">Semua indikator: ${t.name}</h2>
  <p class="section-sub">Klik untuk melihat deret lengkap, tabel, dan unduhan CSV.</p>
  <div class="ind-list">${inds.map(indRow).join('')}</div>`;
}
