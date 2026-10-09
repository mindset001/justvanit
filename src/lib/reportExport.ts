export type ReportCell = string | number;
export type ReportTable = { title: string; columns: string[]; rows: ReportCell[][] };
export type ExportFormat = "pdf" | "csv" | "xlsx";

export const FORMAT_LABEL: Record<ExportFormat, string> = {
  pdf: "PDF",
  csv: "CSV",
  xlsx: "Excel (.xlsx)",
};

const encoder = new TextEncoder();

// ---- CSV -------------------------------------------------------------------------------------

const csvCell = (value: ReportCell) => {
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export function buildCsv(heading: string, tables: ReportTable[]) {
  const lines: string[] = [csvCell(heading), ""];
  for (const table of tables) {
    lines.push(csvCell(table.title), table.columns.map(csvCell).join(","));
    for (const row of table.rows) lines.push(row.map(csvCell).join(","));
    lines.push("");
  }
  // The BOM makes Excel read the file as UTF-8, so £ and accents survive.
  return `﻿${lines.join("\r\n")}`;
}

// ---- XLSX (a zip of a few XML parts, written uncompressed) ---------------------------------

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function zip(files: { name: string; data: Uint8Array }[]) {
  const locals: Uint8Array[] = [];
  const centrals: Uint8Array[] = [];
  let offset = 0;

  for (const { name, data } of files) {
    const nameBytes = encoder.encode(name);
    const crc = crc32(data);

    const local = new Uint8Array(30 + nameBytes.length + data.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true); // version needed
    lv.setUint16(6, 0x0800, true); // UTF-8 names
    lv.setUint16(8, 0, true); // stored, no compression
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    local.set(nameBytes, 30);
    local.set(data, 30 + nameBytes.length);

    const central = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    central.set(nameBytes, 46);

    locals.push(local);
    centrals.push(central);
    offset += local.length;
  }

  const centralSize = centrals.reduce((n, c) => n + c.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  const out = new Uint8Array(offset + centralSize + end.length);
  let at = 0;
  for (const part of [...locals, ...centrals, end]) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

const xml = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);

// Control characters are illegal in XML 1.0 and make Excel report a corrupt file.
const cleanText = (text: string) => xml(text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ""));

const columnName = (index: number) => {
  let name = "";
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) name = String.fromCharCode(65 + ((n - 1) % 26)) + name;
  return name;
};

const sheetName = (title: string, used: Set<string>) => {
  const base = title.replace(/[[\]:*?/\\]/g, " ").trim().slice(0, 31) || "Sheet";
  let name = base;
  for (let i = 2; used.has(name.toLowerCase()); i++) name = `${base.slice(0, 28)} ${i}`;
  used.add(name.toLowerCase());
  return name;
};

function sheetXml(table: ReportTable) {
  const cell = (value: ReportCell, col: number, row: number) => {
    const ref = `${columnName(col)}${row}`;
    return typeof value === "number" && Number.isFinite(value)
      ? `<c r="${ref}"><v>${value}</v></c>`
      : `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${cleanText(String(value))}</t></is></c>`;
  };
  const rows = [table.columns, ...table.rows]
    .map((cells, r) => `<row r="${r + 1}">${cells.map((v, c) => cell(v, c, r + 1)).join("")}</row>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${rows}</sheetData></worksheet>`;
}

export function buildXlsx(tables: ReportTable[]) {
  const used = new Set<string>();
  const names = tables.map((t) => sheetName(t.title, used));
  const head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";

  const files = [
    {
      name: "[Content_Types].xml",
      text: `${head}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${tables
        .map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`)
        .join("")}</Types>`,
    },
    {
      name: "_rels/.rels",
      text: `${head}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    },
    {
      name: "xl/workbook.xml",
      text: `${head}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheets>${names
        .map((n, i) => `<sheet name="${xml(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`)
        .join("")}</sheets></workbook>`,
    },
    {
      name: "xl/_rels/workbook.xml.rels",
      text: `${head}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${tables
        .map((_, i) => `<Relationship Id="rId${i + 1}" Type="${R}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`)
        .join("")}</Relationships>`,
    },
    ...tables.map((t, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, text: sheetXml(t) })),
  ];

  return zip(files.map((f) => ({ name: f.name, data: encoder.encode(f.text) })));
}

// ---- PDF (a print-ready page; the browser's print dialog saves it as PDF) --------------------

export function buildPrintHtml(heading: string, tables: ReportTable[]) {
  const section = (t: ReportTable) =>
    `<h2>${xml(t.title)}</h2><table><thead><tr>${t.columns.map((c) => `<th>${xml(c)}</th>`).join("")}</tr></thead><tbody>${t.rows
      .map((r) => `<tr>${r.map((c) => `<td>${xml(String(c))}</td>`).join("")}</tr>`)
      .join("")}</tbody></table>`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>${xml(heading)}</title><style>
    body{font-family:system-ui,sans-serif;color:#18181b;margin:32px}
    h1{font-size:20px;margin:0 0 4px} p{color:#52525b;font-size:12px;margin:0 0 24px}
    h2{font-size:14px;margin:24px 0 8px} table{border-collapse:collapse;width:100%;font-size:11px}
    th,td{border:1px solid #e4e4e7;padding:6px 8px;text-align:left} th{background:#f4f4f5}
    tr{page-break-inside:avoid}
  </style></head><body><h1>${xml(heading)}</h1><p>Generated ${new Date().toLocaleString("en-GB")} · JustVanIt</p>${tables.map(section).join("")}</body></html>`;
}

// ---- Delivering the file ---------------------------------------------------------------------

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Returns false only when the PDF window was blocked by the browser.
export function exportReport(format: ExportFormat, baseName: string, heading: string, tables: ReportTable[]) {
  if (format === "csv") {
    saveBlob(new Blob([buildCsv(heading, tables)], { type: "text/csv;charset=utf-8" }), `${baseName}.csv`);
    return true;
  }
  if (format === "xlsx") {
    const bytes = buildXlsx(tables);
    saveBlob(
      new Blob([bytes as BlobPart], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }),
      `${baseName}.xlsx`
    );
    return true;
  }

  const win = window.open("", "_blank");
  if (!win) return false;
  win.document.write(buildPrintHtml(heading, tables));
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 300);
  return true;
}
