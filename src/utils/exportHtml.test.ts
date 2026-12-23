import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialDocument } from '../data/initialDocument';
import { generateHtmlReport } from './exportHtml';

test('generateHtmlReport produces valid standalone HTML with Sampul, Kata Pengantar, Daftar Isi, Daftar Gambar/Tabel, BAB I-III, and Lampiran', () => {
  const doc = createInitialDocument();
  doc.section6.matriksPengelolaanRows[0].isianPelaporan = 'Sudah diangkut ke TPS 2x seminggu';
  const html = generateHtmlReport(doc);

  assert.ok(html.startsWith('<!DOCTYPE html>'));
  assert.ok(html.includes('cover-sheet'));
  assert.ok(html.includes('data:image/png;base64,'));
  assert.ok(html.includes('LAPORAN PELAKSANAAN'));
  assert.ok(html.includes('Upaya Pengelolaan Lingkungan dan Upaya Pemantauan Lingkungan (UKL-UPL)'));
  assert.ok(html.includes('Periode Bulan Juli s/d Desember Tahun 2026 — Semester II'));
  assert.ok(html.includes('KATA PENGANTAR'));
  assert.ok(html.includes('Peraturan Pemerintah Republik Indonesia Nomor 27 Tahun 2012'));
  assert.ok(html.includes('DAFTAR ISI'));
  assert.ok(html.includes('DAFTAR GAMBAR'));
  assert.ok(html.includes('DAFTAR TABEL'));
  assert.ok(html.includes('BAB I PENDAHULUAN'));
  assert.ok(html.includes('A. Identitas Pemrakarsa'));
  assert.ok(html.includes('B. Deskripsi Kegiatan'));
  assert.ok(html.includes('BAB II PELAKSANAAN DAN EVALUASI'));
  assert.ok(html.includes('BAB III PENUTUP'));
  assert.ok(html.includes('LAMPIRAN'));
  assert.ok(html.includes('FOTO - FOTO'));
  assert.ok(html.includes('PT. MITRA BINAMANDIRI MAKMUR'));
  assert.ok(html.includes('mitra@mitrabina.com'));
  assert.ok(html.includes('sheet-portrait'));
  assert.ok(html.includes('sheet-landscape'));
  assert.ok(html.includes('Isi Pelaporan / Realisasi'));
  assert.ok(html.includes('Sudah diangkut ke TPS 2x seminggu'));
  assert.ok(html.includes('SRI WAHYUNI WIJAYA'));
  assert.ok(html.includes('MOHAMAD ILHAM'));
  assert.ok(!html.includes('ReHolz'));
  assert.ok(!html.includes('PROFIL PRODUK'));
  assert.ok(!html.includes('fonts.googleapis.com'));

  // Verify A. Identitas Pemrakarsa groups section 1, 3, and 4 before B. Deskripsi Kegiatan (section 2 & 5)
  const idxBab1A = html.indexOf('<div class="bab-sub-h">A. Identitas Pemrakarsa</div>');
  const idxMulai = html.indexOf('4. Mulai Beroperasi');
  const idxBab1B = html.indexOf('<div class="bab-sub-h" style="margin-top:16px;">B. Deskripsi Kegiatan</div>');
  const idxLokasi = html.indexOf('2. Lokasi Kegiatan');
  assert.ok(idxBab1A > 0 && idxMulai > idxBab1A && idxBab1B > idxMulai && idxLokasi > idxBab1B);
});

test('generateHtmlReport respects showPelaporanColumn, cover, kataPengantar, toc, frontLists, and appendix toggles', () => {
  const doc = createInitialDocument();
  doc.showPelaporanColumn = false;
  doc.cover.enabled = false;
  doc.kataPengantar.enabled = false;
  doc.toc.enabled = false;
  doc.frontLists.enabled = false;
  doc.appendix.enabled = false;
  const html = generateHtmlReport(doc);

  assert.ok(!html.includes('Isi Pelaporan / Realisasi'));
  assert.ok(!html.includes('<div class="sheet sheet-portrait cover-sheet">'));
  assert.ok(!html.includes('<div class="bab-title">KATA PENGANTAR</div>'));
  assert.ok(!html.includes('<div class="doc-title toc-heading">DAFTAR ISI</div>'));
  assert.ok(!html.includes('<div class="bab-title">DAFTAR GAMBAR</div>'));
  assert.ok(!html.includes('<div class="bab-title">LAMPIRAN</div>'));
});
