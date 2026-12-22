import React from 'react';
import { ArrowUpRight, Plus, Trash2 } from 'lucide-react';
import type { KopSuratData, TocData, TocEntry } from '../types/uklUpl';
import { DocumentSheet } from './DocumentSheet';
import { EditableText } from './EditableText';

interface TocSheetProps {
  id: string;
  toc: TocData;
  kopSurat: KopSuratData;
  totalPages: number;
  onChange: (next: TocData) => void;
  onChangeKop: (next: KopSuratData) => void;
  onJump?: (targetId: string) => void;
}

export const TocSheet: React.FC<TocSheetProps> = ({
  id,
  toc,
  kopSurat,
  totalPages,
  onChange,
  onChangeKop,
  onJump,
}) => {
  const update = (patch: Partial<TocData>) => onChange({ ...toc, ...patch });

  const updateEntry = (index: number, patch: Partial<TocEntry>) => {
    const next = toc.entries.map((entry, idx) => (idx === index ? { ...entry, ...patch } : entry));
    update({ entries: next });
  };

  const addEntry = () => {
    update({
      entries: [
        ...toc.entries,
        {
          id: `toc-${Date.now()}`,
          code: '',
          title: 'Bagian / Lampiran Baru',
          pageLabel: '-',
          level: 1,
        },
      ],
    });
  };

  const removeEntry = (index: number) => {
    update({ entries: toc.entries.filter((_, idx) => idx !== index) });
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
      <div className="text-center mb-5">
        <EditableText
          value={toc.heading}
          onChange={(v) => update({ heading: v })}
          ariaLabel="Judul Daftar Isi"
          className="text-center text-[12pt] font-bold tracking-wide"
        />
      </div>

      <div className="w-full">
        <table className="w-full border-collapse text-[9.5pt]">
          <thead>
            <tr className="border-b-2 border-slate-800 bg-slate-50">
              <th className="py-1.5 px-1.5 sm:px-2 text-left w-9 sm:w-12 font-bold">No.</th>
              <th className="py-1.5 px-1.5 sm:px-2 text-left font-bold">
                <EditableText
                  value={toc.colTitleHeader}
                  onChange={(v) => update({ colTitleHeader: v })}
                  ariaLabel="Header Kolom Uraian Daftar Isi"
                  multiline
                  className="font-bold leading-snug"
                />
              </th>
              <th className="py-1.5 px-1.5 sm:px-2 text-right w-20 sm:w-24 font-bold">
                <EditableText
                  value={toc.colPageHeader}
                  onChange={(v) => update({ colPageHeader: v })}
                  ariaLabel="Header Kolom Halaman Daftar Isi"
                  className="text-right font-bold text-[8.5pt] sm:text-[9.5pt]"
                />
              </th>
              <th className="no-print hidden sm:table-cell sm:w-20" />
            </tr>
          </thead>
          <tbody>
            {toc.entries.map((entry, idx) => (
              <tr key={entry.id} className="group border-b border-dotted border-slate-300 hover:bg-slate-50/70">
                <td className="py-1.5 px-1.5 sm:px-2 align-top">
                  <EditableText
                    value={entry.code}
                    onChange={(v) => updateEntry(idx, { code: v })}
                    ariaLabel={`Kode Daftar Isi baris ${idx + 1}`}
                    className={entry.level === 1 ? 'font-bold' : 'pl-1 sm:pl-2'}
                  />
                </td>
                <td className="py-1.5 px-1.5 sm:px-2 align-top">
                  <div className={entry.level === 2 ? 'pl-3 sm:pl-5' : ''}>
                    <EditableText
                      value={entry.title}
                      onChange={(v) => updateEntry(idx, { title: v })}
                      ariaLabel={`Judul Daftar Isi baris ${idx + 1}`}
                      multiline
                      className={`leading-snug ${entry.level === 1 ? 'font-bold text-slate-900' : 'text-slate-800'}`}
                    />
                  </div>
                </td>
                <td className="py-1.5 px-1.5 sm:px-2 align-top text-right tabular-nums">
                  <EditableText
                    value={entry.pageLabel}
                    onChange={(v) => updateEntry(idx, { pageLabel: v })}
                    ariaLabel={`Halaman Daftar Isi baris ${idx + 1}`}
                    className={`text-right tabular-nums ${entry.level === 1 ? 'font-bold' : ''}`}
                  />
                </td>
                <td className="no-print hidden sm:table-cell py-1 px-1 align-middle text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-0.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100">
                    {entry.targetId && onJump ? (
                      <button
                        type="button"
                        onClick={() => onJump(entry.targetId!)}
                        title="Buka halaman"
                        aria-label={`Buka bagian ${entry.title}`}
                        className="p-1 text-slate-500 hover:text-[#094552] rounded cursor-pointer"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => updateEntry(idx, { level: entry.level === 1 ? 2 : 1 })}
                      title="Ubah indentasi Bab/Sub"
                      aria-label={`Ubah level baris ${idx + 1}`}
                      className="px-1.5 py-0.5 text-[10px] font-medium text-slate-600 hover:bg-slate-200 rounded cursor-pointer"
                    >
                      {entry.level === 1 ? 'Bab' : 'Sub'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeEntry(idx)}
                      aria-label={`Hapus baris Daftar Isi ${idx + 1}`}
                      className="p-1 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={addEntry}
        className="no-print mt-3 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] hover:bg-slate-50 border border-slate-300 rounded cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" />
        Tambah Baris Daftar Isi
      </button>
    </DocumentSheet>
  );
};
