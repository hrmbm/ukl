import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialDocument } from '../data/initialDocument';
import { generateHtmlReport } from './exportHtml';

test('generateHtmlReport produces valid standalone HTML with Sampul, Daftar Isi, Kop Surat, and Pelaporan columns', () => {
  const doc = createInitialDocument();
  doc.section6.matriksPengelolaanRows[0].isianPelaporan = 'Sudah diangkut ke TPS 2x seminggu';
  const html = generateHtmlReport(doc);

  assert.ok(html.startsWith('<!DOCTYPE html>'));
  assert.ok(html.includes('cover-sheet'));
  assert.ok(html.includes('data:image/png;base64,'));
  assert.ok(html.includes('Laporan Upaya Pengelolaan Lingkungan Hidup dan Upaya Pemantauan Lingkungan Hidup (UKL - UPL)'));
  assert.ok(html.includes('Semester II 2026'));
  assert.ok(!html.includes('ReHolz'));
  assert.ok(!html.includes('PROFIL PRODUK'));
  assert.ok(html.includes('DAFTAR ISI'));
  assert.ok(html.includes('PT. MITRA BINAMANDIRI MAKMUR'));
  assert.ok(html.includes('mitra@mitrabina.com'));
  assert.ok(html.includes('sheet-portrait'));
  assert.ok(html.includes('sheet-landscape'));
  assert.ok(html.includes('Isi Pelaporan / Realisasi'));
  assert.ok(html.includes('Sudah diangkut ke TPS 2x seminggu'));
  assert.ok(html.includes('SRI WAHYUNI WIJAYA'));
  assert.ok(html.includes('MOHAMAD ILHAM'));
  assert.ok(!html.includes('fonts.googleapis.com'));
});

test('generateHtmlReport respects showPelaporanColumn, cover.enabled, and toc.enabled toggles', () => {
  const doc = createInitialDocument();
  doc.showPelaporanColumn = false;
  doc.cover.enabled = false;
  doc.toc.enabled = false;
  const html = generateHtmlReport(doc);

  assert.ok(!html.includes('Isi Pelaporan / Realisasi'));
  assert.ok(!html.includes('<div class="sheet sheet-portrait cover-sheet">'));
  assert.ok(!html.includes('<div class="doc-title">DAFTAR ISI</div>'));
});
