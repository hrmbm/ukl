import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialDocument } from '../data/initialDocument';
import { syncDocumentIndexes } from '../utils/documentPlanner';
import { generateHtmlReport } from './exportHtml';

const TINY_PNG_DATA_URI =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

test('generateHtmlReport produces complete official HTML without Realisasi column and with Bab II b.1-b.7 & Lab Appendix', () => {
  let doc = createInitialDocument();
  doc.section6.monitoringSub.limbahKayu.serbukRows[0].jumlahKg = '450';
  doc.section6.monitoringSub.sampah.mou.nomorMou = 'MOU/MBM/2026/07';
  doc.section6.monitoringSub.sampah.mou.imageDataUri = TINY_PNG_DATA_URI;
  doc.section6.monitoringSub.neracaB3.rows[0].dihasilkanKg = '120';
  doc.section6.monitoringSub.neracaB3.rows[0].diserahkanKg = '100';
  doc.section6.monitoringSub.tpsB3.evidence.photos[0].imageDataUri = TINY_PNG_DATA_URI;
  doc = syncDocumentIndexes(doc);

  const html = generateHtmlReport(doc);

  assert.ok(html.startsWith('<!DOCTYPE html>'));
  assert.ok(html.includes('DOKUMEN PELAPORAN LINGKUNGAN HIDUP'));
  assert.ok(html.includes('Semester II 2026'));
  assert.ok(html.includes('Nomor 22 Tahun 2021'));
  assert.ok(html.includes('Diana Anita Sari'));
  assert.ok(html.includes('Sri Wahyuni'));
  assert.ok(html.includes('DAFTAR ISI'));
  assert.ok(html.includes('DAFTAR GAMBAR'));
  assert.ok(html.includes('DAFTAR TABEL'));
  assert.ok(html.includes('BAB I PENDAHULUAN'));
  assert.ok(html.includes('Peta Lokasi Pabrik'));
  assert.ok(html.includes('BAB II PELAKSANAAN DAN EVALUASI'));
  assert.ok(html.includes('Tabel Pengeluaran Limbah Kayu'));
  assert.ok(html.includes('- Limbah Serbuk Kayu'));
  assert.ok(html.includes('- Limbah Potongan Kayu'));
  assert.ok(html.includes('450'));
  assert.ok(html.includes('Tabel Pengelolaan Sampah'));
  assert.ok(html.includes('MOU/MBM/2026/07'));
  assert.ok(html.includes('Tabel Pemantauan Udara Ambien'));
  assert.ok(html.includes('Tabel Pemantauan Udara Lingkungan Kerja'));
  assert.ok(html.includes('Tabel Pemantauan Air Limbah'));
  assert.ok(html.includes('Neraca Limbah B3'));
  assert.ok(html.includes('B104d'));
  assert.ok(html.includes('<svg'));
  assert.ok(html.includes('Tabel Pemantauan TPS B3'));
  assert.ok(html.includes('c. LAMPIRAN'));
  assert.ok(html.includes('LAMPIRAN 1'));
  assert.ok(html.includes('LAMPIRAN 4'));
  assert.ok(html.includes('FOTO - FOTO DOKUMENTASI UMUM'));
  assert.ok(html.includes(TINY_PNG_DATA_URI));
  assert.ok(!html.includes('Isi Pelaporan / Realisasi'));
  assert.ok(!html.includes('Isi Pelaporan / Kondisi'));
  assert.ok(!html.includes('Lampiran 1.a. Akte Pendirian'));
  assert.ok(!html.includes('Lampiran 3.a. Surat Izin'));
  assert.ok(!html.includes('Lampiran 5.b1.1. Laporan Kegiatan'));
  assert.ok(!html.includes('Lampiran 5.c3.1. Surat Izin'));
  assert.ok(!html.includes('Lampiran 5.c5. Laporan Ketenagakerjaan'));
  assert.ok(html.includes('Lampiran 5.c4.1. Lay Out Pabrik'));
  assert.ok(!html.includes('fonts.googleapis.com'));
});

test('generateHtmlReport respects section toggles and sub-section reordering', () => {
  const doc = createInitialDocument();
  doc.cover.enabled = false;
  doc.kataPengantar.enabled = false;
  doc.toc.enabled = false;
  doc.frontLists.enabled = false;
  doc.appendix.enabled = false;
  doc.section6.monitoringSub.meta.udaraAmbien.enabled = false;
  doc.section6.monitoringSub.order = [
    'tpsB3',
    'neracaB3',
    'limbahKayu',
    'sampah',
    'udaraAmbien',
    'udaraKerja',
    'airLimbah',
  ];

  const html = generateHtmlReport(doc);

  assert.ok(!html.includes('class="sheet sheet-portrait cover-sheet"'));
  assert.ok(!html.includes('<div class="bab-title">KATA PENGANTAR</div>'));
  assert.ok(!html.includes('<div class="doc-title toc-heading">DAFTAR ISI</div>'));
  assert.ok(!html.includes('<div class="bab-title">DAFTAR GAMBAR</div>'));
  assert.ok(!html.includes('LAMPIRAN 1'));
  assert.ok(!html.includes('Tabel Pemantauan Udara Ambien'));

  const idxTps = html.indexOf('Tabel Pemantauan TPS B3');
  const idxNeraca = html.indexOf('Neraca Limbah B3');
  assert.ok(idxTps > 0 && idxNeraca > idxTps);
});
