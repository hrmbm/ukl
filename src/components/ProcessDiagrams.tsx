import React from 'react';
import { ArrowDown, ArrowRight, Plus, Trash2 } from 'lucide-react';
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
    <div className="space-y-6 my-2">
      {flowcharts.map((fc, gIdx) => (
        <div key={fc.id} className="border border-slate-200 rounded p-3 bg-slate-50/40">
          <div className="flex items-center justify-between gap-3 mb-3">
            <EditableText
              value={fc.title}
              onChange={(v) => updateGroup(gIdx, { title: v })}
              ariaLabel={`Judul Flowchart ${gIdx + 1}`}
              className="font-bold text-[10pt] !w-auto"
            />
            <label className="no-print inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer select-none whitespace-nowrap">
              <input
                type="checkbox"
                checked={fc.enabled}
                onChange={(e) => updateGroup(gIdx, { enabled: e.target.checked })}
                className="rounded border-slate-400"
              />
              Tampilkan di Laporan
            </label>
          </div>

          {fc.enabled ? (
            <div className="space-y-1.5">
              {fc.steps.map((step, sIdx) => (
                <React.Fragment key={step.id}>
                  <div className="flex items-center gap-2">
                    <div className="w-[210px] shrink-0 border border-slate-800 bg-white rounded px-2 py-1">
                      <EditableText
                        value={step.stepName}
                        onChange={(v) => updateStep(gIdx, sIdx, 'stepName', v)}
                        ariaLabel={`${fc.title} tahap ${sIdx + 1}`}
                        className="text-center font-semibold text-[9pt]"
                      />
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-700 shrink-0" aria-hidden="true" />
                    <div className="w-[190px] shrink-0 border border-slate-700 bg-slate-50 rounded-full px-3 py-1">
                      <EditableText
                        value={step.impactNote ?? ''}
                        onChange={(v) => updateStep(gIdx, sIdx, 'impactNote', v)}
                        ariaLabel={`${fc.title} dampak ${sIdx + 1}`}
                        placeholder="—"
                        className="text-center text-[8.5pt]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeStep(gIdx, sIdx)}
                      aria-label={`Hapus tahap ${step.stepName}`}
                      className="no-print p-1 text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {sIdx < fc.steps.length - 1 && (
                    <div className="w-[210px] flex justify-center py-0.5">
                      <ArrowDown className="w-3.5 h-3.5 text-slate-700" aria-hidden="true" />
                    </div>
                  )}
                </React.Fragment>
              ))}
              <div className="no-print pt-2">
                <button
                  type="button"
                  onClick={() => addStep(gIdx)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Tahapan
                </button>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-500 italic">Disembunyikan dari hasil laporan akhir.</div>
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
    <div className="my-3 p-3 border border-slate-300 rounded bg-slate-50/40 overflow-x-auto">
      <div className="min-w-[600px] grid grid-cols-[140px_28px_150px_28px_150px_130px] items-center gap-y-3 text-[8.5pt]">
        {/* Row 1: Proses Produksi -> Menguap & Limbah Cair */}
        <div />
        <div />
        <div className="border border-slate-800 bg-white p-1.5 rounded text-center">
          <EditableText value={data.prosesProduksiLabel} onChange={(v) => upd('prosesProduksiLabel', v)} ariaLabel="Label Proses Produksi" className="text-center font-bold" />
          <EditableText value={data.prosesProduksiValue} onChange={(v) => upd('prosesProduksiValue', v)} ariaLabel="Debit Proses Produksi" className="text-center tabular-nums" />
        </div>
        <div className="flex justify-center"><ArrowRight className="w-4 h-4 text-slate-700" /></div>
        <div className="space-y-1.5">
          <div className="border border-slate-700 bg-white px-2 py-1 rounded-full text-center">
            <EditableText value={data.menguapLabel} onChange={(v) => upd('menguapLabel', v)} ariaLabel="Label Menguap" className="text-center font-semibold" />
            <EditableText value={data.menguapValue} onChange={(v) => upd('menguapValue', v)} ariaLabel="Debit Menguap" className="text-center tabular-nums" />
          </div>
          <div className="border border-slate-700 bg-white px-2 py-1 rounded-full text-center">
            <EditableText value={data.limbahCairLabel} onChange={(v) => upd('limbahCairLabel', v)} ariaLabel="Label Limbah Cair" className="text-center font-semibold" />
            <EditableText value={data.limbahCairValue} onChange={(v) => upd('limbahCairValue', v)} ariaLabel="Debit Limbah Cair" className="text-center tabular-nums" />
          </div>
        </div>
        <div />

        {/* Row 2: Sumur Dalam -> Domestik -> Konsumsi & Sanitasi -> Septictank */}
        <div className="border border-slate-800 bg-white p-1.5 rounded text-center">
          <EditableText value={data.sumurDalamLabel} onChange={(v) => upd('sumurDalamLabel', v)} ariaLabel="Label Sumur Dalam" className="text-center font-bold" />
          <EditableText value={data.sumurDalamValue} onChange={(v) => upd('sumurDalamValue', v)} ariaLabel="Debit Sumur Dalam" className="text-center tabular-nums" />
        </div>
        <div className="flex justify-center"><ArrowRight className="w-4 h-4 text-slate-700" /></div>
        <div className="border border-slate-800 bg-white p-1.5 rounded text-center">
          <EditableText value={data.domestikLabel} onChange={(v) => upd('domestikLabel', v)} ariaLabel="Label Domestik" className="text-center font-bold" />
          <EditableText value={data.domestikValue} onChange={(v) => upd('domestikValue', v)} ariaLabel="Debit Domestik" className="text-center tabular-nums" />
        </div>
        <div className="flex justify-center"><ArrowRight className="w-4 h-4 text-slate-700" /></div>
        <div className="space-y-1.5">
          <div className="border border-slate-700 bg-white px-2 py-1 rounded-full text-center">
            <EditableText value={data.konsumsiLabel} onChange={(v) => upd('konsumsiLabel', v)} ariaLabel="Label Konsumsi" className="text-center font-semibold" />
            <EditableText value={data.konsumsiValue} onChange={(v) => upd('konsumsiValue', v)} ariaLabel="Debit Konsumsi" className="text-center tabular-nums" />
          </div>
          <div className="border border-slate-700 bg-white px-2 py-1 rounded-full text-center">
            <EditableText value={data.sanitasiLabel} onChange={(v) => upd('sanitasiLabel', v)} ariaLabel="Label Sanitasi" className="text-center font-semibold" />
            <EditableText value={data.sanitasiValue} onChange={(v) => upd('sanitasiValue', v)} ariaLabel="Debit Sanitasi" className="text-center tabular-nums" />
          </div>
        </div>
        <div className="pl-2 space-y-1.5">
          <div className="border border-slate-800 bg-white p-1.5 rounded text-center">
            <EditableText value={data.septictankLabel} onChange={(v) => upd('septictankLabel', v)} ariaLabel="Label Septictank" className="text-center font-semibold" />
            <EditableText value={data.septictankValue} onChange={(v) => upd('septictankValue', v)} ariaLabel="Debit Septictank" className="text-center tabular-nums" />
          </div>
          <div className="border border-slate-800 bg-slate-100 p-1.5 rounded text-center">
            <EditableText value={data.saluranUmumLabel} onChange={(v) => upd('saluranUmumLabel', v)} ariaLabel="Label Saluran Umum" className="text-center font-semibold" />
            <EditableText value={data.saluranLainValue} onChange={(v) => upd('saluranLainValue', v)} ariaLabel="Debit Saluran Umum" className="text-center tabular-nums" />
          </div>
        </div>

        {/* Row 3: Taman */}
        <div />
        <div />
        <div className="border border-slate-800 bg-white p-1.5 rounded text-center">
          <EditableText value={data.tamanLabel} onChange={(v) => upd('tamanLabel', v)} ariaLabel="Label Taman" className="text-center font-bold" />
          <EditableText value={data.tamanValue} onChange={(v) => upd('tamanValue', v)} ariaLabel="Debit Taman" className="text-center tabular-nums" />
        </div>
        <div />
        <div />
        <div />
      </div>
    </div>
  );
};
