"use client";

import { Shield } from "lucide-react";
import { useMemo, useState } from "react";
import {
  documentText,
  protectedFieldCount,
  vaultDocuments,
  type VaultDocument,
  type VaultSpan,
} from "@/lib/vault";

function highlight(text: string, query: string) {
  const needle = query.trim();
  if (!needle) return text;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "ig"));
  return parts.map((part, index) =>
    part.toLowerCase() === needle.toLowerCase() ? (
      <mark key={`${part}-${index}`} className="rounded bg-accent/25 text-white">
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
}

function SpanView({ span, shield, query }: { span: VaultSpan; shield: boolean; query: string }) {
  if (span.t === "text") return <>{highlight(span.v, query)}</>;
  const label = span.t === "name" ? "Redacted client name" : "Redacted ID number";
  return (
    <span className="relative mx-0.5 inline-grid align-baseline" role="img" aria-label={shield ? label : span.v}>
      <span
        aria-hidden
        className={`col-start-1 row-start-1 rounded px-1 font-mono text-[#00D2D3] transition-all duration-300 ${
          shield ? "scale-95 opacity-0 blur-md" : "bg-[#00D2D3]/10 opacity-100 blur-none"
        }`}
      >
        {span.v}
      </span>
      <span
        aria-hidden
        className={`col-start-1 row-start-1 rounded border border-[#00D2D3]/40 bg-[#00D2D3]/10 px-1.5 font-mono text-[11px] tracking-wide text-[#00D2D3] transition-all duration-300 ${
          shield ? "opacity-100 blur-none" : "scale-95 opacity-0 blur-md"
        }`}
      >
        [REDACTED]
      </span>
    </span>
  );
}

function matches(document: VaultDocument, query: string) {
  if (!query.trim()) return true;
  return documentText(document).toLowerCase().includes(query.trim().toLowerCase());
}

function protectedMatch(document: VaultDocument, query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return false;
  return document.spans.some((span) => span.t !== "text" && span.v.toLowerCase().includes(needle));
}

export function KnowledgeVaultDemo() {
  const [shield, setShield] = useState(true);
  const [query, setQuery] = useState("");
  const hidden = protectedFieldCount(vaultDocuments);

  const results = useMemo(
    () => vaultDocuments.filter((document) => matches(document, query)),
    [query],
  );

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          Search fictional internal procedures. Privacy Shield hides client names and ID numbers in the text on this screen.
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={shield}
          onClick={() => setShield((value) => !value)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-300 ${
            shield
              ? "border-[#00D2D3]/40 bg-[#00D2D3]/10 text-[#00D2D3]"
              : "border-white/15 text-white"
          }`}
        >
          <Shield aria-hidden size={16} />
          Privacy Shield {shield ? "on" : "off"}
        </button>
      </div>
      <p className="mt-3 text-sm text-muted">
        {shield
          ? `${hidden} protected fields are hidden before this record can be read.`
          : "Names and ID numbers are visible in this browser only. Nothing is uploaded."}
      </p>
      <label className="mt-5 block text-sm text-muted" htmlFor="vault-search">
        Search the vault
      </label>
      <input
        id="vault-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Try invoice, customs, or Maria"
        className="mt-2 w-full rounded-xl border border-white/10 bg-[#060D1A] px-4 py-3 font-mono text-sm text-white outline-none focus:border-[#00D2D3]"
      />
      <ul className="mt-5 space-y-3">
        {results.length === 0 ? (
          <li className="glass-panel rounded-2xl p-5 text-sm text-muted">
            No procedure matches that search.
          </li>
        ) : (
          results.map((document) => {
            const concealed = shield && protectedMatch(document, query);
            return (
              <li key={document.id} className="glass-panel rounded-2xl p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-semibold">{document.title}</h4>
                  <p className="font-mono text-xs tracking-wide text-muted uppercase">
                    {document.department} · {document.updated}
                  </p>
                </div>
                <p className="mt-3 font-mono text-sm leading-relaxed text-white/90">
                  {document.spans.map((span, index) => (
                    <SpanView key={`${document.id}-${index}`} span={span} shield={shield} query={query} />
                  ))}
                </p>
                {concealed ? (
                  <p className="mt-3 text-sm text-accent">
                    A protected field matches this search. Turn Privacy Shield off to read the name or ID number.
                  </p>
                ) : null}
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}
