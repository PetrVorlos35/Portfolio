"use client";

/** "About me" as one big sentence. A coloured word grows over the whole section and becomes a scene to play with. */
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { nbsp } from "@/lib/nbsp";
import { useLanguage } from "@/context/LanguageContext";
import BigScene from "./AboutScenes";

const COLORS = ["#8ecbff", "#ffb08a", "#cdbcff", "#7ee2a8", "#c4e36b", "#ff9ecb", "#ffd84d"];
const GARDEN = 4;

/** Small drawings inside the words, 120 × 72. The big scenes are in AboutScenes.tsx. */
const SCENES: ReactNode[] = [
  // The Mariánský bridge in Ústí: one leaning pylon, cables, a car on its way over.
  <g key="most">
    <path d="M0 62Q15 57 30 62T60 62T90 62T120 62V72H0Z" fill="var(--a)" />
    <path d="M78 50L58 8M60 12L10 50M62 18L26 50M66 26L42 50M62 12L112 50" fill="none" stroke="var(--k)" strokeWidth="2.5" />
    <path d="M80 62L56 6" stroke="var(--k)" strokeWidth="7" />
    <path d="M0 51H120" stroke="var(--k)" strokeWidth="5" />
    <g className="sc-car"><rect x="0" y="39" width="20" height="8" rx="3" fill="var(--w)" /><rect x="4" y="34" width="11" height="8" rx="3" fill="var(--w)" /><circle cx="5" cy="47" r="3" fill="var(--k)" /><circle cx="15" cy="47" r="3" fill="var(--k)" /></g>
  </g>,
  // Journeo: a route drawing itself between two stops.
  <g key="trasa">
    <path d="M18 56C40 70 44 18 64 30S86 62 102 22" fill="none" stroke="var(--w)" strokeWidth="6" strokeLinecap="round" />
    <path className="sc-route" pathLength={1} d="M18 56C40 70 44 18 64 30S86 62 102 22" fill="none" stroke="var(--k)" strokeWidth="6" strokeLinecap="round" />
    <circle cx="18" cy="56" r="8" fill="var(--k)" /><circle cx="18" cy="56" r="3" fill="var(--w)" />
    <circle cx="102" cy="22" r="11" fill="var(--k)" /><circle cx="102" cy="22" r="4.5" fill="var(--w)" />
  </g>,
  // The train to Prague.
  <g key="vlak">
    <path d="M0 62H120" stroke="var(--k)" strokeWidth="4" />
    <path className="sc-ties" d="M-20 68H140" stroke="var(--k)" strokeWidth="4" strokeDasharray="8 12" />
    <g className="sc-train">
      <path d="M10 18H84Q108 20 112 50Q112 56 106 56H10Q6 56 6 52V22Q6 18 10 18Z" fill="var(--k)" />
      <path d="M16 27H32V40H16ZM39 27H55V40H39ZM62 27H78V40H62ZM85 27Q98 29 102 40H85Z" fill="var(--w)" />
    </g>
  </g>,
  // An invoice getting its stamp.
  <g key="faktura">
    <path d="M32 4H78L90 16V68H32Z" fill="var(--w)" />
    <path d="M41 20H66M41 31H80M41 42H62" stroke="var(--k)" strokeWidth="4" strokeLinecap="round" />
    <g className="sc-stamp"><circle cx="80" cy="52" r="16" fill="var(--k)" /><path d="M72 52L78 58L89 46" fill="none" stroke="var(--w)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></g>
  </g>,
  // Grass and a mower; what it passes stays short.
  <g key="trava">
    <path d="M0 62H120V72H0Z" fill="var(--k)" />
    <path className="sc-grass" d="M4 64L8 36L12 64L17 32L22 64L27 38L32 64L37 33L42 64L47 37L52 64L57 32L62 64L67 38L72 64L77 33L82 64L87 37L92 64L97 32L102 64L107 38L112 64L117 34L120 64Z" fill="var(--k)" />
    <g className="sc-mower"><path d="M8 46L-14 18" stroke="var(--k)" strokeWidth="4" strokeLinecap="round" /><rect x="4" y="40" width="34" height="17" rx="6" fill="var(--w)" stroke="var(--k)" strokeWidth="3" /><circle cx="11" cy="58" r="6" fill="var(--k)" /><circle cx="32" cy="58" r="6" fill="var(--k)" /></g>
  </g>,
  // A bouncing ball.
  <g key="mic">
    <path d="M20 67H100" stroke="var(--k)" strokeWidth="4" strokeLinecap="round" />
    <g className="sc-ball"><circle cx="60" cy="45" r="19" fill="var(--w)" stroke="var(--k)" strokeWidth="4" /><path d="M41 45H79M60 26V64M47 31Q57 45 47 59M73 31Q63 45 73 59" fill="none" stroke="var(--k)" strokeWidth="3" /></g>
  </g>,
  // A running shoe with the road going by.
  <g key="bota">
    <path className="sc-ties" d="M-20 66H140" stroke="var(--k)" strokeWidth="4" strokeDasharray="12 8" />
    <g className="sc-shoe">
      <path d="M26 22Q34 30 48 26L54 14Q62 30 80 36Q104 40 106 50H26Z" fill="var(--w)" stroke="var(--k)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M24 50H108Q108 60 98 60H32Q24 60 24 50Z" fill="var(--k)" />
      <path d="M60 30L52 38M69 35L61 43" stroke="var(--k)" strokeWidth="4" strokeLinecap="round" />
    </g>
    <path d="M2 30H16M-2 42H14" stroke="var(--k)" strokeWidth="4" strokeLinecap="round" />
  </g>,
];

// Strings are plain text, numbers point to a word.
const COPY = {
  cs: {
    title: "O mně",
    say: ["Jsem z ", 0, ". Jako ", 1, " jsem odevzdal Journeo, teď studuju ", 2, " a weby dělám ", 3, ". Vedle toho mám ", 4, ". Ve volnu hraju ", 5, " a ", 6, "."] as (string | number)[],
    words: ["Ústí nad Labem", "maturitní práci", "VŠE v Praze", "na volné noze", "zahrady", "basket", "běhám"],
    more: nbsp([
      "Na průmyslovce v Resslově ulici jsem čtyři roky studoval informační technologie.",
      "Od maturity jsem Journeo celé přepsal a pořád na něm dělám. Teď píšu jeho mobilní verzi.",
      "Od roku 2025 studuju aplikovanou informatiku. Kvůli škole jsem v Praze.",
      "Weby a aplikace dělám oficiálně na živnost. Domlouváte se přímo se mnou a za práci dostanete fakturu.",
      "Jako Kluci na zahradu sekáme v Ústí a okolí trávu, stříháme ploty a kácíme nálety. Web k tomu je taky ode mě.",
      "Hraju ho už od mládí a prostě mě to baví.",
      "Půlmaraton jsem zaběhl za 1 hodinu a 38 minut. To je 21 kilometrů tempem kolem 4:39 na kilometr.",
    ]),
    titles: ["Ústí nad Labem", "Maturitní práce", "VŠE v Praze", "Na volné noze", "Zahrady", "Basket", "Běhání"],
    play: ["Klikněte a auto tam dojede.", "Chytněte trasu a táhněte ji až do cíle.", "Klikněte a vlak tam popojede.", "Klikněte a orazítkujte ji.", "Chytněte sekačku a posekejte to.", "Klikněte a hoďte na koš.", "Táhněte doprava a doběhněte se mnou do cíle."],
    labels: [[], ["Maturita", "Přepsáno", "Mobil"], [], ["Faktura", "Návrh", "Kód", "Spuštění"], [], ["Skóre"], ["Start", "Cíl", ","]] as string[][],
    hint: "Klikněte na barevné slovo.",
    next: "Další",
    close: "Zpátky",
    cv: "Celý životopis",
  },
  en: {
    title: "About me",
    say: ["I'm from ", 0, ". My ", 1, " was Journeo, now I'm at ", 2, " and I build websites ", 3, ". On the side I do ", 4, ". For fun I play ", 5, " and I ", 6, "."] as (string | number)[],
    words: ["Ústí nad Labem", "final school project", "university in Prague", "as a freelancer", "gardens", "basketball", "run"],
    more: nbsp([
      "I spent four years studying IT at the technical school there.",
      "I have since rewritten all of Journeo and still work on it. Right now I'm writing the mobile version.",
      "Since 2025 I've been studying applied informatics at VŠE. School is what brought me to Prague.",
      "I build websites and apps as a registered sole trader. You deal directly with me and get a proper invoice.",
      "As Kluci na zahradu we mow, trim hedges and clear overgrowth around Ústí. I made the website too.",
      "I've played since I was a kid and I simply enjoy it.",
      "I ran a half marathon in 1 hour 38 minutes. That's 21 kilometres at about 4:39 per kilometre.",
    ]),
    titles: ["Ústí nad Labem", "Final school project", "University in Prague", "Freelancing", "Gardens", "Basketball", "Running"],
    play: ["Click and the car drives there.", "Grab the route and pull it all the way.", "Click and the train moves there.", "Click to stamp it.", "Grab the mower and mow it.", "Click to take a shot.", "Drag right and run to the finish with me."],
    labels: [[], ["School", "Rewritten", "Mobile"], [], ["Invoice", "Design", "Code", "Launch"], [], ["Score"], ["Start", "Finish", "."]] as string[][],
    hint: "Click a coloured word.",
    next: "Next",
    close: "Back",
    cv: "Full CV",
  },
};

type Open = { i: number; from: string; z: number };

export default function About() {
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
      id="o-mne"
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
