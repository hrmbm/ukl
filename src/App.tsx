import { useEffect, useState } from 'react';
import {
  Download,
  FileCode2,
  FileText,
  Menu,
  Printer,
  RotateCcw,
  X,
} from 'lucide-react';
import { DocumentCanvas } from './components/DocumentCanvas';
import {
  STORAGE_KEY,
  createInitialDocument,
  loadDocumentFromStorage,
} from './data/initialDocument';
import type { UklUplDocument } from './types/uklUpl';
import { generateDocxBlob } from './utils/exportDocx';
import { generateHtmlReport } from './utils/exportHtml';

const OUTLINE_ITEMS = [
  { id: 'sampul', label: '0. Sampul Laporan' },
  { id: 'daftar-isi', label: 'i. Daftar Isi' },
  { id: 'bagian-1', label: '1. Penanggung Jawab & Lokasi' },
  { id: 'bagian-2c', label: '2–4. Kualitas, Flora & Izin' },
  { id: 'bagian-5a', label: '5.a. Flowchart & Narasi' },
  { id: 'bagian-5b', label: '5.b. Kapasitas & Bahan' },
  { id: 'bagian-5c', label: '5.c. Sarana Penunjang' },
  { id: 'bagian-6a', label: '6.a. Dampak Lingkungan' },
  { id: 'matriks-pengelolaan', label: '6.b.1. Matriks Pengelolaan' },
  { id: 'pengelolaan-pabrik', label: '6.b.2. Pengelolaan Pabrik' },
  { id: 'matriks-pemantauan', label: '6.c.1. Matriks Pemantauan' },
  { id: 'pemantauan-pabrik', label: '6.c.2. Pemantauan Pabrik' },
  { id: 'bagian-7', label: '7.a. Pelaporan' },
  { id: 'pernyataan', label: '7.b. Pernyataan Pelaksana' },
];

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function App() {
  const [doc, setDoc] = useState<UklUplDocument>(() =>
    loadDocumentFromStorage(typeof window !== 'undefined' ? window.localStorage : null),
  );
  const [activeId, setActiveId] = useState<string>('sampul');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exportingDocx, setExportingDocx] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    } catch {
      // ignore storage quota errors
    }
  }, [doc]);

  const jumpTo = (id: string) => {
    setActiveId(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExportHtml = () => {
    const html = generateHtmlReport(doc);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    triggerDownload(blob, 'Laporan_UKL_UPL_Semester_II_2026_PT_Mitra_Binamandiri_Makmur.html');
  };

  const handleExportDocx = async () => {
    if (exportingDocx) return;
    setExportingDocx(true);
    try {
      const blob = await generateDocxBlob(doc);
      triggerDownload(blob, 'Laporan_UKL_UPL_Semester_II_2026_PT_Mitra_Binamandiri_Makmur.docx');
    } finally {
      setExportingDocx(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    const fresh = createInitialDocument();
    setDoc(fresh);
    setConfirmReset(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-white border-b border-slate-200 px-3 sm:px-4 md:px-6 h-14 flex items-center justify-between gap-3 md:gap-8">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 md:flex-initial">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Daftar Isi"
            className="lg:hidden shrink-0 p-2 text-slate-600 hover:text-slate-900 rounded-md hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <a
            href="#sampul"
            onClick={(e) => {
              e.preventDefault();
              jumpTo(doc.cover.enabled ? 'sampul' : 'bagian-1');
            }}
            className="text-sm sm:text-base font-bold tracking-tight text-slate-900 truncate block min-w-0"
          >
            Laporan UKL - UPL Semester II 2026
          </a>
        </div>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => jumpTo('sampul')}
            className="hover:text-[#094552] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sampul
          </button>
          <button
            type="button"
            onClick={() => jumpTo('daftar-isi')}
            className="hover:text-[#094552] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Daftar Isi
          </button>
          <button
            type="button"
            onClick={() => jumpTo('bagian-1')}
            className="hover:text-[#094552] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pendahuluan
          </button>
          <button
            type="button"
            onClick={() => jumpTo('matriks-pengelolaan')}
            className="hover:text-[#094552] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Matriks Pengelolaan
          </button>
          <button
            type="button"
            onClick={() => jumpTo('pernyataan')}
            className="hover:text-[#094552] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pernyataan
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleExportDocx}
            disabled={exportingDocx}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#094552] hover:bg-[#073640] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {exportingDocx ? 'Menyusun DOCX...' : 'Unduh DOCX'}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex relative">
        {/* Sidebar */}
        <aside
          className={`no-print ${
            mobileMenuOpen ? 'fixed inset-y-14 left-0 z-20 block' : 'hidden'
          } lg:block lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] w-64 shrink-0 bg-white border-r border-slate-200 overflow-y-auto p-4`}
        >
          <div className="space-y-5">
            <div>
              <div className="text-xs font-semibold text-slate-500 mb-2">Ekspor & Opsi</div>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleExportHtml}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileCode2 className="w-4 h-4 text-blue-900 shrink-0" />
                  Unduh HTML
                </button>
                <button
                  type="button"
                  onClick={handleExportDocx}
                  disabled={exportingDocx}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-blue-900 shrink-0" />
                  {exportingDocx ? 'Menyusun DOCX...' : 'Unduh DOCX'}
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-slate-600 shrink-0" />
                  Cetak / Simpan PDF
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-2">
              <label className="flex items-center justify-between gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
                <span>Tampilkan Sampul</span>
                <input
                  type="checkbox"
                  checked={doc.cover.enabled}
                  onChange={(e) => setDoc({ ...doc, cover: { ...doc.cover, enabled: e.target.checked } })}
                  className="rounded border-slate-300 text-[#094552] focus:ring-[#094552]"
                />
              </label>
              <label className="flex items-center justify-between gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
                <span>Tampilkan Daftar Isi</span>
                <input
                  type="checkbox"
                  checked={doc.toc.enabled}
                  onChange={(e) => setDoc({ ...doc, toc: { ...doc.toc, enabled: e.target.checked } })}
                  className="rounded border-slate-300 text-[#094552] focus:ring-[#094552]"
                />
              </label>
              <label className="flex items-center justify-between gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
                <span>Kolom Isian Pelaporan</span>
                <input
                  type="checkbox"
                  checked={doc.showPelaporanColumn}
                  onChange={(e) => setDoc({ ...doc, showPelaporanColumn: e.target.checked })}
                  className="rounded border-slate-300 text-[#094552] focus:ring-[#094552]"
                />
              </label>
            </div>

            <div className="pt-3 border-t border-slate-200">
              <div className="text-xs font-semibold text-slate-500 mb-2">Daftar Halaman</div>
              <nav aria-label="Daftar halaman dokumen" className="space-y-0.5">
                {OUTLINE_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpTo(item.id)}
                      className={`w-full text-left px-2.5 py-1.5 text-xs rounded-md transition-colors truncate cursor-pointer ${
                        isActive
                          ? 'bg-[#094552]/10 text-[#094552] font-semibold'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-3 border-t border-slate-200">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset ke Data Awal
                </button>
              ) : (
                <div className="p-2.5 bg-red-50 border border-red-200 rounded-md space-y-2">
                  <div className="text-xs text-red-900 font-medium">Kembalikan dokumen awal?</div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex-1 px-2 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded cursor-pointer"
                    >
                      Ya, Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="flex-1 px-2 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Document Preview & Editor Canvas */}
        <main className="flex-1 min-w-0 p-4 md:p-8 overflow-x-hidden">
          <DocumentCanvas doc={doc} onChange={setDoc} onJump={jumpTo} />
        </main>
      </div>
    </div>
  );
}
