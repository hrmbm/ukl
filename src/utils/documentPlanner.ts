import type {
  FrontListEntry,
  MajorSectionId,
  TocEntry,
  UklUplDocument,
} from '../types/uklUpl';

export interface MajorSectionDescriptor {
  id: MajorSectionId;
  targetId: string;
  outlineLabel: string;
  toggleable: boolean;
}

export const MAJOR_SECTION_DESCRIPTORS: Record<MajorSectionId, MajorSectionDescriptor> = {
  bab1_identitas: {
    id: 'bab1_identitas',
    targetId: 'bagian-1',
    outlineLabel: 'Bab I.A Identitas Pemrakarsa',
    toggleable: false,
  },
  bab1_lokasi: {
    id: 'bab1_lokasi',
    targetId: 'bagian-2',
    outlineLabel: 'Bab I.B Lokasi & Peta Pabrik',
    toggleable: false,
  },
  bab1_kualitas: {
    id: 'bab1_kualitas',
    targetId: 'bagian-2c',
    outlineLabel: 'Bab I.B Rona Kualitas (Opsional)',
    toggleable: true,
  },
  bab1_proses: {
    id: 'bab1_proses',
    targetId: 'bagian-5a',
    outlineLabel: 'Bab I.B.5a Flowchart & Narasi',
    toggleable: false,
  },
  bab1_kapasitas: {
    id: 'bab1_kapasitas',
    targetId: 'bagian-5b',
    outlineLabel: 'Bab I.B.5b Kapasitas & Bahan',
    toggleable: false,
  },
  bab1_sarana: {
    id: 'bab1_sarana',
    targetId: 'bagian-5c',
    outlineLabel: 'Bab I.B.5c Sarana Penunjang',
    toggleable: false,
  },
  bab2_dampak: {
    id: 'bab2_dampak',
    targetId: 'bagian-6a',
    outlineLabel: 'Bab II Dampak Lingkungan (Opsional)',
    toggleable: true,
  },
  bab2_pengelolaan: {
    id: 'bab2_pengelolaan',
    targetId: 'matriks-pengelolaan',
    outlineLabel: 'Bab II.a Matriks Pengelolaan',
    toggleable: false,
  },
  bab2_pengelolaan_pabrik: {
    id: 'bab2_pengelolaan_pabrik',
    targetId: 'pengelolaan-pabrik',
    outlineLabel: 'Bab II.a2 Pengelolaan Pabrik (Opsional)',
    toggleable: true,
  },
  bab2_pemantauan: {
    id: 'bab2_pemantauan',
    targetId: 'matriks-pemantauan',
    outlineLabel: 'Bab II.b Matriks Pemantauan',
    toggleable: false,
  },
  bab2_pemantauan_sub: {
    id: 'bab2_pemantauan_sub',
    targetId: 'pemantauan-rinci',
    outlineLabel: 'Bab II.b.1–b.7 Pemantauan & Neraca B3',
    toggleable: false,
  },
  bab2_pemantauan_pabrik: {
    id: 'bab2_pemantauan_pabrik',
    targetId: 'pemantauan-pabrik',
    outlineLabel: 'Bab II.b2 Pemantauan Pabrik (Opsional)',
    toggleable: true,
  },
  bab3_pelaporan: {
    id: 'bab3_pelaporan',
    targetId: 'bagian-7',
    outlineLabel: 'Bab III. Pelaporan',
    toggleable: true,
  },
  bab3_pernyataan: {
    id: 'bab3_pernyataan',
    targetId: 'pernyataan',
    outlineLabel: 'Bab III.b Pernyataan (Opsional)',
    toggleable: true,
  },
  lampiran_lab: {
    id: 'lampiran_lab',
    targetId: 'lampiran-foto',
    outlineLabel: 'c. Lampiran Hasil Lab & Foto',
    toggleable: true,
  },
};

export function isMajorSectionEnabled(doc: UklUplDocument, id: MajorSectionId): boolean {
  switch (id) {
    case 'bab1_kualitas':
      return doc.section2.legacyBaselineEnabled;
    case 'bab2_dampak':
      return doc.section6.dampakEnabled;
    case 'bab2_pengelolaan_pabrik':
      return doc.section6.pengelolaanPabrikEnabled;
    case 'bab2_pemantauan_pabrik':
      return doc.section6.pemantauanPabrikEnabled;
    case 'bab3_pelaporan':
      return doc.section7.enabled;
    case 'bab3_pernyataan':
      return doc.section7.enabled && doc.section7.pernyataanEnabled;
    case 'lampiran_lab':
      return doc.appendix.enabled;
    default:
      return true;
  }
}

export function setMajorSectionEnabled(
  doc: UklUplDocument,
  id: MajorSectionId,
  enabled: boolean,
): UklUplDocument {
  switch (id) {
    case 'bab1_kualitas':
      return { ...doc, section2: { ...doc.section2, legacyBaselineEnabled: enabled } };
    case 'bab2_dampak':
      return { ...doc, section6: { ...doc.section6, dampakEnabled: enabled } };
    case 'bab2_pengelolaan_pabrik':
      return { ...doc, section6: { ...doc.section6, pengelolaanPabrikEnabled: enabled } };
    case 'bab2_pemantauan_pabrik':
      return { ...doc, section6: { ...doc.section6, pemantauanPabrikEnabled: enabled } };
    case 'bab3_pelaporan':
      return { ...doc, section7: { ...doc.section7, enabled } };
    case 'bab3_pernyataan':
      return {
        ...doc,
        section7: { ...doc.section7, enabled: enabled ? true : doc.section7.enabled, pernyataanEnabled: enabled },
      };
    case 'lampiran_lab':
      return { ...doc, appendix: { ...doc.appendix, enabled } };
    default:
      return doc;
  }
}

export interface DocumentLayoutPlan {
  orderedActiveSections: MajorSectionId[];
  pageMap: Partial<Record<MajorSectionId, number>>;
  totalBodyPages: number;
}

export function computeDocumentLayoutPlan(doc: UklUplDocument): DocumentLayoutPlan {
  const orderedActiveSections = doc.sectionOrder.filter((id) => isMajorSectionEnabled(doc, id));
  const pageMap: Partial<Record<MajorSectionId, number>> = {};
  let page = 1;

  for (const id of orderedActiveSections) {
    pageMap[id] = page;
    if (id === 'lampiran_lab') {
      const labCount = doc.appendix.labPages.filter((p) => p.enabled).length;
      const fotoCount = doc.appendix.fotoEnabled ? 1 : 0;
      page += Math.max(1, labCount + fotoCount);
    } else {
      page += 1;
    }
  }

  return {
    orderedActiveSections,
    pageMap,
    totalBodyPages: Math.max(1, page - 1),
  };
}

export interface OutlineItem {
  id: string;
  label: string;
  indent?: boolean;
}

export function getOutlineItems(doc: UklUplDocument): OutlineItem[] {
  const items: OutlineItem[] = [];
  if (doc.cover.enabled) items.push({ id: 'sampul', label: 'Sampul Laporan' });
  if (doc.kataPengantar.enabled) items.push({ id: 'kata-pengantar', label: 'i. Kata Pengantar' });
  if (doc.toc.enabled) items.push({ id: 'daftar-isi', label: 'ii. Daftar Isi' });
  if (doc.frontLists.enabled) items.push({ id: 'daftar-gambar-tabel', label: 'iii. Daftar Gambar & Tabel' });

  for (const secId of doc.sectionOrder) {
    if (!isMajorSectionEnabled(doc, secId)) continue;
    const desc = MAJOR_SECTION_DESCRIPTORS[secId];
    items.push({ id: desc.targetId, label: desc.outlineLabel });

    if (secId === 'bab2_pemantauan_sub') {
      for (const subId of doc.section6.monitoringSub.order) {
        const meta = doc.section6.monitoringSub.meta[subId];
        if (!meta.enabled) continue;
        items.push({
          id: `sub-${subId}`,
          label: `${meta.code} ${meta.title}`,
          indent: true,
        });
      }
    }

    if (secId === 'lampiran_lab') {
      const enabledLabs = doc.appendix.labPages.filter((p) => p.enabled);
      enabledLabs.forEach((lp, idx) => {
        items.push({
          id: idx === 0 ? 'lampiran-foto' : `lampiran-${lp.id}`,
          label: `${lp.code}: ${lp.title}`,
          indent: true,
        });
      });
    }
  }

  return items;
}

export function syncDocumentIndexes(doc: UklUplDocument): UklUplDocument {
  if (!doc.toc.autoSync) return doc;

  const plan = computeDocumentLayoutPlan(doc);
  const p = (id: MajorSectionId, fallback = '-') =>
    plan.pageMap[id] ? String(plan.pageMap[id]) : fallback;

  const tocEntries: TocEntry[] = [];
  if (doc.cover.enabled) {
    tocEntries.push({
      id: 'toc-judul',
      code: '-',
      title: 'HALAMAN JUDUL',
      pageLabel: 'Sampul',
      level: 1,
      targetId: 'sampul',
    });
  }
  if (doc.kataPengantar.enabled) {
    tocEntries.push({
      id: 'toc-kp',
      code: '-',
      title: doc.kataPengantar.heading || 'KATA PENGANTAR',
      pageLabel: 'i',
      level: 1,
      targetId: 'kata-pengantar',
    });
  }
  if (doc.toc.enabled) {
    tocEntries.push({
      id: 'toc-di',
      code: '-',
      title: doc.toc.heading || 'DAFTAR ISI',
      pageLabel: 'ii',
      level: 1,
      targetId: 'daftar-isi',
    });
  }
  if (doc.frontLists.enabled) {
    tocEntries.push({
      id: 'toc-dg',
      code: '-',
      title: `${doc.frontLists.gambarHeading} & ${doc.frontLists.tabelHeading}`,
      pageLabel: 'iii',
      level: 1,
      targetId: 'daftar-gambar-tabel',
    });
  }

  let addedBab1 = false;
  let addedBab2 = false;
  let addedBab3 = false;

  for (const secId of plan.orderedActiveSections) {
    const pg = p(secId);

    if (secId.startsWith('bab1_') && !addedBab1) {
      addedBab1 = true;
      tocEntries.push({
        id: 'toc-bab1',
        code: 'BAB I',
        title: 'PENDAHULUAN',
        pageLabel: pg,
        level: 1,
        targetId: MAJOR_SECTION_DESCRIPTORS[secId].targetId,
      });
    }
    if (secId.startsWith('bab2_') && !addedBab2) {
      addedBab2 = true;
      tocEntries.push({
        id: 'toc-bab2',
        code: 'BAB II',
        title: 'PELAKSANAAN DAN EVALUASI',
        pageLabel: pg,
        level: 1,
        targetId: MAJOR_SECTION_DESCRIPTORS[secId].targetId,
      });
    }
    if (secId.startsWith('bab3_') && !addedBab3) {
      addedBab3 = true;
      tocEntries.push({
        id: 'toc-bab3',
        code: 'BAB III',
        title: 'PENUTUP',
        pageLabel: pg,
        level: 1,
        targetId: MAJOR_SECTION_DESCRIPTORS[secId].targetId,
      });
    }

    switch (secId) {
      case 'bab1_identitas':
        tocEntries.push({
          id: 'toc-1a',
          code: 'A.',
          title: 'Identitas Pemrakarsa (Penanggung Jawab & Bidang Usaha)',
          pageLabel: pg,
          level: 2,
          targetId: 'bagian-1',
        });
        break;
      case 'bab1_lokasi':
        tocEntries.push({
          id: 'toc-1b',
          code: 'B.',
          title: 'Deskripsi Kegiatan (Lokasi, Kondisi Lingkungan & Orbitasi)',
          pageLabel: pg,
          level: 2,
          targetId: 'bagian-2',
        });
        break;
      case 'bab1_kualitas':
        tocEntries.push({
          id: 'toc-2c',
          code: 'c.',
          title: 'Rona Kualitas Air, Udara & Flora Fauna',
          pageLabel: pg,
          level: 2,
          targetId: 'bagian-2c',
        });
        break;
      case 'bab1_proses':
        tocEntries.push({
          id: 'toc-5a',
          code: '5.a.',
          title: 'Flowchart & Narasi Proses Produksi',
          pageLabel: pg,
          level: 2,
          targetId: 'bagian-5a',
        });
        break;
      case 'bab1_kapasitas':
        tocEntries.push({
          id: 'toc-5b',
          code: '5.b.',
          title: 'Kapasitas Produksi & Bahan Baku/Penolong',
          pageLabel: pg,
          level: 2,
          targetId: 'bagian-5b',
        });
        break;
      case 'bab1_sarana':
        tocEntries.push({
          id: 'toc-5c',
          code: '5.c.',
          title: 'Sarana Penunjang, Neraca Air, Lahan & Tenaga Kerja',
          pageLabel: pg,
          level: 2,
          targetId: 'bagian-5c',
        });
        break;
      case 'bab2_dampak':
        tocEntries.push({
          id: 'toc-2dampak',
          code: '-',
          title: doc.section6.subAHeading,
          pageLabel: pg,
          level: 2,
          targetId: 'bagian-6a',
        });
        break;
      case 'bab2_pengelolaan':
        tocEntries.push({
          id: 'toc-2a',
          code: 'a.',
          title: doc.section6.subBHeading.replace(/^a\.\s*/i, ''),
          pageLabel: pg,
          level: 2,
          targetId: 'matriks-pengelolaan',
        });
        break;
      case 'bab2_pengelolaan_pabrik':
        tocEntries.push({
          id: 'toc-2a2',
          code: 'a.2.',
          title: doc.section6.subB2Heading,
          pageLabel: pg,
          level: 2,
          targetId: 'pengelolaan-pabrik',
        });
        break;
      case 'bab2_pemantauan':
        tocEntries.push({
          id: 'toc-2b',
          code: 'b.',
          title: doc.section6.subCHeading.replace(/^b\.\s*/i, ''),
          pageLabel: pg,
          level: 2,
          targetId: 'matriks-pemantauan',
        });
        break;
      case 'bab2_pemantauan_sub':
        for (const subId of doc.section6.monitoringSub.order) {
          const meta = doc.section6.monitoringSub.meta[subId];
          if (!meta.enabled) continue;
          tocEntries.push({
            id: `toc-${subId}`,
            code: meta.code,
            title: meta.title,
            pageLabel: pg,
            level: 2,
            targetId: `sub-${subId}`,
          });
        }
        break;
      case 'bab2_pemantauan_pabrik':
        tocEntries.push({
          id: 'toc-2b2p',
          code: '-',
          title: doc.section6.subC2Heading,
          pageLabel: pg,
          level: 2,
          targetId: 'pemantauan-pabrik',
        });
        break;
      case 'bab3_pelaporan':
        tocEntries.push({
          id: 'toc-3a',
          code: 'a.',
          title: 'Pelaporan Pelaksanaan UKL-UPL',
          pageLabel: pg,
          level: 2,
          targetId: 'bagian-7',
        });
        break;
      case 'bab3_pernyataan':
        tocEntries.push({
          id: 'toc-3b',
          code: 'b.',
          title: 'Pernyataan Pelaksana',
          pageLabel: pg,
          level: 2,
          targetId: 'pernyataan',
        });
        break;
      case 'lampiran_lab': {
        tocEntries.push({
          id: 'toc-lampiran',
          code: 'c.',
          title: 'LAMPIRAN — Hasil Uji Laboratorium & Dokumentasi',
          pageLabel: pg,
          level: 1,
          targetId: 'lampiran-foto',
        });
        const enabledLabs = doc.appendix.labPages.filter((lp) => lp.enabled);
        const startPage = plan.pageMap.lampiran_lab ?? 1;
        enabledLabs.forEach((lp, i) => {
          tocEntries.push({
            id: `toc-${lp.id}`,
            code: lp.code,
            title: lp.title,
            pageLabel: String(startPage + i),
            level: 2,
            targetId: i === 0 ? 'lampiran-foto' : `lampiran-${lp.id}`,
          });
        });
        if (doc.appendix.fotoEnabled) {
          tocEntries.push({
            id: 'toc-foto-umum',
            code: '-',
            title: doc.appendix.fotoHeading,
            pageLabel: String(startPage + enabledLabs.length),
            level: 2,
            targetId: enabledLabs.length === 0 ? 'lampiran-foto' : 'foto-dokumentasi',
          });
        }
        break;
      }
    }
  }

  // Dynamic Gambar list
  const gambarEntries: FrontListEntry[] = [];
  let gIdx = 1;
  if (plan.pageMap.bab1_lokasi) {
    gambarEntries.push({
      id: 'gb-lokasi',
      code: `Gambar ${gIdx++}.`,
      title: doc.section2.petaLokasiCaption || 'Peta Lokasi Pabrik',
      pageLabel: p('bab1_lokasi'),
    });
  }
  if (plan.pageMap.bab1_proses) {
    for (const fc of doc.section5.flowcharts) {
      if (!fc.enabled) continue;
      gambarEntries.push({
        id: `gb-${fc.id}`,
        code: `Gambar ${gIdx++}.`,
        title: fc.title,
        pageLabel: p('bab1_proses'),
      });
    }
  }
  if (plan.pageMap.bab1_sarana) {
    gambarEntries.push({
      id: 'gb-neraca-air',
      code: `Gambar ${gIdx++}.`,
      title: 'Neraca Air Penggunaan dan Pembuangan Air Pabrik',
      pageLabel: p('bab1_sarana'),
    });
  }
  if (plan.pageMap.bab2_pemantauan) {
    gambarEntries.push({
      id: 'gb-peta-pantau',
      code: `Gambar ${gIdx++}.`,
      title: 'Peta Pemantauan Lingkungan & Titik Pengamatan',
      pageLabel: p('bab2_pemantauan'),
    });
  }
  if (plan.pageMap.bab2_pemantauan_sub && doc.section6.monitoringSub.meta.neracaB3.enabled) {
    gambarEntries.push({
      id: 'gb-neraca-b3',
      code: `Gambar ${gIdx++}.`,
      title: `Grafik ${doc.section6.monitoringSub.meta.neracaB3.title}`,
      pageLabel: p('bab2_pemantauan_sub'),
    });
  }

  // Dynamic Tabel list
  const tabelEntries: FrontListEntry[] = [];
  let tIdx = 1;
  if (plan.pageMap.bab1_lokasi) {
    tabelEntries.push({
      id: 'tb-orb',
      code: `Tabel ${tIdx++}.`,
      title: doc.section2.orbitasiTitle,
      pageLabel: p('bab1_lokasi'),
    });
  }
  if (plan.pageMap.bab1_kapasitas) {
    tabelEntries.push({
      id: 'tb-kap',
      code: `Tabel ${tIdx++}.`,
      title: 'Jenis dan Kapasitas Produksi serta Jumlah Bahan Baku / Penolong',
      pageLabel: p('bab1_kapasitas'),
    });
  }
  if (plan.pageMap.bab1_sarana) {
    tabelEntries.push({
      id: 'tb-alat',
      code: `Tabel ${tIdx++}.`,
      title: 'Jenis Peralatan Produksi, Penggunaan Energi, Sumber Air, Lahan & Tenaga Kerja',
      pageLabel: p('bab1_sarana'),
    });
  }
  if (plan.pageMap.bab2_pengelolaan) {
    tabelEntries.push({
      id: 'tb-mp',
      code: `Tabel ${tIdx++}.`,
      title: doc.section6.subBHeading.replace(/^a\.\s*/i, ''),
      pageLabel: p('bab2_pengelolaan'),
    });
  }
  if (plan.pageMap.bab2_pemantauan) {
    tabelEntries.push({
      id: 'tb-pm',
      code: `Tabel ${tIdx++}.`,
      title: doc.section6.subCHeading.replace(/^b\.\s*/i, ''),
      pageLabel: p('bab2_pemantauan'),
    });
  }
  if (plan.pageMap.bab2_pemantauan_sub) {
    for (const subId of doc.section6.monitoringSub.order) {
      const meta = doc.section6.monitoringSub.meta[subId];
      if (!meta.enabled) continue;
      tabelEntries.push({
        id: `tb-${subId}`,
        code: `Tabel ${tIdx++}.`,
        title: `${meta.code} ${meta.title}`,
        pageLabel: p('bab2_pemantauan_sub'),
      });
    }
  }

  return {
    ...doc,
    toc: { ...doc.toc, entries: tocEntries },
    frontLists: { ...doc.frontLists, gambarEntries, tabelEntries },
  };
}
