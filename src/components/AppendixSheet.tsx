import React from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { AppendixData, KopSuratData, LabAttachmentPage, PhotoSlot } from '../types/uklUpl';
import { DocumentSheet } from './DocumentSheet';
import { EditableText } from './EditableText';
import { PhotoSlotCard } from './EvidenceBlock';

interface AppendixSheetProps {
  data: AppendixData;
  kopSurat: KopSuratData;
  startPageNumber: number;
  totalPages: number;
  onChange: (next: AppendixData) => void;
  onChangeKop: (next: KopSuratData) => void;
}

export const AppendixPages: React.FC<AppendixSheetProps> = ({
  data,
  kopSurat,
  startPageNumber,
  totalPages,
  onChange,
  onChangeKop,
}) => {
  const update = (patch: Partial<AppendixData>) => onChange({ ...data, ...patch });

  const updateLabPage = (idx: number, patch: Partial<LabAttachmentPage>) => {
    update({
      labPages: data.labPages.map((p, i) => (i === idx ? { ...p, ...patch } : p)),
    });
  };

  const moveLabPage = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.labPages.length) return;
    const next = [...data.labPages];
    [next[idx], next[target]] = [next[target], next[idx]];
    update({
      labPages: next.map((p, i) => ({ ...p, code: `LAMPIRAN ${i + 1}` })),
    });
  };

  const addLabPage = () => {
    const idx = data.labPages.length + 1;
    update({
      labPages: [
        ...data.labPages,
        {
          id: `lab-${Date.now()}`,
          enabled: true,
          code: `LAMPIRAN ${idx}`,
          title: 'Hasil Uji Laboratorium Tambahan',
          subReference: 'Rujukan: Sub-Bab Pemantauan',
          labName: '-',
          certificateNo: '-',
          testDate: 'Semester II 2026',
          titikKoordinat: '-',
          summaryNotes: '',
          photos: [
            {
              id: `lab-img-${Date.now()}`,
              caption: 'Lembar Sertifikat / Laporan Hasil Uji (LHU)',
              koordinat: '-',
              tanggal: 'Semester II 2026',
            },
          ],
        },
      ],
    });
  };

  const removeLabPage = (idx: number) => {
    update({
      labPages: data.labPages
        .filter((_, i) => i !== idx)
        .map((p, i) => ({ ...p, code: `LAMPIRAN ${i + 1}` })),
    });
  };

  const addLabPhoto = (pageIdx: number) => {
    const page = data.labPages[pageIdx];
    const nextPhoto: PhotoSlot = {
      id: `lab-img-${Date.now()}`,
      caption: `${page.title} — Halaman ${page.photos.length + 1}`,
      koordinat: page.titikKoordinat || '-',
      tanggal: page.testDate || '-',
    };
    updateLabPage(pageIdx, { photos: [...page.photos, nextPhoto] });
  };

  const updateFotoSlot = (idx: number, nextSlot: PhotoSlot) => {
    update({
      fotoSlots: data.fotoSlots.map((s, i) => (i === idx ? nextSlot : s)),
    });
  };

  const addFotoSlot = () => {
    update({
      fotoSlots: [
        ...data.fotoSlots,
        {
          id: `ft-${Date.now()}`,
          caption: 'Dokumentasi Foto Tambahan',
          koordinat: '-',
          tanggal: 'Semester II 2026',
        },
      ],
    });
  };

  const removeFotoSlot = (idx: number) => {
    update({ fotoSlots: data.fotoSlots.filter((_, i) => i !== idx) });
  };

  let curPage = startPageNumber;
  const enabledLabs = data.labPages.filter((p) => p.enabled);
  const firstEnabledLabId = enabledLabs[0]?.id;

  return (
    <>
      {data.labPages.map((page, idx) => {
        if (!page.enabled) return null;
        const pageNum = curPage++;
        const isFirst = page.id === firstEnabledLabId;

        return (
          <DocumentSheet
            key={page.id}
            id={isFirst ? 'lampiran-foto' : `lampiran-${page.id}`}
            pageNumber={pageNum}
            totalPages={totalPages}
            kopSurat={kopSurat}
            onChangeKop={onChangeKop}
          >
            {isFirst && (
              <div className="mb-4">
                <div className="text-center mb-3">
                  <EditableText
                    value={data.lampiranHeading}
                    onChange={(lampiranHeading) => update({ lampiranHeading })}
                    ariaLabel="Judul c. Lampiran"
                    className="text-center text-[12pt] font-bold tracking-wide text-[#094552]"
                  />
                  <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
                </div>
                <EditableText
                  value={data.lampiranIntro}
                  onChange={(lampiranIntro) => update({ lampiranIntro })}
                  ariaLabel="Pengantar Lampiran"
                  multiline
                  className="text-justify text-[9.5pt]"
                />
              </div>
            )}

            <div className="border border-[#094552]/30 rounded-md overflow-hidden bg-white">
              <div className="bg-[#094552] text-white px-4 py-2.5 flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <EditableText
                      value={page.code}
                      onChange={(code) => updateLabPage(idx, { code })}
                      ariaLabel={`Kode ${page.code}`}
                      className="!w-28 font-bold text-[9pt] text-[#e2e8f0] hover:!bg-white/10 focus:!bg-white/15"
                    />
                    <EditableText
                      value={page.title}
                      onChange={(title) => updateLabPage(idx, { title })}
                      ariaLabel={`Judul ${page.code}`}
                      className="font-bold text-[10.5pt] text-white hover:!bg-white/10 focus:!bg-white/15"
                    />
                  </div>
                  <EditableText
                    value={page.subReference}
                    onChange={(subReference) => updateLabPage(idx, { subReference })}
                    ariaLabel={`Rujukan ${page.code}`}
                    className="text-[8.5pt] text-[#cbd5e1] mt-0.5 hover:!bg-white/10 focus:!bg-white/15"
                  />
                </div>
                <div className="no-print flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveLabPage(idx, -1)}
                    title="Naikkan halaman lampiran"
                    className="p-1 text-white/80 hover:text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === data.labPages.length - 1}
                    onClick={() => moveLabPage(idx, 1)}
                    title="Turunkan halaman lampiran"
                    className="p-1 text-white/80 hover:text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  {data.labPages.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeLabPage(idx)}
                      title="Hapus halaman lampiran"
                      className="p-1 text-white/75 hover:text-red-300 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="p-3.5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[8.5pt]">
                  <div className="border border-slate-200 rounded px-2.5 py-1.5 bg-slate-50/50">
                    <div className="text-[7.5pt] font-semibold text-slate-500 uppercase">Laboratorium Penguji</div>
                    <EditableText value={page.labName} onChange={(labName) => updateLabPage(idx, { labName })} ariaLabel={`Nama Lab ${page.code}`} />
                  </div>
                  <div className="border border-slate-200 rounded px-2.5 py-1.5 bg-slate-50/50">
                    <div className="text-[7.5pt] font-semibold text-slate-500 uppercase">No. Sertifikat / LHU</div>
                    <EditableText value={page.certificateNo} onChange={(certificateNo) => updateLabPage(idx, { certificateNo })} ariaLabel={`No Sertifikat ${page.code}`} />
                  </div>
                  <div className="border border-slate-200 rounded px-2.5 py-1.5 bg-slate-50/50">
                    <div className="text-[7.5pt] font-semibold text-slate-500 uppercase">Tanggal Pengujian</div>
                    <EditableText value={page.testDate} onChange={(testDate) => updateLabPage(idx, { testDate })} ariaLabel={`Tanggal Uji ${page.code}`} />
                  </div>
                  <div className="border border-slate-200 rounded px-2.5 py-1.5 bg-slate-50/50">
                    <div className="text-[7.5pt] font-semibold text-slate-500 uppercase">Titik Koordinat</div>
                    <EditableText value={page.titikKoordinat} onChange={(titikKoordinat) => updateLabPage(idx, { titikKoordinat })} ariaLabel={`Koordinat Lab ${page.code}`} className="tabular-nums text-[#094552] font-medium" />
                  </div>
                </div>

                <EditableText
                  value={page.summaryNotes}
                  onChange={(summaryNotes) => updateLabPage(idx, { summaryNotes })}
                  ariaLabel={`Ringkasan ${page.code}`}
                  multiline
                  placeholder="Ringkasan hasil pengujian..."
                  className="text-[9pt] text-justify"
                />

                <div className={page.photos.length <= 1 ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
                  {page.photos.map((slot, pIdx) => (
                    <PhotoSlotCard
                      key={slot.id}
                      slot={slot}
                      index={pIdx}
                      large={page.photos.length <= 1}
                      onChange={(nextSlot) =>
                        updateLabPage(idx, {
                          photos: page.photos.map((s, si) => (si === pIdx ? nextSlot : s)),
                        })
                      }
                      onRemove={
                        page.photos.length > 1
                          ? () =>
                              updateLabPage(idx, {
                                photos: page.photos.filter((_, si) => si !== pIdx),
                              })
                          : undefined
                      }
                    />
                  ))}
                </div>

                <div className="no-print flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => addLabPhoto(idx)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah Halaman Scan LHU
                  </button>
                  {idx === data.labPages.length - 1 && (
                    <button
                      type="button"
                      onClick={addLabPage}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-white bg-[#094552] hover:bg-[#073640] rounded cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Tambah Lampiran Hasil Lab Baru
                    </button>
                  )}
                </div>
              </div>
            </div>
          </DocumentSheet>
        );
      })}

      {data.fotoEnabled && (
        <DocumentSheet
          id={!firstEnabledLabId ? 'lampiran-foto' : 'foto-dokumentasi'}
          pageNumber={curPage}
          totalPages={totalPages}
          kopSurat={kopSurat}
          onChangeKop={onChangeKop}
        >
          <div>
            <div className="text-center mb-4">
              <EditableText
                value={data.fotoHeading}
                onChange={(fotoHeading) => update({ fotoHeading })}
                ariaLabel="Judul Foto Dokumentasi"
                className="text-center text-[12pt] font-bold tracking-wide text-[#094552]"
              />
              <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
            </div>

            <EditableText
              value={data.fotoIntro}
              onChange={(fotoIntro) => update({ fotoIntro })}
              ariaLabel="Pengantar Foto"
              multiline
              className="text-justify mb-3"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.fotoSlots.map((slot, idx) => (
                <PhotoSlotCard
                  key={slot.id}
                  slot={slot}
                  index={idx}
                  onChange={(nextSlot) => updateFotoSlot(idx, nextSlot)}
                  onRemove={() => removeFotoSlot(idx)}
                />
              ))}
            </div>

            <div className="no-print mt-2.5 flex justify-end">
              <button
                type="button"
                onClick={addFotoSlot}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Slot Foto
              </button>
            </div>
          </div>
        </DocumentSheet>
      )}
    </>
  );
};
