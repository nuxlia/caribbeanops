"use client";

import { LayoutDashboard, ShieldCheck, Workflow } from "lucide-react";
import { SectionRule, SpotlightCard } from "@/components/SpotlightCard";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useRef } from "react";

const cards = [
  {
    title: "Workflow Audits & Automation",
    icon: Workflow,
    body: "We sit with the people who do the work, time every handoff, and replace the steps that repeat. Supplier invoices, packing lists, and customs files move from the inbox into structured records.",
    points: ["Hours saved, counted before any code", "Bottlenecks mapped on the real desk", "Documents ready for the next system"],
    large: true,
  },
  {
    title: "Custom Internal Tools",
    icon: LayoutDashboard,
    body: "Lightweight dashboards and portals shaped around the screens your team already uses, not a suite you have to work around.",
    points: [],
    large: false,
  },
  {
    title: "AI Workshops & Security",
    icon: ShieldCheck,
    body: "Hands-on sessions at your office, plus a privacy layer that redacts client names and ID numbers before a model can see them.",
    points: [],
    large: false,
  },
];

export function ServicesBento() {
  const root = useRef<HTMLElement>(null);
  const { ready, reduce } = useReducedMotion();

  useGSAP(
    () => {
      if (!ready || reduce) return;
      gsap.from(".service-card", {
        y: 48,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".service-grid",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: root, dependencies: [ready, reduce], revertOnUpdate: true },
  );

  return (
    <section id="solutions" ref={root} className="scroll-mt-24">
      <SectionRule />
      <div className="mx-auto max-w-6xl px-6 py-32">
        <p className="font-mono text-sm font-medium tracking-[0.18em] text-accent uppercase">Solutions</p>
        <h2 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight md:text-6xl">
          Systems for the work that still happens by hand.
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          CaribbeanOPS installs operational performance systems on-site in Curaçao. We measure the manual load first, then automate the part that pays for itself.
        </p>
        <ul className="service-grid mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <SpotlightCard
                key={card.title}
                className={`service-card glass-panel rounded-3xl transition-transform duration-300 hover:-translate-y-1 ${
                  card.large ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon aria-hidden size={22} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{card.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{card.body}</p>
                  {card.points.length > 0 ? (
                    <ul className="mt-6 space-y-2 text-sm text-white/90">
                      {card.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                          {point}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </SpotlightCard>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
