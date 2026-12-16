"use client";

/**
 * A postcard the visitor fills in by clicking words, then drops into the post box.
 * Nothing is sent from here: it opens their own mail app with the text ready.
 */
import { useEffect, useRef, useState } from "react";
import { animate, motion, useDragControls, useMotionValue, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Logo } from "./Logo";

const COPY = {
  cs: {
    card: "Pohlednice",
    hi: "Dobrý den,",
    parts: ["potřebuju", "pro", "Ideálně"],
    words: [
      ["nový web", "aplikaci", "předělat starý web", "rezervační systém"],
      ["svoji firmu", "kavárnu", "e-shop", "studio", "svůj nápad"],
      ["co nejdřív", "do měsíce", "do léta", "až bude čas"],
    ],
    swap: (w: string) => `${w}, kliknutím změníte`,
    tip: "Klikněte na podtržená slova a hoďte lístek do schránky.",
    send: "Hodit do schránky",
    sent: "Otevírám vaši poštu se vzkazem. Odešlete ho až tam.",
    subject: "Vzkaz z webu",
    box: "Pošta",
  },
  en: {
    card: "Postcard",
    hi: "Hello,",
    parts: ["I need", "for", "Ideally"],
    words: [
      ["a new website", "an app", "my old site redone", "a booking system"],
      ["my company", "a café", "an online shop", "a studio", "an idea I have"],
      ["as soon as possible", "within a month", "by summer", "whenever you have time"],
    ],
    swap: (w: string) => `${w}, click to change`,
    tip: "Click the underlined words, then drop the card in the box.",
    send: "Drop it in the box",
    sent: "Opening your mail app with the message. You send it from there.",
    subject: "Message from your website",
    box: "Post",
  },
};

export default function Postcard({ email }: { email: string }) {
  const { language } = useLanguage();
  const c = COPY[language];
  const calm = useReducedMotion();
  const [pick, setPick] = useState([0, 0, 0]);
  const [over, setOver] = useState(false);
  const [sent, setSent] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const drag = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const opacity = useMotionValue(1);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  const [what, who, when] = pick.map((v, k) => c.words[k][v]);
  const text = `${c.hi}\n\n${c.parts[0]} ${what} ${c.parts[1]} ${who}. ${c.parts[2]} ${when}.\n\n`;

  const word = (k: number) => {
    const w = c.words[k][pick[k]];
    return (
      <button
        type="button"
        className="pc-word"
        aria-label={c.swap(w)}
        onClick={() => setPick((p) => p.map((v, j) => (j === k ? (v + 1) % c.words[k].length : v)))}
      >
        {w}
      </button>
    );
  };

  const hits = () => {
    const a = card.current!.getBoundingClientRect();
    const b = box.current!.getBoundingClientRect();
    const cx = a.left + a.width / 2;
    const cy = a.top + a.height / 2;
    return a.right > b.left + b.width * 0.35 && cx < b.right + 60 && cy > b.top - 80 && cy < b.bottom + 80;
  };

  const post = () => {
    if (sent) return;
    setSent(true);
    setOver(false);
    const a = card.current!.getBoundingClientRect();
    const slot = box.current!.querySelector(".pc-slot")!.getBoundingClientRect();
    const toX = x.get() + slot.left + slot.width / 2 - (a.left + a.width / 2);
    const toY = y.get() + slot.top + slot.height / 2 - (a.top + a.height / 2);
    const t = calm ? 0 : 0.5;
    const ease = [0.5, 0, 0.2, 1] as const;
    if (!calm) {
      animate(x, toX, { duration: t, ease });
      animate(y, toY, { duration: t, ease });
      animate(scale, 0.12, { duration: t, ease });
    }
    animate(opacity, 0, { duration: calm ? 0 : 0.12, delay: calm ? 0 : t - 0.08 });
    timers.current.push(
      window.setTimeout(() => {
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(text)}`;
      }, calm ? 0 : 750),
      // A fresh card for the next message.
      window.setTimeout(() => {
        [x, y].forEach((v) => v.set(0));
        scale.set(1);
        animate(opacity, 1, { duration: 0.3 });
        setSent(false);
      }, 4500),
    );
  };

  return (
    <div className="pc" data-sent={sent} data-over={over}>
      <motion.div
        ref={card}
        className="pc-card"
        role="group"
        aria-label={c.card}
        inert={sent}
        style={{ x, y, scale, opacity, rotate: -3 }}
        drag
        dragControls={drag}
        dragListener={false}
        dragMomentum={false}
        // Mouse only: on touch the card would block scrolling, there the button does it.
        onPointerDown={(e) => { if (e.pointerType === "mouse" && !(e.target as Element).closest("button")) drag.start(e); }}
        onDrag={() => setOver(hits())}
        onDragEnd={() => {
          if (hits()) return post();
          setOver(false);
          [x, y].forEach((v) => animate(v, 0, calm ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 28 }));
        }}
      >
        <p>
          <span className="pc-hi">{c.hi}</span>
          {c.parts[0]} {word(0)}
          <br />
          {c.parts[1]} {word(1)}.
          <br />
          {c.parts[2]} {word(2)}.
        </p>
        <span className="pc-stamp" aria-hidden><Logo /></span>
      </motion.div>
      <div className="pc-box" ref={box} aria-hidden>
        <i className="pc-flag" />
        <i className="pc-slot" />
        <b>{c.box}</b>
      </div>
      <div className="pc-foot">
        <button type="button" className="lv-btn" onClick={post} disabled={sent}>{c.send}</button>
        <p aria-live="polite">{sent ? c.sent : c.tip}</p>
      </div>
    </div>
  );
}
