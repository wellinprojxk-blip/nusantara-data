// format.js — number, unit, and change formatting for this site.
// All figures are shown in English (thousands comma, decimal point),
// following the convention used by the World Bank.

const nfInt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Large numbers compacted: 283,487,931 -> "283.5 M"; 1,396,301,788,462 -> "1.40 T".
export function compact(n) {
  const a = Math.abs(n);
  if (a >= 1e12) return nf2.format(n / 1e12).replace('.00', '') + ' T';
  if (a >= 1e9) return nf2.format(n / 1e9).replace('.00', '') + ' B';
  if (a >= 1e6) return nf1.format(n / 1e6) + ' M';
  if (a >= 1e3) return nfInt.format(n);
  return nf2.format(n);
}

// Full value with thousands separators, e.g. 283,487,931.
export function full(n) { return nfInt.format(n); }

// Value with 1–2 decimals depending on size.
export function num(n) {
  const a = Math.abs(n);
  if (a >= 1000) return nfInt.format(Math.round(n));
  if (a >= 10) return nf1.format(n);
  return nf2.format(n);
}

// Value + unit, e.g. "71.29 years".
export function withUnit(n, unit) { return num(n) + ' ' + unit; }

// Latest year-on-year change: "+0.81 points" / "−2.07 points" / null when missing.
export function changeText(delta) {
  if (delta === null || delta === undefined) return null;
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : '';
  return sign + nf2.format(Math.abs(delta)).replace('.00', '') + ' points';
}

// Direction of change for colouring: 'up' | 'down' | 'flat' | null.
export function changeDir(delta) {
  if (delta === null || delta === undefined) return null;
  if (delta > 0.005) return 'up';
  if (delta < -0.005) return 'down';
  return 'flat';
}

// Last year of a series, e.g. 2024.
export function lastYear(series) { return series[series.length - 1][0]; }

// Year range of a series, e.g. "2009–2024".
export function yearRange(series) {
  if (!series.length) return 'not available';
  const a = series[0][0], b = series[series.length - 1][0];
  return a === b ? String(a) : a + '–' + b;
}

// Number of years with data (not the span), for labels like "16 years of data".
export function yearCount(series) { return series.length; }
