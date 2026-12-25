"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Btn, LiveContact, LiveNav } from "../Shell";
import { BOOKD } from "./geometry";
import { AppIcon, Construction, Dot, MarkSvg, Optics, SymbolSvg } from "./drawings";
import { draftMark } from "./geometry";
import { nbsp } from "@/lib/nbsp";
import { FONTS } from "@/lib/bookd-theme";
import { shopFonts } from "../bookdFonts";

const SlotScene = dynamic(() => import("./SlotScene"), { ssr: false });

type Name = { name: string; round: string; domains: string; note: string; won?: boolean };

/** Four shops dressed with bookd's own typefaces and corners, so they differ the way real ones do. */
const LOOKS = [
  { head: "solid", radius: "12px", font: FONTS.tezke },
  { head: "light", radius: "3px", font: FONTS.elegantni },
  { head: "center", radius: "999px", font: FONTS.moderni },
  { head: "dark", radius: "0px", font: FONTS.uzke },
];

const COPY = nbsp({
  cs: {
    back: "bookd: případová studie",
    title: "Volno se zaplní samo.",
    lead: "Rozbor značky bookd. Jak z rezervačního systému pro dva barbery vznikl název, logo a celá identita, a proč je celý produkt schovaný ve dvou písmenech.",
    hint: "Klikněte na prázdné o.",
    facts: [["Co", "Název, logo, barvy, písmo, ikona, styly stránek"], ["Pro koho", "Vlastní produkt, barbeři a další, kdo prodávají svůj čas"], ["Jak", "Logo je kód: jeden soubor s geometrií"]],
    replay: "Přehrát znovu",
    scene: "Mřížka volných termínů se zaplní rezervacemi a čtyři z nich se složí do loga bookd.",
    day: "Rozvrh",
    dayNote: "Kapitoly jsou termíny. Co přečtete, je obsazené.",
    thesis: ["Plné o je obsazený termín.", "Prázdné o je volný.", "Celý produkt ve dvou písmenech."],
    thesisLabel: "Myšlenka loga",
    ch: {
      brief: {
        title: "Zadání",
        text: [
          "bookd je rezervační systém pro barbery. Vznikl pro dva holiče z Ústí jako náhrada systému, ve kterém do té doby měli rezervace.",
          "Do té doby se projekt jmenoval Rezervace. Tak se nemůže jmenovat nic, co chce vlastní doménu a ikonu na ploše telefonu.",
        ],
        need: "Kde všude se značka musí přečíst",
        places: [["16 px", "záložka prohlížeče"], ["60 px", "ikona na ploše"], ["1 řádek", "patička stránky cizího podniku"], ["odesílatel", "e-mail s připomínkou"]],
      },
      name: {
        title: "Název",
        text: [
          "První kolo byla česká slova. Nejdál došlo Sedni, protože odkaz sedni.app/jmeno zní jako pozvání ke křeslu. Jenže sedni.cz už běží, a hlavně jsem chtěl krátké anglické slovo, které se nebude muset překládat.",
          "Druhé kolo mělo dvě podmínky. Nic s reserv-, protože Reservio, Reservee i Bookio už existují. A krátká .com jsou obsazená všechna, takže rozhoduje .cz a .eu.",
          "Vyhrál bookd. Minulý čas, hotová věc: termín je zabraný a nikdo nemusel volat.",
        ],
        cols: ["Název", "Kolo", "Volné domény", "Poznámka"],
        rows: [
          { name: "Sedni", round: "1", domains: ".app", note: "sedni.cz je obsazená" },
          { name: "Okénko", round: "1", domains: ".app", note: "české jméno" },
          { name: "Domluveno", round: "1", domains: ".com .app", note: "české jméno" },
          { name: "Slotin", round: "2", domains: ".cz .eu", note: "„slot you in“" },
          { name: "Gotslot", round: "2", domains: ".cz .app .eu", note: "„got a slot“" },
          { name: "Chairy", round: "2", domains: ".cz .eu", note: "od křesla" },
          { name: "bookd", round: "2", domains: ".cz", note: "vybráno: booked, už zarezervováno", won: true },
        ] as Name[],
      },
      directions: {
        title: "Tři směry",
        text: ["Ze stejné kresby vznikly tři směry. Liší se v tom, co nese význam: barevný detail, čistota, nebo symbol."],
        items: [
          { k: "A" as const, name: "Obsazeno / volno", note: "Dvě o jsou dva termíny. Plné je zarezervované, prázdné volné. Celý produkt v jednom detailu a dvojice funguje i sama jako ikona.", won: true },
          { k: "B" as const, name: "Čistá linka", note: "Nejklidnější verze, jednotná linka a nic navíc. Působí jako nástroj, kterému se dá věřit, je nejuniverzálnější, ale taky nejméně zapamatovatelná." },
          { k: "C" as const, name: "Monogram bd", note: "b a d čelem k sobě jako dva termíny v závorce. Nejvíc logo ze všech tří, jenže první verze měla nad d fajfku a celé se to četlo jako „bookď“." },
        ],
        chosen: "Vybráno",
      },
      build: {
        title: "Konstrukce",
        text: [
          "Logo nepoužívá žádné písmo. Jsou to čtyři kružnice a pět čar se zakulacenými konci, všechno v tloušťce 16 na výšku písmen 100.",
          "Geometrie žije v jednom souboru v kódu aplikace. Skript z ní generuje SVG, favicon i ikony pro telefon a stejná geometrie skládá i 3D scénu nahoře na této stránce.",
        ],
        labels: { title: "Konstrukční výkres loga bookd s kótami", stroke: "tah 16", bowl: "R 30", disc: "R 29", x: "x-výška 60", cap: "100", base: "účaří", gaps: "mezery" },
      },
      optics: {
        title: "Optika",
        text: ["První kresba byla matematicky správná a opticky špatně. Posuňte jezdec z první kresby do finálu, oranžový obrys zůstane pod ní."],
        fixes: [
          ["Plné o je o jednotku menší.", "Plná plocha působí větší než stejně velký prsten, takže ji zmenšuji z R 30 na R 29."],
          ["Mezery podle tvaru, ne podle pravítka.", "Mezi kulatými tvary je 8, za druhým o 11, aby k mělo kde dýchat. První kresba měla všude 11."],
          ["Noha k roste z ramene.", "Tři samostatné tahy se rozpadaly. Teď noha vychází z ramene a rameno je o 2 kratší."],
        ],
        views: { draft: "První kresba", final: "Finál", slider: "Z první kresby do finálu" },
      },
      color: {
        title: "Barva",
        text: ["Základ je inkoustová černá a papírová bílá. K nim jedna barva značky. Zkoušel jsem tři. Vyberte jednu a přebarví se celá stránka."],
        sw: [
          { id: "accent", name: "Inkoust", hex: BOOKD.accent, note: "Klidná, důvěryhodná. Sedí k aplikaci, která už v tu chvíli existovala.", won: true },
          { id: "coral", name: "Korál", hex: BOOKD.coral, note: "Teplá, energická, vyčnívá mezi modrými konkurenty." },
          { id: "bottle", name: "Lahvová", hex: BOOKD.bottle, note: "Řemeslná, prémiová, barbershopová nálada." },
        ],
        base: [["Ink", "#141416"], ["Papír", "#F4F4F1"]],
        slot: "14:00 · Střih a vousy",
        book: "Zarezervovat",
      },
      type: {
        title: "Písmo",
        text: ["Logo je kreslené, takže písmo může být tiché. Onest je v aplikaci, na stránkách podniků i tady. Má kulatá bříška, která ladí s logem, a dobře stavěné české znaky."],
        sample: "Volno se zaplní samo.",
        glyphs: "Aa Čč Řř Žž",
      },
      icon: {
        title: "Symbol a ikona",
        text: ["Samotná dvě o, plné a prázdné, unesou i 16 pixelů. Na ploše telefonu sedí na tmavém čtverci a plné o je jediná barva na celé ikoně."],
        tab: "bookd · Rezervace",
      },
      shops: {
        title: "Stránka podniku",
        text: [
          "Zákazník nemá vidět bookd, ale svého holiče. Každý podnik si vybere ze stylů stránky, písma, rohů a barvy, a bookd zůstane jen v patičce.",
          "To je pravidlo celé značky: kde se rezervuje, ustoupí. Kde se pracuje, tedy v aplikaci barbera, je doma.",
        ],
        via: "rezervace přes",
        shops: [
          { name: "Barber Most", city: "Ústí n. L.", hex: "#7a1f5c" },
          { name: "Studio Lípa", city: "Děčín", hex: "#16805a" },
          { name: "Nehty Ateliér", city: "Teplice", hex: "#c0436e" },
          { name: "Fade & Co.", city: "Praha 7", hex: "#141416" },
        ],
        demo: "Podniky jsou vymyšlené.",
      },
      close: {
        title: "Plně obsazeno.",
        text: "Název, logo, barvy, písmo, ikona a jedno pravidlo: kde se rezervuje, značka ustoupí. Klikněte na termín a uvolněte ho.",
        scene: "Mřížka termínů, všechny obsazené. Kliknutím se termín uvolní nebo znovu obsadí.",
        case: "Případová studie bookd",
        live: "bookd.cz",
      },
    },
  },
  en: {
    back: "bookd: case study",
    title: "Free slots fill themselves.",
    lead: "A breakdown of the bookd brand. How a booking system for two barbers got its name, logo and identity, and why the whole product hides in two letters.",
    hint: "Click the empty o.",
    facts: [["What", "Name, logo, colour, type, icon, page styles"], ["For", "My own product, for barbers and anyone else selling their time"], ["How", "The logo is code: one geometry file"]],
    replay: "Play again",
    scene: "A grid of free slots fills with bookings, then four of them fold into the bookd logo.",
    day: "Schedule",
    dayNote: "Chapters are slots. What you have read is booked.",
    thesis: ["The filled o is a booked slot.", "The empty o is a free one.", "The whole product in two letters."],
    thesisLabel: "The idea of the logo",
    ch: {
      brief: {
        title: "Brief",
        text: [
          "bookd is a booking system for barbers. It started for two barbers in Ústí, to replace the system their bookings lived in.",
          "Until then the project was called Rezervace, Czech for bookings. Nothing that wants its own domain and a home-screen icon can be called that.",
        ],
        need: "Where the brand has to read",
        places: [["16 px", "browser tab"], ["60 px", "home-screen icon"], ["1 line", "footer of someone else's page"], ["sender", "reminder e-mail"]],
      },
      name: {
        title: "Name",
        text: [
          "Round one was Czech words. Sedni, \"sit down\", got furthest, because a link like sedni.app/name sounds like an invitation to the chair. But sedni.cz was taken, and I wanted a short English word nobody would need to translate.",
          "Round two had two rules. Nothing with reserv-, since Reservio, Reservee and Bookio already exist. And every short .com is gone, so .cz and .eu decide.",
          "bookd won. Past tense, a done deal: the slot is taken and nobody had to phone.",
        ],
        cols: ["Name", "Round", "Free domains", "Note"],
        rows: [
          { name: "Sedni", round: "1", domains: ".app", note: "sedni.cz taken" },
          { name: "Okénko", round: "1", domains: ".app", note: "Czech, \"little window\"" },
          { name: "Domluveno", round: "1", domains: ".com .app", note: "Czech, \"agreed\"" },
          { name: "Slotin", round: "2", domains: ".cz .eu", note: "\"slot you in\"" },
          { name: "Gotslot", round: "2", domains: ".cz .app .eu", note: "\"got a slot\"" },
          { name: "Chairy", round: "2", domains: ".cz .eu", note: "from the chair" },
          { name: "bookd", round: "2", domains: ".cz", note: "chosen: booked, already taken", won: true },
        ] as Name[],
      },
      directions: {
        title: "Three directions",
        text: ["The same drawing grew three directions. They differ in what carries the meaning: a colour detail, plainness, or a symbol."],
        items: [
          { k: "A" as const, name: "Booked / free", note: "The two o's are two slots. The filled one is booked, the empty one free. The whole product in one detail, and the pair works alone as the icon.", won: true },
          { k: "B" as const, name: "Clean line", note: "The calmest version, one even line and nothing extra. It feels like a tool you can trust, the most versatile, and also the least memorable." },
          { k: "C" as const, name: "bd monogram", note: "b and d facing each other like two slots in brackets. The most logo-like of the three, but the first version had a tick over the d and read as \"bookď\"." },
        ],
        chosen: "Chosen",
      },
      build: {
        title: "Construction",
        text: [
          "The logo uses no typeface. It is four circles and five round-capped lines, all 16 thick on a letter height of 100.",
          "The geometry lives in one file in the app's code. A script turns it into the SVGs, the favicon and the phone icons, and the same geometry builds the 3D scene at the top of this page.",
        ],
        labels: { title: "Construction drawing of the bookd logo with dimensions", stroke: "stroke 16", bowl: "R 30", disc: "R 29", x: "x-height 60", cap: "100", base: "baseline", gaps: "gaps" },
      },
      optics: {
        title: "Optics",
        text: ["The first drawing was mathematically right and optically wrong. Drag from the first drawing to the final one; the orange outline stays underneath."],
        fixes: [
          ["The filled o is one unit smaller.", "A solid shape looks bigger than a ring of the same size, so it shrinks from R 30 to R 29."],
          ["Gaps follow the shapes, not the ruler.", "8 between round shapes, 11 after the second o so the k can breathe. The first drawing had 11 everywhere."],
          ["The k's leg grows out of its arm.", "Three separate strokes fell apart. Now the leg starts on the arm, and the arm is 2 shorter."],
        ],
        views: { draft: "First drawing", final: "Final", slider: "From first drawing to final" },
      },
      color: {
        title: "Colour",
        text: ["The base is ink black and paper white, plus one brand colour. I tried three. Pick one and the whole page follows."],
        sw: [
          { id: "accent", name: "Ink blue", hex: BOOKD.accent, note: "Calm, trustworthy. Matches the app that already existed by then.", won: true },
          { id: "coral", name: "Coral", hex: BOOKD.coral, note: "Warm, energetic, stands out among blue competitors." },
          { id: "bottle", name: "Bottle green", hex: BOOKD.bottle, note: "Crafty, premium, a barbershop mood." },
        ],
        base: [["Ink", "#141416"], ["Paper", "#F4F4F1"]],
        slot: "14:00 · Cut and beard",
        book: "Book",
      },
      type: {
        title: "Type",
        text: ["The logo is drawn, so the typeface can stay quiet. Onest runs in the app, on the shops' pages and here. Its round bowls sit well with the logo, and its Czech accents are well built."],
        sample: "Free slots fill themselves.",
        glyphs: "Aa Čč Řř Žž",
      },
      icon: {
        title: "Symbol and icon",
        text: ["The two o's alone, filled and empty, hold up at 16 pixels. On the home screen it sits on a dark square, and the filled o is the only colour on the whole icon."],
        tab: "bookd · Bookings",
      },
      shops: {
        title: "The shop's page",
        text: [
          "Customers should see their barber, not bookd. Every shop picks its page style, type, corners and colour, and bookd stays in the footer.",
          "That is the rule for the whole brand: where people book, it steps back. Where the barber works, in the app, it is at home.",
        ],
        via: "booking by",
        shops: [
          { name: "Barber Most", city: "Ústí n. L.", hex: "#7a1f5c" },
          { name: "Studio Lípa", city: "Děčín", hex: "#16805a" },
          { name: "Nehty Ateliér", city: "Teplice", hex: "#c0436e" },
          { name: "Fade & Co.", city: "Prague 7", hex: "#141416" },
        ],
        demo: "The shops are made up.",
      },
      close: {
        title: "Fully booked.",
        text: "A name, a logo, colour, type, an icon and one rule: where people book, the brand steps back. Click a slot to free it.",
        scene: "A grid of slots, all booked. Click a slot to free it or book it again.",
        case: "bookd case study",
        live: "bookd.cz",
      },
    },
  },
});

const IDS = ["brief", "name", "directions", "build", "optics", "color", "type", "icon", "shops"] as const;
type SlotId = (typeof IDS)[number];

/** Which chapters have been read: a chapter counts once its top passes the middle of the screen. */
function useDay(ids: readonly string[]) {
  const [reached, setReached] = useState(-1);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const mid = window.innerHeight * 0.55;
      let r = -1;
      els.forEach((el, i) => { if (el.getBoundingClientRect().top < mid) r = i; });
      setReached(r);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);
  return reached;
}



/** Adds `is-in` to every [data-in] element the first time it is well inside the screen. */
function useInView() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-in]");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -25% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** The optics chapter plays its morph once by itself when it arrives, then hands the slider over. */
function useAutoMorph(id: string, set: (v: number) => void) {
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(1);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now() + 500;
      const step = (now: number) => {
        const x = Math.min(Math.max((now - t0) / 1800, 0), 1);
        set(x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
        if (x < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { rootMargin: "0px 0px -35% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [id, set]);
}

/**
 * Full-screen interlude under the hero: the two o's, scroll-driven.
 * The empty one fills as you scroll and the three lines take turns.
 */
function Thesis({ lines, label }: { lines: readonly string[]; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // With reduced motion the CSS lays the three lines out statically; the circle is shown filled.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setP(1));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      setP(Math.min(Math.max(-r.top / Math.max(span, 1), 0), 1));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  const step = p < 0.3 ? 0 : p < 0.62 ? 1 : 2;
  const fill = Math.min(Math.max((p - 0.62) / 0.26, 0), 1);
  const ease = 1 - Math.pow(1 - fill, 3);
  return (
    <section ref={ref} className="bb-thesis" aria-label={label} style={{ "--p": p, "--fill": ease } as CSSProperties}>
      <div className="bb-thesis__stage">
        <svg className="bb-thesis__oo" viewBox="0 0 220 100" aria-hidden>
          <circle className="bb-thesis__booked" cx="50" cy="50" r="46" />
          <circle cx="166" cy="50" r="36" fill="none" stroke="#fff" strokeWidth="20" className={step === 1 ? "is-lit" : ""} />
          <circle className="bb-thesis__fill" cx="166" cy="50" r="46" style={{ transform: `scale(${ease})` }} />
        </svg>
        <ol className="bb-thesis__lines">
          {lines.map((l, i) => <li key={l} className={i === step ? "is-on" : i < step ? "is-past" : ""}>{l}</li>)}
        </ol>
        <p className="sr-only">{lines.join(" ")}</p>
      </div>
    </section>
  );
}

export default function BookdBrand() {
  const { language } = useLanguage();
  const t = COPY[language];
  const reached = useDay(IDS);
  const [replay, setReplay] = useState(0);
  const [optic, setOptic] = useState(0);
  useInView();
  useAutoMorph("optics", setOptic);
  const [tone, setTone] = useState(0);
  const [shop, setShop] = useState(0); // phones show one shop at a time
  const sw = t.ch.color.sw[tone];
  const head = (id: SlotId) => {
    const i = IDS.indexOf(id);
    return (
      <header className="bb-ch__head">
        <span className="bb-ch__mark"><Dot booked={reached >= i} className="bb-dot" /></span>
        <h2>{t.ch[id].title}</h2>
      </header>
    );
  };

  return (
    <div className="live bb" style={{ "--b-acc": sw.hex } as CSSProperties}>
      <LiveNav />
      <main id="home">
        {/* ---------------- first viewport ---------------- */}
        <header className="bb-hero">
          <SlotScene mode="hero" label={t.scene} replayKey={replay} />
          <Link className="bb-back" href="/projects/bookd">{t.back}</Link>
          <div className="bb-hero__text">
            <h1>{t.title}</h1>
            <p className="bb-lead">{t.lead}</p>
            <dl className="bb-facts">
              {t.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <p className="bb-hint" aria-hidden>{t.hint}</p>
          <button className="bb-replay" onClick={() => setReplay((n) => n + 1)}>
            <svg viewBox="0 0 20 20" aria-hidden><path d="M4 10a6 6 0 1 0 2-4.5M4 3v3.5h3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span>{t.replay}</span>
          </button>
        </header>

        <Thesis lines={t.thesis} label={t.thesisLabel} />

        {/* ---------------- the day ---------------- */}
        <div className="bb-day">
          <nav className="bb-rail" aria-label={t.day}>
            <p className="bb-rail__day">{t.day}<span>{Math.max(reached + 1, 0)} / {IDS.length}</span></p>
            <p className="bb-rail__now" aria-hidden key={reached}>{t.ch[IDS[Math.max(reached, 0)]].title}</p>
            <ol>
              {IDS.map((id, i) => (
                <li key={id} aria-current={reached === i ? "step" : undefined} className={reached >= i ? "is-booked" : ""}>
                  <a href={`#${id}`}>
                    <Dot booked={reached >= i} className="bb-dot" />
                    <span className="bb-rail__name">{t.ch[id].title}</span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="bb-rail__note">{t.dayNote}</p>
          </nav>

          <div className="bb-chapters">
                        <section data-in id="brief" className="bb-ch">
              {head("brief")}
              <div className="bb-text">{t.ch.brief.text.map((p) => <p key={p}>{p}</p>)}</div>
              <figure className="bb-places">
                <figcaption>{t.ch.brief.need}</figcaption>
                <ul>
                  {t.ch.brief.places.map(([size, where], i) => (
                    <li key={where}>
                      <span className="bb-places__art">
                        {i === 0 && <span className="bb-places__tab"><SymbolSvg kind="A" className="bb-s16" />bookd</span>}
                        {i === 1 && <AppIcon size={60} />}
                        {i === 2 && <span className="bb-via"><span>{t.ch.shops.via}</span><MarkSvg className="bb-via__mark" /></span>}
                        {i === 3 && <span className="bb-from"><AppIcon size={28} /><b>bookd</b></span>}
                      </span>
                      <b>{size}</b>
                      <span>{where}</span>
                    </li>
                  ))}
                </ul>
              </figure>
            </section>

                        <section data-in id="name" className="bb-ch">
              {head("name")}
              <div className="bb-text">{t.ch.name.text.map((p) => <p key={p}>{p}</p>)}</div>
              <table className="bb-names">
                <thead><tr>{t.ch.name.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
                <tbody>
                  {t.ch.name.rows.map((r, i) => (
                    <tr key={r.name} className={r.won ? "is-won" : ""} style={{ "--i": i } as CSSProperties}>
                      <th scope="row"><div><Dot booked={!!r.won} className="bb-dot" /><span>{r.name}</span></div></th>
                      <td>{r.round}</td>
                      <td>{r.domains}</td>
                      <td>{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

                        <section data-in id="directions" className="bb-ch bb-ch--wide">
              {head("directions")}
              <div className="bb-text">{t.ch.directions.text.map((p) => <p key={p}>{p}</p>)}</div>
              <ol className="bb-dirs">
                {t.ch.directions.items.map((d) => (
                  <li key={d.k} className={d.won ? "is-won" : ""}>
                    <div className="bb-dirs__art">
                      <MarkSvg mark={draftMark(d.k)} accent={d.k === "A" ? BOOKD.accent : BOOKD.ink} className="bb-dirs__mark" />
                      <SymbolSvg kind={d.k} accent={d.k === "C" ? BOOKD.ink : BOOKD.accent} className="bb-dirs__sym" />
                    </div>
                    <h3><span>{d.k}</span>{d.name}{d.won && <em>{t.ch.directions.chosen}</em>}</h3>
                    <p>{d.note}</p>
                  </li>
                ))}
              </ol>
            </section>

                        <section data-in id="build" className="bb-ch bb-ch--wide">
              {head("build")}
              <div className="bb-text">{t.ch.build.text.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="bb-plate bb-plate--cons"><Construction labels={t.ch.build.labels} /><Construction labels={t.ch.build.labels} compact /></div>
            </section>

                        <section data-in id="optics" className="bb-ch bb-ch--wide">
              {head("optics")}
              <div className="bb-text">{t.ch.optics.text.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="bb-plate bb-plate--optics">
                <Optics t={optic} label={`${t.ch.optics.views.slider}: ${Math.round(optic * 100)} %`} />
                <label className="bb-range">
                  <span>{t.ch.optics.views.draft}</span>
                  <input
                    type="range"
                    min={0}
                    max={1000}
                    value={Math.round(optic * 1000)}
                    onChange={(e) => setOptic(Number(e.target.value) / 1000)}
                    aria-label={t.ch.optics.views.slider}
                    style={{ "--v": `${optic * 100}%` } as CSSProperties}
                  />
                  <span>{t.ch.optics.views.final}</span>
                </label>
              </div>
              <ol className="bb-fixes">
                {t.ch.optics.fixes.map(([h, p]) => <li key={h}><b>{h}</b> {p}</li>)}
              </ol>
            </section>

                        <section data-in id="color" className="bb-ch bb-ch--wide" style={{ "--tone": sw.hex } as CSSProperties}>
              {head("color")}
              <div className="bb-text">{t.ch.color.text.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="bb-colors">
                <div className="bb-sw" role="radiogroup" aria-label={t.ch.color.title}>
                  {t.ch.color.sw.map((s, i) => (
                    <button key={s.id} role="radio" aria-checked={tone === i} onClick={() => setTone(i)} style={{ "--c": s.hex } as CSSProperties}>
                      <span className="bb-sw__chip" />
                      <span className="bb-sw__name">{s.name}{s.won && <Dot booked className="bb-dot" />}</span>
                      <span className="bb-sw__hex">{s.hex}</span>
                      <span className="bb-sw__note">{s.note}</span>
                    </button>
                  ))}
                </div>
                <div className="bb-try" aria-live="polite">
                  <MarkSvg accent={sw.hex} className="bb-try__mark" label={`bookd, ${sw.name}`} />
                  <div className="bb-try__slot">
                    <span>{t.ch.color.slot}</span>
                    <span className="bb-try__btn">{t.ch.color.book}</span>
                  </div>
                  <div className="bb-try__icons"><AppIcon size={64} accent={sw.hex} /><SymbolSvg kind="A" accent={sw.hex} className="bb-try__sym" /></div>
                </div>
              </div>
              <dl className="bb-base">
                {t.ch.color.base.map(([n, hex]) => <div key={n} style={{ "--c": hex } as CSSProperties}><dt>{n}</dt><dd>{hex}</dd></div>)}
              </dl>
            </section>

                        <section data-in id="type" className="bb-ch bb-ch--wide">
              {head("type")}
              <div className="bb-text">{t.ch.type.text.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="bb-type">
                <p className="bb-type__big">{t.ch.type.sample}</p>
                <div className="bb-type__row">
                  <span className="bb-type__glyphs">{t.ch.type.glyphs}</span>
                  <span className="bb-type__nums">09:00 10:30 14:00 16:45</span>
                </div>
                <p className="bb-type__meta">Onest · 400 · 600 · 800</p>
              </div>
            </section>

                        <section data-in id="icon" className="bb-ch bb-ch--wide">
              {head("icon")}
              <div className="bb-text">{t.ch.icon.text.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="bb-icons">
                <div className="bb-icons__home">
                  {[96, 60, 40].map((s) => <figure key={s}><AppIcon size={s} /><figcaption>{s} px</figcaption></figure>)}
                </div>
                <div className="bb-icons__tab">
                  <span className="bb-tab"><SymbolSvg kind="A" className="bb-s16" />{t.ch.icon.tab}</span>
                  <figure><SymbolSvg kind="A" className="bb-s32" /><figcaption>32 px</figcaption></figure>
                  <figure><SymbolSvg kind="A" className="bb-s16" /><figcaption>16 px</figcaption></figure>
                </div>
              </div>
            </section>

                        <section data-in id="shops" className="bb-ch bb-ch--wide">
              {head("shops")}
              <div className="bb-text">{t.ch.shops.text.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="bb-pick" role="group" aria-label={t.ch.shops.title}>
                {t.ch.shops.shops.map((s, i) => (
                  <button key={s.name} aria-label={s.name} aria-pressed={shop === i} onClick={() => setShop(i)} style={{ "--c": s.hex } as CSSProperties}>{s.name[0]}</button>
                ))}
              </div>
              <ul className={`bb-shops ${shopFonts}`}>
                {t.ch.shops.shops.map((s, i) => (
                  <li key={s.name} className={`is-${LOOKS[i].head} ${shop === i ? "is-on" : ""}`} style={{ "--c": s.hex, "--r": LOOKS[i].radius, "--disp": LOOKS[i].font.family, "--w": LOOKS[i].font.weight, "--track": LOOKS[i].font.tracking } as CSSProperties}>
                    <div className="bb-shop__top"><span className="bb-shop__av">{s.name[0]}</span><b>{s.name}</b><span>{s.city}</span></div>
                    <div className="bb-shop__times">{["9:30", "11:00", "14:00", "16:30"].map((h) => <span key={h}>{h}</span>)}</div>
                    <p className="bb-via"><span>{t.ch.shops.via}</span><MarkSvg className="bb-via__mark" ink={LOOKS[i].head === "dark" ? "#fff" : undefined} accent={LOOKS[i].head === "dark" ? "#8f9bff" : undefined} /></p>
                  </li>
                ))}
              </ul>
              <p className="bb-small">{t.ch.shops.demo}</p>
            </section>
          </div>
        </div>

        {/* ---------------- close ---------------- */}
        <section className="bb-close">
          <SlotScene mode="finale" label={t.ch.close.scene} />
          <div className="bb-close__text">
                        <h2>{t.ch.close.title}</h2>
            <p>{t.ch.close.text}</p>
            <div className="lv-row">
              <Btn href="/projects/bookd" solid>{t.ch.close.case}</Btn>
              <Btn href="https://bookd.cz">{t.ch.close.live}</Btn>
            </div>
          </div>
        </section>
        <LiveContact />
      </main>
    </div>
  );
}
