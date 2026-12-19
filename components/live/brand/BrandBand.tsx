"use client";

/** The way into the bookd brand breakdown: on the homepage under bookd, and inside the bookd case study. */
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { BOOKD, finalMark } from "./geometry";
import { Parts } from "./drawings";

const COPY = {
  cs: {
    title: "Rozbor značky bookd",
    text: "Od názvu po ikonu na ploše telefonu. Logo je kreslené z kružnic a čar: plné o je obsazený termín, prázdné volné.",
    parts: ["Název", "Tři směry", "Konstrukce", "Optika", "Barva", "Písmo", "Ikona"],
    cta: "Otevřít rozbor značky",
  },
  en: {
    title: "The bookd brand breakdown",
    text: "From the name to the icon on a phone's home screen. The logo is drawn from circles and lines: the filled o is a booked slot, the empty one a free one.",
    parts: ["Name", "Three directions", "Construction", "Optics", "Colour", "Type", "Icon"],
    cta: "Open the brand breakdown",
  },
};

export default function BrandBand({ where }: { where: "home" | "case" }) {
  const c = COPY[useLanguage().language];
  const mark = finalMark();
  // the empty o: the one ring between the filled disc and the k
  const free = mark.parts.filter((p) => p.t === "ring")[1] as Extract<(typeof mark.parts)[number], { t: "ring" }>;
  return (
    <section className={`lv-brand lv-brand--${where}`} aria-labelledby={`brand-${where}`}>
      <div className="lv-brand__inner">
        <svg className="lv-brand__mark" viewBox={`-2 -2 ${mark.width + 4} 104`} aria-hidden>
          <Parts parts={mark.parts} ink="#fff" accent={BOOKD.accent} />
          <circle className="lv-brand__fill" cx={free.cx} cy={free.cy} r={29} fill={BOOKD.accent} />
        </svg>
        <div className="lv-brand__text">
          <h2 id={`brand-${where}`}>{c.title}</h2>
          <p>{c.text}</p>
          <ul>{c.parts.map((p) => <li key={p}>{p}</li>)}</ul>
          <Link href="/projects/bookd/brand" className="lv-btn lv-brand__cta">
            {c.cta}
            <svg viewBox="0 0 20 20" aria-hidden><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
