"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { heroFrames, heroSnapPoints } from "@/lib/hero-frames";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useLenis } from "lenis/react";

const STEP_COUNT = heroFrames.length;
const OPEN_CLIP = "inset(0% 0% 0% 0%)";
const CLOSED_CLIP = "inset(100% 0% 0% 0%)";

function badgeFor(index: number) {
  const frame = heroFrames[index];
  const name = frame.title.replace(/^\d+\s*\/\s*/, "").toUpperCase();
  const total = String(STEP_COUNT).padStart(2, "0");
  return `${frame.step} / ${total} — ${name}`;
}

function headlineFor(index: number) {
  if (index === 0) return "Operational systems, installed where you work.";
  return heroFrames[index].title.replace(/^\d+\s*\/\s*/, "");
}

export function HeroScrollShowcase() {
  const root = useRef<HTMLElement>(null);
  const clips = useRef<(HTMLDivElement | null)[]>([]);
  const zooms = useRef<(HTMLDivElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const activeRef = useRef(0);
  const copyReady = useRef(false);
  const [active, setActive] = useState(0);
  const { ready, reduce } = useReducedMotion();
  const lenis = useLenis();

  useGSAP(
    () => {
      if (!ready) return;
      const clipNodes = clips.current.filter((node): node is HTMLDivElement => node !== null);
      const zoomNodes = zooms.current.filter((node): node is HTMLDivElement => node !== null);
      if (clipNodes.length !== STEP_COUNT || zoomNodes.length !== STEP_COUNT) return;

      const ctx = gsap.context(() => {
        if (reduce) {
          const shown = activeRef.current;
          gsap.set(clipNodes, { clipPath: (index) => (index === shown ? OPEN_CLIP : CLOSED_CLIP) });
          gsap.set(zoomNodes, { scale: 1, transformOrigin: "center center" });
          if (barRef.current) gsap.set(barRef.current, { scaleX: shown / (STEP_COUNT - 1) });
          return;
        }

        gsap.set(clipNodes, { clipPath: (index) => (index === 0 ? OPEN_CLIP : CLOSED_CLIP) });
        gsap.set(zoomNodes, { scale: (index) => (index === 0 ? 1 : 1.12), transformOrigin: "center center" });

        const setBar = barRef.current ? gsap.quickSetter(barRef.current, "scaleX") : null;

        const timeline = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            id: "hero-sequence",
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            snap: {
              snapTo: [...heroSnapPoints],
              duration: 0.45,
              delay: 0.08,
              ease: "power1.inOut",
            },
            onUpdate: (self) => {
              setBar?.(self.progress);
              const nearest = gsap.utils.clamp(0, STEP_COUNT - 1, Math.round(self.progress / 0.2));
              if (nearest !== activeRef.current) {
                activeRef.current = nearest;
                setActive(nearest);
              }
            },
          },
        });

        for (let index = 1; index < STEP_COUNT; index += 1) {
          timeline.to(clipNodes[index], { clipPath: OPEN_CLIP }, index - 1);
          timeline.to(zoomNodes[index], { scale: 1 }, index - 1);
        }
      });

      return () => ctx.revert();
    },
    { scope: root, dependencies: [ready, reduce], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      if (!ready || !reduce) return;
      const clipNodes = clips.current.filter((node): node is HTMLDivElement => node !== null);
      const zoomNodes = zooms.current.filter((node): node is HTMLDivElement => node !== null);
      if (clipNodes.length !== STEP_COUNT || zoomNodes.length !== STEP_COUNT) return;
      gsap.set(clipNodes, { clipPath: (index) => (index === active ? OPEN_CLIP : CLOSED_CLIP) });
      gsap.set(zoomNodes, { scale: 1, transformOrigin: "center center" });
      if (barRef.current) gsap.set(barRef.current, { scaleX: active / (STEP_COUNT - 1) });
    },
    { scope: root, dependencies: [active, ready, reduce], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      const nodes = [headlineRef.current, copyRef.current].filter((node): node is HTMLElement => node !== null);
      if (!ready || nodes.length === 0) return;

      if (reduce || !copyReady.current) {
        copyReady.current = true;
        gsap.set(nodes, { y: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        nodes,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.08, overwrite: "auto" },
      );
    },
    { scope: root, dependencies: [active, ready, reduce], revertOnUpdate: true },
  );

  function goTo(index: number) {
    if (reduce || !ready) {
      activeRef.current = index;
      setActive(index);
      return;
    }

    const trigger = ScrollTrigger.getById("hero-sequence");
    if (!trigger || !lenis) return;
    const y = trigger.start + (trigger.end - trigger.start) * (index / (STEP_COUNT - 1));
    lenis.scrollTo(y, { force: true });
  }

  const frame = heroFrames[active];

  return (
    <section ref={root} className="hero-scroll-track relative h-[700vh]" aria-label="CaribbeanOPS services">
      <div className="sticky top-0 h-screen overflow-clip bg-[#060D1A]">
        {heroFrames.map((item, index) => (
          <div
            key={item.id}
            ref={(node) => {
              clips.current[index] = node;
            }}
            className="absolute inset-0 overflow-clip will-change-[clip-path]"
            style={{
              zIndex: index,
              clipPath: index === 0 ? OPEN_CLIP : CLOSED_CLIP,
            }}
            aria-hidden={index !== active}
          >
            <div
              ref={(node) => {
                zooms.current[index] = node;
              }}
              className="absolute inset-0 will-change-transform"
              style={{ transform: index === 0 ? "scale(1)" : "scale(1.12)" }}
            >
              <Image
                src={item.src}
                alt={index === active ? item.alt : ""}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_0%,#060D1A_95%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-[#060D1A] via-[#060D1A]/60 to-transparent" />

        <div className="glass-panel absolute bottom-6 left-4 z-20 w-[min(36rem,calc(100%-4.75rem))] max-w-xl overflow-hidden rounded-2xl p-8 md:bottom-10 md:left-8">
          <p className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] text-[#00D2D3] uppercase">
            <span className="relative flex h-1.5 w-1.5">
              <span className="hud-dot absolute inline-flex h-full w-full rounded-full bg-[#00D2D3]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00D2D3]" />
            </span>
            {badgeFor(active)}
          </p>
          <div className="mt-4 overflow-hidden pb-1">
            <h1 ref={headlineRef} className="text-3xl font-bold text-white md:text-4xl md:leading-tight">
              {headlineFor(active)}
            </h1>
          </div>
          <div className="mt-3 overflow-hidden">
            <p ref={copyRef} className="text-base leading-relaxed text-white/80" aria-live={reduce ? "polite" : "off"}>
              {frame.text}
            </p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10">
            <div ref={barRef} className="h-full w-full origin-left bg-[#00D2D3]" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>

        <nav
          aria-label="Showcase steps"
          className="absolute top-[22%] right-3 z-20 flex flex-col gap-3 md:top-1/2 md:right-6 md:-translate-y-1/2"
        >
          {heroFrames.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(index)}
                aria-current={selected ? "step" : undefined}
                className={`flex items-center justify-end gap-2 font-mono text-[11px] tracking-wider transition-colors ${
                  selected ? "text-[#00D2D3]" : "text-white/40 hover:text-white"
                }`}
              >
                <span className="sr-only">{item.title}</span>
                <span aria-hidden="true">{item.step}</span>
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${selected ? "bg-[#00D2D3]" : "bg-white/25"}`}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
