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
  if (!shield) {
    return <span className="rounded bg-accent/15 px-1 text-accent">{span.v}</span>;
  }
  return (
    <span
      className="mx-0.5 inline-block h-4 translate-y-0.5 rounded-sm border border-accent/40 bg-navy align-middle"
      style={{ width: `${Math.max(span.v.length, 4)}ch` }}
      role="img"
      aria-label={span.t === "name" ? "Redacted client name" : "Redacted ID number"}
    />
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
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
            shield ? "bg-accent text-navy" : "border border-white/15 text-white"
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
        className="mt-2 w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-white outline-none focus:border-accent"
      />
      <ul className="mt-5 space-y-3">
        {results.length === 0 ? (
          <li className="rounded-2xl border border-white/10 bg-surface p-5 text-sm text-muted">
            No procedure matches that search.
          </li>
        ) : (
          results.map((document) => {
            const concealed = shield && protectedMatch(document, query);
            return (
              <li key={document.id} className="rounded-2xl border border-white/10 bg-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-semibold">{document.title}</h4>
                  <p className="text-xs tracking-wide text-muted uppercase">
                    {document.department} · {document.updated}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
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
