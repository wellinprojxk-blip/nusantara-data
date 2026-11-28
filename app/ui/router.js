// router.js — hash router for this single-page site.
// Routes: #/ (home), #/topic/<id>, #/indicator/<id>, #/explorer[?q=],
// #/compare[?a=&b=], #/methodology, #/about. Every page re-renders from
// the data whenever the hash changes; controls that change state fire a
// 'rerender' event.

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
  home: 'Nusantara Data — Indonesia Statistics',
  topic: 'Topic — Nusantara Data',
  indicator: 'Indicator — Nusantara Data',
  explorer: 'Data Explorer — Nusantara Data',
  compare: 'Compare — Nusantara Data',
  methods: 'Methodology & Sources — Nusantara Data',
  about: 'About — Nusantara Data',
};

export function render() {
  const { seg, query } = parseHash();
  const app = document.getElementById('app');
  let html = '', title = TITLES.home, active = '#/', after = null, afterArg = null;
  if (seg.length === 0) {
    html = renderHome(); after = afterHome;
  } else if (seg[0] === 'topic' && seg[1]) {
    html = renderTopic(seg[1]); title = TITLES.topic; active = '#/';
  } else if (seg[0] === 'indicator' && seg[1]) {
    html = renderIndicator(seg[1]); title = TITLES.indicator; active = '#/';
    after = afterIndicator; afterArg = seg[1];
  } else if (seg[0] === 'explorer') {
    html = renderExplorer(query); title = TITLES.explorer; active = '#/explorer'; after = afterExplorer;
  } else if (seg[0] === 'compare') {
    html = renderCompare(query); title = TITLES.compare; active = '#/compare'; after = afterCompare;
  } else if (seg[0] === 'about') {
    html = renderAbout(); title = TITLES.about; active = '#/about';
  } else if (seg[0] === 'methodology') {
    html = renderMethods(); title = TITLES.methods; active = '#/methodology';
  } else {
    html = '<p class="empty">Page not found. <a href="#/">Back to home</a>.</p>';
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
