import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { AppendixData, KopSuratData } from '../types/uklUpl';
import { DocumentSheet } from './DocumentSheet';
import { EditableText } from './EditableText';

interface AppendixSheetProps {
  id: string;
  data: AppendixData;
  kopSurat: KopSuratData;
  pageNumber: number;
  totalPages: number;
  onChange: (next: AppendixData) => void;
  onChangeKop: (next: KopSuratData) => void;
}

export const AppendixSheet: React.FC<AppendixSheetProps> = ({
  id,
  data,
  kopSurat,
  pageNumber,
  totalPages,
  onChange,
  onChangeKop,
}) => {
  const update = (patch: Partial<AppendixData>) => onChange({ ...data, ...patch });

  const updateLampiran = (idx: number, val: string) =>
    update({ lampiranItems: data.lampiranItems.map((item, i) => (i === idx ? val : item)) });

  const addLampiran = () =>
    update({ lampiranItems: [...data.lampiranItems, 'Lampiran pendukung lainnya...'] });

  const removeLampiran = (idx: number) =>
    update({ lampiranItems: data.lampiranItems.filter((_, i) => i !== idx) });

  const updateFoto = (idx: number, val: string) =>
    update({ fotoItems: data.fotoItems.map((item, i) => (i === idx ? val : item)) });

  const addFoto = () => update({ fotoItems: [...data.fotoItems, 'Dokumentasi Foto Tambahan'] });

  const removeFoto = (idx: number) =>
    update({ fotoItems: data.fotoItems.filter((_, i) => i !== idx) });

  return (
    <DocumentSheet
      id={id}
      pageNumber={pageNumber}
      totalPages={totalPages}
      kopSurat={kopSurat}
      onChangeKop={onChangeKop}
    >
      <div className="space-y-8">
        <div>
          <div className="text-center mb-4">
            <EditableText
              value={data.lampiranHeading}
              onChange={(v) => update({ lampiranHeading: v })}
              ariaLabel="Judul Lampiran"
              className="text-center text-[12pt] font-bold tracking-wide text-[#094552]"
            />
            <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
          </div>

          <EditableText
            value={data.lampiranIntro}
            onChange={(v) => update({ lampiranIntro: v })}
            ariaLabel="Pengantar Lampiran"
            multiline
            className="text-justify mb-3"
          />

          <div className="space-y-1.5">
            {data.lampiranItems.map((item, idx) => (
              <div
                key={idx}
                className="group flex items-start gap-2 px-3 py-2 border border-slate-200 rounded bg-slate-50/50"
              >
                <div className="flex-1 min-w-0">
                  <EditableText
                    value={item}
                    onChange={(v) => updateLampiran(idx, v)}
                    ariaLabel={`Item Lampiran ${idx + 1}`}
                    multiline
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeLampiran(idx)}
                  aria-label={`Hapus lampiran ${idx + 1}`}
                  className="no-print opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 text-slate-400 hover:text-red-600 rounded transition-opacity cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="no-print mt-2 flex justify-end">
            <button
              type="button"
              onClick={addLampiran}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Lampiran
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200">
          <div className="text-center mb-4">
            <EditableText
              value={data.fotoHeading}
              onChange={(v) => update({ fotoHeading: v })}
              ariaLabel="Judul Foto Dokumentasi"
              className="text-center text-[12pt] font-bold tracking-wide text-[#094552]"
            />
            <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
          </div>

          <EditableText
            value={data.fotoIntro}
            onChange={(v) => update({ fotoIntro: v })}
            ariaLabel="Pengantar Foto"
            multiline
            className="text-justify mb-3"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.fotoItems.map((item, idx) => (
              <div
                key={idx}
                className="group border border-[#cbd5e1] rounded bg-white p-3 flex flex-col justify-between min-h-[120px]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <EditableText
                      value={item}
                      onChange={(v) => updateFoto(idx, v)}
                      ariaLabel={`Keterangan Foto ${idx + 1}`}
                      multiline
                      className="font-semibold text-[9pt] text-[#094552]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFoto(idx)}
                    aria-label={`Hapus slot foto ${idx + 1}`}
                    className="no-print opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 text-slate-400 hover:text-red-600 rounded transition-opacity cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="mt-3 pt-6 border-t border-dashed border-slate-200 text-center text-[8pt] text-slate-400">
                  Dokumentasi Lapangan
                </div>
              </div>
            ))}
          </div>

          <div className="no-print mt-2 flex justify-end">
            <button
              type="button"
              onClick={addFoto}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Slot Foto
            </button>
          </div>
        </div>
      </div>
    </DocumentSheet>
  );
};
