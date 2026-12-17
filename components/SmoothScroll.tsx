"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const HASH_OFFSET = -80;

function LenisTicker() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    const refresh = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(refresh);
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || !lenis) return;
    const timeout = window.setTimeout(() => {
      lenis.scrollTo(hash, { offset: HASH_OFFSET, force: true });
    }, 80);
    return () => window.clearTimeout(timeout);
  }, [pathname, lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.12,
        anchors: { offset: HASH_OFFSET },
        allowNestedScroll: true,
      }}
    >
      <LenisTicker />
      {children}
    </ReactLenis>
  );
}
