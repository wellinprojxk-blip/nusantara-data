// format.js — pemformatan angka, satuan, dan perubahan untuk situs ini.
// Semua angka ditampilkan dalam Bahasa Indonesia (pemisah ribuan titik,
// desimal koma), sesuai konvensi yang dipakai BPS.

const nfInt = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Angka besar dipadatkan: 283.487.931 -> "283,5 jt"; 1.396.301.788.462 -> "1,40 T".
export function compact(n) {
  const a = Math.abs(n);
  if (a >= 1e12) return nf2.format(n / 1e12).replace(',00', '') + ' T';
  if (a >= 1e9) return nf2.format(n / 1e9).replace(',00', '') + ' M';
  if (a >= 1e6) return nf1.format(n / 1e6) + ' jt';
  if (a >= 1e3) return nfInt.format(n);
  return nf2.format(n);
}

// Nilai penuh dengan pemisah ribuan, mis. 283.487.931.
export function full(n) { return nfInt.format(n); }

// Nilai dengan 1–2 desimal sesuai besarnya.
export function num(n) {
  const a = Math.abs(n);
  if (a >= 1000) return nfInt.format(Math.round(n));
  if (a >= 10) return nf1.format(n);
  return nf2.format(n);
}

// Nilai + satuan, mis. "71,29 tahun".
export function withUnit(n, unit) { return num(n) + ' ' + unit; }

// Perubahan tahunan terakhir: "+0,81 poin" / "−2,07 poin" / null bila tak ada.
export function changeText(delta) {
  if (delta === null || delta === undefined) return null;
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : '';
  return sign + nf2.format(Math.abs(delta)).replace(',00', '') + ' poin';
}

// Arah perubahan untuk pewarnaan: 'up' | 'down' | 'flat' | null.
export function changeDir(delta) {
  if (delta === null || delta === undefined) return null;
  if (delta > 0.005) return 'up';
  if (delta < -0.005) return 'down';
  return 'flat';
}

// Tahun terakhir suatu deret, mis. 2024.
export function lastYear(series) { return series[series.length - 1][0]; }

// Rentang tahun deret, mis. "2009–2024".
export function yearRange(series) {
  if (!series.length) return 'belum tersedia';
  const a = series[0][0], b = series[series.length - 1][0];
  return a === b ? String(a) : a + '–' + b;
}

// Jumlah tahun dengan data (bukan rentang), untuk label "16 tahun data".
export function yearCount(series) { return series.length; }
