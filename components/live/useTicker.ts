"use client";
import { useEffect, useRef, useState } from "react";

/** Counts towards `value`; jumps straight there when motion is reduced. */
export function useTicker(value: number, ms = 600) {
  const [shown, setShown] = useState(value);
  const cur = useRef(value);
  useEffect(() => {
    const from = cur.current;
    if (from === value) return;
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms;
    const start = performance.now();
    let raf = requestAnimationFrame(function step(now) {
      const p = dur ? Math.min(1, (now - start) / dur) : 1;
      cur.current = from + (value - from) * (1 - (1 - p) ** 4);
      setShown(cur.current);
      if (p < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return shown;
}
