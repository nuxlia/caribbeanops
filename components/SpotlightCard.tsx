"use client";

import { MouseEvent, ReactNode } from "react";

type SpotlightCardProps = {
  className: string;
  children: ReactNode;
};

export function SpotlightCard({ className, children }: SpotlightCardProps) {
  function onMouseMove(event: MouseEvent<HTMLLIElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  }

  return (
    <li onMouseMove={onMouseMove} className={`spotlight-card relative flex flex-col overflow-hidden ${className}`}>
      <span aria-hidden className="spotlight-glow" />
      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
    </li>
  );
}

export function SectionRule() {
  return <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />;
}
