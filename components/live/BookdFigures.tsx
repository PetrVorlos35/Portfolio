"use client";

/** The two live sections of the bookd case study: a barber's day under one thumb, and the page editor. */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { ACCENTS, FONTS, RADIUS, STYLES, shopTheme, type FontKey, type RadiusKey, type StyleKey } from "@/lib/bookd-theme";
import { shopFonts } from "./bookdFonts";
import Phone from "./Phone";
import { useTicker } from "./useTicker";

type Lang = "cs" | "en";
const hm = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

/* ---------------- A day under one thumb ---------------- */
const CUTS = [
  { cs: "Střih", en: "Haircut", min: 45, price: 450 },
  { cs: "Střih a vousy", en: "Haircut and beard", min: 60, price: 650 },
  { cs: "Úprava vousů", en: "Beard trim", min: 30, price: 300 },
];
const QUEUE = [
  { at: 540, s: 0, name: "Ondra Kříž" }, { at: 600, s: 1, name: "Jakub Malý" }, { at: 720, s: 2, name: "Matěj Svoboda" },
  { at: 780, s: 1, name: "Adam Novák" }, { at: 870, s: 0, name: "Filip Dvořák" }, { at: 960, s: 1, name: "David Hájek" },
];
const CHAIR = {
  cs: {
    phone: "Kalendář barbera", today: "Úterý, dnes vyděláš", now: "Teď na křesle", done: "Hotovo", miss: "Nepřišel", next: "Rozvrh", free: (m: number) => `Volno, ${m} min`,
    over: "Konec směny", sum: (a: number, b: number) => `Přišlo ${a}, nepřišlo ${b}.`, again: "Nový den",
    side: "Odbavte barberovi celý den", taps: "Klepnutí", people: "Odbaveno lidí", hand: "Dosah palce", hands: ["Levá ruka", "Pravá ruka", "Skrýt"],
  },
  en: {
    phone: "The barber's calendar", today: "Tuesday, you'll earn", now: "In the chair", done: "Done", miss: "No-show", next: "Schedule", free: (m: number) => `Free, ${m} min`,
    over: "Shift over", sum: (a: number, b: number) => `${a} came, ${b} didn't.`, again: "New day",
    side: "Run the barber's whole day", taps: "Taps", people: "People sorted", hand: "Thumb reach", hands: ["Left hand", "Right hand", "Hide"],
  },
};
export function Chair() {
  const { language } = useLanguage();
  const c = CHAIR[language];
  const calm = useReducedMotion();
  const [log, setLog] = useState<boolean[]>([]); // true = came, false = no-show
  const [hand, setHand] = useState(1);
  const at = log.length;
  const person = QUEUE[at];
  const take = useTicker(QUEUE.reduce((s, b, i) => s + (log[i] === false ? 0 : CUTS[b.s].price), 0));
  const czk = (n: number) => `${Math.round(n).toLocaleString(language)} Kč`;
  const mark = (came: boolean) => setLog((l) => (l.length < QUEUE.length ? [...l, came] : l));
  const end = (i: number) => QUEUE[i].at + CUTS[QUEUE[i].s].min;

  // Customers after the current one, with the free gaps between them.
  const rows: { at: number; name?: string; what?: string; gap?: number }[] = [];
  for (let i = at + 1; i < QUEUE.length; i++) {
    const gap = QUEUE[i].at - end(i - 1);
    if (gap >= 30) rows.push({ at: end(i - 1), gap });
    rows.push({ at: QUEUE[i].at, name: QUEUE[i].name, what: CUTS[QUEUE[i].s][language] });
  }

  return (
    <div className="nb">
      <div className="nb-tasks ch-side">
        <p>{c.side}</p>
        <div className="ch-count" aria-live="polite">
          <p><b>{at}</b> {c.taps}</p>
          <p><b>{at}</b> {c.people}</p>
        </div>
        <p>{c.hand}</p>
        <div className="ch-hands" role="group" aria-label={c.hand}>
          {c.hands.map((x, i) => <button key={x} aria-pressed={hand === i} onClick={() => setHand(i)}>{x}</button>)}
        </div>
      </div>
      <Phone label={c.phone} className="nb-phone ch-phone">
        <div className="bd-head">
          <span>{c.today}</span>
          <strong>{czk(take)}</strong>
          <div className="bd-line ch-line" aria-hidden>
            {QUEUE.map((b, i) => <i key={b.at} data-s={i < at ? (log[i] ? "ok" : "no") : i === at ? "now" : undefined} style={{ left: `${((b.at - 540) / 480) * 100}%`, width: `calc(${(CUTS[b.s].min / 480) * 100}% - 3px)` }} />)}
          </div>
        </div>
        <motion.div key={at} className="ch-card" initial={calm ? false : { x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
          {person ? (
            <>
              <p className="ch-now"><span>{c.now}</span>{hm(person.at)}–{hm(end(at))}</p>
              <h3>{person.name}</h3>
              <p>{CUTS[person.s][language]}, {czk(CUTS[person.s].price)}</p>
              <div className="ch-btns">
                <button onClick={() => mark(true)}>{c.done}</button>
                <button onClick={() => mark(false)}>{c.miss}</button>
              </div>
            </>
          ) : (
            <>
              <h3>{c.over}</h3>
              <p>{c.sum(log.filter(Boolean).length, log.filter((x) => !x).length)}</p>
              <div className="ch-btns"><button onClick={() => setLog([])}>{c.again}</button></div>
            </>
          )}
        </motion.div>
        <div className="ch-list">
          {rows.length > 0 && <h3>{c.next}</h3>}
          <ul>
            {rows.map((r) => (
              <motion.li layout={calm ? false : "position"} key={r.at} data-free={r.gap ? true : undefined}>
                <time>{hm(r.at)}</time>
                <span>{r.name ?? c.free(r.gap!)}{r.what && <small>{r.what}</small>}</span>
              </motion.li>
            ))}
          </ul>
        </div>
        {hand < 2 && <i className={`ch-thumb ${hand === 0 ? "is-left" : ""}`} aria-hidden />}
      </Phone>
    </div>
  );
}

/* ---------------- The page editor ---------------- */
type Shop = { label: string; name: string; tag: string; city: string; style: StyleKey; color?: string; services: [string, string, string][] };
const SHOPS: Record<Lang, Shop[]> = {
  cs: [
    { label: "Barber", name: "Barber Mlýnská", tag: "Střih a vousy bez čekání.", city: "Ústí nad Labem", style: "barber", services: [["Střih", "45 min", "450 Kč"], ["Střih a vousy", "60 min", "650 Kč"], ["Úprava vousů", "30 min", "300 Kč"]] },
    { label: "Nehty", name: "Nehty u Kláry", tag: "Gelové nehty a manikúra.", city: "Olomouc", style: "pastel", color: "#be185d", services: [["Gelové nehty", "90 min", "790 Kč"], ["Manikúra", "45 min", "450 Kč"], ["Pedikúra", "60 min", "590 Kč"]] },
    { label: "Kadeřnictví", name: "Salon Lipová", tag: "Střihy, barvy a melíry.", city: "Brno", style: "klasik", services: [["Dámský střih", "60 min", "690 Kč"], ["Barvení", "2 h", "1 290 Kč"], ["Foukaná", "30 min", "390 Kč"]] },
    { label: "Tetování", name: "Černá Linka", tag: "Tetování na objednávku.", city: "Praha", style: "plakat", color: "#17150f", services: [["Konzultace", "30 min", "zdarma"], ["Malé tetování", "1 h", "1 500 Kč"], ["Půldenní session", "4 h", "5 500 Kč"]] },
    { label: "Masáže", name: "Masáže Zahradní", tag: "Klasické a sportovní masáže.", city: "Plzeň", style: "remeslo", color: "#15803d", services: [["Klasická masáž", "60 min", "890 Kč"], ["Sportovní masáž", "60 min", "990 Kč"], ["Záda a šíje", "30 min", "490 Kč"]] },
  ],
  en: [
    { label: "Barber", name: "Mill Street Barber", tag: "Cuts and beards, no waiting.", city: "Ústí nad Labem", style: "barber", services: [["Haircut", "45 min", "450 Kč"], ["Haircut and beard", "60 min", "650 Kč"], ["Beard trim", "30 min", "300 Kč"]] },
    { label: "Nails", name: "Klára's Nails", tag: "Gel nails and manicure.", city: "Olomouc", style: "pastel", color: "#be185d", services: [["Gel nails", "90 min", "790 Kč"], ["Manicure", "45 min", "450 Kč"], ["Pedicure", "60 min", "590 Kč"]] },
    { label: "Hair salon", name: "Linden Salon", tag: "Cuts, colour and highlights.", city: "Brno", style: "klasik", services: [["Women's cut", "60 min", "690 Kč"], ["Colour", "2 h", "1,290 Kč"], ["Blow-dry", "30 min", "390 Kč"]] },
    { label: "Tattoo", name: "Black Line", tag: "Tattoos by appointment.", city: "Prague", style: "plakat", color: "#17150f", services: [["Consultation", "30 min", "free"], ["Small tattoo", "1 h", "1,500 Kč"], ["Half-day session", "4 h", "5,500 Kč"]] },
    { label: "Massage", name: "Garden Massage", tag: "Classic and sports massage.", city: "Plzeň", style: "remeslo", color: "#15803d", services: [["Classic massage", "60 min", "890 Kč"], ["Sports massage", "60 min", "990 Kč"], ["Back and neck", "30 min", "490 Kč"]] },
  ],
};
const EDIT = {
  cs: {
    shop: "Podnik", style: "Styl", color: "Barva", own: "Vlastní barva", font: "Písmo nadpisů", radius: "Rohy", order: "Pořadí sekcí", tabs: ["Podnik", "Styl", "Barva", "Písmo", "Rohy", "Pořadí"], up: (x: string) => `Posunout výš: ${x}`,
    styles: { mrizka: "Mřížka", barber: "Barber", luxus: "Luxus", remeslo: "Řemeslo", terminal: "Terminál", ciste: "Minimal", pastel: "Pastel", klasik: "Klasik", noc: "Noc", plakat: "Plakát" },
    radii: { ostre: "Ostré", jemne: "Jemné", oble: "Oblé", kulate: "Hodně oblé" },
    sections: { services: "Služby", reviews: "Recenze", hours: "Otevírací doba" },
    phone: (x: string) => `Stránka podniku ${x}`, open: "Otevřeno do 18:00", links: ["Zavolat", "Instagram", "Navigovat"], pick: "Vybrat", picked: "Vybráno", book: "Rezervovat termín",
    review: ["„Objednáno za minutu, hotovo načas.“", "Vymyšlená recenze"], hours: [["Po–Pá", "9:00–18:00"], ["So", "9:00–13:00"], ["Ne", "zavřeno"]],
  },
  en: {
    shop: "Business", style: "Style", color: "Colour", own: "Custom colour", font: "Heading font", radius: "Corners", order: "Section order", tabs: ["Business", "Style", "Colour", "Font", "Corners", "Order"], up: (x: string) => `Move up: ${x}`,
    styles: { mrizka: "Grid", barber: "Barber", luxus: "Luxury", remeslo: "Craft", terminal: "Terminal", ciste: "Minimal", pastel: "Pastel", klasik: "Classic", noc: "Night", plakat: "Poster" },
    radii: { ostre: "Sharp", jemne: "Soft", oble: "Round", kulate: "Very round" },
    sections: { services: "Services", reviews: "Reviews", hours: "Opening hours" },
    phone: (x: string) => `The page of ${x}`, open: "Open until 18:00", links: ["Call", "Instagram", "Directions"], pick: "Choose", picked: "Chosen", book: "Book a time",
    review: ["“Booked in a minute, done on time.”", "Made-up review"], hours: [["Mon–Fri", "9:00–18:00"], ["Sat", "9:00–13:00"], ["Sun", "closed"]],
  },
};
type Section = "services" | "reviews" | "hours";

export function Styles() {
  const { language } = useLanguage();
  const c = EDIT[language];
  const calm = useReducedMotion();
  const [biz, setBiz] = useState(0);
  const shop = SHOPS[language][biz];
  const [style, setStyle] = useState<StyleKey>("barber");
  const [color, setColor] = useState<string>(STYLES.barber.accent);
  const [font, setFont] = useState<FontKey>(STYLES.barber.font);
  const [radius, setRadius] = useState<RadiusKey>(STYLES.barber.radius);
  const [order, setOrder] = useState<Section[]>(["services", "reviews", "hours"]);
  const [chosen, setChosen] = useState<number | null>(null);
  // Phones show one row of controls at a time.
  const [tab, setTab] = useState(0);
  const page = useRef<HTMLDivElement>(null);
  const t = shopTheme(style, color, font, radius);

  // A preset brings its own colour, font and corners, as in the app.
  const dress = (s: StyleKey, hex?: string) => {
    setStyle(s);
    setColor(hex ?? STYLES[s].accent);
    setFont(STYLES[s].font);
    setRadius(STYLES[s].radius);
  };
  useEffect(() => { page.current?.scrollTo({ top: 0 }); }, [biz]);
  const raise = (i: number) => {
    setOrder((o) => o.map((x, k) => (k === i - 1 ? o[i] : k === i ? o[i - 1] : x)));
    const el = page.current?.querySelector<HTMLElement>(".sx-sections");
    if (el) page.current!.scrollTo({ top: el.offsetTop - (t.hero === "pruh" ? 44 : 0), behavior: calm ? "auto" : "smooth" });
  };
  const spring = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 320, damping: 32 };
  const colors = ACCENTS.includes(color) ? ACCENTS : [color, ...ACCENTS];

  return (
    <div className={`ed ${shopFonts}`}>
      <div className="ed-panel">
        <div className="ed-tabs">
          {c.tabs.map((x, i) => <button key={x} aria-pressed={tab === i} onClick={() => setTab(i)}>{x}</button>)}
        </div>
        <div className="ed-row" data-open={tab === 0 || undefined} role="group" aria-label={c.shop}>
          <p>{c.shop}</p>
          <div className="ed-big">
            {SHOPS[language].map((x, i) => <button key={x.label} aria-pressed={biz === i} onClick={() => { setBiz(i); setChosen(null); dress(x.style, x.color); }}>{x.label}</button>)}
          </div>
        </div>
        <div className="ed-row" data-open={tab === 1 || undefined} role="group" aria-label={c.style}>
          <p>{c.style}</p>
          <div>{(Object.keys(STYLES) as StyleKey[]).map((k) => <button key={k} aria-pressed={style === k} onClick={() => dress(k)}>{c.styles[k]}</button>)}</div>
        </div>
        <div className="ed-row" data-open={tab === 2 || undefined} role="group" aria-label={c.color}>
          <p>{c.color}</p>
          <div className="ed-colors">
            {colors.map((x) => <button key={x} aria-label={x} aria-pressed={x === color} style={{ backgroundColor: x }} onClick={() => setColor(x)} />)}
            <label title={c.own}><input type="color" aria-label={c.own} value={color} onChange={(e) => setColor(e.target.value)} /><svg viewBox="0 0 24 24" aria-hidden><path d="M12 6v12M6 12h12" /></svg></label>
          </div>
        </div>
        <div className="ed-row" data-open={tab === 3 || undefined} role="group" aria-label={c.font}>
          <p>{c.font}</p>
          <div className="ed-fonts">
            {(Object.keys(FONTS) as FontKey[]).map((k) => <button key={k} aria-label={FONTS[k].family.slice(11, -1).replace("-", " ")} aria-pressed={font === k} style={{ fontFamily: FONTS[k].family, fontWeight: FONTS[k].weight }} onClick={() => setFont(k)}>Ag</button>)}
          </div>
        </div>
        <div className="ed-row" data-open={tab === 4 || undefined} role="group" aria-label={c.radius}>
          <p>{c.radius}</p>
          <div>
            {(Object.keys(RADIUS) as RadiusKey[]).map((k) => (
              <button key={k} aria-pressed={radius === k} onClick={() => setRadius(k)}><i style={{ borderTopLeftRadius: RADIUS[k] / 2 }} />{c.radii[k]}</button>
            ))}
          </div>
        </div>
        <div className="ed-row" data-open={tab === 5 || undefined}>
          <p>{c.order}</p>
          <ol>
            {order.map((id, i) => (
              <motion.li layout transition={spring} key={id}>
                {c.sections[id]}
                {i > 0 && <button aria-label={c.up(c.sections[id])} onClick={() => raise(i)}><svg viewBox="0 0 24 24" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>

      <Phone label={c.phone(shop.name)} className="ed-phone" style={t.vars as CSSProperties}>
        <div className="sx" ref={page} onScroll={(e) => e.currentTarget.toggleAttribute("data-moved", e.currentTarget.scrollTop > 60)} data-hero={t.hero} data-center={t.center || undefined} data-separate={t.separate || undefined}>
          <header>
            <span className="sx-mono">{shop.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase()}</span>
            <h3>{shop.name}</h3>
            <p>{shop.tag}</p>
            <div className="sx-chips"><span><i />{c.open}</span><span>{shop.city}</span></div>
            <div className="sx-links">{c.links.map((x) => <span key={x}>{x}</span>)}</div>
          </header>
          <div className="sx-sections">
            {order.map((id) => (
              <motion.section layout="position" transition={spring} key={id}>
                <h4>{c.sections[id]}</h4>
                {id === "services" && (
                  <ul>
                    {shop.services.map(([name, dur, price], i) => (
                      <li key={name}>
                        <span><b>{name}</b><small>{dur}</small></span>
                        <b>{price}</b>
                        <button aria-pressed={chosen === i} aria-label={`${c.pick}: ${name}`} onClick={() => setChosen(chosen === i ? null : i)}>{chosen === i ? c.picked : c.pick}</button>
                      </li>
                    ))}
                  </ul>
                )}
                {id === "reviews" && <blockquote>{c.review[0]}<small>{c.review[1]}</small></blockquote>}
                {id === "hours" && <dl>{c.hours.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
              </motion.section>
            ))}
          </div>
        </div>
        <span className="sx-book">{c.book}</span>
      </Phone>
    </div>
  );
}
