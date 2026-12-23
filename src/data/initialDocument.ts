import type { MajorSectionId, MonitoringSubId, UklUplDocument } from '../types/uklUpl';
import {
  INITIAL_APPENDIX,
  INITIAL_COVER,
  INITIAL_FRONT_LISTS,
  INITIAL_KATA_PENGANTAR,
  INITIAL_STRUCTURE_HEADINGS,
  INITIAL_TOC,
} from './coverAndToc';
import { INITIAL_MONITORING_SUB } from './monitoringAndB3';
import {
  INITIAL_HEADER,
  INITIAL_KOP_SURAT,
  INITIAL_SECTION_1,
  INITIAL_SECTION_2,
  INITIAL_SECTION_3,
  INITIAL_SECTION_4,
} from './section1to4';
import { INITIAL_SECTION_5 } from './section5';
import { INITIAL_SECTION_6, INITIAL_SECTION_7 } from './section6to7';

export const DEFAULT_SECTION_ORDER: MajorSectionId[] = [
  'bab1_identitas',
  'bab1_lokasi',
  'bab1_kualitas',
  'bab1_proses',
  'bab1_kapasitas',
  'bab1_sarana',
  'bab2_dampak',
  'bab2_pengelolaan',
  'bab2_pengelolaan_pabrik',
  'bab2_pemantauan',
  'bab2_pemantauan_sub',
  'bab2_pemantauan_pabrik',
  'bab3_pelaporan',
  'bab3_pernyataan',
  'lampiran_lab',
];

export function createInitialDocument(): UklUplDocument {
  return structuredClone({
    sectionOrder: DEFAULT_SECTION_ORDER,
    cover: INITIAL_COVER,
    kataPengantar: INITIAL_KATA_PENGANTAR,
    toc: INITIAL_TOC,
    frontLists: INITIAL_FRONT_LISTS,
    structureHeadings: INITIAL_STRUCTURE_HEADINGS,
    appendix: INITIAL_APPENDIX,
    kopSurat: INITIAL_KOP_SURAT,
    header: INITIAL_HEADER,
    section1: INITIAL_SECTION_1,
    section2: INITIAL_SECTION_2,
    section3: INITIAL_SECTION_3,
    section4: INITIAL_SECTION_4,
    section5: INITIAL_SECTION_5,
    section6: INITIAL_SECTION_6,
    section7: INITIAL_SECTION_7,
  });
}

export const STORAGE_KEY = 'ukl_upl_draft_mitra_binamandiri_v2';
const LEGACY_STORAGE_KEY = 'ukl_upl_draft_mitra_binamandiri_v1';

const VALID_MAJOR_IDS = new Set<MajorSectionId>(DEFAULT_SECTION_ORDER);
const VALID_SUB_IDS = new Set<MonitoringSubId>(INITIAL_MONITORING_SUB.order);

export function loadDocumentFromStorage(storage: Storage | null | undefined): UklUplDocument {
  if (!storage) {
    return createInitialDocument();
  }
  try {
    const raw = storage.getItem(STORAGE_KEY) ?? storage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return createInitialDocument();
    const parsed = JSON.parse(raw) as Partial<UklUplDocument>;
    const base = createInitialDocument();
    const hasModernCover = parsed.cover && Array.isArray(parsed.cover.details);

    const parsedOrder = Array.isArray(parsed.sectionOrder)
      ? (parsed.sectionOrder.filter((id): id is MajorSectionId => VALID_MAJOR_IDS.has(id)) as MajorSectionId[])
      : [];
    const mergedSectionOrder: MajorSectionId[] = [
      ...parsedOrder,
      ...DEFAULT_SECTION_ORDER.filter((id) => !parsedOrder.includes(id)),
    ];

    const pSub = parsed.section6?.monitoringSub;
    const pSubOrder = Array.isArray(pSub?.order)
      ? (pSub.order.filter((id): id is MonitoringSubId => VALID_SUB_IDS.has(id)) as MonitoringSubId[])
      : [];
    const mergedSubOrder: MonitoringSubId[] = [
      ...pSubOrder,
      ...INITIAL_MONITORING_SUB.order.filter((id) => !pSubOrder.includes(id)),
    ];

    const mergedSubMeta = { ...base.section6.monitoringSub.meta };
    for (const id of INITIAL_MONITORING_SUB.order) {
      if (pSub?.meta?.[id]) {
        mergedSubMeta[id] = { ...mergedSubMeta[id], ...pSub.meta[id] };
      }
    }

    return {
      ...base,
      sectionOrder: mergedSectionOrder,
      cover: hasModernCover
        ? {
            ...base.cover,
            ...parsed.cover,
            details: parsed.cover!.details,
          }
        : {
            ...base.cover,
            enabled: parsed.cover?.enabled ?? base.cover.enabled,
          },
      kataPengantar: {
        ...base.kataPengantar,
        ...(parsed.kataPengantar ?? {}),
        paragraphs: parsed.kataPengantar?.paragraphs ?? base.kataPengantar.paragraphs,
      },
      toc: {
        ...base.toc,
        ...(parsed.toc ?? {}),
        autoSync: parsed.toc?.autoSync ?? base.toc.autoSync,
        entries: parsed.toc?.entries ?? base.toc.entries,
      },
      frontLists: {
        ...base.frontLists,
        ...(parsed.frontLists ?? {}),
        gambarEntries: parsed.frontLists?.gambarEntries ?? base.frontLists.gambarEntries,
        tabelEntries: parsed.frontLists?.tabelEntries ?? base.frontLists.tabelEntries,
      },
      structureHeadings: {
        ...base.structureHeadings,
        ...(parsed.structureHeadings ?? {}),
      },
      appendix: {
        ...base.appendix,
        ...(parsed.appendix ?? {}),
        lampiranItems: parsed.appendix?.lampiranItems ?? base.appendix.lampiranItems,
        labPages:
          Array.isArray(parsed.appendix?.labPages) && parsed.appendix.labPages.length > 0
            ? parsed.appendix.labPages
            : base.appendix.labPages,
        fotoEnabled: parsed.appendix?.fotoEnabled ?? base.appendix.fotoEnabled,
        fotoSlots:
          Array.isArray(parsed.appendix?.fotoSlots) && parsed.appendix.fotoSlots.length > 0
            ? parsed.appendix.fotoSlots
            : base.appendix.fotoSlots,
      },
      kopSurat: { ...base.kopSurat, ...(parsed.kopSurat ?? {}) },
      header: { ...base.header, ...(parsed.header ?? {}) },
      section1: { ...base.section1, ...(parsed.section1 ?? {}) },
      section2: {
        ...base.section2,
        ...(parsed.section2 ?? {}),
        petaLokasiImageDataUri:
          parsed.section2?.petaLokasiImageDataUri ?? base.section2.petaLokasiImageDataUri,
      },
      section3: { ...base.section3, ...(parsed.section3 ?? {}) },
      section4: { ...base.section4, ...(parsed.section4 ?? {}) },
      section5: { ...base.section5, ...(parsed.section5 ?? {}) },
      section6: {
        ...base.section6,
        ...(parsed.section6 ?? {}),
        petaPemantauanEvidence: {
          ...base.section6.petaPemantauanEvidence,
          ...(parsed.section6?.petaPemantauanEvidence ?? {}),
          photos:
            parsed.section6?.petaPemantauanEvidence?.photos ??
            base.section6.petaPemantauanEvidence.photos,
        },
        monitoringSub: {
          order: mergedSubOrder,
          meta: mergedSubMeta,
          limbahKayu: {
            ...base.section6.monitoringSub.limbahKayu,
            ...(pSub?.limbahKayu ?? {}),
            evidence: {
              ...base.section6.monitoringSub.limbahKayu.evidence,
              ...(pSub?.limbahKayu?.evidence ?? {}),
              photos:
                pSub?.limbahKayu?.evidence?.photos ??
                base.section6.monitoringSub.limbahKayu.evidence.photos,
            },
          },
          sampah: {
            ...base.section6.monitoringSub.sampah,
            ...(pSub?.sampah ?? {}),
            mou: {
              ...base.section6.monitoringSub.sampah.mou,
              ...(pSub?.sampah?.mou ?? {}),
            },
            evidence: {
              ...base.section6.monitoringSub.sampah.evidence,
              ...(pSub?.sampah?.evidence ?? {}),
              photos:
                pSub?.sampah?.evidence?.photos ??
                base.section6.monitoringSub.sampah.evidence.photos,
            },
          },
          udaraAmbien: {
            ...base.section6.monitoringSub.udaraAmbien,
            ...(pSub?.udaraAmbien ?? {}),
            evidence: {
              ...base.section6.monitoringSub.udaraAmbien.evidence,
              ...(pSub?.udaraAmbien?.evidence ?? {}),
              photos:
                pSub?.udaraAmbien?.evidence?.photos ??
                base.section6.monitoringSub.udaraAmbien.evidence.photos,
            },
          },
          udaraKerja: {
            ...base.section6.monitoringSub.udaraKerja,
            ...(pSub?.udaraKerja ?? {}),
            evidence: {
              ...base.section6.monitoringSub.udaraKerja.evidence,
              ...(pSub?.udaraKerja?.evidence ?? {}),
              photos:
                pSub?.udaraKerja?.evidence?.photos ??
                base.section6.monitoringSub.udaraKerja.evidence.photos,
            },
          },
          airLimbah: {
            ...base.section6.monitoringSub.airLimbah,
            ...(pSub?.airLimbah ?? {}),
            evidence: {
              ...base.section6.monitoringSub.airLimbah.evidence,
              ...(pSub?.airLimbah?.evidence ?? {}),
              photos:
                pSub?.airLimbah?.evidence?.photos ??
                base.section6.monitoringSub.airLimbah.evidence.photos,
            },
          },
          neracaB3: {
            ...base.section6.monitoringSub.neracaB3,
            ...(pSub?.neracaB3 ?? {}),
          },
          tpsB3: {
            ...base.section6.monitoringSub.tpsB3,
            ...(pSub?.tpsB3 ?? {}),
            evidence: {
              ...base.section6.monitoringSub.tpsB3.evidence,
              ...(pSub?.tpsB3?.evidence ?? {}),
              photos:
                pSub?.tpsB3?.evidence?.photos ??
                base.section6.monitoringSub.tpsB3.evidence.photos,
            },
          },
        },
      },
      section7: { ...base.section7, ...(parsed.section7 ?? {}) },
    };
  } catch {
    return createInitialDocument();
  }
}
