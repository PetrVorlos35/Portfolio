"use client";

/** "About me" as one big sentence. A coloured word grows over the whole section and becomes a scene to play with. */
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { COLORS, COPY, GARDEN, SCENES } from "./aboutData";
import AboutScroll from "./AboutScroll";
import BigScene from "./AboutScenes";

type Open = { i: number; from: string; z: number };

/** Phones get their own version that plays with the scroll; CSS shows one of the two. */
export default function About() {
  return (
    <div id="o-mne">
      <AboutWide />
      <AboutScroll />
    </div>
  );
}

function AboutWide() {
  const c = COPY[useLanguage().language];
  const calm = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<Open | null>(null);

  /** The word's own outline as a clip on the full panel. */
  const outline = (i: number) => {
    const a = root.current!.getBoundingClientRect();
    const b = root.current!.querySelector(`[data-word="${i}"]`)!.getBoundingClientRect();
    return `inset(${b.top - a.top}px ${a.right - b.right}px ${a.bottom - b.bottom}px ${b.left - a.left}px round 20px)`;
  };
  const show = (i: number) => {
    setOpen((o) => ({ i, from: outline(i), z: (o?.z ?? 0) + 1 }));
    root.current!.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  };
  const hide = () => {
    const i = open?.i;
    setOpen(null);
    // The sentence is inert until React has closed the panel.
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-word="${i}"]`)?.focus({ preventScroll: true }));
  };

  const at = open?.i;
  useEffect(() => {
    if (at !== undefined) close.current?.focus({ preventScroll: true });
  }, [at]);

  return (
    <section
      ref={root}
      className="lv-about"
      onKeyDown={(e) => { if (e.key === "Escape" && open) hide(); }}
    >
      <h2 className="sr-only">{c.title}</h2>
      <div className="ab-main" inert={open !== null}>
        <p className="ab-say">
          {c.say.map((x, k) => {
            // The comma or full stop after a word stays on its line.
            if (typeof x === "string") return k ? x.replace(/^[.,]/, "") : x;
            const stop = /^[.,]/.exec(String(c.say[k + 1]))?.[0];
            return (
              <span key={k} className="ab-keep">
                <button type="button" className="ab-word" data-word={x} style={{ "--c": COLORS[x] } as CSSProperties} onClick={() => show(x)}>
                  <svg viewBox="0 0 120 72" aria-hidden focusable="false">{SCENES[x]}</svg>
                  {c.words[x]}
                </button>
                {stop}
              </span>
            );
          })}
        </p>
        <div className="ab-foot">
          <p>{c.hint}</p>
          <Link href="/cv">{c.cv}</Link>
        </div>
      </div>
      {/* custom tells the leaving panel whether another one is growing over it */}
      <AnimatePresence custom={open !== null}>
        {open && (
          <motion.div
            key={open.z}
            className="ab-panel"
            role="group"
            aria-label={c.titles[open.i]}
            style={{ "--c": COLORS[open.i], zIndex: open.z } as CSSProperties}
            variants={{
              word: { clipPath: open.from },
              full: { clipPath: "inset(0px 0px 0px 0px round 0px)", transition: { duration: calm ? 0 : 0.75, ease: [0.7, 0, 0.15, 1] } },
              gone: (covered: boolean) => (covered
                ? { opacity: 0.999, transition: { duration: calm ? 0 : 0.8 } }
                : { clipPath: open.from, transition: { duration: calm ? 0 : 0.55, ease: [0.7, 0, 0.15, 1] } }),
            }}
            initial="word"
            animate="full"
            exit="gone"
          >
            <BigScene i={open.i} labels={c.labels[open.i]} />
            <div className="ab-text">
              <h3>{c.titles[open.i]}</h3>
              <p>
                {c.more[open.i]}
                {open.i === GARDEN && <> <a href="https://www.klucinazahradu.cz" target="_blank" rel="noopener noreferrer">klucinazahradu.cz</a></>}
              </p>
              <p className="ab-play">{c.play[open.i]}</p>
            </div>
            <div className="ab-nav">
              <button type="button" ref={close} onClick={hide}>{c.close}</button>
              <button type="button" onClick={() => show((open.i + 1) % COLORS.length)}>{c.next}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
