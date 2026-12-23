import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { FrontListEntry, FrontListsData, KopSuratData } from '../types/uklUpl';
import { DocumentSheet } from './DocumentSheet';
import { EditableText } from './EditableText';

interface FrontListsSheetProps {
  id: string;
  data: FrontListsData;
  kopSurat: KopSuratData;
  totalPages: number;
  onChange: (next: FrontListsData) => void;
  onChangeKop: (next: KopSuratData) => void;
}

interface ListBlockProps {
  heading: string;
  onHeadingChange: (v: string) => void;
  entries: FrontListEntry[];
  onChangeEntries: (next: FrontListEntry[]) => void;
  labelPrefix: string;
  defaultCodePrefix: string;
  addButtonLabel: string;
}

const EditableFrontTable: React.FC<ListBlockProps> = ({
  heading,
  onHeadingChange,
  entries,
  onChangeEntries,
  labelPrefix,
  defaultCodePrefix,
  addButtonLabel,
}) => {
  const updateEntry = (idx: number, patch: Partial<FrontListEntry>) => {
    onChangeEntries(entries.map((e, i) => (i === idx ? { ...e, ...patch } : e)));
  };

  const addEntry = () => {
    onChangeEntries([
      ...entries,
      {
        id: `${defaultCodePrefix.toLowerCase()}-${Date.now()}`,
        code: `${defaultCodePrefix} ${entries.length + 1}.`,
        title: 'Judul baru...',
        pageLabel: '-',
      },
    ]);
  };

  const removeEntry = (idx: number) => {
    onChangeEntries(entries.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <div className="text-center mb-4">
        <EditableText
          value={heading}
          onChange={onHeadingChange}
          ariaLabel={`Judul ${labelPrefix}`}
          className="text-center text-[11.5pt] font-bold tracking-wide text-[#094552]"
        />
        <div className="w-16 h-[2px] bg-[#C2591B] mx-auto mt-1.5" />
      </div>

      <table className="official-table text-[9pt]">
        <thead>
          <tr>
            <th className="w-24">No.</th>
            <th>Uraian {labelPrefix}</th>
            <th className="w-20">Halaman</th>
            <th className="no-print w-7" />
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, idx) => (
            <tr key={entry.id}>
              <td>
                <EditableText
                  value={entry.code}
                  onChange={(v) => updateEntry(idx, { code: v })}
                  ariaLabel={`Nomor ${labelPrefix} ${idx + 1}`}
                  className="font-semibold text-[#094552]"
                />
              </td>
              <td>
                <EditableText
                  value={entry.title}
                  onChange={(v) => updateEntry(idx, { title: v })}
                  ariaLabel={`Judul ${labelPrefix} ${idx + 1}`}
                  multiline
                />
              </td>
              <td>
                <EditableText
                  value={entry.pageLabel}
                  onChange={(v) => updateEntry(idx, { pageLabel: v })}
                  ariaLabel={`Halaman ${labelPrefix} ${idx + 1}`}
                  className="text-center tabular-nums"
                />
              </td>
              <td className="no-print text-center !align-middle !px-0.5">
                <button
                  type="button"
                  onClick={() => removeEntry(idx)}
                  aria-label={`Hapus baris ${labelPrefix} ${idx + 1}`}
                  className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="no-print mt-1.5 flex justify-end">
        <button
          type="button"
          onClick={addEntry}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          {addButtonLabel}
        </button>
      </div>
    </div>
  );
};

export const FrontListsSheet: React.FC<FrontListsSheetProps> = ({
  id,
  data,
  kopSurat,
  totalPages,
  onChange,
  onChangeKop,
}) => {
  const update = (patch: Partial<FrontListsData>) => onChange({ ...data, ...patch });

  return (
    <DocumentSheet
      id={id}
      pageNumber={0}
      totalPages={totalPages}
      footerPageLabel="Halaman iii"
      kopSurat={kopSurat}
      onChangeKop={onChangeKop}
    >
      <div className="space-y-8">
        <EditableFrontTable
          heading={data.gambarHeading}
          onHeadingChange={(gambarHeading) => update({ gambarHeading })}
          entries={data.gambarEntries}
          onChangeEntries={(gambarEntries) => update({ gambarEntries })}
          labelPrefix="Daftar Gambar"
          defaultCodePrefix="Gambar"
          addButtonLabel="Tambah Gambar"
        />

        <EditableFrontTable
          heading={data.tabelHeading}
          onHeadingChange={(tabelHeading) => update({ tabelHeading })}
          entries={data.tabelEntries}
          onChangeEntries={(tabelEntries) => update({ tabelEntries })}
          labelPrefix="Daftar Tabel"
          defaultCodePrefix="Tabel"
          addButtonLabel="Tambah Tabel"
        />
      </div>
    </DocumentSheet>
  );
};
