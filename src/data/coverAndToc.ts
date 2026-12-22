import type { CoverData, TocData } from '../types/uklUpl';

export const INITIAL_COVER: CoverData = {
  enabled: true,
  headerCompany: 'PT. MITRA BINAMANDIRI MAKMUR',
  headerLocation: 'Ds. Randupitu, Kec. Gempol, Kab. Pasuruan – Jawa Timur',
  kicker: 'DOKUMEN PELAPORAN LINGKUNGAN HIDUP',
  title: 'Laporan Upaya Pengelolaan Lingkungan Hidup dan Upaya Pemantauan Lingkungan Hidup (UKL - UPL)',
  periodTitle: 'Semester II 2026',
  details: [
    {
      id: 'cov-pemrakarsa',
      label: 'Pemrakarsa',
      value: 'PT. Mitra Binamandiri Makmur',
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
      label: 'Lokasi Kegiatan',
      value: 'Jl. Raya Gununggangsir – Pandaan, Ds. Randupitu, Kec. Gempol, Kab. Pasuruan',
    },
  ],
  footerLeftLabel: 'DISAMPAIKAN KEPADA',
  footerLeftLine1: 'Bupati Pasuruan cq. Kepala Dinas Lingkungan Hidup Kabupaten Pasuruan',
  footerLeftLine2: 'Kabupaten Pasuruan, Provinsi Jawa Timur',
  footerRightLabel: 'TAHUN',
  footerRightValue: 'Pasuruan, 2026',
};

export const INITIAL_TOC: TocData = {
  enabled: true,
  heading: 'DAFTAR ISI',
  colTitleHeader: 'BAB / URAIAN DOKUMEN',
  colPageHeader: 'HALAMAN',
  entries: [
    { id: 'toc-0', code: '-', title: 'Sampul Laporan', pageLabel: 'Sampul', level: 1, targetId: 'sampul' },
    { id: 'toc-i', code: '-', title: 'Daftar Isi', pageLabel: 'i', level: 1, targetId: 'daftar-isi' },
    { id: 'toc-1', code: '1.', title: 'Penanggung Jawab Kegiatan', pageLabel: '1', level: 1, targetId: 'bagian-1' },
    { id: 'toc-2', code: '2.', title: 'Lokasi Kegiatan', pageLabel: '1', level: 1, targetId: 'bagian-2' },
    { id: 'toc-2a', code: 'a.', title: 'Wilayah Administrasi Pemerintahan', pageLabel: '1', level: 2, targetId: 'bagian-2' },
    { id: 'toc-2b', code: 'b.', title: 'Kondisi Geografis, Orbitasi, Waktu Tempuh & Letak Desa', pageLabel: '1', level: 2, targetId: 'bagian-2' },
    { id: 'toc-2c', code: 'c.', title: 'Kualitas Lingkungan (Kualitas Air Bersih & Kualitas Udara)', pageLabel: '2', level: 2, targetId: 'bagian-2c' },
    { id: 'toc-2d', code: 'd.', title: 'Potensi Flora dan Fauna (Distribusi Tanaman Peneduh)', pageLabel: '2', level: 2, targetId: 'bagian-2c' },
    { id: 'toc-3', code: '3.', title: 'Bidang Usaha dan/atau Kegiatan', pageLabel: '2', level: 1, targetId: 'bagian-3' },
    { id: 'toc-4', code: '4.', title: 'Mulai Beroperasi', pageLabel: '2', level: 1, targetId: 'bagian-4' },
    { id: 'toc-5', code: '5.', title: 'Deskripsi Usaha dan/atau Kegiatan', pageLabel: '3', level: 1, targetId: 'bagian-5a' },
    { id: 'toc-5a', code: 'a.', title: 'Kegiatan Utama (Flowchart Proses & Narasi Proses 1–15)', pageLabel: '3', level: 2, targetId: 'bagian-5a' },
    { id: 'toc-5b', code: 'b.', title: 'Kapasitas Produksi, Waktu Operasi & Jumlah Bahan Baku / Penolong', pageLabel: '4', level: 2, targetId: 'bagian-5b' },
    { id: 'toc-5c', code: 'c.', title: 'Sarana Penunjang (Peralatan, Energi, Air & Neraca Air, Lahan, Tenaga Kerja, BBM, Kendaraan)', pageLabel: '5', level: 2, targetId: 'bagian-5c' },
    { id: 'toc-6', code: '6.', title: 'Upaya Pengelolaan dan Pemantauan Lingkungan Hidup', pageLabel: '6', level: 1, targetId: 'bagian-6a' },
    { id: 'toc-6a', code: 'a.', title: 'Dampak Lingkungan Yang Akan Terjadi', pageLabel: '6', level: 2, targetId: 'bagian-6a' },
    { id: 'toc-6b1', code: 'b.1.', title: 'Matriks Pengelolaan Lingkungan Hidup — Upaya Pengelolaan Limbah', pageLabel: '7', level: 2, targetId: 'matriks-pengelolaan' },
    { id: 'toc-6b2', code: 'b.2.', title: 'Upaya Pengelolaan Lingkungan Pabrik dan Karyawan', pageLabel: '8', level: 2, targetId: 'pengelolaan-pabrik' },
    { id: 'toc-6c1', code: 'c.1.', title: 'Matriks Pemantauan Lingkungan Hidup — Upaya Pemantauan Limbah', pageLabel: '9', level: 2, targetId: 'matriks-pemantauan' },
    { id: 'toc-6c2', code: 'c.2.', title: 'Upaya Pemantauan Lingkungan Pabrik dan Karyawan', pageLabel: '10', level: 2, targetId: 'pemantauan-pabrik' },
    { id: 'toc-7', code: '7.', title: 'Pernyataan Pelaksana', pageLabel: '11', level: 1, targetId: 'bagian-7' },
    { id: 'toc-7a', code: 'a.', title: 'Pelaporan (Materi & Frekuensi Waktu Pelaporan)', pageLabel: '11', level: 2, targetId: 'bagian-7' },
    { id: 'toc-7b', code: 'b.', title: 'Pernyataan Pelaksana & Lembar Pengesahan', pageLabel: '12', level: 2, targetId: 'pernyataan' },
  ],
};
