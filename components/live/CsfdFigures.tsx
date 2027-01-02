"use client";

/** Working models for the ČSFD case: the sketch vote, rating without an account, my services, and the Figma prototype. */
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { caseBy } from "@/content/cases";
import { nbsp } from "@/lib/nbsp";
import { FILMS, Poster } from "./CsfdDemo";

/* ---------------- Crazy 8s: my real sketches, the visitor votes before seeing my picks ---------------- */
const MINE = [1, 4, 5];
const SKETCH = nbsp({
  cs: {
    names: ["Tři otázky a tipy", "Moje služby a filtry", "Nálady místo žánrů", "Tři tipy na večer", "Tenhle, nebo tenhle?", "Hlasování rodiny", "Jako film, co se líbil", "Překvap mě"],
    left: ["", "Zbývá jedna tečka.", "Zbývají dvě tečky.", "Máte tři tečky. Dejte je nápadům, které byste kreslili dál."],
    hit: ["Neshodli jsme se ani jednou. Modré tečky jsou moje.", "Shodli jsme se jednou. Modré tečky jsou moje.", "Shodli jsme se dvakrát. Modré tečky jsou moje.", "Vybrali jste to samé co já."],
    again: "Hlasovat znovu", you: "vaše tečka", me: "moje tečka",
  },
  en: {
    names: ["Three questions, then tips", "My services and filters", "Moods instead of genres", "Three tips for tonight", "This one or this one?", "Family vote", "Like a film we enjoyed", "Surprise me"],
    left: ["", "One dot left.", "Two dots left.", "You have three dots. Put them on the ideas you would draw further."],
    hit: ["We didn't agree once. The blue dots are mine.", "We agreed once. The blue dots are mine.", "We agreed twice. The blue dots are mine.", "You picked the same ones I did."],
    again: "Vote again", you: "your dot", me: "my dot",
  },
});
export function Sketches() {
  const c = SKETCH[useLanguage().language];
  const [votes, setVotes] = useState<number[]>([]);
  const done = votes.length === 3;
  const toggle = (i: number) => setVotes((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]));
  return (
    <div className="fg cs">
      <div className="cs-top">
        <p role="status">{done ? c.hit[votes.filter((v) => MINE.includes(v)).length] : c.left[3 - votes.length]}</p>
        {done && <button className="lv-btn" onClick={() => setVotes([])}>{c.again}</button>}
      </div>
      <ul className={done ? "is-done" : ""}>
        {c.names.map((name, i) => {
          const [you, me] = [votes.includes(i), done && MINE.includes(i)];
          return (
            <li key={name} className={you || me ? "is-in" : ""}>
              <button aria-pressed={you} disabled={done} onClick={() => toggle(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/csfd/skica-${i + 1}.webp`} width={568} height={416} alt="" loading="lazy" />
                <span>{name}</span>
                <span className="cs-dots">
                  {you && <i className="is-you" role="img" aria-label={c.you} />}
                  {me && <i className="is-me" role="img" aria-label={c.me} />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------------- Rating first, account later ---------------- */
const RATE = nbsp({
  cs: { film: "Ponorka pro babičku", ask: "Viděli jste ji? Ohodnoťte ji.", star: (n: number) => `${n} z 5`, saved: "Uloženo v tomhle prohlížeči.", why: "Účet je potřeba, jen když chcete mít hodnocení i jinde.", keep: "Uložit natrvalo", now: "Teprve teď přijde registrace.", form: "Stačí e-mail a heslo, nebo Google či Apple. Na kraj a okres se návrh neptá." },
  en: { film: "Grandma's Submarine", ask: "Seen it? Rate it.", star: (n: number) => `${n} of 5`, saved: "Saved in this browser.", why: "You only need an account to have the rating elsewhere too.", keep: "Save for good", now: "Only now comes the sign-up.", form: "An e-mail and password will do, or Google or Apple. The design doesn't ask for your region and district." },
});
export function Rate() {
  const c = RATE[useLanguage().language];
  const [stars, setStars] = useState(0);
  const [keep, setKeep] = useState(false);
  return (
    <div className="cr8">
      <div className="cr8-top"><strong>86 %</strong><p><b>{c.film}</b><br />{c.ask}</p></div>
      <div className="cr8-stars" role="group" aria-label={c.ask}>
        {[1, 2, 3, 4, 5].map((n) => <button key={n} aria-label={c.star(n)} aria-pressed={n === stars} className={n <= stars ? "is-on" : ""} onClick={() => { setStars(n); setKeep(false); }}>★</button>)}
      </div>
      <div className="cr8-msg" role="status">
        {stars > 0 && <div key={String(keep)}><b>{keep ? c.now : c.saved}</b><p>{keep ? c.form : c.why}</p>{!keep && <button className="lv-btn" onClick={() => setKeep(true)}>{c.keep}</button>}</div>}
      </div>
    </div>
  );
}

/* ---------------- Only what I can play ---------------- */
const SERVICES = ["Netflix", "Oneplay", "HBO Max"];
const PLAY = nbsp({
  cs: { group: "Moje služby", count: (n: number) => (n ? `Dnes si můžete pustit ${n} z ${FILMS.length} filmů.` : "Bez služby není co pustit. Zapněte aspoň jednu.") },
  en: { group: "My services", count: (n: number) => (n ? `You can play ${n} of ${FILMS.length} films tonight.` : "No service, nothing to play. Switch on at least one.") },
});
export function Services() {
  const { language } = useLanguage();
  const c = PLAY[language];
  const [on, setOn] = useState(["Netflix", "Oneplay"]);
  return (
    <div className="cv8">
      <div role="group" aria-label={c.group}>
        {SERVICES.map((s) => <button key={s} className="cf-chip" aria-pressed={on.includes(s)} onClick={() => setOn(on.includes(s) ? on.filter((x) => x !== s) : [...on, s])}>{s}</button>)}
      </div>
      <ul>
        {FILMS.map((f) => <li key={f.id} className={on.includes(f.on) ? "" : "is-off"}><Poster film={f} language={language} />{f[language]}<small>{f.on}</small></li>)}
      </ul>
      <p role="status">{c.count(FILMS.filter((f) => on.includes(f.on)).length)}</p>
    </div>
  );
}

/* ---------------- The real prototype, embedded from Figma ---------------- */
const PROTO = nbsp({
  cs: { title: "Prototyp ČSFD ve Figmě", alt: "První obrazovka prototypu: kdo se dívá, jaká je nálada a kolik je času" },
  en: { title: "ČSFD prototype in Figma", alt: "First screen of the prototype: who is watching, what mood and how much time" },
});
/** Phones get the first screen and the button below the text: a 1440 px prototype is unreadable there. */
export function Proto() {
  const c = PROTO[useLanguage().language];
  const src = `${caseBy("csfd")!.figma!.replace("www.figma.com", "embed.figma.com")}&embed-host=vorlos&hide-ui=1`;
  return (
    <div className="cp">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/csfd/prototyp.webp" width={1440} height={821} alt={c.alt} loading="lazy" />
      <iframe src={src} title={c.title} loading="lazy" allowFullScreen />
    </div>
  );
}
