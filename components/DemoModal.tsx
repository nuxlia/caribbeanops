"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { useLenis } from "lenis/react";
import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";

type DemoModalProps = {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

export function DemoModal({ title, onClose, children }: DemoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();
  const lenis = useLenis();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useGSAP(
    () => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        dialog,
        { scale: 0.96, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.45, ease: "power3.out" },
      );
    },
    { scope: dialogRef },
  );

  useEffect(() => {
    lenis?.stop();
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    dialog?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const items = [...dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      )].filter((item) => !item.hasAttribute("disabled"));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lenis?.start();
      previous?.focus();
    };
  }, [lenis]);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-navy/80 backdrop-blur-sm"
        aria-label="Close demo"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative flex max-h-[min(92vh,900px)] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#060D1A] outline-none sm:rounded-3xl"
      >
        <header className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#00D2D3] uppercase">On device</span>
            <h3 id={titleId} className="truncate font-mono text-sm font-medium text-white">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-muted hover:text-white"
            aria-label="Close"
          >
            <X aria-hidden size={18} />
          </button>
        </header>
        <div className="overflow-y-auto bg-[#060D1A] p-5 md:p-6" data-lenis-prevent>
          {children}
        </div>
      </div>
    </div>
  );
}
