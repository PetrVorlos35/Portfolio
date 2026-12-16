"use client";

/** The live sections of the Outlay case study: the countdown on a phone, reminders, price rises, shared data. */
import { useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import Phone from "./Phone";
import { useTicker } from "./useTicker";

const kc = (n: number, lang: string) => `${Math.round(n).toLocaleString(lang)} Kč`;
const Tile = ({ name, color }: { name: string; color: string }) => <i className="ou-tile" style={{ background: color }} aria-hidden>{name[0]}</i>;

/* ---------------- The app on a phone ---------------- */
// Days are counted from a fixed Monday, so the server and the browser agree.
const DAY = 86_400_000;
const START = Date.UTC(2027, 2, 1);
const addMonths = (day: number, n: number) => {
  const d = new Date(START + day * DAY);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate();
  return Math.round((Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, Math.min(d.getUTCDate(), last)) - START) / DAY);
};
type Sub = { id: number; price: number; every: number; next: number; off?: boolean };
const COLORS = ["#9ad1ff", "#7ee2a8", "#ffd166", "#e4dccb", "#ff9f80", "#d9b8ff", "#b9e36b", "#ffb3d1"];
const FIRST: Sub[] = [{ id: 0, price: 79, every: 1, next: 1 }, { id: 1, price: 169, every: 1, next: 5 }, { id: 2, price: 239, every: 1, next: 9 }, { id: 3, price: 1170, every: 3, next: 17 }];
const MORE: Sub[] = [{ id: 4, price: 890, every: 1, next: 7 }, { id: 5, price: 348, every: 12, next: 12 }, { id: 6, price: 129, every: 1, next: 3 }, { id: 7, price: 249, every: 1, next: 20 }];
const MINUTE = {
  cs: {
    phone: "Outlay v telefonu", names: ["Cloud", "Hudba", "Filmy a seriály", "Pojištění", "Posilovna", "Doména", "Noviny", "Hry"],
    total: "Měsíčně zaplatíš", next: "Nejbližší platby", add: "Přidat předplatné", pick: "Co si platíš?", none: "Všechno už máš přidané.", close: "Zavřít",
    cycle: { 1: "měsíčně", 3: "čtvrtletně", 12: "ročně" } as Record<number, string>,
    left: (n: number) => (n < 0 ? "po termínu" : n === 0 ? "platí se dnes" : n === 1 ? "zítra" : n < 5 ? `za ${n} dny` : `za ${n} dní`),
    paid: "Zaplaceno", off: "pozastaveno", pause: "Pozastavit", resume: "Obnovit", on: "Další platba",
    added: (n: string, s: number) => `${n}: přidáno za ${s} s`, moved: (n: string, d: string) => `${n}: další platba ${d}`,
    side: "Zkuste si to", tasks: ["Přidejte předplatné", "Přeskočte na další den", "Odklikněte platbu", "Pozastavte, co nepoužíváte"],
  },
  en: {
    phone: "Outlay on a phone", names: ["Cloud", "Music", "Films and series", "Insurance", "Gym", "Domain", "Newspaper", "Games"],
    total: "You pay monthly", next: "Next payments", add: "Add subscription", pick: "What do you pay for?", none: "You've added everything.", close: "Close",
    cycle: { 1: "monthly", 3: "quarterly", 12: "yearly" } as Record<number, string>,
    left: (n: number) => (n < 0 ? "overdue" : n === 0 ? "due today" : n === 1 ? "tomorrow" : `in ${n} days`),
    paid: "Paid", off: "paused", pause: "Pause", resume: "Resume", on: "Next payment",
    added: (n: string, s: number) => `${n}: added in ${s} s`, moved: (n: string, d: string) => `${n}: next payment ${d}`,
    side: "Try it", tasks: ["Add a subscription", "Skip to the next day", "Tick off a payment", "Pause what you don't use"],
  },
};

export function Minute() {
  const { language } = useLanguage();
  const c = MINUTE[language];
  const calm = useReducedMotion();
  const [subs, setSubs] = useState(FIRST);
  const [day, setDay] = useState(0);
  const [sheet, setSheet] = useState<"add" | number | null>(null);
  const [note, setNote] = useState("");
  const [done, setDone] = useState<number[]>([]);
  const opened = useRef(0);

  const live = subs.filter((s) => !s.off);
  const shown = useTicker(live.reduce((n, s) => n + s.price / s.every, 0));
  const list = [...subs].sort((a, b) => Number(!!a.off) - Number(!!b.off) || a.next - b.next);
  const date = (d: number) => new Date(START + d * DAY).toLocaleDateString(language, { day: "numeric", month: "long", timeZone: "UTC" });
  const tick = (i: number) => setDone((d) => (d.includes(i) ? d : [...d, i]));
  const patch = (id: number, p: Partial<Sub>) => setSubs((l) => l.map((s) => (s.id === id ? { ...s, ...p } : s)));
  const openAdd = () => { opened.current = performance.now(); setSheet("add"); };
  const add = (s: Sub) => {
    setSubs((l) => [...l, { ...s, next: day + s.next }]);
    setNote(c.added(c.names[s.id], Math.max(1, Math.round((performance.now() - opened.current) / 1000))));
    setSheet(null);
    tick(0);
  };
  const skip = (to = day + 1) => { setDay(to); setNote(""); };
  const pay = (s: Sub) => { const next = addMonths(s.next, s.every); patch(s.id, { next }); setNote(c.moved(c.names[s.id], date(next))); tick(2); };
  const due = list.find((s) => !s.off && s.next <= day);
  const run = [
    openAdd,
    () => { setSheet(null); skip(); tick(1); },
    () => { setSheet(null); if (due) pay(due); else if (live.length) skip(Math.min(...live.map((s) => s.next))); },
    () => setSheet((list.filter((s) => !s.off).at(-1) ?? list[0]).id),
  ];
  const open = subs.find((s) => s.id === sheet);
  const left = MORE.filter((m) => !subs.some((s) => s.id === m.id));
  const top = (title: string) => (
    <div className="nb-sheet__top"><h3>{title}</h3><button aria-label={c.close} onClick={() => setSheet(null)}><svg viewBox="0 0 24 24" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg></button></div>
  );

  return (
    <div className="nb">
      <div className="nb-tasks">
        <p>{c.side}</p>
        <ul>
          {c.tasks.map((x, i) => (
            <li key={x}><button data-done={done.includes(i) || undefined} onClick={run[i]}>
              <svg viewBox="0 0 30 30" aria-hidden><circle cx="15" cy="15" r="13" /><path d="m9.500 15.500 4 4 7.500-8.500" /></svg>{x}
            </button></li>
          ))}
        </ul>
      </div>
      <Phone label={c.phone} className="nb-phone ou-phone">
        <div className="ou-body" inert={sheet !== null}>
          <p className="ou-day">{date(day)}</p>
          <p className="ou-total">{c.total}<b>{kc(shown, language)}</b></p>
          <p className="ou-note" aria-live="polite">{note || c.next}</p>
          <ul>
            {list.map((s) => {
              const n = s.next - day;
              return (
                <motion.li key={s.id} layout={calm ? false : "position"} transition={{ duration: 0.35 }} data-off={s.off || undefined}>
                  <button onClick={() => setSheet(s.id)}>
                    <Tile name={c.names[s.id]} color={COLORS[s.id]} />
                    <span>{c.names[s.id]}<small data-near={(!s.off && n <= 3) || undefined}>{s.off ? c.off : c.left(n)}</small></span>
                    {(s.off || n > 0) && <b>{kc(s.price, language)}</b>}
                  </button>
                  {!s.off && n <= 0 && <button className="ou-paid" onClick={() => pay(s)}>{c.paid}</button>}
                </motion.li>
              );
            })}
          </ul>
        </div>
        <button className="ou-add" inert={sheet !== null} onClick={openAdd}>+ {c.add}</button>
        {sheet === "add" && (
          <div className="nb-sheet ou-sheet">
            {top(c.pick)}
            <ul>
              {left.map((s) => <li key={s.id}><button onClick={() => add(s)}><Tile name={c.names[s.id]} color={COLORS[s.id]} /><span>{c.names[s.id]}<small>{c.cycle[s.every]}</small></span><b>{kc(s.price, language)}</b></button></li>)}
            </ul>
            {!left.length && <p>{c.none}</p>}
          </div>
        )}
        {open && (
          <div className="nb-sheet ou-sheet">
            {top(c.names[open.id])}
            <p className="ou-price"><b>{kc(open.price, language)}</b> {c.cycle[open.every]}</p>
            <p>{open.off ? c.off : `${c.on}: ${date(open.next)}`}</p>
            <button className="ou-save" onClick={() => { patch(open.id, { off: !open.off }); if (!open.off) tick(3); setNote(""); setSheet(null); }}>{open.off ? c.resume : c.pause}</button>
          </div>
        )}
      </Phone>
    </div>
  );
}

/* ---------------- One e-mail before the payment ---------------- */
// Two weeks of March 2027, Monday first. Both payments fall on the 19th.
const FROM = 8;
const PAY = 19;
const LEADS = [1, 3, 7];
const ITEMS = [{ id: 1, price: 169 }, { id: 0, price: 79 }];
const MAIL = {
  cs: {
    ask: "Kdy chcete dostat připomínku?", leads: ["1 den předem", "3 dny předem", "Týden předem"], days: ["po", "út", "st", "čt", "pá", "so", "ne"], pay: "platba",
    date: (d: number) => `${d}. března`, subj: "Brzy se zaplatí 2 předplatná", text: "Ještě je můžete zrušit nebo pozastavit.", cal: (d: number) => `E-mail přijde ${d}. března, platba je ${PAY}. března.`,
  },
  en: {
    ask: "When do you want the reminder?", leads: ["1 day before", "3 days before", "A week before"], days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], pay: "payment",
    date: (d: number) => `${d} March`, subj: "2 subscriptions renew soon", text: "There's still time to cancel or pause them.", cal: (d: number) => `The e-mail arrives on ${d} March, the payment is on ${PAY} March.`,
  },
};
export function Mail() {
  const { language } = useLanguage();
  const c = MAIL[language];
  const [lead, setLead] = useState(3);
  const day = PAY - lead;
  return (
    <div className="nb">
      <div className="nt-side ml-side">
        <p id="ml-ask">{c.ask}</p>
        <div className="lv-row" role="group" aria-labelledby="ml-ask">
          {LEADS.map((n, i) => <button key={n} className="nt-btn" aria-pressed={lead === n} onClick={() => setLead(n)}>{c.leads[i]}</button>)}
        </div>
      </div>
      <div className="ml">
        <p className="ml-sr" aria-live="polite">{c.cal(day)}</p>
        <div className="ml-cal" aria-hidden>
          {c.days.map((d) => <small key={d}>{d}</small>)}
          <div className="ml-grid">
            {Array.from({ length: 14 }, (_, i) => {
              const d = FROM + i;
              return <span key={d} data-wait={(d > day && d < PAY) || undefined} data-pay={d === PAY || undefined}>{d === day ? <svg className="ml-env" viewBox="0 0 48 34"><rect x="1.500" y="1.500" width="45" height="31" rx="4" /><path d="m3 5 21 15L45 5" /></svg> : d}{d === PAY && <small>{c.pay}</small>}</span>;
            })}
          </div>
        </div>
        <div className="ml-mail">
          <header><i aria-hidden /><b>Outlay</b><time>{c.date(day)}</time></header>
          <h3>{c.subj}</h3>
          <p>{c.text}</p>
          <ul>{ITEMS.map((x) => <li key={x.id}><Tile name={MINUTE[language].names[x.id]} color={COLORS[x.id]} /><span>{MINUTE[language].names[x.id]}<small>{kc(x.price, language)}</small></span><time>{c.date(PAY)}</time></li>)}</ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- A quiet price rise ---------------- */
const WAS = 169;
const REST = 737;
const HIKE = {
  cs: { name: "Hudba", drag: "Nová cena za měsíc", was: "předtím", now: "teď", sum: "Součet všech předplatných", sumSay: "Tady se zdražení snadno přehlédne.", diff: "Co ukáže Outlay", month: "měsíčně", year: "za rok", same: "Cena je stejná, není na co upozornit." },
  en: { name: "Music", drag: "New monthly price", was: "before", now: "now", sum: "Total of all subscriptions", sumSay: "A price rise is easy to miss here.", diff: "What Outlay shows", month: "a month", year: "a year", same: "The price is the same, nothing to flag." },
};
export function Hike() {
  const { language } = useLanguage();
  const c = HIKE[language];
  const [price, setPrice] = useState(199);
  const up = price - WAS;
  return (
    <div className="nb">
      <div className="nt-side hk-side">
        <label>{c.drag}<input type="range" min={WAS} max={329} step={10} value={price} aria-valuetext={kc(price, language)} onChange={(e) => setPrice(Number(e.target.value))} /></label>
        <dl>
          <div><dt>{c.sum}</dt><dd>{kc(REST + price, language)}</dd><dd>{c.sumSay}</dd></div>
          <div aria-live="polite"><dt>{c.diff}</dt>{up ? <><dd>+{kc(up, language)} {c.month}</dd><dd>+{kc(up * 12, language)} {c.year}</dd></> : <dd className="is-text">{c.same}</dd>}</div>
        </dl>
      </div>
      <div className="hk" aria-hidden style={{ "--up": up / 160 } as CSSProperties}>
        <div className="hk-tag is-old" data-cut={up > 0 || undefined}><span>{c.name}, {c.was}</span><b>{WAS}<small>Kč</small></b></div>
        <div className="hk-tag" data-flat={!up || undefined}><span>{c.name}, {c.now}</span><b>{price}<small>Kč</small></b></div>
      </div>
    </div>
  );
}

/* ---------------- Two devices, one set of data ---------------- */
const SYNC = {
  cs: { who: ["Počítač", "Telefon"], names: ["Hudba", "Filmy", "Cloud", "Posilovna"], sum: "měsíčně", hint: "Vypněte něco na jednom zařízení a sledujte druhé." },
  en: { who: ["Computer", "Phone"], names: ["Music", "Films", "Cloud", "Gym"], sum: "a month", hint: "Switch something off on one device and watch the other." },
};
const PRICES = [169, 239, 79, 890];
export function Sync() {
  const { language } = useLanguage();
  const c = SYNC[language];
  const [on, setOn] = useState([true, true, true, false]);
  const [hit, setHit] = useState<{ side: number; row: number; n: number } | null>(null);
  const sum = kc(PRICES.reduce((s, p, i) => s + (on[i] ? p : 0), 0), language);
  return (
    <div className="nb">
      <div className="sy">
        <div className="sy-pair">
          {c.who.map((w, side) => (
            <section key={w} className={side ? "is-phone" : "is-desk"} aria-label={w}>
              <header><h3>{w}</h3><p><b>{sum}</b> {c.sum}</p></header>
              <ul>
                {c.names.map((n, i) => (
                  <li key={n}>
                    {hit && hit.side !== side && hit.row === i && <i key={hit.n} className="sy-flash" aria-hidden />}
                    <button role="switch" aria-checked={on[i]} onClick={() => { setOn((o) => o.map((v, k) => (k === i ? !v : v))); setHit({ side, row: i, n: (hit?.n ?? 0) + 1 }); }}>
                      <span>{n}<small>{kc(PRICES[i], language)}</small></span><i aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p>{c.hint}</p>
      </div>
    </div>
  );
}
