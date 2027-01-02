"use client";

/** School projects on the homepage. To add one: give its case `school: true` and a card to CARDS. */
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { caseBy } from "@/content/cases";
import { nbsp } from "@/lib/nbsp";
import { FILMS, Poster } from "./CsfdDemo";

const COPY = nbsp({
  cs: { title: "Školní projekty", text: "Návrhy z VŠE. Neběží jako aplikace, zato je u nich vidět, jak jsem k nim došel.", open: "Jak to vznikalo" },
  en: { title: "School projects", text: "Design work from university. These don't run as apps, but they show how I got there.", open: "How it was made" },
});
const CARDS = [
  { slug: "csfd", cs: nbsp("Redesign filmové databáze. Jak vybrat film na večer dřív, než všichni usnou."), en: "A film database redesign. How to pick tonight's film before everyone falls asleep." },
];

export default function School() {
  const { language } = useLanguage();
  const c = COPY[language];
  return (
    <section id="skola" className="sc">
      <div className="sc-head"><h2>{c.title}</h2><p>{c.text}</p></div>
      {CARDS.map((card) => (
        <Link key={card.slug} id={card.slug} href={`/projects/${card.slug}`} className={`sc-card lc--${card.slug}`}>
          <div>
            <h3>{caseBy(card.slug)!.title}</h3>
            <p>{card[language]}</p>
            <span className="lv-btn">{c.open}</span>
          </div>
          <div className="sc-fan" aria-hidden>{[1, 0, 7].map((i) => <Poster key={i} film={FILMS[i]} language={language} />)}</div>
        </Link>
      ))}
    </section>
  );
}
