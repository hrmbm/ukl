import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialDocument } from '../data/initialDocument';
import { syncDocumentIndexes } from '../utils/documentPlanner';
import { generateDocxBuffer } from './exportDocx';

const TINY_PNG_DATA_URI =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

test('generateDocxBuffer builds valid DOCX zip archive with Peta Lokasi, Bab II b.1-b.7, Neraca B3, and Lab Appendix', async () => {
  let doc = createInitialDocument();
  doc.section6.monitoringSub.limbahKayu.serbukRows[0].jumlahKg = '300';
  doc.section6.monitoringSub.sampah.mou.imageDataUri = TINY_PNG_DATA_URI;
  doc.section6.monitoringSub.neracaB3.rows[0].dihasilkanKg = '90';
  doc.section6.monitoringSub.neracaB3.rows[0].diserahkanKg = '90';
  doc.section6.monitoringSub.tpsB3.evidence.photos[0].imageDataUri = TINY_PNG_DATA_URI;
  doc.appendix.labPages[0].photos[0].imageDataUri = TINY_PNG_DATA_URI;
  doc = syncDocumentIndexes(doc);

  const buffer = await generateDocxBuffer(doc);
  assert.ok(buffer.byteLength > 25000, `Expected buffer > 25KB, got ${buffer.byteLength}`);
  assert.equal(buffer[0], 0x50);
  assert.equal(buffer[1], 0x4b);
});

test('generateDocxBuffer handles optional section toggles and reordered sections cleanly', async () => {
  const doc = createInitialDocument();
  doc.cover.enabled = false;
  doc.kataPengantar.enabled = false;
  doc.toc.enabled = false;
  doc.frontLists.enabled = false;
  doc.appendix.enabled = false;
  doc.section2.legacyBaselineEnabled = true;
  doc.section6.dampakEnabled = true;
  doc.section6.monitoringSub.meta.airLimbah.enabled = false;
  doc.sectionOrder = [
    ...doc.sectionOrder.filter((id) => id !== 'bab2_pemantauan_sub'),
    'bab2_pemantauan_sub',
  ];

  const buffer = await generateDocxBuffer(doc);
  assert.ok(buffer.byteLength > 15000);
  assert.equal(buffer[0], 0x50);
  assert.equal(buffer[1], 0x4b);
});
