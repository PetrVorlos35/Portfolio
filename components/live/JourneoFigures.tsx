"use client";

/** The two live sections of the Journeo case study: the trip on a phone, and an expense in a foreign currency. */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DAYS, PACK, PLANS } from "./JourneoDemo";
import Phone from "./Phone";

type Lang = "cs" | "en";

/* ---------------- The notebook on a phone ---------------- */
const BOOK = {
  cs: {
    phone: "Journeo na telefonu", trip: "Lisabon s partou", days: "Dny výletu", nav: "Části výletu",
    tabs: { plan: "Program", pack: "Balení", add: "Výdaj", links: "Odkazy", money: "Rozpočet" },
    day: (n: number) => `Den ${n} z 5`, empty: "Volný den, nic v plánu.",
    links: [["Letenky", "rezervace na 4 jména"], ["Byt v Alfamě", "kód ke dveřím, adresa"], ["Palác Pena", "vstupenky na 10:00"]],
    costs: [["Letenky", 412], ["Byt v Alfamě", 520], ["Vlak do Sintry", 19]] as [string, number][],
    spent: "utraceno", packed: (a: number, b: number) => `Sbaleno ${a} z ${b}`,
    sheet: "Nový výdaj", what: ["Večeře", "Tramvaj", "Káva"], whatLabel: "Za co", sum: "Částka v eurech", save: "Uložit výdaj", close: "Zavřít",
    tryIt: "Vyzkoušejte si to na telefonu", done: "hotovo",
    tasks: ["Podívejte se na pondělí", "Zapište výdaj u pokladny", "Sbalte si plavky"],
  },
  en: {
    phone: "Journeo on a phone", trip: "Lisbon with the crew", days: "Trip days", nav: "Trip sections",
    tabs: { plan: "Itinerary", pack: "Packing", add: "Expense", links: "Links", money: "Budget" },
    day: (n: number) => `Day ${n} of 5`, empty: "A free day, nothing planned.",
    links: [["Flights", "booking for 4 people"], ["Alfama apartment", "door code, address"], ["Pena Palace", "tickets for 10:00"]],
    costs: [["Flights", 412], ["Alfama apartment", 520], ["Train to Sintra", 19]] as [string, number][],
    spent: "spent", packed: (a: number, b: number) => `${a} of ${b} packed`,
    sheet: "New expense", what: ["Dinner", "Tram", "Coffee"], whatLabel: "What for", sum: "Amount in euros", save: "Save expense", close: "Close",
    tryIt: "Try it on the phone", done: "done",
    tasks: ["Look at Monday", "Log an expense at the till", "Pack your swimsuit"],
  },
};
const ICONS = {
  plan: "M7 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM4 7h4M4 12h4M4 17h4M11 8h5M11 12h5",
  pack: "M6 8h12a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1ZM9 8V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3M9 12v5M15 12v5",
  add: "M12 5v14M5 12h14",
  links: "M10 8H8a4 4 0 0 0 0 8h2M14 8h2a4 4 0 0 1 0 8h-2M9 12h6",
  money: "M5 6h13a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11M19 11h-4a2 2 0 0 0 0 4h4",
};
type Tab = "plan" | "pack" | "links" | "money";
const SWIM = 2; // index of the swimsuit in PACK

function NotebookInner({ language }: { language: Lang }) {
  const c = BOOK[language];
  const [tab, setTab] = useState<Tab>("plan");
  const [day, setDay] = useState(0);
  const [pack, setPack] = useState(PACK[language].map((_, i) => i < 2));
  const [costs, setCosts] = useState(c.costs);
  const [sheet, setSheet] = useState(false);
  const [what, setWhat] = useState(0);
  const [sum, setSum] = useState("24");
  const [done, setDone] = useState([false, false, false]);
  const strip = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const finish = (i: number) => setDone((d) => d.map((x, k) => x || k === i));

  // Keep the chosen day in view and show the newest expense, moving only the lists inside the phone.
  useEffect(() => {
    const el = strip.current?.children[day] as HTMLElement | undefined;
    if (el) strip.current!.scrollTo({ left: el.offsetLeft - 60, behavior: "smooth" });
  }, [day]);
  useEffect(() => { if (tab === "money" && body.current) body.current.scrollTop = body.current.scrollHeight; }, [tab, costs]);

  const openDay = (i: number) => { setSheet(false); setTab("plan"); setDay(i); if (i === 2) finish(0); };
  const toggle = (i: number) => { if (i === SWIM && !pack[i]) finish(2); setPack((p) => p.map((x, k) => (k === i ? !x : x))); };
  const amount = Number(sum.replace(/\s/g, "").replace(",", "."));
  const ok = amount > 0 && amount < 1e5;
  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    setCosts((l) => [...l, [c.what[what], amount]]);
    setSheet(false);
    setTab("money");
    finish(1);
  };
  const run = [
    () => openDay(2),
    () => setSheet(true),
    () => { setSheet(false); setTab("pack"); if (!pack[SWIM]) toggle(SWIM); },
  ];
  const eur = (n: number) => `${n.toLocaleString(language, { maximumFractionDigits: 2 })} €`;
  const item = (id: Tab) => (
    <button key={id} aria-pressed={tab === id && !sheet} onClick={() => { setSheet(false); setTab(id); }}>
      <svg viewBox="0 0 24 24" aria-hidden><path d={ICONS[id]} /></svg>
      {c.tabs[id]}
    </button>
  );

  return (
    <div className="nb">
      <div className="nb-tasks">
        <p>{c.tryIt}</p>
        <ul>
          {c.tasks.map((x, i) => (
            <li key={x}>
              <button onClick={run[i]} data-done={done[i] || undefined}>
                <svg viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="11" /><path d="M7 12.500l3.400 3.400L17 9" /></svg>
                <span>{x}</span>
                {done[i] && <span className="nb-sr">, {c.done}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Phone label={c.phone} className="nb-phone">
        <p className="nb-trip">{c.trip}</p>
        <div className="nb-days" ref={strip} role="group" aria-label={c.days}>
          {DAYS.map((x, i) => (
            <button key={x.d} aria-pressed={day === i} onClick={() => openDay(i)}>
              <small>{x[language][0]}</small><b>{x.d}.</b><small>{x[language][1]}</small>
            </button>
          ))}
        </div>
        <div className="nb-page" key={tab + (tab === "plan" ? day : "")} ref={body}>
          {tab === "plan" && (
            <>
              <h3>{DAYS[day][language][2]}</h3>
              <p>{c.day(day + 1)}</p>
              <ul>{PLANS[language][day].length ? PLANS[language][day].map((x) => <li key={x}>{x}</li>) : <li>{c.empty}</li>}</ul>
            </>
          )}
          {tab === "pack" && (
            <>
              <h3>{c.tabs.pack}</h3>
              <p>{c.packed(pack.filter(Boolean).length, pack.length)}</p>
              <ul className="nb-pack">
                {PACK[language].map((x, i) => (
                  <li key={x}><label><input type="checkbox" checked={pack[i]} onChange={() => toggle(i)} /><span>{x}</span></label></li>
                ))}
              </ul>
            </>
          )}
          {tab === "links" && (
            <>
              <h3>{c.tabs.links}</h3>
              <ul>{c.links.map(([a, b]) => <li key={a} className="nb-link"><b>{a}</b>{b}</li>)}</ul>
            </>
          )}
          {tab === "money" && (
            <>
              <h3>{eur(costs.reduce((s, x) => s + x[1], 0))}</h3>
              <p>{c.spent}</p>
              <ul>{costs.map(([a, n], i) => <li key={i} className={`nb-cost ${i >= c.costs.length ? "is-new" : ""}`}><span>{a}</span><b>{eur(n)}</b></li>)}</ul>
            </>
          )}
        </div>
        <div className="nb-bar" role="group" aria-label={c.nav}>
          {item("plan")}
          {item("pack")}
          <button className="nb-plus" aria-expanded={sheet} onClick={() => setSheet(!sheet)}>
            <i><svg viewBox="0 0 24 24" aria-hidden><path d={ICONS.add} /></svg></i>
            {c.tabs.add}
          </button>
          {item("links")}
          {item("money")}
        </div>
        {sheet && (
          <form className="nb-sheet" onSubmit={save}>
            <div className="nb-sheet__top">
              <h3>{c.sheet}</h3>
              <button type="button" aria-label={c.close} onClick={() => setSheet(false)}><svg viewBox="0 0 24 24" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg></button>
            </div>
            <label className="nb-sum"><input inputMode="decimal" value={sum} maxLength={7} aria-label={c.sum} onChange={(e) => setSum(e.target.value)} /> €</label>
            <div className="nb-what" role="group" aria-label={c.whatLabel}>
              {c.what.map((x, i) => <button type="button" key={x} aria-pressed={what === i} onClick={() => setWhat(i)}>{x}</button>)}
            </div>
            <button className="nb-save" disabled={!ok}>{c.save}</button>
          </form>
        )}
      </Phone>
    </div>
  );
}

/* ---------------- An expense in a foreign currency ---------------- */
// Published ECB reference rates for 1–15 December 2026 (api.frankfurter.dev). A missing day is a weekend.
const ECB: Record<number, [number, number, number, number]> = {
  // day: CZK, GBP, USD, PLN for one euro
  1: [24.357, 0.83543, 1.0907, 4.4425], 2: [24.337, 0.83385, 1.0856, 4.4228], 3: [24.331, 0.834, 1.0827, 4.4325],
  4: [24.398, 0.83413, 1.0801, 4.449], 7: [24.387, 0.8367, 1.0865, 4.43], 8: [24.485, 0.8349, 1.0846, 4.4483],
  9: [24.453, 0.8339, 1.088, 4.4498], 10: [24.474, 0.83418, 1.0855, 4.4595], 11: [24.495, 0.83505, 1.082, 4.4675],
  14: [24.515, 0.83538, 1.0754, 4.4663], 15: [24.494, 0.83685, 1.0733, 4.4655],
};
const LAST = 15;
const CURRENCIES = [["€", "EUR"], ["£", "GBP"], ["$", "USD"], ["zł", "PLN"]];
const published = (day: number): number => (ECB[day] ? day : published(day - 1));
const rateOn = (day: number, cur: number) => { const r = ECB[published(day)]; return cur === 0 ? r[0] : r[0] / r[cur]; };
const TRAIN = { by: 1, cents: 480000 };

const MONEY = {
  cs: {
    who: ["Vy", "Jana", "Tomáš", "Eva"], expense: "Výdaj", settle: "Vyrovnání", amount: "Částka", cur: "Měna", payer: "Kdo platil", when: "Kdy se platilo",
    drag: "Táhněte bodem po křivce kurzu.", date: (d: number) => `${d}. prosince`, rate: (d: string, s: string, r: string) => `Kurz z ${d}: 1 ${s} = ${r} Kč`,
    weekend: "O víkendu se kurz nevyhlašuje, platí páteční.", later: (x: string) => `Kurzem z 15. prosince by to bylo ${x}. Výdaj se ale už nepřepočítá.`, same: "Posuňte datum dozadu a částka se změní podle tehdejšího kurzu.",
    train: "Dělí se na čtyři. Jana už předtím zaplatila vlaky za 4 800 Kč.", sends: "pošle", even: "Nikdo nikomu nic nedluží.", locale: "cs-CZ",
  },
  en: {
    who: ["You", "Jana", "Tomáš", "Eva"], expense: "Expense", settle: "Settling up", amount: "Amount", cur: "Currency", payer: "Who paid", when: "When it was paid",
    drag: "Drag the dot along the rate.", date: (d: number) => `December ${d}`, rate: (d: string, s: string, r: string) => `Rate from ${d}: 1 ${s} = ${r} Kč`,
    weekend: "No rate is published at weekends, so Friday's applies.", later: (x: string) => `At the December 15 rate it would be ${x}. The expense stays as it was.`, same: "Move the date back and the amount follows the rate of that day.",
    train: "Split four ways. Jana had already paid 4,800 Kč for the trains.", sends: "pays", even: "Nobody owes anybody anything.", locale: "en-GB",
  },
};

/** Same idea as server/lib/balances.js in Journeo: whole cents, biggest debtor pays the biggest creditor. */
function settle(paid: { by: number; cents: number }[]) {
  const net = [0, 0, 0, 0];
  for (const p of paid) {
    net[p.by] += p.cents;
    for (let i = 0; i < 4; i++) net[i] -= Math.floor(p.cents / 4) + (i < p.cents % 4 ? 1 : 0);
  }
  const left = net.map((cents, id) => ({ id, cents }));
  const plus = left.filter((x) => x.cents > 0).sort((a, b) => b.cents - a.cents);
  const minus = left.filter((x) => x.cents < 0).sort((a, b) => a.cents - b.cents);
  const moves: { from: number; to: number; cents: number }[] = [];
  for (let i = 0, j = 0; i < minus.length && j < plus.length; ) {
    const cents = Math.min(-minus[i].cents, plus[j].cents);
    moves.push({ from: minus[i].id, to: plus[j].id, cents });
    minus[i].cents += cents;
    plus[j].cents -= cents;
    if (!minus[i].cents) i++;
    if (!plus[j].cents) j++;
  }
  return { net, moves };
}

export function Money() {
  const { language } = useLanguage();
  const c = MONEY[language];
  const [raw, setRaw] = useState("320");
  const [cur, setCur] = useState(0);
  const [by, setBy] = useState(2);
  const [day, setDay] = useState(3);
  const amount = Math.min(1e5, Math.max(0, Number(raw.replace(/\s/g, "").replace(",", ".")) || 0));
  const cents = Math.round(amount * rateOn(day, cur) * 100);
  const { net, moves } = settle([TRAIN, { by, cents }]);
  const kc = (n: number) => `${(n / 100).toLocaleString(c.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Kč`;
  const short = (n: number) => `${Math.round(n / 100).toLocaleString(c.locale)} Kč`;
  const top = Math.max(1, ...net.map(Math.abs));

  const rates = Array.from({ length: LAST }, (_, i) => rateOn(i + 1, cur));
  const lo = Math.min(...rates);
  const hi = Math.max(...rates);
  const y = (r: number) => 88 - ((r - lo) / (hi - lo)) * 76;
  const line = rates.map((r, i) => `${i ? "L" : "M"}${(i / (LAST - 1)) * 100} ${y(r)}`).join("");

  return (
    <div className="mn">
      <div className="mn-in">
        <h3>{c.expense}</h3>
        <div className="mn-row">
          <input className="mn-sum" inputMode="decimal" value={raw} maxLength={7} aria-label={c.amount} onChange={(e) => setRaw(e.target.value)} />
          <span className="mn-seg" role="group" aria-label={c.cur}>
            {CURRENCIES.map(([s, code], i) => <button key={code} aria-label={code} aria-pressed={cur === i} onClick={() => setCur(i)}>{s}</button>)}
          </span>
        </div>
        <p className="mn-label">{c.payer}</p>
        <span className="mn-seg" role="group" aria-label={c.payer}>
          {c.who.map((x, i) => <button key={x} aria-pressed={by === i} onClick={() => setBy(i)}>{x}</button>)}
        </span>
        <p className="mn-label">{c.when}: <b>{c.date(day)}</b><small>{c.drag}</small></p>
        <div className="mn-chart">
          <div>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><path d={line} /></svg>
            <i style={{ left: `${((day - 1) / (LAST - 1)) * 100}%`, top: `${y(rates[day - 1])}%` }} />
          </div>
          <input type="range" min={1} max={LAST} value={day} aria-label={c.when} aria-valuetext={c.date(day)} onChange={(e) => setDay(Number(e.target.value))} />
        </div>
        <p className="mn-big">{kc(cents)}</p>
        <p>{c.rate(c.date(published(day)), CURRENCIES[cur][0], rateOn(day, cur).toLocaleString(c.locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 }))}</p>
        <p className="mn-note">{published(day) !== day ? c.weekend : day === LAST ? c.same : c.later(kc(Math.round(amount * rateOn(LAST, cur) * 100)))}</p>
      </div>
      <div className="mn-out">
        <h3>{c.settle}</h3>
        <p>{c.train}</p>
        <ul className="mn-bars">
          {net.map((n, i) => (
            <li key={i} data-plus={n >= 0 || undefined}>
              <span><i style={{ transform: `scaleY(${Math.abs(n) / top})` }} /></span>
              <b>{c.who[i]}</b>
              <small>{n > 0 ? "+" : n < 0 ? "−" : ""}{short(Math.abs(n))}</small>
            </li>
          ))}
        </ul>
        <ul className="mn-moves" aria-live="polite">
          {moves.map((m) => (
            <li key={`${m.from}-${m.to}`}>
              <span>{c.who[m.from]} <svg viewBox="0 0 24 12" role="img" aria-label={c.sends}><path d="M1 6h21M17 1l5 5-5 5" /></svg> {c.who[m.to]}</span>
              <b>{kc(m.cents)}</b>
            </li>
          ))}
          {moves.length === 0 && <li>{c.even}</li>}
        </ul>
      </div>
    </div>
  );
}

export function Notebook() {
  const { language } = useLanguage();
  return <NotebookInner key={language} language={language} />;
}
