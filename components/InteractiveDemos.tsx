"use client";

import Image from "next/image";
import { useState } from "react";
import { DemoModal } from "@/components/DemoModal";
import { ConciergeDemo } from "@/components/demos/ConciergeDemo";
import { InvoiceExtractorDemo } from "@/components/demos/InvoiceExtractorDemo";
import { KnowledgeVaultDemo } from "@/components/demos/KnowledgeVaultDemo";
import { assets } from "@/lib/assets";
import { secondaryButtonClass } from "@/lib/classes";

const demos = [
  {
    id: "invoice" as const,
    title: "Invoice & Customs Extractor",
    text: "Supplier invoices and packing lists turn into line items, HS codes, and totals.",
    image: assets.demos.invoice,
    alt: "A document splitting into structured data fields",
  },
  {
    id: "concierge" as const,
    title: "Multilingual AI Concierge",
    text: "A booking assistant that answers in English, Dutch, Papiamentu, and Spanish.",
    image: assets.demos.concierge,
    alt: "Chat panel connected to a booking calendar",
  },
  {
    id: "vault" as const,
    title: "Private Knowledge Vault",
    text: "Search internal procedures while a privacy shield hides client names and ID numbers.",
    image: assets.demos.vault,
    alt: "Redacted records beside a shield and lock",
  },
];

type DemoId = (typeof demos)[number]["id"];

export function InteractiveDemos() {
  const [open, setOpen] = useState<DemoId | null>(null);
  const active = demos.find((demo) => demo.id === open);

  return (
    <section id="demos" className="scroll-mt-24 border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">Live demos</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          Try the tools before we install them.
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Each demo runs in your browser with sample records. Nothing you type is uploaded.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {demos.map((demo) => (
            <li key={demo.id} className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface">
              <div className="relative aspect-[16/10]">
                <Image src={demo.image} alt={demo.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold">{demo.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{demo.text}</p>
                <button
                  type="button"
                  className={`${secondaryButtonClass} mt-6 w-fit`}
                  onClick={() => setOpen(demo.id)}
                >
                  Open Live Demo
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {active ? (
        <DemoModal title={active.title} onClose={() => setOpen(null)}>
          {active.id === "invoice" ? <InvoiceExtractorDemo /> : null}
          {active.id === "concierge" ? <ConciergeDemo /> : null}
          {active.id === "vault" ? <KnowledgeVaultDemo /> : null}
        </DemoModal>
      ) : null}
    </section>
  );
}
