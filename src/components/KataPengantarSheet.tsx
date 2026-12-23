import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { KataPengantarData, KopSuratData } from '../types/uklUpl';
import { DocumentSheet } from './DocumentSheet';
import { EditableText } from './EditableText';

interface KataPengantarSheetProps {
  id: string;
  data: KataPengantarData;
  kopSurat: KopSuratData;
  totalPages: number;
  onChange: (next: KataPengantarData) => void;
  onChangeKop: (next: KopSuratData) => void;
}

export const KataPengantarSheet: React.FC<KataPengantarSheetProps> = ({
  id,
  data,
  kopSurat,
  totalPages,
  onChange,
  onChangeKop,
}) => {
  const update = (patch: Partial<KataPengantarData>) => onChange({ ...data, ...patch });

  const updateParagraph = (idx: number, val: string) => {
    update({
      paragraphs: data.paragraphs.map((p, i) => (i === idx ? val : p)),
    });
  };

  const addParagraph = () => {
    update({
      paragraphs: [...data.paragraphs, ''],
    });
  };

  const removeParagraph = (idx: number) => {
    if (data.paragraphs.length <= 1) return;
    update({
      paragraphs: data.paragraphs.filter((_, i) => i !== idx),
    });
  };

  return (
    <DocumentSheet
      id={id}
      pageNumber={0}
      totalPages={totalPages}
      footerPageLabel="Halaman i"
      kopSurat={kopSurat}
      onChangeKop={onChangeKop}
    >
      <div className="text-center mb-6">
        <EditableText
          value={data.heading}
          onChange={(v) => update({ heading: v })}
          ariaLabel="Judul Kata Pengantar"
          className="text-center text-[12pt] font-bold tracking-wide text-[#094552]"
        />
        <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
      </div>

      <div className="space-y-4 text-[10pt] leading-[1.65] text-slate-900">
        {data.paragraphs.map((para, idx) => (
          <div key={idx} className="group relative flex items-start gap-2">
            <div className="flex-1 min-w-0">
              <EditableText
                value={para}
                onChange={(v) => updateParagraph(idx, v)}
                ariaLabel={`Paragraf Kata Pengantar ${idx + 1}`}
                placeholder="Tulis paragraf kata pengantar..."
                multiline
                className="text-justify indent-8 leading-[1.65]"
              />
            </div>
            {data.paragraphs.length > 1 && (
              <button
                type="button"
                onClick={() => removeParagraph(idx)}
                aria-label={`Hapus paragraf kata pengantar ${idx + 1}`}
                className="no-print opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 text-slate-400 hover:text-red-600 rounded transition-opacity cursor-pointer shrink-0 mt-0.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="no-print mt-3">
        <button
          type="button"
          onClick={addParagraph}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Tambah Paragraf
        </button>
      </div>

      <div className="mt-12 flex justify-end">
        <div className="w-72 text-center space-y-0.5">
          <EditableText
            value={data.placeDate}
            onChange={(v) => update({ placeDate: v })}
            ariaLabel="Tempat dan Tanggal Kata Pengantar"
            className="text-center"
          />
          <EditableText
            value={data.companyName}
            onChange={(v) => update({ companyName: v })}
            ariaLabel="Nama Perusahaan Kata Pengantar"
            className="text-center font-bold text-[#094552]"
          />
          <div className="h-16" />
          <EditableText
            value={data.signatoryName}
            onChange={(v) => update({ signatoryName: v })}
            ariaLabel="Nama Penandatangan Kata Pengantar"
            className="text-center font-bold underline"
          />
          <EditableText
            value={data.signatoryRole}
            onChange={(v) => update({ signatoryRole: v })}
            ariaLabel="Jabatan Penandatangan Kata Pengantar"
            className="text-center font-medium text-slate-700"
          />
        </div>
      </div>
    </DocumentSheet>
  );
};
