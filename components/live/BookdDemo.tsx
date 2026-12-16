"use client";

/**
 * bookd in miniature: the customer's phone on the left books into the same
 * day the barber sees on the right. Free times are computed, not scripted.
 */
import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Phone from "./Phone";
import { useTicker } from "./useTicker";

export const SHOP_COLORS = [
  { cs: "Švestka", en: "Plum", hex: "#7a1f5c" },
  { cs: "Cihla", en: "Brick", hex: "#a83a1a" },
  { cs: "Petrolej", en: "Teal", hex: "#0b6470" },
  { cs: "Inkoust", en: "Ink", hex: "#3d4fe0" },
  { cs: "Grafit", en: "Graphite", hex: "#2b2b31" },
];
const SERVICES = [
  { cs: "Střih", en: "Haircut", min: 45, price: 450 },
  { cs: "Střih a vousy", en: "Haircut and beard", min: 60, price: 650 },
  { cs: "Úprava vousů", en: "Beard trim", min: 30, price: 300 },
];
const DAYS = { cs: ["po", "út", "st", "čt"], en: ["Mon", "Tue", "Wed", "Thu"] };
const OPEN = 9 * 60;
const CLOSE = 17 * 60;
type Booking = { at: number; s: number; name: string; mine?: boolean };
const START: Booking[][] = [
  [{ at: 540, s: 0, name: "Ondra K." }, { at: 630, s: 1, name: "Jakub M." }, { at: 780, s: 0, name: "Filip D." }, { at: 900, s: 1, name: "Adam N." }],
  [{ at: 570, s: 1, name: "Matěj S." }, { at: 720, s: 2, name: "Petr H." }, { at: 840, s: 0, name: "David R." }],
  [{ at: 540, s: 1, name: "Lukáš B." }, { at: 660, s: 0, name: "Tomáš V." }, { at: 810, s: 1, name: "Marek J." }, { at: 930, s: 2, name: "Honza P." }],
  [{ at: 600, s: 0, name: "Vašek T." }, { at: 870, s: 1, name: "Dan Z." }],
];
const COPY = {
  cs: {
    color: "Barva podniku", shop: "Barber na rohu", sub: "Vymyšlený podnik", pick: "Co to bude?", when: "Kdy?",
    who: "Na jaké jméno?", name: "Jméno", book: "Rezervovat", back: "Zpět", done: "Máte termín", again: "Objednat dalšího",
    gone: "Tenhle den už se to nevejde. Zkuste jiný.", move: "V aplikaci byste ho teď mohli přesunout nebo zrušit z\u00a0e\u2011mailu.",
    barber: "Kalendář barbera", take: "tržba dne", fresh: "Nová rezervace", now: "teď", free: "volno", client: "Stránka pro zákazníka",
  },
  en: {
    color: "Shop colour", shop: "Corner Barber", sub: "A made-up shop", pick: "What will it be?", when: "When?",
    who: "Whose name?", name: "Name", book: "Book it", back: "Back", done: "You're booked", again: "Book someone else",
    gone: "It no longer fits that day. Try another.", move: "In the app you could now move or cancel it from the e-mail.",
    barber: "The barber's calendar", take: "taken that day", fresh: "New booking", now: "now", free: "free", client: "The customer's page",
  },
};
const hm = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
const end = (b: Booking) => b.at + SERVICES[b.s].min;

export default function BookdDemo({ color, onColor }: { color: string; onColor: (hex: string) => void }) {
  const { language } = useLanguage();
  const c = COPY[language];
  const [days, setDays] = useState(START);
  const [step, setStep] = useState(0);
  const [svc, setSvc] = useState(0);
  const [day, setDay] = useState(0);
  const [at, setAt] = useState(0);
  const [name, setName] = useState("");
  const list = [...days[day]].sort((a, b) => a.at - b.at);
  const take = useTicker(list.reduce((s, b) => s + SERVICES[b.s].price, 0));
  const czk = (n: number) => `${Math.round(n).toLocaleString(language)} Kč`;

  const free: number[] = [];
  for (let t = OPEN; t + SERVICES[svc].min <= CLOSE; t += 30)
    if (!list.some((b) => t < end(b) && t + SERVICES[svc].min > b.at)) free.push(t);

  // The notification slides away on its own so the takings stay readable.
  const [push, setPush] = useState(false);
  useEffect(() => {
    if (!push) return;
    const t = setTimeout(() => setPush(false), 3600);
    return () => clearTimeout(t);
  }, [push]);
  const last = step === 3 && push ? days[day].find((b) => b.mine && b.at === at) : undefined;

  return (
    <div className="bd" style={{ "--shop": color } as CSSProperties}>
      <div className="bd-colors" role="group" aria-label={c.color}>
        <span>{c.color}</span>
        {SHOP_COLORS.map((x) => (
          <button key={x.hex} aria-pressed={x.hex === color} aria-label={x[language]} title={x[language]} style={{ background: x.hex }} onClick={() => onColor(x.hex)} />
        ))}
      </div>
      <div className="bd-phones">
        <Phone label={c.client}>
          <div className="bd-head">
            <strong>{c.shop}</strong>
            <span>{c.sub}</span>
          </div>
          <div className="bd-in">
            {step === 0 && (
              <>
                <h3>{c.pick}</h3>
                {SERVICES.map((s, i) => (
                  <button key={s.cs} className="bd-svc" onClick={() => { setSvc(i); setStep(1); }}>
                    <span>{s[language]}<small>{s.min} min</small></span>
                    <b>{czk(s.price)}</b>
                  </button>
                ))}
              </>
            )}
            {step === 1 && (
              <>
                <h3>{c.when}</h3>
                <div className="bd-days">
                  {DAYS[language].map((d, i) => (
                    <button key={d} aria-pressed={i === day} onClick={() => setDay(i)}><small>{d}</small>{11 + i}.</button>
                  ))}
                </div>
                <div className="bd-slots">
                  {free.map((t) => <button key={t} onClick={() => { setAt(t); setStep(2); }}>{hm(t)}</button>)}
                  {free.length === 0 && <p>{c.gone}</p>}
                </div>
                <button className="bd-back" onClick={() => setStep(0)}>{c.back}</button>
              </>
            )}
            {step === 2 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!name.trim()) return;
                  setDays((l) => l.map((x, i) => (i === day ? [...x, { at, s: svc, name: name.trim(), mine: true }] : x)));
                  setStep(3);
                  setPush(true);
                }}
              >
                <h3>{c.who}</h3>
                <p className="bd-sum">{SERVICES[svc][language]}, {DAYS[language][day]} {11 + day}. 1. {hm(at)}</p>
                <input value={name} maxLength={18} onChange={(e) => setName(e.target.value)} placeholder={c.name} aria-label={c.name} autoComplete="off" />
                <button className="bd-go" disabled={!name.trim()}>{c.book}</button>
                <button type="button" className="bd-back" onClick={() => setStep(1)}>{c.back}</button>
              </form>
            )}
            {step === 3 && (
              <div aria-live="polite">
                <svg className="bd-ok" viewBox="0 0 64 64" aria-hidden><circle cx="32" cy="32" r="30" /><motion.path d="M19 33l9 9 18-20" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} /></svg>
                <h3>{c.done}</h3>
                <p className="bd-sum">{DAYS[language][day]} {11 + day}. 1. {hm(at)}, {name}</p>
                <p>{c.move}</p>
                <button className="bd-go" onClick={() => { setStep(0); setName(""); }}>{c.again}</button>
              </div>
            )}
          </div>
        </Phone>
        <Phone label={c.barber} className="ip--barber">
          <div className="bd-head">
            <span>{DAYS[language][day]} {11 + day}. 1., {c.take}</span>
            <strong>{czk(take)}</strong>
            <div className="bd-line" aria-hidden>
              {list.map((b) => <i key={b.at} className={b.mine ? "is-mine" : ""} style={{ left: `${((b.at - OPEN) / 480) * 100}%`, width: `calc(${(SERVICES[b.s].min / 480) * 100}% - 2px)` }} />)}
            </div>
          </div>
          <AnimatePresence>
            {last && (
              <motion.p className="bd-push" initial={{ y: "-190%" }} animate={{ y: 0 }} exit={{ y: "-190%" }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}>
                <svg viewBox="0 0 44 22" aria-hidden><circle cx="11" cy="11" r="9" /><circle cx="33" cy="11" r="7" /></svg>
                <span><b>{c.fresh}</b>{last.name}, {hm(last.at)}</span>
                <time>{c.now}</time>
              </motion.p>
            )}
          </AnimatePresence>
          <ul className="bd-list">
            {list.map((b) => (
              <motion.li layout="position" key={`${day}-${b.at}`} className={b.mine ? "is-mine" : ""}>
                <time>{hm(b.at)}</time>
                <span>{b.name}<small>{SERVICES[b.s][language]}</small></span>
              </motion.li>
            ))}
          </ul>
        </Phone>
      </div>
    </div>
  );
}
