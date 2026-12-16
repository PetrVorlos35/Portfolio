"use client";

/** A working slice of Journeo's trip notebook: day plans, packing, budget. */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTicker } from "./useTicker";

export const DAYS = [
  { d: 12, cs: ["so", "Alfama", "Přílet, Alfama"], en: ["Sat", "Alfama", "Arrival, Alfama"] },
  { d: 13, cs: ["ne", "Belém", "Belém"], en: ["Sun", "Belém", "Belém"] },
  { d: 14, cs: ["po", "Sintra", "Výlet do Sintry"], en: ["Mon", "Sintra", "Day trip to Sintra"] },
  { d: 15, cs: ["út", "Cascais", "Cascais, oceán"], en: ["Tue", "Cascais", "Cascais, ocean"] },
  { d: 16, cs: ["st", "Lisabon", "Volný den"], en: ["Wed", "Lisbon", "Free day"] },
];
export const PLANS = {
  cs: [
    ["13:20 přílet LIS", "15:00 check-in v Alfamě", "18:00 vyhlídka Miradouro da Graça", "20:30 večeře a fado"],
    ["9:30 klášter jeronymitů", "12:00 pastéis de Belém", "15:00 Torre de Belém"],
    ["8:40 vlak z Rossia", "10:00 palác Pena", "14:00 Quinta da Regaleira"],
    ["10:00 vlak podél pobřeží", "11:00 pláž", "19:00 západ slunce u majáku"],
    [],
  ],
  en: [
    ["13:20 land at LIS", "15:00 check in, Alfama", "18:00 Miradouro da Graça viewpoint", "20:30 dinner and fado"],
    ["9:30 Jerónimos Monastery", "12:00 pastéis de Belém", "15:00 Belém Tower"],
    ["8:40 train from Rossio", "10:00 Pena Palace", "14:00 Quinta da Regaleira"],
    ["10:00 train along the coast", "11:00 beach", "19:00 sunset by the lighthouse"],
    [],
  ],
};
export const PACK = {
  cs: ["Pas", "Nabíječka", "Plavky", "Opalovací krém", "Deštník", "Adaptér"],
  en: ["Passport", "Charger", "Swimsuit", "Sunscreen", "Umbrella", "Adapter"],
};
const COSTS = [
  { cs: "Letenky", en: "Flights", eur: 412 },
  { cs: "Byt v Alfamě", en: "Alfama apartment", eur: 520 },
  { cs: "Vlak do Sintry", en: "Train to Sintra", eur: 19 },
];
const RATE = 24.3; // sample rate; the real app asks the ECB for the day of the expense
const LIMIT = 1400;

const COPY = {
  cs: {
    trip: "Lisabon s\u00a0partou", when: "12.–16. prosince, 4 lidi",
    tabs: { plan: "Program", pack: "Balení", money: "Rozpočet" },
    day: (n: number) => `Den ${n} z 5`,
    planAdd: "Co ještě ten den?", packAdd: "Co nezapomenout?", add: "Přidat",
    empty: "Nic v plánu. Napište třeba oběd.",
    remove: (x: string) => `Smazat: ${x}`,
    costName: "Za co", costSum: "Kolik", spent: "utraceno", left: "zbývá z rozpočtu", over: "přes rozpočet",
    rate: "Ukázkový kurz 1 € = 24,30 Kč", cur: "Měna výdaje", tools: "Části výletu", days: "Dny výletu",
  },
  en: {
    trip: "Lisbon with the crew", when: "December 12–16, 4 people",
    tabs: { plan: "Itinerary", pack: "Packing", money: "Budget" },
    day: (n: number) => `Day ${n} of 5`,
    planAdd: "What else that day?", packAdd: "Don't forget…", add: "Add",
    empty: "Nothing planned. How about lunch?",
    remove: (x: string) => `Delete: ${x}`,
    costName: "What for", costSum: "How much", spent: "spent", left: "left in the budget", over: "over budget",
    rate: "Sample rate €1 = CZK 24.30", cur: "Expense currency", tools: "Trip sections", days: "Trip days",
  },
};
type Tab = "plan" | "pack" | "money";

function Inner({ language }: { language: "cs" | "en" }) {
  const c = COPY[language];
  const [tab, setTab] = useState<Tab>("plan");
  const [day, setDay] = useState(0);
  const [plans, setPlans] = useState<string[][]>(PLANS[language]);
  const [pack, setPack] = useState(PACK[language].map((name, i) => ({ name, done: i < 2 })));
  const [costs, setCosts] = useState(COSTS.map((x) => ({ name: x[language], eur: x.eur })));
  const [text, setText] = useState("");
  const [sum, setSum] = useState("");
  const [cur, setCur] = useState<"EUR" | "CZK">("CZK");
  // A new item can land outside the visible part of the list, so scroll to it (the list only, not the page).
  const list = useRef<HTMLUListElement>(null);
  const added = useRef<number | null>(null);
  useEffect(() => {
    const ul = list.current;
    const li = added.current === null ? null : ul?.children[added.current];
    added.current = null;
    if (!ul || !li) return;
    const box = ul.getBoundingClientRect();
    const row = li.getBoundingClientRect();
    ul.scrollTop += row.top - box.top - (box.height - row.height) / 2;
  }, [plans, pack, costs]);
  const spent = costs.reduce((s, x) => s + x.eur, 0);
  const shown = useTicker(spent);
  const eur = (n: number) => `${Math.round(n).toLocaleString(language)} €`;
  const status = { plan: c.day(day + 1), pack: `${pack.filter((p) => p.done).length}/${pack.length}`, money: eur(spent) };

  const amount = Number(sum.replace(/\s/g, "").replace(",", "."));
  const ok = text.trim() !== "" && (tab !== "money" || (amount > 0 && amount < 1e6));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    const v = text.trim();
    if (tab === "plan") {
      const at = (x: string) => parseFloat(x.replace(":", ".")) || 99;
      const next = [...plans[day], v].sort((a, b) => at(a) - at(b));
      added.current = next.lastIndexOf(v);
      setPlans(plans.map((x, i) => (i === day ? next : x)));
    }
    if (tab === "pack") added.current = pack.length;
    if (tab === "money") added.current = costs.length;
    if (tab === "pack") setPack((p) => [...p, { name: v, done: false }]);
    if (tab === "money") setCosts((p) => [...p, { name: v, eur: cur === "EUR" ? amount : amount / RATE }]);
    setText("");
    setSum("");
  };

  return (
    <div className="jd">
      <div className="jd-top">
        <div>
          <h3>{c.trip}</h3>
          <p>{c.when}</p>
        </div>
        <div className="jd-crew" aria-hidden>
          {["PV", "JN", "TS", "EM"].map((x) => <i key={x}>{x}</i>)}
        </div>
      </div>
      <div className="jd-days" role="group" aria-label={c.days}>
        {DAYS.map((x, i) => (
          <button key={x.d} aria-pressed={day === i} onClick={() => { setDay(i); setTab("plan"); }}>
            <small>{x[language][0]}</small>
            <b>{x.d}.</b>
            <small>{x[language][1]}</small>
          </button>
        ))}
      </div>
      <div className="jd-body">
        <div className="jd-page">
          {tab === "plan" && (
            <>
              <h4>{DAYS[day][language][2]}</h4>
              <ul className="jd-lines" ref={list} key={day}>
                {plans[day].map((x, i) => (
                  <li key={x + i}>
                    <span>{x}</span>
                    <button aria-label={c.remove(x)} onClick={() => setPlans((p) => p.map((l, d) => (d === day ? l.filter((_, k) => k !== i) : l)))}>
                      <svg viewBox="0 0 16 16" aria-hidden><path d="M4 4l8 8M12 4l-8 8" /></svg>
                    </button>
                  </li>
                ))}
                {plans[day].length === 0 && <li>{c.empty}</li>}
              </ul>
            </>
          )}
          {tab === "pack" && (
            <>
              <h4>{c.tabs.pack}</h4>
              <div className="jd-meter"><i style={{ transform: `scaleX(${pack.filter((p) => p.done).length / pack.length})` }} /></div>
              <ul className="jd-pack" ref={list}>
                {pack.map((p, i) => (
                  <li key={p.name + i}>
                    <label>
                      <input type="checkbox" checked={p.done} onChange={() => setPack((l) => l.map((x, k) => (k === i ? { ...x, done: !x.done } : x)))} />
                      <span>{p.name}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </>
          )}
          {tab === "money" && (
            <>
              <h4>{eur(shown)} <small>{c.spent}</small></h4>
              <div className={`jd-meter ${spent > LIMIT ? "is-over" : ""}`}><i style={{ transform: `scaleX(${Math.min(1, spent / LIMIT)})` }} /></div>
              <p className="jd-left">{eur(Math.abs(LIMIT - spent))} {spent > LIMIT ? c.over : c.left}</p>
              <ul className="jd-lines" ref={list}>
                {costs.map((x, i) => (
                  <li key={x.name + i}><span>{x.name}</span><b>{x.eur.toLocaleString(language, { maximumFractionDigits: 2 })} €</b></li>
                ))}
              </ul>
            </>
          )}
          <form onSubmit={submit} className="jd-form">
            <input
              value={text}
              maxLength={40}
              onChange={(e) => setText(e.target.value)}
              placeholder={tab === "plan" ? c.planAdd : tab === "pack" ? c.packAdd : c.costName}
              aria-label={tab === "plan" ? c.planAdd : tab === "pack" ? c.packAdd : c.costName}
            />
            {tab === "money" && (
              <>
                <input className="jd-sum" inputMode="decimal" value={sum} maxLength={9} onChange={(e) => setSum(e.target.value)} placeholder={c.costSum} aria-label={c.costSum} />
                <button type="button" className="jd-cur" aria-label={`${c.cur}: ${cur}`} onClick={() => setCur(cur === "EUR" ? "CZK" : "EUR")}>{cur}</button>
              </>
            )}
            <button className="jd-add" disabled={!ok}>{c.add}</button>
          </form>
          {tab === "money" && <p className="jd-rate">{c.rate}</p>}
        </div>
        <div className="jd-tabs" role="group" aria-label={c.tools}>
          {(["plan", "pack", "money"] as Tab[]).map((x) => (
            <button key={x} aria-pressed={tab === x} onClick={() => { setTab(x); setText(""); }}>
              {c.tabs[x]}
              <small>{status[x]}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Re-mounted per language so the sample trip is never half Czech, half English. */
export default function JourneoDemo() {
  const { language } = useLanguage();
  return <Inner key={language} language={language} />;
}
