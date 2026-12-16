"use client";

/** The hero: the name as large as it fits, with the projects peeking in from below. */
import type { CSSProperties } from "react";
import { nbsp } from "@/lib/nbsp";
import { useLanguage } from "@/context/LanguageContext";
import { CASES } from "@/content/cases";
import { BigName, Hacek } from "./Logo";
import { EMAIL } from "./Shell";

const COPY = nbsp({
  cs: {
    lead: "Webové aplikace kreslím, programuju a pak je taky provozuju.",
    status: "Pracuju na volné noze a studuju na VŠE v Praze.",
    write: "Napsat mi",
    down: "Moje projekty jsou níž",
  },
  en: {
    lead: "I draw web apps, code them, and then keep them running.",
    status: "I work freelance and study in Prague.",
    write: "Write to me",
    down: "My projects are below",
  },
});

export default function Hero() {
  const c = COPY[useLanguage().language];
  return (
    <section className="hn">
      <div className="hn-text">
        <p className="lv-lead">{c.lead}</p>
        <p className="lv-status">{c.status}</p>
        <a className="lv-btn lv-btn--solid" href={`mailto:${EMAIL}`}>{c.write}</a>
      </div>
      <h1><BigName /></h1>
      <div className="hn-tabs">
        <p><span>{c.down}</span><Hacek /></p>
        {CASES.map((x, i) => (
          <a key={x.slug} className={`is-${x.slug}`} href={`#${x.slug}`} style={{ "--i": i } as CSSProperties}>{x.title}</a>
        ))}
      </div>
    </section>
  );
}
