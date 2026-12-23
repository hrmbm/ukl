import React, { useRef } from 'react';
import { Calendar, FileCheck2, ImagePlus, MapPin, Plus, Trash2, Upload } from 'lucide-react';
import type { MonitoringEvidence, MouDocumentData, PhotoSlot } from '../types/uklUpl';
import { EditableText } from './EditableText';

export async function resizeCompressImageFile(
  file: File,
  maxDim = 1280,
  quality = 0.8,
): Promise<{ dataUrl: string; width: number; height: number }> {
  const rawUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Format gambar tidak valid'));
    el.src = rawUrl;
  });

  let width = img.naturalWidth || 800;
  let height = img.naturalHeight || 600;
  if (width > maxDim || height > maxDim) {
    const scale = maxDim / Math.max(width, height);
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { dataUrl: rawUrl, width, height };
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  return {
    dataUrl: canvas.toDataURL('image/jpeg', quality),
    width,
    height,
  };
}

interface PhotoSlotCardProps {
  slot: PhotoSlot;
  index: number;
  onChange: (next: PhotoSlot) => void;
  onRemove?: () => void;
  large?: boolean;
}

export const PhotoSlotCard: React.FC<PhotoSlotCardProps> = ({
  slot,
  index,
  onChange,
  onRemove,
  large = false,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const { dataUrl } = await resizeCompressImageFile(file);
      onChange({ ...slot, imageDataUri: dataUrl });
    } catch {
      // ignore invalid image
    }
  };

  return (
    <div className="group border border-[#cbd5e1] rounded bg-white p-2.5 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <EditableText
            value={slot.caption}
            onChange={(caption) => onChange({ ...slot, caption })}
            ariaLabel={`Keterangan foto ${index + 1}`}
            multiline
            className="font-semibold text-[8.5pt] text-[#094552]"
          />
        </div>
        <div className="no-print flex items-center gap-0.5 shrink-0">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            title="Unggah / Ganti Foto"
            aria-label={`Unggah foto ${index + 1}`}
            className="p-1 text-[#094552] hover:bg-[#e6f0f2] rounded transition-colors cursor-pointer"
          >
            <ImagePlus className="w-3.5 h-3.5" />
          </button>
          {slot.imageDataUri && (
            <button
              type="button"
              onClick={() => onChange({ ...slot, imageDataUri: undefined })}
              title="Kosongkan Gambar"
              aria-label={`Kosongkan foto ${index + 1}`}
              className="p-1 text-slate-400 hover:text-amber-600 rounded transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              title="Hapus Slot Foto"
              aria-label={`Hapus slot foto ${index + 1}`}
              className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {slot.imageDataUri ? (
        <div className={`w-full overflow-hidden rounded border border-slate-200 bg-slate-50 ${large ? 'min-h-[240px]' : 'h-[150px]'}`}>
          <img
            src={slot.imageDataUri}
            alt={slot.caption}
            className={`w-full h-full ${large ? 'object-contain max-h-[420px]' : 'object-cover'}`}
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`w-full border border-dashed border-slate-300 rounded bg-slate-50/70 hover:bg-[#f4fafc] hover:border-[#094552]/40 transition-colors flex flex-col items-center justify-center gap-1 text-slate-400 cursor-pointer ${large ? 'py-12' : 'py-8'}`}
        >
          <Upload className="w-4 h-4 no-print" />
          <span className="text-[8pt]">Dokumentasi Lapangan</span>
        </button>
      )}

      <div className="mt-2 pt-1.5 border-t border-slate-100 grid grid-cols-2 gap-2 text-[8pt] text-slate-600">
        <div className="flex items-center gap-1 min-w-0">
          <MapPin className="w-3 h-3 text-[#094552] shrink-0" />
          <EditableText
            value={slot.koordinat}
            onChange={(koordinat) => onChange({ ...slot, koordinat })}
            ariaLabel={`Koordinat foto ${index + 1}`}
            placeholder="-"
            className="text-[8pt] tabular-nums"
          />
        </div>
        <div className="flex items-center gap-1 min-w-0">
          <Calendar className="w-3 h-3 text-[#094552] shrink-0" />
          <EditableText
            value={slot.tanggal}
            onChange={(tanggal) => onChange({ ...slot, tanggal })}
            ariaLabel={`Tanggal foto ${index + 1}`}
            placeholder="-"
            className="text-[8pt] text-right"
          />
        </div>
      </div>
    </div>
  );
};

interface EvidenceBlockProps {
  title?: string;
  evidence: MonitoringEvidence;
  onChange: (next: MonitoringEvidence) => void;
  defaultCaption?: string;
}

export const EvidenceBlock: React.FC<EvidenceBlockProps> = ({
  title = 'Titik Koordinat & Dokumentasi Lapangan',
  evidence,
  onChange,
  defaultCaption = 'Foto Dokumentasi Pemantauan',
}) => {
  const updatePhoto = (idx: number, nextPhoto: PhotoSlot) => {
    onChange({
      ...evidence,
      photos: evidence.photos.map((p, i) => (i === idx ? nextPhoto : p)),
    });
  };

  const addPhoto = () => {
    onChange({
      ...evidence,
      photos: [
        ...evidence.photos,
        {
          id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          caption: `${defaultCaption} (${evidence.photos.length + 1})`,
          koordinat: evidence.titikKoordinat || '-',
          tanggal: evidence.tanggalPemantauan || '-',
        },
      ],
    });
  };

  const removePhoto = (idx: number) => {
    onChange({
      ...evidence,
      photos: evidence.photos.filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="mt-2.5 border border-[#cbd5e1] rounded-md bg-[#f8fafc]/60 p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
        <div className="text-[9pt] font-bold text-[#094552]">{title}</div>
        <button
          type="button"
          onClick={addPhoto}
          className="no-print inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#094552] bg-white hover:bg-[#e6f0f2] border border-[#094552]/30 rounded transition-colors cursor-pointer"
        >
          <Plus className="w-3 h-3" />
          Tambah Foto
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[8.5pt]">
        <div className="bg-white border border-slate-200 rounded px-2.5 py-1.5">
          <div className="text-[7.5pt] font-semibold text-slate-500 uppercase tracking-wide">Lokasi</div>
          <EditableText
            value={evidence.lokasi}
            onChange={(lokasi) => onChange({ ...evidence, lokasi })}
            ariaLabel="Lokasi pemantauan"
            multiline
            className="font-medium text-slate-800"
          />
        </div>
        <div className="bg-white border border-slate-200 rounded px-2.5 py-1.5">
          <div className="text-[7.5pt] font-semibold text-slate-500 uppercase tracking-wide">Titik Koordinat</div>
          <EditableText
            value={evidence.titikKoordinat}
            onChange={(titikKoordinat) => onChange({ ...evidence, titikKoordinat })}
            ariaLabel="Titik koordinat"
            className="font-medium tabular-nums text-[#094552]"
          />
        </div>
        <div className="bg-white border border-slate-200 rounded px-2.5 py-1.5">
          <div className="text-[7.5pt] font-semibold text-slate-500 uppercase tracking-wide">Tanggal</div>
          <EditableText
            value={evidence.tanggalPemantauan}
            onChange={(tanggalPemantauan) => onChange({ ...evidence, tanggalPemantauan })}
            ariaLabel="Tanggal pemantauan"
            className="font-medium text-slate-800"
          />
        </div>
      </div>

      {evidence.photos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {evidence.photos.map((slot, idx) => (
            <PhotoSlotCard
              key={slot.id}
              slot={slot}
              index={idx}
              onChange={(next) => updatePhoto(idx, next)}
              onRemove={() => removePhoto(idx)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface MouBlockProps {
  mou: MouDocumentData;
  onChange: (next: MouDocumentData) => void;
}

export const MouBlock: React.FC<MouBlockProps> = ({ mou, onChange }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const { dataUrl } = await resizeCompressImageFile(file, 1400, 0.82);
      onChange({ ...mou, fileName: file.name, imageDataUri: dataUrl });
    } catch {
      // ignore invalid file
    }
  };

  return (
    <div className="mt-2.5 border border-[#094552]/30 rounded-md bg-white overflow-hidden">
      <div className="bg-[#f4fafc] border-b border-[#cbd5e1] px-3 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[9pt] font-bold text-[#094552]">
          <FileCheck2 className="w-4 h-4 shrink-0" />
          <span>MOU Kerja Sama Pengelolaan Sampah</span>
        </div>
        <div className="no-print flex items-center gap-1.5">
          <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#094552] bg-white hover:bg-[#e6f0f2] border border-[#094552]/30 rounded cursor-pointer"
          >
            <Upload className="w-3 h-3" />
            {mou.imageDataUri ? 'Ganti Scan MOU' : 'Unggah Scan MOU'}
          </button>
          {mou.imageDataUri && (
            <button
              type="button"
              onClick={() => onChange({ ...mou, imageDataUri: undefined })}
              aria-label="Hapus scan MOU"
              className="p-1 text-slate-400 hover:text-red-600 rounded cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-3 space-y-2.5 text-[8.5pt]">
        <table className="w-full border-collapse">
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-1 w-36 font-semibold text-slate-600">Nomor MOU</td>
              <td className="py-1 w-3 text-center text-slate-400">:</td>
              <td className="py-1">
                <EditableText value={mou.nomorMou} onChange={(nomorMou) => onChange({ ...mou, nomorMou })} ariaLabel="Nomor MOU Sampah" />
              </td>
            </tr>
            <tr className="border-b border-slate-100">
              <td className="py-1 font-semibold text-slate-600">Pihak Pengelola</td>
              <td className="py-1 text-center text-slate-400">:</td>
              <td className="py-1">
                <EditableText value={mou.pihakKedua} onChange={(pihakKedua) => onChange({ ...mou, pihakKedua })} ariaLabel="Pihak pengelola sampah MOU" multiline />
              </td>
            </tr>
            <tr className="border-b border-slate-100">
              <td className="py-1 font-semibold text-slate-600">Masa Berlaku</td>
              <td className="py-1 text-center text-slate-400">:</td>
              <td className="py-1">
                <EditableText value={mou.masaBerlaku} onChange={(masaBerlaku) => onChange({ ...mou, masaBerlaku })} ariaLabel="Masa berlaku MOU" />
              </td>
            </tr>
            <tr>
              <td className="py-1 font-semibold text-slate-600">Keterangan</td>
              <td className="py-1 text-center text-slate-400">:</td>
              <td className="py-1">
                <EditableText value={mou.keterangan} onChange={(keterangan) => onChange({ ...mou, keterangan })} ariaLabel="Keterangan MOU" multiline />
              </td>
            </tr>
          </tbody>
        </table>

        {mou.imageDataUri ? (
          <div className="border border-slate-200 rounded p-2 bg-slate-50">
            <img
              src={mou.imageDataUri}
              alt={mou.fileName || 'Dokumen MOU Pengelola Sampah'}
              className="w-full max-h-[320px] object-contain mx-auto"
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full border border-dashed border-slate-300 rounded py-5 bg-slate-50/70 hover:bg-[#f4fafc] text-center text-[8pt] text-slate-400 cursor-pointer"
          >
            Salinan MOU Pengelola Sampah ({mou.fileName})
          </button>
        )}
      </div>
    </div>
  );
};
