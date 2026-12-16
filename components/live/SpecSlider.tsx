"use client";

/** One card, two layers: the drawing on the left of the handle, the running component on the right. */
import { useState, type CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";

const COPY = {
  cs: { handle: "Kolik je vidět z návrhu", title: "Víkend v Krakově", when: "pá 15. až ne 17. ledna", go: "Jedu taky", going: "Jedete", who: "Jede 5 lidí", who6: "Jede 6 lidí", pic: "Obrázek", a: "návrh", b: "kód" },
  en: { handle: "How much of the design is visible", title: "Weekend in Kraków", when: "Fri 15 to Sun 17 January", go: "Count me in", going: "You're in", who: "5 people going", who6: "6 people going", pic: "Image", a: "design", b: "code" },
};

export default function SpecSlider() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [x, setX] = useState(63);
  const [on, setOn] = useState(false);
  const card = (spec: boolean) => (
    <div className={`sp-card ${spec ? "is-spec" : ""}`}>
      <div className="sp-pic">
        {spec ? (
          <>
            {/* The wireframe convention for a picture: a crossed box that says so. */}
            <svg viewBox="0 0 400 190" preserveAspectRatio="none"><path className="sp-cross" d="M0 0L400 190M400 0L0 190" /></svg>
            <span className="sp-ph">{c.pic}</span>
          </>
        ) : (
          <svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" aria-hidden>
            <path className="s1" d="M0 190V128l38-14 22 10 30-34 34 30 40-16 36 20 44-30 40 26 46-22 70 28v64Z" />
            <path className="s2" d="M70 190v-70h14V84l16-30 16 30v36h60v-22h10V60l12-26 12 26v38h10v22h70v70Z" />
            <circle className="s3" cx="322" cy="50" r="24" />
          </svg>
        )}
        {spec && <span className="sp-tag" style={{ left: 16, top: 14 }}>400 × 190</span>}
      </div>
      <div className="sp-txt">
        <h3>{c.title}</h3>
        <p>{c.when}</p>
        <div>
          <span>{on ? c.who6 : c.who}</span>
          {spec ? <b className="sp-btn">{c.go}</b> : <button className="sp-btn" aria-pressed={on} onClick={() => setOn(!on)}>{on ? c.going : c.go}</button>}
        </div>
      </div>
      {spec && (
        <>
          <span className="sp-tag" style={{ left: 24, bottom: 198 }}>Mona Sans 800 / 30</span>
          <span className="sp-tag" style={{ left: 24, bottom: 4 }}>padding 24</span>
        </>
      )}
    </div>
  );
  return (
    <div className="sp" style={{ "--x": `${x}%` } as CSSProperties}>
      {card(false)}
      <div className="sp-over" aria-hidden>{card(true)}</div>
      <div className="sp-line" aria-hidden>
        <span>{c.a}</span>
        <i><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg></i>
        <span>{c.b}</span>
      </div>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label={c.handle} />
    </div>
  );
}
