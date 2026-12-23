import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type {
  DampakTerjadiRow,
  MatrixLimbahRow,
  PemantauanPabrikRow,
  PengelolaanPabrikRow,
} from '../types/uklUpl';
import { EditableText } from './EditableText';

interface DampakTableProps {
  rows: DampakTerjadiRow[];
  onChange: (next: DampakTerjadiRow[]) => void;
}

export const DampakTable: React.FC<DampakTableProps> = ({ rows, onChange }) => {
  const updateRow = (idx: number, patch: Partial<DampakTerjadiRow>) => {
    onChange(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const addRow = () => {
    onChange([
      ...rows,
      {
        id: `dm-${Date.now()}`,
        sumberDampak: '',
        jenisDampak: '',
        besaranDampak: '',
        keterangan: '',
      },
    ]);
  };

  const removeRow = (idx: number) => onChange(rows.filter((_, i) => i !== idx));

  return (
    <div className="my-2.5 overflow-x-auto">
      <table className="official-table min-w-[540px] text-[9pt]">
        <thead>
          <tr>
            <th className="w-[36%]">SUMBER DAMPAK</th>
            <th className="w-[24%]">JENIS DAMPAK</th>
            <th className="w-[14%]">BESARAN DAMPAK</th>
            <th className="w-[26%]">KETERANGAN</th>
            <th className="no-print w-7" />
          </tr>
          <tr className="col-index-row">
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th className="no-print" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) =>
            row.isGroupHeader ? (
              <tr key={row.id} className="group-row">
                <td colSpan={5}>
                  <EditableText
                    value={row.sumberDampak}
                    onChange={(v) => updateRow(idx, { sumberDampak: v })}
                    ariaLabel={`Grup dampak ${idx + 1}`}
                    className="font-bold text-[#094552]"
                  />
                </td>
              </tr>
            ) : (
              <tr key={row.id}>
                <td>
                  <EditableText value={row.sumberDampak} onChange={(v) => updateRow(idx, { sumberDampak: v })} ariaLabel={`Sumber dampak ${idx + 1}`} multiline />
                </td>
                <td>
                  <EditableText value={row.jenisDampak} onChange={(v) => updateRow(idx, { jenisDampak: v })} ariaLabel={`Jenis dampak ${idx + 1}`} multiline />
                </td>
                <td>
                  <EditableText value={row.besaranDampak} onChange={(v) => updateRow(idx, { besaranDampak: v })} ariaLabel={`Besaran dampak ${idx + 1}`} multiline className="text-center" />
                </td>
                <td>
                  <EditableText value={row.keterangan} onChange={(v) => updateRow(idx, { keterangan: v })} ariaLabel={`Keterangan dampak ${idx + 1}`} multiline />
                </td>
                <td className="no-print text-center !align-middle !px-0.5">
                  <button type="button" onClick={() => removeRow(idx)} aria-label={`Hapus baris dampak ${idx + 1}`} className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
      <div className="no-print mt-1.5 flex justify-end">
        <button type="button" onClick={addRow} className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded transition-colors cursor-pointer">
          <Plus className="w-3.5 h-3.5" />
          Tambah Baris
        </button>
      </div>
    </div>
  );
};

interface MatrixLimbahTableProps {
  rows: MatrixLimbahRow[];
  onChange: (next: MatrixLimbahRow[]) => void;
  mode: 'pengelolaan' | 'pemantauan';
  showPelaporan: boolean;
}

export const MatrixLimbahTable: React.FC<MatrixLimbahTableProps> = ({
  rows,
  onChange,
  mode,
  showPelaporan,
}) => {
  const col5Title = mode === 'pengelolaan' ? 'Cara/Teknik Mengelola' : 'Cara/Teknik Memantau';
  const groupTitle = mode === 'pengelolaan' ? 'Upaya Pengelolaan' : 'Upaya Pemantauan';
  const labelPrefix = mode === 'pengelolaan' ? 'Pengelolaan' : 'Pemantauan';

  const updateRow = (idx: number, patch: Partial<MatrixLimbahRow>) => {
    onChange(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const addRow = () => {
    onChange([
      ...rows,
      {
        id: `mx-${Date.now()}`,
        no: '',
        dampakDanParameter: '',
        sumberDampak: '',
        tolokUkur: '',
        caraMengelola: '',
        lokasiPengelolaan: '',
        hasilYangDicapai: '',
        tindakanPerbaikan: '',
        isianPelaporan: '',
      },
    ]);
  };

  const removeRow = (idx: number) => onChange(rows.filter((_, i) => i !== idx));

  return (
    <div className="my-2.5 overflow-x-auto">
      <table className="official-table min-w-[880px] text-[8.5pt]">
        <thead>
          <tr>
            <th rowSpan={2} className="w-8">No.</th>
            <th rowSpan={2} className="w-[11%]">Dampak Lingkungan Yang Harus Dikelola Serta Parameternya</th>
            <th rowSpan={2} className="w-[16%]">Sumber Dampak</th>
            <th rowSpan={2} className="w-[14%]">Tolok Ukur</th>
            <th colSpan={showPelaporan ? 5 : 4}>
              {groupTitle}
            </th>
            <th rowSpan={2} className="no-print w-7" />
          </tr>
          <tr>
            <th className="w-[15%]">{col5Title}</th>
            <th className="w-[9%]">Lokasi Pengelolaan</th>
            <th className="w-[11%]">Hasil Yang Dicapai</th>
            <th className="w-[8%]">Tindakan Perbaikan Pengelolaan</th>
            {showPelaporan && (
              <th className="pelaporan-th w-[13%]">
                Isi Pelaporan / Realisasi
              </th>
            )}
          </tr>
          <tr className="col-index-row">
            {Array.from({ length: showPelaporan ? 9 : 8 }, (_, i) => (
              <th key={i}>{i + 1}</th>
            ))}
            <th className="no-print" />
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={r.id}>
              <td>
                <EditableText value={r.no} onChange={(v) => updateRow(idx, { no: v })} ariaLabel={`${labelPrefix} no ${idx + 1}`} className="text-center font-semibold text-[#094552]" />
              </td>
              <td>
                <EditableText value={r.dampakDanParameter} onChange={(v) => updateRow(idx, { dampakDanParameter: v })} ariaLabel={`${labelPrefix} dampak ${idx + 1}`} multiline className="font-semibold" />
              </td>
              <td>
                <EditableText value={r.sumberDampak} onChange={(v) => updateRow(idx, { sumberDampak: v })} ariaLabel={`${labelPrefix} sumber ${idx + 1}`} multiline />
              </td>
              <td>
                <EditableText value={r.tolokUkur} onChange={(v) => updateRow(idx, { tolokUkur: v })} ariaLabel={`${labelPrefix} tolok ukur ${idx + 1}`} multiline />
              </td>
              <td>
                <EditableText value={r.caraMengelola} onChange={(v) => updateRow(idx, { caraMengelola: v })} ariaLabel={`${labelPrefix} cara ${idx + 1}`} multiline />
              </td>
              <td>
                <EditableText value={r.lokasiPengelolaan} onChange={(v) => updateRow(idx, { lokasiPengelolaan: v })} ariaLabel={`${labelPrefix} lokasi ${idx + 1}`} multiline />
              </td>
              <td>
                <EditableText value={r.hasilYangDicapai} onChange={(v) => updateRow(idx, { hasilYangDicapai: v })} ariaLabel={`${labelPrefix} hasil ${idx + 1}`} multiline />
              </td>
              <td>
                <EditableText value={r.tindakanPerbaikan} onChange={(v) => updateRow(idx, { tindakanPerbaikan: v })} ariaLabel={`${labelPrefix} perbaikan ${idx + 1}`} multiline />
              </td>
              {showPelaporan && (
                <td className="pelaporan-cell">
                  <EditableText
                    value={r.isianPelaporan}
                    onChange={(v) => updateRow(idx, { isianPelaporan: v })}
                    ariaLabel={`Isi pelaporan ${labelPrefix} baris ${idx + 1}`}
                    placeholder="Isi pelaporan..."
                    multiline
                    className="min-h-[28px]"
                  />
                </td>
              )}
              <td className="no-print text-center !align-middle !px-0.5">
                <button type="button" onClick={() => removeRow(idx)} aria-label={`Hapus baris ${labelPrefix} ${idx + 1}`} className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="no-print mt-1.5 flex justify-end">
        <button type="button" onClick={addRow} className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded transition-colors cursor-pointer">
          <Plus className="w-3.5 h-3.5" />
          Tambah Baris Matriks
        </button>
      </div>
    </div>
  );
};

interface PengelolaanPabrikTableProps {
  rows: PengelolaanPabrikRow[];
  onChange: (next: PengelolaanPabrikRow[]) => void;
  showPelaporan: boolean;
}

export const PengelolaanPabrikTable: React.FC<PengelolaanPabrikTableProps> = ({
  rows,
  onChange,
  showPelaporan,
}) => {
  const updateRow = (idx: number, patch: Partial<PengelolaanPabrikRow>) => {
    onChange(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  return (
    <div className="my-2.5 overflow-x-auto">
      <table className="official-table min-w-[580px] text-[9pt]">
        <thead>
          <tr>
            <th className="w-[44%]">UPAYA PENGELOLAAN</th>
            <th className="w-[10%]">ADA/TIDAK</th>
            <th className={showPelaporan ? 'w-[28%]' : 'w-[46%]'}>
              JELASKAN SECARA SINGKAT
            </th>
            {showPelaporan && (
              <th className="pelaporan-th w-[18%]">
                Isi Pelaporan / Kondisi
              </th>
            )}
          </tr>
          <tr className="col-index-row">
            <th>1</th>
            <th>2</th>
            <th>3</th>
            {showPelaporan && <th>4</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) =>
            r.isGroupHeader ? (
              <tr key={r.id} className="group-row">
                <td colSpan={showPelaporan ? 4 : 3}>
                  <EditableText value={r.upayaPengelolaan} onChange={(v) => updateRow(idx, { upayaPengelolaan: v })} ariaLabel={`Grup pengelolaan pabrik ${idx + 1}`} className="font-bold text-[#094552]" />
                </td>
              </tr>
            ) : (
              <tr key={r.id}>
                <td>
                  <EditableText value={r.upayaPengelolaan} onChange={(v) => updateRow(idx, { upayaPengelolaan: v })} ariaLabel={`Upaya pengelolaan ${idx + 1}`} multiline />
                </td>
                <td>
                  <EditableText value={r.adaTidak} onChange={(v) => updateRow(idx, { adaTidak: v })} ariaLabel={`Ada atau Tidak ${idx + 1}`} className="text-center font-medium" />
                </td>
                <td>
                  <EditableText value={r.jelaskanSingkat} onChange={(v) => updateRow(idx, { jelaskanSingkat: v })} ariaLabel={`Penjelasan singkat ${idx + 1}`} multiline />
                </td>
                {showPelaporan && (
                  <td className="pelaporan-cell">
                    <EditableText
                      value={r.isianPelaporan}
                      onChange={(v) => updateRow(idx, { isianPelaporan: v })}
                      ariaLabel={`Isi pelaporan pengelolaan pabrik ${idx + 1}`}
                      placeholder="Isi pelaporan..."
                      multiline
                    />
                  </td>
                )}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
};

interface PemantauanPabrikTableProps {
  rows: PemantauanPabrikRow[];
  onChange: (next: PemantauanPabrikRow[]) => void;
  showPelaporan: boolean;
}

export const PemantauanPabrikTable: React.FC<PemantauanPabrikTableProps> = ({
  rows,
  onChange,
  showPelaporan,
}) => {
  const updateRow = (idx: number, patch: Partial<PemantauanPabrikRow>) => {
    onChange(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  return (
    <div className="my-2.5 overflow-x-auto">
      <table className="official-table min-w-[680px] text-[8.5pt]">
        <thead>
          <tr>
            <th>Komponen Yang Dipantau</th>
            <th>Aspek Yang Dipantau</th>
            <th>Cara Memantau</th>
            <th>Frekuensi Pemantauan</th>
            <th>Pelaksana Pemantauan</th>
            <th>Kegunaan</th>
            {showPelaporan && (
              <th className="pelaporan-th">
                Isi Pelaporan / Realisasi
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={r.id}>
              <td>
                <EditableText value={r.komponen} onChange={(v) => updateRow(idx, { komponen: v })} ariaLabel={`Komponen dipantau ${idx + 1}`} multiline className="font-medium" />
              </td>
              <td>
                <EditableText value={r.aspek} onChange={(v) => updateRow(idx, { aspek: v })} ariaLabel={`Aspek dipantau ${idx + 1}`} multiline />
              </td>
              <td>
                <EditableText value={r.caraMemantau} onChange={(v) => updateRow(idx, { caraMemantau: v })} ariaLabel={`Cara memantau ${idx + 1}`} multiline />
              </td>
              <td>
                <EditableText value={r.frekuensi} onChange={(v) => updateRow(idx, { frekuensi: v })} ariaLabel={`Frekuensi pemantauan ${idx + 1}`} multiline />
              </td>
              <td>
                <EditableText value={r.pelaksana} onChange={(v) => updateRow(idx, { pelaksana: v })} ariaLabel={`Pelaksana pemantauan ${idx + 1}`} multiline />
              </td>
              <td>
                <EditableText value={r.kegunaan} onChange={(v) => updateRow(idx, { kegunaan: v })} ariaLabel={`Kegunaan pemantauan ${idx + 1}`} multiline />
              </td>
              {showPelaporan && (
                <td className="pelaporan-cell">
                  <EditableText
                    value={r.isianPelaporan}
                    onChange={(v) => updateRow(idx, { isianPelaporan: v })}
                    ariaLabel={`Isi pelaporan pemantauan pabrik ${idx + 1}`}
                    placeholder="Isi pelaporan..."
                    multiline
                  />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
