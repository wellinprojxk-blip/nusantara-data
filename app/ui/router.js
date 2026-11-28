// router.js — perute hash untuk situs satu halaman ini.
// Rute: #/ (beranda), #/topik/<id>, #/indikator/<id>, #/jelajah[?q=],
// #/banding[?a=&b=], #/metodologi, #/tentang. Setiap halaman dirender
// ulang dari data setiap kali hash berubah; kontrol yang mengubah keadaan
// memicu event 'rerender'.

import { header, footer } from '../ui/components.js';
import { renderHome, afterHome } from '../pages/home.js';
import { renderTopic } from '../pages/topic.js';
import { renderIndicator, afterIndicator } from '../pages/indicator.js';
import { renderExplorer, afterExplorer } from '../pages/explorer.js';
import { renderCompare, afterCompare } from '../pages/compare.js';
import { renderMethods } from '../pages/methods.js';
import { renderAbout } from '../pages/about.js';

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = raw.split('?');
  const seg = pathPart.split('/').filter(Boolean);
  const query = {};
  if (queryPart) for (const kv of queryPart.split('&')) {
    const [k, v] = kv.split('=');
    if (k) query[decodeURIComponent(k)] = v ? decodeURIComponent(v) : '';
  }
  return { seg, query };
}

const TITLES = {
  home: 'Nusantara Data — Statistik Indonesia',
  topic: 'Topik — Nusantara Data',
  indicator: 'Indikator — Nusantara Data',
  explorer: 'Jelajah Data — Nusantara Data',
  compare: 'Bandingkan — Nusantara Data',
  methods: 'Metodologi & Sumber — Nusantara Data',
  about: 'Tentang — Nusantara Data',
};

export function render() {
  const { seg, query } = parseHash();
  const app = document.getElementById('app');
  let html = '', title = TITLES.home, active = '#/', after = null, afterArg = null;
  if (seg.length === 0) {
    html = renderHome(); after = afterHome;
  } else if (seg[0] === 'topik' && seg[1]) {
    html = renderTopic(seg[1]); title = TITLES.topic; active = '#/';
  } else if (seg[0] === 'indikator' && seg[1]) {
    html = renderIndicator(seg[1]); title = TITLES.indicator; active = '#/';
    after = afterIndicator; afterArg = seg[1];
  } else if (seg[0] === 'jelajah') {
    html = renderExplorer(query); title = TITLES.explorer; active = '#/jelajah'; after = afterExplorer;
  } else if (seg[0] === 'banding') {
    html = renderCompare(query); title = TITLES.compare; active = '#/banding'; after = afterCompare;
  } else if (seg[0] === 'metodologi') {
    html = renderMethods(); title = TITLES.methods; active = '#/metodologi';
  } else if (seg[0] === 'tentang') {
    html = renderAbout(); title = TITLES.about; active = '#/tentang';
  } else {
    html = '<p class="empty">Halaman tidak ditemukan. <a href="#/">Kembali ke beranda</a>.</p>';
  }
  document.title = title;
  app.innerHTML = header(active) + '<main class="wrap">' + html + '</main>' + footer();
  window.scrollTo({ top: 0 });
  if (after) after(afterArg);
}

export function initRouter() {
  window.addEventListener('hashchange', render);
  window.addEventListener('rerender', render);
  render();
}
