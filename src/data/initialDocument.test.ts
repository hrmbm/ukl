import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialDocument, loadDocumentFromStorage, STORAGE_KEY } from './initialDocument';

test('initial document preserves PKWT company header, cover, toc, and all 7 sections', () => {
  const doc = createInitialDocument();

  assert.equal(doc.kopSurat.companyName, 'PT. MITRA BINAMANDIRI MAKMUR');
  assert.equal(doc.kopSurat.emailAddress, 'mitra@mitrabina.com');
  assert.equal(doc.showPelaporanColumn, true);

  // Cover & TOC checks
  assert.equal(doc.cover.enabled, true);
  assert.equal(
    doc.cover.title,
    'Laporan Upaya Pengelolaan Lingkungan Hidup dan Upaya Pemantauan Lingkungan Hidup (UKL - UPL)',
  );
  assert.equal(doc.cover.periodTitle, 'Semester II 2026');
  assert.equal(doc.cover.details.length, 4);
  assert.equal(doc.toc.enabled, true);
  assert.equal(doc.toc.heading, 'DAFTAR ISI');
  assert.ok(doc.toc.entries.length >= 20);

  assert.equal(doc.section1.items.length, 5);
  assert.equal(doc.section2.orbitasiRows.length, 7);
  assert.equal(doc.section2.airRows.length, 28); // 2 group headers + 7 fisika + 19 kimia
  assert.equal(doc.section2.floraRows.length, 8);
  assert.equal(doc.section3.items.length, 3);
  assert.equal(doc.section4.rows.length, 7);

  // Section 5 checks
  assert.equal(doc.section5.flowcharts.length, 3);
  assert.equal(doc.section5.narratives.length, 15);
  assert.equal(doc.section5.peralatanRows.length, 41);

  // Section 6 matrices checks
  assert.equal(doc.section6.matriksPengelolaanRows.length, 21); // 14 padat + 2 cair + 4 udara + 1 transportasi
  assert.equal(doc.section6.matriksPemantauanRows.length, 21);
  assert.equal(doc.section6.pemantauanPabrikRows.length, 7);

  // Ensure reporting placeholder cells start blank and ready to fill
  assert.ok(doc.section6.matriksPengelolaanRows.every((row) => row.isianPelaporan === ''));
  assert.ok(doc.section6.matriksPemantauanRows.every((row) => row.isianPelaporan === ''));

  // Section 7 checks
  assert.equal(doc.section7.pernyataanPoints.length, 4);
  assert.equal(doc.section7.leftName, 'SRI WAHYUNI WIJAYA');
  assert.equal(doc.section7.rightName, 'MOHAMAD ILHAM');
});

test('createInitialDocument returns independent clones', () => {
  const docA = createInitialDocument();
  const docB = createInitialDocument();
  docA.kopSurat.companyName = 'UPDATED';
  docA.cover.title = 'NEW COVER';
  assert.equal(docB.kopSurat.companyName, 'PT. MITRA BINAMANDIRI MAKMUR');
  assert.notEqual(docB.cover.title, 'NEW COVER');
});

test('loadDocumentFromStorage safely migrates legacy saved drafts missing cover.details or toc', () => {
  const legacyDraft = JSON.stringify({
    kopSurat: { companyName: 'PT. MITRA CUSTOM' },
    cover: { enabled: false, highlights: [{ title: 'ReHolz' }] },
  });
  const mockStorage = {
    getItem: (k: string) => (k === STORAGE_KEY ? legacyDraft : null),
  } as Storage;

  const loaded = loadDocumentFromStorage(mockStorage);
  assert.equal(loaded.kopSurat.companyName, 'PT. MITRA CUSTOM');
  assert.equal(loaded.cover.enabled, false);
  assert.equal(loaded.cover.periodTitle, 'Semester II 2026');
  assert.equal(loaded.cover.details.length, 4);
  assert.equal(loaded.toc.heading, 'DAFTAR ISI');
});
