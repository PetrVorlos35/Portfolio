"use client";

/** Small working models used inside the case studies. Each one shows a single decision. */
import { useState } from "react";
import { Chair, Styles } from "./BookdFigures";
import { Money, Notebook } from "./JourneoFigures";
import { Hike, Mail, Minute, Sync } from "./OutlayFigures";
import { Credit, Guest, Net, Slip } from "./SpliteeFigures";
import { useLanguage } from "@/context/LanguageContext";

/* ---------------- Journeo: two people save the same trip ---------------- */
const CONFLICT = {
  cs: {
    who: ["Jana", "Tomáš"], start: "18:00 večeře", save: "Uložit", server: "Na serveru", v: "verze",
    ok: "Uloženo.", bad: "Výlet mezitím upravil někdo jiný. Načetli jsme jeho verzi, svou úpravu prosím zopakujte.",
    help: "Přepište večeři u obou a uložte nejdřív jednoho, pak druhého.", field: "Program dne",
  },
  en: {
    who: ["Jana", "Tomáš"], start: "18:00 dinner", save: "Save", server: "On the server", v: "version",
    ok: "Saved.", bad: "Someone else edited this trip in the meantime. We loaded their version, please make your change again.",
    help: "Change the dinner for both, then save one and after that the other.", field: "Day plan",
  },
};
function Conflict() {
  const { language } = useLanguage();
  const c = CONFLICT[language];
  const [server, setServer] = useState({ v: 7, text: c.start });
  const [ed, setEd] = useState([{ v: 7, text: c.start, msg: "" }, { v: 7, text: c.start, msg: "" }]);
  const patch = (i: number, p: Partial<(typeof ed)[number]>) => setEd((l) => l.map((x, k) => (k === i ? { ...x, ...p } : x)));
  const save = (i: number) => {
    if (ed[i].v !== server.v) return patch(i, { ...server, msg: "bad" });
    const next = { v: server.v + 1, text: ed[i].text };
    setServer(next);
    patch(i, { ...next, msg: "ok" });
  };
  return (
    <div className="fg fg-conflict">
      {ed.map((e, i) => (
        <form key={i} className="fg-card" onSubmit={(x) => { x.preventDefault(); save(i); }}>
          <h3>{c.who[i]} <small>{c.v} {e.v}</small></h3>
          <input value={e.text} maxLength={30} aria-label={`${c.field}, ${c.who[i]}`} onChange={(x) => patch(i, { text: x.target.value, msg: "" })} />
          <button className="lv-btn lv-btn--solid">{c.save}</button>
          <p aria-live="polite" className={e.msg === "bad" ? "is-bad" : ""}>{e.msg === "bad" ? c.bad : e.msg === "ok" ? c.ok : ""}</p>
        </form>
      ))}
      <div className="fg-server">
        <h3>{c.server} <small>{c.v} {server.v}</small></h3>
        <p>{server.text}</p>
      </div>
      <p className="fg-help">{c.help}</p>
    </div>
  );
}

/* ---------------- bookd: two taps on one slot ---------------- */
const RACE = {
  cs: { go: "Kliknout oběma naráz", again: "Zkusit znovu", who: ["Ondra", "Filip"], want: "Chce úterý 14:00", yes: "Má termín v 14:00.", no: "Čas mezitím někdo obsadil. Volno je ve 14:45.", db: "Databáze", first: (n: string) => `${n} byl o pár milisekund rychlejší. Druhý zápis databáze odmítla.`, idle: "Čeká na zápis." },
  en: { go: "Tap for both at once", again: "Try again", who: ["Ondra", "Filip"], want: "Wants Tuesday 14:00", yes: "Booked for 14:00.", no: "Someone took that time meanwhile. 14:45 is free.", db: "Database", first: (n: string) => `${n} was a few milliseconds faster. The database refused the second insert.`, idle: "Waiting for a write." },
};
function Race() {
  const { language } = useLanguage();
  const c = RACE[language];
  const [win, setWin] = useState<number | null>(null);
  return (
    <div className="fg fg-race">
      {c.who.map((n, i) => (
        <div key={n} className={`fg-card ${win === null ? "" : win === i ? "is-win" : "is-lost"}`}>
          <h3>{n}</h3>
          <p>{win === null ? c.want : win === i ? c.yes : c.no}</p>
        </div>
      ))}
      <div className="fg-server">
        <h3>{c.db}</h3>
        <p aria-live="polite">{win === null ? c.idle : c.first(c.who[win])}</p>
      </div>
      <button className="lv-btn lv-btn--solid" onClick={() => setWin(win === null ? Math.round(Math.random()) : null)}>{win === null ? c.go : c.again}</button>
    </div>
  );
}

/* ---------------- bookd: any colour, readable text ---------------- */
const CONTRAST = {
  cs: { pick: "Vyberte barvu podniku", raw: "Jak ji vybral majitel", fixed: "Jak ji použije bookd", btn: "Rezervovat", same: "Tahle barva je čitelná sama, bookd ji nechá být.", moved: "bookd ji ztmavil, jen co bylo nutné." },
  en: { pick: "Pick a shop colour", raw: "As the owner picked it", fixed: "As bookd uses it", btn: "Book", same: "This one is readable as is, so bookd leaves it alone.", moved: "bookd darkened it only as much as it had to." },
};
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h: string) => {
  const [r, g, b] = rgb(h).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const onWhite = (h: string) => 1.05 / (lum(h) + 0.05);
/** Same walk as in bookd: 4 % steps towards black until white text passes AA. */
function readable(h: string) {
  for (let t = 0; t < 1; t += 0.04) {
    const x = `#${rgb(h).map((v) => Math.round(v * (1 - t)).toString(16).padStart(2, "0")).join("")}`;
    if (onWhite(x) >= 4.5) return x;
  }
  return "#000000";
}
function Contrast() {
  const { language } = useLanguage();
  const c = CONTRAST[language];
  const [hex, setHex] = useState("#f2c200");
  const good = readable(hex);
  const ratio = (h: string) => `${(Math.floor(onWhite(h) * 10) / 10).toLocaleString(language)} : 1`;
  return (
    <div className="fg fg-contrast">
      <div className="fg-pick">
        <label><input type="color" value={hex} onChange={(e) => setHex(e.target.value)} /> {c.pick}</label>
        {["#f2c200", "#ff8fb3", "#5fd38d", "#59b8ff", "#8a1c3b"].map((x) => (
          <button key={x} aria-label={x} aria-pressed={x === hex} style={{ background: x }} onClick={() => setHex(x)} />
        ))}
      </div>
      {[[hex, c.raw], [good, c.fixed]].map(([h, label]) => (
        <div key={label} className="fg-swatch">
          <span style={{ background: h }}>{c.btn}</span>
          <p>{label}</p>
          <code>{h} {ratio(h)}</code>
        </div>
      ))}
      <p className="fg-help" aria-live="polite">{good === hex ? c.same : c.moved}</p>
    </div>
  );
}

/* ---------------- bookd: the logo is a schedule ---------------- */
const LOGO = {
  cs: { alt: "Logo bookd", full: "obsazeno", free: "volno", help: "Klikněte na kterékoli o uprostřed." },
  en: { alt: "bookd logo", full: "booked", free: "free", help: "Tap either of the middle o's." },
};
function Logo() {
  const { language } = useLanguage();
  const c = LOGO[language];
  const [on, setOn] = useState([true, false]);
  return (
    <div className="fg fg-logo">
      <svg viewBox="-2 -2 323 104" role="group" aria-label={c.alt}>
        <path d="M8 8V92M215 8V92M242 48L215 75M226 66L243 92M311 8V92" />
        <circle cx="30" cy="70" r="22" />
        <circle cx="289" cy="70" r="22" />
        {on.map((x, i) => {
          const flip = () => setOn(on.map((v, k) => (k === i ? !v : v)));
          return (
            <g
              key={i}
              className={x ? "is-full" : ""}
              role="button"
              tabIndex={0}
              aria-pressed={x}
              aria-label={x ? c.full : c.free}
              onClick={flip}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                flip();
              }}
            >
              <circle cx={98 + i * 68} cy="70" r="29.5" />
              <circle cx={98 + i * 68} cy="70" r="14" />
            </g>
          );
        })}
      </svg>
      <p aria-live="polite">{on.map((x) => (x ? c.full : c.free)).join(", ")}</p>
      <p className="fg-help">{c.help}</p>
    </div>
  );
}

/* ---------------- Splitee: cents that don't divide ---------------- */
const CENTS = {
  cs: { sum: "Částka", ppl: "Lidí", less: "O jednoho méně", more: "O jednoho víc", rest: (n: number) => (n ? `Zbývá ${n} hal. Dostanou je první v pořadí.` : "Vychází to přesně."), total: "Součet" },
  en: { sum: "Amount", ppl: "People", less: "One fewer", more: "One more", rest: (n: number) => (n ? `${n} h left over. The first in order take them.` : "It divides exactly."), total: "Total" },
};
function Cents() {
  const { language } = useLanguage();
  const c = CENTS[language];
  const [raw, setRaw] = useState("100");
  const [n, setN] = useState(3);
  const total = Math.min(99999999, Math.max(0, Math.round((Number(raw.replace(/\s/g, "").replace(",", ".")) || 0) * 100)));
  const base = Math.floor(total / n);
  const rest = total - base * n;
  const f = (v: number) => (v / 100).toLocaleString(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <div className="fg fg-cents">
      <div className="fg-pick">
        <label>{c.sum} <input inputMode="decimal" value={raw} maxLength={9} onChange={(e) => setRaw(e.target.value)} /> Kč</label>
        <span className="fg-step">
          <button aria-label={c.less} disabled={n <= 2} onClick={() => setN(n - 1)}><svg viewBox="0 0 16 16"><path d="M3 8h10" /></svg></button>
          <b>{n}</b> {c.ppl.toLowerCase()}
          <button aria-label={c.more} disabled={n >= 7} onClick={() => setN(n + 1)}><svg viewBox="0 0 16 16"><path d="M3 8h10M8 3v10" /></svg></button>
        </span>
      </div>
      <ol>
        {Array.from({ length: n }, (_, i) => (
          <li key={i} className={i < rest ? "is-plus" : ""}>{f(base + (i < rest ? 1 : 0))}</li>
        ))}
      </ol>
      <p className="fg-help" aria-live="polite">{c.rest(rest)} {c.total}: {f(total)} Kč.</p>
    </div>
  );
}

/* ---------------- Outlay: every cycle as a month ---------------- */
const CYCLES = {
  cs: { price: "Cena", labels: ["týdně", "měsíčně", "čtvrtletně", "ročně"], group: "Jak často se platí", month: "za měsíc", year: "za rok" },
  en: { price: "Price", labels: ["weekly", "monthly", "quarterly", "yearly"], group: "How often it's charged", month: "a month", year: "a year" },
};
const PER_YEAR = [52, 12, 4, 1];
function Cycles() {
  const { language } = useLanguage();
  const c = CYCLES[language];
  const [raw, setRaw] = useState("1190");
  const [i, setI] = useState(3);
  const price = Math.min(1e6, Math.max(0, Number(raw.replace(/\s/g, "").replace(",", ".")) || 0));
  const f = (v: number) => v.toLocaleString(language, { maximumFractionDigits: 0 });
  return (
    <div className="fg fg-cycles">
      <div className="fg-pick">
        <label>{c.price} <input inputMode="decimal" value={raw} maxLength={7} onChange={(e) => setRaw(e.target.value)} /> Kč</label>
        <span className="fg-seg" role="group" aria-label={c.group}>
          {c.labels.map((x, k) => <button key={x} aria-pressed={k === i} onClick={() => setI(k)}>{x}</button>)}
        </span>
      </div>
      <p className="fg-big" aria-live="polite"><b>{f((price * PER_YEAR[i]) / 12)} Kč</b> {c.month}</p>
      <p className="fg-big fg-big--s"><b>{f(price * PER_YEAR[i])} Kč</b> {c.year}</p>
    </div>
  );
}

export const FIGURES = { conflict: Conflict, race: Race, contrast: Contrast, logo: Logo, cents: Cents, cycles: Cycles, notebook: Notebook, money: Money, chair: Chair, styles: Styles, credit: Credit, slip: Slip, net: Net, guest: Guest, minute: Minute, mail: Mail, hike: Hike, sync: Sync };
