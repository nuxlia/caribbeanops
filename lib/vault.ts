export type VaultSpan =
  | { t: "text"; v: string }
  | { t: "name" | "id"; v: string };

export type VaultDocument = {
  id: string;
  title: string;
  department: string;
  updated: string;
  spans: VaultSpan[];
};

export const vaultDocuments: VaultDocument[] = [
  {
    id: "sop-invoices",
    title: "SOP — Supplier invoice intake",
    department: "Finance",
    updated: "4 Dec 2026",
    spans: [
      { t: "text", v: "Log every supplier invoice the day it arrives. The reviewer on duty is " },
      { t: "name", v: "Maria Henriquez" },
      { t: "text", v: " (" },
      { t: "id", v: "ID 199204381" },
      { t: "text", v: "). Amounts above ANG 2,500 need a second check from " },
      { t: "name", v: "Andres Croes" },
      { t: "text", v: " (" },
      { t: "id", v: "ID 198511902" },
      { t: "text", v: ") before the invoice is released to payment." },
    ],
  },
  {
    id: "harbour-house",
    title: "Client file — Harbour House Hotel",
    department: "Accounts",
    updated: "28 Nov 2026",
    spans: [
      { t: "text", v: "Harbour House Hotel N.V. runs a nightly export of folios. The primary contact is " },
      { t: "name", v: "Juan Pieters" },
      { t: "text", v: " (" },
      { t: "id", v: "ID 197803114" },
      { t: "text", v: "). Guest names stay in the hotel system. This file only keeps the workflow and the billing contact." },
    ],
  },
  {
    id: "customs",
    title: "Customs checklist — Pietermaai imports",
    department: "Operations",
    updated: "19 Nov 2026",
    spans: [
      {
        t: "text",
        v: "Match the packing list to the HS codes before the broker files at Willemstad. Confirm quantities, incoterms, and the consignee. The broker packet is prepared by ",
      },
      { t: "name", v: "Sofia Maduro" },
      { t: "text", v: " (" },
      { t: "id", v: "ID 199512776" },
      { t: "text", v: ")." },
    ],
  },
  {
    id: "workshop",
    title: "Workshop roster — March session",
    department: "Training",
    updated: "9 Dec 2026",
    spans: [
      { t: "text", v: "The on-site workshop covers document intake and the privacy shield. Attendance is confirmed for " },
      { t: "name", v: "Maria Henriquez" },
      { t: "text", v: " and " },
      { t: "name", v: "Andres Croes" },
      { t: "text", v: ". Bring one real invoice with the client name already removed." },
    ],
  },
];

export function documentText(document: VaultDocument) {
  return document.spans.map((span) => span.v).join("");
}

export function protectedFieldCount(documents: VaultDocument[]) {
  return documents.reduce(
    (count, document) => count + document.spans.filter((span) => span.t !== "text").length,
    0,
  );
}
