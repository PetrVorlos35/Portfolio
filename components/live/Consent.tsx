"use client";

/** Asks whether Clarity may record the visit. It waits for the first scroll, so it never covers the hero. */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { nbsp } from "@/lib/nbsp";
import { useLanguage } from "@/context/LanguageContext";
import { choice, decide, onChoice, startClarity } from "@/lib/consent";

const COPY = nbsp({
  cs: {
    title: "Můžu se dívat, jak web používáte?",
    text: "Nástroj Microsoft Clarity mi ukáže, kam lidé klikají a kde přestanou číst. Uloží si k tomu cookies. Bez nich web funguje stejně.",
    more: "Víc o soukromí", no: "Odmítnout", yes: "Povolit",
  },
  en: {
    title: "May I see how you use the site?",
    text: "Microsoft Clarity shows me where people click and where they stop reading. It stores cookies to do that. The site works the same without them.",
    more: "More on privacy", no: "Decline", yes: "Allow",
  },
});

export default function Consent() {
  const { language } = useLanguage();
  const c = COPY[language];
  const path = usePathname();
  // The server can't know the answer, so the bar appears only in the browser.
  const now = useSyncExternalStore(onChoice, choice, () => "off" as const);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (now === "granted") startClarity(language);
  }, [now, language]);

  useEffect(() => {
    if (now !== "unset" || scrolled) return;
    const look = () => { if (window.scrollY > window.innerHeight * 0.5) setScrolled(true); };
    look();
    window.addEventListener("scroll", look, { passive: true });
    return () => window.removeEventListener("scroll", look);
  }, [now, scrolled]);

  // The privacy page has the same question in its text.
  if (now !== "unset" || !scrolled || path === "/soukromi") return null;
  return (
    <section className="ck" aria-labelledby="ck-title">
      <h2 id="ck-title">{c.title}</h2>
      <p>{c.text} <Link href="/soukromi">{c.more}</Link></p>
      <div>
        <button type="button" onClick={() => decide("denied")}>{c.no}</button>
        <button type="button" onClick={() => decide("granted")}>{c.yes}</button>
      </div>
    </section>
  );
}
