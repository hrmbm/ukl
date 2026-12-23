import { MITRA_LOGO_WHITE_DATA_URI } from '../data/mitraMedia';
import type {
  FlowchartGroup,
  GenericRow,
  KeyValueItem,
  MatrixLimbahRow,
  NeracaAirData,
  UklUplDocument,
} from '../types/uklUpl';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function nl2br(value: string): string {
  return esc(value).replace(/\n/g, '<br />');
}

function renderKopSuratHtml(doc: UklUplDocument): string {
  const { kopSurat } = doc;
  return `
    <div class="kop-surat">
      <div class="kop-company">${esc(kopSurat.companyName)}</div>
      <div class="kop-line">${esc(kopSurat.addressLine)}</div>
      <div class="kop-line">${esc(kopSurat.phoneFaxLine)}</div>
      <div class="kop-line">${esc(kopSurat.emailLabel)} <a href="mailto:${esc(kopSurat.emailAddress)}" class="kop-email">${esc(kopSurat.emailAddress)}</a></div>
      <div class="kop-divider"></div>
    </div>
  `;
}

function renderFooterHtml(doc: UklUplDocument): string {
  return `
    <div class="doc-footer">
      <span>${esc(doc.kopSurat.footerLeft)} — ${esc(doc.kopSurat.footerCompany)}</span>
      <span class="footer-right">Laporan Resmi UKL-UPL / DPLH</span>
    </div>
  `;
}

function renderKeyValueList(items: KeyValueItem[], indent = false): string {
  return `
    <table class="kv-table ${indent ? 'kv-indent' : ''}">
      <tbody>
        ${items
          .map(
            (item) => `
          <tr>
            <td class="kv-code">${esc(item.code)}</td>
            <td class="kv-label">${esc(item.label)}</td>
            <td class="kv-colon">:</td>
            <td class="kv-value">${nl2br(item.value)}</td>
          </tr>
        `,
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function renderFlowchartSvg(group: FlowchartGroup): string {
  if (!group.enabled) return '';
  const stepHeight = 36;
  const gapY = 16;
  const boxWidth = 230;
  const impactWidth = 198;
  const leftX = 16;
  const rightX = 294;
  const totalHeight = Math.max(76, group.steps.length * (stepHeight + gapY) + 12);

  const nodes = group.steps
    .map((step, idx) => {
      const y = 12 + idx * (stepHeight + gapY);
      const midY = y + stepHeight / 2;
      const boxMidX = leftX + boxWidth / 2;
      const nextY = y + stepHeight + gapY;
      const downArrow =
        idx < group.steps.length - 1
          ? `<line x1="${boxMidX}" y1="${y + stepHeight}" x2="${boxMidX}" y2="${nextY - 5}" stroke="#094552" stroke-width="1.5" />
             <polygon points="${boxMidX - 3.8},${nextY - 7} ${boxMidX + 3.8},${nextY - 7} ${boxMidX},${nextY}" fill="#094552" />`
          : '';
      const impactHtml = step.impactNote
        ? `<line x1="${leftX + boxWidth}" y1="${midY}" x2="${rightX - 6}" y2="${midY}" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3.5 2.5" />
           <polygon points="${rightX - 7},${midY - 3.5} ${rightX - 7},${midY + 3.5} ${rightX},${midY}" fill="#64748b" />
           <rect x="${rightX}" y="${y + 2}" width="${impactWidth}" height="${stepHeight - 4}" rx="4" ry="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1" />
           <text x="${rightX + impactWidth / 2}" y="${midY + 3.5}" text-anchor="middle" font-size="9.5" font-family="Arial, sans-serif" fill="#334155">${esc(step.impactNote)}</text>`
        : '';

      return `
        <rect x="${leftX}" y="${y}" width="${boxWidth}" height="${stepHeight}" rx="4" ry="4" fill="#ffffff" stroke="#094552" stroke-width="1.2" />
        <rect x="${leftX}" y="${y}" width="${boxWidth}" height="3" rx="1.5" fill="#094552" />
        <text x="${boxMidX}" y="${midY + 4.5}" text-anchor="middle" font-size="10" font-weight="600" font-family="Arial, sans-serif" fill="#0f172a">${esc(step.stepName)}</text>
        ${downArrow}
        ${impactHtml}
      `;
    })
    .join('');

  return `
    <div class="diagram-card avoid-break">
      <div class="diagram-head">${esc(group.title)}</div>
      <div class="diagram-body">
        <svg viewBox="0 0 510 ${totalHeight}" width="490" style="max-width:100%;height:auto;display:block;">
          ${nodes}
        </svg>
      </div>
    </div>
  `;
}

function renderNeracaAirSvg(n: NeracaAirData): string {
  return `
    <div class="diagram-card avoid-break" style="padding:12px 14px;">
      <svg viewBox="0 0 620 316" width="620" style="max-width:100%;height:auto;display:block;margin:0 auto;">
        <defs>
          <marker id="html-na-teal" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0,0.5 7,3.5 0,6.5" fill="#094552" />
          </marker>
          <marker id="html-na-slate" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0,0.5 7,3.5 0,6.5" fill="#475569" />
          </marker>
        </defs>

        <!-- Primary connectors: Sumur Dalam -> Col 2 -->
        <path d="M 122 157 L 140 157" stroke="#094552" stroke-width="1.6" fill="none" />
        <path d="M 140 52 L 140 276" stroke="#094552" stroke-width="1.6" fill="none" />
        <path d="M 140 52 L 159 52" stroke="#094552" stroke-width="1.6" fill="none" marker-end="url(#html-na-teal)" />
        <path d="M 140 157 L 159 157" stroke="#094552" stroke-width="1.6" fill="none" marker-end="url(#html-na-teal)" />
        <path d="M 140 276 L 159 276" stroke="#094552" stroke-width="1.6" fill="none" marker-end="url(#html-na-teal)" />

        <!-- Secondary connectors: Proses Produksi & Domestik -> Col 3 -->
        <path d="M 288 52 L 306 52" stroke="#475569" stroke-width="1.4" fill="none" />
        <path d="M 306 27 L 306 79" stroke="#475569" stroke-width="1.4" fill="none" />
        <path d="M 306 27 L 325 27" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#html-na-slate)" />
        <path d="M 306 79 L 325 79" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#html-na-slate)" />

        <path d="M 288 157 L 306 157" stroke="#475569" stroke-width="1.4" fill="none" />
        <path d="M 306 131 L 306 189" stroke="#475569" stroke-width="1.4" fill="none" />
        <path d="M 306 131 L 325 131" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#html-na-slate)" />
        <path d="M 306 189 L 325 189" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#html-na-slate)" />

        <!-- Terminal connectors: Sanitasi -> Septictank & Saluran Umum -->
        <path d="M 452 189 L 491 189" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#html-na-slate)" />
        <path d="M 555 212 L 555 248" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#html-na-slate)" />
        <path d="M 390 212 L 390 276 L 491 276" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#html-na-slate)" />

        <!-- Source: Sumur Dalam -->
        <rect x="4" y="130" width="118" height="54" rx="4" fill="#094552" stroke="#094552" stroke-width="1.2" />
        <text x="63" y="153" text-anchor="middle" font-size="10" font-weight="700" font-family="Arial,sans-serif" fill="#ffffff">${esc(n.sumurDalamLabel)}</text>
        <text x="63" y="168" text-anchor="middle" font-size="9" font-family="Arial,sans-serif" fill="#e2e8f0">${esc(n.sumurDalamValue)}</text>

        <!-- Col 2: Proses Produksi, Domestik, Taman -->
        <rect x="162" y="25" width="126" height="54" rx="4" fill="#ffffff" stroke="#094552" stroke-width="1.2" />
        <rect x="162" y="25" width="126" height="3" rx="1.5" fill="#094552" />
        <text x="225" y="48" text-anchor="middle" font-size="10" font-weight="700" font-family="Arial,sans-serif" fill="#094552">${esc(n.prosesProduksiLabel)}</text>
        <text x="225" y="63" text-anchor="middle" font-size="9" font-family="Arial,sans-serif" fill="#0f172a">${esc(n.prosesProduksiValue)}</text>

        <rect x="162" y="130" width="126" height="54" rx="4" fill="#ffffff" stroke="#094552" stroke-width="1.2" />
        <rect x="162" y="130" width="126" height="3" rx="1.5" fill="#094552" />
        <text x="225" y="153" text-anchor="middle" font-size="10" font-weight="700" font-family="Arial,sans-serif" fill="#094552">${esc(n.domestikLabel)}</text>
        <text x="225" y="168" text-anchor="middle" font-size="9" font-family="Arial,sans-serif" fill="#0f172a">${esc(n.domestikValue)}</text>

        <rect x="162" y="249" width="126" height="54" rx="4" fill="#ffffff" stroke="#094552" stroke-width="1.2" />
        <rect x="162" y="249" width="126" height="3" rx="1.5" fill="#094552" />
        <text x="225" y="272" text-anchor="middle" font-size="10" font-weight="700" font-family="Arial,sans-serif" fill="#094552">${esc(n.tamanLabel)}</text>
        <text x="225" y="287" text-anchor="middle" font-size="9" font-family="Arial,sans-serif" fill="#0f172a">${esc(n.tamanValue)}</text>

        <!-- Col 3: Usage Sub-nodes -->
        <rect x="328" y="4" width="124" height="46" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1" />
        <text x="390" y="23" text-anchor="middle" font-size="9" font-weight="600" font-family="Arial,sans-serif" fill="#0f172a">${esc(n.menguapLabel)}</text>
        <text x="390" y="37" text-anchor="middle" font-size="8.5" font-family="Arial,sans-serif" fill="#475569">${esc(n.menguapValue)}</text>

        <rect x="328" y="56" width="124" height="46" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1" />
        <text x="390" y="75" text-anchor="middle" font-size="9" font-weight="600" font-family="Arial,sans-serif" fill="#0f172a">${esc(n.limbahCairLabel)}</text>
        <text x="390" y="89" text-anchor="middle" font-size="8.5" font-family="Arial,sans-serif" fill="#475569">${esc(n.limbahCairValue)}</text>

        <rect x="328" y="108" width="124" height="46" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1" />
        <text x="390" y="127" text-anchor="middle" font-size="9" font-weight="600" font-family="Arial,sans-serif" fill="#0f172a">${esc(n.konsumsiLabel)}</text>
        <text x="390" y="141" text-anchor="middle" font-size="8.5" font-family="Arial,sans-serif" fill="#475569">${esc(n.konsumsiValue)}</text>

        <rect x="328" y="166" width="124" height="46" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.1" />
        <text x="390" y="185" text-anchor="middle" font-size="9" font-weight="600" font-family="Arial,sans-serif" fill="#0f172a">${esc(n.sanitasiLabel)}</text>
        <text x="390" y="199" text-anchor="middle" font-size="8.5" font-family="Arial,sans-serif" fill="#475569">${esc(n.sanitasiValue)}</text>

        <!-- Col 4: Septictank, Bypass Badge, Saluran Umum -->
        <rect x="494" y="166" width="122" height="46" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="1.1" />
        <text x="555" y="185" text-anchor="middle" font-size="9" font-weight="600" font-family="Arial,sans-serif" fill="#0f172a">${esc(n.septictankLabel)}</text>
        <text x="555" y="199" text-anchor="middle" font-size="8.5" font-family="Arial,sans-serif" fill="#475569">${esc(n.septictankValue)}</text>

        <rect x="402" y="265" width="78" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
        <text x="441" y="279" text-anchor="middle" font-size="8" font-family="Arial,sans-serif" fill="#334155">${esc(n.saluranLainValue)}</text>

        <rect x="494" y="251" width="122" height="50" rx="4" fill="#e6f0f2" stroke="#094552" stroke-width="1.3" />
        <text x="555" y="279" text-anchor="middle" font-size="9.5" font-weight="700" font-family="Arial,sans-serif" fill="#094552">${esc(n.saluranUmumLabel)}</text>
      </svg>
    </div>
  `;
}

function renderGenericRows(rows: GenericRow[], colCount: number, centerCols: number[] = [], rightCols: number[] = []): string {
  return rows
    .map((row) => {
      if (row.isGroupHeader) {
        return `<tr class="group-row"><td colspan="${colCount}">${esc(row.cells[0] ?? '')}</td></tr>`;
      }
      const trClass = row.isTotalRow ? 'total-row' : '';
      return `
        <tr class="${trClass}">
          ${row.cells
            .slice(0, colCount)
            .map((cell, idx) => {
              const cls = rightCols.includes(idx)
                ? 'num-right'
                : centerCols.includes(idx)
                  ? 'num-center'
                  : '';
              return `<td class="${cls}">${nl2br(cell)}</td>`;
            })
            .join('')}
        </tr>
      `;
    })
    .join('');
}

function renderMatrixLimbahTable(
  rows: MatrixLimbahRow[],
  mode: 'pengelolaan' | 'pemantauan',
  showPelaporan: boolean,
): string {
  const col5Label = mode === 'pengelolaan' ? 'Cara/Teknik Mengelola' : 'Cara/Teknik Memantau';
  const groupHeaderLabel = mode === 'pengelolaan' ? 'Upaya Pengelolaan' : 'Upaya Pemantauan';
  const upColSpan = showPelaporan ? 5 : 4;

  return `
    <table class="data-table matrix-table">
      <thead>
        <tr>
          <th rowspan="2" style="width:28px;">No.</th>
          <th rowspan="2" style="width:11%;">Dampak Lingkungan Yang Harus Dikelola Serta Parameternya</th>
          <th rowspan="2" style="width:16%;">Sumber Dampak</th>
          <th rowspan="2" style="width:14%;">Tolok Ukur</th>
          <th colspan="${upColSpan}">${groupHeaderLabel}</th>
        </tr>
        <tr>
          <th style="width:15%;">${col5Label}</th>
          <th style="width:9%;">Lokasi Pengelolaan</th>
          <th style="width:11%;">Hasil Yang Dicapai</th>
          <th style="width:8%;">Tindakan Perbaikan Pengelolaan</th>
          ${showPelaporan ? '<th class="pelaporan-th" style="width:13%;">Isi Pelaporan / Realisasi</th>' : ''}
        </tr>
        <tr class="col-index-row">
          <th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th>
          ${showPelaporan ? '<th>9</th>' : ''}
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <td class="num-center">${nl2br(r.no)}</td>
            <td class="bold-cell">${nl2br(r.dampakDanParameter)}</td>
            <td>${nl2br(r.sumberDampak)}</td>
            <td>${nl2br(r.tolokUkur)}</td>
            <td>${nl2br(r.caraMengelola)}</td>
            <td>${nl2br(r.lokasiPengelolaan)}</td>
            <td>${nl2br(r.hasilYangDicapai)}</td>
            <td>${nl2br(r.tindakanPerbaikan)}</td>
            ${
              showPelaporan
                ? `<td class="pelaporan-cell">${r.isianPelaporan ? nl2br(r.isianPelaporan) : '<span class="blank-slot">&nbsp;</span>'}</td>`
                : ''
            }
          </tr>
        `,
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function renderCoverSheetHtml(doc: UklUplDocument): string {
  if (!doc.cover.enabled) return '';
  const { cover } = doc;

  return `
    <div class="sheet sheet-portrait cover-sheet">
      <div class="cover-inner">
        <div>
          <div class="cover-topbar">
            <img src="${MITRA_LOGO_WHITE_DATA_URI}" alt="Logo PT. Mitra Binamandiri Makmur" class="cover-logo" />
            <div class="cover-brand-right">
              <div class="cover-company">${esc(cover.headerCompany)}</div>
              <div class="cover-loc">${esc(cover.headerLocation)}</div>
            </div>
          </div>
          <div class="cover-accent-line"></div>
        </div>

        <div class="cover-title-box">
          <div class="cover-kicker">${esc(cover.kicker)}</div>
          <h1 class="cover-title">${nl2br(cover.title)}</h1>
          <div class="cover-period">${nl2br(cover.periodTitle)}</div>
          <div class="cover-rule"></div>
          <table class="cover-detail-table">
            <tbody>
              ${cover.details
                .map(
                  (row) => `
                <tr>
                  <td class="cover-detail-label">${esc(row.label)}</td>
                  <td class="cover-detail-colon">:</td>
                  <td class="cover-detail-val">${nl2br(row.value)}</td>
                </tr>
              `,
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="cover-footer-band">
          <table style="width:100%;border-collapse:collapse;">
            <tbody>
              <tr>
                <td style="vertical-align:bottom;">
                  <div class="cover-foot-label">${esc(cover.footerLeftLabel)}</div>
                  <div class="cover-foot-l1">${nl2br(cover.footerLeftLine1)}</div>
                  <div class="cover-foot-l2">${nl2br(cover.footerLeftLine2)}</div>
                </td>
                <td style="vertical-align:bottom;text-align:right;width:160px;">
                  <div class="cover-foot-label">${esc(cover.footerRightLabel)}</div>
                  <div class="cover-foot-year">${esc(cover.footerRightValue)}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderKataPengantarSheetHtml(
  doc: UklUplDocument,
  kop: string,
  footer: string,
  addBreak: boolean,
): string {
  if (!doc.kataPengantar.enabled) return '';
  const kp = doc.kataPengantar;
  const breakCls = addBreak ? 'sheet-break' : '';
  return `
    <div class="sheet sheet-portrait ${breakCls}">
      <table class="page-shell">
        <thead><tr><td>${kop}</td></tr></thead>
        <tfoot><tr><td>${footer}</td></tr></tfoot>
        <tbody>
          <tr>
            <td>
              <div class="bab-title-block">
                <div class="bab-title">${esc(kp.heading)}</div>
                <div class="toc-rule"></div>
              </div>
              <div class="kp-body">
                ${kp.paragraphs.map((p) => `<p class="kp-p">${nl2br(p)}</p>`).join('')}
              </div>
              <div class="kp-sign-wrap">
                <div class="kp-sign-box">
                  <div>${esc(kp.placeDate)}</div>
                  <div class="kp-sign-company">${esc(kp.companyName)}</div>
                  <div class="kp-sign-space"></div>
                  <div class="sign-name">${esc(kp.signatoryName)}</div>
                  <div class="kp-sign-role">${esc(kp.signatoryRole)}</div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderTocSheetHtml(doc: UklUplDocument, kop: string, footer: string, addBreak: boolean): string {
  if (!doc.toc.enabled) return '';
  const { toc } = doc;
  const breakCls = addBreak ? 'sheet-break' : '';
  return `
    <div class="sheet sheet-portrait ${breakCls}">
      <table class="page-shell">
        <thead><tr><td>${kop}</td></tr></thead>
        <tfoot><tr><td>${footer}</td></tr></tfoot>
        <tbody>
          <tr>
            <td>
              <div class="doc-title-block">
                <div class="doc-title toc-heading">${esc(toc.heading)}</div>
                <div class="toc-rule"></div>
              </div>
              <table class="toc-table">
                <thead>
                  <tr>
                    <th style="width:44px;text-align:left;">No.</th>
                    <th style="text-align:left;">${esc(toc.colTitleHeader)}</th>
                    <th style="width:88px;text-align:right;">${esc(toc.colPageHeader)}</th>
                  </tr>
                </thead>
                <tbody>
                  ${toc.entries
                    .map(
                      (e) => `
                    <tr class="${e.level === 1 ? 'toc-lvl-1' : 'toc-lvl-2'}">
                      <td class="toc-code">${esc(e.code)}</td>
                      <td class="toc-title">${esc(e.title)}</td>
                      <td class="toc-page">${esc(e.pageLabel)}</td>
                    </tr>
                  `,
                    )
                    .join('')}
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderFrontListsSheetHtml(
  doc: UklUplDocument,
  kop: string,
  footer: string,
  addBreak: boolean,
): string {
  if (!doc.frontLists.enabled) return '';
  const fl = doc.frontLists;
  const breakCls = addBreak ? 'sheet-break' : '';

  const renderTable = (heading: string, label: string, rows: typeof fl.gambarEntries) => `
    <div class="bab-title-block" style="margin-top:8px;">
      <div class="bab-title">${esc(heading)}</div>
      <div class="toc-rule"></div>
    </div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:92px;">No.</th>
          <th>Uraian ${esc(label)}</th>
          <th style="width:80px;">Halaman</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <td class="bold-cell" style="color:#094552;">${esc(r.code)}</td>
            <td>${nl2br(r.title)}</td>
            <td class="num-center">${esc(r.pageLabel)}</td>
          </tr>
        `,
          )
          .join('')}
      </tbody>
    </table>
  `;

  return `
    <div class="sheet sheet-portrait ${breakCls}">
      <table class="page-shell">
        <thead><tr><td>${kop}</td></tr></thead>
        <tfoot><tr><td>${footer}</td></tr></tfoot>
        <tbody>
          <tr>
            <td>
              ${renderTable(fl.gambarHeading, 'Daftar Gambar', fl.gambarEntries)}
              <div style="height:18px;"></div>
              ${renderTable(fl.tabelHeading, 'Daftar Tabel', fl.tabelEntries)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderAppendixSheetHtml(doc: UklUplDocument, kop: string, footer: string): string {
  if (!doc.appendix.enabled) return '';
  const ap = doc.appendix;
  return `
    <div class="sheet sheet-portrait sheet-break">
      <table class="page-shell">
        <thead><tr><td>${kop}</td></tr></thead>
        <tfoot><tr><td>${footer}</td></tr></tfoot>
        <tbody>
          <tr>
            <td>
              <div class="bab-title-block">
                <div class="bab-title">${esc(ap.lampiranHeading)}</div>
                <div class="toc-rule"></div>
              </div>
              <p class="body-p">${nl2br(ap.lampiranIntro)}</p>
              <div class="appendix-list">
                ${ap.lampiranItems.map((item) => `<div class="appendix-item">${nl2br(item)}</div>`).join('')}
              </div>

              <div class="bab-title-block" style="margin-top:26px;">
                <div class="bab-title">${esc(ap.fotoHeading)}</div>
                <div class="toc-rule"></div>
              </div>
              <p class="body-p">${nl2br(ap.fotoIntro)}</p>
              <div class="foto-grid">
                ${ap.fotoItems
                  .map(
                    (item) => `
                  <div class="foto-card avoid-break">
                    <div class="foto-card-label">${nl2br(item)}</div>
                    <div class="foto-card-slot">Dokumentasi Lapangan</div>
                  </div>
                `,
                  )
                  .join('')}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

export function generateHtmlReport(doc: UklUplDocument): string {
  const showPel = doc.showPelaporanColumn;
  const kop = renderKopSuratHtml(doc);
  const footer = renderFooterHtml(doc);
  const coverSheet = renderCoverSheetHtml(doc);
  const kpSheet = renderKataPengantarSheetHtml(doc, kop, footer, doc.cover.enabled);
  const tocSheet = renderTocSheetHtml(
    doc,
    kop,
    footer,
    doc.cover.enabled || doc.kataPengantar.enabled,
  );
  const frontListsSheet = renderFrontListsSheetHtml(
    doc,
    kop,
    footer,
    doc.cover.enabled || doc.kataPengantar.enabled || doc.toc.enabled,
  );
  const body1Break =
    doc.cover.enabled || doc.kataPengantar.enabled || doc.toc.enabled || doc.frontLists.enabled
      ? 'sheet-break'
      : '';
  const appendixSheet = renderAppendixSheetHtml(doc, kop, footer);
  const s = doc.structureHeadings;

  const portraitBody1 = `
    <div class="bab-title-block">
      <div class="bab-title">${esc(s.bab1Heading)}</div>
      <div class="toc-rule"></div>
    </div>
    <p class="intro-p">${nl2br(doc.header.introParagraph)}</p>

    <div class="bab-sub-h">${esc(s.bab1SubAHeading)}</div>
    <div class="bab-indent">
      <h2 class="sec-h2">${esc(doc.section1.heading)}</h2>
      ${renderKeyValueList(doc.section1.items, true)}
      <div class="attachments">
        ${doc.section1.attachments.map((a) => `<div class="att-line">${esc(a)}</div>`).join('')}
      </div>

      <h2 class="sec-h2">${esc(doc.section3.heading)}</h2>
      ${renderKeyValueList(doc.section3.items, true)}
      <div class="attachments"><div class="att-line">${esc(doc.section3.attachment)}</div></div>

      <h2 class="sec-h2">${esc(doc.section4.heading)}</h2>
      <div class="indent-block">
        <table class="data-table">
          <thead>
            <tr><th>Jenis Kegiatan</th><th style="width:180px;">Jadwal Waktu</th></tr>
          </thead>
          <tbody>
            ${renderGenericRows(doc.section4.rows, 2, [1])}
          </tbody>
        </table>
      </div>
    </div>

    <div class="bab-sub-h" style="margin-top:16px;">${esc(s.bab1SubBHeading)}</div>
    <div class="bab-indent">
      <h2 class="sec-h2">${esc(doc.section2.heading)}</h2>
      <h3 class="sec-h3">${esc(doc.section2.subAHeading)}</h3>
      ${renderKeyValueList(doc.section2.adminItems, true)}
      <div class="attachments"><div class="att-line">${esc(doc.section2.adminAttachment)}</div></div>

      <h3 class="sec-h3">${esc(doc.section2.subBHeading)}</h3>
      <p class="body-p indent-block">${nl2br(doc.section2.geoIntro)}</p>
      <ul class="bullet-list indent-block">
        ${doc.section2.geoBorders.map((b) => `<li>${esc(b)}</li>`).join('')}
      </ul>
      <p class="body-p indent-block">${nl2br(doc.section2.orbitasiIntro)}</p>
      <div class="table-caption indent-block">&rsaquo; ${esc(doc.section2.orbitasiTitle)}</div>
      <div class="indent-block">
        <table class="data-table">
          <thead>
            <tr><th>Orbitasi dan Jarak Tempuh</th><th style="width:160px;">Keterangan</th></tr>
          </thead>
          <tbody>
            ${renderGenericRows(doc.section2.orbitasiRows, 2, [1])}
          </tbody>
        </table>
      </div>

    <h3 class="sec-h3">${esc(doc.section2.subCHeading)}</h3>
    <div class="sub-label-bold indent-block">${esc(doc.section2.airTitle)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th>Parameter</th>
            <th style="width:90px;">Satuan</th>
            <th style="width:130px;">Sumur Perusahaan</th>
            <th style="width:190px;">BM Air Bersih<br/>Permenkes Nomor :<br/>416/Menkes/Per/IX/1990</th>
          </tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section2.airRows, 4, [1, 2, 3])}
        </tbody>
      </table>
      <div class="attachments"><div class="att-line">${esc(doc.section2.airAttachment)}</div></div>
    </div>

    <div class="sub-label-bold indent-block">${esc(doc.section2.udaraTitle)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th rowspan="2">Parameter</th>
            <th rowspan="2" style="width:70px;">Satuan</th>
            <th rowspan="2" style="width:90px;">Lingkungan Kerja</th>
            <th colspan="2">Ambient</th>
            <th colspan="2">B M L</th>
          </tr>
          <tr>
            <th style="width:75px;">Up Win</th>
            <th style="width:75px;">Down Win</th>
            <th style="width:85px;">Lingkungan kerja</th>
            <th style="width:75px;">Ambient</th>
          </tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section2.udaraRows, 7, [1, 2, 3, 4, 5, 6])}
        </tbody>
      </table>
      <div class="attachments"><div class="att-line">${esc(doc.section2.udaraAttachment)}</div></div>
      <div class="ket-block">
        <div class="ket-title">${esc(doc.section2.udaraKeteranganTitle)}</div>
        ${renderKeyValueList(doc.section2.udaraKeterangan)}
      </div>
    </div>

    <h3 class="sec-h3">${esc(doc.section2.subDHeading)}</h3>
    <p class="body-p indent-block">${nl2br(doc.section2.floraIntro)}</p>
    <div class="table-caption-center">${esc(doc.section2.floraTitle)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr><th>Nama Lokal</th><th>Nama Latin</th><th>Keterangan</th><th>Volume</th></tr>
        </thead>
        <tbody>
          ${doc.section2.floraRows
            .map(
              (r) => `
            <tr>
              <td>${esc(r.cells[0] ?? '')}</td>
              <td><em>${esc(r.cells[1] ?? '')}</em></td>
              <td>${esc(r.cells[2] ?? '')}</td>
              <td class="num-center">${esc(r.cells[3] ?? '')}</td>
            </tr>
          `,
            )
            .join('')}
        </tbody>
      </table>
    <div class="attachments"><div class="att-line">${esc(doc.section2.floraSource)}</div></div>
    </div>

    <h2 class="sec-h2">${esc(doc.section5.heading)}</h2>
    <h3 class="sec-h3">${esc(doc.section5.subAHeading)}</h3>
    <div class="sub-label-bold indent-block">${esc(doc.section5.subA1Heading)}</div>
    <div class="indent-block">
      ${doc.section5.flowcharts.map(renderFlowchartSvg).join('')}
    </div>

    <div class="sub-label-bold indent-block">${esc(doc.section5.subA2Heading)}</div>
    <div class="indent-block">
      ${doc.section5.narratives
        .map(
          (n) => `
        <div class="nar-item avoid-break">
          <div class="nar-title"><span>${esc(n.number)}</span> <strong>${esc(n.title)}</strong></div>
          <p class="nar-desc">${nl2br(n.description)}</p>
        </div>
      `,
        )
        .join('')}
    </div>

    <h3 class="sec-h3">${esc(doc.section5.subBHeading)}</h3>
    <div class="sub-label-bold indent-block">${esc(doc.section5.subB1Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th rowspan="2">1) Jenis Produksi</th>
            <th colspan="2">Kapasitas Produksi</th>
            <th colspan="2">Sifat Produk</th>
            <th rowspan="2">Jenis Alat Angkut</th>
          </tr>
          <tr>
            <th>Izin (unit/thn)</th>
            <th>Riil (unit/tahun)</th>
            <th>Bahan Baku / ½ Jadi</th>
            <th>Jadi</th>
          </tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section5.produksiRows, 6, [1, 2, 3, 4, 5])}
        </tbody>
      </table>
      <div class="footnote">${esc(doc.section5.produksiFootnote)}</div>
      <div class="attachments"><div class="att-line">${esc(doc.section5.produksiAttachment)}</div></div>
      <div class="sub-label-bold" style="margin-top:10px;">${esc(doc.section5.waktuOperasiHeading)}</div>
      ${renderKeyValueList(doc.section5.waktuOperasiItems, true)}
      <div class="sub-label-bold" style="margin-top:8px;">${esc(doc.section5.shiftHeading)} <span>${esc(doc.section5.shiftSummary)}</span></div>
      ${renderKeyValueList(doc.section5.shiftItems, true)}
    </div>

    <div class="sub-label-bold indent-block" style="margin-top:12px;">${esc(doc.section5.subB2Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th rowspan="2">Jenis</th>
            <th rowspan="2">Kapasitas (unit/thn)</th>
            <th rowspan="2">Bentuk Fisik</th>
            <th rowspan="2">Sifat Bahan</th>
            <th rowspan="2">Asal Bahan (DN/LN)</th>
            <th rowspan="2">Cara Penyimpanan</th>
            <th colspan="2">Neraca Bahan</th>
          </tr>
          <tr>
            <th>% Produk</th>
            <th>% Sisa</th>
          </tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section5.bahanRows, 8, [1, 2, 4, 6, 7])}
        </tbody>
      </table>
    </div>

    <h3 class="sec-h3">${esc(doc.section5.subCHeading)}</h3>
    <div class="sub-label-bold indent-block">${esc(doc.section5.subC1Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th>Jenis Alat</th>
            <th>Jumlah Unit</th>
            <th>Kondisi (%)</th>
            <th>Negara Pembuat</th>
            <th>Energi Penggerak</th>
            <th>Jenis Dampak/Cemaran</th>
          </tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section5.peralatanRows, 6, [1, 2, 3, 4, 5])}
        </tbody>
      </table>
    </div>

    <div class="sub-label-bold indent-block" style="margin-top:12px;">${esc(doc.section5.subC2Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th>Jenis Energi</th>
            <th>Kapasitas Terpasang</th>
            <th>Pemakaian per bulan</th>
            <th>Sumber</th>
          </tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section5.energiRows, 4, [1, 2, 3])}
        </tbody>
      </table>
    </div>

    <div class="sub-label-bold indent-block" style="margin-top:12px;">${esc(doc.section5.subC3Heading)}</div>
    <div class="indent-block">
      <div class="sub-label-bold">${esc(doc.section5.sumberAirHeading)}</div>
      <table class="data-table">
        <thead>
          <tr>
            <th>Jenis Sumber</th>
            <th>Kapasitas Penggunaan (m³/bulan)</th>
            <th>Diolah/Tidak</th>
            <th>Keterangan</th>
          </tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section5.sumberAirRows, 4, [1, 2, 3])}
        </tbody>
      </table>
      <div class="attachments"><div class="att-line">${esc(doc.section5.sumberAirAttachment)}</div></div>
      <div class="sub-label-bold" style="margin-top:8px;">${esc(doc.section5.neracaAirHeading)}</div>
      ${renderNeracaAirSvg(doc.section5.neracaAir)}
    </div>

    <div class="sub-label-bold indent-block" style="margin-top:12px;">${esc(doc.section5.subC4Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th rowspan="2">1) Jenis Penggunaan</th>
            <th colspan="2">Luas Areal</th>
            <th rowspan="2">Keterangan</th>
          </tr>
          <tr>
            <th style="width:80px;">m²</th>
            <th style="width:70px;">%</th>
          </tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section5.lahanRows, 4, [], [1, 2])}
        </tbody>
      </table>
      <div class="attachments"><div class="att-line">${esc(doc.section5.lahanAttachment1)}</div></div>
      ${renderKeyValueList([doc.section5.peruntukanLahan])}
      <div class="sub-label-bold" style="margin-top:6px;">${esc(doc.section5.ketinggianTapakHeading)}</div>
      ${renderKeyValueList(doc.section5.ketinggianTapakItems, true)}
      ${renderKeyValueList([doc.section5.statusLahan])}
      <div class="attachments">
        <div class="att-line">${esc(doc.section5.lahanAttachment2)}</div>
        <div class="att-line">${esc(doc.section5.lahanAttachment3)}</div>
      </div>
    </div>

    <div class="sub-label-bold indent-block" style="margin-top:12px;">${esc(doc.section5.subC5Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th rowspan="2">Klasifikasi Pekerja</th>
            <th colspan="3">Jenis Kelamin</th>
            <th colspan="3">Daerah Asal</th>
            <th colspan="4">Pendidikan</th>
          </tr>
          <tr>
            <th>Lk</th><th>W</th><th>Jml</th>
            <th>Lokal</th><th>Komuter Harian</th><th>WNA</th>
            <th>SD</th><th>SLTP</th><th>SLTA</th><th>AKD/PT</th>
          </tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section5.tenagaKerjaRows, 11, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])}
        </tbody>
      </table>
      <div class="attachments"><div class="att-line">${esc(doc.section5.tenagaKerjaAttachment)}</div></div>
    </div>

    <div class="sub-label-bold indent-block" style="margin-top:12px;">${esc(doc.section5.subC6Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr><th>Jenis</th><th>Kebutuhan (unit/bulan)</th><th>Penanganan Sisa</th></tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section5.bbmRows, 3, [1, 2])}
        </tbody>
      </table>
    </div>

    <div class="sub-label-bold indent-block" style="margin-top:12px;">${esc(doc.section5.subC7Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr><th>Penggunaan</th><th>Jenis Kendaraan</th><th>Volume/Hari atau Per Waktu Periodik</th></tr>
        </thead>
        <tbody>
          ${renderGenericRows(doc.section5.kendaraanRows, 3, [1, 2])}
        </tbody>
      </table>
    </div>
    </div>

    <div class="page-break"></div>
    <div class="bab-title-block">
      <div class="bab-title">${esc(s.bab2Heading)}</div>
      <div class="toc-rule"></div>
    </div>
    <div class="bab-sub-h">${esc(s.bab2SubAHeading)}</div>
    <h2 class="sec-h2" style="margin-left:12px;">${esc(doc.section6.heading)}</h2>
    <h3 class="sec-h3">${esc(doc.section6.subAHeading)}</h3>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th style="width:36%;">SUMBER DAMPAK</th>
            <th style="width:24%;">JENIS DAMPAK</th>
            <th style="width:14%;">BESARAN DAMPAK</th>
            <th style="width:26%;">KETERANGAN</th>
          </tr>
          <tr class="col-index-row"><th>1</th><th>2</th><th>3</th><th>4</th></tr>
        </thead>
        <tbody>
          ${doc.section6.dampakRows
            .map((row) =>
              row.isGroupHeader
                ? `<tr class="group-row"><td colspan="4">${esc(row.sumberDampak)}</td></tr>`
                : `<tr>
                    <td>${nl2br(row.sumberDampak)}</td>
                    <td>${nl2br(row.jenisDampak)}</td>
                    <td class="num-center">${nl2br(row.besaranDampak)}</td>
                    <td>${nl2br(row.keterangan)}</td>
                  </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;

  const landscapeMatriksPengelolaan = `
    <h3 class="sec-h3">${esc(doc.section6.subBHeading)}</h3>
    <div class="sub-label-bold indent-block">${esc(doc.section6.subB1Heading)}</div>
    ${renderMatrixLimbahTable(doc.section6.matriksPengelolaanRows, 'pengelolaan', showPel)}
  `;

  const portraitPengelolaanPabrik = `
    <div class="sub-label-bold indent-block">${esc(doc.section6.subB2Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th style="width:45%;">UPAYA PENGELOLAAN</th>
            <th style="width:10%;">ADA/TIDAK</th>
            <th style="width:${showPel ? '27%' : '45%'};">JELASKAN SECARA SINGKAT</th>
            ${showPel ? '<th class="pelaporan-th" style="width:18%;">Isi Pelaporan / Kondisi</th>' : ''}
          </tr>
          <tr class="col-index-row">
            <th>1</th><th>2</th><th>3</th>${showPel ? '<th>4</th>' : ''}
          </tr>
        </thead>
        <tbody>
          ${doc.section6.pengelolaanPabrikRows
            .map((r) =>
              r.isGroupHeader
                ? `<tr class="group-row"><td colspan="${showPel ? 4 : 3}">${esc(r.upayaPengelolaan)}</td></tr>`
                : `<tr>
                    <td>${nl2br(r.upayaPengelolaan)}</td>
                    <td class="num-center">${esc(r.adaTidak)}</td>
                    <td>${nl2br(r.jelaskanSingkat)}</td>
                    ${showPel ? `<td class="pelaporan-cell">${r.isianPelaporan ? nl2br(r.isianPelaporan) : '<span class="blank-slot">&nbsp;</span>'}</td>` : ''}
                  </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;

  const landscapeMatriksPemantauan = `
    <div class="bab-sub-h">${esc(s.bab2SubBHeading)}</div>
    <h3 class="sec-h3">${esc(doc.section6.subCHeading)}</h3>
    <div class="sub-label-bold indent-block">${esc(doc.section6.subC1Heading)}</div>
    ${renderMatrixLimbahTable(doc.section6.matriksPemantauanRows, 'pemantauan', showPel)}
    <div class="attachments"><div class="att-line">${esc(doc.section6.matriksPemantauanAttachment)}</div></div>
  `;

  const portraitClosing = `
    <div class="sub-label-bold indent-block">${esc(doc.section6.subC2Heading)}</div>
    <div class="indent-block">
      <table class="data-table">
        <thead>
          <tr>
            <th>Komponen Yang Dipantau</th>
            <th>Aspek Yang Dipantau</th>
            <th>Cara Memantau</th>
            <th>Frekuensi Pemantauan</th>
            <th>Pelaksana Pemantauan</th>
            <th>Kegunaan</th>
            ${showPel ? '<th class="pelaporan-th">Isi Pelaporan / Realisasi</th>' : ''}
          </tr>
        </thead>
        <tbody>
          ${doc.section6.pemantauanPabrikRows
            .map(
              (r) => `
            <tr>
              <td>${nl2br(r.komponen)}</td>
              <td>${nl2br(r.aspek)}</td>
              <td>${nl2br(r.caraMemantau)}</td>
              <td>${nl2br(r.frekuensi)}</td>
              <td>${nl2br(r.pelaksana)}</td>
              <td>${nl2br(r.kegunaan)}</td>
              ${showPel ? `<td class="pelaporan-cell">${r.isianPelaporan ? nl2br(r.isianPelaporan) : '<span class="blank-slot">&nbsp;</span>'}</td>` : ''}
            </tr>
          `,
            )
            .join('')}
        </tbody>
      </table>
    </div>

    <div class="page-break"></div>
    <div class="bab-title-block">
      <div class="bab-title">${esc(s.bab3Heading)}</div>
      <div class="toc-rule"></div>
    </div>
    <h2 class="sec-h2" style="margin-left:12px;">${esc(doc.section7.heading)}</h2>
    <h3 class="sec-h3">${esc(doc.section7.subAHeading)}</h3>
    <div class="indent-block">
      <p class="body-p">${nl2br(doc.section7.pelaporanIntro)}</p>
      <div class="numbered-list">
        ${doc.section7.tembusan.map((t) => `<div>${esc(t)}</div>`).join('')}
      </div>
      <div class="sub-label-bold" style="margin-top:12px;">${esc(doc.section7.materiHeading)}</div>
      <div class="numbered-list indent-block">
        ${doc.section7.materiItems.map((m) => `<div>${esc(m)}</div>`).join('')}
      </div>
      <div class="sub-label-bold" style="margin-top:12px;">${esc(doc.section7.frekuensiHeading)}</div>
      <p class="body-p indent-block"><strong>${nl2br(doc.section7.frekuensiText)}</strong></p>
    </div>

    <div class="page-break"></div>
    <h3 class="sec-h3">${esc(doc.section7.subBHeading)}</h3>
    <div class="indent-block">
      <p class="body-p">${nl2br(doc.section7.pernyataanIntro)}</p>
      <div class="numbered-list">
        ${doc.section7.pernyataanPoints.map((p) => `<div style="margin-bottom:6px;">${nl2br(p)}</div>`).join('')}
      </div>

      <div class="sign-date-block">
        <div>${esc(doc.section7.placeDate)}</div>
        <div>${esc(doc.section7.makerStatement)}</div>
        <div><strong>${esc(doc.section7.companySignName)}</strong></div>
      </div>

      <table class="sign-table">
        <tbody>
          <tr>
            <td style="width:50%;vertical-align:top;">
              <div>${esc(doc.section7.leftRoleLabel)}</div>
              <div class="sign-space"></div>
              <div class="sign-name">${esc(doc.section7.leftName)}</div>
              <div class="sign-title">${esc(doc.section7.leftTitle)}</div>
            </td>
            <td style="width:50%;vertical-align:top;text-align:center;">
              <div>&nbsp;</div>
              <div class="sign-space"></div>
              <div class="sign-name">${esc(doc.section7.rightName)}</div>
              <div class="sign-title">${esc(doc.section7.rightRole1)}</div>
              <div class="sign-title">${esc(doc.section7.rightRole2)}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(doc.cover.title)} ${esc(doc.cover.periodTitle)} — ${esc(doc.kopSurat.companyName)}</title>
  <style>
    @page { size: A4 portrait; margin: 12mm 14mm 14mm 14mm; }
    @page landscapePage { size: A4 landscape; margin: 10mm 12mm 12mm 12mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px 0;
      background: #e2e8f0;
      color: #0f172a;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 10pt;
      line-height: 1.45;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet {
      background: #ffffff;
      margin: 0 auto 24px auto;
      padding: 14mm 16mm;
      box-shadow: 0 2px 12px rgba(15, 23, 42, 0.12);
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet-portrait { width: 210mm; min-height: 297mm; }
    .sheet-landscape { width: 297mm; min-height: 210mm; page: landscapePage; }
    table.page-shell { width: 100%; border-collapse: collapse; }
    table.page-shell > thead { display: table-header-group; }
    table.page-shell > tfoot { display: table-footer-group; }
    .kop-surat { text-align: center; padding-bottom: 8px; margin-bottom: 14px; }
    .kop-company { font-size: 16pt; font-weight: 700; letter-spacing: 0.3px; color: #000000; }
    .kop-line { font-size: 9.5pt; color: #111827; line-height: 1.35; }
    .kop-email { color: #1d4ed8; text-decoration: underline; }
    .kop-divider { border-bottom: 2.5px solid #000000; margin-top: 6px; }
    .doc-footer {
      border-top: 1px solid #94a3b8;
      padding-top: 5px;
      margin-top: 14px;
      display: flex;
      justify-content: space-between;
      font-size: 8.5pt;
      color: #475569;
    }
    .doc-title-block { text-align: center; margin: 6px 0 14px 0; }
    .doc-title { font-size: 12.5pt; font-weight: 700; letter-spacing: 0.4px; }
    .doc-subtitle { font-size: 11.5pt; font-weight: 700; margin-top: 2px; }
    .intro-p, .body-p { text-align: justify; margin: 0 0 10px 0; }
    .sec-h2 { font-size: 10.5pt; font-weight: 700; margin: 14px 0 6px 0; }
    .sec-h3 { font-size: 10pt; font-weight: 700; margin: 10px 0 6px 14px; }
    .sub-label-bold { font-size: 10pt; font-weight: 700; margin: 8px 0 6px 0; }
    .indent-block { margin-left: 24px; }
    .kv-table { width: 100%; border-collapse: collapse; margin: 4px 0 8px 0; }
    .kv-indent { margin-left: 24px; width: calc(100% - 24px); }
    .kv-table td { vertical-align: top; padding: 2px 3px; }
    .kv-code { width: 22px; }
    .kv-label { width: 39%; }
    .kv-colon { width: 14px; text-align: center; color: #94a3b8; }
    .attachments { margin: 6px 0 10px 24px; font-style: italic; font-size: 9.5pt; }
    .att-line { margin: 2px 0; }
    .bullet-list { margin: 4px 0 10px 20px; padding-left: 16px; }
    .bullet-list li { margin-bottom: 2px; }
    .table-caption { font-weight: 700; margin: 8px 0 6px 0; }
    .table-caption-center { font-weight: 700; text-align: center; margin: 10px 0 6px 0; }

    /* Modern Formal Institutional Tables */
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 6px 0 12px 0;
      font-size: 9pt;
      font-variant-numeric: tabular-nums;
      border: 1.5px solid #094552;
      border-bottom: 2px solid #094552;
      background: #ffffff;
    }
    .data-table th {
      background: #094552;
      color: #ffffff;
      border: 1px solid #155b6b;
      padding: 6px 8px;
      font-weight: 700;
      text-align: center;
      vertical-align: middle;
      line-height: 1.3;
    }
    .data-table td {
      border: 1px solid #cbd5e1;
      padding: 5px 7px;
      vertical-align: top;
      text-align: left;
      color: #0f172a;
    }
    .data-table tbody tr:nth-child(even):not(.group-row):not(.total-row) {
      background: #f8fafc;
    }
    .data-table thead { display: table-header-group; }
    .data-table tr { break-inside: avoid; page-break-inside: avoid; }
    .col-index-row th {
      background: #e6f0f2 !important;
      color: #094552 !important;
      border: 1px solid #cbd5e1 !important;
      border-bottom: 1.5px solid #094552 !important;
      font-size: 8pt;
      padding: 3px 6px;
    }
    .group-row td {
      background: #e6f0f2 !important;
      color: #094552;
      font-weight: 700;
      border-top: 1px solid #9ab9c2;
      border-bottom: 1px solid #9ab9c2;
      padding: 6px 8px;
    }
    .total-row td {
      background: #ebf3f5 !important;
      color: #094552;
      font-weight: 700;
      border-top: 1.5px solid #094552;
    }
    .num-center { text-align: center !important; }
    .num-right { text-align: right !important; }
    .bold-cell { font-weight: 600; }
    .matrix-table { font-size: 8.5pt; }
    .pelaporan-th { background: #0d5b6b !important; color: #ffffff !important; border-bottom: 2px solid #c2591b !important; }
    .pelaporan-cell { background: #f4fafc; min-height: 28px; }
    .blank-slot { display: inline-block; min-height: 22px; width: 100%; }

    /* Modern Framed Engineering Diagrams */
    .diagram-card {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      background: #ffffff;
      overflow: hidden;
      margin: 8px 0 14px 0;
    }
    .diagram-head {
      background: #f8fafc;
      border-bottom: 1px solid #cbd5e1;
      padding: 6px 14px;
      font-size: 10pt;
      font-weight: 700;
      color: #094552;
    }
    .diagram-body {
      padding: 10px 14px;
    }

    .ket-block { margin-top: 8px; }
    .ket-title { font-weight: 700; margin-bottom: 2px; }
    .footnote { font-size: 8.5pt; margin: 4px 0; }
    .nar-item { margin-bottom: 8px; }
    .nar-title { margin-bottom: 2px; }
    .nar-desc { margin: 0 0 0 18px; text-align: justify; }
    .numbered-list { margin: 6px 0 8px 18px; }
    .sign-date-block { margin: 22px 0 14px 55%; font-size: 10pt; line-height: 1.4; }
    .sign-table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    .sign-space { height: 58px; }
    .sign-name { font-weight: 700; text-decoration: underline; }
    .sign-title { font-weight: 600; }
    .avoid-break { break-inside: avoid; page-break-inside: avoid; }
    .page-break { break-before: page; page-break-before: always; border-top: 1px dashed #cbd5e1; margin: 20px 0; padding-top: 12px; }

    /* Cover & Daftar Isi Styles */
    .cover-sheet { padding: 0; overflow: hidden; display: flex; flex-direction: column; }
    .cover-inner { display: flex; flex-direction: column; justify-content: space-between; min-height: 297mm; }
    .cover-topbar { background: #094552; color: #ffffff; padding: 22px 38px; display: flex; align-items: center; justify-content: space-between; }
    .cover-logo { height: 34px; width: auto; display: block; }
    .cover-brand-right { text-align: right; }
    .cover-company { font-size: 10.5pt; font-weight: 700; color: #ffffff; letter-spacing: 0.3px; }
    .cover-loc { font-size: 8.5pt; color: #e2e8f0; margin-top: 2px; }
    .cover-accent-line { height: 3px; background: #C2591B; width: 100%; }
    .cover-title-box { padding: 54px 44px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: center; }
    .cover-kicker { font-size: 8.5pt; font-weight: 700; letter-spacing: 1.4px; color: #094552; margin-bottom: 14px; }
    .cover-title { font-size: 20pt; font-weight: 700; line-height: 1.32; color: #16181A; margin: 0; max-width: 92%; }
    .cover-period { font-size: 13.5pt; font-weight: 700; color: #094552; margin-top: 12px; }
    .cover-rule { width: 58px; height: 2px; background: #C2591B; margin: 28px 0; }
    .cover-detail-table { width: 100%; border-collapse: collapse; border-top: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1; }
    .cover-detail-table td { padding: 10px 4px; vertical-align: top; border-bottom: 1px solid #e2e8f0; }
    .cover-detail-table tr:last-child td { border-bottom: none; }
    .cover-detail-label { width: 165px; font-size: 9.5pt; color: #64748b; font-weight: 600; }
    .cover-detail-colon { width: 16px; text-align: center; color: #94a3b8; font-size: 9.5pt; }
    .cover-detail-val { font-size: 10pt; font-weight: 600; color: #16181A; line-height: 1.4; }
    .cover-footer-band { background: #16181A; border-top: 3px solid #094552; color: #ffffff; padding: 20px 38px; }
    .cover-foot-label { font-size: 7.5pt; font-weight: 700; letter-spacing: 1.1px; color: #94a3b8; margin-bottom: 4px; }
    .cover-foot-l1 { font-size: 9.5pt; font-weight: 700; color: #ffffff; }
    .cover-foot-l2 { font-size: 8.5pt; color: #cbd5e1; margin-top: 2px; }
    .cover-foot-year { font-size: 11pt; font-weight: 700; color: #ffffff; display: inline-block; border-bottom: 2px solid #094552; padding-bottom: 2px; }

    .toc-heading { color: #094552; }
    .toc-rule { width: 58px; height: 2px; background: #C2591B; margin: 6px auto 0 auto; }
    .toc-table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 9.5pt; font-variant-numeric: tabular-nums; border-bottom: 2px solid #094552; }
    .toc-table th { background: #094552; color: #ffffff; border-right: 1px solid #155b6b; padding: 7px 9px; font-weight: 700; }
    .toc-table th:last-child { border-right: none; }
    .toc-table td { border-bottom: 1px solid #e2e8f0; padding: 6px 9px; vertical-align: top; }
    .toc-lvl-1 { background: #f8fafc; }
    .toc-lvl-1 td { font-weight: 700; color: #094552; }
    .toc-lvl-2 .toc-code { padding-left: 14px; color: #475569; }
    .toc-lvl-2 .toc-title { padding-left: 22px; }
    .toc-page { text-align: right; font-variant-numeric: tabular-nums; }

    /* Structure & Front/Back Matter Styles */
    .bab-title-block { text-align: center; margin: 6px 0 16px 0; }
    .bab-title { font-size: 12pt; font-weight: 700; letter-spacing: 0.4px; color: #094552; }
    .bab-sub-h { font-size: 10.5pt; font-weight: 700; color: #094552; margin: 12px 0 6px 0; }
    .bab-indent { margin-left: 12px; }
    .kp-body { margin-top: 14px; }
    .kp-p { text-align: justify; text-indent: 28px; line-height: 1.65; margin: 0 0 12px 0; font-size: 10pt; }
    .kp-sign-wrap { margin-top: 34px; display: flex; justify-content: flex-end; }
    .kp-sign-box { width: 250px; text-align: center; font-size: 10pt; line-height: 1.45; }
    .kp-sign-company { font-weight: 700; color: #094552; }
    .kp-sign-space { height: 56px; }
    .kp-sign-role { font-weight: 600; color: #334155; }
    .appendix-list { margin: 8px 0 14px 0; }
    .appendix-item { border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 4px; padding: 7px 10px; margin-bottom: 6px; font-size: 9.5pt; }
    .foto-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 8px; }
    .foto-card { border: 1px solid #cbd5e1; border-radius: 4px; background: #ffffff; padding: 10px; min-height: 108px; display: flex; flex-direction: column; justify-content: space-between; }
    .foto-card-label { font-size: 9pt; font-weight: 600; color: #094552; }
    .foto-card-slot { margin-top: 14px; padding-top: 18px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 8pt; color: #94a3b8; }

    @media print {
      body { background: #ffffff; padding: 0; }
      .sheet { box-shadow: none; margin: 0; padding: 0; width: auto; min-height: auto; }
      .cover-inner { min-height: 270mm; }
      .sheet-break { break-before: page; page-break-before: always; }
      .page-break { border-top: none; margin: 0; padding-top: 0; }
    }
  </style>
</head>
<body>
  ${coverSheet}
  ${kpSheet}
  ${tocSheet}
  ${frontListsSheet}
  <div class="sheet sheet-portrait ${body1Break}">
    <table class="page-shell">
      <thead><tr><td>${kop}</td></tr></thead>
      <tfoot><tr><td>${footer}</td></tr></tfoot>
      <tbody><tr><td>${portraitBody1}</td></tr></tbody>
    </table>
  </div>

  <div class="sheet sheet-landscape sheet-break">
    <table class="page-shell">
      <thead><tr><td>${kop}</td></tr></thead>
      <tfoot><tr><td>${footer}</td></tr></tfoot>
      <tbody><tr><td>${landscapeMatriksPengelolaan}</td></tr></tbody>
    </table>
  </div>

  <div class="sheet sheet-portrait sheet-break">
    <table class="page-shell">
      <thead><tr><td>${kop}</td></tr></thead>
      <tfoot><tr><td>${footer}</td></tr></tfoot>
      <tbody><tr><td>${portraitPengelolaanPabrik}</td></tr></tbody>
    </table>
  </div>

  <div class="sheet sheet-landscape sheet-break">
    <table class="page-shell">
      <thead><tr><td>${kop}</td></tr></thead>
      <tfoot><tr><td>${footer}</td></tr></tfoot>
      <tbody><tr><td>${landscapeMatriksPemantauan}</td></tr></tbody>
    </table>
  </div>

  <div class="sheet sheet-portrait sheet-break">
    <table class="page-shell">
      <thead><tr><td>${kop}</td></tr></thead>
      <tfoot><tr><td>${footer}</td></tr></tfoot>
      <tbody><tr><td>${portraitClosing}</td></tr></tbody>
    </table>
  </div>

  ${appendixSheet}
</body>
</html>`;
}
