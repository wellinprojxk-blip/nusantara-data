// pages/about.js — Tentang situs ini + glosarium istilah statistik.

import { META, INDICATORS } from '../data/stats.js';

const GLOSSARY = [
  ['PDB', 'Produk Domestik Bruto — nilai seluruh barang dan jasa yang dihasilkan suatu negara dalam setahun.'],
  ['PDB per kapita', 'PDB dibagi jumlah penduduk — ukuran kasar rata-rata kemakmuran per orang.'],
  ['PPP', 'Paritas daya beli — penyesuaian yang membuat perbandingan antarnegara memperhitungkan perbedaan harga.'],
  ['Inflasi', 'Kenaikan harga barang dan jasa secara umum, diukur dari indeks harga konsumen.'],
  ['Indeks Gini', 'Ukuran ketimpangan pendapatan, 0 (semua sama) sampai 100 (satu orang menguasai semuanya).'],
  ['Garis kemiskinan nasional', 'Batas pengeluaran minimum versi BPS untuk hidup layak; di bawahnya seseorang dihitung miskin.'],
  ['Angkatan kerja', 'Penduduk usia kerja yang bekerja atau sedang mencari pekerjaan.'],
  ['Harapan hidup', 'Rata-rata tahun yang diperkirakan dijalani bayi yang lahir pada tahun itu, bila kondisi kesehatan tidak berubah.'],
  ['Partisipasi sekolah (neto)', 'Persen anak usia sekolah yang benar-benar bersekolah di jenjang itu.'],
  ['Partisipasi (bruto)', 'Persen penduduk usia sekolah yang bersekolah, termasuk yang lebih tua/muda dari usia resmi jenjang itu.'],
  ['Energi terbarukan', 'Pangsa energi dari sumber yang pulih dengan sendirinya (air, surya, angin, panas bumi, biomassa).'],
];

export function renderAbout() {
  const terms = GLOSSARY.map(([t, d]) => `<tr><td style="text-align:left"><b>${t}</b></td><td style="text-align:left">${d}</td></tr>`).join('');
  return `
  <div class="crumbs"><a href="#/">Beranda</a> › Tentang</div>
  <div class="page-head"><h1>Tentang Nusantara Data</h1>
  <p>Situs ini dibuat untuk menjawab satu pertanyaan sederhana: bagaimana keadaan Indonesia, dalam angka yang bisa diperiksa siapa saja?</p></div>
  <div class="card"><h3>Apa itu Nusantara Data</h3>
    <p><b>Nusantara Data</b> adalah portal statistik Indonesia yang independen dan orisinal — bukan situs resmi pemerintah, bukan salinan dari situs mana pun. Situs ini menyajikan ${INDICATORS.length} indikator dari ${META.sourceName}, mencakup delapan topik: penduduk, ekonomi, pasar kerja, kemiskinan, kesehatan, pendidikan, energi, dan teknologi.</p>
    <p>Situs ini statis dan bekerja sepenuhnya tanpa jaringan: tidak ada pelacak, tidak ada iklan, tidak ada akun. Semua grafik digambar dari data yang tersimpan di situs ini sendiri.</p>
    <p>Dibangun untuk bounty “Make the best national statistics site” di make.fun, November 2026.</p>
  </div>
  <div style="height:1rem"></div>
  <div class="card"><h3>Cara memakai situs ini</h3>
    <ul>
      <li><b>Beranda</b> — delapan indikator kunci dan sorotan empat grafik.</li>
      <li><b>Topik</b> — halaman per topik dengan grafik dan daftar indikator lengkap.</li>
      <li><b>Jelajah Data</b> — cari indikator, atur rentang tahun dan jenis grafik, unduh CSV.</li>
      <li><b>Bandingkan</b> — dua indikator dalam satu grafik dan tabel berdampingan.</li>
      <li><b>Metodologi &amp; Sumber</b> — dari mana setiap angka berasal dan apa yang tidak dilakukan.</li>
    </ul>
  </div>
  <div style="height:1rem"></div>
  <div class="card"><h3>Glosarium</h3>
    <div class="table-wrap"><table class="data"><tbody>${terms}</tbody></table></div>
  </div>`;
}
