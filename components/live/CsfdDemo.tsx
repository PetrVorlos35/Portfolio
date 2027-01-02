"use client";

/** The ČSFD school project in miniature: three questions, then two films against each other until one is left. */
import { useState } from "react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { nbsp } from "@/lib/nbsp";

/* Films and posters are made up, so the page needs nobody's artwork. */
type Film = { id: string; cs: string; en: string; min: number; pct: number; on: string; who: "kids" | "two"; mood: "fun" | "thrill"; bg: string; fg: string; art: React.ReactNode };
export const FILMS: Film[] = [
  { id: "sub", cs: "Ponorka pro babičku", en: "Grandma's Submarine", min: 84, pct: 86, on: "Netflix", who: "kids", mood: "fun", bg: "#ffb52e", fg: "#1a4fa3", art: <><path d="M0 190h200v110H0z" fill="#1a4fa3" /><rect x="38" y="165" width="124" height="62" rx="31" fill="#e8432e" /><rect x="88" y="135" width="26" height="36" fill="#e8432e" /><circle cx="72" cy="196" r="13" fill="#fff" /><circle cx="106" cy="196" r="13" fill="#fff" /></> },
  { id: "dog", cs: "Pes ředitelem", en: "The Dog Is the Boss", min: 88, pct: 79, on: "Oneplay", who: "kids", mood: "fun", bg: "#7ed0b8", fg: "#123c36", art: <><path d="M50 300c0-70 20-100 50-100s50 30 50 100z" fill="#123c36" /><circle cx="100" cy="170" r="42" fill="#c98a4b" /><path d="M60 145l-16 52 28-8zM140 145l16 52-28-8z" fill="#7a4a20" /><circle cx="86" cy="164" r="5" /><circle cx="114" cy="164" r="5" /><path d="M92 182h16l-8 9z" /><path d="M93 214h14l6 56-13 14-13-14z" fill="#e8432e" /></> },
  { id: "moon", cs: "Kdo schoval Měsíc", en: "Who Hid the Moon", min: 89, pct: 83, on: "Netflix", who: "kids", mood: "thrill", bg: "#1b1f4d", fg: "#ffe27a", art: <><circle cx="100" cy="190" r="58" fill="#ffe27a" /><circle cx="126" cy="174" r="52" fill="#1b1f4d" /><g fill="#fff"><circle cx="40" cy="130" r="3" /><circle cx="160" cy="250" r="3" /><circle cx="165" cy="130" r="4" /></g></> },
  { id: "roof", cs: "Léto na střeše", en: "Summer on the Roof", min: 97, pct: 74, on: "HBO Max", who: "two", mood: "fun", bg: "#ff8a66", fg: "#5c1230", art: <><circle cx="140" cy="150" r="34" fill="#fff3d6" /><path d="M0 300v-70l60-45 60 45v-20h80v90z" fill="#7b2340" /></> },
  { id: "tram", cs: "Půlnoční tramvaj", en: "The Midnight Tram", min: 112, pct: 81, on: "Netflix", who: "two", mood: "thrill", bg: "#2b303c", fg: "#ff7468", art: <><rect x="52" y="130" width="96" height="140" rx="16" fill="#ff5a4d" /><rect x="64" y="146" width="72" height="54" rx="6" fill="#ffe9a8" /><circle cx="72" cy="244" r="9" fill="#fff" /><circle cx="128" cy="244" r="9" fill="#fff" /><path d="M100 130V104" stroke="#fff" strokeWidth="4" /></> },
  { id: "ferry", cs: "Poslední trajekt", en: "The Last Ferry", min: 104, pct: 88, on: "HBO Max", who: "two", mood: "thrill", bg: "#9fb8c8", fg: "#16303f", art: <><path d="M0 230h200v70H0z" fill="#16303f" /><path d="M30 205h140l-20 36H50z" fill="#fff" /><rect x="70" y="180" width="60" height="25" fill="#e8432e" /></> },
  { id: "goose", cs: "Tři svědci a husa", en: "Three Witnesses and a Goose", min: 86, pct: 77, on: "Oneplay", who: "two", mood: "fun", bg: "#f3c9dd", fg: "#6a1b4d", art: <><ellipse cx="96" cy="230" rx="52" ry="34" fill="#fff" /><path d="M128 224c24-20 6-60 14-84" stroke="#fff" strokeWidth="17" fill="none" /><circle cx="143" cy="138" r="13" fill="#fff" /><path d="M152 134l22 6-22 7z" fill="#ff8a1f" /><circle cx="145" cy="135" r="2.5" /><path d="M84 262v24M106 262v24" stroke="#ff8a1f" strokeWidth="5" /></> },
  { id: "ghost", cs: "Bubák má volno", en: "The Bogeyman's Day Off", min: 82, pct: 80, on: "Oneplay", who: "kids", mood: "thrill", bg: "#5b3fb0", fg: "#d8f26e", art: <><path d="M52 290V190c0-64 96-64 96 0v100l-16-14-16 14-16-14-16 14-16-14z" fill="#d8f26e" /><path d="M66 176h30v10a15 15 0 0 1-30 0zM104 176h30v10a15 15 0 0 1-30 0zM94 178h12" fill="#1c1240" stroke="#1c1240" strokeWidth="3" /><path d="M86 222q14 12 28 0" fill="none" stroke="#1c1240" strokeWidth="5" strokeLinecap="round" /></> },
];

/** Breaks a title into poster lines. */
const lines = (title: string) =>
  title.replace(/\u00a0/g, " ").split(" ").reduce<string[]>((l, w) => {
    const last = l.at(-1);
    return last !== undefined && `${last} ${w}`.length <= 12 ? [...l.slice(0, -1), `${last} ${w}`] : [...l, w];
  }, []);

export function Poster({ film, language }: { film: Film; language: Language }) {
  return (
    <svg className="cf-poster" viewBox="0 0 200 300" aria-hidden>
      <rect width="200" height="300" fill={film.bg} />
      {film.art}
      {lines(film[language]).map((x, i) => <text key={i} x="14" y={36 + i * 25} fontSize="25" fontWeight="800" letterSpacing="-0.8" fill={film.fg}>{x}</text>)}
    </svg>
  );
}

const COPY = nbsp({
  cs: {
    ask: [["Kdo se dívá", "S dětmi", "Ve dvou"], ["Na co máte náladu", "Veselé", "Napínavé"], ["Kolik máte času", "Do 90 min", "Je to jedno"]],
    or: "nebo", round: (n: number) => `Tenhle, nebo tenhle? Kolo ${n} ze 3`, tonight: "Dnes večer", runs: (m: number, on: string) => `${m} minut, běží na ${on}.`, again: "Vybrat znovu",
  },
  en: {
    ask: [["Who's watching", "With kids", "Two of us"], ["What mood", "Fun", "Thrilling"], ["How much time", "Up to 90 min", "Any length"]],
    or: "or", round: (n: number) => `This one or this one? Round ${n} of 3`, tonight: "Tonight", runs: (m: number, on: string) => `${m} minutes, on ${on}.`, again: "Choose again",
  },
});

type Duel = { pair: [Film, Film]; queue: Film[]; round: number; winner?: Film };
/** The four best matches; a time limit counts more than anything else. */
function deal([who, mood, time]: number[]): Duel {
  const score = (f: Film) => (time === 0 && f.min <= 90 ? 10 : 0) + (f.who === ["kids", "two"][who] ? 4 : 0) + (f.mood === ["fun", "thrill"][mood] ? 3 : 0) + f.pct / 100;
  const [a, b, ...rest] = [...FILMS].sort((x, y) => score(y) - score(x)).slice(0, 4);
  return { pair: [a, b], queue: rest, round: 1 };
}

export default function CsfdDemo() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [want, setWant] = useState([0, 0, 1]);
  const [duel, setDuel] = useState(() => deal([0, 0, 1]));
  const start = (w: number[]) => { setWant(w); setDuel(deal(w)); };
  const pick = (side: 0 | 1) => setDuel((d) => {
    const winner = d.pair[side];
    if (d.round === 3) return { ...d, winner };
    const [next, ...queue] = d.queue;
    return { pair: side === 0 ? [winner, next] : [next, winner], queue, round: d.round + 1 };
  });
  const won = duel.winner;

  return (
    <div className="cf">
      <div className="cf-ask">
        {c.ask.map(([q, ...opts], i) => (
          <div key={q} role="group" aria-label={q}>
            <b>{q}</b>
            {opts.map((o, v) => <button key={o} className="cf-chip" aria-pressed={want[i] === v} onClick={() => start(want.map((x, k) => (k === i ? v : x)))}>{o}</button>)}
          </div>
        ))}
      </div>
      {won ? (
        <div className="cf-win" role="status">
          <Poster film={won} language={language} />
          <div>
            <p>{c.tonight}</p>
            <h3>{won[language]}</h3>
            <p>{c.runs(won.min, won.on)}</p>
            <button className="lv-btn lv-btn--solid" onClick={() => start(want)}>{c.again}</button>
          </div>
        </div>
      ) : (
        <>
          <div className="cf-duel">
            {duel.pair.map((f, i) => (
              <button key={f.id} className="cf-film" style={{ order: i * 2 }} onClick={() => pick(i as 0 | 1)}>
                <Poster film={f} language={language} />
                <strong>{f[language]} <span>{f.pct} %</span></strong>
                <small>{f.min} min · {f.on}</small>
              </button>
            ))}
            <b className="cf-or">{c.or}</b>
          </div>
          <div className="cf-bar" aria-live="polite">
            <span>{c.round(duel.round)}</span>
            <span aria-hidden>{[1, 2, 3].map((i) => <i key={i} className={i <= duel.round ? "is-on" : ""} />)}</span>
          </div>
        </>
      )}
    </div>
  );
}
