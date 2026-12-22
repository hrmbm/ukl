import React from 'react';
import type { KopSuratData } from '../types/uklUpl';
import { KopSurat } from './KopSurat';

interface DocumentSheetProps {
  id: string;
  pageNumber: number;
  totalPages: number;
  footerPageLabel?: string;
  orientation?: 'portrait' | 'landscape';
  kopSurat: KopSuratData;
  onChangeKop: (next: KopSuratData) => void;
  children: React.ReactNode;
}

export const DocumentSheet: React.FC<DocumentSheetProps> = ({
  id,
  pageNumber,
  totalPages,
  footerPageLabel,
  orientation = 'portrait',
  kopSurat,
  onChangeKop,
  children,
}) => {
  const widthClass = orientation === 'landscape' ? 'w-full max-w-[1120px]' : 'w-full max-w-[820px]';

  return (
    <section
      id={id}
      data-testid={`doc-sheet-${footerPageLabel ?? pageNumber}`}
      className={`doc-paper print-sheet scroll-mt-20 mx-auto bg-white border border-slate-300 shadow-sm px-5 py-6 md:px-12 md:py-9 flex flex-col justify-between min-w-0 ${widthClass}`}
    >
      <div>
        <KopSurat kop={kopSurat} onChange={onChangeKop} editable={pageNumber === 1} />
        <div className="text-[10pt] leading-[1.45]">{children}</div>
      </div>

      <footer className="mt-8 pt-2 border-t border-slate-300 flex items-center justify-between text-[8.5pt] text-slate-600">
        <span>
          {kopSurat.footerLeft} — {kopSurat.footerCompany}
        </span>
        <span className="tabular-nums">
          {footerPageLabel ?? `Halaman ${pageNumber} dari ${totalPages}`}
        </span>
      </footer>
    </section>
  );
};
