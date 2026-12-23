import type { UklUplDocument } from '../types/uklUpl';
import {
  INITIAL_APPENDIX,
  INITIAL_COVER,
  INITIAL_FRONT_LISTS,
  INITIAL_KATA_PENGANTAR,
  INITIAL_STRUCTURE_HEADINGS,
  INITIAL_TOC,
} from './coverAndToc';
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

export function createInitialDocument(): UklUplDocument {
  return structuredClone({
    showPelaporanColumn: true,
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

export const STORAGE_KEY = 'ukl_upl_draft_mitra_binamandiri_v1';

export function loadDocumentFromStorage(storage: Storage | null | undefined): UklUplDocument {
  if (!storage) {
    return createInitialDocument();
  }
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return createInitialDocument();
    const parsed = JSON.parse(raw) as Partial<UklUplDocument>;
    const base = createInitialDocument();
    const hasModernCover = parsed.cover && Array.isArray(parsed.cover.details);
    return {
      ...base,
      ...parsed,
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
        fotoItems: parsed.appendix?.fotoItems ?? base.appendix.fotoItems,
      },
      kopSurat: { ...base.kopSurat, ...(parsed.kopSurat ?? {}) },
      header: { ...base.header, ...(parsed.header ?? {}) },
      section1: { ...base.section1, ...(parsed.section1 ?? {}) },
      section2: { ...base.section2, ...(parsed.section2 ?? {}) },
      section3: { ...base.section3, ...(parsed.section3 ?? {}) },
      section4: { ...base.section4, ...(parsed.section4 ?? {}) },
      section5: { ...base.section5, ...(parsed.section5 ?? {}) },
      section6: { ...base.section6, ...(parsed.section6 ?? {}) },
      section7: { ...base.section7, ...(parsed.section7 ?? {}) },
    };
  } catch {
    return createInitialDocument();
  }
}
