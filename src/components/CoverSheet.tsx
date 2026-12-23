import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { MITRA_LOGO_WHITE_DATA_URI } from '../data/mitraMedia';
import type { CoverData, CoverDetailRow } from '../types/uklUpl';
import { EditableText } from './EditableText';

interface CoverSheetProps {
  id: string;
  cover: CoverData;
  onChange: (next: CoverData) => void;
}

export const CoverSheet: React.FC<CoverSheetProps> = ({ id, cover, onChange }) => {
  const update = (patch: Partial<CoverData>) => onChange({ ...cover, ...patch });

  const updateDetail = (index: number, patch: Partial<CoverDetailRow>) => {
    const next = cover.details.map((row, idx) => (idx === index ? { ...row, ...patch } : row));
    update({ details: next });
  };

  const addDetail = () => {
    update({
      details: [
        ...cover.details,
        {
          id: `cov-${Date.now()}`,
          label: 'Keterangan',
          value: 'Isi keterangan dokumen',
        },
      ],
    });
  };

  const removeDetail = (index: number) => {
    update({ details: cover.details.filter((_, idx) => idx !== index) });
  };

  return (
    <section
      id={id}
      data-testid="doc-sheet-sampul"
      className="doc-paper print-sheet scroll-mt-20 mx-auto w-full max-w-[820px] min-h-[1060px] bg-white border border-slate-300 shadow-sm flex flex-col justify-between overflow-hidden min-w-0"
    >
      {/* Top Institutional Masthead — Official Mitra Brand Palette & Unedited Original Logo */}
      <div>
        <div className="bg-[#094552] text-white px-6 sm:px-10 md:px-12 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
          <div className="shrink-0">
            <img
              src={MITRA_LOGO_WHITE_DATA_URI}
              alt="Logo PT. Mitra Binamandiri Makmur"
              className="h-8 md:h-9 w-auto object-contain select-none"
            />
          </div>
          <div className="sm:text-right min-w-0 flex-1 sm:max-w-[380px]">
            <EditableText
              value={cover.headerCompany}
              onChange={(v) => update({ headerCompany: v })}
              ariaLabel="Nama Perusahaan Sampul"
              multiline
              className="sm:text-right text-[10.5pt] font-bold text-white tracking-wide hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
            />
            <EditableText
              value={cover.headerLocation}
              onChange={(v) => update({ headerLocation: v })}
              ariaLabel="Lokasi Perusahaan Sampul"
              multiline
              className="sm:text-right text-[8.5pt] text-white/85 hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
            />
          </div>
        </div>
        <div className="h-[3px] w-full bg-[#C2591B]" />
      </div>

      {/* Main Formal Official Title & Document Identity */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 md:px-14 py-10 md:py-12">
        <EditableText
          value={cover.kicker}
          onChange={(v) => update({ kicker: v })}
          ariaLabel="Klasifikasi Dokumen Sampul"
          multiline
          className="text-[9pt] font-semibold tracking-[0.14em] text-[#094552] mb-3"
        />

        <EditableText
          value={cover.title}
          onChange={(v) => update({ title: v })}
          ariaLabel="Judul Utama Sampul"
          multiline
          className="text-[17pt] md:text-[20pt] font-bold leading-[1.3] text-[#16181A] tracking-tight max-w-[700px]"
        />

        <EditableText
          value={cover.periodTitle}
          onChange={(v) => update({ periodTitle: v })}
          ariaLabel="Periode Judul Sampul"
          multiline
          className="text-[13pt] md:text-[14.5pt] font-bold text-[#094552] mt-2.5"
        />

        <div className="w-16 h-[2px] bg-[#C2591B] my-7" />

        {cover.details.length > 0 && (
          <div className="border-t border-b border-slate-200 divide-y divide-slate-200/80">
            {cover.details.map((row, idx) => (
              <div
                key={row.id}
                className="group py-2.5 flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3"
              >
                <div className="sm:w-44 shrink-0">
                  <EditableText
                    value={row.label}
                    onChange={(v) => updateDetail(idx, { label: v })}
                    ariaLabel={`Label detail sampul ${idx + 1}`}
                    multiline
                    className="text-[9.5pt] font-medium text-slate-500 leading-snug"
                  />
                </div>
                <span className="hidden sm:inline-block text-slate-400 select-none pt-0.5">:</span>
                <div className="flex-1 min-w-0">
                  <EditableText
                    value={row.value}
                    onChange={(v) => updateDetail(idx, { value: v })}
                    ariaLabel={`Nilai detail sampul ${idx + 1}`}
                    multiline
                    className="text-[10pt] font-semibold text-[#16181A] leading-snug"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeDetail(idx)}
                  aria-label={`Hapus baris sampul ${idx + 1}`}
                  className="no-print self-end sm:self-center opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div>
          <button
            type="button"
            onClick={addDetail}
            className="no-print mt-4 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] hover:bg-slate-50 border border-slate-300 rounded cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Baris Identitas
          </button>
        </div>
      </div>

      {/* Bottom Institutional Recipient Footer */}
      <div className="bg-[#16181A] border-t-[3px] border-[#094552] text-white px-6 sm:px-10 md:px-12 py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex-1 min-w-0">
          {cover.footerLeftLabel && (
            <EditableText
              value={cover.footerLeftLabel}
              onChange={(v) => update({ footerLeftLabel: v })}
              ariaLabel="Label Footer Kiri Sampul"
              className="text-[7.5pt] font-semibold tracking-[0.12em] text-slate-400 mb-1 hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
            />
          )}
          <EditableText
            value={cover.footerLeftLine1}
            onChange={(v) => update({ footerLeftLine1: v })}
            ariaLabel="Instansi Tujuan Sampul"
            multiline
            className="text-[9.5pt] font-bold text-white leading-snug hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
          />
          {cover.footerLeftLine2 && (
            <EditableText
              value={cover.footerLeftLine2}
              onChange={(v) => update({ footerLeftLine2: v })}
              ariaLabel="Alamat Instansi Footer Sampul"
              multiline
              className="text-[8.5pt] text-slate-300 mt-0.5 hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
            />
          )}
        </div>
        <div className="sm:text-right shrink-0 min-w-[140px]">
          <EditableText
            value={cover.footerRightLabel}
            onChange={(v) => update({ footerRightLabel: v })}
            ariaLabel="Label Tahun Sampul"
            className="sm:text-right text-[7.5pt] font-semibold tracking-[0.12em] text-slate-400 mb-1 hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
          />
          <EditableText
            value={cover.footerRightValue}
            onChange={(v) => update({ footerRightValue: v })}
            ariaLabel="Tahun dan Kota Sampul"
            className="sm:text-right text-[11pt] font-bold text-white border-b-2 border-[#094552] pb-0.5 inline-block hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
          />
        </div>
      </div>
    </section>
  );
};
