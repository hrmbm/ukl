import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  ImageRun,
  Packer,
  PageBreak,
  PageNumber,
  PageOrientation,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
  convertMillimetersToTwip,
} from 'docx';
import {
  MITRA_LOGO_TEAL_PNG_B64,
  base64ToUint8Array,
} from '../data/mitraMedia';
import type {
  FlowchartGroup,
  GenericRow,
  KeyValueItem,
  MatrixLimbahRow,
  UklUplDocument,
} from '../types/uklUpl';

const FONT_NAME = 'Arial';

const THIN_BORDER = {
  style: BorderStyle.SINGLE,
  size: 4,
  color: 'CBD5E1',
} as const;

const OUTER_BORDER = {
  style: BorderStyle.SINGLE,
  size: 8,
  color: '094552',
} as const;

const HEADER_DIVIDER = {
  style: BorderStyle.SINGLE,
  size: 4,
  color: '155B6B',
} as const;

const TABLE_BORDERS = {
  top: OUTER_BORDER,
  bottom: OUTER_BORDER,
  left: OUTER_BORDER,
  right: OUTER_BORDER,
  insideHorizontal: THIN_BORDER,
  insideVertical: THIN_BORDER,
} as const;

const NO_BORDERS = {
  top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
} as const;

function textRunsFromLines(
  text: string,
  options: { bold?: boolean; italics?: boolean; size?: number; color?: string } = {},
): TextRun[] {
  const lines = text.split('\n');
  const runs: TextRun[] = [];
  lines.forEach((line, idx) => {
    runs.push(
      new TextRun({
        text: line,
        font: FONT_NAME,
        size: options.size ?? 19, // 9.5pt
        bold: options.bold,
        italics: options.italics,
        color: options.color ?? '0F172A',
        break: idx > 0 ? 1 : undefined,
      }),
    );
  });
  return runs;
}

function makeParagraph(
  text: string,
  options: {
    bold?: boolean;
    italics?: boolean;
    size?: number;
    align?: (typeof AlignmentType)[keyof typeof AlignmentType];
    spaceBefore?: number;
    spaceAfter?: number;
    indentLeft?: number;
  } = {},
): Paragraph {
  return new Paragraph({
    alignment: options.align ?? AlignmentType.LEFT,
    spacing: {
      before: options.spaceBefore ?? 40,
      after: options.spaceAfter ?? 60,
      line: 260,
    },
    indent: options.indentLeft ? { left: options.indentLeft } : undefined,
    children: textRunsFromLines(text, {
      bold: options.bold,
      italics: options.italics,
      size: options.size ?? 20,
    }),
  });
}

function makeColoredParagraph(
  text: string,
  color: string,
  options: {
    bold?: boolean;
    italics?: boolean;
    size?: number;
    align?: (typeof AlignmentType)[keyof typeof AlignmentType];
    spaceBefore?: number;
    spaceAfter?: number;
  } = {},
): Paragraph {
  return new Paragraph({
    alignment: options.align ?? AlignmentType.LEFT,
    spacing: {
      before: options.spaceBefore ?? 0,
      after: options.spaceAfter ?? 0,
      line: 250,
    },
    children: textRunsFromLines(text, {
      bold: options.bold,
      italics: options.italics,
      size: options.size ?? 18,
      color,
    }),
  });
}

function makeHeader(doc: UklUplDocument): Header {
  const { kopSurat } = doc;
  return new Header({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 20 },
        children: [
          new TextRun({
            text: kopSurat.companyName,
            font: FONT_NAME,
            size: 32, // 16pt
            bold: true,
            color: '000000',
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 15 },
        children: [
          new TextRun({
            text: kopSurat.addressLine,
            font: FONT_NAME,
            size: 19, // 9.5pt
            color: '111827',
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 15 },
        children: [
          new TextRun({
            text: kopSurat.phoneFaxLine,
            font: FONT_NAME,
            size: 19,
            color: '111827',
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 120 },
        border: {
          bottom: {
            style: BorderStyle.SINGLE,
            size: 18,
            color: '000000',
            space: 4,
          },
        },
        children: [
          new TextRun({
            text: `${kopSurat.emailLabel} `,
            font: FONT_NAME,
            size: 19,
            color: '111827',
          }),
          new TextRun({
            text: kopSurat.emailAddress,
            font: FONT_NAME,
            size: 19,
            color: '1D4ED8',
            underline: {},
          }),
        ],
      }),
    ],
  });
}

function makeFooter(doc: UklUplDocument): Footer {
  return new Footer({
    children: [
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: {
          ...NO_BORDERS,
          top: { style: BorderStyle.SINGLE, size: 4, color: '94A3B8' },
        },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 70, type: WidthType.PERCENTAGE },
                borders: NO_BORDERS,
                margins: { top: 60, bottom: 0, left: 0, right: 0 },
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: `${doc.kopSurat.footerLeft} — ${doc.kopSurat.footerCompany}`,
                        font: FONT_NAME,
                        size: 16,
                        color: '475569',
                      }),
                    ],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 30, type: WidthType.PERCENTAGE },
                borders: NO_BORDERS,
                margins: { top: 60, bottom: 0, left: 0, right: 0 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [
                      new TextRun({ text: 'Halaman ', font: FONT_NAME, size: 16, color: '475569' }),
                      new TextRun({ children: [PageNumber.CURRENT], font: FONT_NAME, size: 16, color: '475569' }),
                      new TextRun({ text: ' dari ', font: FONT_NAME, size: 16, color: '475569' }),
                      new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT_NAME, size: 16, color: '475569' }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function makeCell(
  text: string,
  options: {
    bold?: boolean;
    italics?: boolean;
    size?: number;
    color?: string;
    align?: (typeof AlignmentType)[keyof typeof AlignmentType];
    shading?: string;
    rowSpan?: number;
    columnSpan?: number;
    widthPct?: number;
    isHeader?: boolean;
  } = {},
): TableCell {
  const isHeader = options.isHeader ?? false;
  return new TableCell({
    rowSpan: options.rowSpan,
    columnSpan: options.columnSpan,
    width: options.widthPct ? { size: options.widthPct, type: WidthType.PERCENTAGE } : undefined,
    verticalAlign: options.shading || isHeader ? VerticalAlign.CENTER : VerticalAlign.TOP,
    shading: options.shading ? { type: ShadingType.CLEAR, fill: options.shading } : undefined,
    borders: isHeader
      ? {
          left: HEADER_DIVIDER,
          right: HEADER_DIVIDER,
          top: HEADER_DIVIDER,
          bottom: HEADER_DIVIDER,
        }
      : undefined,
    margins: { top: 65, bottom: 65, left: 95, right: 95 },
    children: [
      new Paragraph({
        alignment: options.align ?? AlignmentType.LEFT,
        spacing: { before: 0, after: 0, line: 230 },
        children: textRunsFromLines(text || ' ', {
          bold: options.bold,
          italics: options.italics,
          size: options.size ?? 17,
          color: options.color ?? (isHeader ? 'FFFFFF' : '0F172A'),
        }),
      }),
    ],
  });
}

function makeKvTable(items: KeyValueItem[], indentLeft = 340): Table {
  return new Table({
    width: { size: 95, type: WidthType.PERCENTAGE },
    indent: { size: indentLeft, type: WidthType.DXA },
    borders: NO_BORDERS,
    rows: items.map(
      (item) =>
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 5, type: WidthType.PERCENTAGE },
              borders: NO_BORDERS,
              margins: { top: 20, bottom: 20, left: 20, right: 20 },
              children: [makeParagraph(item.code, { size: 19, spaceBefore: 0, spaceAfter: 0 })],
            }),
            new TableCell({
              width: { size: 42, type: WidthType.PERCENTAGE },
              borders: NO_BORDERS,
              margins: { top: 20, bottom: 20, left: 20, right: 20 },
              children: [makeParagraph(item.label, { size: 19, spaceBefore: 0, spaceAfter: 0 })],
            }),
            new TableCell({
              width: { size: 3, type: WidthType.PERCENTAGE },
              borders: NO_BORDERS,
              margins: { top: 20, bottom: 20, left: 20, right: 20 },
              children: [makeParagraph(':', { size: 19, spaceBefore: 0, spaceAfter: 0 })],
            }),
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              borders: NO_BORDERS,
              margins: { top: 20, bottom: 20, left: 20, right: 20 },
              children: [makeParagraph(item.value, { size: 19, spaceBefore: 0, spaceAfter: 0 })],
            }),
          ],
        }),
    ),
  });
}

function makeSimpleDataTable(
  headers: string[],
  rows: GenericRow[],
  centerCols: number[] = [],
  rightCols: number[] = [],
  colWidths?: number[],
): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: headers.map((h, i) =>
          makeCell(h, {
            bold: true,
            align: AlignmentType.CENTER,
            shading: '094552',
            isHeader: true,
            size: 17,
            widthPct: colWidths?.[i],
          }),
        ),
      }),
      ...rows.map((row, rIdx) => {
        if (row.isGroupHeader) {
          return new TableRow({
            cantSplit: true,
            children: [
              makeCell(row.cells[0] ?? '', {
                bold: true,
                shading: 'E6F0F2',
                color: '094552',
                columnSpan: headers.length,
                size: 17,
              }),
            ],
          });
        }
        return new TableRow({
          cantSplit: true,
          children: row.cells.slice(0, headers.length).map((cell, idx) =>
            makeCell(cell, {
              bold: row.isTotalRow,
              color: row.isTotalRow ? '094552' : undefined,
              shading: row.isTotalRow ? 'EBF3F5' : rIdx % 2 === 1 ? 'F8FAFC' : undefined,
              align: rightCols.includes(idx)
                ? AlignmentType.RIGHT
                : centerCols.includes(idx)
                  ? AlignmentType.CENTER
                  : AlignmentType.LEFT,
              widthPct: colWidths?.[idx],
            }),
          ),
        });
      }),
    ],
  });
}

function makeFlowchartTable(group: FlowchartGroup): Table {
  return new Table({
    width: { size: 95, type: WidthType.PERCENTAGE },
    indent: { size: 340, type: WidthType.DXA },
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: [
          makeCell('No.', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 8 }),
          makeCell('Tahapan Proses', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 50 }),
          makeCell('Potensi Dampak / Limbah', {
            bold: true,
            align: AlignmentType.CENTER,
            shading: '094552',
            isHeader: true,
            widthPct: 42,
          }),
        ],
      }),
      ...group.steps.map(
        (step, idx) =>
          new TableRow({
            cantSplit: true,
            children: [
              makeCell(String(idx + 1), {
                align: AlignmentType.CENTER,
                bold: true,
                color: '094552',
                shading: idx % 2 === 1 ? 'F8FAFC' : undefined,
                widthPct: 8,
              }),
              makeCell(step.stepName, {
                bold: true,
                shading: idx % 2 === 1 ? 'F8FAFC' : undefined,
                widthPct: 50,
              }),
              makeCell(step.impactNote || '-', {
                shading: idx % 2 === 1 ? 'F8FAFC' : undefined,
                widthPct: 42,
              }),
            ],
          }),
      ),
    ],
  });
}

function makeMatrixLimbahTable(
  rows: MatrixLimbahRow[],
  mode: 'pengelolaan' | 'pemantauan',
  showPelaporan: boolean,
): Table {
  const col5Title = mode === 'pengelolaan' ? 'Cara/Teknik Mengelola' : 'Cara/Teknik Memantau';
  const groupTitle = mode === 'pengelolaan' ? 'Upaya Pengelolaan' : 'Upaya Pemantauan';
  const colSpan = showPelaporan ? 5 : 4;
  const widths = showPelaporan
    ? [4, 11, 16, 14, 15, 9, 11, 8, 12]
    : [4, 12, 19, 15, 18, 11, 11, 10];

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: [
          makeCell('No.', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: widths[0] }),
          makeCell('Dampak Lingkungan Yang Harus Dikelola Serta Parameternya', {
            bold: true,
            align: AlignmentType.CENTER,
            shading: '094552',
            isHeader: true,
            rowSpan: 2,
            widthPct: widths[1],
          }),
          makeCell('Sumber Dampak', {
            bold: true,
            align: AlignmentType.CENTER,
            shading: '094552',
            isHeader: true,
            rowSpan: 2,
            widthPct: widths[2],
          }),
          makeCell('Tolok Ukur', {
            bold: true,
            align: AlignmentType.CENTER,
            shading: '094552',
            isHeader: true,
            rowSpan: 2,
            widthPct: widths[3],
          }),
          makeCell(groupTitle, {
            bold: true,
            align: AlignmentType.CENTER,
            shading: '094552',
            isHeader: true,
            columnSpan: colSpan,
          }),
        ],
      }),
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: [
          makeCell(col5Title, { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: widths[4] }),
          makeCell('Lokasi Pengelolaan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: widths[5] }),
          makeCell('Hasil Yang Dicapai', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: widths[6] }),
          makeCell('Tindakan Perbaikan Pengelolaan', {
            bold: true,
            align: AlignmentType.CENTER,
            shading: '094552',
            isHeader: true,
            widthPct: widths[7],
          }),
          ...(showPelaporan
            ? [
                makeCell('Isi Pelaporan / Realisasi', {
                  bold: true,
                  align: AlignmentType.CENTER,
                  shading: '0D5B6B',
                  isHeader: true,
                  widthPct: widths[8],
                }),
              ]
            : []),
        ],
      }),
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: Array.from({ length: showPelaporan ? 9 : 8 }, (_, idx) =>
          makeCell(String(idx + 1), {
            bold: true,
            align: AlignmentType.CENTER,
            shading: 'E6F0F2',
            color: '094552',
            size: 16,
            widthPct: widths[idx],
          }),
        ),
      }),
      ...rows.map(
        (r, rIdx) =>
          new TableRow({
            cantSplit: true,
            children: [
              makeCell(r.no, { align: AlignmentType.CENTER, bold: true, color: '094552', shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, size: 16, widthPct: widths[0] }),
              makeCell(r.dampakDanParameter, { bold: Boolean(r.dampakDanParameter), shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, size: 16, widthPct: widths[1] }),
              makeCell(r.sumberDampak, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, size: 16, widthPct: widths[2] }),
              makeCell(r.tolokUkur, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, size: 16, widthPct: widths[3] }),
              makeCell(r.caraMengelola, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, size: 16, widthPct: widths[4] }),
              makeCell(r.lokasiPengelolaan, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, size: 16, widthPct: widths[5] }),
              makeCell(r.hasilYangDicapai, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, size: 16, widthPct: widths[6] }),
              makeCell(r.tindakanPerbaikan, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, size: 16, widthPct: widths[7] }),
              ...(showPelaporan
                ? [makeCell(r.isianPelaporan || '\n', { size: 16, shading: 'F4FAFC', widthPct: widths[8] })]
                : []),
            ],
          }),
      ),
    ],
  });
}

export function generateDocxDocument(doc: UklUplDocument): Document {
  const showPel = doc.showPelaporanColumn;
  const header = makeHeader(doc);
  const footer = makeFooter(doc);

  const portraitPageProps = {
    size: {
      width: convertMillimetersToTwip(210),
      height: convertMillimetersToTwip(297),
      orientation: PageOrientation.PORTRAIT,
    },
    margin: {
      top: convertMillimetersToTwip(34),
      bottom: convertMillimetersToTwip(18),
      left: convertMillimetersToTwip(18),
      right: convertMillimetersToTwip(18),
      header: convertMillimetersToTwip(10),
      footer: convertMillimetersToTwip(10),
    },
  };

  const landscapePageProps = {
    size: {
      width: convertMillimetersToTwip(210),
      height: convertMillimetersToTwip(297),
      orientation: PageOrientation.LANDSCAPE,
    },
    margin: {
      top: convertMillimetersToTwip(34),
      bottom: convertMillimetersToTwip(16),
      left: convertMillimetersToTwip(14),
      right: convertMillimetersToTwip(14),
      header: convertMillimetersToTwip(10),
      footer: convertMillimetersToTwip(8),
    },
  };

  const struct = doc.structureHeadings;

  // Section 1 Children (Portrait: BAB I PENDAHULUAN -> BAB II.A Dampak)
  const s1Children: (Paragraph | Table)[] = [
    makeColoredParagraph(struct.bab1Heading, '094552', { bold: true, size: 24, align: AlignmentType.CENTER, spaceBefore: 40, spaceAfter: 160 }),
    makeParagraph(doc.header.introParagraph, { align: AlignmentType.JUSTIFIED, size: 20, spaceAfter: 160 }),

    makeColoredParagraph(struct.bab1SubAHeading, '094552', { bold: true, size: 21, spaceBefore: 80, spaceAfter: 80 }),
    makeParagraph(doc.section1.heading, { bold: true, size: 20, indentLeft: 160, spaceBefore: 80, spaceAfter: 80 }),
    makeKvTable(doc.section1.items),
    ...doc.section1.attachments.map((att) =>
      makeParagraph(att, { italics: true, size: 18, indentLeft: 340, spaceBefore: 40, spaceAfter: 20 }),
    ),

    makeParagraph(doc.section3.heading, { bold: true, size: 20, indentLeft: 160, spaceBefore: 140 }),
    makeKvTable(doc.section3.items),
    makeParagraph(doc.section3.attachment, { italics: true, size: 18, indentLeft: 340, spaceAfter: 120 }),

    makeParagraph(doc.section4.heading, { bold: true, size: 20, indentLeft: 160, spaceBefore: 120 }),
    makeSimpleDataTable(['Jenis Kegiatan', 'Jadwal Waktu'], doc.section4.rows, [1], [], [60, 40]),

    makeColoredParagraph(struct.bab1SubBHeading, '094552', { bold: true, size: 21, spaceBefore: 180, spaceAfter: 80 }),
    makeParagraph(doc.section2.heading, { bold: true, size: 20, indentLeft: 160, spaceBefore: 80, spaceAfter: 60 }),
    makeParagraph(doc.section2.subAHeading, { bold: true, size: 20, indentLeft: 240 }),
    makeKvTable(doc.section2.adminItems, 480),
    makeParagraph(doc.section2.adminAttachment, { italics: true, size: 18, indentLeft: 340, spaceAfter: 100 }),

    makeParagraph(doc.section2.subBHeading, { bold: true, size: 20, indentLeft: 240 }),
    makeParagraph(doc.section2.geoIntro, { align: AlignmentType.JUSTIFIED, size: 20, indentLeft: 340 }),
    ...doc.section2.geoBorders.map((b) =>
      makeParagraph(`•  ${b}`, { size: 19, indentLeft: 520, spaceBefore: 15, spaceAfter: 15 }),
    ),
    makeParagraph(doc.section2.orbitasiIntro, { size: 20, indentLeft: 340, spaceBefore: 80 }),
    makeParagraph(`›  ${doc.section2.orbitasiTitle}`, { bold: true, size: 19, indentLeft: 340, spaceAfter: 60 }),
    makeSimpleDataTable(['Orbitasi dan Jarak Tempuh', 'Keterangan'], doc.section2.orbitasiRows, [1], [], [75, 25]),

    makeParagraph(doc.section2.subCHeading, { bold: true, size: 20, indentLeft: 240, spaceBefore: 140 }),
    makeParagraph(doc.section2.airTitle, { bold: true, size: 19, indentLeft: 340 }),
    makeSimpleDataTable(
      ['Parameter', 'Satuan', 'Sumur Perusahaan', 'BM Air Bersih\nPermenkes Nomor :\n416/Menkes/Per/IX/1990'],
      doc.section2.airRows,
      [1, 2, 3],
      [],
      [34, 16, 22, 28],
    ),
    makeParagraph(doc.section2.airAttachment, { italics: true, size: 18, indentLeft: 340, spaceAfter: 100 }),

    makeParagraph(doc.section2.udaraTitle, { bold: true, size: 19, indentLeft: 340 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('Parameter', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 24 }),
            makeCell('Satuan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 12 }),
            makeCell('Lingkungan Kerja', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 14 }),
            makeCell('Ambient', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, columnSpan: 2 }),
            makeCell('B M L', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, columnSpan: 2 }),
          ],
        }),
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('Up Win', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 12 }),
            makeCell('Down Win', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 12 }),
            makeCell('Lingkungan kerja', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 14 }),
            makeCell('Ambient', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 12 }),
          ],
        }),
        ...doc.section2.udaraRows.map((row, rIdx) =>
          row.isGroupHeader
            ? new TableRow({
                cantSplit: true,
                children: [makeCell(row.cells[0] ?? '', { bold: true, color: '094552', shading: 'E6F0F2', columnSpan: 7 })],
              })
            : new TableRow({
                cantSplit: true,
                children: row.cells.map((cell, idx) =>
                  makeCell(cell, { align: idx === 0 ? AlignmentType.LEFT : AlignmentType.CENTER, shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined }),
                ),
              }),
        ),
      ],
    }),
    makeParagraph(doc.section2.udaraAttachment, { italics: true, size: 18, indentLeft: 340 }),
    makeParagraph(doc.section2.udaraKeteranganTitle, { bold: true, size: 18, indentLeft: 340 }),
    makeKvTable(doc.section2.udaraKeterangan, 340),

    makeParagraph(doc.section2.subDHeading, { bold: true, size: 20, indentLeft: 240, spaceBefore: 140 }),
    makeParagraph(doc.section2.floraIntro, { align: AlignmentType.JUSTIFIED, size: 20, indentLeft: 340 }),
    makeParagraph(doc.section2.floraTitle, { bold: true, size: 19, align: AlignmentType.CENTER, spaceAfter: 60 }),
    makeSimpleDataTable(['Nama Lokal', 'Nama Latin', 'Keterangan', 'Volume'], doc.section2.floraRows, [3], [], [25, 30, 28, 17]),
    makeParagraph(doc.section2.floraSource, { italics: true, size: 18, indentLeft: 340, spaceAfter: 120 }),

    makeParagraph(doc.section5.heading, { bold: true, size: 20, indentLeft: 160, spaceBefore: 160 }),
    makeParagraph(doc.section5.subAHeading, { bold: true, size: 20, indentLeft: 240 }),
    makeParagraph(doc.section5.subA1Heading, { bold: true, size: 19, indentLeft: 340 }),
    ...doc.section5.flowcharts
      .filter((fc) => fc.enabled)
      .flatMap((fc) => [
        makeParagraph(fc.title, { bold: true, size: 19, indentLeft: 340, spaceBefore: 80 }),
        makeFlowchartTable(fc),
      ]),

    makeParagraph(doc.section5.subA2Heading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 140 }),
    ...doc.section5.narratives.flatMap((n) => [
      makeParagraph(`${n.number} ${n.title}`, { bold: true, size: 19, indentLeft: 340, spaceBefore: 80, spaceAfter: 20 }),
      makeParagraph(n.description, { align: AlignmentType.JUSTIFIED, size: 19, indentLeft: 560, spaceBefore: 0, spaceAfter: 60 }),
    ]),

    makeParagraph(doc.section5.subBHeading, { bold: true, size: 20, indentLeft: 240, spaceBefore: 140 }),
    makeParagraph(doc.section5.subB1Heading, { bold: true, size: 19, indentLeft: 340 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('1) Jenis Produksi', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 26 }),
            makeCell('Kapasitas Produksi', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, columnSpan: 2 }),
            makeCell('Sifat Produk', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, columnSpan: 2 }),
            makeCell('Jenis Alat Angkut', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 16 }),
          ],
        }),
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('Izin (unit/thn)', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 15 }),
            makeCell('Riil (unit/tahun)', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 15 }),
            makeCell('Bahan Baku / ½ Jadi', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 16 }),
            makeCell('Jadi', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 12 }),
          ],
        }),
        ...doc.section5.produksiRows.map((row, rIdx) =>
          row.isGroupHeader
            ? new TableRow({
                cantSplit: true,
                children: [makeCell(row.cells[0] ?? '', { bold: true, color: '094552', shading: 'E6F0F2', columnSpan: 6 })],
              })
            : new TableRow({
                cantSplit: true,
                children: row.cells.map((cell, idx) =>
                  makeCell(cell, { align: idx === 0 ? AlignmentType.LEFT : AlignmentType.CENTER, shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined }),
                ),
              }),
        ),
      ],
    }),
    makeParagraph(doc.section5.produksiFootnote, { size: 17, indentLeft: 340, spaceAfter: 20 }),
    makeParagraph(doc.section5.produksiAttachment, { italics: true, size: 18, indentLeft: 340 }),
    makeParagraph(doc.section5.waktuOperasiHeading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 80 }),
    makeKvTable(doc.section5.waktuOperasiItems, 480),
    makeParagraph(`${doc.section5.shiftHeading} ${doc.section5.shiftSummary}`, { bold: true, size: 19, indentLeft: 340, spaceBefore: 60 }),
    makeKvTable(doc.section5.shiftItems, 480),

    makeParagraph(doc.section5.subB2Heading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 140 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('Jenis', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 18 }),
            makeCell('Kapasitas (unit/thn)', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 13 }),
            makeCell('Bentuk Fisik', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 10 }),
            makeCell('Sifat Bahan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 14 }),
            makeCell('Asal Bahan (DN/LN)', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 10 }),
            makeCell('Cara Penyimpanan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 17 }),
            makeCell('Neraca Bahan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, columnSpan: 2 }),
          ],
        }),
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('% Produk', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 9 }),
            makeCell('% Sisa', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 9 }),
          ],
        }),
        ...doc.section5.bahanRows.map((row, rIdx) =>
          row.isGroupHeader
            ? new TableRow({
                cantSplit: true,
                children: [makeCell(row.cells[0] ?? '', { bold: true, color: '094552', shading: 'E6F0F2', columnSpan: 8 })],
              })
            : new TableRow({
                cantSplit: true,
                children: row.cells.map((cell, idx) =>
                  makeCell(cell, { align: [1, 2, 4, 6, 7].includes(idx) ? AlignmentType.CENTER : AlignmentType.LEFT, shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined }),
                ),
              }),
        ),
      ],
    }),

    makeParagraph(doc.section5.subCHeading, { bold: true, size: 20, indentLeft: 240, spaceBefore: 160 }),
    makeParagraph(doc.section5.subC1Heading, { bold: true, size: 19, indentLeft: 340 }),
    makeSimpleDataTable(
      ['Jenis Alat', 'Jumlah Unit', 'Kondisi (%)', 'Negara Pembuat', 'Energi Penggerak', 'Jenis Dampak/Cemaran'],
      doc.section5.peralatanRows,
      [1, 2, 3, 4, 5],
      [],
      [28, 12, 12, 16, 15, 17],
    ),

    makeParagraph(doc.section5.subC2Heading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 140 }),
    makeSimpleDataTable(
      ['Jenis Energi', 'Kapasitas Terpasang', 'Pemakaian per bulan', 'Sumber'],
      doc.section5.energiRows,
      [1, 2, 3],
      [],
      [30, 24, 24, 22],
    ),

    makeParagraph(doc.section5.subC3Heading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 140 }),
    makeParagraph(doc.section5.sumberAirHeading, { bold: true, size: 19, indentLeft: 340 }),
    makeSimpleDataTable(
      ['Jenis Sumber', 'Kapasitas Penggunaan (m³/bulan)', 'Diolah/Tidak', 'Keterangan'],
      doc.section5.sumberAirRows,
      [1, 2, 3],
      [],
      [32, 26, 18, 24],
    ),
    makeParagraph(doc.section5.sumberAirAttachment, { italics: true, size: 18, indentLeft: 340 }),
    makeParagraph(doc.section5.neracaAirHeading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 80 }),
    makeSimpleDataTable(
      ['Aliran Sumber / Distribusi Air', 'Debit / Kapasitas', 'Keterangan Aliran'],
      [
        { id: 'na-1', cells: [doc.section5.neracaAir.sumurDalamLabel, doc.section5.neracaAir.sumurDalamValue, 'Sumber utama air pabrik'] },
        { id: 'na-2', cells: [`  → ${doc.section5.neracaAir.prosesProduksiLabel}`, doc.section5.neracaAir.prosesProduksiValue, `${doc.section5.neracaAir.menguapLabel}: ${doc.section5.neracaAir.menguapValue}; ${doc.section5.neracaAir.limbahCairLabel}: ${doc.section5.neracaAir.limbahCairValue}`] },
        { id: 'na-3', cells: [`  → ${doc.section5.neracaAir.domestikLabel}`, doc.section5.neracaAir.domestikValue, `${doc.section5.neracaAir.konsumsiLabel}: ${doc.section5.neracaAir.konsumsiValue}; ${doc.section5.neracaAir.sanitasiLabel}: ${doc.section5.neracaAir.sanitasiValue} (${doc.section5.neracaAir.septictankLabel} ${doc.section5.neracaAir.septictankValue}, ${doc.section5.neracaAir.saluranLainValue} → ${doc.section5.neracaAir.saluranUmumLabel})`] },
        { id: 'na-4', cells: [`  → ${doc.section5.neracaAir.tamanLabel}`, doc.section5.neracaAir.tamanValue, 'Penyiraman area terbuka & penghijauan'] },
      ],
      [1],
      [],
      [30, 18, 52],
    ),

    makeParagraph(doc.section5.subC4Heading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 140 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('1) Jenis Penggunaan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 44 }),
            makeCell('Luas Areal', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, columnSpan: 2 }),
            makeCell('Keterangan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 32 }),
          ],
        }),
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('m²', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 13 }),
            makeCell('%', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 11 }),
          ],
        }),
        ...doc.section5.lahanRows.map((row, rIdx) =>
          row.isGroupHeader
            ? new TableRow({
                cantSplit: true,
                children: [makeCell(row.cells[0] ?? '', { bold: true, color: '094552', shading: 'E6F0F2', columnSpan: 4 })],
              })
            : new TableRow({
                cantSplit: true,
                children: row.cells.map((cell, idx) =>
                  makeCell(cell, {
                    bold: row.isTotalRow,
                    color: row.isTotalRow ? '094552' : undefined,
                    shading: row.isTotalRow ? 'EBF3F5' : rIdx % 2 === 1 ? 'F8FAFC' : undefined,
                    align: idx === 1 || idx === 2 ? AlignmentType.RIGHT : AlignmentType.LEFT,
                  }),
                ),
              }),
        ),
      ],
    }),
    makeParagraph(doc.section5.lahanAttachment1, { italics: true, size: 18, indentLeft: 340 }),
    makeKvTable([doc.section5.peruntukanLahan], 340),
    makeParagraph(doc.section5.ketinggianTapakHeading, { bold: true, size: 19, indentLeft: 340 }),
    makeKvTable(doc.section5.ketinggianTapakItems, 480),
    makeKvTable([doc.section5.statusLahan], 340),
    makeParagraph(doc.section5.lahanAttachment2, { italics: true, size: 18, indentLeft: 340, spaceAfter: 20 }),
    makeParagraph(doc.section5.lahanAttachment3, { italics: true, size: 18, indentLeft: 340 }),

    makeParagraph(doc.section5.subC5Heading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 140 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('Klasifikasi Pekerja', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, rowSpan: 2, widthPct: 20 }),
            makeCell('Jenis Kelamin', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, columnSpan: 3 }),
            makeCell('Daerah Asal', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, columnSpan: 3 }),
            makeCell('Pendidikan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, columnSpan: 4 }),
          ],
        }),
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: ['Lk', 'W', 'Jml', 'Lokal', 'Komuter Harian', 'WNA', 'SD', 'SLTP', 'SLTA', 'AKD/PT'].map((h) =>
            makeCell(h, { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, size: 16 }),
          ),
        }),
        ...doc.section5.tenagaKerjaRows.map(
          (row, rIdx) =>
            new TableRow({
              cantSplit: true,
              children: row.cells.map((cell, idx) =>
                makeCell(cell, {
                  bold: row.isTotalRow,
                  color: row.isTotalRow ? '094552' : undefined,
                  shading: row.isTotalRow ? 'EBF3F5' : rIdx % 2 === 1 ? 'F8FAFC' : undefined,
                  align: idx === 0 ? AlignmentType.LEFT : AlignmentType.CENTER,
                  size: 16,
                }),
              ),
            }),
        ),
      ],
    }),
    makeParagraph(doc.section5.tenagaKerjaAttachment, { italics: true, size: 18, indentLeft: 340 }),

    makeParagraph(doc.section5.subC6Heading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 120 }),
    makeSimpleDataTable(['Jenis', 'Kebutuhan (unit/bulan)', 'Penanganan Sisa'], doc.section5.bbmRows, [1, 2], [], [35, 30, 35]),

    makeParagraph(doc.section5.subC7Heading, { bold: true, size: 19, indentLeft: 340, spaceBefore: 120 }),
    makeSimpleDataTable(
      ['Penggunaan', 'Jenis Kendaraan', 'Volume/Hari atau Per Waktu Periodik'],
      doc.section5.kendaraanRows,
      [1, 2],
      [],
      [38, 28, 34],
    ),

    new Paragraph({ children: [new PageBreak()] }),
    makeColoredParagraph(struct.bab2Heading, '094552', { bold: true, size: 24, align: AlignmentType.CENTER, spaceBefore: 40, spaceAfter: 140 }),
    makeColoredParagraph(struct.bab2SubAHeading, '094552', { bold: true, size: 21, spaceBefore: 60, spaceAfter: 60 }),
    makeParagraph(doc.section6.heading, { bold: true, size: 20, indentLeft: 160, spaceBefore: 60 }),
    makeParagraph(doc.section6.subAHeading, { bold: true, size: 20, indentLeft: 240 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('SUMBER DAMPAK', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 36 }),
            makeCell('JENIS DAMPAK', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 24 }),
            makeCell('BESARAN DAMPAK', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 14 }),
            makeCell('KETERANGAN', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 26 }),
          ],
        }),
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: ['1', '2', '3', '4'].map((idx) =>
            makeCell(idx, { bold: true, align: AlignmentType.CENTER, shading: 'E6F0F2', color: '094552', size: 16 }),
          ),
        }),
        ...doc.section6.dampakRows.map((row, rIdx) =>
          row.isGroupHeader
            ? new TableRow({
                cantSplit: true,
                children: [makeCell(row.sumberDampak, { bold: true, color: '094552', shading: 'E6F0F2', columnSpan: 4 })],
              })
            : new TableRow({
                cantSplit: true,
                children: [
                  makeCell(row.sumberDampak, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, widthPct: 36 }),
                  makeCell(row.jenisDampak, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, widthPct: 24 }),
                  makeCell(row.besaranDampak, { align: AlignmentType.CENTER, shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, widthPct: 14 }),
                  makeCell(row.keterangan, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, widthPct: 26 }),
                ],
              }),
        ),
      ],
    }),
  ];

  // Section 2 Children (Landscape - Matriks Pengelolaan Limbah)
  const s2Children: (Paragraph | Table)[] = [
    makeParagraph(doc.section6.subBHeading, { bold: true, size: 20, spaceBefore: 40 }),
    makeParagraph(doc.section6.subB1Heading, { bold: true, size: 19, indentLeft: 240, spaceAfter: 80 }),
    makeMatrixLimbahTable(doc.section6.matriksPengelolaanRows, 'pengelolaan', showPel),
  ];

  // Section 3 Children (Portrait - Pengelolaan Pabrik dan Karyawan)
  const s3Children: (Paragraph | Table)[] = [
    makeParagraph(doc.section6.subB2Heading, { bold: true, size: 19, indentLeft: 240, spaceAfter: 80 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('UPAYA PENGELOLAAN', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 44 }),
            makeCell('ADA/TIDAK', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 12 }),
            makeCell('JELASKAN SECARA SINGKAT', {
              bold: true,
              align: AlignmentType.CENTER,
              shading: '094552',
              isHeader: true,
              widthPct: showPel ? 26 : 44,
            }),
            ...(showPel
              ? [makeCell('Isi Pelaporan / Kondisi', { bold: true, align: AlignmentType.CENTER, shading: '0D5B6B', isHeader: true, widthPct: 18 })]
              : []),
          ],
        }),
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: Array.from({ length: showPel ? 4 : 3 }, (_, idx) =>
            makeCell(String(idx + 1), { bold: true, align: AlignmentType.CENTER, shading: 'E6F0F2', color: '094552', size: 16 }),
          ),
        }),
        ...doc.section6.pengelolaanPabrikRows.map((r, rIdx) =>
          r.isGroupHeader
            ? new TableRow({
                cantSplit: true,
                children: [makeCell(r.upayaPengelolaan, { bold: true, color: '094552', shading: 'E6F0F2', columnSpan: showPel ? 4 : 3 })],
              })
            : new TableRow({
                cantSplit: true,
                children: [
                  makeCell(r.upayaPengelolaan, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, widthPct: 44 }),
                  makeCell(r.adaTidak, { align: AlignmentType.CENTER, shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, widthPct: 12 }),
                  makeCell(r.jelaskanSingkat, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined, widthPct: showPel ? 26 : 44 }),
                  ...(showPel ? [makeCell(r.isianPelaporan || '\n', { shading: 'F4FAFC', widthPct: 18 })] : []),
                ],
              }),
        ),
      ],
    }),
  ];

  // Section 4 Children (Landscape - Matriks Pemantauan Limbah)
  const s4Children: (Paragraph | Table)[] = [
    makeColoredParagraph(struct.bab2SubBHeading, '094552', { bold: true, size: 21, spaceBefore: 20, spaceAfter: 60 }),
    makeParagraph(doc.section6.subCHeading, { bold: true, size: 20, indentLeft: 160, spaceBefore: 40 }),
    makeParagraph(doc.section6.subC1Heading, { bold: true, size: 19, indentLeft: 240, spaceAfter: 80 }),
    makeMatrixLimbahTable(doc.section6.matriksPemantauanRows, 'pemantauan', showPel),
    makeParagraph(doc.section6.matriksPemantauanAttachment, { italics: true, size: 18, spaceBefore: 80 }),
  ];

  // Section 5 Children (Portrait - Pemantauan Pabrik + BAB III PENUTUP Pelaporan & Pernyataan)
  const s5Children: (Paragraph | Table)[] = [
    makeParagraph(doc.section6.subC2Heading, { bold: true, size: 19, indentLeft: 240, spaceAfter: 80 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('Komponen Yang Dipantau', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true }),
            makeCell('Aspek Yang Dipantau', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true }),
            makeCell('Cara Memantau', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true }),
            makeCell('Frekuensi Pemantauan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true }),
            makeCell('Pelaksana Pemantauan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true }),
            makeCell('Kegunaan', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true }),
            ...(showPel ? [makeCell('Isi Pelaporan / Realisasi', { bold: true, align: AlignmentType.CENTER, shading: '0D5B6B', isHeader: true })] : []),
          ],
        }),
        ...doc.section6.pemantauanPabrikRows.map(
          (r, rIdx) =>
            new TableRow({
              cantSplit: true,
              children: [
                makeCell(r.komponen, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined }),
                makeCell(r.aspek, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined }),
                makeCell(r.caraMemantau, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined }),
                makeCell(r.frekuensi, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined }),
                makeCell(r.pelaksana, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined }),
                makeCell(r.kegunaan, { shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined }),
                ...(showPel ? [makeCell(r.isianPelaporan || '\n', { shading: 'F4FAFC' })] : []),
              ],
            }),
        ),
      ],
    }),

    new Paragraph({ children: [new PageBreak()] }),
    makeColoredParagraph(struct.bab3Heading, '094552', { bold: true, size: 24, align: AlignmentType.CENTER, spaceBefore: 40, spaceAfter: 140 }),
    makeParagraph(doc.section7.heading, { bold: true, size: 20, indentLeft: 160, spaceBefore: 60 }),
    makeParagraph(doc.section7.subAHeading, { bold: true, size: 20, indentLeft: 240 }),
    makeParagraph(doc.section7.pelaporanIntro, { align: AlignmentType.JUSTIFIED, size: 20, indentLeft: 340 }),
    ...doc.section7.tembusan.map((t) => makeParagraph(t, { size: 20, indentLeft: 480, spaceBefore: 20, spaceAfter: 20 })),
    makeParagraph(doc.section7.materiHeading, { bold: true, size: 20, indentLeft: 340, spaceBefore: 120 }),
    ...doc.section7.materiItems.map((m) => makeParagraph(m, { size: 20, indentLeft: 480, spaceBefore: 20, spaceAfter: 20 })),
    makeParagraph(doc.section7.frekuensiHeading, { bold: true, size: 20, indentLeft: 340, spaceBefore: 120 }),
    makeParagraph(doc.section7.frekuensiText, { bold: true, size: 20, indentLeft: 480 }),

    new Paragraph({ children: [new PageBreak()] }),
    makeParagraph(doc.section7.subBHeading, { bold: true, size: 20, indentLeft: 240, spaceBefore: 60 }),
    makeParagraph(doc.section7.pernyataanIntro, { align: AlignmentType.JUSTIFIED, size: 20, indentLeft: 340 }),
    ...doc.section7.pernyataanPoints.map((p) =>
      makeParagraph(p, { align: AlignmentType.JUSTIFIED, size: 20, indentLeft: 480, spaceBefore: 40, spaceAfter: 40 }),
    ),
    makeParagraph(doc.section7.placeDate, { size: 20, indentLeft: 4600, spaceBefore: 240, spaceAfter: 15 }),
    makeParagraph(doc.section7.makerStatement, { size: 20, indentLeft: 4600, spaceBefore: 0, spaceAfter: 15 }),
    makeParagraph(doc.section7.companySignName, { bold: true, size: 20, indentLeft: 4600, spaceBefore: 0, spaceAfter: 120 }),

    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: NO_BORDERS,
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              borders: NO_BORDERS,
              children: [
                makeParagraph(doc.section7.leftRoleLabel, { size: 20 }),
                makeParagraph('\n\n\n', { size: 20 }),
                new Paragraph({
                  children: [
                    new TextRun({ text: doc.section7.leftName, font: FONT_NAME, size: 20, bold: true, underline: {} }),
                  ],
                }),
                makeParagraph(doc.section7.leftTitle, { bold: true, size: 20, spaceBefore: 10 }),
              ],
            }),
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              borders: NO_BORDERS,
              children: [
                makeParagraph(' ', { size: 20 }),
                makeParagraph('\n\n\n', { size: 20 }),
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({ text: doc.section7.rightName, font: FONT_NAME, size: 20, bold: true, underline: {} }),
                  ],
                }),
                makeParagraph(doc.section7.rightRole1, { bold: true, size: 20, align: AlignmentType.CENTER, spaceBefore: 10, spaceAfter: 10 }),
                makeParagraph(doc.section7.rightRole2, { bold: true, size: 20, align: AlignmentType.CENTER, spaceBefore: 0 }),
              ],
            }),
          ],
        }),
      ],
    }),
  ];

function buildCoverChildren(doc: UklUplDocument): (Paragraph | Table)[] {
  const { cover } = doc;
  const logoBytes = base64ToUint8Array(MITRA_LOGO_TEAL_PNG_B64);
  const hairlineRowBorder = { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' } as const;
  const outerRuleBorder = { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1' } as const;

  return [
    // Top Institutional Masthead — Official Mitra Brand Palette & Unedited Original Logo
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: NO_BORDERS,
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 42, type: WidthType.PERCENTAGE },
              borders: NO_BORDERS,
              shading: { type: ShadingType.CLEAR, fill: '094552' },
              verticalAlign: VerticalAlign.CENTER,
              margins: { top: 220, bottom: 220, left: 280, right: 120 },
              children: [
                new Paragraph({
                  spacing: { before: 0, after: 0 },
                  children: [
                    new ImageRun({
                      data: logoBytes,
                      transformation: { width: 132, height: 34 },
                      type: 'png',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 58, type: WidthType.PERCENTAGE },
              borders: NO_BORDERS,
              shading: { type: ShadingType.CLEAR, fill: '094552' },
              verticalAlign: VerticalAlign.CENTER,
              margins: { top: 220, bottom: 220, left: 120, right: 280 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  spacing: { before: 0, after: 20 },
                  children: [
                    new TextRun({
                      text: cover.headerCompany,
                      font: FONT_NAME,
                      size: 21,
                      bold: true,
                      color: 'FFFFFF',
                    }),
                  ],
                }),
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  spacing: { before: 0, after: 0 },
                  children: [
                    new TextRun({
                      text: cover.headerLocation,
                      font: FONT_NAME,
                      size: 17,
                      color: 'E2E8F0',
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              columnSpan: 2,
              borders: NO_BORDERS,
              shading: { type: ShadingType.CLEAR, fill: 'C2591B' },
              margins: { top: 18, bottom: 18, left: 0, right: 0 },
              children: [
                new Paragraph({
                  spacing: { before: 0, after: 0, line: 40 },
                  children: [new TextRun({ text: ' ', size: 2 })],
                }),
              ],
            }),
          ],
        }),
      ],
    }),

    // Main Formal Title Block with Generous Whitespace
    new Paragraph({
      spacing: { before: 1100, after: 140 },
      indent: { left: 260, right: 260 },
      children: [
        new TextRun({
          text: cover.kicker,
          font: FONT_NAME,
          size: 18,
          bold: true,
          color: '094552',
        }),
      ],
    }),
    new Paragraph({
      spacing: { before: 0, after: 120, line: 330 },
      indent: { left: 260, right: 260 },
      children: textRunsFromLines(cover.title, {
        bold: true,
        size: 40,
        color: '16181A',
      }),
    }),
    new Paragraph({
      spacing: { before: 0, after: 320, line: 260 },
      indent: { left: 260, right: 260 },
      children: textRunsFromLines(cover.periodTitle, {
        bold: true,
        size: 28,
        color: '094552',
      }),
    }),

    // Short Copper Accent Rule
    new Table({
      width: { size: 12, type: WidthType.PERCENTAGE },
      indent: { size: 260, type: WidthType.DXA },
      borders: NO_BORDERS,
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              borders: {
                ...NO_BORDERS,
                top: { style: BorderStyle.SINGLE, size: 16, color: 'C2591B' },
              },
              margins: { top: 0, bottom: 260, left: 0, right: 0 },
              children: [
                new Paragraph({
                  spacing: { before: 0, after: 0, line: 40 },
                  children: [new TextRun({ text: ' ', size: 2 })],
                }),
              ],
            }),
          ],
        }),
      ],
    }),

    // Clean Hairline-Divided Identity Rows
    new Table({
      width: { size: 93, type: WidthType.PERCENTAGE },
      indent: { size: 260, type: WidthType.DXA },
      borders: {
        top: outerRuleBorder,
        bottom: outerRuleBorder,
        left: NO_BORDERS.left,
        right: NO_BORDERS.right,
        insideHorizontal: hairlineRowBorder,
        insideVertical: NO_BORDERS.insideVertical,
      },
      rows: cover.details.map(
        (row) =>
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: 29, type: WidthType.PERCENTAGE },
                borders: NO_BORDERS,
                margins: { top: 130, bottom: 130, left: 0, right: 80 },
                children: [
                  new Paragraph({
                    spacing: { before: 0, after: 0, line: 240 },
                    children: textRunsFromLines(row.label, {
                      size: 19,
                      color: '64748B',
                    }),
                  }),
                ],
              }),
              new TableCell({
                width: { size: 3, type: WidthType.PERCENTAGE },
                borders: NO_BORDERS,
                margins: { top: 130, bottom: 130, left: 20, right: 20 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    spacing: { before: 0, after: 0, line: 240 },
                    children: [
                      new TextRun({
                        text: ':',
                        font: FONT_NAME,
                        size: 19,
                        color: '94A3B8',
                      }),
                    ],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 68, type: WidthType.PERCENTAGE },
                borders: NO_BORDERS,
                margins: { top: 130, bottom: 130, left: 60, right: 0 },
                children: [
                  new Paragraph({
                    spacing: { before: 0, after: 0, line: 240 },
                    children: textRunsFromLines(row.value, {
                      bold: true,
                      size: 20,
                      color: '16181A',
                    }),
                  }),
                ],
              }),
            ],
          }),
      ),
    }),

    // Vertical Spacer Before Institutional Recipient Footer
    new Paragraph({
      spacing: { before: 1700, after: 0 },
      children: [new TextRun({ text: ' ', size: 4 })],
    }),

    // Bottom Institutional Recipient Footer
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: NO_BORDERS,
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 72, type: WidthType.PERCENTAGE },
              borders: {
                ...NO_BORDERS,
                top: { style: BorderStyle.SINGLE, size: 18, color: '094552' },
              },
              shading: { type: ShadingType.CLEAR, fill: '16181A' },
              verticalAlign: VerticalAlign.BOTTOM,
              margins: { top: 200, bottom: 200, left: 280, right: 120 },
              children: [
                new Paragraph({
                  spacing: { before: 0, after: 30 },
                  children: [
                    new TextRun({ text: cover.footerLeftLabel, font: FONT_NAME, size: 15, bold: true, color: '94A3B8' }),
                  ],
                }),
                new Paragraph({
                  spacing: { before: 0, after: 25 },
                  children: textRunsFromLines(cover.footerLeftLine1, {
                    bold: true,
                    size: 19,
                    color: 'FFFFFF',
                  }),
                }),
                new Paragraph({
                  spacing: { before: 0, after: 0 },
                  children: textRunsFromLines(cover.footerLeftLine2, {
                    size: 17,
                    color: 'CBD5E1',
                  }),
                }),
              ],
            }),
            new TableCell({
              width: { size: 28, type: WidthType.PERCENTAGE },
              borders: {
                ...NO_BORDERS,
                top: { style: BorderStyle.SINGLE, size: 18, color: '094552' },
              },
              shading: { type: ShadingType.CLEAR, fill: '16181A' },
              verticalAlign: VerticalAlign.BOTTOM,
              margins: { top: 200, bottom: 200, left: 100, right: 280 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  spacing: { before: 0, after: 30 },
                  children: [
                    new TextRun({ text: cover.footerRightLabel, font: FONT_NAME, size: 15, bold: true, color: '94A3B8' }),
                  ],
                }),
                new Paragraph({
                  alignment: AlignmentType.RIGHT,
                  spacing: { before: 0, after: 0 },
                  children: [
                    new TextRun({ text: cover.footerRightValue, font: FONT_NAME, size: 22, bold: true, color: 'FFFFFF' }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  ];
}

function buildTocChildren(doc: UklUplDocument): (Paragraph | Table)[] {
  const { toc } = doc;
  const rowBorder = { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' } as const;
  const bottomRuleBorder = { style: BorderStyle.SINGLE, size: 12, color: '094552' } as const;

  return [
    makeColoredParagraph(toc.heading, '094552', {
      bold: true,
      size: 24,
      align: AlignmentType.CENTER,
      spaceBefore: 40,
      spaceAfter: 160,
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        ...NO_BORDERS,
        bottom: bottomRuleBorder,
      },
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 10, type: WidthType.PERCENTAGE },
              borders: { ...NO_BORDERS, right: HEADER_DIVIDER },
              shading: { type: ShadingType.CLEAR, fill: '094552' },
              margins: { top: 90, bottom: 90, left: 90, right: 90 },
              children: [makeColoredParagraph('No.', 'FFFFFF', { bold: true, size: 18 })],
            }),
            new TableCell({
              width: { size: 75, type: WidthType.PERCENTAGE },
              borders: { ...NO_BORDERS, right: HEADER_DIVIDER },
              shading: { type: ShadingType.CLEAR, fill: '094552' },
              margins: { top: 90, bottom: 90, left: 90, right: 90 },
              children: [makeColoredParagraph(toc.colTitleHeader, 'FFFFFF', { bold: true, size: 18 })],
            }),
            new TableCell({
              width: { size: 15, type: WidthType.PERCENTAGE },
              borders: NO_BORDERS,
              shading: { type: ShadingType.CLEAR, fill: '094552' },
              margins: { top: 90, bottom: 90, left: 90, right: 90 },
              children: [
                makeColoredParagraph(toc.colPageHeader, 'FFFFFF', {
                  bold: true,
                  size: 18,
                  align: AlignmentType.RIGHT,
                }),
              ],
            }),
          ],
        }),
        ...toc.entries.map((entry) => {
          const isLvl1 = entry.level === 1;
          return new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: 10, type: WidthType.PERCENTAGE },
                borders: { ...NO_BORDERS, bottom: rowBorder },
                shading: isLvl1 ? { type: ShadingType.CLEAR, fill: 'F8FAFC' } : undefined,
                margins: { top: 70, bottom: 70, left: isLvl1 ? 90 : 220, right: 60 },
                children: [makeColoredParagraph(entry.code, isLvl1 ? '094552' : '475569', { bold: isLvl1, size: 18 })],
              }),
              new TableCell({
                width: { size: 75, type: WidthType.PERCENTAGE },
                borders: { ...NO_BORDERS, bottom: rowBorder },
                shading: isLvl1 ? { type: ShadingType.CLEAR, fill: 'F8FAFC' } : undefined,
                margins: { top: 70, bottom: 70, left: isLvl1 ? 90 : 320, right: 90 },
                children: [makeColoredParagraph(entry.title, isLvl1 ? '094552' : '0F172A', { bold: isLvl1, size: 18 })],
              }),
              new TableCell({
                width: { size: 15, type: WidthType.PERCENTAGE },
                borders: { ...NO_BORDERS, bottom: rowBorder },
                shading: isLvl1 ? { type: ShadingType.CLEAR, fill: 'F8FAFC' } : undefined,
                margins: { top: 70, bottom: 70, left: 60, right: 90 },
                children: [
                  makeColoredParagraph(entry.pageLabel, isLvl1 ? '094552' : '334155', {
                    bold: isLvl1,
                    size: 18,
                    align: AlignmentType.RIGHT,
                  }),
                ],
              }),
            ],
          });
        }),
      ],
    }),
  ];
}

function buildKataPengantarChildren(doc: UklUplDocument): (Paragraph | Table)[] {
  const kp = doc.kataPengantar;
  return [
    makeColoredParagraph(kp.heading, '094552', {
      bold: true,
      size: 24,
      align: AlignmentType.CENTER,
      spaceBefore: 40,
      spaceAfter: 180,
    }),
    ...kp.paragraphs.map(
      (para) =>
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          indent: { firstLine: 520 },
          spacing: { before: 60, after: 140, line: 320 },
          children: textRunsFromLines(para, { size: 20, color: '0F172A' }),
        }),
    ),
    makeParagraph(kp.placeDate, {
      align: AlignmentType.CENTER,
      size: 20,
      indentLeft: 4600,
      spaceBefore: 360,
      spaceAfter: 20,
    }),
    makeColoredParagraph(kp.companyName, '094552', {
      bold: true,
      size: 20,
      align: AlignmentType.CENTER,
      spaceBefore: 0,
      spaceAfter: 480,
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      indent: { left: 4600 },
      spacing: { before: 320, after: 20 },
      children: [
        new TextRun({
          text: kp.signatoryName,
          font: FONT_NAME,
          size: 20,
          bold: true,
          underline: {},
          color: '0F172A',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      indent: { left: 4600 },
      spacing: { before: 0, after: 40 },
      children: [
        new TextRun({
          text: kp.signatoryRole,
          font: FONT_NAME,
          size: 19,
          color: '334155',
        }),
      ],
    }),
  ];
}

function buildFrontListsChildren(doc: UklUplDocument): (Paragraph | Table)[] {
  const fl = doc.frontLists;
  const buildListTable = (heading: string, label: string, entries: typeof fl.gambarEntries): (Paragraph | Table)[] => [
    makeColoredParagraph(heading, '094552', {
      bold: true,
      size: 23,
      align: AlignmentType.CENTER,
      spaceBefore: 80,
      spaceAfter: 120,
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('No.', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 16 }),
            makeCell(`Uraian ${label}`, { bold: true, align: AlignmentType.LEFT, shading: '094552', isHeader: true, widthPct: 70 }),
            makeCell('Halaman', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 14 }),
          ],
        }),
        ...entries.map((entry, rIdx) =>
          new TableRow({
            cantSplit: true,
            children: [
              makeCell(entry.code, {
                bold: true,
                color: '094552',
                shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined,
                widthPct: 16,
              }),
              makeCell(entry.title, {
                shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined,
                widthPct: 70,
              }),
              makeCell(entry.pageLabel, {
                align: AlignmentType.CENTER,
                shading: rIdx % 2 === 1 ? 'F8FAFC' : undefined,
                widthPct: 14,
              }),
            ],
          }),
        ),
      ],
    }),
  ];

  return [
    ...buildListTable(fl.gambarHeading, 'Daftar Gambar', fl.gambarEntries),
    new Paragraph({ spacing: { before: 160, after: 80 }, children: [new TextRun({ text: ' ', size: 4 })] }),
    ...buildListTable(fl.tabelHeading, 'Daftar Tabel', fl.tabelEntries),
  ];
}

function buildAppendixChildren(doc: UklUplDocument): (Paragraph | Table)[] {
  const ap = doc.appendix;
  return [
    makeColoredParagraph(ap.lampiranHeading, '094552', {
      bold: true,
      size: 24,
      align: AlignmentType.CENTER,
      spaceBefore: 40,
      spaceAfter: 140,
    }),
    makeParagraph(ap.lampiranIntro, { align: AlignmentType.JUSTIFIED, size: 20, spaceAfter: 100 }),
    ...ap.lampiranItems.map((item) =>
      makeParagraph(item, { size: 19, indentLeft: 260, spaceBefore: 40, spaceAfter: 60 }),
    ),
    makeColoredParagraph(ap.fotoHeading, '094552', {
      bold: true,
      size: 24,
      align: AlignmentType.CENTER,
      spaceBefore: 240,
      spaceAfter: 140,
    }),
    makeParagraph(ap.fotoIntro, { align: AlignmentType.JUSTIFIED, size: 20, spaceAfter: 120 }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            makeCell('No.', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 10 }),
            makeCell('Dokumentasi Foto Lapangan', { bold: true, align: AlignmentType.LEFT, shading: '094552', isHeader: true, widthPct: 55 }),
            makeCell('Keterangan / Lampiran', { bold: true, align: AlignmentType.CENTER, shading: '094552', isHeader: true, widthPct: 35 }),
          ],
        }),
        ...ap.fotoItems.map(
          (item, idx) =>
            new TableRow({
              cantSplit: true,
              children: [
                makeCell(String(idx + 1), {
                  align: AlignmentType.CENTER,
                  bold: true,
                  color: '094552',
                  shading: idx % 2 === 1 ? 'F8FAFC' : undefined,
                  widthPct: 10,
                }),
                makeCell(item, {
                  bold: true,
                  color: '094552',
                  shading: idx % 2 === 1 ? 'F8FAFC' : undefined,
                  widthPct: 55,
                }),
                makeCell('Dokumentasi Lapangan\n(Tempelkan foto di bagian ini)', {
                  align: AlignmentType.CENTER,
                  italics: true,
                  color: '64748B',
                  shading: idx % 2 === 1 ? 'F8FAFC' : undefined,
                  widthPct: 35,
                }),
              ],
            }),
        ),
      ],
    }),
  ];
}

  const coverPageProps = {
    size: {
      width: convertMillimetersToTwip(210),
      height: convertMillimetersToTwip(297),
      orientation: PageOrientation.PORTRAIT,
    },
    margin: {
      top: convertMillimetersToTwip(8),
      bottom: convertMillimetersToTwip(8),
      left: convertMillimetersToTwip(12),
      right: convertMillimetersToTwip(12),
      header: convertMillimetersToTwip(0),
      footer: convertMillimetersToTwip(0),
    },
  };

  const sections = [];
  if (doc.cover.enabled) {
    sections.push({
      properties: { page: coverPageProps },
      headers: { default: new Header({ children: [] }) },
      footers: { default: new Footer({ children: [] }) },
      children: buildCoverChildren(doc),
    });
  }
  if (doc.kataPengantar.enabled) {
    sections.push({
      properties: { page: portraitPageProps },
      headers: { default: header },
      footers: { default: footer },
      children: buildKataPengantarChildren(doc),
    });
  }
  if (doc.toc.enabled) {
    sections.push({
      properties: { page: portraitPageProps },
      headers: { default: header },
      footers: { default: footer },
      children: buildTocChildren(doc),
    });
  }
  if (doc.frontLists.enabled) {
    sections.push({
      properties: { page: portraitPageProps },
      headers: { default: header },
      footers: { default: footer },
      children: buildFrontListsChildren(doc),
    });
  }
  sections.push(
    { properties: { page: portraitPageProps }, headers: { default: header }, footers: { default: footer }, children: s1Children },
    { properties: { page: landscapePageProps }, headers: { default: header }, footers: { default: footer }, children: s2Children },
    { properties: { page: portraitPageProps }, headers: { default: header }, footers: { default: footer }, children: s3Children },
    { properties: { page: landscapePageProps }, headers: { default: header }, footers: { default: footer }, children: s4Children },
    { properties: { page: portraitPageProps }, headers: { default: header }, footers: { default: footer }, children: s5Children },
  );
  if (doc.appendix.enabled) {
    sections.push({
      properties: { page: portraitPageProps },
      headers: { default: header },
      footers: { default: footer },
      children: buildAppendixChildren(doc),
    });
  }

  return new Document({
    creator: doc.kopSurat.companyName,
    title: `${doc.cover.title} ${doc.cover.periodTitle} — ${doc.kopSurat.companyName}`,
    description: `${doc.cover.kicker} ${doc.cover.title} ${doc.cover.periodTitle}`,
    sections,
  });
}

export async function generateDocxBlob(doc: UklUplDocument): Promise<Blob> {
  const wordDoc = generateDocxDocument(doc);
  return Packer.toBlob(wordDoc);
}

export async function generateDocxBuffer(doc: UklUplDocument): Promise<Uint8Array> {
  const wordDoc = generateDocxDocument(doc);
  return Packer.toBuffer(wordDoc);
}
