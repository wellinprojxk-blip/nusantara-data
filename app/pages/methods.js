// pages/methods.js — Metodologi & Sumber: dari mana angka berasal, bagaimana
// situs ini dibangun, apa yang tidak dilakukan, dan daftar lengkap sumber.

import { META, INDICATORS, TOPICS } from '../data/stats.js';
import { yearRange } from '../lib/format.js';

export function renderMethods() {
  const rows = INDICATORS.map((d) => {
    const t = TOPICS.find((x) => x.id === d.topic);
    return `<tr><td>${d.name}</td><td>${t.name}</td><td>${d.wb}</td><td>${yearRange(d.series)}</td><td>${d.series.length} thn</td></tr>`;
  }).join('');
  return `
  <div class="crumbs"><a href="#/">Beranda</a> › Metodologi &amp; Sumber</div>
  <div class="page-head"><h1>Metodologi &amp; Sumber</h1><p>Semua angka di situs ini bisa dilacak ke sumbernya. Tidak ada angka yang ditebak, diperkirakan, atau diisi dari ingatan.</p></div>

  <div class="card"><h3>Dari mana datanya</h3>
    <p>Seluruh 44 indikator diambil dari <b>${META.sourceName}</b> melalui API resminya (<code>api.worldbank.org/v2/country/IDN/indicator/…</code>) pada <b>${META.retrieved}</b>. Bank Dunia menyusun angka-angka ini dari Badan Pusat Statistik (BPS), kementerian terkait, dan badan PBB. Lisensi data: <b>${META.sourceLicense}</b> — bebas dipakai dengan atribusi.</p>
    <p>Verifikasi silang: ${META.crossCheck}</p>
    <p>Piramida penduduk 2024 dihitung dari pangsa kelompok umur per jenis kelamin dikali jumlah penduduk per jenis kelamin (keduanya dari Bank Dunia), dibulatkan ke ribuan terdekat; jumlah laki-laki + perempuan sama dengan total penduduk.</p>
  </div>
  <div style="height:1rem"></div>
  <div class="card"><h3>Apa yang tidak kami lakukan</h3>
    <ul>
      <li><b>Tidak mengisi kekosongan.</b> Tahun yang tidak diterbitkan sumbernya dibiarkan kosong di grafik dan tabel — tidak diinterpolasi, tidak diperkirakan.</li>
      <li><b>Tidak mengubah angka.</b> Nilai ditampilkan apa adanya; hanya dibulatkan untuk keterbacaan (persentase ke 2 desimal, jumlah besar ke bilangan bulat).</li>
      <li><b>Tidak menyalin tampilan siapa pun.</b> Nama, desain, teks, dan ikon situs ini orisinal; hanya angka (fakta) yang diambil dari sumber, dengan atribusi.</li>
      <li><b>Tidak ada jaringan.</b> Situs ini statis: semua file dimuat dari server yang sama, tanpa CDN, font jarak jauh, atau pelacak.</li>
    </ul>
  </div>
  <div style="height:1rem"></div>
  <div class="card"><h3>Catatan per indikator</h3>
    <p>Beberapa indikator berhenti sebelum 2024 karena sumbernya belum menerbitkan angka yang lebih baru, atau hanya menerbitkan tahun survei tertentu. Catatan itu tertulis di halaman indikatornya masing-masing.</p>
    <ul>
      <li>Belanja pendidikan: penurunan setelah 2015 mencerminkan perubahan cakupan pencatatan dalam data Bank Dunia.</li>
      <li>Harapan hidup dan kematian ibu: kenaikan 2020–2021 mencerminkan dampak pandemi COVID-19.</li>
      <li>Partisipasi sekolah dasar/menengah: terakhir diterbitkan 2018; melek huruf dewasa: terakhir 2020.</li>
    </ul>
  </div>
  <div style="height:1rem"></div>
  <div class="card">
    <h3>Daftar sumber lengkap (${INDICATORS.length} indikator)</h3>
    <div class="table-wrap"><table class="data">
      <thead><tr><th style="text-align:left">Indikator</th><th style="text-align:left">Topik</th><th style="text-align:left">Kode WDI</th><th>Rentang</th><th>Data</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <div class="source">Sumber: ${META.sourceName} · ${META.sourceUrl} · Diambil ${META.retrieved} · Lisensi ${META.sourceLicense}.</div>
  </div>`;
}
