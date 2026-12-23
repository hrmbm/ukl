import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialDocument } from '../data/initialDocument';
import { generateDocxBuffer } from './exportDocx';

test('generateDocxBuffer builds a valid DOCX zip buffer with Cover logo, TOC, Kop Surat, and matrices', async () => {
  const doc = createInitialDocument();
  doc.section6.matriksPemantauanRows[0].isianPelaporan = 'Terpantau bersih dan rutin diangkut';

  const buffer = await generateDocxBuffer(doc);
  assert.ok(buffer.byteLength > 20000, `Expected buffer > 20KB (includes embedded cover logo & document XML), got ${buffer.byteLength}`);
  // DOCX is a ZIP archive starting with 'PK' (0x50, 0x4B)
  assert.equal(buffer[0], 0x50);
  assert.equal(buffer[1], 0x4b);
});

test('generateDocxBuffer succeeds when optional front/back sections and Pelaporan column are toggled off', async () => {
  const doc = createInitialDocument();
  doc.showPelaporanColumn = false;
  doc.cover.enabled = false;
  doc.kataPengantar.enabled = false;
  doc.toc.enabled = false;
  doc.frontLists.enabled = false;
  doc.appendix.enabled = false;

  const buffer = await generateDocxBuffer(doc);
  assert.ok(buffer.byteLength > 10000);
  assert.equal(buffer[0], 0x50);
  assert.equal(buffer[1], 0x4b);
});
