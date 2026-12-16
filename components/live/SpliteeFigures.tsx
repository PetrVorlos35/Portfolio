"use client";

/** The live sections of the Splitee case study: who built what, the app on a phone, fewer transfers, guests. */
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { share, simplify, type Transfer } from "@/lib/splitee";
import Phone from "./Phone";

const COLORS = ["#1d4ed8", "#0f766e", "#7e22ce", "#b3450e", "#a3195b"];
const kc = (n: number, lang: string) =>
  `${(n / 100).toLocaleString(lang, { minimumFractionDigits: n % 100 ? 2 : 0, maximumFractionDigits: 2 })} Kč`;
const Face = ({ name, i, solid }: { name: string; i: number; solid?: boolean }) => (
  <i className="sx-face" data-solid={solid || undefined} style={{ "--p": COLORS[i] } as React.CSSProperties} aria-hidden>{(name.trim()[0] ?? "?").toUpperCase()}</i>
);

/* ---------------- Who built what ---------------- */
const CREDIT = {
  cs: {
    hint: "Zkuste jednoho z nás vypnout", sw: ["Dejnyho část", "Moje část"],
    does: ["Data, výpočty, testy", "Vzhled a obrazovky"], item: "Pizza", paid: "Zaplatil Adam",
    say: ["Bez nás obou nezbude nic.", "Jen s Dejnym: všechno správně spočítané, jen to nikdo nechce číst.", "Jen se mnou: hezký formulář, do kterého nemá co napsat.", "Dohromady je z toho appka."],
  },
  en: {
    hint: "Try switching one of us off", sw: ["Dejny's part", "My part"],
    does: ["Data, maths, tests", "Look and screens"], item: "Pizza", paid: "Adam paid",
    say: ["Without both of us there's nothing left.", "Just Dejny: all the sums are right, but nobody wants to read them.", "Just me: a nice form with nothing to fill in.", "Together it's an app."],
  },
};
const FOUR = ["Adam", "Bára", "Cyril", "Dana"];
export function Credit() {
  const { language } = useLanguage();
  const c = CREDIT[language];
  const [on, setOn] = useState([true, true]);
  const [data, look] = on;
  const rows = FOUR.map((p, i) => `    { "user": "${p.toLowerCase()}", "amount": ${share(64900, 4, i)} }`).join(",\n");
  const json = `{\n  "title": "${c.item}",\n  "amount": 64900,\n  "paidBy": "adam",\n  "shares": [\n${rows}\n  ]\n}`;
  return (
    <div className="nb">
      <div className="cr">
        <p>{c.hint}</p>
        <div className="cr-sw">
          {c.sw.map((x, i) => (
            <button key={x} role="switch" aria-checked={on[i]} onClick={() => setOn((o) => o.map((v, k) => (k === i ? !v : v)))}>
              <i aria-hidden /><span>{x}<small>{c.does[i]}</small></span>
            </button>
          ))}
        </div>
        <div className="cr-out" data-look={look || undefined} data-none={(!data && !look) || undefined}>
          {look ? (
            <div className="cr-slip">
              <header><b>{data ? c.item : " "}</b><span>{data ? c.paid : " "}</span></header>
              <div className="sx-digits" aria-hidden={!data}>{(data ? "649" : "   ").split("").map((d, i) => <b key={i}>{d}</b>)}<span>Kč</span></div>
              <ul>{FOUR.map((p, i) => <li key={p}>{data ? <><Face name={p} i={i} />{p}<b>{kc(share(64900, 4, i), language)}</b></> : <><i className="sx-face" aria-hidden /><em /></>}</li>)}</ul>
            </div>
          ) : data ? <pre>{json}</pre> : null}
        </div>
        <p className="cr-say" aria-live="polite">{c.say[(data ? 1 : 0) + (look ? 2 : 0)]}</p>
      </div>
    </div>
  );
}

/* ---------------- The app on a phone ---------------- */
type Entry = { by: number; amount: number; to?: number };
const SLIP = {
  cs: {
    phone: "Splitee v telefonu", people: ["Ty", "Bára", "Cyril", "Dana"], group: "Chata", bal: "Tvoje bilance", plus: "Ostatní ti dluží", minus: "Dlužíš ostatním", zero: "Máš vyrovnáno",
    list: "Kdo komu", settle: "Vyrovnat", even: "Všichni jsou vyrovnaní.", simple: "Zjednodušeno na co nejmíň převodů.", add: "Přidat výdaj", close: "Zavřít",
    sum: "Částka", what: "Za co", items: ["Nákup", "Benzín", "Pizza"], who: "Kdo platil", each: "Na každého", save: "Uložit",
    why: "Proč zrovna takhle", whyText: "Převody vycházejí z toho, kolik kdo celkem zaplatil a kolik utratil.", get: "má dostat", give: "má zaplatit", nil: "má vyrovnáno",
    pays: (a: number, b: number, n: string[]) => (a === 0 ? `Pošleš: ${n[b]}` : b === 0 ? `${n[a]} ti pošle` : `${n[a]} pošle: ${n[b]}`),
    side: "Zkuste si to", tasks: ["Přidejte výdaj", "Utrhněte ústřižek", "Zjistěte, proč to tak vyšlo", "Vypněte barvy"],
  },
  en: {
    phone: "Splitee on a phone", people: ["You", "Bára", "Cyril", "Dana"], group: "Cabin", bal: "Your balance", plus: "Others owe you", minus: "You owe others", zero: "You're even",
    list: "Who owes whom", settle: "Settle", even: "Everyone is even.", simple: "Simplified to as few transfers as possible.", add: "Add expense", close: "Close",
    sum: "Amount", what: "What for", items: ["Groceries", "Petrol", "Pizza"], who: "Who paid", each: "Each person", save: "Save",
    why: "Why it came out like this", whyText: "Transfers are based on how much each person paid and how much they spent in total.", get: "gets back", give: "has to pay", nil: "is even",
    pays: (a: number, b: number, n: string[]) => (a === 0 ? `You pay ${n[b]}` : b === 0 ? `${n[a]} pays you` : `${n[a]} pays ${n[b]}`),
    side: "Try it", tasks: ["Add an expense", "Tear off a slip", "Find out why it came out like this", "Turn the colours off"],
  },
};
const FIRST: Entry[] = [{ by: 0, amount: 124000 }, { by: 1, amount: 80000 }, { by: 2, amount: 60000 }];

export function Slip() {
  const { language } = useLanguage();
  const c = SLIP[language];
  const calm = useReducedMotion();
  const names = c.people;
  const [log, setLog] = useState(FIRST);
  const [sheet, setSheet] = useState<"add" | "why" | null>(null);
  const [why, setWhy] = useState<Transfer | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [gray, setGray] = useState(false);
  const [sum, setSum] = useState("480");
  const [item, setItem] = useState(2);
  const [by, setBy] = useState(3);

  const bal = names.map((_, i) => log.reduce((s, e) => s + (e.by === i ? e.amount : 0) - (e.to === undefined ? share(e.amount, 4, i) : e.to === i ? e.amount : 0), 0));
  const debts = simplify(bal);
  const cents = Math.max(0, Number(sum) || 0) * 100;
  const tick = (i: number) => setDone((d) => (d.includes(i) ? d : [...d, i]));
  const settle = (d: Transfer) => { setLog((l) => [...l, { by: d.from, to: d.to, amount: d.amount }]); setSheet(null); tick(1); };
  const explain = (d: Transfer) => { setWhy(d); setSheet("why"); tick(2); };
  const run = [
    () => setSheet("add"),
    () => (debts[0] ? settle(debts[0]) : setSheet("add")),
    () => (debts[0] ? explain(debts[0]) : setSheet("add")),
    () => { setGray(!gray); tick(3); },
  ];
  const top = (title: string): ReactNode => (
    <div className="nb-sheet__top"><h3>{title}</h3><button aria-label={c.close} onClick={() => setSheet(null)}><svg viewBox="0 0 24 24" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg></button></div>
  );

  return (
    <div className="nb">
      <div className="nb-tasks">
        <p>{c.side}</p>
        <ul>
          {c.tasks.map((x, i) => (
            <li key={x}><button data-done={done.includes(i) || undefined} aria-pressed={i === 3 ? gray : undefined} onClick={run[i]}>
              <svg viewBox="0 0 30 30" aria-hidden><circle cx="15" cy="15" r="13" /><path d="m9.500 15.500 4 4 7.500-8.500" /></svg>{x}
            </button></li>
          ))}
        </ul>
      </div>
      <Phone label={c.phone} className={`nb-phone sl-phone ${gray ? "is-gray" : ""}`}>
        <div className="sl-body" inert={sheet !== null}>
          <p className="sl-group">{c.group}</p>
          <div className="sl-bal">
            <p>{c.bal}</p>
            <div className="sx-digits">{kc(Math.abs(bal[0]), language).slice(0, -3).split("").map((d, i) => /\d/.test(d) ? <b key={i}>{d}</b> : <s key={i}>{d}</s>)}<span>Kč</span></div>
            <p>{bal[0] > 0 ? c.plus : bal[0] < 0 ? c.minus : c.zero}</p>
            <div className="sl-faces">{names.map((n, i) => <Face key={n} name={n} i={i} />)}</div>
          </div>
          <h3>{c.list}</h3>
          <ul className="sl-list">
            <AnimatePresence initial={false} mode="popLayout">
              {debts.map((d) => (
                <motion.li key={`${d.from}-${d.to}`} layout={!calm} initial={calm ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={calm ? { opacity: 0 } : { opacity: 0, x: 150, rotate: 9 }} transition={{ duration: 0.4 }}>
                  <button onClick={() => explain(d)}>
                    <Face name={names[d.from]} i={d.from} /><svg viewBox="0 0 24 24" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg><Face name={names[d.to]} i={d.to} />
                    <span>{c.pays(d.from, d.to, names)}<b>{kc(d.amount, language)}</b></span>
                  </button>
                  <button onClick={() => settle(d)}>{c.settle}</button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <p className="sl-note">{debts.length ? c.simple : c.even}</p>
        </div>
        <button className="sl-add" inert={sheet !== null} onClick={() => setSheet("add")}>+ {c.add}</button>
        {sheet === "add" && (
          <form className="nb-sheet sl-sheet" onSubmit={(e) => { e.preventDefault(); if (!cents) return; setLog((l) => [...l, { by, amount: cents }]); setSheet(null); tick(0); }}>
            {top(c.add)}
            <label className="sl-sum">{c.sum}<span><input inputMode="numeric" maxLength={5} value={sum} onChange={(e) => setSum(e.target.value.replace(/\D/g, ""))} />Kč</span></label>
            <p>{c.what}</p>
            <div className="sl-pick">{c.items.map((x, i) => <button type="button" key={x} aria-pressed={item === i} onClick={() => setItem(i)}>{x}</button>)}</div>
            <p>{c.who}</p>
            <div className="sl-pick">{names.map((x, i) => <button type="button" key={x} aria-pressed={by === i} onClick={() => setBy(i)}>{x}</button>)}</div>
            <p className="sl-each">{c.each}<b>{kc(Math.floor(cents / 4), language)}</b></p>
            <button className="sl-save" disabled={!cents}>{c.save}, {kc(cents, language)}</button>
          </form>
        )}
        {sheet === "why" && why && (
          <div className="nb-sheet sl-sheet">
            {top(c.why)}
            <p>{c.whyText}</p>
            <ul className="sl-why">
              {names.map((n, i) => <li key={n} data-in={i === why.from || i === why.to || undefined}><Face name={n} i={i} /><span>{n}<small>{bal[i] > 0 ? c.get : bal[i] < 0 ? c.give : c.nil}</small></span><b>{bal[i] > 0 ? "+" : ""}{kc(bal[i], language)}</b></li>)}
            </ul>
            <button className="sl-save" onClick={() => settle(why)}>{c.settle}, {kc(why.amount, language)}</button>
          </div>
        )}
      </Phone>
    </div>
  );
}

/* ---------------- Fewer transfers ---------------- */
const FIVE = ["Adam", "Bára", "Cyril", "Dana", "Eda"];
// What each person paid, in crowns. Totals divide by five.
const TRIPS = [[1500, 900, 400, 200, 0], [1200, 300, 600, 900, 0], [0, 2000, 500, 750, 1250], [800, 0, 1400, 300, 1000]];
const NET = {
  cs: {
    graph: "Kdo komu posílá peníze", go: "Zjednodušit", back: "Ukázat původní dluhy", other: "Jiný výlet", count: (n: number) => (n > 4 ? "převodů" : "převody"),
    ask: "Klikněte na člověka a uvidíte, proč mu to tak vyšlo.",
    why: (n: string, p: string, s: string, b: number, d: string) => `${n}: zaplaceno ${p}, podíl ${s}. ${b > 0 ? `Má dostat ${d}.` : b < 0 ? `Má poslat ${d}.` : "Vychází to přesně."}`,
  },
  en: {
    graph: "Who sends money to whom", go: "Simplify", back: "Show the original debts", other: "Another trip", count: () => "transfers",
    ask: "Click a person to see how their amount came out.",
    why: (n: string, p: string, s: string, b: number, d: string) => `${n}: paid ${p}, share ${s}. ${b > 0 ? `Gets back ${d}.` : b < 0 ? `Has to send ${d}.` : "Comes out exactly even."}`,
  },
};
const AT = FIVE.map((_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return { x: 300 + Math.cos(a) * 225, y: 300 + Math.sin(a) * 225 }; });
export function Net() {
  const { language } = useLanguage();
  const c = NET[language];
  const [trip, setTrip] = useState(0);
  const [simple, setSimple] = useState(false);
  const [who, setWho] = useState<number | null>(null);
  const paid = TRIPS[trip].map((x) => x * 100);
  const each = paid.reduce((a, b) => a + b) / 5;
  const bal = paid.map((x) => x - each);
  const raw: Transfer[] = [];
  paid.forEach((p, i) => paid.forEach((q, j) => { if (p > q) raw.push({ from: j, to: i, amount: (p - q) / 5 }); }));
  const lines = simple ? simplify(bal) : raw;
  return (
    <div className="nb">
      <div className="nt-side">
        <p className="nt-count" aria-live="polite"><b>{lines.length}</b> {c.count(lines.length)}</p>
        <div className="lv-row">
          <button className="nt-btn is-main" onClick={() => setSimple(!simple)}>{simple ? c.back : c.go}</button>
          <button className="nt-btn" onClick={() => { setTrip((trip + 1) % TRIPS.length); setSimple(false); }}>{c.other}</button>
        </div>
        <p className="nt-why" aria-live="polite">{who === null ? c.ask : c.why(FIVE[who], kc(paid[who], language), kc(each, language), bal[who], kc(Math.abs(bal[who]), language))}</p>
      </div>
      <div className="nt" role="group" aria-label={c.graph}>
        <svg viewBox="0 0 600 600" aria-hidden>
          <defs><marker id="nt-tip" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="18" markerHeight="18" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1 9 5 1 9Z" /></marker></defs>
          <AnimatePresence>
            {lines.map((l) => {
              const [a, b] = [AT[l.from], AT[l.to]];
              const len = Math.hypot(b.x - a.x, b.y - a.y);
              const [ux, uy] = [(b.x - a.x) / len, (b.y - a.y) / len];
              const at = len < 300 ? 0.48 : 0.24;
              const label = kc(l.amount, language);
              const off = who !== null && who !== l.from && who !== l.to;
              return (
                <motion.g key={`${trip}${simple}${l.from}-${l.to}`} initial={{ opacity: 0 }} animate={{ opacity: off ? 0.18 : 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                  <line x1={a.x + ux * 58} y1={a.y + uy * 58} x2={b.x - ux * 64} y2={b.y - uy * 64} strokeWidth={simple ? 5 : 2.5} markerEnd="url(#nt-tip)" />
                  {simple && <g transform={`translate(${a.x + ux * len * at} ${a.y + uy * len * at})`}><rect x={-label.length * 6.6 - 3} y="-15" width={label.length * 13.2 + 6} height="30" /><text y="7">{label}</text></g>}
                </motion.g>
              );
            })}
          </AnimatePresence>
        </svg>
        {FIVE.map((n, i) => (
          <button key={n} aria-pressed={who === i} style={{ left: `${AT[i].x / 6}%`, top: `${AT[i].y / 6}%` }} onClick={() => setWho(who === i ? null : i)}>
            <b>{n}</b><small>{bal[i] > 0 ? "+" : ""}{kc(bal[i], language)}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- A guest becomes a real account ---------------- */
const GUEST = {
  cs: {
    name: "Jméno hosta", def: "Eda", guest: "host", acc: "účet", join: "Přihlásit hosta", crash: "Co když to v\u00a0půlce selže?", again: "Zpátky na hosta",
    rows: [["Nákup", "podíl", 31000], ["Benzín", "podíl", 20000], ["Pizza", "podíl", 15000], ["Lístky", "zaplaceno", 89000], ["Vyrovnání s Bárou", "platba", 24000]] as [string, string, number][],
    say: (m: string, n: string) => ({ guest: `${n} appku nemá. Výdaje za něj píšou ostatní.`, run: "Přepisuju všechny záznamy na účet.", fail: "Čtvrtý záznam se nepovedl přepsat. Tři už jsou na účtu, dva pořád na hostovi.", back: `Databáze proto vrátila všechno zpátky. ${n} je dál host, dluhy sedí a\u00a0může to zkusit znovu.`, done: "Hotovo. Celá historie teď patří účtu." })[m],
  },
  en: {
    name: "Guest's name", def: "Eda", guest: "guest", acc: "account", join: "Sign the guest in", crash: "What if it fails halfway?", again: "Back to a guest",
    rows: [["Groceries", "share", 31000], ["Petrol", "share", 20000], ["Pizza", "share", 15000], ["Tickets", "paid", 89000], ["Settling up with Bára", "payment", 24000]] as [string, string, number][],
    say: (m: string, n: string) => ({ guest: `${n} doesn't have the app. The others log expenses instead.`, run: "Moving every record to the account.", fail: "The fourth record couldn't be moved. Three are on the account, two still on the guest.", back: `So the database put everything back. ${n} is still a guest, the debts add up and they can try again.`, done: "Done. The whole history now belongs to the account." })[m],
  },
};
export function Guest() {
  const { language } = useLanguage();
  const c = GUEST[language];
  const [typed, setTyped] = useState<string | null>(null);
  const [mode, setMode] = useState<"guest" | "run" | "fail" | "back" | "done">("guest");
  const [crash, setCrash] = useState(false);
  const [step, setStep] = useState(0);
  const name = typed?.trim() || c.def;
  const busy = mode === "run" || mode === "fail";

  useEffect(() => {
    if (!busy) return;
    const t = setTimeout(() => {
      if (mode === "fail") { setStep(0); setMode("back"); }
      else if (crash && step === 3) setMode("fail");
      else if (step === 5) setMode("done");
      else setStep(step + 1);
    }, mode === "fail" ? 3600 : 380);
    return () => clearTimeout(t);
  }, [busy, mode, crash, step]);

  const start = (bad: boolean) => { setCrash(bad); setStep(0); setMode("run"); };
  return (
    <div className="nb">
      <div className="gu-side">
        <label>{c.name}<input value={typed ?? c.def} maxLength={14} disabled={mode !== "guest" && mode !== "back"} onChange={(e) => setTyped(e.target.value)} /></label>
        <div className="lv-row">
          {mode === "done" ? <button className="nt-btn is-main" onClick={() => { setStep(0); setMode("guest"); }}>{c.again}</button> : (
            <>
              <button className="nt-btn is-main" disabled={busy} onClick={() => start(false)}>{c.join}</button>
              <button className="nt-btn" disabled={busy} onClick={() => start(true)}>{c.crash}</button>
            </>
          )}
        </div>
      </div>
      <div className="gu">
        <ul>
          {c.rows.map(([what, kind, n], i) => {
            const own = i < step;
            return (
              <li key={what} data-own={own || undefined} data-bad={(mode === "fail" && i === 3) || undefined}>
                <Face name={name} i={4} solid={own} />
                <span>{name}<small>{own ? c.acc : c.guest}</small></span>
                <span>{what}<small>{kind}</small></span>
                <b>{kc(n, language)}</b>
              </li>
            );
          })}
        </ul>
        <p aria-live="polite">{c.say(mode, name)}</p>
      </div>
    </div>
  );
}
