import { computeNeracaB3Summary, formatIdNumber } from '../components/ProcessDiagrams';
import { base64ToUint8Array } from '../data/mitraMedia';
import type { FlowchartGroup, NeracaAirData, NeracaB3Row } from '../types/uklUpl';

export interface RenderedPngChart {
  data: Uint8Array;
  width: number;
  height: number;
}

function createHiDpiCanvas(
  logicalWidth: number,
  logicalHeight: number,
  scale = 2,
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(logicalWidth * scale);
  canvas.height = Math.round(logicalHeight * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.scale(scale, scale);
  ctx.textBaseline = 'middle';
  return { canvas, ctx };
}

function canvasToPngBytes(canvas: HTMLCanvasElement): Uint8Array | null {
  try {
    const dataUrl = canvas.toDataURL('image/png');
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx < 0) return null;
    const bytes = base64ToUint8Array(dataUrl.slice(commaIdx + 1));
    return bytes.byteLength > 0 ? bytes : null;
  } catch {
    return null;
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapTextLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const rawParagraphs = (text || '').split('\n');
  const lines: string[] = [];
  for (const para of rawParagraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      if (lines.length === 0) lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const test = `${current} ${words[i]}`;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines.length > 0 ? lines : [''];
}

function drawCenteredWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  maxWidth: number,
  lineHeight: number,
) {
  const lines = wrapTextLines(ctx, text, maxWidth);
  const totalH = (lines.length - 1) * lineHeight;
  const startY = centerY - totalH / 2;
  ctx.textAlign = 'center';
  lines.forEach((line, idx) => {
    ctx.fillText(line, centerX, startY + idx * lineHeight);
  });
}

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  tipX: number,
  tipY: number,
  dir: 'down' | 'right',
  color: string,
  size = 6,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  if (dir === 'down') {
    ctx.moveTo(tipX - size * 0.65, tipY - size);
    ctx.lineTo(tipX + size * 0.65, tipY - size);
    ctx.lineTo(tipX, tipY);
  } else {
    ctx.moveTo(tipX - size, tipY - size * 0.6);
    ctx.lineTo(tipX - size, tipY + size * 0.6);
    ctx.lineTo(tipX, tipY);
  }
  ctx.closePath();
  ctx.fill();
}

export function renderFlowchartPng(group: FlowchartGroup): RenderedPngChart | null {
  if (!group.enabled || group.steps.length === 0) return null;

  const width = 560;
  const headerH = 34;
  const stepH = 42;
  const gapY = 18;
  const padTop = 16;
  const padBottom = 16;
  const bodyH = group.steps.length * stepH + Math.max(0, group.steps.length - 1) * gapY;
  const height = headerH + padTop + bodyH + padBottom;

  const handle = createHiDpiCanvas(width, height, 2);
  if (!handle) return null;
  const { canvas, ctx } = handle;

  // Outer Card
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, 1, 1, width - 2, height - 2, 6);
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Header bar
  ctx.save();
  roundRect(ctx, 1, 1, width - 2, height - 2, 6);
  ctx.clip();
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(1, 1, width - 2, headerH);
  ctx.strokeStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.moveTo(1, headerH);
  ctx.lineTo(width - 1, headerH);
  ctx.stroke();
  ctx.fillStyle = '#094552';
  ctx.font = 'bold 11.5px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(group.title, 16, headerH / 2 + 1);
  ctx.restore();

  const leftX = 24;
  const boxW = 246;
  const rightX = 324;
  const impactW = 212;
  const boxMidX = leftX + boxW / 2;

  group.steps.forEach((step, idx) => {
    const y = headerH + padTop + idx * (stepH + gapY);
    const midY = y + stepH / 2;

    // Step box
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, leftX, y, boxW, stepH, 4);
    ctx.fill();
    ctx.strokeStyle = '#094552';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Top teal accent bar
    ctx.fillStyle = '#094552';
    ctx.fillRect(leftX + 1, y, boxW - 2, 3.5);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 10.5px Arial, sans-serif';
    drawCenteredWrappedText(ctx, step.stepName, boxMidX, midY + 1.5, boxW - 18, 12.5);

    // Down arrow to next step
    if (idx < group.steps.length - 1) {
      const nextY = y + stepH + gapY;
      ctx.strokeStyle = '#094552';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(boxMidX, y + stepH);
      ctx.lineTo(boxMidX, nextY - 5);
      ctx.stroke();
      drawArrowHead(ctx, boxMidX, nextY, 'down', '#094552', 6);
    }

    // Impact connector + box
    if (step.impactNote && step.impactNote.trim()) {
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(leftX + boxW, midY);
      ctx.lineTo(rightX - 6, midY);
      ctx.stroke();
      ctx.restore();
      drawArrowHead(ctx, rightX, midY, 'right', '#64748B', 6);

      ctx.fillStyle = '#F8FAFC';
      roundRect(ctx, rightX, y + 2, impactW, stepH - 4, 4);
      ctx.fill();
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.fillStyle = '#334155';
      ctx.font = '9.5px Arial, sans-serif';
      drawCenteredWrappedText(ctx, step.impactNote, rightX + impactW / 2, midY, impactW - 16, 11.5);
    }
  });

  const data = canvasToPngBytes(canvas);
  if (!data) return null;
  return { data, width: 495, height: Math.round((495 * height) / width) };
}

export function renderNeracaAirPng(n: NeracaAirData): RenderedPngChart | null {
  const width = 640;
  const height = 344;
  const handle = createHiDpiCanvas(width, height, 2);
  if (!handle) return null;
  const { canvas, ctx } = handle;

  // Frame
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, 1, 1, width - 2, height - 2, 6);
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const ox = 10;
  const oy = 14;

  // Connectors: Sumur -> Col 2
  ctx.strokeStyle = '#094552';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(ox + 122, oy + 157);
  ctx.lineTo(ox + 140, oy + 157);
  ctx.moveTo(ox + 140, oy + 52);
  ctx.lineTo(ox + 140, oy + 276);
  ctx.moveTo(ox + 140, oy + 52);
  ctx.lineTo(ox + 158, oy + 52);
  ctx.moveTo(ox + 140, oy + 157);
  ctx.lineTo(ox + 158, oy + 157);
  ctx.moveTo(ox + 140, oy + 276);
  ctx.lineTo(ox + 158, oy + 276);
  ctx.stroke();
  drawArrowHead(ctx, ox + 162, oy + 52, 'right', '#094552', 6);
  drawArrowHead(ctx, ox + 162, oy + 157, 'right', '#094552', 6);
  drawArrowHead(ctx, ox + 162, oy + 276, 'right', '#094552', 6);

  // Secondary connectors
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(ox + 288, oy + 52);
  ctx.lineTo(ox + 306, oy + 52);
  ctx.moveTo(ox + 306, oy + 27);
  ctx.lineTo(ox + 306, oy + 79);
  ctx.moveTo(ox + 306, oy + 27);
  ctx.lineTo(ox + 324, oy + 27);
  ctx.moveTo(ox + 306, oy + 79);
  ctx.lineTo(ox + 324, oy + 79);

  ctx.moveTo(ox + 288, oy + 157);
  ctx.lineTo(ox + 306, oy + 157);
  ctx.moveTo(ox + 306, oy + 131);
  ctx.lineTo(ox + 306, oy + 189);
  ctx.moveTo(ox + 306, oy + 131);
  ctx.lineTo(ox + 324, oy + 131);
  ctx.moveTo(ox + 306, oy + 189);
  ctx.lineTo(ox + 324, oy + 189);

  ctx.moveTo(ox + 452, oy + 189);
  ctx.lineTo(ox + 490, oy + 189);
  ctx.moveTo(ox + 555, oy + 212);
  ctx.lineTo(ox + 555, oy + 247);
  ctx.moveTo(ox + 390, oy + 212);
  ctx.lineTo(ox + 390, oy + 276);
  ctx.lineTo(ox + 490, oy + 276);
  ctx.stroke();

  drawArrowHead(ctx, ox + 328, oy + 27, 'right', '#475569', 6);
  drawArrowHead(ctx, ox + 328, oy + 79, 'right', '#475569', 6);
  drawArrowHead(ctx, ox + 328, oy + 131, 'right', '#475569', 6);
  drawArrowHead(ctx, ox + 328, oy + 189, 'right', '#475569', 6);
  drawArrowHead(ctx, ox + 494, oy + 189, 'right', '#475569', 6);
  drawArrowHead(ctx, ox + 555, oy + 251, 'down', '#475569', 6);
  drawArrowHead(ctx, ox + 494, oy + 276, 'right', '#475569', 6);

  // Source node
  ctx.fillStyle = '#094552';
  roundRect(ctx, ox + 4, oy + 130, 118, 54, 4);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 10px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(n.sumurDalamLabel, ox + 63, oy + 149);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '9px Arial, sans-serif';
  ctx.fillText(n.sumurDalamValue, ox + 63, oy + 166);

  const drawTealCard = (x: number, y: number, w: number, h: number, label: string, val: string) => {
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, ox + x, oy + y, w, h, 4);
    ctx.fill();
    ctx.strokeStyle = '#094552';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#094552';
    ctx.fillRect(ox + x + 1, oy + y, w - 2, 3);
    ctx.font = 'bold 10px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, ox + x + w / 2, oy + y + 21);
    ctx.fillStyle = '#0F172A';
    ctx.font = '9px Arial, sans-serif';
    ctx.fillText(val, ox + x + w / 2, oy + y + 37);
  };

  drawTealCard(162, 25, 126, 54, n.prosesProduksiLabel, n.prosesProduksiValue);
  drawTealCard(162, 130, 126, 54, n.domestikLabel, n.domestikValue);
  drawTealCard(162, 249, 126, 54, n.tamanLabel, n.tamanValue);

  const drawSubCard = (x: number, y: number, w: number, h: number, label: string, val: string, borderCol = '#94A3B8') => {
    ctx.fillStyle = '#F8FAFC';
    roundRect(ctx, ox + x, oy + y, w, h, 4);
    ctx.fill();
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 9.5px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, ox + x + w / 2, oy + y + 17);
    ctx.fillStyle = '#475569';
    ctx.font = '8.5px Arial, sans-serif';
    ctx.fillText(val, ox + x + w / 2, oy + y + 32);
  };

  drawSubCard(328, 4, 124, 46, n.menguapLabel, n.menguapValue);
  drawSubCard(328, 56, 124, 46, n.limbahCairLabel, n.limbahCairValue);
  drawSubCard(328, 108, 124, 46, n.konsumsiLabel, n.konsumsiValue);
  drawSubCard(328, 166, 124, 46, n.sanitasiLabel, n.sanitasiValue);
  drawSubCard(494, 166, 122, 46, n.septictankLabel, n.septictankValue, '#64748B');

  // Bypass badge
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, ox + 402, oy + 265, 78, 22, 3);
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#334155';
  ctx.font = '8.5px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(n.saluranLainValue, ox + 441, oy + 276);

  // Saluran Umum terminal
  ctx.fillStyle = '#E6F0F2';
  roundRect(ctx, ox + 494, oy + 251, 122, 50, 4);
  ctx.fill();
  ctx.strokeStyle = '#094552';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.fillStyle = '#094552';
  ctx.font = 'bold 10px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(n.saluranUmumLabel, ox + 555, oy + 276);

  const data = canvasToPngBytes(canvas);
  if (!data) return null;
  return { data, width: 510, height: Math.round((510 * height) / width) };
}

export function renderNeracaB3Png(rows: NeracaB3Row[], periode: string): RenderedPngChart | null {
  const summary = computeNeracaB3Summary(rows);
  const width = 640;
  const headerH = 38;
  const legendH = 28;
  const rowH = 44;
  const footerH = 30;
  const height = headerH + legendH + Math.max(1, summary.rows.length) * rowH + footerH + 14;

  const handle = createHiDpiCanvas(width, height, 2);
  if (!handle) return null;
  const { canvas, ctx } = handle;

  // Frame
  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, 1, 1, width - 2, height - 2, 6);
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Header
  ctx.save();
  roundRect(ctx, 1, 1, width - 2, height - 2, 6);
  ctx.clip();
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(1, 1, width - 2, headerH);
  ctx.strokeStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.moveTo(1, headerH);
  ctx.lineTo(width - 1, headerH);
  ctx.stroke();
  ctx.fillStyle = '#094552';
  ctx.font = 'bold 11px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`Grafik Neraca Limbah B3 — ${periode}`, 14, headerH / 2 + 1);

  ctx.font = 'bold 9px Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(
    `Total Terkelola: ${formatIdNumber(summary.totalDiserahkan)} kg (${summary.totalPctTerkelola}%)`,
    width - 14,
    headerH / 2 + 1,
  );
  ctx.restore();

  // Legend
  const ly = headerH + 15;
  ctx.font = '9.5px Arial, sans-serif';
  ctx.textAlign = 'left';

  ctx.fillStyle = '#094552';
  ctx.fillRect(16, ly - 5, 12, 10);
  ctx.fillStyle = '#0F172A';
  ctx.fillText('Diserahkan Pihak Ke-3 (kg)', 34, ly);

  ctx.fillStyle = '#C2591B';
  ctx.fillRect(204, ly - 5, 12, 10);
  ctx.fillStyle = '#0F172A';
  ctx.fillText('Sisa Tersimpan di TPS B3 (kg)', 222, ly);

  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(408, ly - 5, 12, 10);
  ctx.fillStyle = '#334155';
  ctx.fillText('Total Timbulan (Saldo + Masuk)', 426, ly);

  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(16, headerH + legendH + 2);
  ctx.lineTo(width - 16, headerH + legendH + 2);
  ctx.stroke();

  const maxVal = Math.max(
    1,
    ...summary.rows.map((r) => Math.max(r.saldoAwal + r.dihasilkan, r.diserahkan + r.sisa)),
  );
  const barX = 212;
  const barW = 246;
  const startY = headerH + legendH + 16;

  summary.rows.forEach((item, idx) => {
    const y = startY + idx * rowH;
    const totalIn = item.saldoAwal + item.dihasilkan;
    const trackW = Math.max(2, (totalIn / maxVal) * barW);
    const disW = (item.diserahkan / maxVal) * barW;
    const sisaW = (item.sisa / maxVal) * barW;
    const shortName = item.label.length > 28 ? `${item.label.slice(0, 27)}…` : item.label;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 9.5px Arial, sans-serif';
    ctx.fillText(shortName, 16, y + 6);
    ctx.fillStyle = '#64748B';
    ctx.font = '8.5px Arial, sans-serif';
    ctx.fillText(`Kode: ${item.kode}`, 16, y + 20);

    // Track
    ctx.fillStyle = '#F1F5F9';
    roundRect(ctx, barX, y + 1, barW, 18, 3);
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.stroke();

    if (totalIn > 0) {
      ctx.fillStyle = '#E2E8F0';
      roundRect(ctx, barX, y + 1, trackW, 18, 3);
      ctx.fill();
    }
    if (disW > 0) {
      ctx.fillStyle = '#094552';
      roundRect(ctx, barX, y + 1, disW, 18, 3);
      ctx.fill();
    }
    if (sisaW > 0) {
      ctx.fillStyle = '#C2591B';
      ctx.fillRect(barX + disW, y + 1, sisaW, 18);
    }

    ctx.fillStyle = '#094552';
    ctx.font = 'bold 9px Arial, sans-serif';
    ctx.fillText(
      `${formatIdNumber(item.diserahkan)} / ${formatIdNumber(totalIn)} kg (${item.pctTerkelola}%)`,
      barX + barW + 12,
      y + 10,
    );
  });

  // Footer strip
  const fy = height - footerH;
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(2, fy, width - 4, footerH - 2);
  ctx.strokeStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.moveTo(2, fy);
  ctx.lineTo(width - 2, fy);
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.font = '8.5px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    `Saldo Awal: ${formatIdNumber(summary.totalSaldoAwal)} kg   |   Dihasilkan: ${formatIdNumber(summary.totalDihasilkan)} kg   |   Diserahkan: ${formatIdNumber(summary.totalDiserahkan)} kg   |   Sisa TPS B3: ${formatIdNumber(summary.totalSisa)} kg`,
    16,
    fy + footerH / 2,
  );

  const data = canvasToPngBytes(canvas);
  if (!data) return null;
  return { data, width: 510, height: Math.round((510 * height) / width) };
}

export function getImageSizeFromBytes(
  data: Uint8Array,
  type: 'png' | 'jpg',
  fallbackWidth = 480,
  fallbackHeight = 320,
): { width: number; height: number } {
  if (type === 'png' && data.length >= 24) {
    // PNG IHDR width/height at offsets 16..23 (big endian)
    if (data[0] === 0x89 && data[1] === 0x50 && data[12] === 0x49 && data[13] === 0x48) {
      const w = (data[16] << 24) | (data[17] << 16) | (data[18] << 8) | data[19];
      const h = (data[20] << 24) | (data[21] << 16) | (data[22] << 8) | data[23];
      if (w > 0 && h > 0) return { width: w, height: h };
    }
  } else if (type === 'jpg' && data.length >= 4 && data[0] === 0xff && data[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < data.length) {
      if (data[offset] !== 0xff) break;
      const marker = data[offset + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        const h = (data[offset + 5] << 8) | data[offset + 6];
        const w = (data[offset + 7] << 8) | data[offset + 8];
        if (w > 0 && h > 0) return { width: w, height: h };
        break;
      }
      if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        offset += 2;
      } else {
        const segLen = (data[offset + 2] << 8) | data[offset + 3];
        if (segLen < 2) break;
        offset += 2 + segLen;
      }
    }
  }
  return { width: fallbackWidth, height: fallbackHeight };
}

export function fitDimensionsToBox(
  naturalW: number,
  naturalH: number,
  maxW: number,
  maxH: number,
): { width: number; height: number } {
  if (naturalW <= 0 || naturalH <= 0) return { width: maxW, height: Math.round(maxW * 0.66) };
  const ratio = Math.min(maxW / naturalW, maxH / naturalH);
  return {
    width: Math.max(40, Math.round(naturalW * ratio)),
    height: Math.max(30, Math.round(naturalH * ratio)),
  };
}
