"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

type HashLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
};

export function HashLink({ href, className, children, onNavigate }: HashLinkProps) {
  const lenis = useLenis();

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();
    const url = new URL(event.currentTarget.href);
    if (url.pathname !== window.location.pathname || !url.hash) return;
    event.preventDefault();
    lenis?.scrollTo(url.hash, { offset: -80 });
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
