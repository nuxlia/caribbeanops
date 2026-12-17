export type InvoiceLine = {
  qty: string;
  hs: string;
  description: string;
  amount: string;
};

export type InvoiceExtraction = {
  documentType: string;
  supplier: string;
  documentNumber: string;
  date: string;
  billTo: string;
  currency: string;
  incoterms: string;
  port: string;
  lines: InvoiceLine[];
  subtotal: string;
  tax: string;
  total: string;
  linesMatchSubtotal: boolean;
};

export const invoiceSample = `INVOICE
Caribbean Freight Supplies N.V.
Kaya Industria 14, Willemstad, Curaçao
Invoice No: CFS-2026-1842
Date: 12 December 2026
Bill to: Harbour House Hotel N.V.
Currency: ANG

40  6302.21  Cotton bed linen, queen  3,280.00
12  3923.21  Plastic packing crates  540.00
6  8418.10  Reach-in refrigerator  2,160.00

Subtotal: 5,980.00
OB: 358.80
Total: 6,338.80
Incoterms: CIF Willemstad
Port of entry: Willemstad`;

export const packingSample = `PACKING LIST
Antilles Cold Chain N.V.
Document No: PL-8841
Date: 2 December 2026
Consignee: Harbour House Hotel N.V.
Currency: ANG

24  0303.54  Frozen mackerel, 10 kg  1,440.00
18  2009.79  Passionfruit juice, case  860.00

Subtotal: 2,300.00
OB: 138.00
Total: 2,438.00
Incoterms: FOB Willemstad
Port of entry: Willemstad`;

function field(source: string, label: string) {
  const pattern = new RegExp(`^${label}\\s*:\\s*(.+)$`, "im");
  return source.match(pattern)?.[1]?.trim() ?? "";
}

function money(value: string) {
  const amount = Number(value.replace(/,/g, ""));
  return Number.isFinite(amount) ? amount : null;
}

export function extractDocument(source: string): InvoiceExtraction {
  const lines: InvoiceLine[] = [];
  const linePattern =
    /^\s*(\d+)\s+(\d{4}(?:\.\d{2})?)\s+(.+?)\s+([\d,]+\.\d{2})\s*$/;

  for (const raw of source.split(/\r?\n/)) {
    const match = raw.match(linePattern);
    if (!match) continue;
    lines.push({
      qty: match[1],
      hs: match[2],
      description: match[3].trim(),
      amount: match[4],
    });
  }

  const supplier =
    source
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => /N\.V\.|B\.V\./.test(line) && !/^bill to|^consignee/i.test(line)) ??
    "";

  const subtotal = field(source, "Subtotal");
  const lineSum = lines.reduce((sum, line) => sum + (money(line.amount) ?? 0), 0);
  const subtotalValue = money(subtotal);
  const linesMatchSubtotal =
    subtotalValue !== null && Math.abs(lineSum - subtotalValue) < 0.01;

  return {
    documentType: /packing list/i.test(source) ? "Packing list" : "Supplier invoice",
    supplier,
    documentNumber: field(source, "Invoice No") || field(source, "Document No"),
    date: field(source, "Date"),
    billTo: field(source, "Bill to") || field(source, "Consignee"),
    currency: field(source, "Currency") || "ANG",
    incoterms: field(source, "Incoterms"),
    port: field(source, "Port of entry") || field(source, "Port"),
    lines,
    subtotal,
    tax: field(source, "OB") || field(source, "Tax"),
    total: field(source, "Total"),
    linesMatchSubtotal,
  };
}
