import type {
  AppendixData,
  CoverData,
  FrontListsData,
  KataPengantarData,
  StructureHeadingsData,
  TocData,
} from '../types/uklUpl';

export const INITIAL_COVER: CoverData = {
  enabled: true,
  headerCompany: 'PT. MITRA BINAMANDIRI MAKMUR',
  headerLocation: 'Ds. Randupitu, Kec. Gempol, Kab. Pasuruan – Jawa Timur',
  kicker: 'LAPORAN PELAKSANAAN',
  title: 'Upaya Pengelolaan Lingkungan dan Upaya Pemantauan Lingkungan (UKL-UPL)',
  periodTitle: 'Periode Bulan Juli s/d Desember Tahun 2026 — Semester II',
  details: [
    {
      id: 'cov-pemrakarsa',
      label: 'Pemrakarsa',
      value: 'PT. MITRA BINAMANDIRI MAKMUR',
    },
    {
      id: 'cov-bidang',
      label: 'Bidang Usaha',
      value: 'Industri Mebel (Furniture)',
    },
    {
      id: 'cov-periode',
      label: 'Periode Pelaporan',
      value: 'Semester II Tahun 2026 (Juli – Desember 2026)',
    },
    {
      id: 'cov-lokasi',
      label: 'Alamat / Lokasi',
      value: 'Jl. Raya Gununggangsir – Pandaan, Ds. Randupitu, Kec. Gempol, Kab. Pasuruan',
    },
  ],
  footerLeftLabel: 'DISAMPAIKAN KEPADA',
  footerLeftLine1: 'Bupati Pasuruan cq. Kepala Dinas Lingkungan Hidup Kabupaten Pasuruan',
  footerLeftLine2: 'Kabupaten Pasuruan, Provinsi Jawa Timur',
  footerRightLabel: 'TAHUN',
  footerRightValue: 'Pasuruan, 2026',
};

export const INITIAL_KATA_PENGANTAR: KataPengantarData = {
  enabled: true,
  heading: 'KATA PENGANTAR',
  paragraphs: [
    'Puji syukur kehadirat Tuhan Yang Maha Esa atas segala limpahan rahmat dan karunia-Nya sehingga penyusunan Laporan Pelaksanaan Upaya Pengelolaan Lingkungan dan Upaya Pemantauan Lingkungan (UKL-UPL) Semester II Tahun 2026 PT. Mitra Binamandiri Makmur ini dapat terselesaikan.',
    'Berdasarkan Peraturan Pemerintah Republik Indonesia Nomor 27 Tahun 2012 tentang Izin Lingkungan dalam pasal 51 Ayat 1 (b) disebutkan bahwa, “Pemegang izin lingkungan berkewajiban membuat dan menyampaikan laporan terhadap persyaratan dan kewajiban dalam izin lingkungan kepada Menteri, Gubernur, Bupati/Walikota”, dan pasal 53 ayat 2 yang berbunyi “Laporan sebagaimana dimaksud ayat (1) huruf b disampaikan secara berkala setiap 6 (enam) bulan sekali”. Laporan pelaksanaan Upaya Pengelolaan Lingkungan dan Upaya Pemantauan Lingkungan (UKL-UPL) ini dibuat merupakan tindak lanjut dari Peraturan Pemerintah tersebut.',
    'Kami mengucapkan terima kasih kepada semua pihak yang telah membantu terlaksananya penyusunan laporan ini. Kami juga menyadari bahwa masih terdapat kekurangan dalam penyusunan Laporan UKL-UPL ini. Demikian Laporan pelaksanaan Upaya Pengelolaan Lingkungan dan Upaya Pemantauan Lingkungan (UKL-UPL) ini kami buat, semoga berguna tidak hanya untuk pemrakarsa akan tetapi juga untuk semua pihak terkait yang juga memiliki kepentingan terhadap Upaya Pengelolaan dan Pemantauan Lingkungan guna mendukung program pembangunan yang berkelanjutan dan ramah lingkungan.',
  ],
  placeDate: 'Pasuruan, Desember 2026',
  companyName: 'PT. MITRA BINAMANDIRI MAKMUR',
  signatoryName: 'MOHAMAD ILHAM',
  signatoryRole: 'Penanggungjawab UKL & UPL (Kabag HRD)',
};

export const INITIAL_TOC: TocData = {
  enabled: true,
  heading: 'DAFTAR ISI',
  colTitleHeader: 'BAB / URAIAN DOKUMEN',
  colPageHeader: 'HALAMAN',
  entries: [
    { id: 'toc-judul', code: '-', title: 'HALAMAN JUDUL', pageLabel: 'Sampul', level: 1, targetId: 'sampul' },
    { id: 'toc-kp', code: '-', title: 'KATA PENGANTAR', pageLabel: 'i', level: 1, targetId: 'kata-pengantar' },
    { id: 'toc-di', code: '-', title: 'DAFTAR ISI', pageLabel: 'ii', level: 1, targetId: 'daftar-isi' },
    { id: 'toc-dg', code: '-', title: 'DAFTAR GAMBAR', pageLabel: 'iii', level: 1, targetId: 'daftar-gambar-tabel' },
    { id: 'toc-dt', code: '-', title: 'DAFTAR TABEL', pageLabel: 'iii', level: 1, targetId: 'daftar-gambar-tabel' },
    { id: 'toc-bab1', code: 'BAB I', title: 'PENDAHULUAN', pageLabel: '1', level: 1, targetId: 'bagian-1' },
    {
      id: 'toc-1a',
      code: 'A.',
      title: 'Identitas Pemrakarsa (Penanggung Jawab, Bidang Usaha & Mulai Beroperasi)',
      pageLabel: '1',
      level: 2,
      targetId: 'bagian-1',
    },
    {
      id: 'toc-1b',
      code: 'B.',
      title: 'Deskripsi Kegiatan (Lokasi, Kualitas Lingkungan, Flora/Fauna, Proses, Bahan & Sarana Penunjang)',
      pageLabel: '2',
      level: 2,
      targetId: 'bagian-2',
    },
    {
      id: 'toc-bab2',
      code: 'BAB II',
      title: 'PELAKSANAAN DAN EVALUASI',
      pageLabel: '7',
      level: 1,
      targetId: 'bagian-6a',
    },
    {
      id: 'toc-2a',
      code: 'A.',
      title: 'Pelaksanaan Pengelolaan Lingkungan Hidup (Dampak, Matriks Limbah & Pengelolaan Pabrik)',
      pageLabel: '7',
      level: 2,
      targetId: 'matriks-pengelolaan',
    },
    {
      id: 'toc-2b',
      code: 'B.',
      title: 'Pelaksanaan Pemantauan Lingkungan Hidup (Matriks Pemantauan Limbah & Pemantauan Pabrik)',
      pageLabel: '10',
      level: 2,
      targetId: 'matriks-pemantauan',
    },
    {
      id: 'toc-bab3',
      code: 'BAB III',
      title: 'PENUTUP',
      pageLabel: '12',
      level: 1,
      targetId: 'bagian-7',
    },
    {
      id: 'toc-3a',
      code: 'a.',
      title: 'Pelaporan (Materi Laporan & Frekuensi Waktu Pelaporan)',
      pageLabel: '12',
      level: 2,
      targetId: 'bagian-7',
    },
    {
      id: 'toc-3b',
      code: 'b.',
      title: 'Pernyataan Pelaksana & Lembar Pengesahan',
      pageLabel: '13',
      level: 2,
      targetId: 'pernyataan',
    },
    { id: 'toc-lampiran', code: '-', title: 'LAMPIRAN', pageLabel: '14', level: 1, targetId: 'lampiran-foto' },
    { id: 'toc-foto', code: '-', title: 'FOTO - FOTO', pageLabel: '14', level: 1, targetId: 'lampiran-foto' },
  ],
};

export const INITIAL_FRONT_LISTS: FrontListsData = {
  enabled: true,
  gambarHeading: 'DAFTAR GAMBAR',
  tabelHeading: 'DAFTAR TABEL',
  gambarEntries: [
    { id: 'gb-1', code: 'Gambar 1.', title: 'Peta Lokasi Pabrik (Lampiran 2.a)', pageLabel: '2' },
    { id: 'gb-2', code: 'Gambar 2.', title: 'Bagan Alir Proses Pembuatan Mebel Kayu', pageLabel: '4' },
    { id: 'gb-3', code: 'Gambar 3.', title: 'Bagan Alir Proses Pembuatan Mebel Aluminium', pageLabel: '4' },
    { id: 'gb-4', code: 'Gambar 4.', title: 'Bagan Alir Proses Pembuatan Mebel Plastik', pageLabel: '4' },
    { id: 'gb-5', code: 'Gambar 5.', title: 'Neraca Air Penggunaan dan Pembuangan Air Pabrik', pageLabel: '6' },
    { id: 'gb-6', code: 'Gambar 6.', title: 'Peta Pemantauan Lingkungan & Lay Out Bangunan Pabrik', pageLabel: '10' },
  ],
  tabelEntries: [
    { id: 'tb-1', code: 'Tabel 1.', title: 'Mulai Beroperasi', pageLabel: '1' },
    { id: 'tb-2', code: 'Tabel 2.', title: 'Orbitasi, Waktu Tempuh dan Letak Desa', pageLabel: '2' },
    { id: 'tb-3', code: 'Tabel 3.', title: 'Kualitas Air Bersih Sumur Perusahaan', pageLabel: '3' },
    { id: 'tb-4', code: 'Tabel 4.', title: 'Kualitas Udara Lingkungan Kerja dan Ambient', pageLabel: '3' },
    { id: 'tb-5', code: 'Tabel 5.', title: 'Distribusi Jenis dan Jumlah Tanaman Peneduh', pageLabel: '3' },
    { id: 'tb-6', code: 'Tabel 6.', title: 'Jenis dan Kapasitas Produksi serta Jumlah Bahan Baku / Penolong', pageLabel: '5' },
    { id: 'tb-7', code: 'Tabel 7.', title: 'Jenis Peralatan Produksi dan Penggunaan Energi', pageLabel: '6' },
    { id: 'tb-8', code: 'Tabel 8.', title: 'Sumber Air, Penggunaan Lahan, Tenaga Kerja, BBM dan Kendaraan', pageLabel: '6' },
    { id: 'tb-9', code: 'Tabel 9.', title: 'Dampak Lingkungan Yang Akan Terjadi', pageLabel: '7' },
    { id: 'tb-10', code: 'Tabel 10.', title: 'Matriks Pengelolaan Lingkungan Hidup — Upaya Pengelolaan Limbah', pageLabel: '8' },
    { id: 'tb-11', code: 'Tabel 11.', title: 'Upaya Pengelolaan Lingkungan Pabrik dan Karyawan', pageLabel: '9' },
    { id: 'tb-12', code: 'Tabel 12.', title: 'Matriks Pemantauan Lingkungan Hidup — Upaya Pemantauan Limbah', pageLabel: '10' },
    { id: 'tb-13', code: 'Tabel 13.', title: 'Upaya Pemantauan Lingkungan Pabrik dan Karyawan', pageLabel: '11' },
  ],
};

export const INITIAL_STRUCTURE_HEADINGS: StructureHeadingsData = {
  bab1Heading: 'BAB I PENDAHULUAN',
  bab1SubAHeading: 'A. Identitas Pemrakarsa',
  bab1SubBHeading: 'B. Deskripsi Kegiatan',
  bab2Heading: 'BAB II PELAKSANAAN DAN EVALUASI',
  bab2SubAHeading: 'A. Pelaksanaan Pengelolaan Lingkungan Hidup',
  bab2SubBHeading: 'B. Pelaksanaan Pemantauan Lingkungan Hidup',
  bab3Heading: 'BAB III PENUTUP',
};

export const INITIAL_APPENDIX: AppendixData = {
  enabled: true,
  lampiranHeading: 'LAMPIRAN',
  lampiranIntro:
    'Lampiran diisi dengan bukti-bukti pendukung dari bentuk pelaksanaan pengelolaan dan pemantauan lingkungan hidup, antara lain:',
  lampiranItems: [
    'A. Dokumen Legalitas & Perizinan: Akte Pendirian Perusahaan, TDP, NPWP, Tanda Daftar Industri (TDI), IUI, SIPA, IMB, IPB/HO, dan Struktur Organisasi Perusahaan.',
    'B. Peta & Gambar Teknis: Peta Lokasi Pabrik, Gambar Lay Out Ruang Produksi & Bangunan Pabrik, serta Peta Pemantauan Lingkungan.',
    'C. Limbah Cair & Kualitas Air: Hasil Uji Laboratorium Kualitas Air Bersih/Limbah Cair serta catatan pemantauan saluran air limbah.',
    'D. Kualitas Udara, Emisi & Limbah B3: Hasil analisa kualitas udara lingkungan kerja/ambient, serta catatan/manifest penyimpanan oli bekas (LB3) dan kerja sama TPS.',
  ],
  fotoHeading: 'FOTO - FOTO',
  fotoIntro: 'Dokumentasi foto pelaksanaan pengelolaan dan pemantauan lingkungan hidup di PT. Mitra Binamandiri Makmur:',
  fotoItems: [
    'A. Foto Pengelolaan Air Limbah & Saluran Domestik',
    'B. Foto Pengelolaan Limbah B3 (Penyimpanan Oli Bekas & Tempat Penampungan)',
    'C. Foto Pengelolaan Sampah Domestik & Limbah Padat Produksi (TPS)',
    'D. Foto Pengelolaan Emisi / Debu Ruang Produksi (Dust Collector & Ventilasi)',
    'E. Foto Penghijauan & Tanaman Peneduh Area Pabrik',
  ],
};
