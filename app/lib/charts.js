// charts.js — pustaka grafik SVG buatan sendiri (tanpa pustaka luar).
// Setiap fungsi mengembalikan string SVG yang siap disisipkan. Semua grafik
// memakai sumbu dan tick yang rapi, label nilai, dan <title> untuk tooltip
// bawaan peramban. Warna memakai palet situs (lihat styles/main.css).

const C = {
  blue: '#1d5fae', teal: '#0e8a7b', amber: '#d97706', coral: '#dc4a3a',
  green: '#2e7d32', purple: '#6d4fc2', grey: '#64748b', light: '#e2e8f0',
  male: '#1d5fae', female: '#c2577a',
};

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

// Tick "cantik" untuk sumbu: membulatkan langkah ke 1/2/5 × 10^n.
export function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min, step0 = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const norm = step0 / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step * 0.5; v += step) ticks.push(v);
  return { lo, hi, step, ticks };
}

// Format angka sumbu: padat, tanpa desimal bila besar.
export function axisNum(v) {
  const a = Math.abs(v);
  if (a >= 1e12) return (v / 1e12).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' T';
  if (a >= 1e9) return (v / 1e9).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' M';
  if (a >= 1e6) return (v / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (a >= 1000) return v.toLocaleString('id-ID', { maximumFractionDigits: 0 });
  if (Number.isInteger(v)) return String(v);
  return v.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

// Kerangka sumbu: grid, tick Y, label tahun X. Mengembalikan {svg, x, y} helper.
function frame(w, h, pad, yTicks, xLabels, yFmt) {
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const y = (v) => pad.t + ih - ((v - yTicks.lo) / (yTicks.hi - yTicks.lo)) * ih;
  let s = '';
  for (const t of yTicks.ticks) {
    const yy = y(t);
    s += `<line x1="${pad.l}" y1="${yy}" x2="${w - pad.r}" y2="${yy}" stroke="${C.light}" stroke-width="1"/>`;
    s += `<text x="${pad.l - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${C.grey}">${esc(yFmt(t))}</text>`;
  }
  const n = xLabels.length;
  xLabels.forEach((lab, i) => {
    const xx = pad.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw);
    s += `<text x="${xx}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${C.grey}">${esc(lab)}</text>`;
  });
  s += `<line x1="${pad.l}" y1="${h - pad.b}" x2="${w - pad.r}" y2="${h - pad.b}" stroke="#94a3b8" stroke-width="1"/>`;
  return { svg: s, x: (i) => pad.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw), y, iw, ih };
}

// Grafik garis ganda (dua deret dalam satu sumbu, mis. ekspor vs impor).
// seriesList: [{series, color, name}]
export function multiLineChart(seriesList, opts = {}) {
  const w = opts.w || 560, h = opts.h || 260;
  const pad = { t: 14, r: 12, b: 26, l: 64 };
  const all = seriesList.flatMap((s) => s.series.map((p) => p[1]));
  const min = Math.min(...all), max = Math.max(...all);
  const yt = niceTicks(min - (max - min) * 0.08, max + (max - min) * 0.08);
  const labels = seriesList[0].series.map((p) => String(p[0]));
  const f = frame(w, h, pad, yt, labels, axisNum);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik garis ganda ${esc(opts.label || '')}">`;
  s += f.svg;
  for (const item of seriesList) {
    const pts = item.series.map((p, i) => [f.x(i), f.y(p[1])]);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    s += `<path d="${d}" fill="none" stroke="${item.color}" stroke-width="2.5" stroke-linejoin="round"/>`;
    pts.forEach((p, i) => {
      s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" fill="#fff" stroke="${item.color}" stroke-width="2"><title>${item.series[i][0]} — ${item.name}: ${axisNum(item.series[i][1])}</title></circle>`;
    });
  }
  return s + '</svg>';
}

// Grafik garis (satu deret) dengan area.
export function lineChart(series, opts = {}) {
  const w = opts.w || 560, h = opts.h || 260;
  const pad = { t: 14, r: 12, b: 26, l: 64 };
  const vals = series.map((p) => p[1]);
  const min = Math.min(...vals), max = Math.max(...vals);
  const yt = niceTicks(min - (max - min) * 0.08, max + (max - min) * 0.08);
  const labels = series.map((p) => String(p[0]));
  const f = frame(w, h, pad, yt, labels, axisNum);
  const pts = series.map((p, i) => [f.x(i), f.y(p[1])]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const color = opts.color || C.blue;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik garis ${esc(opts.label || '')}" preserveAspect-ratio="xMidYMid meet">`;
  s += f.svg;
  if (opts.area !== false) {
    const base = f.y(yt.lo);
    s += `<path d="${line} L${pts[pts.length - 1][0].toFixed(1)} ${base} L${pts[0][0].toFixed(1)} ${base} Z" fill="${color}" fill-opacity="0.10"/>`;
  }
  s += `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  pts.forEach((p, i) => {
    s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="#fff" stroke="${color}" stroke-width="2"><title>${series[i][0]}: ${axisNum(series[i][1])} ${esc(opts.unit || '')}</title></circle>`;
  });
  const last = series[series.length - 1];
  s += `<text x="${pts[pts.length - 1][0] - 4}" y="${pts[pts.length - 1][1] - 10}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${axisNum(last[1])}</text>`;
  return s + '</svg>';
}

// Grafik batang vertikal (untuk deret waktu atau kategori).
export function barChart(series, opts = {}) {
  const w = opts.w || 560, h = opts.h || 260;
  const pad = { t: 22, r: 12, b: 26, l: 64 };
  const vals = series.map((p) => p[1]);
  const min = Math.min(0, ...vals), max = Math.max(...vals);
  const yt = niceTicks(min, max + (max - min) * 0.12);
  const labels = series.map((p) => String(p[0]));
  const f = frame(w, h, pad, yt, labels, axisNum);
  const n = series.length, slot = f.iw / n, bw = Math.min(34, slot * 0.62);
  const color = opts.color || C.teal;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik batang ${esc(opts.label || '')}">`;
  s += f.svg;
  const zeroY = f.y(0);
  series.forEach((p, i) => {
    const x = f.x(i) - bw / 2, yv = f.y(p[1]);
    const top = Math.min(yv, zeroY), ht = Math.abs(zeroY - yv);
    const fill = p[1] < 0 ? C.coral : color;
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(ht, 1).toFixed(1)}" rx="2" fill="${fill}"><title>${p[0]}: ${axisNum(p[1])} ${esc(opts.unit || '')}</title></rect>`;
    if (opts.showValues) s += `<text x="${f.x(i)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="${C.grey}">${axisNum(p[1])}</text>`;
  });
  return s + '</svg>';
}

// Grafik batang bertumpuk 100% (untuk komposisi, mis. sektor pekerjaan).
// rows: [{label, parts: [{name, value, color}]}]
export function stackedBars(rows, opts = {}) {
  const w = opts.w || 560, h = opts.h || 260;
  const pad = { t: 16, r: 12, b: 26, l: 44 };
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const n = rows.length, slot = iw / n, bw = Math.min(40, slot * 0.6);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik batang bertumpuk ${esc(opts.label || '')}">`;
  for (let g = 0; g <= 4; g++) {
    const yy = pad.t + (ih * g) / 4;
    s += `<line x1="${pad.l}" y1="${yy}" x2="${w - pad.r}" y2="${yy}" stroke="${C.light}"/>`;
    s += `<text x="${pad.l - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${C.grey}">${100 - g * 25}%</text>`;
  }
  rows.forEach((r, i) => {
    const cx = pad.l + slot * i + slot / 2, x = cx - bw / 2;
    let acc = 0;
    for (const p of r.parts) {
      const ht = (p.value / 100) * ih;
      const y = pad.t + ih - ((acc + p.value) / 100) * ih;
      s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${ht.toFixed(1)}" fill="${p.color}"><title>${r.label} — ${p.name}: ${p.value.toFixed(1)}%</title></rect>`;
      acc += p.value;
    }
    s += `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${C.grey}">${esc(r.label)}</text>`;
  });
  return s + '</svg>';
}

// Donat (untuk komposisi satu tahun). parts: [{name, value, color}]
export function donutChart(parts, opts = {}) {
  const size = opts.size || 220, th = opts.thickness || 34;
  const cx = size / 2, cy = size / 2, r = size / 2 - 6, r2 = r - th;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Grafik donat ${esc(opts.label || '')}" width="${size}" height="${size}">`;
  let a0 = -Math.PI / 2;
  for (const p of parts) {
    const frac = p.value / total, a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r2 * Math.cos(a1), y2 = cy + r2 * Math.sin(a1);
    const x3 = cx + r2 * Math.cos(a0), y3 = cy + r2 * Math.sin(a0);
    s += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} A${r2} ${r2} 0 ${large} 0 ${x3.toFixed(1)} ${y3.toFixed(1)} Z" fill="${p.color}"><title>${esc(p.name)}: ${p.value.toFixed(1)}%</title></path>`;
    a0 = a1;
  }
  s += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">${esc(opts.center || '')}</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${C.grey}">${esc(opts.centerSub || '')}</text>`;
  return s + '</svg>';
}

// Piramida penduduk (tiga kelompok umur × jenis kelamin).
// bands: [{label, male, female}] — jumlah jiwa; male digambar ke kiri.
// Label kelompok di kolom kiri; nilai di dalam batang bila muat, bila tidak
// di luar batang.
export function pyramidChart(bands, opts = {}) {
  const w = opts.w || 560, h = opts.h || 220;
  const pad = { t: 26, r: 16, b: 24, l: 92 };
  const iw = w - pad.l - pad.r, half = iw / 2;
  const maxV = Math.max(...bands.flatMap((b) => [b.male, b.female]));
  const rowH = (h - pad.t - pad.b) / bands.length;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Piramida penduduk ${opts.year || ''}">`;
  s += `<text x="${pad.l + half / 2}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="${C.male}">Laki-laki</text>`;
  s += `<text x="${w - pad.r - half / 2}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="${C.female}">Perempuan</text>`;
  bands.forEach((b, i) => {
    const y = pad.t + i * rowH + 4, bh = rowH - 10;
    const mw = (b.male / maxV) * half, fw = (b.female / maxV) * half;
    const cx = pad.l + half;
    const midY = y + bh / 2 + 4;
    s += `<text x="${pad.l - 8}" y="${midY}" text-anchor="end" font-size="11.5" font-weight="600" fill="#0f172a">${esc(b.label)}</text>`;
    s += `<rect x="${(cx - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="${bh}" rx="2" fill="${C.male}"><title>${b.label} laki-laki: ${axisNum(b.male)} jiwa</title></rect>`;
    s += `<rect x="${cx}" y="${y}" width="${fw.toFixed(1)}" height="${bh}" rx="2" fill="${C.female}"><title>${b.label} perempuan: ${axisNum(b.female)} jiwa</title></rect>`;
    if (mw >= 52) s += `<text x="${cx - 6}" y="${midY}" text-anchor="end" font-size="11.5" font-weight="700" fill="#fff">${axisNum(b.male)}</text>`;
    else s += `<text x="${cx - mw - 6}" y="${midY}" text-anchor="end" font-size="11.5" font-weight="600" fill="#0f172a">${axisNum(b.male)}</text>`;
    if (fw >= 52) s += `<text x="${cx + 6}" y="${midY}" font-size="11.5" font-weight="700" fill="#fff">${axisNum(b.female)}</text>`;
    else s += `<text x="${cx + fw + 6}" y="${midY}" font-size="11.5" font-weight="600" fill="#0f172a">${axisNum(b.female)}</text>`;
  });
  return s + '</svg>';
}

// Sparkline kecil untuk kartu beranda.
export function sparkline(series, opts = {}) {
  const w = opts.w || 180, h = opts.h || 44;
  const vals = series.map((p) => p[1]);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  const pts = series.map((p, i) => [
    2 + (i / (series.length - 1)) * (w - 4),
    h - 4 - ((p[1] - min) / span) * (h - 8),
  ]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const color = opts.color || C.blue;
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Sparkline"><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/><circle cx="${pts[pts.length - 1][0].toFixed(1)}" cy="${pts[pts.length - 1][1].toFixed(1)}" r="3" fill="${color}"/></svg>`;
}

export const PALETTE = [C.blue, C.teal, C.amber, C.coral, C.green, C.purple];
