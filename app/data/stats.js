// Data statistik nasional Indonesia — file data buatan sendiri untuk situs ini.
//
// Sumber: World Bank, World Development Indicators (WDI), diambil lewat
// api.worldbank.org/v2/country/IDN/indicator/<kode>?format=json pada
// 2026-11-28 (UTC). WDI menyusun angka dari Badan Pusat Statistik (BPS),
// kementerian, dan badan PBB. Lisensi data: CC BY 4.0 (atribusi World Bank).
// Verifikasi silang: PDB nominal 2024 menurut IMF World Economic Outlook
// (USD 1.396,3 miliar) sama dengan angka World Bank (USD 1.396.301.788.462).
// Jumlah penduduk laki-laki + perempuan 2024 (142.407.916 + 141.080.015)
// sama dengan total penduduk (283.487.931).
//
// Aturan penulisan: nilai apa adanya seperti yang diterbitkan; tahun yang
// kosong dibiarkan kosong (tidak diinterpolasi, tidak diperkirakan).
// Persentase dibulatkan ke 2 desimal; jumlah orang dan dolar AS dibulatkan
// ke bilangan bulat. Piramida 2024 dihitung dari pangsa kelompok umur per
// jenis kelamin dikali jumlah penduduk per jenis kelamin (lihat catatan).

export const META = {
  country: 'Indonesia',
  countryCode: 'IDN',
  siteName: 'Nusantara Data',
  tagline: 'Statistik Indonesia, terbuka untuk semua',
  retrieved: '2026-11-28',
  retrievedNote: 'Diambil 28 November 2026 (UTC) dari World Bank WDI API; silang dengan IMF WEO untuk PDB 2024.',
  sourceName: 'World Bank — World Development Indicators',
  sourceUrl: 'https://data.worldbank.org/country/indonesia',
  sourceLicense: 'CC BY 4.0',
  crossCheck: 'PDB 2024: IMF WEO USD 1.396,3 miliar = World Bank USD 1.396.301.788.462. Penduduk 2024: laki-laki + perempuan = total.',
};

export const TOPICS = [
  { id: 'demografi', name: 'Penduduk & Demografi', icon: '◉', blurb: 'Jumlah, pertumbuhan, struktur umur, dan urbanisasi.' },
  { id: 'ekonomi', name: 'Ekonomi', icon: '⬢', blurb: 'PDB, pertumbuhan, inflasi, perdagangan, dan investasi.' },
  { id: 'kerja', name: 'Pasar Kerja', icon: '⚒', blurb: 'Pengangguran, angkatan kerja, dan lapangan pekerjaan.' },
  { id: 'kemiskinan', name: 'Kemiskinan & Ketimpangan', icon: '⚖', blurb: 'Kemiskinan, kesenjangan pendapatan, dan distribusi.' },
  { id: 'kesehatan', name: 'Kesehatan', icon: '✚', blurb: 'Harapan hidup, kematian ibu dan anak, dan layanan kesehatan.' },
  { id: 'pendidikan', name: 'Pendidikan', icon: '✎', blurb: 'Partisipasi sekolah, melek huruf, dan belanja pendidikan.' },
  { id: 'energi', name: 'Energi & Lingkungan', icon: '♻', blurb: 'Energi, listrik, hutan, dan energi terbarukan.' },
  { id: 'teknologi', name: 'Teknologi & Infrastruktur', icon: '⌁', blurb: 'Internet, seluler, dan pita lebar tetap.' },
];

// Skema indikator: id, topic, name, unit, wb (kode WDI), note (opsional),
// series: [[tahun, nilai], ...] — tahun kosong tidak ditulis.
export const INDICATORS = [
  // ---- Penduduk & Demografi ----
  { id: 'pop-total', topic: 'demografi', name: 'Jumlah penduduk', unit: 'jiwa', wb: 'SP.POP.TOTL',
    series: [[2009,243220028],[2010,246305322],[2011,249470032],[2012,252698525],[2013,255852467],[2014,258877399],[2015,261799249],[2016,264627418],[2017,267346658],[2018,269951846],[2019,272489381],[2020,274814866],[2021,276758053],[2022,278830529],[2023,281190067],[2024,283487931]] },
  { id: 'pop-growth', topic: 'demografi', name: 'Pertumbuhan penduduk', unit: '% per tahun', wb: 'SP.POP.GROW',
    series: [[2009,1.27],[2010,1.26],[2011,1.28],[2012,1.29],[2013,1.24],[2014,1.18],[2015,1.12],[2016,1.07],[2017,1.02],[2018,0.97],[2019,0.94],[2020,0.85],[2021,0.70],[2022,0.75],[2023,0.84],[2024,0.81]] },
  { id: 'pop-urban', topic: 'demografi', name: 'Penduduk perkotaan', unit: '% dari total penduduk', wb: 'SP.URB.TOTL.IN.ZS',
    series: [[2009,49.17],[2010,49.85],[2011,50.48],[2012,51.16],[2013,51.83],[2014,52.50],[2015,53.17],[2016,53.81],[2017,54.45],[2018,55.10],[2019,55.74],[2020,56.28],[2021,56.88],[2022,57.49],[2023,58.12],[2024,58.75]] },
  { id: 'pop-0-14', topic: 'demografi', name: 'Penduduk usia 0–14 tahun', unit: '% dari total penduduk', wb: 'SP.POP.0014.TO.ZS',
    series: [[2009,28.14],[2010,27.92],[2011,27.72],[2012,27.54],[2013,27.34],[2014,27.15],[2015,26.97],[2016,26.77],[2017,26.56],[2018,26.33],[2019,26.09],[2020,25.83],[2021,25.58],[2022,25.27],[2023,24.93],[2024,24.60]] },
  { id: 'pop-15-64', topic: 'demografi', name: 'Penduduk usia 15–64 tahun', unit: '% dari total penduduk', wb: 'SP.POP.1564.TO.ZS',
    series: [[2009,66.04],[2010,66.20],[2011,66.35],[2012,66.49],[2013,66.65],[2014,66.81],[2015,66.95],[2016,67.08],[2017,67.20],[2018,67.31],[2019,67.42],[2020,67.56],[2021,67.74],[2022,67.90],[2023,68.02],[2024,68.11]] },
  { id: 'pop-65plus', topic: 'demografi', name: 'Penduduk usia 65 tahun ke atas', unit: '% dari total penduduk', wb: 'SP.POP.65UP.TO.ZS',
    series: [[2009,5.83],[2010,5.88],[2011,5.93],[2012,5.97],[2013,6.01],[2014,6.04],[2015,6.08],[2016,6.15],[2017,6.24],[2018,6.35],[2019,6.49],[2020,6.61],[2021,6.69],[2022,6.82],[2023,7.05],[2024,7.29]] },
  { id: 'life-expectancy', topic: 'demografi', name: 'Harapan hidup saat lahir', unit: 'tahun', wb: 'SP.DYN.LE00.IN',
    note: 'Penurunan 2020–2021 mencerminkan dampak pandemi COVID-19.',
    series: [[2009,68.27],[2010,68.36],[2011,68.63],[2012,68.86],[2013,69.06],[2014,69.29],[2015,69.52],[2016,69.73],[2017,69.95],[2018,70.08],[2019,70.35],[2020,68.82],[2021,67.45],[2022,70.93],[2023,71.15],[2024,71.29]] },
  { id: 'fertility', topic: 'demografi', name: 'Angka kelahiran total', unit: 'kelahiran per perempuan', wb: 'SP.DYN.TFRT.IN',
    series: [[2009,2.44],[2010,2.46],[2011,2.52],[2012,2.51],[2013,2.44],[2014,2.39],[2015,2.35],[2016,2.31],[2017,2.25],[2018,2.22],[2019,2.21],[2020,2.19],[2021,2.17],[2022,2.15],[2023,2.13],[2024,2.12]] },
  { id: 'infant-mortality', topic: 'demografi', name: 'Kematian bayi', unit: 'per 1.000 kelahiran hidup', wb: 'SP.DYN.IMRT.IN',
    series: [[2009,28.2],[2010,27.0],[2011,25.9],[2012,24.9],[2013,23.9],[2014,22.9],[2015,21.9],[2016,21.0],[2017,20.1],[2018,19.3],[2019,18.5],[2020,17.7],[2021,17.0],[2022,16.3],[2023,15.7],[2024,15.2]] },
  // ---- Ekonomi ----
  { id: 'gdp', topic: 'ekonomi', name: 'PDB (nominal)', unit: 'USD', wb: 'NY.GDP.MKTP.CD',
    note: 'Nilai 2024 sama dengan IMF World Economic Outlook (USD 1.396,3 miliar).',
    series: [[2009,539580085612],[2010,755094157622],[2011,892969104563],[2012,917869913333],[2013,912524136718],[2014,890814755534],[2015,860854232686],[2016,931877364038],[2017,1015618744160],[2018,1042271532989],[2019,1119099871350],[2020,1059054842698],[2021,1186509691087],[2022,1319101183380],[2023,1371166925750],[2024,1396301788462]] },
  { id: 'gdp-per-capita', topic: 'ekonomi', name: 'PDB per kapita', unit: 'USD', wb: 'NY.GDP.PCAP.CD',
    series: [[2009,2218],[2010,3066],[2011,3579],[2012,3632],[2013,3567],[2014,3441],[2015,3288],[2016,3521],[2017,3799],[2018,3861],[2019,4107],[2020,3854],[2021,4287],[2022,4731],[2023,4876],[2024,4925]] },
  { id: 'gdp-growth', topic: 'ekonomi', name: 'Pertumbuhan PDB', unit: '% per tahun', wb: 'NY.GDP.MKTP.KD.ZG',
    note: 'Kontraksi 2020 mencerminkan dampak pandemi COVID-19.',
    series: [[2009,4.63],[2010,6.22],[2011,6.17],[2012,6.03],[2013,5.56],[2014,5.01],[2015,4.88],[2016,5.03],[2017,5.07],[2018,5.17],[2019,5.02],[2020,-2.07],[2021,3.70],[2022,5.31],[2023,5.05],[2024,5.03]] },
  { id: 'inflation', topic: 'ekonomi', name: 'Inflasi (harga konsumen)', unit: '% per tahun', wb: 'FP.CPI.TOTL.ZG',
    series: [[2009,4.39],[2010,5.13],[2011,5.36],[2012,4.28],[2013,6.41],[2014,6.39],[2015,6.36],[2016,3.53],[2017,3.81],[2018,3.20],[2019,3.03],[2020,1.92],[2021,1.56],[2022,4.21],[2023,3.67],[2024,2.18]] },
  { id: 'gdp-ppp', topic: 'ekonomi', name: 'PDB (PPP)', unit: 'USD internasional', wb: 'NY.GDP.MKTP.PP.CD',
    series: [[2009,1913691221478],[2010,2057500878528],[2011,2229511719015],[2012,2408290405584],[2013,2524244786997],[2014,2605517436521],[2015,2625201734355],[2016,2715764060543],[2017,2857305082359],[2018,3069918631697],[2019,3266185831777],[2020,3223404542895],[2021,3530623140455],[2022,3982443152481],[2023,4338308807418],[2024,4669750008876]] },
  { id: 'exports', topic: 'ekonomi', name: 'Ekspor barang dan jasa', unit: '% dari PDB', wb: 'NE.EXP.GNFS.ZS',
    series: [[2009,24.16],[2010,24.30],[2011,26.33],[2012,24.59],[2013,23.92],[2014,23.67],[2015,21.16],[2016,19.09],[2017,20.18],[2018,21.00],[2019,18.59],[2020,17.33],[2021,21.42],[2022,24.50],[2023,21.81],[2024,22.31]] },
  { id: 'imports', topic: 'ekonomi', name: 'Impor barang dan jasa', unit: '% dari PDB', wb: 'NE.IMP.GNFS.ZS',
    series: [[2009,21.35],[2010,22.40],[2011,23.85],[2012,24.99],[2013,24.71],[2014,24.41],[2015,20.78],[2016,18.33],[2017,19.18],[2018,22.07],[2019,19.04],[2020,15.64],[2021,18.79],[2022,20.96],[2023,19.65],[2024,20.50]] },
  { id: 'fdi', topic: 'ekonomi', name: 'Investasi asing langsung (masuk, neto)', unit: 'USD', wb: 'BX.KLT.DINV.CD.WD',
    series: [[2009,4877369178],[2010,15292009411],[2011,20564938227],[2012,21200778608],[2013,23281742362],[2014,25120732060],[2015,19779127977],[2016,4541713739],[2017,20510310832],[2018,18909826043],[2019,24993551748],[2020,19175077748],[2021,21213080330],[2022,24702029705],[2023,21543358781],[2024,24275445280]] },
  { id: 'investment', topic: 'ekonomi', name: 'Pembentukan modal bruto', unit: '% dari PDB', wb: 'NE.GDI.TOTL.ZS',
    series: [[2009,30.99],[2010,32.88],[2011,32.98],[2012,35.07],[2013,33.83],[2014,34.60],[2015,34.06],[2016,33.86],[2017,33.71],[2018,34.57],[2019,33.78],[2020,32.34],[2021,31.45],[2022,29.75],[2023,30.34],[2024,31.40]] },
  { id: 'savings', topic: 'ekonomi', name: 'Tabungan bruto', unit: '% dari PDB', wb: 'NY.GNS.ICTR.ZS',
    series: [[2009,29.06],[2010,32.73],[2011,33.22],[2012,31.99],[2013,31.12],[2014,30.67],[2015,30.12],[2016,29.92],[2017,30.88],[2018,31.68],[2019,30.90],[2020,29.22],[2021,32.94],[2022,37.00],[2023,35.86],[2024,34.68]] },
  // ---- Pasar Kerja ----
  { id: 'unemployment', topic: 'kerja', name: 'Pengangguran', unit: '% dari angkatan kerja', wb: 'SL.UEM.TOTL.ZS',
    note: 'Estimasi model ILO.',
    series: [[2009,6.11],[2010,5.61],[2011,5.15],[2012,4.47],[2013,4.34],[2014,4.05],[2015,4.51],[2016,4.30],[2017,3.78],[2018,4.39],[2019,3.59],[2020,4.26],[2021,3.83],[2022,3.46],[2023,3.31],[2024,3.30]] },
  { id: 'labour-force', topic: 'kerja', name: 'Angkatan kerja', unit: 'jiwa', wb: 'SL.TLF.TOTL.IN',
    series: [[2009,115441860],[2010,118205102],[2011,120648289],[2012,123448397],[2013,124097473],[2014,125645513],[2015,127299364],[2016,128501300],[2017,130940742],[2018,134532894],[2019,137425585],[2020,137375390],[2021,135672770],[2022,139637843],[2023,143318723],[2024,145198137]] },
  { id: 'emp-agriculture', topic: 'kerja', name: 'Pekerja di pertanian', unit: '% dari total pekerja', wb: 'SL.AGR.EMPL.ZS',
    note: 'Estimasi model ILO.',
    series: [[2009,40.06],[2010,38.73],[2011,36.81],[2012,35.56],[2013,34.69],[2014,34.00],[2015,32.78],[2016,31.56],[2017,30.52],[2018,29.45],[2019,28.46],[2020,29.31],[2021,28.99],[2022,29.28],[2023,28.78],[2024,27.96]] },
  { id: 'emp-industry', topic: 'kerja', name: 'Pekerja di industri', unit: '% dari total pekerja', wb: 'SL.IND.EMPL.ZS',
    note: 'Estimasi model ILO.',
    series: [[2009,17.94],[2010,18.30],[2011,19.60],[2012,20.66],[2013,21.07],[2014,21.50],[2015,22.12],[2016,21.81],[2017,22.12],[2018,22.38],[2019,22.40],[2020,21.63],[2021,21.76],[2022,21.87],[2023,21.95],[2024,22.29]] },
  { id: 'emp-services', topic: 'kerja', name: 'Pekerja di jasa', unit: '% dari total pekerja', wb: 'SL.SRV.EMPL.ZS',
    note: 'Estimasi model ILO.',
    series: [[2009,42.00],[2010,42.97],[2011,43.59],[2012,43.78],[2013,44.24],[2014,44.50],[2015,45.10],[2016,46.63],[2017,47.36],[2018,48.17],[2019,49.14],[2020,49.06],[2021,49.25],[2022,48.85],[2023,49.27],[2024,49.75]] },
  // ---- Kemiskinan & Ketimpangan ----
  { id: 'poverty', topic: 'kemiskinan', name: 'Penduduk miskin (garis kemiskinan nasional)', unit: '% dari penduduk', wb: 'SI.POV.NAHC',
    series: [[2009,14.2],[2010,13.3],[2011,12.5],[2012,12.0],[2013,11.4],[2014,11.3],[2015,11.2],[2016,10.9],[2017,10.6],[2018,9.8],[2019,9.4],[2020,9.8],[2021,10.1],[2022,9.5],[2023,9.4],[2024,9.0]] },
  { id: 'gini', topic: 'kemiskinan', name: 'Indeks Gini', unit: 'indeks (0–100)', wb: 'SI.POV.GINI',
    note: '0 berarti semua orang berpendapatan sama; 100 berarti satu orang menguasai semua pendapatan.',
    series: [[2009,33.4],[2010,34.6],[2011,37.9],[2012,37.1],[2013,38.9],[2014,38.8],[2015,38.2],[2016,36.9],[2017,36.4],[2018,36.3],[2019,35.4],[2020,35.3],[2021,35.5],[2022,35.5],[2023,36.1],[2024,34.9]] },
  { id: 'income-top10', topic: 'kemiskinan', name: 'Pangsa pendapatan 10% terkaya', unit: '% dari total pendapatan', wb: 'SI.DST.10TH.10',
    series: [[2009,27.8],[2010,27.8],[2011,30.9],[2012,30.5],[2013,31.5],[2014,31.5],[2015,31.5],[2016,29.4],[2017,28.6],[2018,28.5],[2019,27.8],[2020,27.9],[2021,28.3],[2022,29.0],[2023,29.9],[2024,28.8]] },
  // ---- Kesehatan ----
  { id: 'under5-mortality', topic: 'kesehatan', name: 'Kematian balita', unit: 'per 1.000 kelahiran hidup', wb: 'SH.DYN.MORT',
    series: [[2009,34.1],[2010,32.6],[2011,31.2],[2012,29.9],[2013,28.6],[2014,27.3],[2015,26.1],[2016,25.0],[2017,23.8],[2018,22.8],[2019,21.8],[2020,20.8],[2021,19.9],[2022,19.1],[2023,18.4],[2024,17.7]] },
  { id: 'maternal-mortality', topic: 'kesehatan', name: 'Kematian ibu', unit: 'per 100.000 kelahiran hidup', wb: 'SH.STA.MMRT',
    note: 'Estimasi model. Data terakhir yang diterbitkan: 2023.',
    series: [[2009,246],[2010,242],[2011,230],[2012,220],[2013,208],[2014,198],[2015,190],[2016,182],[2017,173],[2018,168],[2019,161],[2020,184],[2021,226],[2022,148],[2023,140]] },
  { id: 'measles-immun', topic: 'kesehatan', name: 'Imunisasi campak', unit: '% anak usia 12–23 bulan', wb: 'SH.IMM.MEAS',
    series: [[2009,74],[2010,78],[2011,80],[2012,82],[2013,87],[2014,86],[2015,87],[2016,88],[2017,90],[2018,89],[2019,88],[2020,76],[2021,72],[2022,92],[2023,82],[2024,85]] },
  { id: 'health-spending', topic: 'kesehatan', name: 'Belanja kesehatan', unit: '% dari PDB', wb: 'SH.XPD.CHEX.GD.ZS',
    note: 'Data terakhir yang diterbitkan: 2023.',
    series: [[2009,2.62],[2010,2.79],[2011,2.99],[2012,2.91],[2013,2.87],[2014,2.96],[2015,2.92],[2016,3.02],[2017,2.90],[2018,2.87],[2019,2.88],[2020,3.42],[2021,3.71],[2022,2.69],[2023,2.70]] },
  { id: 'hospital-beds', topic: 'kesehatan', name: 'Tempat tidur rumah sakit', unit: 'per 1.000 penduduk', wb: 'SH.MED.BEDS.ZS',
    note: 'Data terakhir yang diterbitkan: 2023.',
    series: [[2009,0.58],[2010,0.56],[2011,0.60],[2012,0.81],[2013,0.96],[2014,0.91],[2015,0.95],[2016,0.97],[2017,1.02],[2018,1.15],[2019,1.16],[2020,1.38],[2021,1.34],[2022,1.40],[2023,1.37]] },
  // ---- Pendidikan ----
  { id: 'enrol-primary', topic: 'pendidikan', name: 'Partisipasi sekolah dasar (neto)', unit: '% dari anak usia SD', wb: 'SE.PRM.NENR',
    note: 'Data terakhir yang diterbitkan: 2018; 2015 belum tersedia.',
    series: [[2009,93.76],[2010,94.23],[2011,93.74],[2012,92.85],[2013,90.58],[2014,90.00],[2016,92.77],[2017,94.10],[2018,93.50]] },
  { id: 'enrol-secondary', topic: 'pendidikan', name: 'Partisipasi sekolah menengah (neto)', unit: '% dari anak usia SMP–SMA', wb: 'SE.SEC.NENR',
    note: 'Data terakhir yang diterbitkan: 2018; 2016–2017 belum tersedia.',
    series: [[2009,64.77],[2010,66.65],[2011,72.92],[2012,74.18],[2013,75.36],[2014,75.21],[2015,75.77],[2018,78.73]] },
  { id: 'enrol-tertiary', topic: 'pendidikan', name: 'Partisipasi perguruan tinggi (bruto)', unit: '% dari penduduk usia kuliah', wb: 'SE.TER.ENRR',
    note: 'Data terakhir yang diterbitkan: 2023.',
    series: [[2009,22.69],[2010,23.42],[2011,25.03],[2012,29.04],[2013,29.89],[2014,29.99],[2015,32.46],[2016,34.83],[2017,35.97],[2018,36.15],[2019,37.32],[2020,38.17],[2021,40.63],[2022,42.33],[2023,44.88]] },
  { id: 'literacy', topic: 'pendidikan', name: 'Melek huruf dewasa', unit: '% penduduk usia 15+', wb: 'SE.ADT.LITR.ZS',
    note: 'Hanya tahun survei yang diterbitkan; 2020 adalah angka terakhir.',
    series: [[2009,92.58],[2010,92.32],[2011,92.81],[2014,95.12],[2015,95.22],[2016,95.38],[2018,95.66],[2020,96.00]] },
  { id: 'education-spending', topic: 'pendidikan', name: 'Belanja pemerintah untuk pendidikan', unit: '% dari PDB', wb: 'SE.XPD.TOTL.GD.ZS',
    note: 'Penurunan setelah 2015 mencerminkan perubahan cakupan pencatatan dalam data Bank Dunia.',
    series: [[2009,3.53],[2010,2.81],[2011,3.19],[2012,3.41],[2013,3.36],[2014,3.29],[2015,3.58],[2016,1.21],[2017,1.05],[2018,0.99],[2019,0.96],[2020,1.02],[2021,1.03],[2022,0.86],[2023,1.28]] },
  // ---- Energi & Lingkungan ----
  { id: 'energy-use', topic: 'energi', name: 'Konsumsi energi per kapita', unit: 'kg setara minyak', wb: 'EG.USE.PCAP.KG.OE',
    series: [[2009,674.89],[2010,674.68],[2011,670.59],[2012,685.82],[2013,700.26],[2014,709.38],[2015,703.66],[2016,723.84],[2017,760.78],[2018,832.82],[2019,850.03],[2020,856.00],[2021,904.44],[2022,969.81],[2023,991.76],[2024,1019.84]] },
  { id: 'electricity-access', topic: 'energi', name: 'Akses listrik', unit: '% dari penduduk', wb: 'EG.ELC.ACCS.ZS',
    series: [[2009,93.6],[2010,94.2],[2011,94.8],[2012,96.0],[2013,96.5],[2014,97.0],[2015,97.5],[2016,97.6],[2017,98.1],[2018,98.5],[2019,98.8],[2020,97.0],[2021,99.2],[2022,100.0],[2023,99.4],[2024,99.9]] },
  { id: 'forest-area', topic: 'energi', name: 'Luas hutan', unit: '% dari luas daratan', wb: 'AG.LND.FRST.ZS',
    series: [[2009,51.06],[2010,51.29],[2011,51.16],[2012,51.02],[2013,50.89],[2014,50.75],[2015,50.61],[2016,50.67],[2017,50.73],[2018,50.78],[2019,50.84],[2020,50.90],[2021,50.54],[2022,50.58],[2023,50.63],[2024,50.67]] },
  { id: 'renewable-share', topic: 'energi', name: 'Energi terbarukan', unit: '% dari konsumsi energi akhir', wb: 'EG.FEC.RNEW.ZS',
    note: 'Data terakhir yang diterbitkan: 2021.',
    series: [[2009,38.2],[2010,36.0],[2011,32.4],[2012,30.1],[2013,30.6],[2014,29.3],[2015,26.6],[2016,27.8],[2017,25.2],[2018,22.0],[2019,19.8],[2020,21.9],[2021,20.2]] },
  // ---- Teknologi & Infrastruktur ----
  { id: 'internet-users', topic: 'teknologi', name: 'Pengguna internet', unit: '% dari penduduk', wb: 'IT.NET.USER.ZS',
    series: [[2009,6.92],[2010,10.92],[2011,12.28],[2012,14.52],[2013,14.94],[2014,17.14],[2015,22.06],[2016,25.45],[2017,32.34],[2018,39.90],[2019,47.69],[2020,53.73],[2021,62.10],[2022,66.48],[2023,69.21],[2024,72.78]] },
  { id: 'mobile-subs', topic: 'teknologi', name: 'Langganan seluler', unit: 'per 100 penduduk', wb: 'IT.CEL.SETS.P2',
    series: [[2009,67.30],[2010,85.78],[2011,100.13],[2012,111.58],[2013,122.42],[2014,125.77],[2015,129.47],[2016,145.70],[2017,162.78],[2018,118.33],[2019,125.24],[2020,129.40],[2021,132.20],[2022,122.87],[2023,125.24],[2024,122.51]] },
  { id: 'broadband', topic: 'teknologi', name: 'Langganan pita lebar tetap', unit: 'per 100 penduduk', wb: 'IT.NET.BBND.P2',
    series: [[2009,0.77],[2010,0.93],[2011,1.10],[2012,1.18],[2013,1.27],[2014,1.31],[2015,1.52],[2016,1.98],[2017,2.33],[2018,3.29],[2019,3.77],[2020,3.93],[2021,4.49],[2022,4.82],[2023,4.82],[2024,4.92]] },
];

// Struktur umur 2024 (piramida). Pangsa per kelompok umur dan jenis kelamin
// diambil dari World Bank (SP.POP.0014/1564/65UP.MA/FE.ZS, 2024); jumlah
// penduduk per jenis kelamin dari SP.POP.TOTL.MA/FE.IN, 2024. Jumlah per
// kelompok = pangsa × jumlah penduduk jenis kelamin itu (dihitung situs,
// dibulatkan ke ribuan terdekat). Laki-laki 142.407.916 jiwa, perempuan
// 141.080.015 jiwa; jumlah keduanya sama dengan total 283.487.931 jiwa.
export const PYRAMID_2024 = {
  year: 2024,
  maleTotal: 142407916,
  femaleTotal: 141080015,
  bands: [
    { label: '0–14 tahun', maleShare: 25.13, femaleShare: 24.06, male: 35787000, female: 33944000 },
    { label: '15–64 tahun', maleShare: 68.59, femaleShare: 67.63, male: 97682000, female: 95412000 },
    { label: '65+ tahun', maleShare: 6.28, femaleShare: 8.31, male: 8939000, female: 11723000 },
  ],
};

// Indikator unggulan untuk kartu beranda (id indikator + alasan singkat).
export const HEADLINES = [
  { id: 'pop-total', why: 'Penduduk terbesar ke-4 di dunia' },
  { id: 'gdp', why: 'Ekonomi terbesar di Asia Tenggara' },
  { id: 'gdp-growth', why: 'Tumbuh di atas 5% dalam tiga tahun terakhir' },
  { id: 'inflation', why: 'Terendah sejak 2020' },
  { id: 'poverty', why: 'Terendah dalam 16 tahun' },
  { id: 'life-expectancy', why: 'Tertinggi yang pernah tercatat' },
  { id: 'internet-users', why: 'Naik 10 kali lipat sejak 2009' },
  { id: 'unemployment', why: 'Terendah dalam 16 tahun' },
];

// ---- Helper kecil untuk halaman (bukan data) ----
export function byId(id) { return INDICATORS.find((d) => d.id === id); }
export function byTopic(topicId) { return INDICATORS.filter((d) => d.topic === topicId); }
export function topicById(id) { return TOPICS.find((t) => t.id === id); }
export function latest(ind) { return ind.series[ind.series.length - 1]; }
export function previous(ind) { return ind.series[ind.series.length - 2]; }
// Perubahan tahunan terakhir, dalam poin (bukan persen), atau null bila data tidak berurutan.
export function lastChange(ind) {
  const a = latest(ind), b = previous(ind);
  if (!a || !b || a[0] !== b[0] + 1) return null;
  return a[1] - b[1];
}
