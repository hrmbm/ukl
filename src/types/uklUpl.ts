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

export interface PhotoSlot {
  id: string;
  caption: string;
  koordinat: string;
  tanggal: string;
  imageDataUri?: string;
}

export interface MonitoringEvidence {
  lokasi: string;
  titikKoordinat: string;
  tanggalPemantauan: string;
  photos: PhotoSlot[];
}

export interface MouDocumentData {
  nomorMou: string;
  pihakKedua: string;
  masaBerlaku: string;
  keterangan: string;
  fileName: string;
  imageDataUri?: string;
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
  isianPelaporan?: string;
}

export interface PengelolaanPabrikRow {
  id: string;
  isGroupHeader?: boolean;
  upayaPengelolaan: string;
  adaTidak: string;
  jelaskanSingkat: string;
  isianPelaporan?: string;
}

export interface PemantauanPabrikRow {
  id: string;
  komponen: string;
  aspek: string;
  caraMemantau: string;
  frekuensi: string;
  pelaksana: string;
  kegunaan: string;
  isianPelaporan?: string;
}

export interface LimbahKayuRow {
  id: string;
  tanggalPengeluaran: string;
  jenisLimbahPadat: string;
  jumlahKg: string;
}

export interface PengelolaanSampahRow {
  id: string;
  jenisSampah: string;
  tataKelola: string;
  ritmePengiriman: string;
}

export interface PemantauanBakuMutuRow {
  id: string;
  no: string;
  parameter: string;
  bakumutu: string;
  statusMemenuhi: string;
}

export interface NeracaB3Row {
  id: string;
  no: string;
  jenisLimbahB3: string;
  kodeLimbah: string;
  sumber: string;
  saldoAwalKg: string;
  dihasilkanKg: string;
  diserahkanKg: string;
  sisaTpsKg: string;
  pihakKetiga: string;
}

export interface PemantauanTpsB3Row {
  id: string;
  no: string;
  namaLimbahB3: string;
  sumber: string;
  jumlahAktual: string;
  masaSimpan: string;
  tanggalPengangkutan: string;
}

export type MonitoringSubId =
  | 'limbahKayu'
  | 'sampah'
  | 'udaraAmbien'
  | 'udaraKerja'
  | 'airLimbah'
  | 'neracaB3'
  | 'tpsB3';

export interface MonitoringSubMeta {
  id: MonitoringSubId;
  enabled: boolean;
  code: string;
  title: string;
}

export interface MonitoringSubSectionsData {
  order: MonitoringSubId[];
  meta: Record<MonitoringSubId, MonitoringSubMeta>;
  limbahKayu: {
    serbukTitle: string;
    serbukRows: LimbahKayuRow[];
    potonganTitle: string;
    potonganRows: LimbahKayuRow[];
    evidence: MonitoringEvidence;
  };
  sampah: {
    rows: PengelolaanSampahRow[];
    mou: MouDocumentData;
    evidence: MonitoringEvidence;
  };
  udaraAmbien: {
    bakumutuHeader: string;
    rows: PemantauanBakuMutuRow[];
    evidence: MonitoringEvidence;
  };
  udaraKerja: {
    bakumutuHeader: string;
    rows: PemantauanBakuMutuRow[];
    evidence: MonitoringEvidence;
  };
  airLimbah: {
    bakumutuHeader: string;
    rows: PemantauanBakuMutuRow[];
    evidence: MonitoringEvidence;
  };
  neracaB3: {
    periode: string;
    catatan: string;
    rows: NeracaB3Row[];
  };
  tpsB3: {
    rows: PemantauanTpsB3Row[];
    evidence: MonitoringEvidence;
  };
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
  autoSync: boolean;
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

export interface LabAttachmentPage {
  id: string;
  enabled: boolean;
  code: string;
  title: string;
  subReference: string;
  labName: string;
  certificateNo: string;
  testDate: string;
  titikKoordinat: string;
  summaryNotes: string;
  photos: PhotoSlot[];
}

export interface AppendixData {
  enabled: boolean;
  lampiranHeading: string;
  lampiranIntro: string;
  lampiranItems: string[];
  labPages: LabAttachmentPage[];
  fotoEnabled: boolean;
  fotoHeading: string;
  fotoIntro: string;
  fotoSlots: PhotoSlot[];
}

export type MajorSectionId =
  | 'bab1_identitas'
  | 'bab1_lokasi'
  | 'bab1_kualitas'
  | 'bab1_proses'
  | 'bab1_kapasitas'
  | 'bab1_sarana'
  | 'bab2_dampak'
  | 'bab2_pengelolaan'
  | 'bab2_pengelolaan_pabrik'
  | 'bab2_pemantauan'
  | 'bab2_pemantauan_sub'
  | 'bab2_pemantauan_pabrik'
  | 'bab3_pelaporan'
  | 'bab3_pernyataan'
  | 'lampiran_lab';

export interface UklUplDocument {
  sectionOrder: MajorSectionId[];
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
    petaLokasiCaption: string;
    petaLokasiKoordinat: string;
    petaLokasiImageDataUri?: string;
    subBHeading: string;
    geoIntro: string;
    geoBorders: string[];
    orbitasiIntro: string;
    orbitasiTitle: string;
    orbitasiRows: GenericRow[];
    subCHeading: string;
    legacyBaselineEnabled: boolean;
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
    enabled: boolean;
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
    dampakEnabled: boolean;
    subAHeading: string;
    dampakRows: DampakTerjadiRow[];
    subBHeading: string;
    subB1Heading: string;
    matriksPengelolaanRows: MatrixLimbahRow[];
    pengelolaanPabrikEnabled: boolean;
    subB2Heading: string;
    pengelolaanPabrikRows: PengelolaanPabrikRow[];
    subCHeading: string;
    subC1Heading: string;
    matriksPemantauanRows: MatrixLimbahRow[];
    matriksPemantauanAttachment: string;
    petaPemantauanEvidence: MonitoringEvidence;
    pemantauanPabrikEnabled: boolean;
    subC2Heading: string;
    pemantauanPabrikRows: PemantauanPabrikRow[];
    monitoringSub: MonitoringSubSectionsData;
  };
  section7: {
    enabled: boolean;
    heading: string;
    subAHeading: string;
    pelaporanIntro: string;
    tembusan: string[];
    materiHeading: string;
    materiItems: string[];
    frekuensiHeading: string;
    frekuensiText: string;
    pernyataanEnabled: boolean;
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
