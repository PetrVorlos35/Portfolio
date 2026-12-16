"use client";

/** Outlay in miniature: switch subscriptions on and off, see the month change. */
import { useState, type CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTicker } from "./useTicker";

// Made-up services and prices; `every` is the billing cycle in months.
const SUBS = [
  { cs: "Hudba", en: "Music", price: 169, every: 1, day: 3, color: "#7ee2a8" },
  { cs: "Filmy a seriály", en: "Films and series", price: 239, every: 1, day: 8, color: "#ffd166" },
  { cs: "Cloud", en: "Cloud storage", price: 79, every: 1, day: 12, color: "#9ad1ff" },
  { cs: "Posilovna", en: "Gym", price: 890, every: 1, day: 17, color: "#ff9f80" },
  { cs: "Doména", en: "Domain", price: 348, every: 12, day: 22, color: "#d9b8ff" },
  { cs: "Pojištění", en: "Insurance", price: 1170, every: 3, day: 27, color: "#f7f3e8" },
];
const COPY = {
  cs: { month: "Měsíčně", year: "Ročně", cycle: { 1: "měsíčně", 3: "čtvrtletně", 12: "ročně" }, pay: "Platby v měsíci", off: "vypnuto", unit: "Kč" },
  en: { month: "Monthly", year: "Yearly", cycle: { 1: "monthly", 3: "quarterly", 12: "yearly" }, pay: "Payments this month", off: "off", unit: "Kč" },
};

export default function SubsDemo() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [on, setOn] = useState([true, true, true, false, true, true]);
  const [year, setYear] = useState(false);
  const monthly = SUBS.reduce((s, x, i) => s + (on[i] ? x.price / x.every : 0), 0);
  const shown = useTicker(monthly * (year ? 12 : 1));
  const max = Math.max(...SUBS.map((s) => s.price));

  return (
    <div className="ud">
      <div className="ud-head">
        <p className="ud-total" aria-live="off">
          {Math.round(shown).toLocaleString(language)} <small>{c.unit}</small>
        </p>
        <div className="ud-seg" role="group">
          <button aria-pressed={!year} onClick={() => setYear(false)}>
            {c.month}
          </button>
          <button aria-pressed={year} onClick={() => setYear(true)}>
            {c.year}
          </button>
        </div>
      </div>
      <div className="ud-cal" role="img" aria-label={c.pay}>
        {Array.from({ length: 30 }, (_, d) => {
          const i = SUBS.findIndex((s) => s.day === d + 1);
          const s = SUBS[i];
          return (
            <span key={d}>
              {s && (
                <i
                  className={on[i] ? "" : "is-off"}
                  style={{ "--h": 0.14 + 0.86 * Math.sqrt(s.price / max), background: s.color } as CSSProperties}
                />
              )}
              <small>{(d + 1) % 5 === 0 || d === 0 ? d + 1 : ""}</small>
            </span>
          );
        })}
      </div>
      <ul>
        {SUBS.map((s, i) => (
          <li key={s.cs}>
            <button role="switch" aria-checked={on[i]} onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}>
              <i style={{ background: s.color }} />
              <span>{s[language]}</span>
              <b>
                {s.price.toLocaleString(language)} {c.unit} <small>{c.cycle[s.every as 1 | 3 | 12]}</small>
              </b>
              <em aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
