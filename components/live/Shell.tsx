"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import Postcard from "./Postcard";
import { useLanguage } from "@/context/LanguageContext";

export const EMAIL = "petr@vorlos.eu";

const COPY = {
  cs: {
    nav: { work: "Projekty", how: "Jak pracuju", about: "O mně", contact: "Kontakt" },
    ask: "Chcete aplikaci, nebo máte starý web, který potřebuje předělat? Napište mi, co řešíte.",
    copy: "Kliknutím adresu zkopírujete",
    copied: "Zkopírováno",
    write: "Otevřít v poště",
    privacy: "Soukromí a cookies",
  },
  en: {
    nav: { work: "Projects", how: "How I work", about: "About", contact: "Contact" },
    ask: "Want an app, or have an old site that needs redoing? Tell me what you're dealing with.",
    copy: "Click to copy the address",
    copied: "Copied",
    write: "Open in mail app",
    privacy: "Privacy and cookies",
  },
};

export function Btn({ href, children, solid }: { href: string; children: ReactNode; solid?: boolean }) {
  const cls = `lv-btn ${solid ? "lv-btn--solid" : ""}`;
  if (href.startsWith("/")) return <Link className={cls} href={href}>{children}</Link>;
  const web = href.startsWith("http");
  return (
    <a className={cls} href={href} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export function LiveNav({ home }: { home?: boolean }) {
  const { language, setLanguage } = useLanguage();
  const n = COPY[language].nav;
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);
  return (
    <header className="lv-nav">
      {!home && <Link href="/" className="lv-nav__me" aria-label="Petr Vorlíček"><Logo /><span>Petr Vorlíček</span></Link>}
      <Link href={to("journeo")}>{n.work}</Link>
      <Link href={to("prace")} className="lv-nav__wide">{n.how}</Link>
      <Link href={to("o-mne")} className={home ? "" : "lv-nav__wide"}>{n.about}</Link>
      <a href="#kontakt">{n.contact}</a>
      <Link href="/cv">CV</Link>
      <button
        onClick={() => setLanguage(language === "cs" ? "en" : "cs")}
        aria-label={language === "cs" ? "Switch to English" : "Přepnout do češtiny"}
      >
        {language === "cs" ? "EN" : "CS"}
      </button>
    </header>
  );
}

export function LiveContact() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [copied, setCopied] = useState(false);
  return (
    <section id="kontakt" className="lv-contact">
      <div className="lv-ask">
        <h2>{c.ask}</h2>
        <Postcard email={EMAIL} />
      </div>
      <button
        className="lv-mail"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2400);
          } catch {
            window.location.href = `mailto:${EMAIL}`;
          }
        }}
      >
        {EMAIL}
        <small aria-live="polite">{copied ? c.copied : c.copy}</small>
      </button>
      <div className="lv-row">
        <Btn href={`mailto:${EMAIL}`} solid>{c.write}</Btn>
        <Btn href="https://github.com/PetrVorlos35">GitHub</Btn>
        <Btn href="https://www.linkedin.com/in/petr-vorlicek">LinkedIn</Btn>
        <Btn href="https://instagram.com/petr.vorel35">Instagram</Btn>
      </div>
      <Link className="lv-privacy" href="/soukromi">{c.privacy}</Link>
    </section>
  );
}
