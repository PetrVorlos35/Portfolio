"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { useLanguage } from "@/context/LanguageContext";
import { CASES, caseBy } from "@/content/cases";
import { FIGURES } from "./figures";
import { Btn, LiveContact, LiveNav } from "./Shell";
import JourneoDemo from "./JourneoDemo";
import BrandBand from "./brand/BrandBand";
import BookdDemo, { SHOP_COLORS } from "./BookdDemo";
import SplitDemo from "./SplitDemo";
import SubsDemo from "./SubsDemo";
import CsfdDemo from "./CsfdDemo";

const COPY = {
  cs: { open: "Otevřít aplikaci", code: "Kód na GitHubu", figma: "Otevřít prototyp ve Figmě", back: "Všechny projekty", cv: "Zpět na CV", next: "Další projekt" },
  en: { open: "Open the app", code: "Code on GitHub", figma: "Open the prototype in Figma", back: "All projects", cv: "Back to CV", next: "Next project" },
};

/** Turns the first occurrence of the chapter's link word into a link. */
function linked(text: string, link?: { word: string; href: string }) {
  const at = link ? text.indexOf(link.word) : -1;
  if (!link || at < 0) return text;
  const inner = link.href.startsWith("/");
  return <>{text.slice(0, at)}{inner ? <Link href={link.href}>{link.word}</Link> : <a href={link.href} target="_blank" rel="noopener">{link.word}</a>}{text.slice(at + link.word.length)}</>;
}

export default function LiveCase({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const c = COPY[language];
  const study = caseBy(slug)!;
  const t = study[language];
  const next = CASES[(CASES.indexOf(study) + 1) % CASES.length];
  const [shop, setShop] = useState(SHOP_COLORS[0].hex);

  // Read `?from=cv` on the client so the page itself can stay static.
  const [fromCV, setFromCV] = useState(false);
  /* eslint-disable react-hooks/set-state-in-effect -- one-time read of location.search */
  useEffect(() => {
    const cv = new URLSearchParams(window.location.search).get("from") === "cv";
    setFromCV(cv);
    track("case_study_view", { slug, source: cv ? "cv" : "portfolio" });
  }, [slug]);
  /* eslint-enable react-hooks/set-state-in-effect */

  return (
    <div className={`live lc lc--${slug}`} style={{ "--shop": shop } as CSSProperties}>
      <LiveNav />
      <main id="home">
        <header className="lc-head">
          <Link className="lc-back" href={fromCV ? "/cv" : `/#${slug}`}>{fromCV ? c.cv : c.back}</Link>
          <h1>{study.title}</h1>
          <div className="lc-intro">
            <p className="lc-tag">{t.tagline}</p>
            {t.note && <p className="lc-note">{t.note}</p>}
            {(study.live || study.repo) && (
              <div className="lv-row">
                {study.live && <Btn href={study.live} solid>{c.open}</Btn>}
                {study.repo && <Btn href={study.repo}>{c.code}</Btn>}
              </div>
            )}
          </div>
          <dl>
            {t.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="lc-demo">
            {slug === "journeo" && <JourneoDemo />}
            {slug === "bookd" && <BookdDemo color={shop} onColor={setShop} />}
            {slug === "splitee" && <SplitDemo />}
            {slug === "outlay" && <SubsDemo />}
            {slug === "csfd" && <CsfdDemo />}
            <p className={t.demoSmall && "is-wide"}>{t.demo}</p>
            {t.demoSmall && <p className="is-small">{t.demoSmall}</p>}
          </div>
        </header>

        <article className="lc-body">
          {t.chapters.map((ch, i) => {
            const Figure = ch.figure && FIGURES[ch.figure];
            return (
              <section key={ch.title} className={ch.figure ? `is-figure is-${ch.figure}` : ch.images?.length === 1 && ch.images[0].h > ch.images[0].w * 0.8 ? "is-side" : ""}>
                <h2>{ch.title}</h2>
                <div className="lc-text">{ch.text.map((x) => <p key={x}>{linked(x, ch.link)}</p>)}{study.figma && i === t.chapters.length - 1 && <Btn href={study.figma} solid>{c.figma}</Btn>}</div>
                {Figure && <Figure />}
                {ch.images && (
                  <div className={`lc-imgs lc-imgs--${ch.images.length}`}>
                    {ch.images.map((i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={i.src} src={i.src} width={i.w} height={i.h} alt={i.alt} loading="lazy" />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </article>
        {slug === "bookd" && <BrandBand where="case" />}

        <Link href={`/projects/${next.slug}`} className={`lc-next lc--${next.slug}`}>
          <span>{c.next}</span>
          <strong>{next.title}</strong>
          <span>{next[language].tagline}</span>
        </Link>
        <LiveContact />
      </main>
    </div>
  );
}
