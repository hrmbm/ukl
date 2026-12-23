import React from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type {
  LimbahKayuRow,
  MonitoringSubId,
  MonitoringSubMeta,
  MonitoringSubSectionsData,
  NeracaB3Row,
  PemantauanBakuMutuRow,
  PemantauanTpsB3Row,
  PengelolaanSampahRow,
} from '../types/uklUpl';
import { EditableText } from './EditableText';
import { EvidenceBlock, MouBlock } from './EvidenceBlock';
import {
  NeracaB3ChartSvg,
  computeNeracaB3Summary,
  formatIdNumber,
  parseNumericValue,
} from './ProcessDiagrams';

interface MonitoringSubSectionsProps {
  data: MonitoringSubSectionsData;
  onChange: (next: MonitoringSubSectionsData) => void;
}

const SubSectionHeaderBar: React.FC<{
  meta: MonitoringSubMeta;
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onUpdateMeta: (patch: Partial<MonitoringSubMeta>) => void;
}> = ({ meta, index, total, onMove, onUpdateMeta }) => (
  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#094552]/25 mb-2">
    <div className="flex items-center gap-1.5 flex-1 min-w-0 font-bold text-[10pt] text-[#094552]">
      <EditableText
        value={meta.code}
        onChange={(code) => onUpdateMeta({ code })}
        ariaLabel={`Kode subbab ${meta.title}`}
        className="!w-12 font-bold text-[#094552] shrink-0"
      />
      <EditableText
        value={meta.title}
        onChange={(title) => onUpdateMeta({ title })}
        ariaLabel={`Judul subbab ${meta.code}`}
        className="font-bold text-[#094552]"
      />
    </div>
    <div className="no-print flex items-center gap-1 shrink-0">
      <button
        type="button"
        disabled={index === 0}
        onClick={() => onMove(-1)}
        title="Naikkan urutan"
        aria-label={`Naikkan ${meta.title}`}
        className="p-1 text-slate-500 hover:text-[#094552] disabled:opacity-30 rounded cursor-pointer"
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        disabled={index === total - 1}
        onClick={() => onMove(1)}
        title="Turunkan urutan"
        aria-label={`Turunkan ${meta.title}`}
        className="p-1 text-slate-500 hover:text-[#094552] disabled:opacity-30 rounded cursor-pointer"
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
      <label className="inline-flex items-center gap-1 text-[11px] text-slate-600 cursor-pointer ml-1 select-none">
        <input
          type="checkbox"
          checked={meta.enabled}
          onChange={(e) => onUpdateMeta({ enabled: e.target.checked })}
          className="rounded border-slate-400 accent-[#094552]"
        />
        <span>Aktif</span>
      </label>
    </div>
  </div>
);

const LimbahKayuTable: React.FC<{
  title: string;
  onTitleChange: (val: string) => void;
  rows: LimbahKayuRow[];
  onChangeRows: (next: LimbahKayuRow[]) => void;
  defaultJenis: string;
}> = ({ title, onTitleChange, rows, onChangeRows, defaultJenis }) => {
  const updateRow = (idx: number, patch: Partial<LimbahKayuRow>) =>
    onChangeRows(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));

  const addRow = () =>
    onChangeRows([
      ...rows,
      {
        id: `lk-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        tanggalPengeluaran: '',
        jenisLimbahPadat: defaultJenis,
        jumlahKg: '0',
      },
    ]);

  const removeRow = (idx: number) => onChangeRows(rows.filter((_, i) => i !== idx));

  const totalKg = rows.reduce((sum, r) => sum + parseNumericValue(r.jumlahKg), 0);

  return (
    <div className="mb-3">
      <EditableText
        value={title}
        onChange={onTitleChange}
        ariaLabel={`Subjudul ${defaultJenis}`}
        className="font-bold text-[9.5pt] text-[#0f172a] mb-1"
      />
      <div className="overflow-x-auto">
        <table className="official-table min-w-[460px] text-[9pt]">
          <thead>
            <tr>
              <th className="w-[32%]">Tanggal Pengeluaran</th>
              <th className="w-[44%]">Jenis Limbah Padat</th>
              <th className="w-[24%]">Jumlah (kg)</th>
              <th className="no-print w-7" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={row.id}>
                <td>
                  <EditableText
                    value={row.tanggalPengeluaran}
                    onChange={(v) => updateRow(idx, { tanggalPengeluaran: v })}
                    ariaLabel={`Tanggal pengeluaran ${defaultJenis} ${idx + 1}`}
                  />
                </td>
                <td>
                  <EditableText
                    value={row.jenisLimbahPadat}
                    onChange={(v) => updateRow(idx, { jenisLimbahPadat: v })}
                    ariaLabel={`Jenis limbah padat ${defaultJenis} ${idx + 1}`}
                  />
                </td>
                <td>
                  <EditableText
                    value={row.jumlahKg}
                    onChange={(v) => updateRow(idx, { jumlahKg: v })}
                    ariaLabel={`Jumlah kg ${defaultJenis} ${idx + 1}`}
                    className="text-right tabular-nums"
                  />
                </td>
                <td className="no-print text-center !align-middle !px-0.5">
                  <button
                    type="button"
                    onClick={() => removeRow(idx)}
                    aria-label={`Hapus baris ${defaultJenis} ${idx + 1}`}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
            <tr className="total-row">
              <td colSpan={2} className="text-right font-bold">
                Total {defaultJenis}
              </td>
              <td className="text-right font-bold tabular-nums">{formatIdNumber(totalKg)} kg</td>
              <td className="no-print" />
            </tr>
          </tbody>
        </table>
      </div>
      <div className="no-print mt-1 flex justify-end">
        <button
          type="button"
          onClick={addRow}
          className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded cursor-pointer"
        >
          <Plus className="w-3 h-3" />
          Tambah Baris
        </button>
      </div>
    </div>
  );
};

const BakuMutuTable: React.FC<{
  bakumutuHeader: string;
  onChangeHeader: (v: string) => void;
  rows: PemantauanBakuMutuRow[];
  onChangeRows: (next: PemantauanBakuMutuRow[]) => void;
  labelPrefix: string;
}> = ({ bakumutuHeader, onChangeHeader, rows, onChangeRows, labelPrefix }) => {
  const updateRow = (idx: number, patch: Partial<PemantauanBakuMutuRow>) =>
    onChangeRows(rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)));

  const addRow = () =>
    onChangeRows([
      ...rows,
      {
        id: `bm-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        no: String(rows.length + 1),
        parameter: '',
        bakumutu: '',
        statusMemenuhi: 'Memenuhi',
      },
    ]);

  const removeRow = (idx: number) => onChangeRows(rows.filter((_, i) => i !== idx));

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="official-table min-w-[520px] text-[9pt]">
          <thead>
            <tr>
              <th className="w-12">No</th>
              <th className="w-[34%]">Parameter</th>
              <th className="w-[34%]">
                <EditableText
                  value={bakumutuHeader}
                  onChange={onChangeHeader}
                  ariaLabel={`Header Bakumutu ${labelPrefix}`}
                  className="text-center font-bold text-white hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
                />
              </th>
              <th className="w-[22%]">Memenuhi / Tidak Memenuhi</th>
              <th className="no-print w-7" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={row.id}>
                <td>
                  <EditableText
                    value={row.no}
                    onChange={(v) => updateRow(idx, { no: v })}
                    ariaLabel={`No ${labelPrefix} ${idx + 1}`}
                    className="text-center font-semibold text-[#094552]"
                  />
                </td>
                <td>
                  <EditableText
                    value={row.parameter}
                    onChange={(v) => updateRow(idx, { parameter: v })}
                    ariaLabel={`Parameter ${labelPrefix} ${idx + 1}`}
                    multiline
                  />
                </td>
                <td>
                  <EditableText
                    value={row.bakumutu}
                    onChange={(v) => updateRow(idx, { bakumutu: v })}
                    ariaLabel={`Bakumutu ${labelPrefix} ${idx + 1}`}
                    className="text-center tabular-nums"
                  />
                </td>
                <td>
                  <EditableText
                    value={row.statusMemenuhi}
                    onChange={(v) => updateRow(idx, { statusMemenuhi: v })}
                    ariaLabel={`Status ${labelPrefix} ${idx + 1}`}
                    className={`text-center font-semibold ${
                      row.statusMemenuhi.toLowerCase().includes('tidak')
                        ? 'text-red-700'
                        : 'text-[#094552]'
                    }`}
                  />
                </td>
                <td className="no-print text-center !align-middle !px-0.5">
                  <button
                    type="button"
                    onClick={() => removeRow(idx)}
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
      </div>
      <div className="no-print mt-1 flex justify-end">
        <button
          type="button"
          onClick={addRow}
          className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded cursor-pointer"
        >
          <Plus className="w-3 h-3" />
          Tambah Parameter
        </button>
      </div>
    </div>
  );
};

export const MonitoringSubSections: React.FC<MonitoringSubSectionsProps> = ({ data, onChange }) => {
  const moveSub = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.order.length) return;
    const nextOrder = [...data.order];
    [nextOrder[idx], nextOrder[target]] = [nextOrder[target], nextOrder[idx]];

    // Auto-renumber b.1 .. b.N matching new sequence for enabled/all sub-sections
    const nextMeta = { ...data.meta };
    nextOrder.forEach((id, i) => {
      nextMeta[id] = { ...nextMeta[id], code: `b.${i + 1}.` };
    });

    onChange({ ...data, order: nextOrder, meta: nextMeta });
  };

  const updateMeta = (id: MonitoringSubId, patch: Partial<MonitoringSubMeta>) => {
    onChange({
      ...data,
      meta: {
        ...data.meta,
        [id]: { ...data.meta[id], ...patch },
      },
    });
  };

  const neracaSummary = computeNeracaB3Summary(data.neracaB3.rows);

  const renderBody = (id: MonitoringSubId) => {
    switch (id) {
      case 'limbahKayu': {
        const lk = data.limbahKayu;
        return (
          <div>
            <LimbahKayuTable
              title={lk.serbukTitle}
              onTitleChange={(serbukTitle) => onChange({ ...data, limbahKayu: { ...lk, serbukTitle } })}
              rows={lk.serbukRows}
              onChangeRows={(serbukRows) => onChange({ ...data, limbahKayu: { ...lk, serbukRows } })}
              defaultJenis="Limbah Serbuk Kayu"
            />
            <LimbahKayuTable
              title={lk.potonganTitle}
              onTitleChange={(potonganTitle) => onChange({ ...data, limbahKayu: { ...lk, potonganTitle } })}
              rows={lk.potonganRows}
              onChangeRows={(potonganRows) => onChange({ ...data, limbahKayu: { ...lk, potonganRows } })}
              defaultJenis="Limbah Potongan Kayu"
            />
            <EvidenceBlock
              title="Lokasi, Titik Koordinat & Foto Pengeluaran Limbah Kayu"
              evidence={lk.evidence}
              onChange={(evidence) => onChange({ ...data, limbahKayu: { ...lk, evidence } })}
              defaultCaption="Foto Pengeluaran Limbah Kayu"
            />
          </div>
        );
      }

      case 'sampah': {
        const sp = data.sampah;
        const updateRow = (idx: number, patch: Partial<PengelolaanSampahRow>) =>
          onChange({
            ...data,
            sampah: {
              ...sp,
              rows: sp.rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)),
            },
          });
        const addRow = () =>
          onChange({
            ...data,
            sampah: {
              ...sp,
              rows: [
                ...sp.rows,
                { id: `smp-${Date.now()}`, jenisSampah: '', tataKelola: '', ritmePengiriman: '' },
              ],
            },
          });
        const removeRow = (idx: number) =>
          onChange({
            ...data,
            sampah: { ...sp, rows: sp.rows.filter((_, i) => i !== idx) },
          });

        return (
          <div>
            <div className="overflow-x-auto">
              <table className="official-table min-w-[500px] text-[9pt]">
                <thead>
                  <tr>
                    <th className="w-[30%]">Jenis Sampah</th>
                    <th className="w-[45%]">Tata Kelola</th>
                    <th className="w-[25%]">Ritme Pengiriman</th>
                    <th className="no-print w-7" />
                  </tr>
                </thead>
                <tbody>
                  {sp.rows.map((row, idx) => (
                    <tr key={row.id}>
                      <td>
                        <EditableText value={row.jenisSampah} onChange={(v) => updateRow(idx, { jenisSampah: v })} ariaLabel={`Jenis sampah ${idx + 1}`} multiline />
                      </td>
                      <td>
                        <EditableText value={row.tataKelola} onChange={(v) => updateRow(idx, { tataKelola: v })} ariaLabel={`Tata kelola sampah ${idx + 1}`} multiline />
                      </td>
                      <td>
                        <EditableText value={row.ritmePengiriman} onChange={(v) => updateRow(idx, { ritmePengiriman: v })} ariaLabel={`Ritme pengiriman sampah ${idx + 1}`} multiline />
                      </td>
                      <td className="no-print text-center !align-middle !px-0.5">
                        <button type="button" onClick={() => removeRow(idx)} aria-label={`Hapus sampah ${idx + 1}`} className="p-1 text-slate-400 hover:text-red-600 cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="no-print mt-1 flex justify-end">
              <button
                type="button"
                onClick={addRow}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                Tambah Baris
              </button>
            </div>
            <MouBlock mou={sp.mou} onChange={(mou) => onChange({ ...data, sampah: { ...sp, mou } })} />
            <EvidenceBlock
              title="Lokasi, Titik Koordinat & Foto Pengelolaan Sampah"
              evidence={sp.evidence}
              onChange={(evidence) => onChange({ ...data, sampah: { ...sp, evidence } })}
              defaultCaption="Foto Pengelolaan Sampah"
            />
          </div>
        );
      }

      case 'udaraAmbien': {
        const ua = data.udaraAmbien;
        return (
          <div>
            <BakuMutuTable
              bakumutuHeader={ua.bakumutuHeader}
              onChangeHeader={(bakumutuHeader) => onChange({ ...data, udaraAmbien: { ...ua, bakumutuHeader } })}
              rows={ua.rows}
              onChangeRows={(rows) => onChange({ ...data, udaraAmbien: { ...ua, rows } })}
              labelPrefix="Udara Ambien"
            />
            <EvidenceBlock
              title="Lokasi, Titik Koordinat & Dokumentasi Udara Ambien"
              evidence={ua.evidence}
              onChange={(evidence) => onChange({ ...data, udaraAmbien: { ...ua, evidence } })}
              defaultCaption="Foto Pengukuran Udara Ambien"
            />
          </div>
        );
      }

      case 'udaraKerja': {
        const uk = data.udaraKerja;
        return (
          <div>
            <BakuMutuTable
              bakumutuHeader={uk.bakumutuHeader}
              onChangeHeader={(bakumutuHeader) => onChange({ ...data, udaraKerja: { ...uk, bakumutuHeader } })}
              rows={uk.rows}
              onChangeRows={(rows) => onChange({ ...data, udaraKerja: { ...uk, rows } })}
              labelPrefix="Udara Lingkungan Kerja"
            />
            <EvidenceBlock
              title="Lokasi, Titik Koordinat & Foto Udara Lingkungan Kerja"
              evidence={uk.evidence}
              onChange={(evidence) => onChange({ ...data, udaraKerja: { ...uk, evidence } })}
              defaultCaption="Foto Pemantauan Udara Lingkungan Kerja"
            />
          </div>
        );
      }

      case 'airLimbah': {
        const al = data.airLimbah;
        return (
          <div>
            <BakuMutuTable
              bakumutuHeader={al.bakumutuHeader}
              onChangeHeader={(bakumutuHeader) => onChange({ ...data, airLimbah: { ...al, bakumutuHeader } })}
              rows={al.rows}
              onChangeRows={(rows) => onChange({ ...data, airLimbah: { ...al, rows } })}
              labelPrefix="Air Limbah"
            />
            <EvidenceBlock
              title="Lokasi, Titik Koordinat & Foto Pemantauan Air Limbah"
              evidence={al.evidence}
              onChange={(evidence) => onChange({ ...data, airLimbah: { ...al, evidence } })}
              defaultCaption="Foto Pemantauan Air Limbah"
            />
          </div>
        );
      }

      case 'neracaB3': {
        const nb = data.neracaB3;
        const updateRow = (idx: number, patch: Partial<NeracaB3Row>) =>
          onChange({
            ...data,
            neracaB3: {
              ...nb,
              rows: nb.rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)),
            },
          });
        const addRow = () =>
          onChange({
            ...data,
            neracaB3: {
              ...nb,
              rows: [
                ...nb.rows,
                {
                  id: `nb3-${Date.now()}`,
                  no: String(nb.rows.length + 1),
                  jenisLimbahB3: '',
                  kodeLimbah: '',
                  sumber: '',
                  saldoAwalKg: '0',
                  dihasilkanKg: '0',
                  diserahkanKg: '0',
                  sisaTpsKg: '0',
                  pihakKetiga: 'Pihak Ke-3 Pengelola B3 Berizin',
                },
              ],
            },
          });
        const removeRow = (idx: number) =>
          onChange({
            ...data,
            neracaB3: { ...nb, rows: nb.rows.filter((_, i) => i !== idx) },
          });

        return (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-[9pt]">
              <span className="font-semibold text-slate-600">Periode Neraca :</span>
              <EditableText
                value={nb.periode}
                onChange={(periode) => onChange({ ...data, neracaB3: { ...nb, periode } })}
                ariaLabel="Periode Neraca B3"
                className="!w-auto font-bold text-[#094552]"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="official-table min-w-[680px] text-[8.5pt]">
                <thead>
                  <tr>
                    <th className="w-8">No</th>
                    <th className="w-[22%]">Jenis Limbah B3</th>
                    <th className="w-[10%]">Kode</th>
                    <th className="w-[18%]">Sumber</th>
                    <th className="w-[9%]">Saldo Awal (kg)</th>
                    <th className="w-[9%]">Dihasilkan (kg)</th>
                    <th className="w-[11%]">Diserahkan Pihak Ke-3 (kg)</th>
                    <th className="w-[9%]">Sisa TPS B3 (kg)</th>
                    <th className="w-[8%]">% Terkelola</th>
                    <th className="no-print w-7" />
                  </tr>
                </thead>
                <tbody>
                  {nb.rows.map((row, idx) => {
                    const comp = neracaSummary.rows[idx];
                    return (
                      <tr key={row.id}>
                        <td>
                          <EditableText value={row.no} onChange={(v) => updateRow(idx, { no: v })} ariaLabel={`No Neraca B3 ${idx + 1}`} className="text-center font-semibold text-[#094552]" />
                        </td>
                        <td>
                          <EditableText value={row.jenisLimbahB3} onChange={(v) => updateRow(idx, { jenisLimbahB3: v })} ariaLabel={`Jenis Limbah B3 ${idx + 1}`} multiline className="font-medium" />
                        </td>
                        <td>
                          <EditableText value={row.kodeLimbah} onChange={(v) => updateRow(idx, { kodeLimbah: v })} ariaLabel={`Kode Limbah B3 ${idx + 1}`} className="text-center font-semibold" />
                        </td>
                        <td>
                          <EditableText value={row.sumber} onChange={(v) => updateRow(idx, { sumber: v })} ariaLabel={`Sumber B3 ${idx + 1}`} multiline />
                        </td>
                        <td>
                          <EditableText value={row.saldoAwalKg} onChange={(v) => updateRow(idx, { saldoAwalKg: v })} ariaLabel={`Saldo Awal B3 ${idx + 1}`} className="text-right tabular-nums" />
                        </td>
                        <td>
                          <EditableText value={row.dihasilkanKg} onChange={(v) => updateRow(idx, { dihasilkanKg: v })} ariaLabel={`Dihasilkan B3 ${idx + 1}`} className="text-right tabular-nums" />
                        </td>
                        <td>
                          <EditableText value={row.diserahkanKg} onChange={(v) => updateRow(idx, { diserahkanKg: v })} ariaLabel={`Diserahkan B3 ${idx + 1}`} className="text-right tabular-nums" />
                        </td>
                        <td>
                          <EditableText value={row.sisaTpsKg} onChange={(v) => updateRow(idx, { sisaTpsKg: v })} ariaLabel={`Sisa TPS B3 ${idx + 1}`} className="text-right tabular-nums" />
                        </td>
                        <td className="text-center font-semibold text-[#094552] tabular-nums">
                          {comp ? `${comp.pctTerkelola}%` : '0%'}
                        </td>
                        <td className="no-print text-center !align-middle !px-0.5">
                          <button type="button" onClick={() => removeRow(idx)} aria-label={`Hapus baris B3 ${idx + 1}`} className="p-1 text-slate-400 hover:text-red-600 cursor-pointer">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="total-row">
                    <td colSpan={4} className="text-right font-bold">Total Neraca B3</td>
                    <td className="text-right font-bold tabular-nums">{formatIdNumber(neracaSummary.totalSaldoAwal)}</td>
                    <td className="text-right font-bold tabular-nums">{formatIdNumber(neracaSummary.totalDihasilkan)}</td>
                    <td className="text-right font-bold tabular-nums">{formatIdNumber(neracaSummary.totalDiserahkan)}</td>
                    <td className="text-right font-bold tabular-nums">{formatIdNumber(neracaSummary.totalSisa)}</td>
                    <td className="text-center font-bold tabular-nums">{neracaSummary.totalPctTerkelola}%</td>
                    <td className="no-print" />
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="no-print flex justify-end">
              <button
                type="button"
                onClick={addRow}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                Tambah Jenis Limbah B3
              </button>
            </div>

            <NeracaB3ChartSvg rows={nb.rows} periode={nb.periode} />

            <EditableText
              value={nb.catatan}
              onChange={(catatan) => onChange({ ...data, neracaB3: { ...nb, catatan } })}
              ariaLabel="Catatan Neraca B3"
              multiline
              className="text-[8.5pt] text-slate-700 text-justify"
            />
          </div>
        );
      }

      case 'tpsB3': {
        const tps = data.tpsB3;
        const updateRow = (idx: number, patch: Partial<PemantauanTpsB3Row>) =>
          onChange({
            ...data,
            tpsB3: {
              ...tps,
              rows: tps.rows.map((r, i) => (i === idx ? { ...r, ...patch } : r)),
            },
          });
        const addRow = () =>
          onChange({
            ...data,
            tpsB3: {
              ...tps,
              rows: [
                ...tps.rows,
                {
                  id: `tps-${Date.now()}`,
                  no: String(tps.rows.length + 1),
                  namaLimbahB3: '',
                  sumber: '',
                  jumlahAktual: '0 kg',
                  masaSimpan: 'Maks. 90 / 180 hari',
                  tanggalPengangkutan: '-',
                },
              ],
            },
          });
        const removeRow = (idx: number) =>
          onChange({
            ...data,
            tpsB3: { ...tps, rows: tps.rows.filter((_, i) => i !== idx) },
          });

        return (
          <div>
            <div className="overflow-x-auto">
              <table className="official-table min-w-[580px] text-[8.5pt]">
                <thead>
                  <tr>
                    <th className="w-10">No</th>
                    <th className="w-[24%]">Nama Limbah B3</th>
                    <th className="w-[24%]">Sumber</th>
                    <th className="w-[14%]">Jumlah Aktual</th>
                    <th className="w-[15%]">Masa Simpan</th>
                    <th className="w-[18%]">Tanggal Pengangkutan</th>
                    <th className="no-print w-7" />
                  </tr>
                </thead>
                <tbody>
                  {tps.rows.map((row, idx) => (
                    <tr key={row.id}>
                      <td>
                        <EditableText value={row.no} onChange={(v) => updateRow(idx, { no: v })} ariaLabel={`No TPS B3 ${idx + 1}`} className="text-center font-semibold text-[#094552]" />
                      </td>
                      <td>
                        <EditableText value={row.namaLimbahB3} onChange={(v) => updateRow(idx, { namaLimbahB3: v })} ariaLabel={`Nama Limbah B3 ${idx + 1}`} multiline className="font-medium" />
                      </td>
                      <td>
                        <EditableText value={row.sumber} onChange={(v) => updateRow(idx, { sumber: v })} ariaLabel={`Sumber Limbah B3 ${idx + 1}`} multiline />
                      </td>
                      <td>
                        <EditableText value={row.jumlahAktual} onChange={(v) => updateRow(idx, { jumlahAktual: v })} ariaLabel={`Jumlah Aktual TPS B3 ${idx + 1}`} className="text-center tabular-nums" />
                      </td>
                      <td>
                        <EditableText value={row.masaSimpan} onChange={(v) => updateRow(idx, { masaSimpan: v })} ariaLabel={`Masa Simpan TPS B3 ${idx + 1}`} className="text-center" />
                      </td>
                      <td>
                        <EditableText value={row.tanggalPengangkutan} onChange={(v) => updateRow(idx, { tanggalPengangkutan: v })} ariaLabel={`Tanggal Pengangkutan TPS B3 ${idx + 1}`} className="text-center" />
                      </td>
                      <td className="no-print text-center !align-middle !px-0.5">
                        <button type="button" onClick={() => removeRow(idx)} aria-label={`Hapus TPS B3 ${idx + 1}`} className="p-1 text-slate-400 hover:text-red-600 cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="no-print mt-1 flex justify-end">
              <button
                type="button"
                onClick={addRow}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                Tambah Baris
              </button>
            </div>
            <EvidenceBlock
              title="Lokasi, Titik Koordinat & Foto Pemantauan TPS B3"
              evidence={tps.evidence}
              onChange={(evidence) => onChange({ ...data, tpsB3: { ...tps, evidence } })}
              defaultCaption="Foto Pemantauan TPS B3"
            />
          </div>
        );
      }
    }
  };

  return (
    <div className="space-y-6">
      {data.order.map((id, idx) => {
        const meta = data.meta[id];
        return (
          <div key={id} id={`sub-${id}`} className="scroll-mt-20">
            <SubSectionHeaderBar
              meta={meta}
              index={idx}
              total={data.order.length}
              onMove={(dir) => moveSub(idx, dir)}
              onUpdateMeta={(patch) => updateMeta(id, patch)}
            />
            {meta.enabled ? (
              renderBody(id)
            ) : (
              <div className="no-print text-xs text-slate-400 italic py-2">Disembunyikan dari laporan akhir.</div>
            )}
          </div>
        );
      })}
    </div>
  );
};
