"use client";

import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { HashLink } from "@/components/HashLink";

const headerButtonClass =
  "inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-3 py-2 text-xs font-semibold text-navy sm:px-5 sm:py-2.5 sm:text-sm";

const links = [
  { href: "/#solutions", label: "Solutions" },
  { href: "/#demos", label: "Live Demos" },
  { href: "/#process", label: "Process" },
  { href: "/#security", label: "Security" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [lenis, open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[72px] border-b border-white/10 bg-navy/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" aria-label="CaribbeanOPS home" className="shrink-0" onClick={() => setOpen(false)}>
          <BrandLogo variant="responsive" priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <HashLink
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-white"
            >
              {link.label}
            </HashLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <HashLink href="/#contact" className={headerButtonClass} onNavigate={() => setOpen(false)}>
            Book On-Site Audit
          </HashLink>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-[72px] border-b border-white/10 bg-navy/95 px-4 py-4 backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <HashLink
                  href={link.href}
                  onNavigate={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base text-white hover:bg-white/5"
                >
                  {link.label}
                </HashLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
