"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { heroFrames, heroSnapPoints, type FrameSequence, type HeroFrame } from "@/lib/hero-frames";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useLenis } from "lenis/react";

export function HeroScrollShowcase() {
  const root = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const { ready, reduce } = useReducedMotion();
  const lenis = useLenis();

  useGSAP(
    () => {
      const nodes = layers.current.filter((node): node is HTMLDivElement => node !== null);
      if (!ready || nodes.length === 0) return;

      if (reduce) {
        nodes.forEach((node, index) => {
          gsap.set(node, { opacity: index === activeRef.current ? 1 : 0, scale: 1 });
        });
        return;
      }

      const setOpacity = nodes.map((node) => gsap.quickSetter(node, "opacity"));
      const setScale = nodes.map((node) => gsap.quickSetter(node, "scale"));

      const applyProgress = (progress: number) => {
        nodes.forEach((_, index) => {
          const center = index / (nodes.length - 1);
          const visibility = gsap.utils.clamp(0, 1, 1 - Math.abs(progress - center) / 0.2);
          setOpacity[index](visibility);
          setScale[index](1.08 - 0.08 * visibility);
        });
        const nearest = gsap.utils.clamp(0, nodes.length - 1, Math.round(progress / 0.2));
        if (nearest !== activeRef.current) {
          activeRef.current = nearest;
          setActive(nearest);
        }
      };

      const progress = { value: 0 };
      gsap.to(progress, {
        value: 1,
        ease: "none",
        scrollTrigger: {
          id: "hero-sequence",
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          snap: [...heroSnapPoints],
          onUpdate: (self) => applyProgress(self.progress),
        },
      });

      applyProgress(0);
    },
    { scope: root, dependencies: [ready, reduce], revertOnUpdate: true },
  );

  function goTo(index: number) {
    const nodes = layers.current.filter((node): node is HTMLDivElement => node !== null);
    if (reduce || !ready) {
      activeRef.current = index;
      setActive(index);
      nodes.forEach((node, layer) => {
        gsap.set(node, { opacity: layer === index ? 1 : 0, scale: 1 });
      });
      return;
    }

    const trigger = ScrollTrigger.getById("hero-sequence");
    if (!trigger || !lenis) return;
    const y = trigger.start + (trigger.end - trigger.start) * (index / (heroFrames.length - 1));
    lenis.scrollTo(y, { force: true });
  }

  const frame = heroFrames[active];

  return (
    <section ref={root} className="hero-scroll-track relative" aria-label="CaribbeanOPS services">
      <div className="sticky top-0 h-screen overflow-hidden">
        {heroFrames.map((item, index) => (
          <div
            key={item.id}
            ref={(node) => {
              layers.current[index] = node;
            }}
            className={`absolute inset-0 will-change-transform ${index === 0 ? "opacity-100" : "opacity-0"}`}
            aria-hidden={index !== active}
          >
            <HeroFrameVisual frame={item} priority={index === 0} />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/35 to-navy/10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy via-navy/70 to-transparent" />

        <div className="absolute top-24 right-16 left-4 z-10 max-w-xl md:top-28 md:left-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-accent uppercase">
            Operational Performance Systems
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-5xl md:leading-tight">
            Operational systems, installed where you work.
          </h1>
        </div>

        <div className="absolute right-16 bottom-5 left-4 z-10 max-w-xl rounded-2xl border border-accent/30 bg-navy/75 p-6 backdrop-blur-md md:bottom-10 md:left-8">
          <div key={frame.id} className="rise-in" aria-live={reduce ? "polite" : "off"}>
            <p className="text-sm font-semibold tracking-wide text-accent">{frame.title}</p>
            <p className="mt-2 text-base leading-relaxed text-white md:text-lg">{frame.text}</p>
          </div>
        </div>

        <nav aria-label="Showcase steps" className="absolute top-1/2 right-3 z-10 flex -translate-y-1/2 flex-col gap-3 md:right-6">
          {heroFrames.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index)}
              aria-current={index === active ? "step" : undefined}
              className={`text-left text-xs font-semibold tracking-wider transition-colors ${
                index === active ? "text-accent" : "text-muted hover:text-white"
              }`}
            >
              <span className="sr-only">{item.title}</span>
              <span aria-hidden="true">{item.step}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

function HeroFrameVisual({ frame, priority }: { frame: HeroFrame; priority: boolean }) {
  if (frame.sequence) {
    return <FrameSequenceCanvas sequence={frame.sequence} alt={frame.alt} />;
  }

  return (
    <Image
      src={frame.src}
      alt={frame.alt}
      fill
      priority={priority}
      sizes="100vw"
      className="object-cover"
    />
  );
}

function FrameSequenceCanvas({ sequence, alt }: { sequence: FrameSequence; alt: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const image = new window.Image();
    const frameNumber = String(1).padStart(4, "0");
    image.src = `${sequence.basePath.replace(/\/$/, "")}/frame_${frameNumber}.webp`;
    image.onload = () => {
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext("2d")?.drawImage(image, 0, 0);
    };
  }, { dependencies: [sequence] });

  return <canvas ref={canvasRef} role="img" aria-label={alt} className="h-full w-full object-cover" />;
}
