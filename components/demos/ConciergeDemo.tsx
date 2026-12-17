"use client";

import { useEffect, useRef, useState } from "react";
import {
  conciergeLanguages,
  conciergeReplies,
  detectConciergeIntent,
  type ConciergeLang,
} from "@/lib/concierge";

type ChatMessage = { id: number; role: "user" | "assistant"; text: string };
type Pending = "stay" | "name" | null;

export function ConciergeDemo() {
  const [lang, setLang] = useState<ConciergeLang>("en");
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [pending, setPending] = useState<Pending>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: "assistant", text: conciergeReplies.en.greet },
  ]);
  const nextId = useRef(2);
  const scroller = useRef<HTMLDivElement>(null);
  const replyTimer = useRef<number | null>(null);
  const copy = conciergeReplies[lang];

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    return () => {
      if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
    };
  }, []);

  function changeLanguage(next: ConciergeLang) {
    if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
    setLang(next);
    setPending(null);
    setDraft("");
    setTyping(false);
    setMessages([{ id: nextId.current++, role: "assistant", text: conciergeReplies[next].greet }]);
  }

  function respond(text: string) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    const userId = nextId.current++;
    setMessages((current) => [...current, { id: userId, role: "user", text: trimmed }]);
    setDraft("");
    setTyping(true);

    const intent = detectConciergeIntent(trimmed);
    const replies = conciergeReplies[lang];
    let answer = replies.fallback;
    let nextPending: Pending = null;

    if (intent !== "fallback") {
      answer = replies[intent];
      nextPending = intent === "book" ? "stay" : null;
    } else if (pending === "stay") {
      answer = replies.stay(trimmed.slice(0, 140));
      nextPending = "name";
    } else if (pending === "name") {
      answer = replies.name(trimmed.slice(0, 140));
      nextPending = null;
    }

    replyTimer.current = window.setTimeout(() => {
      setPending(nextPending);
      setMessages((current) => [...current, { id: nextId.current++, role: "assistant", text: answer }]);
      setTyping(false);
    }, 650);
  }

  return (
    <div>
      <p className="text-sm leading-relaxed text-muted">
        Sample deployment for Harbour House in Willemstad. Switch language and book a room. Messages stay in this browser.
      </p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Concierge language">
        {conciergeLanguages.map((language) => (
          <button
            key={language.id}
            type="button"
            onClick={() => changeLanguage(language.id)}
            aria-pressed={lang === language.id}
            className={`rounded-full px-3 py-1.5 text-sm ${
              lang === language.id ? "bg-accent text-navy" : "border border-white/10 text-muted hover:text-white"
            }`}
          >
            {language.label}
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-surface">
        <div className="border-b border-white/10 px-4 py-3 text-sm font-semibold">{copy.title}</div>
        <div ref={scroller} className="h-80 space-y-3 overflow-y-auto px-4 py-4" data-lenis-prevent aria-live="polite">
          {messages.map((message) => (
            <p
              key={message.id}
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                message.role === "user"
                  ? "ml-auto bg-accent text-navy"
                  : "bg-navy text-white"
              }`}
            >
              {message.text}
            </p>
          ))}
          {typing ? (
            <p className="w-fit rounded-2xl bg-navy px-4 py-2.5 text-sm text-muted">Typing…</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">
          {copy.suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => respond(suggestion)}
              className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-muted hover:text-white"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <form
          className="flex gap-2 border-t border-white/10 p-3"
          onSubmit={(event) => {
            event.preventDefault();
            respond(draft);
          }}
        >
          <label className="sr-only" htmlFor="concierge-draft">
            Message
          </label>
          <input
            id="concierge-draft"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={copy.placeholder}
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-navy px-4 py-2.5 text-sm text-white outline-none focus:border-accent"
          />
          <button
            type="submit"
            disabled={typing || draft.trim().length === 0}
            className="rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-navy disabled:opacity-50"
          >
            {copy.send}
          </button>
        </form>
      </div>
    </div>
  );
}
