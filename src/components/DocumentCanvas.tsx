import React, { useRef } from 'react';
import { MapPin, Upload } from 'lucide-react';
import type { MajorSectionId, UklUplDocument } from '../types/uklUpl';
import { computeDocumentLayoutPlan } from '../utils/documentPlanner';
import { AppendixPages } from './AppendixSheet';
import { CoverSheet } from './CoverSheet';
import { DocumentSheet } from './DocumentSheet';
import { EditableText } from './EditableText';
import { EditableGenericTable, EditableKvList } from './EditableTable';
import { EvidenceBlock, resizeCompressImageFile } from './EvidenceBlock';
import { FrontListsSheet } from './FrontListsSheet';
import { KataPengantarSheet } from './KataPengantarSheet';
import { MonitoringSubSections } from './MonitoringSubSections';
import { FlowchartEditor, NeracaAirEditor } from './ProcessDiagrams';
import {
  DampakTable,
  MatrixLimbahTable,
  PemantauanPabrikTable,
  PengelolaanPabrikTable,
} from './MatrixSection';
import { TocSheet } from './TocSheet';

interface DocumentCanvasProps {
  doc: UklUplDocument;
  onChange: (next: UklUplDocument) => void;
  onJump?: (targetId: string) => void;
}

export const DocumentCanvas: React.FC<DocumentCanvasProps> = ({ doc, onChange, onJump }) => {
  const petaInputRef = useRef<HTMLInputElement>(null);
  const plan = computeDocumentLayoutPlan(doc);
  const totalPages = plan.totalBodyPages;

  const updateKop = (kopSurat: UklUplDocument['kopSurat']) => onChange({ ...doc, kopSurat });
  const updateHeader = (patch: Partial<UklUplDocument['header']>) =>
    onChange({ ...doc, header: { ...doc.header, ...patch } });
  const updateStruct = (patch: Partial<UklUplDocument['structureHeadings']>) =>
    onChange({ ...doc, structureHeadings: { ...doc.structureHeadings, ...patch } });
  const updateS1 = (patch: Partial<UklUplDocument['section1']>) =>
    onChange({ ...doc, section1: { ...doc.section1, ...patch } });
  const updateS2 = (patch: Partial<UklUplDocument['section2']>) =>
    onChange({ ...doc, section2: { ...doc.section2, ...patch } });
  const updateS3 = (patch: Partial<UklUplDocument['section3']>) =>
    onChange({ ...doc, section3: { ...doc.section3, ...patch } });
  const updateS4 = (patch: Partial<UklUplDocument['section4']>) =>
    onChange({ ...doc, section4: { ...doc.section4, ...patch } });
  const updateS5 = (patch: Partial<UklUplDocument['section5']>) =>
    onChange({ ...doc, section5: { ...doc.section5, ...patch } });
  const updateS6 = (patch: Partial<UklUplDocument['section6']>) =>
    onChange({ ...doc, section6: { ...doc.section6, ...patch } });
  const updateS7 = (patch: Partial<UklUplDocument['section7']>) =>
    onChange({ ...doc, section7: { ...doc.section7, ...patch } });

  const handlePetaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const { dataUrl } = await resizeCompressImageFile(file, 1400, 0.85);
      updateS2({ petaLokasiImageDataUri: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  const firstBab2Id = plan.orderedActiveSections.find((id) => id.startsWith('bab2_'));
  const firstBab3Id = plan.orderedActiveSections.find((id) => id.startsWith('bab3_'));

  const renderSection = (secId: MajorSectionId): React.ReactNode => {
    const pageNum = plan.pageMap[secId] ?? 1;

    switch (secId) {
      case 'bab1_identitas':
        return (
          <DocumentSheet
            key={secId}
            id="bagian-1"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <div className="text-center mb-5">
              <EditableText
                value={doc.structureHeadings.bab1Heading}
                onChange={(v) => updateStruct({ bab1Heading: v })}
                ariaLabel="Judul BAB I Pendahuluan"
                className="text-center text-[12pt] font-bold tracking-wide text-[#094552]"
              />
              <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
            </div>

            <EditableText
              value={doc.header.introParagraph}
              onChange={(v) => updateHeader({ introParagraph: v })}
              ariaLabel="Paragraf Pembuka"
              multiline
              className="text-justify mb-5"
            />

            <EditableText
              value={doc.structureHeadings.bab1SubAHeading}
              onChange={(v) => updateStruct({ bab1SubAHeading: v })}
              ariaLabel="Subbab I.A Identitas Pemrakarsa"
              className="font-bold text-[10.5pt] text-[#094552] mb-2"
            />

            <div className="ml-3">
              <EditableText
                value={doc.section1.heading}
                onChange={(v) => updateS1({ heading: v })}
                ariaLabel="Judul Bagian 1"
                className="font-bold mt-1 mb-1"
              />
              <EditableKvList
                items={doc.section1.items}
                onChange={(items) => updateS1({ items })}
                indented
                labelPrefix="Penanggung Jawab"
              />
              {doc.section1.attachments.length > 0 && (
                <div className="ml-6 my-2 space-y-0.5 italic text-[9.5pt]">
                  {doc.section1.attachments.map((att, idx) => (
                    <EditableText
                      key={idx}
                      value={att}
                      onChange={(v) =>
                        updateS1({ attachments: doc.section1.attachments.map((a, i) => (i === idx ? v : a)) })
                      }
                      ariaLabel={`Lampiran Bagian 1 ke-${idx + 1}`}
                      className="italic"
                    />
                  ))}
                </div>
              )}

              <div id="bagian-3" className="mt-5 scroll-mt-20">
                <EditableText
                  value={doc.section3.heading}
                  onChange={(v) => updateS3({ heading: v })}
                  ariaLabel="Judul Bagian 3"
                  className="font-bold mb-1"
                />
                <EditableKvList
                  items={doc.section3.items}
                  onChange={(items) => updateS3({ items })}
                  indented
                  labelPrefix="Bidang Usaha"
                />
                {doc.section3.attachment && (
                  <div className="ml-6 my-1">
                    <EditableText
                      value={doc.section3.attachment}
                      onChange={(v) => updateS3({ attachment: v })}
                      ariaLabel="Lampiran 3.a"
                      className="italic text-[9.5pt]"
                    />
                  </div>
                )}
              </div>

              {doc.section4.enabled && (
                <div id="bagian-4" className="mt-5 scroll-mt-20">
                  <EditableText
                    value={doc.section4.heading}
                    onChange={(v) => updateS4({ heading: v })}
                    ariaLabel="Judul Bagian 4"
                    className="font-bold mb-1"
                  />
                  <div className="ml-6">
                    <EditableGenericTable
                      rows={doc.section4.rows}
                      onChange={(rows) => updateS4({ rows })}
                      colCount={2}
                      centerCols={[1]}
                      tableName="Mulai Beroperasi"
                      headers={
                        <tr>
                          <th className="px-2 py-1 text-center">Jenis Kegiatan</th>
                          <th className="px-2 py-1 text-center w-48">Jadwal Waktu</th>
                          <th className="no-print w-7" />
                        </tr>
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          </DocumentSheet>
        );

      case 'bab1_lokasi':
        return (
          <DocumentSheet
            key={secId}
            id="bagian-2"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <EditableText
              value={doc.structureHeadings.bab1SubBHeading}
              onChange={(v) => updateStruct({ bab1SubBHeading: v })}
              ariaLabel="Subbab I.B Deskripsi Kegiatan"
              className="font-bold text-[10.5pt] text-[#094552] mb-2"
            />
            <div className="ml-3">
              <EditableText
                value={doc.section2.heading}
                onChange={(v) => updateS2({ heading: v })}
                ariaLabel="Judul Bagian 2"
                className="font-bold mb-1"
              />
              <div className="ml-4">
                <EditableText
                  value={doc.section2.subAHeading}
                  onChange={(v) => updateS2({ subAHeading: v })}
                  ariaLabel="Subbagian 2.a"
                  className="font-bold mb-1"
                />
                <EditableKvList
                  items={doc.section2.adminItems}
                  onChange={(adminItems) => updateS2({ adminItems })}
                  indented
                  labelPrefix="Wilayah Administrasi"
                />
                {doc.section2.adminAttachment && (
                  <div className="ml-6 my-1.5">
                    <EditableText
                      value={doc.section2.adminAttachment}
                      onChange={(v) => updateS2({ adminAttachment: v })}
                      ariaLabel="Lampiran 2.a"
                      className="italic text-[9.5pt]"
                    />
                  </div>
                )}

                {/* Peta Lokasi Pabrik */}
                <div className="my-3 ml-4 border border-[#cbd5e1] rounded-md bg-white overflow-hidden">
                  <div className="bg-[#f8fafc] border-b border-[#cbd5e1] px-3 py-1.5 flex items-center justify-between gap-2">
                    <EditableText
                      value={doc.section2.petaLokasiCaption}
                      onChange={(petaLokasiCaption) => updateS2({ petaLokasiCaption })}
                      ariaLabel="Judul Peta Lokasi Pabrik"
                      className="font-bold text-[9pt] text-[#094552]"
                    />
                    <div className="no-print flex items-center gap-1.5 shrink-0">
                      <input
                        ref={petaInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePetaUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => petaInputRef.current?.click()}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#094552] bg-white hover:bg-[#e6f0f2] border border-[#094552]/30 rounded cursor-pointer"
                      >
                        <Upload className="w-3 h-3" />
                        Ganti Peta
                      </button>
                    </div>
                  </div>
                  <div className="p-2.5 bg-white">
                    {doc.section2.petaLokasiImageDataUri ? (
                      <img
                        src={doc.section2.petaLokasiImageDataUri}
                        alt={doc.section2.petaLokasiCaption}
                        className="w-full max-h-[340px] object-contain mx-auto rounded border border-slate-200"
                      />
                    ) : null}
                    <div className="mt-2 flex items-center gap-1.5 text-[8.5pt] text-slate-700">
                      <MapPin className="w-3.5 h-3.5 text-[#094552] shrink-0" />
                      <span className="font-semibold text-slate-600 whitespace-nowrap">Titik Koordinat :</span>
                      <EditableText
                        value={doc.section2.petaLokasiKoordinat}
                        onChange={(petaLokasiKoordinat) => updateS2({ petaLokasiKoordinat })}
                        ariaLabel="Koordinat Peta Lokasi Pabrik"
                        className="tabular-nums font-medium text-[#094552]"
                      />
                    </div>
                  </div>
                </div>

                <EditableText
                  value={doc.section2.subBHeading}
                  onChange={(v) => updateS2({ subBHeading: v })}
                  ariaLabel="Subbagian 2.b"
                  className="font-bold mt-3 mb-1"
                />
                <div className="ml-4 space-y-2">
                  <EditableText
                    value={doc.section2.geoIntro}
                    onChange={(v) => updateS2({ geoIntro: v })}
                    ariaLabel="Deskripsi Kondisi Geografis"
                    multiline
                    className="text-justify"
                  />
                  <ul className="list-disc pl-6 space-y-0.5">
                    {doc.section2.geoBorders.map((border, idx) => (
                      <li key={idx}>
                        <EditableText
                          value={border}
                          onChange={(v) =>
                            updateS2({ geoBorders: doc.section2.geoBorders.map((b, i) => (i === idx ? v : b)) })
                          }
                          ariaLabel={`Batas wilayah ${idx + 1}`}
                        />
                      </li>
                    ))}
                  </ul>
                  <EditableText
                    value={doc.section2.orbitasiIntro}
                    onChange={(v) => updateS2({ orbitasiIntro: v })}
                    ariaLabel="Pengantar Orbitasi"
                    multiline
                  />
                  <div className="font-bold">
                    ›{' '}
                    <EditableText
                      value={doc.section2.orbitasiTitle}
                      onChange={(v) => updateS2({ orbitasiTitle: v })}
                      ariaLabel="Judul Tabel Orbitasi"
                      className="!w-auto font-bold"
                    />
                  </div>
                  <EditableGenericTable
                    rows={doc.section2.orbitasiRows}
                    onChange={(orbitasiRows) => updateS2({ orbitasiRows })}
                    colCount={2}
                    centerCols={[1]}
                    tableName="Orbitasi"
                    headers={
                      <tr>
                        <th className="px-2 py-1 text-center">Orbitasi dan Jarak Tempuh</th>
                        <th className="px-2 py-1 text-center w-40">Keterangan</th>
                        <th className="no-print w-7" />
                      </tr>
                    }
                  />
                </div>

                {!doc.section2.legacyBaselineEnabled && (
                  <div className="mt-3">
                    <EditableText
                      value={doc.section2.subCHeading}
                      onChange={(v) => updateS2({ subCHeading: v })}
                      ariaLabel="Subbagian 2.c"
                      className="font-bold"
                    />
                  </div>
                )}
              </div>
            </div>
          </DocumentSheet>
        );

      case 'bab1_kualitas':
        return (
          <DocumentSheet
            key={secId}
            id="bagian-2c"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <div className="ml-4 space-y-3">
              <EditableText
                value={doc.section2.subCHeading}
                onChange={(v) => updateS2({ subCHeading: v })}
                ariaLabel="Subbagian 2.c"
                className="font-bold"
              />
              <div className="ml-4">
                <EditableText
                  value={doc.section2.airTitle}
                  onChange={(v) => updateS2({ airTitle: v })}
                  ariaLabel="Judul Kualitas Air Bersih"
                  className="font-bold mb-1"
                />
                <EditableGenericTable
                  rows={doc.section2.airRows}
                  onChange={(airRows) => updateS2({ airRows })}
                  colCount={4}
                  centerCols={[1, 2, 3]}
                  tableName="Kualitas Air Bersih"
                  headers={
                    <tr>
                      <th className="px-2 py-1 text-center">Parameter</th>
                      <th className="px-2 py-1 text-center w-24">Satuan</th>
                      <th className="px-2 py-1 text-center w-32">Sumur Perusahaan</th>
                      <th className="px-2 py-1 text-center w-44">
                        BM Air Bersih<br />Permenkes Nomor :<br />416/Menkes/Per/IX/1990
                      </th>
                      <th className="no-print w-7" />
                    </tr>
                  }
                />
                <EditableText
                  value={doc.section2.airAttachment}
                  onChange={(v) => updateS2({ airAttachment: v })}
                  ariaLabel="Lampiran 2.c.1"
                  className="italic text-[9.5pt]"
                />

                <EditableText
                  value={doc.section2.udaraTitle}
                  onChange={(v) => updateS2({ udaraTitle: v })}
                  ariaLabel="Judul Kualitas Udara"
                  className="font-bold mt-4 mb-1"
                />
                <EditableGenericTable
                  rows={doc.section2.udaraRows}
                  onChange={(udaraRows) => updateS2({ udaraRows })}
                  colCount={7}
                  centerCols={[1, 2, 3, 4, 5, 6]}
                  tableName="Kualitas Udara"
                  headers={
                    <>
                      <tr>
                        <th rowSpan={2} className="px-2 py-1 text-center">Parameter</th>
                        <th rowSpan={2} className="px-2 py-1 text-center w-16">Satuan</th>
                        <th rowSpan={2} className="px-2 py-1 text-center w-20">Lingkungan Kerja</th>
                        <th colSpan={2} className="px-2 py-1 text-center">Ambient</th>
                        <th colSpan={2} className="px-2 py-1 text-center">B M L</th>
                        <th rowSpan={2} className="no-print w-7" />
                      </tr>
                      <tr>
                        <th className="px-1.5 py-1 text-center">Up Win</th>
                        <th className="px-1.5 py-1 text-center">Down Win</th>
                        <th className="px-1.5 py-1 text-center">Lingkungan kerja</th>
                        <th className="px-1.5 py-1 text-center">Ambient</th>
                      </tr>
                    </>
                  }
                />
                <EditableText
                  value={doc.section2.udaraAttachment}
                  onChange={(v) => updateS2({ udaraAttachment: v })}
                  ariaLabel="Lampiran 2.c.2"
                  className="italic text-[9.5pt]"
                />
                <div className="mt-2">
                  <EditableText
                    value={doc.section2.udaraKeteranganTitle}
                    onChange={(v) => updateS2({ udaraKeteranganTitle: v })}
                    ariaLabel="Judul Keterangan BML"
                    className="font-bold"
                  />
                  <EditableKvList
                    items={doc.section2.udaraKeterangan}
                    onChange={(udaraKeterangan) => updateS2({ udaraKeterangan })}
                    labelPrefix="Keterangan BML"
                  />
                </div>
              </div>

              <EditableText
                value={doc.section2.subDHeading}
                onChange={(v) => updateS2({ subDHeading: v })}
                ariaLabel="Subbagian 2.d"
                className="font-bold mt-3"
              />
              <div className="ml-4 space-y-2">
                <EditableText
                  value={doc.section2.floraIntro}
                  onChange={(v) => updateS2({ floraIntro: v })}
                  ariaLabel="Deskripsi Flora dan Fauna"
                  multiline
                  className="text-justify"
                />
                <EditableText
                  value={doc.section2.floraTitle}
                  onChange={(v) => updateS2({ floraTitle: v })}
                  ariaLabel="Judul Tabel Flora"
                  className="font-bold text-center"
                />
                <EditableGenericTable
                  rows={doc.section2.floraRows}
                  onChange={(floraRows) => updateS2({ floraRows })}
                  colCount={4}
                  centerCols={[3]}
                  italicCol={1}
                  tableName="Distribusi Tanaman Peneduh"
                  headers={
                    <tr>
                      <th className="px-2 py-1 text-center">Nama Lokal</th>
                      <th className="px-2 py-1 text-center">Nama Latin</th>
                      <th className="px-2 py-1 text-center">Keterangan</th>
                      <th className="px-2 py-1 text-center w-24">Volume</th>
                      <th className="no-print w-7" />
                    </tr>
                  }
                />
                <EditableText
                  value={doc.section2.floraSource}
                  onChange={(v) => updateS2({ floraSource: v })}
                  ariaLabel="Sumber Data Flora"
                  className="italic text-[9.5pt]"
                />
              </div>
            </div>
          </DocumentSheet>
        );

      case 'bab1_proses':
        return (
          <DocumentSheet
            key={secId}
            id="bagian-5a"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <EditableText
              value={doc.section5.heading}
              onChange={(v) => updateS5({ heading: v })}
              ariaLabel="Judul Bagian 5"
              className="font-bold mb-1"
            />
            <div className="ml-4 space-y-2">
              <EditableText
                value={doc.section5.subAHeading}
                onChange={(v) => updateS5({ subAHeading: v })}
                ariaLabel="Subbagian 5.a"
                className="font-bold"
              />
              <div className="ml-4">
                <EditableText
                  value={doc.section5.subA1Heading}
                  onChange={(v) => updateS5({ subA1Heading: v })}
                  ariaLabel="Subbagian 5.a.1"
                  className="font-bold"
                />
                <FlowchartEditor
                  flowcharts={doc.section5.flowcharts}
                  onChange={(flowcharts) => updateS5({ flowcharts })}
                />

                <EditableText
                  value={doc.section5.subA2Heading}
                  onChange={(v) => updateS5({ subA2Heading: v })}
                  ariaLabel="Subbagian 5.a.2"
                  className="font-bold mt-4 mb-2"
                />
                <div className="space-y-2.5">
                  {doc.section5.narratives.map((nar, idx) => (
                    <div key={nar.id} className="space-y-0.5">
                      <div className="flex items-center gap-1.5 font-bold">
                        <EditableText
                          value={nar.number}
                          onChange={(v) =>
                            updateS5({
                              narratives: doc.section5.narratives.map((n, i) => (i === idx ? { ...n, number: v } : n)),
                            })
                          }
                          ariaLabel={`Nomor narasi ${idx + 1}`}
                          className="!w-10 font-bold"
                        />
                        <EditableText
                          value={nar.title}
                          onChange={(v) =>
                            updateS5({
                              narratives: doc.section5.narratives.map((n, i) => (i === idx ? { ...n, title: v } : n)),
                            })
                          }
                          ariaLabel={`Judul narasi ${idx + 1}`}
                          className="font-bold"
                        />
                      </div>
                      <div className="ml-8">
                        <EditableText
                          value={nar.description}
                          onChange={(v) =>
                            updateS5({
                              narratives: doc.section5.narratives.map((n, i) =>
                                i === idx ? { ...n, description: v } : n,
                              ),
                            })
                          }
                          ariaLabel={`Deskripsi narasi ${idx + 1}`}
                          multiline
                          className="text-justify"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DocumentSheet>
        );

      case 'bab1_kapasitas':
        return (
          <DocumentSheet
            key={secId}
            id="bagian-5b"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <div className="ml-4 space-y-3">
              <EditableText
                value={doc.section5.subBHeading}
                onChange={(v) => updateS5({ subBHeading: v })}
                ariaLabel="Subbagian 5.b"
                className="font-bold"
              />
              <div className="ml-4 space-y-3">
                <EditableText
                  value={doc.section5.subB1Heading}
                  onChange={(v) => updateS5({ subB1Heading: v })}
                  ariaLabel="Subbagian 5.b.1"
                  className="font-bold"
                />
                <EditableGenericTable
                  rows={doc.section5.produksiRows}
                  onChange={(produksiRows) => updateS5({ produksiRows })}
                  colCount={6}
                  centerCols={[1, 2, 3, 4, 5]}
                  tableName="Jenis dan Kapasitas Produksi"
                  headers={
                    <>
                      <tr>
                        <th rowSpan={2} className="px-2 py-1 text-center">1) Jenis Produksi</th>
                        <th colSpan={2} className="px-2 py-1 text-center">Kapasitas Produksi</th>
                        <th colSpan={2} className="px-2 py-1 text-center">Sifat Produk</th>
                        <th rowSpan={2} className="px-2 py-1 text-center">Jenis Alat Angkut</th>
                        <th rowSpan={2} className="no-print w-7" />
                      </tr>
                      <tr>
                        <th className="px-1.5 py-1 text-center">Izin (unit/thn)</th>
                        <th className="px-1.5 py-1 text-center">Riil (unit/tahun)</th>
                        <th className="px-1.5 py-1 text-center">Bahan Baku/½ Jadi</th>
                        <th className="px-1.5 py-1 text-center">Jadi</th>
                      </tr>
                    </>
                  }
                />
                {doc.section5.produksiFootnote && (
                  <EditableText
                    value={doc.section5.produksiFootnote}
                    onChange={(v) => updateS5({ produksiFootnote: v })}
                    ariaLabel="Catatan Kaki Produksi"
                    className="text-[8.5pt]"
                  />
                )}
                {doc.section5.produksiAttachment && (
                  <EditableText
                    value={doc.section5.produksiAttachment}
                    onChange={(v) => updateS5({ produksiAttachment: v })}
                    ariaLabel="Lampiran 5.b1.1"
                    className="italic text-[9.5pt]"
                  />
                )}

                <div className="pt-2">
                  <EditableText
                    value={doc.section5.waktuOperasiHeading}
                    onChange={(v) => updateS5({ waktuOperasiHeading: v })}
                    ariaLabel="Judul Waktu Operasi"
                    className="font-bold"
                  />
                  <EditableKvList
                    items={doc.section5.waktuOperasiItems}
                    onChange={(waktuOperasiItems) => updateS5({ waktuOperasiItems })}
                    indented
                    labelPrefix="Waktu Operasi"
                  />
                </div>

                <div className="pt-1">
                  <div className="flex items-center gap-2 font-bold">
                    <EditableText
                      value={doc.section5.shiftHeading}
                      onChange={(v) => updateS5({ shiftHeading: v })}
                      ariaLabel="Judul Shift"
                      className="!w-56 font-bold"
                    />
                    <EditableText
                      value={doc.section5.shiftSummary}
                      onChange={(v) => updateS5({ shiftSummary: v })}
                      ariaLabel="Jumlah Shift"
                      className="!w-28 font-bold"
                    />
                  </div>
                  <EditableKvList
                    items={doc.section5.shiftItems}
                    onChange={(shiftItems) => updateS5({ shiftItems })}
                    indented
                    labelPrefix="Shift Kerja"
                  />
                </div>

                <EditableText
                  value={doc.section5.subB2Heading}
                  onChange={(v) => updateS5({ subB2Heading: v })}
                  ariaLabel="Subbagian 5.b.2"
                  className="font-bold pt-3"
                />
                <EditableGenericTable
                  rows={doc.section5.bahanRows}
                  onChange={(bahanRows) => updateS5({ bahanRows })}
                  colCount={8}
                  centerCols={[1, 2, 4, 6, 7]}
                  tableName="Jumlah Bahan Baku dan Penolong"
                  headers={
                    <>
                      <tr>
                        <th rowSpan={2} className="px-1.5 py-1 text-center">Jenis</th>
                        <th rowSpan={2} className="px-1.5 py-1 text-center">Kapasitas (unit/thn)</th>
                        <th rowSpan={2} className="px-1.5 py-1 text-center">Bentuk Fisik</th>
                        <th rowSpan={2} className="px-1.5 py-1 text-center">Sifat Bahan</th>
                        <th rowSpan={2} className="px-1.5 py-1 text-center">Asal Bahan (DN/LN)</th>
                        <th rowSpan={2} className="px-1.5 py-1 text-center">Cara Penyimpanan</th>
                        <th colSpan={2} className="px-1.5 py-1 text-center">Neraca Bahan</th>
                        <th rowSpan={2} className="no-print w-7" />
                      </tr>
                      <tr>
                        <th className="px-1.5 py-1 text-center">% Produk</th>
                        <th className="px-1.5 py-1 text-center">% Sisa</th>
                      </tr>
                    </>
                  }
                />
              </div>
            </div>
          </DocumentSheet>
        );

      case 'bab1_sarana':
        return (
          <DocumentSheet
            key={secId}
            id="bagian-5c"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <div className="ml-4 space-y-3">
              <EditableText
                value={doc.section5.subCHeading}
                onChange={(v) => updateS5({ subCHeading: v })}
                ariaLabel="Subbagian 5.c"
                className="font-bold"
              />
              <div className="ml-4 space-y-4">
                <div>
                  <EditableText
                    value={doc.section5.subC1Heading}
                    onChange={(v) => updateS5({ subC1Heading: v })}
                    ariaLabel="Subbagian 5.c.1"
                    className="font-bold"
                  />
                  <EditableGenericTable
                    rows={doc.section5.peralatanRows}
                    onChange={(peralatanRows) => updateS5({ peralatanRows })}
                    colCount={6}
                    centerCols={[1, 2, 3, 4, 5]}
                    tableName="Jenis Peralatan Produksi"
                    headers={
                      <tr>
                        <th className="px-1.5 py-1 text-center">Jenis Alat</th>
                        <th className="px-1.5 py-1 text-center">Jumlah Unit</th>
                        <th className="px-1.5 py-1 text-center">Kondisi (%)</th>
                        <th className="px-1.5 py-1 text-center">Negara Pembuat</th>
                        <th className="px-1.5 py-1 text-center">Energi Penggerak</th>
                        <th className="px-1.5 py-1 text-center">Jenis Dampak/Cemaran</th>
                        <th className="no-print w-7" />
                      </tr>
                    }
                  />
                </div>

                <div>
                  <EditableText
                    value={doc.section5.subC2Heading}
                    onChange={(v) => updateS5({ subC2Heading: v })}
                    ariaLabel="Subbagian 5.c.2"
                    className="font-bold"
                  />
                  <EditableGenericTable
                    rows={doc.section5.energiRows}
                    onChange={(energiRows) => updateS5({ energiRows })}
                    colCount={4}
                    centerCols={[1, 2, 3]}
                    tableName="Jumlah Penggunaan Energi"
                    headers={
                      <tr>
                        <th className="px-2 py-1 text-center">Jenis Energi</th>
                        <th className="px-2 py-1 text-center">Kapasitas Terpasang</th>
                        <th className="px-2 py-1 text-center">Pemakaian per bulan</th>
                        <th className="px-2 py-1 text-center">Sumber</th>
                        <th className="no-print w-7" />
                      </tr>
                    }
                  />
                </div>

                <div>
                  <EditableText
                    value={doc.section5.subC3Heading}
                    onChange={(v) => updateS5({ subC3Heading: v })}
                    ariaLabel="Subbagian 5.c.3"
                    className="font-bold"
                  />
                  <EditableText
                    value={doc.section5.sumberAirHeading}
                    onChange={(v) => updateS5({ sumberAirHeading: v })}
                    ariaLabel="Judul Sumber Air"
                    className="font-bold mt-1"
                  />
                  <EditableGenericTable
                    rows={doc.section5.sumberAirRows}
                    onChange={(sumberAirRows) => updateS5({ sumberAirRows })}
                    colCount={4}
                    centerCols={[1, 2, 3]}
                    tableName="Sumber Air"
                    headers={
                      <tr>
                        <th className="px-2 py-1 text-center">Jenis Sumber</th>
                        <th className="px-2 py-1 text-center">Kapasitas Penggunaan (m³/bulan)</th>
                        <th className="px-2 py-1 text-center">Diolah/Tidak</th>
                        <th className="px-2 py-1 text-center">Keterangan</th>
                        <th className="no-print w-7" />
                      </tr>
                    }
                  />
                  {doc.section5.sumberAirAttachment && (
                    <EditableText
                      value={doc.section5.sumberAirAttachment}
                      onChange={(v) => updateS5({ sumberAirAttachment: v })}
                      ariaLabel="Lampiran 5.c3.1"
                      className="italic text-[9.5pt]"
                    />
                  )}
                  <EditableText
                    value={doc.section5.neracaAirHeading}
                    onChange={(v) => updateS5({ neracaAirHeading: v })}
                    ariaLabel="Judul Neraca Air"
                    className="font-bold mt-2"
                  />
                  <NeracaAirEditor data={doc.section5.neracaAir} onChange={(neracaAir) => updateS5({ neracaAir })} />
                </div>

                <div>
                  <EditableText
                    value={doc.section5.subC4Heading}
                    onChange={(v) => updateS5({ subC4Heading: v })}
                    ariaLabel="Subbagian 5.c.4"
                    className="font-bold"
                  />
                  <EditableGenericTable
                    rows={doc.section5.lahanRows}
                    onChange={(lahanRows) => updateS5({ lahanRows })}
                    colCount={4}
                    rightCols={[1, 2]}
                    tableName="Penggunaan Lahan"
                    headers={
                      <>
                        <tr>
                          <th rowSpan={2} className="px-2 py-1 text-center">1) Jenis Penggunaan</th>
                          <th colSpan={2} className="px-2 py-1 text-center">Luas Areal</th>
                          <th rowSpan={2} className="px-2 py-1 text-center">Keterangan</th>
                          <th rowSpan={2} className="no-print w-7" />
                        </tr>
                        <tr>
                          <th className="px-2 py-1 text-center w-24">m²</th>
                          <th className="px-2 py-1 text-center w-20">%</th>
                        </tr>
                      </>
                    }
                  />
                  <EditableText
                    value={doc.section5.lahanAttachment1}
                    onChange={(v) => updateS5({ lahanAttachment1: v })}
                    ariaLabel="Lampiran 5.c4.1"
                    className="italic text-[9.5pt]"
                  />
                  <EditableKvList
                    items={[doc.section5.peruntukanLahan]}
                    onChange={(items) => updateS5({ peruntukanLahan: items[0] })}
                    labelPrefix="Peruntukan Lahan"
                  />
                  <EditableText
                    value={doc.section5.ketinggianTapakHeading}
                    onChange={(v) => updateS5({ ketinggianTapakHeading: v })}
                    ariaLabel="Judul Ketinggian Tapak"
                    className="font-bold mt-1"
                  />
                  <EditableKvList
                    items={doc.section5.ketinggianTapakItems}
                    onChange={(ketinggianTapakItems) => updateS5({ ketinggianTapakItems })}
                    indented
                    labelPrefix="Ketinggian Tapak"
                  />
                  <EditableKvList
                    items={[doc.section5.statusLahan]}
                    onChange={(items) => updateS5({ statusLahan: items[0] })}
                    labelPrefix="Status Lahan"
                  />
                  {doc.section5.lahanAttachment2 && (
                    <EditableText
                      value={doc.section5.lahanAttachment2}
                      onChange={(v) => updateS5({ lahanAttachment2: v })}
                      ariaLabel="Lampiran 5.c4.2"
                      className="italic text-[9.5pt]"
                    />
                  )}
                  {doc.section5.lahanAttachment3 && (
                    <EditableText
                      value={doc.section5.lahanAttachment3}
                      onChange={(v) => updateS5({ lahanAttachment3: v })}
                      ariaLabel="Lampiran 5.c4.4"
                      className="italic text-[9.5pt]"
                    />
                  )}
                </div>

                <div>
                  <EditableText
                    value={doc.section5.subC5Heading}
                    onChange={(v) => updateS5({ subC5Heading: v })}
                    ariaLabel="Subbagian 5.c.5"
                    className="font-bold"
                  />
                  <EditableGenericTable
                    rows={doc.section5.tenagaKerjaRows}
                    onChange={(tenagaKerjaRows) => updateS5({ tenagaKerjaRows })}
                    colCount={11}
                    centerCols={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
                    tableName="Penggunaan Tenaga Kerja"
                    headers={
                      <>
                        <tr>
                          <th rowSpan={2} className="px-1.5 py-1 text-center">Klasifikasi Pekerja</th>
                          <th colSpan={3} className="px-1.5 py-1 text-center">Jenis Kelamin</th>
                          <th colSpan={3} className="px-1.5 py-1 text-center">Daerah Asal</th>
                          <th colSpan={4} className="px-1.5 py-1 text-center">Pendidikan</th>
                          <th rowSpan={2} className="no-print w-7" />
                        </tr>
                        <tr>
                          {['Lk', 'W', 'Jml', 'Lokal', 'Komuter Harian', 'WNA', 'SD', 'SLTP', 'SLTA', 'AKD/PT'].map((h) => (
                            <th key={h} className="px-1 py-1 text-center text-[8pt]">{h}</th>
                          ))}
                        </tr>
                      </>
                    }
                  />
                  {doc.section5.tenagaKerjaAttachment && (
                    <EditableText
                      value={doc.section5.tenagaKerjaAttachment}
                      onChange={(v) => updateS5({ tenagaKerjaAttachment: v })}
                      ariaLabel="Lampiran 5.c5"
                      className="italic text-[9.5pt]"
                    />
                  )}
                </div>

                <div>
                  <EditableText
                    value={doc.section5.subC6Heading}
                    onChange={(v) => updateS5({ subC6Heading: v })}
                    ariaLabel="Subbagian 5.c.6"
                    className="font-bold"
                  />
                  <EditableGenericTable
                    rows={doc.section5.bbmRows}
                    onChange={(bbmRows) => updateS5({ bbmRows })}
                    colCount={3}
                    centerCols={[1, 2]}
                    tableName="Bahan Bakar dan Pelumas"
                    headers={
                      <tr>
                        <th className="px-2 py-1 text-center">Jenis</th>
                        <th className="px-2 py-1 text-center">Kebutuhan (unit/bulan)</th>
                        <th className="px-2 py-1 text-center">Penanganan Sisa</th>
                        <th className="no-print w-7" />
                      </tr>
                    }
                  />
                </div>

                <div>
                  <EditableText
                    value={doc.section5.subC7Heading}
                    onChange={(v) => updateS5({ subC7Heading: v })}
                    ariaLabel="Subbagian 5.c.7"
                    className="font-bold"
                  />
                  <EditableGenericTable
                    rows={doc.section5.kendaraanRows}
                    onChange={(kendaraanRows) => updateS5({ kendaraanRows })}
                    colCount={3}
                    centerCols={[1, 2]}
                    tableName="Jenis Alat Angkut dan Kendaraan"
                    headers={
                      <tr>
                        <th className="px-2 py-1 text-center">Penggunaan</th>
                        <th className="px-2 py-1 text-center">Jenis Kendaraan</th>
                        <th className="px-2 py-1 text-center">Volume/Hari atau Per Waktu Periodik</th>
                        <th className="no-print w-7" />
                      </tr>
                    }
                  />
                </div>
              </div>
            </div>
          </DocumentSheet>
        );

      case 'bab2_dampak':
        return (
          <DocumentSheet
            key={secId}
            id="bagian-6a"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <div className="text-center mb-5">
              <EditableText
                value={doc.structureHeadings.bab2Heading}
                onChange={(v) => updateStruct({ bab2Heading: v })}
                ariaLabel="Judul BAB II Pelaksanaan dan Evaluasi"
                className="text-center text-[12pt] font-bold tracking-wide text-[#094552]"
              />
              <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
            </div>

            <EditableText
              value={doc.structureHeadings.bab2SubAHeading}
              onChange={(v) => updateStruct({ bab2SubAHeading: v })}
              ariaLabel="Subbab II.A Pelaksanaan Pengelolaan Lingkungan Hidup"
              className="font-bold text-[10.5pt] text-[#094552] mb-2"
            />

            <EditableText
              value={doc.section6.heading}
              onChange={(v) => updateS6({ heading: v })}
              ariaLabel="Judul Bagian 6"
              className="font-bold mb-1 ml-3"
            />
            <div className="ml-6">
              <EditableText
                value={doc.section6.subAHeading}
                onChange={(v) => updateS6({ subAHeading: v })}
                ariaLabel="Subbagian 6.a"
                className="font-bold mb-2"
              />
              <DampakTable
                rows={doc.section6.dampakRows}
                onChange={(dampakRows) => updateS6({ dampakRows })}
              />
            </div>
          </DocumentSheet>
        );

      case 'bab2_pengelolaan':
        return (
          <DocumentSheet
            key={secId}
            id="matriks-pengelolaan"
            pageNumber={pageNum}
            totalPages={totalPages}
            orientation="landscape"
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            {firstBab2Id === 'bab2_pengelolaan' && (
              <>
                <div className="text-center mb-4">
                  <EditableText
                    value={doc.structureHeadings.bab2Heading}
                    onChange={(v) => updateStruct({ bab2Heading: v })}
                    ariaLabel="Judul BAB II Pelaksanaan dan Evaluasi"
                    className="text-center text-[12pt] font-bold tracking-wide text-[#094552]"
                  />
                  <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
                </div>
                <EditableText
                  value={doc.structureHeadings.bab2SubAHeading}
                  onChange={(v) => updateStruct({ bab2SubAHeading: v })}
                  ariaLabel="Subbab II.A Pelaksanaan Pengelolaan Lingkungan Hidup"
                  className="font-bold text-[10.5pt] text-[#094552] mb-2"
                />
              </>
            )}

            <EditableText
              value={doc.section6.subBHeading}
              onChange={(v) => updateS6({ subBHeading: v })}
              ariaLabel="Subbagian a. Matriks Pengelolaan"
              className="font-bold text-[10pt] text-[#094552]"
            />
            <div className="ml-4">
              <EditableText
                value={doc.section6.subB1Heading}
                onChange={(v) => updateS6({ subB1Heading: v })}
                ariaLabel="Subbagian 1) Upaya Pengelolaan Limbah"
                className="font-bold mb-1"
              />
              <MatrixLimbahTable
                rows={doc.section6.matriksPengelolaanRows}
                onChange={(matriksPengelolaanRows) => updateS6({ matriksPengelolaanRows })}
                mode="pengelolaan"
              />
            </div>
          </DocumentSheet>
        );

      case 'bab2_pengelolaan_pabrik':
        return (
          <DocumentSheet
            key={secId}
            id="pengelolaan-pabrik"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <div className="ml-4">
              <EditableText
                value={doc.section6.subB2Heading}
                onChange={(v) => updateS6({ subB2Heading: v })}
                ariaLabel="Subbagian Pengelolaan Pabrik"
                className="font-bold mb-2"
              />
              <PengelolaanPabrikTable
                rows={doc.section6.pengelolaanPabrikRows}
                onChange={(pengelolaanPabrikRows) => updateS6({ pengelolaanPabrikRows })}
              />
            </div>
          </DocumentSheet>
        );

      case 'bab2_pemantauan':
        return (
          <DocumentSheet
            key={secId}
            id="matriks-pemantauan"
            pageNumber={pageNum}
            totalPages={totalPages}
            orientation="landscape"
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <EditableText
              value={doc.structureHeadings.bab2SubBHeading}
              onChange={(v) => updateStruct({ bab2SubBHeading: v })}
              ariaLabel="Subbab II.B Pelaksanaan Pemantauan Lingkungan Hidup"
              className="font-bold text-[10.5pt] text-[#094552] mb-2"
            />
            <EditableText
              value={doc.section6.subCHeading}
              onChange={(v) => updateS6({ subCHeading: v })}
              ariaLabel="Subbagian b. Matriks Pemantauan"
              className="font-bold ml-3 text-[10pt] text-[#094552]"
            />
            <div className="ml-6">
              <EditableText
                value={doc.section6.subC1Heading}
                onChange={(v) => updateS6({ subC1Heading: v })}
                ariaLabel="Subbagian 1) Upaya Pemantauan Limbah"
                className="font-bold mb-1"
              />
              <MatrixLimbahTable
                rows={doc.section6.matriksPemantauanRows}
                onChange={(matriksPemantauanRows) => updateS6({ matriksPemantauanRows })}
                mode="pemantauan"
              />
              <EditableText
                value={doc.section6.matriksPemantauanAttachment}
                onChange={(v) => updateS6({ matriksPemantauanAttachment: v })}
                ariaLabel="Lampiran Peta Pemantauan Lingkungan"
                className="italic text-[9.5pt] mt-2"
              />
              <EvidenceBlock
                title="Peta Pemantauan Lingkungan, Titik Koordinat & Foto Lokasi"
                evidence={doc.section6.petaPemantauanEvidence}
                onChange={(petaPemantauanEvidence) => updateS6({ petaPemantauanEvidence })}
                defaultCaption="Peta Titik Pemantauan Lingkungan"
              />
            </div>
          </DocumentSheet>
        );

      case 'bab2_pemantauan_sub':
        return (
          <DocumentSheet
            key={secId}
            id="pemantauan-rinci"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <div className="mb-4">
              <div className="text-[10.5pt] font-bold text-[#094552]">
                Rincian Pelaksanaan Pemantauan Lingkungan Hidup (Sub-Bab b.1 – b.7)
              </div>
              <div className="w-16 h-[2px] bg-[#C2591B] mt-1" />
            </div>
            <MonitoringSubSections
              data={doc.section6.monitoringSub}
              onChange={(monitoringSub) => updateS6({ monitoringSub })}
            />
          </DocumentSheet>
        );

      case 'bab2_pemantauan_pabrik':
        return (
          <DocumentSheet
            key={secId}
            id="pemantauan-pabrik"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <div className="ml-4">
              <EditableText
                value={doc.section6.subC2Heading}
                onChange={(v) => updateS6({ subC2Heading: v })}
                ariaLabel="Subbagian Pemantauan Pabrik"
                className="font-bold mb-2"
              />
              <PemantauanPabrikTable
                rows={doc.section6.pemantauanPabrikRows}
                onChange={(pemantauanPabrikRows) => updateS6({ pemantauanPabrikRows })}
              />
            </div>
          </DocumentSheet>
        );

      case 'bab3_pelaporan':
        return (
          <DocumentSheet
            key={secId}
            id="bagian-7"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            {firstBab3Id === 'bab3_pelaporan' && (
              <div className="text-center mb-5">
                <EditableText
                  value={doc.structureHeadings.bab3Heading}
                  onChange={(v) => updateStruct({ bab3Heading: v })}
                  ariaLabel="Judul BAB III Penutup"
                  className="text-center text-[12pt] font-bold tracking-wide text-[#094552]"
                />
                <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
              </div>
            )}
            <EditableText
              value={doc.section7.heading}
              onChange={(v) => updateS7({ heading: v })}
              ariaLabel="Judul Bagian 7"
              className="font-bold mb-2 ml-3"
            />
            <div className="ml-4 space-y-3">
              <EditableText
                value={doc.section7.subAHeading}
                onChange={(v) => updateS7({ subAHeading: v })}
                ariaLabel="Subbagian 7.a"
                className="font-bold"
              />
              <div className="ml-4 space-y-3">
                <EditableText
                  value={doc.section7.pelaporanIntro}
                  onChange={(v) => updateS7({ pelaporanIntro: v })}
                  ariaLabel="Paragraf Pelaporan"
                  multiline
                  className="text-justify"
                />
                <div className="ml-4 space-y-1">
                  {doc.section7.tembusan.map((t, idx) => (
                    <EditableText
                      key={idx}
                      value={t}
                      onChange={(v) =>
                        updateS7({ tembusan: doc.section7.tembusan.map((item, i) => (i === idx ? v : item)) })
                      }
                      ariaLabel={`Tembusan ${idx + 1}`}
                    />
                  ))}
                </div>

                <EditableText
                  value={doc.section7.materiHeading}
                  onChange={(v) => updateS7({ materiHeading: v })}
                  ariaLabel="Judul Materi Laporan"
                  className="font-bold pt-2"
                />
                <div className="ml-4 space-y-1">
                  {doc.section7.materiItems.map((m, idx) => (
                    <EditableText
                      key={idx}
                      value={m}
                      onChange={(v) =>
                        updateS7({ materiItems: doc.section7.materiItems.map((item, i) => (i === idx ? v : item)) })
                      }
                      ariaLabel={`Materi laporan ${idx + 1}`}
                      multiline
                    />
                  ))}
                </div>

                <EditableText
                  value={doc.section7.frekuensiHeading}
                  onChange={(v) => updateS7({ frekuensiHeading: v })}
                  ariaLabel="Judul Frekuensi Pelaporan"
                  className="font-bold pt-2"
                />
                <div className="ml-4">
                  <EditableText
                    value={doc.section7.frekuensiText}
                    onChange={(v) => updateS7({ frekuensiText: v })}
                    ariaLabel="Isi Frekuensi Pelaporan"
                    multiline
                    className="font-bold"
                  />
                </div>
              </div>
            </div>
          </DocumentSheet>
        );

      case 'bab3_pernyataan':
        return (
          <DocumentSheet
            key={secId}
            id="pernyataan"
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={doc.kopSurat}
            onChangeKop={updateKop}
          >
            <div className="ml-4 space-y-3">
              <EditableText
                value={doc.section7.subBHeading}
                onChange={(v) => updateS7({ subBHeading: v })}
                ariaLabel="Subbagian 7.b"
                className="font-bold"
              />
              <div className="ml-4 space-y-3">
                <EditableText
                  value={doc.section7.pernyataanIntro}
                  onChange={(v) => updateS7({ pernyataanIntro: v })}
                  ariaLabel="Pengantar Pernyataan Pelaksana"
                  multiline
                  className="text-justify"
                />
                <div className="ml-4 space-y-2">
                  {doc.section7.pernyataanPoints.map((pt, idx) => (
                    <EditableText
                      key={idx}
                      value={pt}
                      onChange={(v) =>
                        updateS7({
                          pernyataanPoints: doc.section7.pernyataanPoints.map((item, i) => (i === idx ? v : item)),
                        })
                      }
                      ariaLabel={`Poin pernyataan ${idx + 1}`}
                      multiline
                      className="text-justify"
                    />
                  ))}
                </div>

                <div className="pt-8 ml-[52%] space-y-0.5">
                  <EditableText
                    value={doc.section7.placeDate}
                    onChange={(v) => updateS7({ placeDate: v })}
                    ariaLabel="Tempat dan Tanggal"
                  />
                  <EditableText
                    value={doc.section7.makerStatement}
                    onChange={(v) => updateS7({ makerStatement: v })}
                    ariaLabel="Keterangan Pembuat Pernyataan"
                  />
                  <EditableText
                    value={doc.section7.companySignName}
                    onChange={(v) => updateS7({ companySignName: v })}
                    ariaLabel="Nama Perusahaan Tanda Tangan"
                    className="font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-8 pt-3">
                  <div>
                    <EditableText
                      value={doc.section7.leftRoleLabel}
                      onChange={(v) => updateS7({ leftRoleLabel: v })}
                      ariaLabel="Label Mengetahui"
                    />
                    <div className="h-16" />
                    <EditableText
                      value={doc.section7.leftName}
                      onChange={(v) => updateS7({ leftName: v })}
                      ariaLabel="Nama Penandatangan Kiri"
                      className="font-bold underline"
                    />
                    <EditableText
                      value={doc.section7.leftTitle}
                      onChange={(v) => updateS7({ leftTitle: v })}
                      ariaLabel="Jabatan Penandatangan Kiri"
                      className="font-semibold"
                    />
                  </div>
                  <div className="text-center">
                    <div className="h-6" />
                    <div className="h-16" />
                    <EditableText
                      value={doc.section7.rightName}
                      onChange={(v) => updateS7({ rightName: v })}
                      ariaLabel="Nama Penandatangan Kanan"
                      className="font-bold underline text-center"
                    />
                    <EditableText
                      value={doc.section7.rightRole1}
                      onChange={(v) => updateS7({ rightRole1: v })}
                      ariaLabel="Jabatan Penandatangan Kanan Baris 1"
                      className="font-semibold text-center"
                    />
                    <EditableText
                      value={doc.section7.rightRole2}
                      onChange={(v) => updateS7({ rightRole2: v })}
                      ariaLabel="Jabatan Penandatangan Kanan Baris 2"
                      className="font-semibold text-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </DocumentSheet>
        );

      case 'lampiran_lab':
        return (
          <AppendixPages
            key={secId}
            data={doc.appendix}
            kopSurat={doc.kopSurat}
            startPageNumber={pageNum}
            totalPages={totalPages}
            onChange={(appendix) => onChange({ ...doc, appendix })}
            onChangeKop={updateKop}
          />
        );
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {doc.cover.enabled ? (
        <CoverSheet
          id="sampul"
          cover={doc.cover}
          onChange={(cover) => onChange({ ...doc, cover })}
        />
      ) : null}

      {doc.kataPengantar.enabled ? (
        <KataPengantarSheet
          id="kata-pengantar"
          data={doc.kataPengantar}
          kopSurat={doc.kopSurat}
          totalPages={totalPages}
          onChange={(kataPengantar) => onChange({ ...doc, kataPengantar })}
          onChangeKop={updateKop}
        />
      ) : null}

      {doc.toc.enabled ? (
        <TocSheet
          id="daftar-isi"
          toc={doc.toc}
          kopSurat={doc.kopSurat}
          totalPages={totalPages}
          onChange={(toc) => onChange({ ...doc, toc })}
          onChangeKop={updateKop}
          onJump={onJump}
        />
      ) : null}

      {doc.frontLists.enabled ? (
        <FrontListsSheet
          id="daftar-gambar-tabel"
          data={doc.frontLists}
          kopSurat={doc.kopSurat}
          totalPages={totalPages}
          onChange={(frontLists) => onChange({ ...doc, frontLists })}
          onChangeKop={updateKop}
        />
      ) : null}

      {plan.orderedActiveSections.map((secId) => renderSection(secId))}
    </div>
  );
};
