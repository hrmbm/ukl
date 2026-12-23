import type { KopSuratData, UklUplDocument } from '../types/uklUpl';
import { PETA_LOKASI_PABRIK_DATA_URI } from './petaLokasiMedia';

export const INITIAL_KOP_SURAT: KopSuratData = {
  companyName: 'PT. MITRA BINAMANDIRI MAKMUR',
  addressLine: 'Ds. Randupitu, Kec. Gempol, Pasuruan – East Java, Indonesia',
  phoneFaxLine: 'Telp : 62–343–632266, 632366, Fax : 62–343–642127',
  emailLabel: 'E-mail :',
  emailAddress: 'mitra@mitrabina.com',
  footerLeft: 'Laporan Pelaksanaan UKL-UPL',
  footerCompany: 'PT. MITRA BINAMANDIRI MAKMUR',
};

export const INITIAL_HEADER: UklUplDocument['header'] = {
  title: 'DOKUMEN PENGELOLAAN LINGKUNGAN HIDUP',
  subtitle: '(DPLH)',
  introParagraph:
    'Sesuai dengan Peraturan Menteri Negara Lingkungan Hidup Nomor 14 Tahun 2010 tentang Dokumen Lingkungan Hidup Bagi Usaha dan/atau Kegiatan Yang Telah Memiliki Izin Usaha dan/atau Kegiatan Tetapi Belum Memiliki Dokumen Lingkungan Hidup, yang bertanda tangan dibawah ini menyampaikan DPLH dari usaha dan/atau kegiatan dengan benar dan akan mematuhi segala persyaratan dan kewajiban yang telah ditentukan dalam DPLH serta izin yang diterbitkan oleh pejabat dari instansi yang berwenang dapat diuraikan sebagai berikut :',
};

export const INITIAL_SECTION_1: UklUplDocument['section1'] = {
  heading: '1. Penanggung Jawab Kegiatan',
  items: [
    {
      id: 's1-a',
      code: 'a.',
      label: 'Nama Perusahaan',
      value: 'PT. MITRA BINAMANDIRI MAKMUR',
    },
    {
      id: 's1-b',
      code: 'b.',
      label: 'Alamat Kantor',
      value: 'Jl. Gununggangsir-Pandaan Desa Randupitu Kecamatan Gempol Kabupaten Pasuruan',
    },
    {
      id: 's1-c',
      code: 'c.',
      label: 'Nomor Telp./fax.',
      value: '(0343) 632266, 632366 / (0343) 642127',
    },
    {
      id: 's1-d',
      code: 'd.',
      label: 'Nama Penanggung Jawab Usaha dan/atau Kegiatan',
      value: 'Sri Wahyuni',
    },
    {
      id: 's1-e',
      code: 'e.',
      label: 'Nama Penanggung Jawab Pengelolaan dan Pemantauan Lingkungan Hidup',
      value: 'Diana Anita Sari',
    },
  ],
  attachments: [
    'Lampiran 1.a. Akte Pendirian Perusahaan; TDP; NPWP',
    'Lampiran 1.e. Struktur Organisasi Perusahaan',
  ],
};

export const INITIAL_SECTION_2: UklUplDocument['section2'] = {
  heading: '2. Lokasi Kegiatan',
  subAHeading: 'a. Wilayah Administrasi Pemerintahan',
  adminItems: [
    { id: 's2-a1', code: '-', label: 'Jalan', value: 'Raya Gununggangsir - Pandaan' },
    { id: 's2-a2', code: '-', label: 'Desa', value: 'Randupitu' },
    { id: 's2-a3', code: '-', label: 'Kecamatan', value: 'Pandaan' },
    { id: 's2-a4', code: '-', label: 'Kabupaten', value: 'Pasuruan' },
    { id: 's2-a5', code: '-', label: 'Provinsi', value: 'Jawa Timur' },
  ],
  adminAttachment: 'Lampiran 2.a. Peta Lokasi Pabrik',
  petaLokasiCaption: 'Gambar 2.a. Peta Lokasi Pabrik',
  petaLokasiKoordinat: '-',
  petaLokasiImageDataUri: PETA_LOKASI_PABRIK_DATA_URI,
  subBHeading: 'b. Kondisi Geografis',
  geoIntro:
    'Secara administratif lokasi perusahaan berada di wilayah Desa Randupitu Kecamatan Gempol Kabupaten Pasuruan dengan luas wilayah keseluruhan 386,44 Ha yang merupakan dataran rendah dengan tinggi tempat dari permukaan laut 11 meter DPL, curah hujan rata-rata 946 mm per tahun dan suhu rata-rata 31-32°C yang mempunyai batas-batas wilayah sebagai berikut :',
  geoBorders: [
    'Sebelah utara berbatasan dengan Desa Wonokoyo Kecamatan Beji;',
    'Sebelah barat berbatasan dengan Desa Kepulungan Kecamatan Gempol;',
    'Sebelah selatan berbatasan dengan Desa Nogosari Kecamatan Pandaan; dan',
    'Sebelah timur berbatasan dengan Desa Baujeng Kecamatan Beji.',
  ],
  orbitasiIntro:
    'Berikut di bawah ini disampaikan korelasi orbitasi, waktu tempuh dan letak desa dari lokasi perusahaan sebagai berikut :',
  orbitasiTitle: 'Orbitasi, Waktu Tempuh dan Letak Desa',
  orbitasiRows: [
    { id: 'orb-1', cells: ['1. Jarak ke ibu kota kecamatan (Gempol)', '8 km'] },
    { id: 'orb-2', cells: ['2. Jarak ke ibu kota kabupaten (Pasuruan)', '20 km'] },
    { id: 'orb-3', cells: ['3. Jarak ke ibu kota Propinsi (Surabaya)', '55 km'] },
    { id: 'orb-4', cells: ['4. Waktu tempuh ke ibu kota kecamatan', '15 menit'] },
    { id: 'orb-5', cells: ['5. Waktu tempuh ke ibu kota kabupaten', '35 menit'] },
    { id: 'orb-6', cells: ['6. Waktu tempuh ke ibu kota propinsi', '90 menit'] },
    {
      id: 'orb-7',
      cells: ['7. Waktu tempuh ke fasilitas terdekat (ekonomi, kesehatan, pemerintahan)', '5 menit'],
    },
  ],
  subCHeading: 'c. Kondisi Lingkungan di Area Perusahaan',
  legacyBaselineEnabled: false,
  airTitle: '1) Kualitas Air Bersih',
  airRows: [
    { id: 'air-g1', isGroupHeader: true, cells: ['Fisika', '', '', ''] },
    { id: 'air-f1', cells: ['1. Bau', '-', 'Tidak berbau', '-'] },
    { id: 'air-f2', cells: ['2. TDS', 'mg/l', '142', '1500'] },
    { id: 'air-f3', cells: ['3. Kekeruhan', 'NTU', '22', '25'] },
    { id: 'air-f4', cells: ['4. Rasa', '-', 'Tidak berasa', '-'] },
    { id: 'air-f5', cells: ['5. Suhu', '°C', '27,1', 'Suhu udara ± 3 °C'] },
    { id: 'air-f6', cells: ['6. Warna', 'TCU', '36', '50'] },
    { id: 'air-f7', cells: ['7. DHL', 'µmhos/cm', '-', '-'] },
    { id: 'air-g2', isGroupHeader: true, cells: ['Kimia', '', '', ''] },
    { id: 'air-k1', cells: ['1. Air Raksa', 'mg/l', '0,000', '0,001'] },
    { id: 'air-k2', cells: ['2. Arsen', 'mg/l', '', '0,05'] },
    { id: 'air-k3', cells: ['3. Besi', 'mg/l', '0,24', '1,0'] },
    { id: 'air-k4', cells: ['4. Fluorida', 'mg/l', '0,19', '1,5'] },
    { id: 'air-k5', cells: ['5. Kadmium', 'mg/l', '', '0,005'] },
    { id: 'air-k6', cells: ['6. Kesadahan', 'mg/l', '115,9', '500'] },
    { id: 'air-k7', cells: ['7. Khlorida', 'mg/l', '0', '600'] },
    { id: 'air-k8', cells: ['8. Krom (VI)', 'mg/l', '0,01', '0,05'] },
    { id: 'air-k9', cells: ['9. Mangan', 'mg/l', '0,04', '0,5'] },
    { id: 'air-k10', cells: ['10. Nitrat sbg N', 'mg/l', '2,3', '10'] },
    { id: 'air-k11', cells: ['11. Nitrit sbg N', 'mg/l', '0,07', '1,0'] },
    { id: 'air-k12', cells: ['12. pH', '-', '7,4', '6,5 – 9,0'] },
    { id: 'air-k13', cells: ['13. Selenium', 'mg/l', '', '0,01'] },
    { id: 'air-k14', cells: ['14. Seng', 'mg/l', '', '15'] },
    { id: 'air-k15', cells: ['15. Sianida', 'mg/l', '0,019', '0,1'] },
    { id: 'air-k16', cells: ['16. Sulfat', 'mg/l', '77', '400'] },
    { id: 'air-k17', cells: ['17. Timbal', 'mg/l', '', '0,05'] },
    { id: 'air-k18', cells: ['18. Zat organik', 'mg/l', '0', '10'] },
    { id: 'air-k19', cells: ['19. Deterjen', 'mg/l', '', '0,5'] },
  ],
  airAttachment: 'Lampiran 2.c.1. Hasil Uji Kualitas Air Bersih',
  udaraTitle: '2) Kualitas Udara Lingkungan Kerja dan Ambient',
  udaraRows: [
    { id: 'ud-g1', isGroupHeader: true, cells: ['1. Gas', '', '', '', '', '', ''] },
    { id: 'ud-1', cells: ['    - NOₓ', 'ppm', '0,0250', '0,0110', '0,0145', '3', '0,05'] },
    { id: 'ud-2', cells: ['    - CO', 'ppm', '0,7', '0,3', '0,3', '20', '20'] },
    { id: 'ud-3', cells: ['    - SO₂', 'ppm', '0,003', '<LD', '<LD', '2', '0,10'] },
    { id: 'ud-4', cells: ['2. Debu', 'mg/m³', '0,326', '0,0649', '0,1227', '10', '10'] },
    { id: 'ud-5', cells: ['3. Kebisingan', 'dB.A', '83,4', '68,7', '61,9', '85', '60'] },
  ],
  udaraAttachment: 'Lampiran 2.c.2. Hasil Uji Kualitas Udara Lingkungan Kerja dan Ambient',
  udaraKeteranganTitle: 'Keterangan :',
  udaraKeterangan: [
    { id: 'uk-1', code: '-', label: 'BML Gas dan Debu Lingkungan Kerja', value: 'SE Menaker No. 1/Men/1997' },
    { id: 'uk-2', code: '-', label: 'BML Gas dan Debu Ambient', value: 'Per Gub Jatim No. 10 Tahun 2009' },
    { id: 'uk-3', code: '-', label: 'BML Kebisingan Lingkungan Kerja', value: 'SK Menaker No. 51/Men/1999' },
    { id: 'uk-4', code: '-', label: 'BML Kebisingan Ambient', value: 'SK Menlh No. 8/Menlh/XI/1996' },
  ],
  subDHeading: 'd. Potensi Flora dan Fauna',
  floraIntro:
    'Berdasarkan hasil pengamatan secara visual terhadap potensi flora dan fauna disekitar lokasi perusahaan, sepanjang yang kami amati tidak dijumpai keberadaan flora dan fauna langka atau dilindungi. Hasil pengamatan potensi flora dan fauna adalah sebagai berikut :',
  floraTitle: 'Distribusi Tanaman Peneduh',
  floraRows: [
    { id: 'fl-1', cells: ['1. Waru', 'Hibiscus tiliaceus', 'Tanaman Liar', 'Sedikit'] },
    { id: 'fl-2', cells: ['2. Randu', 'Ceiba petandira', 'Tanaman Produktif', 'Banyak'] },
    { id: 'fl-3', cells: ['3. Sono', 'Pterocorpus indicus', 'Tanaman Penghijauan', 'Banyak'] },
    { id: 'fl-4', cells: ['4. Lamtoro', 'Leocaena glausa', 'Tanaman Penghijauan', 'Banyak'] },
    { id: 'fl-5', cells: ['5. Juwet', 'Engenia lunia', 'Tanaman Liar', 'Sedikit'] },
    { id: 'fl-6', cells: ['6. Bambu', 'Bambusa sp', 'Tanaman Liar', 'Banyak'] },
    { id: 'fl-7', cells: ['7. Jambe', 'Areca sp', 'Tanaman Liar', 'Sedikit'] },
    { id: 'fl-8', cells: ['8. Kiara payung', 'Felicium decipiens', 'Tanaman Penghijauan', 'Sedikit'] },
  ],
  floraSource: 'Sumber Data : Hasil Identifikasi (Data Primer)',
};

export const INITIAL_SECTION_3: UklUplDocument['section3'] = {
  heading: '3. Bidang Usaha dan/atau Kegiatan',
  items: [
    { id: 's3-a', code: 'a.', label: 'Nama Usaha dan/atau Kegiatan', value: 'Industri Furniture' },
    {
      id: 's3-b',
      code: 'b.',
      label: 'Izin Usaha dan/atau Kegiatan',
      value: '- 727/T/INDUSTRI/2009 tanggal 17 Juli 2009\n- 167/T/INDUSTRI/2001 tanggal 17 April 2001',
    },
    { id: 's3-c', code: 'c.', label: 'Status Penanaman Modal', value: 'PMA' },
  ],
  attachment: 'Lampiran 3.a. Surat Izin Usaha dan/atau Kegiatan',
};

export const INITIAL_SECTION_4: UklUplDocument['section4'] = {
  enabled: false,
  heading: '4. Mulai Beroperasi',
  rows: [
    { id: 'op-a', cells: ['a. Persiapan', '-'] },
    { id: 'op-b', cells: ['b. Pembebasan Lahan', '-'] },
    { id: 'op-c', cells: ['c. Konstruksi Pabrik', '-'] },
    { id: 'op-d', cells: ['d. Pemasangan Mesin', '-'] },
    { id: 'op-e', cells: ['e. Uji Coba', 'Juli 2009'] },
    { id: 'op-f', cells: ['f. Produksi Komersial', 'Oktober 2009'] },
    { id: 'op-g', cells: ['g. Lainnya (penambahan kapasitas)', 'Juli 2011'] },
  ],
};
