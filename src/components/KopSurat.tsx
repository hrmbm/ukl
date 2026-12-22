import React from 'react';
import type { KopSuratData } from '../types/uklUpl';
import { EditableText } from './EditableText';

interface KopSuratProps {
  kop: KopSuratData;
  onChange: (next: KopSuratData) => void;
  editable?: boolean;
}

export const KopSurat: React.FC<KopSuratProps> = ({ kop, onChange, editable = true }) => {
  if (!editable) {
    return (
      <header className="text-center pb-2 mb-4 border-b-[2.5px] border-black">
        <div className="text-[16pt] font-bold tracking-wide text-black leading-tight">{kop.companyName}</div>
        <div className="text-[9.5pt] text-slate-900 leading-snug">{kop.addressLine}</div>
        <div className="text-[9.5pt] text-slate-900 leading-snug">{kop.phoneFaxLine}</div>
        <div className="text-[9.5pt] text-slate-900 leading-snug">
          {kop.emailLabel}{' '}
          <span className="text-blue-700 underline">{kop.emailAddress}</span>
        </div>
      </header>
    );
  }

  return (
    <header className="text-center pb-2 mb-4 border-b-[2.5px] border-black">
      <EditableText
        value={kop.companyName}
        onChange={(v) => onChange({ ...kop, companyName: v })}
        ariaLabel="Nama Perusahaan Kop Surat"
        className="text-center text-[15.5pt] font-bold tracking-wide text-black leading-tight"
      />
      <EditableText
        value={kop.addressLine}
        onChange={(v) => onChange({ ...kop, addressLine: v })}
        ariaLabel="Alamat Kop Surat"
        className="text-center text-[9.5pt] text-slate-900 leading-snug"
      />
      <EditableText
        value={kop.phoneFaxLine}
        onChange={(v) => onChange({ ...kop, phoneFaxLine: v })}
        ariaLabel="Telepon dan Fax Kop Surat"
        className="text-center text-[9.5pt] text-slate-900 leading-snug"
      />
      <div className="flex items-center justify-center gap-1 text-[9.5pt] text-slate-900 leading-snug">
        <span>{kop.emailLabel}</span>
        <EditableText
          value={kop.emailAddress}
          onChange={(v) => onChange({ ...kop, emailAddress: v })}
          ariaLabel="Email Kop Surat"
          className="!w-48 text-center text-[9.5pt] text-blue-700 underline"
        />
      </div>
    </header>
  );
};
