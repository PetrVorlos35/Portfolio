"use client";

import { LiveContact, LiveNav, Btn } from "@/components/live/Shell";
import { useLanguage } from "@/context/LanguageContext";

const COPY = {
  cs: { title: "Tady nic není", text: "Stránka se přesunula, nebo je v adrese překlep.", home: "Na úvodní stránku" },
  en: { title: "Nothing here", text: "The page has moved, or there is a typo in the address.", home: "Go to the homepage" },
};

export default function NotFound() {
  const c = COPY[useLanguage().language];
  return (
    <div className="live lc lc--journeo">
      <LiveNav />
      <main id="home">
        <div className="lc-head">
          <h1>404</h1>
          <div>
            <p className="lc-tag">{c.title}. {c.text}</p>
            <div className="lv-row"><Btn href="/" solid>{c.home}</Btn></div>
          </div>
        </div>
        <LiveContact />
      </main>
    </div>
  );
}
