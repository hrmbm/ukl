import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { FlowchartGroup, NeracaAirData } from '../types/uklUpl';
import { EditableText } from './EditableText';

interface FlowchartEditorProps {
  flowcharts: FlowchartGroup[];
  onChange: (next: FlowchartGroup[]) => void;
}

export const FlowchartEditor: React.FC<FlowchartEditorProps> = ({ flowcharts, onChange }) => {
  const updateGroup = (idx: number, patch: Partial<FlowchartGroup>) => {
    onChange(flowcharts.map((fc, i) => (i === idx ? { ...fc, ...patch } : fc)));
  };

  const updateStep = (gIdx: number, sIdx: number, key: 'stepName' | 'impactNote', val: string) => {
    const group = flowcharts[gIdx];
    const nextSteps = group.steps.map((s, i) => (i === sIdx ? { ...s, [key]: val } : s));
    updateGroup(gIdx, { steps: nextSteps });
  };

  const addStep = (gIdx: number) => {
    const group = flowcharts[gIdx];
    const newId = `step-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    updateGroup(gIdx, { steps: [...group.steps, { id: newId, stepName: 'Tahap Baru', impactNote: '' }] });
  };

  const removeStep = (gIdx: number, sIdx: number) => {
    const group = flowcharts[gIdx];
    updateGroup(gIdx, { steps: group.steps.filter((_, i) => i !== sIdx) });
  };

  return (
    <div className="space-y-5 my-2.5">
      {flowcharts.map((fc, gIdx) => (
        <div key={fc.id} className="border border-[#cbd5e1] rounded-md bg-white overflow-hidden">
          <div className="bg-[#f8fafc] border-b border-[#cbd5e1] px-4 py-2 flex items-center justify-between gap-3">
            <EditableText
              value={fc.title}
              onChange={(v) => updateGroup(gIdx, { title: v })}
              ariaLabel={`Judul Flowchart ${gIdx + 1}`}
              className="font-bold text-[10pt] text-[#094552] !w-auto"
            />
            <label className="no-print inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer select-none whitespace-nowrap">
              <input
                type="checkbox"
                checked={fc.enabled}
                onChange={(e) => updateGroup(gIdx, { enabled: e.target.checked })}
                className="rounded border-slate-400 accent-[#094552]"
              />
              Tampilkan di Laporan
            </label>
          </div>

          {fc.enabled ? (
            <div className="p-4 overflow-x-auto">
              <div className="min-w-[490px]">
                {fc.steps.map((step, sIdx) => (
                  <React.Fragment key={step.id}>
                    <div className="flex items-center gap-0">
                      <div className="w-[232px] shrink-0 border border-[#094552] border-t-[3px] border-t-[#094552] bg-white rounded-[4px] px-2.5 py-1.5 shadow-[0_1px_2px_rgba(9,69,82,0.06)]">
                        <EditableText
                          value={step.stepName}
                          onChange={(v) => updateStep(gIdx, sIdx, 'stepName', v)}
                          ariaLabel={`${fc.title} tahap ${sIdx + 1}`}
                          className="text-center font-semibold text-[9pt] text-[#0f172a]"
                        />
                      </div>

                      <svg
                        width="44"
                        height="16"
                        viewBox="0 0 44 16"
                        className="shrink-0 text-slate-500"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="8"
                          x2="37"
                          y2="8"
                          stroke="#64748b"
                          strokeWidth="1.4"
                          strokeDasharray="3 2.5"
                        />
                        <polygon points="36,4.5 44,8 36,11.5" fill="#64748b" />
                      </svg>

                      <div className="w-[200px] shrink-0 border border-[#94a3b8] bg-[#f8fafc] rounded-[4px] px-2.5 py-1.5">
                        <EditableText
                          value={step.impactNote ?? ''}
                          onChange={(v) => updateStep(gIdx, sIdx, 'impactNote', v)}
                          ariaLabel={`${fc.title} dampak ${sIdx + 1}`}
                          placeholder="—"
                          className="text-center text-[8.5pt] text-slate-700"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => removeStep(gIdx, sIdx)}
                        aria-label={`Hapus tahap ${step.stepName}`}
                        className="no-print ml-1.5 p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {sIdx < fc.steps.length - 1 && (
                      <div className="w-[232px] flex justify-center">
                        <svg width="16" height="20" viewBox="0 0 16 20" aria-hidden="true">
                          <line x1="8" y1="0" x2="8" y2="13" stroke="#094552" strokeWidth="1.6" />
                          <polygon points="4.5,12 11.5,12 8,19" fill="#094552" />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="no-print pt-3">
                <button
                  type="button"
                  onClick={() => addStep(gIdx)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#094552] bg-[#f4fafc] hover:bg-[#e6f0f2] border border-[#094552]/30 rounded transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Tahapan
                </button>
              </div>
            </div>
          ) : (
            <div className="px-4 py-3 text-xs text-slate-500 italic">Disembunyikan dari hasil laporan akhir.</div>
          )}
        </div>
      ))}
    </div>
  );
};

interface NeracaAirEditorProps {
  data: NeracaAirData;
  onChange: (next: NeracaAirData) => void;
}

export const NeracaAirEditor: React.FC<NeracaAirEditorProps> = ({ data, onChange }) => {
  const upd = (key: keyof NeracaAirData, val: string) => onChange({ ...data, [key]: val });

  return (
    <div className="my-3 border border-[#cbd5e1] rounded-md bg-white p-3 overflow-x-auto">
      <div className="relative w-[620px] h-[316px] mx-auto text-[8pt]">
        <svg
          viewBox="0 0 620 316"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <marker id="na-arrow-teal" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <polygon points="0,0.5 7,3.5 0,6.5" fill="#094552" />
            </marker>
            <marker id="na-arrow-slate" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <polygon points="0,0.5 7,3.5 0,6.5" fill="#475569" />
            </marker>
          </defs>

          {/* Sumur Dalam -> Proses Produksi, Domestik, Taman */}
          <path d="M 122 157 L 140 157" stroke="#094552" strokeWidth="1.6" fill="none" />
          <path d="M 140 52 L 140 276" stroke="#094552" strokeWidth="1.6" fill="none" />
          <path d="M 140 52 L 159 52" stroke="#094552" strokeWidth="1.6" fill="none" markerEnd="url(#na-arrow-teal)" />
          <path d="M 140 157 L 159 157" stroke="#094552" strokeWidth="1.6" fill="none" markerEnd="url(#na-arrow-teal)" />
          <path d="M 140 276 L 159 276" stroke="#094552" strokeWidth="1.6" fill="none" markerEnd="url(#na-arrow-teal)" />

          {/* Proses Produksi -> Menguap & Limbah Cair */}
          <path d="M 288 52 L 306 52" stroke="#475569" strokeWidth="1.4" fill="none" />
          <path d="M 306 27 L 306 79" stroke="#475569" strokeWidth="1.4" fill="none" />
          <path d="M 306 27 L 325 27" stroke="#475569" strokeWidth="1.4" fill="none" markerEnd="url(#na-arrow-slate)" />
          <path d="M 306 79 L 325 79" stroke="#475569" strokeWidth="1.4" fill="none" markerEnd="url(#na-arrow-slate)" />

          {/* Domestik -> Konsumsi & Sanitasi */}
          <path d="M 288 157 L 306 157" stroke="#475569" strokeWidth="1.4" fill="none" />
          <path d="M 306 131 L 306 189" stroke="#475569" strokeWidth="1.4" fill="none" />
          <path d="M 306 131 L 325 131" stroke="#475569" strokeWidth="1.4" fill="none" markerEnd="url(#na-arrow-slate)" />
          <path d="M 306 189 L 325 189" stroke="#475569" strokeWidth="1.4" fill="none" markerEnd="url(#na-arrow-slate)" />

          {/* Sanitasi -> Septictank & Saluran Umum */}
          <path d="M 452 189 L 491 189" stroke="#475569" strokeWidth="1.4" fill="none" markerEnd="url(#na-arrow-slate)" />
          <path d="M 555 212 L 555 248" stroke="#475569" strokeWidth="1.4" fill="none" markerEnd="url(#na-arrow-slate)" />
          <path d="M 390 212 L 390 276 L 491 276" stroke="#475569" strokeWidth="1.4" fill="none" markerEnd="url(#na-arrow-slate)" />
        </svg>

        {/* Source Node: Sumur Dalam */}
        <div
          style={{ left: 4, top: 130, width: 118, height: 54 }}
          className="absolute bg-[#094552] text-white border border-[#094552] rounded-[4px] px-1.5 py-1 flex flex-col justify-center shadow-xs"
        >
          <EditableText
            value={data.sumurDalamLabel}
            onChange={(v) => upd('sumurDalamLabel', v)}
            ariaLabel="Label Sumur Dalam"
            className="text-center font-bold text-white leading-tight hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
          />
          <EditableText
            value={data.sumurDalamValue}
            onChange={(v) => upd('sumurDalamValue', v)}
            ariaLabel="Debit Sumur Dalam"
            className="text-center tabular-nums text-white/90 text-[7.5pt] leading-tight hover:!bg-white/10 focus:!bg-white/15 focus:!ring-white/40"
          />
        </div>

        {/* Col 2: Proses Produksi, Domestik, Taman */}
        <div
          style={{ left: 162, top: 25, width: 126, height: 54 }}
          className="absolute bg-white border border-[#094552] border-t-[3px] border-t-[#094552] rounded-[4px] px-1.5 py-1 flex flex-col justify-center"
        >
          <EditableText value={data.prosesProduksiLabel} onChange={(v) => upd('prosesProduksiLabel', v)} ariaLabel="Label Proses Produksi" className="text-center font-bold text-[#094552] leading-tight" />
          <EditableText value={data.prosesProduksiValue} onChange={(v) => upd('prosesProduksiValue', v)} ariaLabel="Debit Proses Produksi" className="text-center tabular-nums text-[7.5pt] leading-tight" />
        </div>

        <div
          style={{ left: 162, top: 130, width: 126, height: 54 }}
          className="absolute bg-white border border-[#094552] border-t-[3px] border-t-[#094552] rounded-[4px] px-1.5 py-1 flex flex-col justify-center"
        >
          <EditableText value={data.domestikLabel} onChange={(v) => upd('domestikLabel', v)} ariaLabel="Label Domestik" className="text-center font-bold text-[#094552] leading-tight" />
          <EditableText value={data.domestikValue} onChange={(v) => upd('domestikValue', v)} ariaLabel="Debit Domestik" className="text-center tabular-nums text-[7.5pt] leading-tight" />
        </div>

        <div
          style={{ left: 162, top: 249, width: 126, height: 54 }}
          className="absolute bg-white border border-[#094552] border-t-[3px] border-t-[#094552] rounded-[4px] px-1.5 py-1 flex flex-col justify-center"
        >
          <EditableText value={data.tamanLabel} onChange={(v) => upd('tamanLabel', v)} ariaLabel="Label Taman" className="text-center font-bold text-[#094552] leading-tight" />
          <EditableText value={data.tamanValue} onChange={(v) => upd('tamanValue', v)} ariaLabel="Debit Taman" className="text-center tabular-nums text-[7.5pt] leading-tight" />
        </div>

        {/* Col 3: Menguap, Limbah Cair, Konsumsi, Sanitasi */}
        <div
          style={{ left: 328, top: 4, width: 124, height: 46 }}
          className="absolute bg-[#f8fafc] border border-[#94a3b8] rounded-[4px] px-1.5 py-0.5 flex flex-col justify-center"
        >
          <EditableText value={data.menguapLabel} onChange={(v) => upd('menguapLabel', v)} ariaLabel="Label Menguap" className="text-center font-semibold text-slate-800 leading-tight" />
          <EditableText value={data.menguapValue} onChange={(v) => upd('menguapValue', v)} ariaLabel="Debit Menguap" className="text-center tabular-nums text-[7.5pt] text-slate-600 leading-tight" />
        </div>

        <div
          style={{ left: 328, top: 56, width: 124, height: 46 }}
          className="absolute bg-[#f8fafc] border border-[#94a3b8] rounded-[4px] px-1.5 py-0.5 flex flex-col justify-center"
        >
          <EditableText value={data.limbahCairLabel} onChange={(v) => upd('limbahCairLabel', v)} ariaLabel="Label Limbah Cair" className="text-center font-semibold text-slate-800 leading-tight" />
          <EditableText value={data.limbahCairValue} onChange={(v) => upd('limbahCairValue', v)} ariaLabel="Debit Limbah Cair" className="text-center tabular-nums text-[7.5pt] text-slate-600 leading-tight" />
        </div>

        <div
          style={{ left: 328, top: 108, width: 124, height: 46 }}
          className="absolute bg-[#f8fafc] border border-[#94a3b8] rounded-[4px] px-1.5 py-0.5 flex flex-col justify-center"
        >
          <EditableText value={data.konsumsiLabel} onChange={(v) => upd('konsumsiLabel', v)} ariaLabel="Label Konsumsi" className="text-center font-semibold text-slate-800 leading-tight" />
          <EditableText value={data.konsumsiValue} onChange={(v) => upd('konsumsiValue', v)} ariaLabel="Debit Konsumsi" className="text-center tabular-nums text-[7.5pt] text-slate-600 leading-tight" />
        </div>

        <div
          style={{ left: 328, top: 166, width: 124, height: 46 }}
          className="absolute bg-[#f8fafc] border border-[#94a3b8] rounded-[4px] px-1.5 py-0.5 flex flex-col justify-center"
        >
          <EditableText value={data.sanitasiLabel} onChange={(v) => upd('sanitasiLabel', v)} ariaLabel="Label Sanitasi" className="text-center font-semibold text-slate-800 leading-tight" />
          <EditableText value={data.sanitasiValue} onChange={(v) => upd('sanitasiValue', v)} ariaLabel="Debit Sanitasi" className="text-center tabular-nums text-[7.5pt] text-slate-600 leading-tight" />
        </div>

        {/* Col 4: Septictank & Saluran Umum + Bypass Rate */}
        <div
          style={{ left: 494, top: 166, width: 122, height: 46 }}
          className="absolute bg-[#f8fafc] border border-[#64748b] rounded-[4px] px-1.5 py-0.5 flex flex-col justify-center"
        >
          <EditableText value={data.septictankLabel} onChange={(v) => upd('septictankLabel', v)} ariaLabel="Label Septictank" className="text-center font-semibold text-slate-800 leading-tight" />
          <EditableText value={data.septictankValue} onChange={(v) => upd('septictankValue', v)} ariaLabel="Debit Septictank" className="text-center tabular-nums text-[7.5pt] text-slate-600 leading-tight" />
        </div>

        <div
          style={{ left: 402, top: 265, width: 78 }}
          className="absolute bg-white border border-[#cbd5e1] rounded-[3px] px-1 py-0.5"
        >
          <EditableText
            value={data.saluranLainValue}
            onChange={(v) => upd('saluranLainValue', v)}
            ariaLabel="Debit Saluran Umum"
            className="text-center tabular-nums text-[7pt] text-slate-700 leading-tight"
          />
        </div>

        <div
          style={{ left: 494, top: 251, width: 122, height: 50 }}
          className="absolute bg-[#e6f0f2] border border-[#094552] rounded-[4px] px-1.5 py-1 flex items-center justify-center"
        >
          <EditableText
            value={data.saluranUmumLabel}
            onChange={(v) => upd('saluranUmumLabel', v)}
            ariaLabel="Label Saluran Umum"
            className="text-center font-bold text-[#094552] leading-tight"
          />
        </div>
      </div>
    </div>
  );
};

export function parseNumericValue(raw: string): number {
  const cleaned = raw.replace(/\./g, '').replace(',', '.').replace(/[^0-9.-]/g, '');
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) ? num : 0;
}

export function formatIdNumber(val: number): string {
  return val.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

export interface NeracaB3Computed {
  rows: Array<{
    id: string;
    label: string;
    kode: string;
    saldoAwal: number;
    dihasilkan: number;
    diserahkan: number;
    sisa: number;
    pctTerkelola: number;
  }>;
  totalSaldoAwal: number;
  totalDihasilkan: number;
  totalDiserahkan: number;
  totalSisa: number;
  totalPctTerkelola: number;
}

export function computeNeracaB3Summary(rows: import('../types/uklUpl').NeracaB3Row[]): NeracaB3Computed {
  const mapped = rows.map((r) => {
    const saldoAwal = parseNumericValue(r.saldoAwalKg);
    const dihasilkan = parseNumericValue(r.dihasilkanKg);
    const diserahkan = parseNumericValue(r.diserahkanKg);
    const totalMasuk = saldoAwal + dihasilkan;
    const sisaRaw = parseNumericValue(r.sisaTpsKg);
    const sisa = r.sisaTpsKg.trim() !== '' ? sisaRaw : Math.max(0, totalMasuk - diserahkan);
    const pctTerkelola = totalMasuk > 0 ? Math.min(100, Math.round((diserahkan / totalMasuk) * 1000) / 10) : 0;
    return {
      id: r.id,
      label: r.jenisLimbahB3,
      kode: r.kodeLimbah,
      saldoAwal,
      dihasilkan,
      diserahkan,
      sisa,
      pctTerkelola,
    };
  });

  const totalSaldoAwal = mapped.reduce((s, r) => s + r.saldoAwal, 0);
  const totalDihasilkan = mapped.reduce((s, r) => s + r.dihasilkan, 0);
  const totalDiserahkan = mapped.reduce((s, r) => s + r.diserahkan, 0);
  const totalSisa = mapped.reduce((s, r) => s + r.sisa, 0);
  const grandTotal = totalSaldoAwal + totalDihasilkan;
  const totalPctTerkelola = grandTotal > 0 ? Math.min(100, Math.round((totalDiserahkan / grandTotal) * 1000) / 10) : 0;

  return {
    rows: mapped,
    totalSaldoAwal,
    totalDihasilkan,
    totalDiserahkan,
    totalSisa,
    totalPctTerkelola,
  };
}

export const NeracaB3ChartSvg: React.FC<{
  rows: import('../types/uklUpl').NeracaB3Row[];
  periode: string;
}> = ({ rows, periode }) => {
  const summary = computeNeracaB3Summary(rows);
  const maxVal = Math.max(
    1,
    ...summary.rows.map((r) => Math.max(r.saldoAwal + r.dihasilkan, r.diserahkan + r.sisa)),
  );
  const barAreaW = 240;
  const rowH = 38;
  const startY = 58;
  const height = startY + summary.rows.length * rowH + 34;

  return (
    <div className="my-2.5 border border-[#cbd5e1] rounded-md bg-white overflow-hidden">
      <div className="bg-[#f8fafc] border-b border-[#cbd5e1] px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[9.5pt] font-bold text-[#094552]">
          Grafik Neraca Pengelolaan Limbah B3 — {periode}
        </span>
        <span className="text-[8pt] font-semibold text-[#094552] tabular-nums">
          Total Dihasilkan: {formatIdNumber(summary.totalDihasilkan)} kg · Diserahkan Pihak Ke-3: {formatIdNumber(summary.totalDiserahkan)} kg ({summary.totalPctTerkelola}%)
        </span>
      </div>
      <div className="p-3 overflow-x-auto">
        <svg viewBox={`0 0 600 ${height}`} width="600" className="max-w-full h-auto block mx-auto">
          <rect x="16" y="10" width="12" height="10" rx="2" fill="#094552" />
          <text x="34" y="19" fontSize="9.5" fontFamily="Arial, sans-serif" fill="#0f172a">
            Diserahkan Pihak Ke-3 (kg)
          </text>
          <rect x="195" y="10" width="12" height="10" rx="2" fill="#C2591B" />
          <text x="213" y="19" fontSize="9.5" fontFamily="Arial, sans-serif" fill="#0f172a">
            Sisa Tersimpan di TPS B3 (kg)
          </text>
          <rect x="390" y="10" width="12" height="10" rx="2" fill="#cbd5e1" />
          <text x="408" y="19" fontSize="9.5" fontFamily="Arial, sans-serif" fill="#334155">
            Total Timbulan (Saldo + Masuk)
          </text>

          <line x1="16" y1="34" x2="584" y2="34" stroke="#e2e8f0" strokeWidth="1" />

          {summary.rows.map((item, idx) => {
            const y = startY + idx * rowH;
            const totalIn = item.saldoAwal + item.dihasilkan;
            const trackW = Math.max(2, (totalIn / maxVal) * barAreaW);
            const disW = (item.diserahkan / maxVal) * barAreaW;
            const sisaW = (item.sisa / maxVal) * barAreaW;
            const shortName = item.label.length > 26 ? `${item.label.slice(0, 25)}…` : item.label;

            return (
              <g key={item.id}>
                <text x="16" y={y + 8} fontSize="9.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#0f172a">
                  {shortName}
                </text>
                <text x="16" y={y + 20} fontSize="8" fontFamily="Arial, sans-serif" fill="#64748b">
                  Kode: {item.kode}
                </text>

                <rect x="200" y={y - 2} width={barAreaW} height="18" rx="3" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1" />
                {totalIn > 0 && (
                  <rect x="200" y={y - 2} width={trackW} height="18" rx="3" fill="#e2e8f0" />
                )}
                {disW > 0 && (
                  <rect x="200" y={y - 2} width={disW} height="18" rx="3" fill="#094552" />
                )}
                {sisaW > 0 && (
                  <rect x={200 + disW} y={y - 2} width={sisaW} height="18" rx="2" fill="#C2591B" />
                )}

                <text x="452" y={y + 10} fontSize="8.5" fontWeight="600" fontFamily="Arial, sans-serif" fill="#094552">
                  {formatIdNumber(item.diserahkan)} / {formatIdNumber(totalIn)} kg ({item.pctTerkelola}%)
                </text>
              </g>
            );
          })}

          <text x="16" y={height - 10} fontSize="8" fontFamily="Arial, sans-serif" fill="#64748b">
            Saldo Awal: {formatIdNumber(summary.totalSaldoAwal)} kg | Dihasilkan: {formatIdNumber(summary.totalDihasilkan)} kg | Sisa di TPS B3: {formatIdNumber(summary.totalSisa)} kg
          </text>
        </svg>
      </div>
    </div>
  );
};
