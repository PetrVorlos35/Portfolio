"use client";

/**
 * "About me" on phones: the sentence stays on screen and the scroll goes through it. Each coloured word grows
 * over the display, its scene plays with the scroll, and after the last one everything folds back into the sentence.
 */
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { COLORS, COPY, GARDEN, SCENES } from "./aboutData";
import BigScene from "./AboutScenes";

// The timeline in steps, one per word. A step is STEP of the screen height.
const STEP = 75;
const INTRO = 0.35;
const GROW = 0.42;
const OUTRO = 0.85;
const TOTAL = INTRO + COLORS.length + OUTRO;
const LAST = COLORS.length - 1;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const useBrowserLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function AboutScroll() {
  const c = COPY[useLanguage().language];
  const calm = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const drive = useRef<number[]>(COLORS.map(() => 0));
  // Which scenes run: the one on screen and, while it is being covered, the one below. -1 is the bare sentence.
  const [run, setRun] = useState({ top: -1, under: false });

  useBrowserLayout(() => {
    const el = root.current!;
    const pane = el.firstElementChild as HTMLElement;
    const panels = [...el.querySelectorAll<HTMLElement>(".ab-panel")];
    const texts = [...el.querySelectorAll<HTMLElement>(".ab-text")];
    const bars = [...el.querySelectorAll<HTMLElement>(".ax-bar i")];
    const paint = () => {
      const room = el.offsetHeight - pane.offsetHeight;
      if (room <= 0) return;
      const t = (-el.getBoundingClientRect().top / room) * TOTAL - INTRO;
      const top = t <= 0 || t >= LAST + 1 + GROW ? -1 : Math.min(LAST, Math.floor(t));
      const box = pane.getBoundingClientRect();
      panels.forEach((panel, i) => {
        // The last scene arrives earlier, so the finish stays on screen for a while.
        drive.current[i] = clamp((t - i - GROW * 0.6) / ((i === LAST ? 0.76 : 0.94) - GROW * 0.6));
        let k = clamp((t - i) / GROW);
        if (i === LAST) k = Math.min(k, 1 - clamp((t - LAST - 1) / GROW));
        if (calm) k = k > 0.5 ? 1 : 0;
        const on = k > 0 && (i === top || (i === top - 1 && t < top + GROW));
        panel.style.opacity = on ? String(clamp(k * 9)) : "0";
        if (!on) panel.style.clipPath = "inset(50%)";
        else if (k === 1) panel.style.clipPath = "none";
        else {
          const w = el.querySelector(`[data-word="${i}"]`)!.getBoundingClientRect();
          const left = 1 - smooth(k);
          const side = (px: number) => `${(px * left).toFixed(1)}px`;
          panel.style.clipPath = `inset(${side(w.top - box.top)} ${side(box.right - w.right)} ${side(box.bottom - w.bottom)} ${side(w.left - box.left)} round ${(12 + 60 * left * smooth(k) * 4).toFixed(0)}px)`;
        }
        // Texts of two scenes would cross, so a new one waits until its panel is nearly open.
        texts[i].style.opacity = String(clamp((k - 0.5) / 0.35));
        bars[i].style.transform = `scaleX(${clamp(t - i)})`;
      });
      el.toggleAttribute("data-on", top >= 0 && t > GROW * 0.7 && t < LAST + 1 + GROW * 0.3);
      el.toggleAttribute("data-done", t > LAST + 1);
      const under = top > 0 && t - top < GROW;
      setRun((r) => (r.top === top && r.under === under ? r : { top, under }));
    };
    paint();
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
    return () => {
      window.removeEventListener("scroll", paint);
      window.removeEventListener("resize", paint);
    };
  }, [calm]);

  return (
    <section ref={root} className="ax" style={{ "--len": `${Math.round(TOTAL * STEP)}svh` } as CSSProperties}>
      <div className="ax-pane">
        <h2 className="sr-only">{c.title}</h2>
        <div className="ax-main">
          <p className="ab-say">
            {c.say.map((x, k) => {
              if (typeof x === "string") return k ? x.replace(/^[.,]/, "") : x;
              return (
                <span key={k} className="ab-keep">
                  <span className="ab-word" data-word={x} style={{ "--c": COLORS[x] } as CSSProperties}>
                    <svg viewBox="0 0 120 72" aria-hidden focusable="false">{SCENES[x]}</svg>
                    {c.words[x]}
                  </span>
                  {/^[.,]/.exec(String(c.say[k + 1]))?.[0]}
                </span>
              );
            })}
          </p>
          <div className="ab-foot">
            <p>{c.down}</p>
            <Link href="/cv">{c.cv}</Link>
          </div>
        </div>
        {COLORS.map((color, i) => {
          const on = i === run.top || (run.under && i === run.top - 1);
          return (
            <div key={color} className="ab-panel" style={{ "--c": color, zIndex: i + 1 } as CSSProperties}>
              {on && <BigScene i={i} labels={c.labels[i]} drive={drive} />}
              <div className="ab-text">
                <h3>{c.titles[i]}</h3>
                <p>
                  {c.more[i]}
                  {i === GARDEN && <> <a href="https://www.klucinazahradu.cz" target="_blank" rel="noopener noreferrer" tabIndex={on ? undefined : -1}>klucinazahradu.cz</a></>}
                </p>
              </div>
            </div>
          );
        })}
        <div className="ax-bar">
          {COLORS.map((color) => <span key={color} aria-hidden><i /></span>)}
          <a href="#kontakt">{c.skip}</a>
        </div>
      </div>
    </section>
  );
}
