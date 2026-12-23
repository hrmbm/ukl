import test from 'node:test';
import assert from 'node:assert/strict';
import { computeNeracaB3Summary } from '../components/ProcessDiagrams';
import {
  computeDocumentLayoutPlan,
  getOutlineItems,
  setMajorSectionEnabled,
  syncDocumentIndexes,
} from '../utils/documentPlanner';
import { createInitialDocument, loadDocumentFromStorage, STORAGE_KEY } from './initialDocument';

test('initial document aligns with corrected DOCX, Bab II b.1-b.7, Neraca B3, and per-page Lab Appendix', () => {
  const doc = createInitialDocument();

  assert.equal(doc.kopSurat.companyName, 'PT. MITRA BINAMANDIRI MAKMUR');
  assert.equal(doc.kopSurat.emailAddress, 'mitra@mitrabina.com');
  assert.equal(doc.sectionOrder.length, 15);

  // Cover & Kata Pengantar
  assert.equal(doc.cover.enabled, true);
  assert.equal(doc.cover.kicker, 'DOKUMEN PELAPORAN LINGKUNGAN HIDUP');
  assert.equal(
    doc.cover.title,
    'Laporan Pelaksanaan Upaya Pengelolaan Lingkungan Hidup dan Upaya Pemantauan Lingkungan Hidup (UKL - UPL)',
  );
  assert.equal(doc.cover.periodTitle, 'Semester II 2026');
  assert.equal(doc.cover.details.length, 0);
  assert.equal(doc.cover.footerLeftLabel, '');
  assert.equal(doc.cover.footerLeftLine1, 'Kabupaten Pasuruan, Provinsi Jawa Timur');
  assert.equal(doc.cover.footerLeftLine2, '');

  assert.equal(doc.kataPengantar.enabled, true);
  assert.equal(doc.kataPengantar.heading, 'KATA PENGANTAR');
  assert.equal(doc.kataPengantar.paragraphs.length, 3);
  assert.ok(doc.kataPengantar.paragraphs[1].includes('Nomor 22 Tahun 2021'));
  assert.equal(doc.kataPengantar.signatoryName, 'Diana Anita Sari');

  // TOC & Front Lists
  assert.equal(doc.toc.enabled, true);
  assert.equal(doc.toc.autoSync, true);
  assert.equal(doc.toc.heading, 'DAFTAR ISI');
  assert.equal(doc.toc.entries.length, 19);
  assert.equal(doc.frontLists.enabled, true);
  assert.equal(doc.frontLists.gambarEntries.length, 6);
  assert.equal(doc.frontLists.tabelEntries.length, 13);

  // Bab I
  assert.equal(doc.section1.items.length, 5);
  assert.equal(doc.section1.items[3].value, 'Sri Wahyuni');
  assert.equal(doc.section1.items[4].value, 'Diana Anita Sari');
  assert.equal(doc.section1.attachments.length, 0);
  assert.equal(doc.section2.adminAttachment, '');
  assert.equal(doc.section2.orbitasiRows.length, 7);
  assert.ok(doc.section2.orbitasiRows[3].cells[1].includes('menit'));
  assert.equal(doc.section2.legacyBaselineEnabled, false);
  assert.ok((doc.section2.petaLokasiImageDataUri ?? '').startsWith('data:image/jpeg;base64,'));
  assert.equal(doc.section2.airRows.length, 28);
  assert.equal(doc.section2.floraRows.length, 8);
  assert.equal(doc.section3.items.length, 3);
  assert.equal(doc.section3.items[2].value, 'PMA');
  assert.equal(doc.section3.attachment, '');
  assert.equal(doc.section4.enabled, false);
  assert.equal(doc.section4.rows.length, 7);

  // Bab I.B.5
  assert.equal(doc.section5.flowcharts.length, 3);
  assert.equal(doc.section5.flowcharts[0].enabled, true);
  assert.equal(doc.section5.flowcharts[1].enabled, true);
  assert.equal(doc.section5.flowcharts[2].enabled, false);
  assert.equal(doc.section5.narratives.length, 15);
  assert.equal(doc.section5.produksiAttachment, '');
  assert.equal(doc.section5.peralatanRows.length, 41);
  assert.equal(doc.section5.energiRows.length, 4);
  assert.equal(doc.section5.sumberAirAttachment, '');
  assert.equal(doc.section5.lahanAttachment1, 'Lampiran 5.c4.1. Lay Out Pabrik');
  assert.equal(doc.section5.lahanAttachment2, '');
  assert.equal(doc.section5.lahanAttachment3, '');
  assert.equal(doc.section5.tenagaKerjaAttachment, '');
  assert.equal(doc.section5.neracaAir.sumurDalamLabel, 'Tandon Air');

  // Bab II Matrices & b.1 - b.7
  assert.equal(doc.section6.dampakEnabled, false);
  assert.equal(doc.section6.pengelolaanPabrikEnabled, false);
  assert.equal(doc.section6.pemantauanPabrikEnabled, false);
  assert.equal(doc.section6.matriksPengelolaanRows.length, 21);
  assert.equal(doc.section6.matriksPemantauanRows.length, 21);
  assert.equal(doc.section6.pemantauanPabrikRows.length, 7);
  assert.deepEqual(doc.section6.monitoringSub.order, [
    'limbahKayu',
    'sampah',
    'udaraAmbien',
    'udaraKerja',
    'airLimbah',
    'neracaB3',
    'tpsB3',
  ]);
  assert.equal(doc.section6.monitoringSub.neracaB3.rows.length, 4);
  assert.deepEqual(
    doc.section6.monitoringSub.neracaB3.rows.map((r) => r.kodeLimbah),
    ['B104d', 'A323-1', 'B107d', 'B105d'],
  );
  assert.equal(doc.section6.monitoringSub.tpsB3.rows.length, 4);

  // Bab III & Appendix
  assert.equal(doc.section7.enabled, true);
  assert.equal(doc.section7.pernyataanEnabled, false);
  assert.equal(doc.section7.pernyataanPoints.length, 4);
  assert.equal(doc.appendix.enabled, true);
  assert.equal(doc.appendix.lampiranHeading, 'c. LAMPIRAN');
  assert.equal(doc.appendix.labPages.length, 4);
  assert.equal(doc.appendix.fotoEnabled, true);
  assert.equal(doc.appendix.fotoHeading, 'FOTO - FOTO DOKUMENTASI UMUM');
  assert.equal(doc.appendix.fotoSlots.length, 5);
});

test('createInitialDocument returns independent clones', () => {
  const docA = createInitialDocument();
  const docB = createInitialDocument();
  docA.kopSurat.companyName = 'UPDATED';
  docA.cover.title = 'NEW COVER';
  docA.section6.monitoringSub.neracaB3.rows[0].dihasilkanKg = '999';
  assert.equal(docB.kopSurat.companyName, 'PT. MITRA BINAMANDIRI MAKMUR');
  assert.notEqual(docB.cover.title, 'NEW COVER');
  assert.equal(docB.section6.monitoringSub.neracaB3.rows[0].dihasilkanKg, '0');
});

test('loadDocumentFromStorage safely migrates legacy saved drafts missing new monitoring & appendix fields', () => {
  const legacyDraft = JSON.stringify({
    kopSurat: { companyName: 'PT. MITRA CUSTOM' },
    cover: { enabled: false },
    sectionOrder: ['bab1_lokasi', 'bab1_identitas'],
  });
  const mockStorage = {
    getItem: (k: string) => (k === STORAGE_KEY ? legacyDraft : null),
  } as Storage;

  const loaded = loadDocumentFromStorage(mockStorage);
  assert.equal(loaded.kopSurat.companyName, 'PT. MITRA CUSTOM');
  assert.equal(loaded.cover.enabled, false);
  assert.equal(loaded.cover.periodTitle, 'Semester II 2026');
  assert.equal(loaded.sectionOrder[0], 'bab1_lokasi');
  assert.equal(loaded.sectionOrder[1], 'bab1_identitas');
  assert.equal(loaded.sectionOrder.length, 15);
  assert.equal(loaded.section6.monitoringSub.order.length, 7);
  assert.equal(loaded.appendix.labPages.length, 4);
  assert.ok((loaded.section2.petaLokasiImageDataUri ?? '').startsWith('data:image/jpeg;base64,'));
});

test('computeNeracaB3Summary calculates totals, sisa, and % terkelola accurately', () => {
  const summary = computeNeracaB3Summary([
    {
      id: '1',
      no: '1',
      jenisLimbahB3: 'Kaleng Bekas',
      kodeLimbah: 'B104d',
      sumber: 'Colouring',
      saldoAwalKg: '20',
      dihasilkanKg: '80',
      diserahkanKg: '75',
      sisaTpsKg: '25',
      pihakKetiga: 'Berizin',
    },
    {
      id: '2',
      no: '2',
      jenisLimbahB3: 'Olie Bekas',
      kodeLimbah: 'B105d',
      sumber: 'Maintenance',
      saldoAwalKg: '0',
      dihasilkanKg: '100',
      diserahkanKg: '75',
      sisaTpsKg: '25',
      pihakKetiga: 'Berizin',
    },
  ]);

  assert.equal(summary.totalSaldoAwal, 20);
  assert.equal(summary.totalDihasilkan, 180);
  assert.equal(summary.totalDiserahkan, 150);
  assert.equal(summary.totalSisa, 50);
  assert.equal(summary.totalPctTerkelola, 75);
});

test('documentPlanner dynamically syncs TOC, Daftar Gambar, Daftar Tabel, and outline after reordering & toggles', () => {
  let doc = createInitialDocument();
  doc = setMajorSectionEnabled(doc, 'bab2_dampak', true);
  doc.section6.monitoringSub.order = [
    'neracaB3',
    'limbahKayu',
    'sampah',
    'udaraAmbien',
    'udaraKerja',
    'airLimbah',
    'tpsB3',
  ];
  doc.section6.monitoringSub.meta.udaraAmbien.enabled = false;
  doc.section5.flowcharts[2].enabled = true;

  const synced = syncDocumentIndexes(doc);
  const plan = computeDocumentLayoutPlan(synced);
  const outline = getOutlineItems(synced);

  assert.ok(plan.orderedActiveSections.includes('bab2_dampak'));
  assert.ok(synced.toc.entries.some((e) => e.targetId === 'bagian-6a'));
  assert.ok(!synced.toc.entries.some((e) => e.targetId === 'sub-udaraAmbien'));
  assert.ok(!outline.some((o) => o.id === 'sub-udaraAmbien'));

  const subIdsInToc = synced.toc.entries
    .filter((e) => e.targetId?.startsWith('sub-'))
    .map((e) => e.targetId);
  assert.equal(subIdsInToc[0], 'sub-neracaB3');
  assert.equal(subIdsInToc[1], 'sub-limbahKayu');

  assert.ok(synced.frontLists.gambarEntries.some((g) => g.title.includes('Plastik')));
  assert.ok(!synced.frontLists.tabelEntries.some((t) => t.id === 'tb-udaraAmbien'));
});
