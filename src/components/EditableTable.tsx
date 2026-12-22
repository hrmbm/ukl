import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { GenericRow, KeyValueItem } from '../types/uklUpl';
import { EditableText } from './EditableText';

interface EditableKvListProps {
  items: KeyValueItem[];
  onChange: (next: KeyValueItem[]) => void;
  indented?: boolean;
  labelPrefix?: string;
}

export const EditableKvList: React.FC<EditableKvListProps> = ({
  items,
  onChange,
  indented = false,
  labelPrefix = 'Item',
}) => {
  const updateItem = (idx: number, patch: Partial<KeyValueItem>) => {
    const next = items.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    onChange(next);
  };

  return (
    <table className={`w-full border-collapse my-1 ${indented ? 'ml-4 md:ml-6 w-[calc(100%-1.5rem)]' : ''}`}>
      <tbody>
        {items.map((item, idx) => (
          <tr key={item.id} className="align-top group">
            <td className="w-6 py-0.5 pr-1">
              <EditableText
                value={item.code}
                onChange={(v) => updateItem(idx, { code: v })}
                ariaLabel={`${labelPrefix} kode ${idx + 1}`}
                className="text-left"
              />
            </td>
            <td className="w-[38%] py-0.5 pr-1">
              <EditableText
                value={item.label}
                onChange={(v) => updateItem(idx, { label: v })}
                ariaLabel={`${labelPrefix} label ${idx + 1}`}
                multiline
              />
            </td>
            <td className="w-4 py-0.5 text-center select-none">:</td>
            <td className="py-0.5 pl-1">
              <EditableText
                value={item.value}
                onChange={(v) => updateItem(idx, { value: v })}
                ariaLabel={`${labelPrefix} nilai ${item.label}`}
                multiline
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

interface EditableGenericTableProps {
  rows: GenericRow[];
  onChange: (next: GenericRow[]) => void;
  headers: React.ReactNode;
  colCount: number;
  centerCols?: number[];
  rightCols?: number[];
  italicCol?: number;
  tableName: string;
  allowAddRemove?: boolean;
}

export const EditableGenericTable: React.FC<EditableGenericTableProps> = ({
  rows,
  onChange,
  headers,
  colCount,
  centerCols = [],
  rightCols = [],
  italicCol,
  tableName,
  allowAddRemove = true,
}) => {
  const updateCell = (rowIdx: number, colIdx: number, val: string) => {
    const next = rows.map((r, i) => {
      if (i !== rowIdx) return r;
      const cells = [...r.cells];
      cells[colIdx] = val;
      return { ...r, cells };
    });
    onChange(next);
  };

  const addRow = () => {
    const id = `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    onChange([...rows, { id, cells: Array.from({ length: colCount }, () => '') }]);
  };

  const removeRow = (idx: number) => {
    onChange(rows.filter((_, i) => i !== idx));
  };

  return (
    <div className="my-2 overflow-x-auto">
      <table className="w-full min-w-[460px] border-collapse border border-slate-800 text-[9pt] tabular-nums">
        <thead className="bg-slate-100">{headers}</thead>
        <tbody>
          {rows.map((row, rIdx) => {
            if (row.isGroupHeader) {
              return (
                <tr key={row.id} className="bg-slate-50 font-bold">
                  <td colSpan={colCount + (allowAddRemove ? 1 : 0)} className="border border-slate-800 px-1.5 py-1">
                    <EditableText
                      value={row.cells[0] ?? ''}
                      onChange={(v) => updateCell(rIdx, 0, v)}
                      ariaLabel={`${tableName} grup ${rIdx + 1}`}
                      className="font-bold"
                    />
                  </td>
                </tr>
              );
            }

            return (
              <tr key={row.id} className={`${row.isTotalRow ? 'bg-slate-100 font-bold' : ''} group`}>
                {Array.from({ length: colCount }, (_, cIdx) => {
                  const alignClass = rightCols.includes(cIdx)
                    ? 'text-right'
                    : centerCols.includes(cIdx)
                      ? 'text-center'
                      : 'text-left';
                  const italicClass = italicCol === cIdx ? 'italic' : '';
                  return (
                    <td key={cIdx} className="border border-slate-800 px-1 py-0.5 align-top">
                      <EditableText
                        value={row.cells[cIdx] ?? ''}
                        onChange={(v) => updateCell(rIdx, cIdx, v)}
                        ariaLabel={`${tableName} baris ${rIdx + 1} kolom ${cIdx + 1}`}
                        multiline
                        className={`${alignClass} ${italicClass} ${row.isTotalRow ? 'font-bold' : ''}`}
                      />
                    </td>
                  );
                })}
                {allowAddRemove && (
                  <td className="no-print border border-slate-800 w-7 text-center align-middle px-0.5">
                    <button
                      type="button"
                      onClick={() => removeRow(rIdx)}
                      aria-label={`Hapus baris ${rIdx + 1} pada ${tableName}`}
                      className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      {allowAddRemove && (
        <div className="no-print mt-1 flex justify-end">
          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Baris
          </button>
        </div>
      )}
    </div>
  );
};
