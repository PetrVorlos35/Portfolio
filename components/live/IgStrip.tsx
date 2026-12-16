"use client";

/** Posts for @journeo.app. Dragging moves the strip, clicking a post pages through its slides. */
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const POSTS = [
  { id: 1, slides: 6, title: "Plánuješ výlet v pěti appkách?" },
  { id: 2, slides: 4, title: "„Kolik ti vlastně dlužím?“" },
  { id: 3, slides: 4, title: "Kde jsme to měli být ve tři?" },
  { id: 4, slides: 4, title: "Nabíječka zase zůstala doma?" },
  { id: 5, slides: 4, title: "Plánujete výlet ve čtyřech?" },
  { id: 6, slides: 5, title: "7 dní v Portugalsku" },
];
const COPY = {
  cs: { prev: "Předchozí slide", next: "Další slide", at: (i: number, n: number) => `slide ${i} z ${n}` },
  en: { prev: "Previous slide", next: "Next slide", at: (i: number, n: number) => `slide ${i} of ${n}` },
};

function Post({ id, slides, title }: (typeof POSTS)[number]) {
  const { language } = useLanguage();
  const c = COPY[language];
  const [at, setAt] = useState(0);
  // Only the cover loads with the page, the rest once somebody reaches for the post.
  const [ready, setReady] = useState(false);
  const down = useRef<[number, number]>([0, 0]);
  const go = (step: number) => setAt((i) => (i + step + slides) % slides);

  return (
    <div className="ig" role="group" aria-label={title} onPointerEnter={() => setReady(true)} onFocus={() => setReady(true)}>
      <div
        className="ig-card"
        onPointerDown={(e) => { down.current = [e.clientX, e.clientY]; }}
        onClick={(e) => {
          // The end of a drag also arrives as a click; buttons handle their own.
          if (Math.hypot(e.clientX - down.current[0], e.clientY - down.current[1]) > 6) return;
          if ((e.target as Element).closest("button")) return;
          const box = e.currentTarget.getBoundingClientRect();
          go(at > 0 && e.clientX - box.left < box.width * 0.3 ? -1 : 1);
        }}
      >
        <div className="ig-track" style={{ transform: `translateX(${-100 * at}%)` }}>
          {Array.from({ length: ready ? slides : 1 }, (_, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={`/redesign/ig/${id}-${i + 1}.webp`} alt={`${title} ${c.at(i + 1, slides)}`} aria-hidden={i !== at} width={720} height={900} loading={i ? "eager" : "lazy"} draggable={false} />
          ))}
        </div>
        <button className="ig-prev" aria-label={c.prev} disabled={at === 0} onClick={() => go(-1)}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3L5 8l5 5" /></svg>
        </button>
        <button className="ig-next" aria-label={c.next} onClick={() => go(1)}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="M6 3l5 5-5 5" /></svg>
        </button>
      </div>
      <div className="ig-dots" aria-hidden>
        {Array.from({ length: slides }, (_, i) => <i key={i} className={i === at ? "is-on" : ""} />)}
      </div>
      <span className="sr-only" aria-live="polite">{at > 0 ? c.at(at + 1, slides) : ""}</span>
    </div>
  );
}

export default function IgStrip() {
  const strip = useRef<HTMLDivElement>(null);
  return (
    <div className="lv-strip">
      <div ref={strip}>
        <motion.div drag="x" dragConstraints={strip} dragElastic={0.12}>
          {POSTS.map((p) => <Post key={p.id} {...p} />)}
        </motion.div>
      </div>
    </div>
  );
}
