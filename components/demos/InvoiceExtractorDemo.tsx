"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { secondaryButtonClass } from "@/lib/classes";
import {
  extractDocument,
  invoiceSample,
  packingSample,
  type InvoiceExtraction,
} from "@/lib/invoice";

const samples = [
  { id: "invoice", label: "Supplier invoice", source: invoiceSample },
  { id: "packing", label: "Packing list", source: packingSample },
] as const;

export function InvoiceExtractorDemo() {
  const [source, setSource] = useState(invoiceSample);
  const [activeSample, setActiveSample] = useState<(typeof samples)[number]["id"]>("invoice");
  const [phase, setPhase] = useState<"idle" | "scanning" | "done">("idle");
  const [result, setResult] = useState<InvoiceExtraction | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (phase !== "scanning") return;
    const timeout = window.setTimeout(() => {
      setResult(extractDocument(source));
      setPhase("done");
    }, 700);
    return () => window.clearTimeout(timeout);
  }, [phase, source]);

  function loadSample(id: (typeof samples)[number]["id"]) {
    const sample = samples.find((item) => item.id === id);
    if (!sample) return;
    setActiveSample(id);
    setSource(sample.source);
    setResult(null);
    setPhase("idle");
    setCopied(false);
  }

  async function copyJson() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const fields = result
    ? [
        ["Document", result.documentType],
        ["Supplier", result.supplier],
        ["Number", result.documentNumber],
        ["Date", result.date],
        ["Bill to", result.billTo],
        ["Currency", result.currency],
        ["Incoterms", result.incoterms],
        ["Port", result.port],
        ["Subtotal", result.subtotal],
        ["OB", result.tax],
        ["Total", result.total],
      ]
    : [];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <p className="text-sm leading-relaxed text-muted">
          Paste a supplier invoice or packing list. The extractor pulls the parties, HS codes, and totals. This run stays in your browser.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {samples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => loadSample(sample.id)}
              className={`rounded-full border px-3 py-1.5 font-mono text-xs ${
                activeSample === sample.id && source === sample.source
                  ? "border-[#00D2D3]/40 bg-[#00D2D3]/10 text-[#00D2D3]"
                  : "border-white/10 text-white/50 hover:text-white"
              }`}
            >
              {sample.label}
            </button>
          ))}
        </div>
        <label className="mt-4 block text-sm text-muted" htmlFor="invoice-source">
          Source document
        </label>
        <textarea
          id="invoice-source"
          value={source}
          onChange={(event) => {
            setSource(event.target.value);
            setPhase("idle");
            setResult(null);
          }}
          spellCheck={false}
          className="mt-2 h-72 w-full resize-y rounded-2xl border border-white/10 bg-[#060D1A] p-4 font-mono text-xs leading-relaxed text-white outline-none focus:border-[#00D2D3]"
        />
        <button
          type="button"
          className={`${secondaryButtonClass} mt-4`}
          onClick={() => setPhase("scanning")}
          disabled={phase === "scanning" || source.trim().length === 0}
        >
          {phase === "scanning" ? "Reading document…" : "Extract records"}
        </button>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#060D1A] p-5 font-mono">
        {phase === "scanning" ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-accent/50 to-transparent scan-line" />
        ) : null}
        <div className="flex items-center justify-between gap-3">
          <h4 className="font-semibold">Structured record</h4>
          <button
            type="button"
            onClick={copyJson}
            disabled={!result}
            className="inline-flex items-center gap-1.5 text-sm text-accent disabled:text-muted"
          >
            {copied ? <Check aria-hidden size={14} /> : <Copy aria-hidden size={14} />}
            {copied ? "Copied" : "Copy JSON"}
          </button>
        </div>
        {!result ? (
          <p className="mt-8 text-sm text-muted">
            {phase === "scanning" ? "Scanning lines, codes, and totals." : "Run an extraction to fill this record."}
          </p>
        ) : (
          <div className="mt-4">
            <dl className="grid grid-cols-2 gap-3">
              {fields.map(([label, value], index) => (
                <div key={label} className="rise-in" style={{ animationDelay: `${index * 40}ms` }}>
                  <dt className="font-mono text-xs tracking-wide text-muted uppercase">{label}</dt>
                  <dd className="mt-1 font-mono text-sm text-white">{value || "—"}</dd>
                </div>
              ))}
            </dl>
            <p
              className={`mt-4 inline-flex rounded-full border px-3 py-1 font-mono text-xs ${
                result.linesMatchSubtotal
                  ? "border-[#00D2D3]/40 bg-[#00D2D3]/10 text-[#00D2D3]"
                  : "border-white/15 text-white/50"
              }`}
            >
              {result.lines.length === 0
                ? "No line items matched. Keep the quantity, HS code, description, and amount on one line."
                : result.linesMatchSubtotal
                  ? `${result.lines.length} line items. The line totals match the subtotal.`
                  : `${result.lines.length} line items. The line totals do not match the subtotal.`}
            </p>
            {result.lines.length > 0 ? (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[28rem] text-left text-sm">
                  <caption className="sr-only">Extracted line items</caption>
                  <thead className="font-mono text-xs tracking-wide text-muted uppercase">
                    <tr>
                      <th className="py-2 pr-3 font-medium">Qty</th>
                      <th className="py-2 pr-3 font-medium">HS</th>
                      <th className="py-2 pr-3 font-medium">Description</th>
                      <th className="py-2 text-right font-medium">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.lines.map((line) => (
                      <tr key={`${line.hs}-${line.description}`} className="border-t border-white/10">
                        <td className="py-2 pr-3 font-mono">{line.qty}</td>
                        <td className="py-2 pr-3 font-mono text-accent">{line.hs}</td>
                        <td className="py-2 pr-3">{line.description}</td>
                        <td className="py-2 text-right font-mono">{line.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
