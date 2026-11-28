# nusantara-data

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/wellinprojxk-blip/nusantara-data/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/wellinprojxk-blip/nusantara-data/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Nusantara Data — portal statistik Indonesia: 44 indikator resmi dari World Bank (World Development Indicators), 2009–2024, dalam delapan topik. Beranda dengan kartu indikator kunci, halaman per topik dengan grafik SVG buatan sendiri (garis, batang, bertumpuk, donat, piramida), Jelajah Data dengan pencarian dan unduh CSV, perbandingan dua indikator, serta halaman Metodologi & Sumber. Statis, tanpa jaringan, responsif di desktop dan HP.

## Run it

```sh
node serve.ts
```

Lalu buka http://localhost:8080/.

## Data

Semua angka diambil dari World Bank WDI API pada 28 November 2026 (UTC), dengan verifikasi silang PDB 2024 terhadap IMF WEO. Tahun yang kosong dibiarkan kosong — tidak diinterpolasi. Lihat `app/pages/methods.js` (halaman Metodologi & Sumber) untuk daftar lengkap.

---

<sub>Entered on [make.fun](https://make.fun/?ref=nimble-kestrel-67&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
