export interface KopSuratData {
  companyName: string;
  addressLine: string;
  phoneFaxLine: string;
  emailLabel: string;
  emailAddress: string;
  footerLeft: string;
  footerCompany: string;
}

export interface KeyValueItem {
  id: string;
  code: string;
  label: string;
  value: string;
}

export interface FlowchartStep {
  id: string;
  stepName: string;
  impactNote?: string;
}

export interface FlowchartGroup {
  id: string;
  title: string;
  enabled: boolean;
  steps: FlowchartStep[];
}

export interface NarrativeProcessItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface NeracaAirData {
  sumurDalamLabel: string;
  sumurDalamValue: string;
  prosesProduksiLabel: string;
  prosesProduksiValue: string;
  menguapLabel: string;
  menguapValue: string;
  limbahCairLabel: string;
  limbahCairValue: string;
  domestikLabel: string;
  domestikValue: string;
  konsumsiLabel: string;
  konsumsiValue: string;
  sanitasiLabel: string;
  sanitasiValue: string;
  septictankLabel: string;
  septictankValue: string;
  saluranLainValue: string;
  saluranUmumLabel: string;
  tamanLabel: string;
  tamanValue: string;
}

export interface GenericRow {
  id: string;
  isGroupHeader?: boolean;
  isTotalRow?: boolean;
  cells: string[];
}

export interface DampakTerjadiRow {
  id: string;
  isGroupHeader?: boolean;
  sumberDampak: string;
  jenisDampak: string;
  besaranDampak: string;
  keterangan: string;
}

export interface MatrixLimbahRow {
  id: string;
  no: string;
  dampakDanParameter: string;
  sumberDampak: string;
  tolokUkur: string;
  caraMengelola: string;
  lokasiPengelolaan: string;
  hasilYangDicapai: string;
  tindakanPerbaikan: string;
  isianPelaporan: string;
}

export interface PengelolaanPabrikRow {
  id: string;
  isGroupHeader?: boolean;
  upayaPengelolaan: string;
  adaTidak: string;
  jelaskanSingkat: string;
  isianPelaporan: string;
}

export interface PemantauanPabrikRow {
  id: string;
  komponen: string;
  aspek: string;
  caraMemantau: string;
  frekuensi: string;
  pelaksana: string;
  kegunaan: string;
  isianPelaporan: string;
}

export interface CoverDetailRow {
  id: string;
  label: string;
  value: string;
}

export interface CoverData {
  enabled: boolean;
  headerCompany: string;
  headerLocation: string;
  kicker: string;
  title: string;
  periodTitle: string;
  details: CoverDetailRow[];
  footerLeftLabel: string;
  footerLeftLine1: string;
  footerLeftLine2: string;
  footerRightLabel: string;
  footerRightValue: string;
}

export interface TocEntry {
  id: string;
  code: string;
  title: string;
  pageLabel: string;
  level: 1 | 2;
  targetId?: string;
}

export interface TocData {
  enabled: boolean;
  heading: string;
  colTitleHeader: string;
  colPageHeader: string;
  entries: TocEntry[];
}

export interface KataPengantarData {
  enabled: boolean;
  heading: string;
  paragraphs: string[];
  placeDate: string;
  companyName: string;
  signatoryName: string;
  signatoryRole: string;
}

export interface FrontListEntry {
  id: string;
  code: string;
  title: string;
  pageLabel: string;
}

export interface FrontListsData {
  enabled: boolean;
  gambarHeading: string;
  tabelHeading: string;
  gambarEntries: FrontListEntry[];
  tabelEntries: FrontListEntry[];
}

export interface StructureHeadingsData {
  bab1Heading: string;
  bab1SubAHeading: string;
  bab1SubBHeading: string;
  bab2Heading: string;
  bab2SubAHeading: string;
  bab2SubBHeading: string;
  bab3Heading: string;
}

export interface AppendixData {
  enabled: boolean;
  lampiranHeading: string;
  lampiranIntro: string;
  lampiranItems: string[];
  fotoHeading: string;
  fotoIntro: string;
  fotoItems: string[];
}

export interface UklUplDocument {
  showPelaporanColumn: boolean;
  cover: CoverData;
  kataPengantar: KataPengantarData;
  toc: TocData;
  frontLists: FrontListsData;
  structureHeadings: StructureHeadingsData;
  appendix: AppendixData;
  kopSurat: KopSuratData;
  header: {
    title: string;
    subtitle: string;
    introParagraph: string;
  };
  section1: {
    heading: string;
    items: KeyValueItem[];
    attachments: string[];
  };
  section2: {
    heading: string;
    subAHeading: string;
    adminItems: KeyValueItem[];
    adminAttachment: string;
    subBHeading: string;
    geoIntro: string;
    geoBorders: string[];
    orbitasiIntro: string;
    orbitasiTitle: string;
    orbitasiRows: GenericRow[];
    subCHeading: string;
    airTitle: string;
    airRows: GenericRow[];
    airAttachment: string;
    udaraTitle: string;
    udaraRows: GenericRow[];
    udaraAttachment: string;
    udaraKeteranganTitle: string;
    udaraKeterangan: KeyValueItem[];
    subDHeading: string;
    floraIntro: string;
    floraTitle: string;
    floraRows: GenericRow[];
    floraSource: string;
  };
  section3: {
    heading: string;
    items: KeyValueItem[];
    attachment: string;
  };
  section4: {
    heading: string;
    rows: GenericRow[];
  };
  section5: {
    heading: string;
    subAHeading: string;
    subA1Heading: string;
    flowcharts: FlowchartGroup[];
    subA2Heading: string;
    narratives: NarrativeProcessItem[];
    subBHeading: string;
    subB1Heading: string;
    produksiRows: GenericRow[];
    produksiFootnote: string;
    produksiAttachment: string;
    waktuOperasiHeading: string;
    waktuOperasiItems: KeyValueItem[];
    shiftHeading: string;
    shiftSummary: string;
    shiftItems: KeyValueItem[];
    subB2Heading: string;
    bahanRows: GenericRow[];
    subCHeading: string;
    subC1Heading: string;
    peralatanRows: GenericRow[];
    subC2Heading: string;
    energiRows: GenericRow[];
    subC3Heading: string;
    sumberAirHeading: string;
    sumberAirRows: GenericRow[];
    sumberAirAttachment: string;
    neracaAirHeading: string;
    neracaAir: NeracaAirData;
    subC4Heading: string;
    lahanRows: GenericRow[];
    lahanAttachment1: string;
    peruntukanLahan: KeyValueItem;
    ketinggianTapakHeading: string;
    ketinggianTapakItems: KeyValueItem[];
    statusLahan: KeyValueItem;
    lahanAttachment2: string;
    lahanAttachment3: string;
    subC5Heading: string;
    tenagaKerjaRows: GenericRow[];
    tenagaKerjaAttachment: string;
    subC6Heading: string;
    bbmRows: GenericRow[];
    subC7Heading: string;
    kendaraanRows: GenericRow[];
  };
  section6: {
    heading: string;
    subAHeading: string;
    dampakRows: DampakTerjadiRow[];
    subBHeading: string;
    subB1Heading: string;
    matriksPengelolaanRows: MatrixLimbahRow[];
    subB2Heading: string;
    pengelolaanPabrikRows: PengelolaanPabrikRow[];
    subCHeading: string;
    subC1Heading: string;
    matriksPemantauanRows: MatrixLimbahRow[];
    matriksPemantauanAttachment: string;
    subC2Heading: string;
    pemantauanPabrikRows: PemantauanPabrikRow[];
  };
  section7: {
    heading: string;
    subAHeading: string;
    pelaporanIntro: string;
    tembusan: string[];
    materiHeading: string;
    materiItems: string[];
    frekuensiHeading: string;
    frekuensiText: string;
    subBHeading: string;
    pernyataanIntro: string;
    pernyataanPoints: string[];
    placeDate: string;
    makerStatement: string;
    companySignName: string;
    leftRoleLabel: string;
    leftName: string;
    leftTitle: string;
    rightName: string;
    rightRole1: string;
    rightRole2: string;
  };
}
