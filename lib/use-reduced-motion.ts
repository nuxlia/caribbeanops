"use client";

import { useEffect, useState } from "react";

export function useReducedMotion() {
  const [state, setState] = useState({ ready: false, reduce: false });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      document.documentElement.classList.toggle("reduce-motion", media.matches);
      setState({ ready: true, reduce: media.matches });
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return state;
}
