# Rencana & Progres Pembuatan Draft Laporan UKL-UPL (PT. Mitra Binamandiri Makmur)

Dokumen ini mencatat rencana kerja dalam checkpoint kecil-kecil agar mudah dipantau dan dilanjutkan oleh AI lain kapan saja.

## Tujuan Utama
1. Menyusun seluruh isi hasil scan (halaman 1–36) bagian Pendahuluan dan Matriks tanpa mengubah kalimat resmi (perubahan seminimal mungkin).
2. Merapikan semua tabel menjadi format laporan modern resmi untuk Dinas, lengkap dengan Kop Perusahaan resmi (mengikuti contoh PKWT) di setiap halaman.
3. Menyediakan sub-bagian pemantauan terstruktur (`b.1`–`b.7`), **Neraca Limbah B3**, slot MOU pengelola sampah, bukti foto + titik koordinat, serta lampiran hasil lab per halaman yang fleksibel disusun ulang dan sinkron otomatis dengan Daftar Isi.
4. Semua teks, angka, tabel, kop surat, dan tanda tangan bisa diedit langsung secara fleksibel dan tersimpan otomatis.
5. Hasil akhir dapat diunduh sebagai **HTML** (siap cetak per halaman berkop) dan **DOCX** (Microsoft Word dengan kop resmi di setiap halaman, grafik PNG resolusi tinggi, serta dukungan halaman Portrait & Landscape untuk matriks).
6. Tampilan aplikasi bersih (UI Clean), tanpa teks panduan yang bertele-tele.

---

## Daftar Checkpoint Kecil

- [x] **CP-01**: Membaca dan mencatat seluruh isi scan PDF UKL-UPL (34 halaman scan / hal. 1–36) serta contoh Kop Surat PKWT.
- [x] **CP-02**: Membuat file rencana & progres ini serta memasang library pembuat file Word (`docx`).
- [x] **CP-03**: Menyiapkan tipe data dokumen terstruktur (`src/types/uklUpl.ts`) agar semua bagian (Kop, Bagian 1–7, Flowchart, Neraca Air, Tabel & Matriks) fleksibel diedit, ditambah, atau dihapus barisnya.
- [x] **CP-04**: Menyalin data lengkap Bagian 1 s/d Bagian 4 (Identitas, Lokasi, Kualitas Air & Udara, Flora/Fauna, Bidang Usaha, Mulai Beroperasi) ke `src/data/section1to4.ts`.
- [x] **CP-05**: Menyalin data lengkap Bagian 5 (Flowchart Mebel Kayu/Aluminium/Plastik, Narasi Proses 1–15, Kapasitas Produksi, Bahan Baku & Penolong, Peralatan 41 unit, Energi, Air & Neraca Air, Lahan, Tenaga Kerja, BBM, Kendaraan) ke `src/data/section5.ts`.
- [x] **CP-06**: Menyalin data lengkap Bagian 6 & Bagian 7 (Dampak Lingkungan, Matriks Pengelolaan Limbah & Pabrik, Matriks Pemantauan Limbah & Pabrik, Pelaporan & Pernyataan Pelaksana hal. 35–36) beserta kolom/tempat Isian Pelaporan ke `src/data/section6to7.ts`.
- [x] **CP-07**: Membuat data awal gabungan (`src/data/initialDocument.ts`) dan unit test verifikasi kelengkapan data (`src/data/initialDocument.test.ts`).
- [x] **CP-08**: Membuat modul ekspor **HTML Resmi** (`src/utils/exportHtml.ts`) dengan Kop Surat di tiap blok halaman cetak, tabel rapi, dan CSS cetak A4 Portrait/Landscape + unit test.
- [x] **CP-09**: Membuat modul ekspor **DOCX Resmi** (`src/utils/exportDocx.ts`) menggunakan `docx` dengan Kop Surat pada Header setiap halaman (Portrait & Landscape untuk Matriks) + unit test.
- [x] **CP-10**: Membangun komponen Kop Surat resmi bergaya PKWT (`src/components/KopSurat.tsx`) dan komponen Diagram Flowchart & Neraca Air yang rapi dan editable (`src/components/ProcessDiagrams.tsx`).
- [x] **CP-11**: Membangun komponen editor/tampilan dokumen per halaman A4 yang bisa diedit langsung (inline edit, tambah/hapus baris tabel, toggle kolom pelaporan) (`src/components/DocumentCanvas.tsx` & `src/components/EditableTable.tsx`).
- [x] **CP-12**: Membangun kerangka utama aplikasi UI Clean dengan navigasi daftar isi di kiri, toolbar ekspor (HTML, DOCX, Cetak/PDF, Reset) di atas, dan penyimpanan otomatis `localStorage` (`src/App.tsx`).
- [x] **CP-13**: Menjalankan semua unit test, kompilasi (`compile_applet` & `lint_applet`), dan verifikasi visual langsung di browser (`playwright-cli`) hingga bersih tanpa cacat.
- [x] **CP-14**: Mengekstrak logo asli MITRA tanpa mengubah/menulis ulang logo (`mitra-logo.png` & `mitra-logo-tealbg.png`) serta foto produksi dari lampiran menjadi aset lokal mandiri (`src/data/mitraMedia.ts`).
- [x] **CP-15**: Menambahkan struktur data Sampul (tema Mitra + Produk Mitra/ReHolz + Lingkungan Hidup) dan Daftar Isi yang sepenuhnya bisa diedit (`src/types/uklUpl.ts`, `src/data/coverAndToc.ts`, `src/data/initialDocument.ts`).
- [x] **CP-16**: Membuat tampilan Sampul dan Daftar Isi yang fleksibel diedit langsung (`src/components/CoverSheet.tsx`, `src/components/TocSheet.tsx`) beserta navigasi dan opsi tampil/sembunyi di `src/App.tsx`.
- [x] **CP-17**: Menambahkan halaman Sampul (termasuk logo asli & visual Mitra/ReHolz) dan Daftar Isi ke hasil ekspor **HTML** dan **DOCX** (`src/utils/exportHtml.ts`, `src/utils/exportDocx.ts`).
- [x] **CP-18**: Menjadikan aplikasi 100% independen untuk GitHub Pages (`base: './'`, tanpa Google Fonts/layanan eksternal/AI Studio, dan workflow `.github/workflows/deploy.yml`).
- [x] **CP-19**: Menjalankan unit test, build (`compile_applet` & `lint_applet`), dan verifikasi tampilan Sampul + Daftar Isi langsung di browser.
- [x] **CP-20**: Menyesuaikan judul resmi Sampul & Dokumen menjadi **Laporan Upaya Pengelolaan Lingkungan Hidup dan Upaya Pemantauan Lingkungan Hidup (UKL - UPL) Semester II 2026**, membuang seluruh komponen promosi/ReHolz/profil produk yang tidak perlu, serta memperbarui tampilan Sampul, ekspor HTML, dan ekspor DOCX agar bersih, formal, dan resmi.
- [x] **CP-21**: Memperbaiki responsivitas header mobile, memverifikasi ulang seluruh unit test (`tsx --test`), `compile_applet`, `lint_applet`, `vite build`, dan tampilan browser desktop + mobile.
- [x] **CP-22**: Memperbaiki penyebab layar putih GitHub Pages dengan menghapus `.github/workflows/jekyll-gh-pages.yml` (Jekyll) dan menggantinya dengan `.github/workflows/deploy.yml` (Node.js + `npm run build` Vite + `dist/.nojekyll`), serta memverifikasi bundle `dist/` berjalan normal di subpath `/repo-test/`.
- [x] **CP-23**: Memperbarui workflow `.github/workflows/deploy.yml` ke aksi Node.js 24 (`actions/checkout@v5`, `actions/setup-node@v5` dengan `node-version: "24"`, `actions/upload-pages-artifact@v5`) agar bebas peringatan depresiasi Node.js 20 di GitHub Actions.
- [x] **CP-24**: Menyesuaikan versi `esbuild` di `package.json` menjadi `^0.28.0` agar cocok dengan `vite@^8.3.0` (`npm install` lolos bersih 0 konflik & 0 kerentanan pada GitHub Actions).
- [x] **CP-25**: Memodernisasi format visual seluruh tabel resmi (`.official-table`, Daftar Isi, Matriks 6.a–6.c.2, serta ekspor HTML & DOCX) dan diagram alir proses + neraca air (5.a & 5.c.3) dengan palet resmi teal `#094552`, garis halus `#CBD5E1`, serta konektor ortogonal tanpa mengubah satu huruf pun isi teks dokumen.
- [x] **CP-26**: Menyelaraskan struktur bab dan judul laporan sesuai format Template UKL-UPL (Halaman Judul `LAPORAN PELAKSANAAN`, **Kata Pengantar** editable, Daftar Isi, Daftar Gambar & Daftar Tabel, `BAB I PENDAHULUAN` [A. Identitas Pemrakarsa & B. Deskripsi Kegiatan], `BAB II PELAKSANAAN DAN EVALUASI`, `BAB III PENUTUP`, serta `LAMPIRAN` & `FOTO - FOTO`) pada editor, ekspor HTML, dan ekspor DOCX tanpa mengubah seluruh isi teks data yang sudah ada.
- [x] **CP-27**: Menyimpan gambar Peta Lokasi Pabrik (`public/assets/peta-lokasi-pabrik.jpg` & data URI mandiri di `src/data/petaLokasiMedia.ts`) dari file DOCX terbaru.
- [x] **CP-28**: Memperbarui tipe data (`src/types/uklUpl.ts`) untuk blok foto & titik koordinat, MOU sampah, sub-tabel pemantauan `b.1`–`b.7`, Neraca B3, lampiran hasil lab per halaman, serta konfigurasi susun ulang/penomoran dinamis.
- [x] **CP-29**: Menyelaraskan isi resmi Sampul, Kata Pengantar (PP No. 22 Tahun 2021 & Diana Anita Sari), Bab I, dan Bab II Matriks dengan koreksi pada file DOCX terbaru.
- [x] **CP-30**: Menambahkan data awal terstruktur Bab II.b (`b.1` Pengeluaran Limbah Kayu, `b.2` Pengelolaan Sampah + slot MOU, `b.3` Udara Ambien, `b.4` Udara Lingkungan Kerja, `b.5` Air Limbah, `b.6` Neraca Limbah B3, `b.7` Pemantauan TPS B3) dan `c. Lampiran` per hasil uji lab (`src/data/monitoringAndB3.ts`).
- [x] **CP-31**: Menghapus kolom `Isi Pelaporan / Realisasi` dan `Isi Pelaporan / Kondisi` di editor, ekspor HTML, dan ekspor DOCX (`MatrixSection.tsx`, `exportHtml.ts`, `exportDocx.ts`, `App.tsx`).
- [x] **CP-32**: Membuat komponen bukti lapangan (`src/components/EvidenceBlock.tsx`) untuk unggah/preview foto terkompresi, titik koordinat, tanggal, dan slot MOU pengelola sampah.
- [x] **CP-33**: Membuat komponen editor Sub-Bab Pemantauan `b.1`–`b.7` dan **Neraca B3** beserta grafik modern (`src/components/MonitoringSubSections.tsx` & `src/components/ProcessDiagrams.tsx`).
- [x] **CP-34**: Memperbarui komponen Lampiran (`src/components/AppendixSheet.tsx`) menjadi halaman terpisah per hasil uji laboratorium dan dokumentasi foto.
- [x] **CP-35**: Membangun utilitas sinkronisasi penomoran, Daftar Isi, Daftar Gambar, Daftar Tabel, dan susun ulang bab dinamis (`src/utils/documentPlanner.ts`) di editor & sidebar.
- [x] **CP-36**: Membuat renderer grafik PNG resolusi tinggi untuk DOCX (`src/utils/chartRenderer.ts`) mencakup Flowchart, Neraca Air, dan Neraca B3.
- [x] **CP-37**: Memperbarui ekspor HTML (`src/utils/exportHtml.ts`) agar memuat Peta Lokasi, sub-tabel `b.1`–`b.7`, Neraca B3 + grafik SVG, foto, koordinat, MOU, dan lampiran hasil lab per halaman.
- [x] **CP-38**: Memperbarui ekspor DOCX (`src/utils/exportDocx.ts`) agar menyematkan chart PNG modern, Peta Lokasi, foto, koordinat, MOU, sub-tabel `b.1`–`b.7`, Neraca B3, dan lampiran hasil lab per halaman.
- [x] **CP-39**: Memperbarui unit test (`initialDocument.test.ts`, `exportHtml.test.ts`, `exportDocx.test.ts`) serta memverifikasi `tsx --test`, `compile_applet`, `lint_applet`, dan `vite build`.
- [x] **CP-40**: Menyelaraskan penuh seluruh pengurangan dan perubahan isi dari file DOCX terbaru (menghapus baris detail & label tujuan sampul yang dihapus, menghapus catatan `Lampiran 1.a`, `1.e`, `2.a`, `3.a`, `5.b1.1`, `5.c3.1`, `5.c4.2`, `5.c4.4`, `5.c5` yang dihapus di DOCX sambil mempertahankan `Lampiran 5.c4.1`, menyamakan redaksi tepat baris `mp-b1`, serta memutus pemuatan draft lama agar bawaan DOCX langsung tampil).

---

## Catatan Penting untuk AI Lanjutan
- Urutan halaman scan asli: PDF hal. 33 adalah hal. 36 (Pernyataan Pelaksana bertanda tangan) dan PDF hal. 34 adalah hal. 35 (Pelaporan). Dalam dokumen akhir sudah diurutkan menjadi hal. 35 lalu hal. 36.
- Kop Surat mengikuti PKWT (`PT. MITRA BINAMANDIRI MAKMUR`, `Ds. Randupitu, Kec. Gempol, Pasuruan – East Java, Indonesia`, `Telp : 62–343–632266, 632366, Fax : 62–343–642127`, `E-mail : mitra@mitrabina.com`).
- Logo asli MITRA diekstrak langsung dari poster lampiran dan **tidak boleh digambar ulang / rewrite**.
- Aplikasi dibuat 100% statis (client-side) tanpa ketergantungan Google AI Studio atau CDN eksternal sehingga siap di-host di GitHub Pages.
- Semua teks hasil scan dijaga keasliannya; kolom khusus pelaporan pada Matriks disediakan agar mudah diisi pengguna.

