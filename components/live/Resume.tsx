"use client";

/**
 * The CV as a live sheet of A4. The reader says who they are looking for and the sheet rearranges itself;
 * clicking a skill shows where it was really used. The PDFs are prints of this page, see scripts/cv-pdf.mjs.
 */
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { nbsp } from "@/lib/nbsp";
import { useLanguage } from "@/context/LanguageContext";
import { caseBy } from "@/content/cases";
import { Logo } from "./Logo";
import { EMAIL, LiveContact, LiveNav } from "./Shell";

type Focus = "both" | "design" | "code";
type Slug = "journeo" | "bookd" | "splitee" | "outlay";
const FOCUS: Focus[] = ["design", "code", "both"];
const COLORS: Record<Focus, string> = { both: "#cdbcff", design: "#ff9ecb", code: "#7ee2a8" };
const ORDER: Record<Focus, Slug[]> = {
  both: ["journeo", "bookd", "splitee", "outlay"],
  design: ["journeo", "splitee", "bookd", "outlay"],
  code: ["bookd", "journeo", "outlay", "splitee"],
};
// Where each skill was used. "vse" is the university (the prototyping course there).
const USED: Record<string, string[]> = {
  figma: ["journeo", "outlay", "vse"], systems: ["journeo", "splitee"], prototypes: ["journeo", "vse"], wireframes: ["journeo", "vse"], flows: ["journeo", "vse"], brand: ["bookd", "journeo"],
  React: ["journeo", "bookd", "splitee", "outlay"], "Next.js": ["bookd", "splitee", "outlay"], TypeScript: ["bookd", "splitee", "outlay"], JavaScript: ["journeo"],
  "Tailwind CSS": ["journeo", "bookd", "splitee", "outlay"], "REST API": ["journeo"], SQL: ["journeo", "bookd"], Convex: ["splitee", "outlay"], Vitest: ["bookd", "splitee"],
};
const CODE = ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "REST API", "SQL", "Convex", "Vitest"];

const COPY = nbsp({
  cs: {
    title: "Životopis",
    who: "Koho hledáte?",
    options: { design: "Designéra", code: "Vývojáře", both: "Obojí v jednom" },
    hint: "List se podle toho přeskládá. Kliknutím na dovednost uvidíte, kde jsem ji použil.",
    pdf: "Stáhnout PDF",
    used: "Použil jsem v:",
    clear: "Zrušit výběr",
    role: { both: "Frontend vývojář a UI/UX designér", design: "UI/UX designér", code: "Frontend vývojář" },
    place: "Praha a Ústí nad Labem",
    about: {
      both: "Weby a aplikace navrhuju a pak je i programuju. Studuju aplikovanou informatiku na VŠE a pracuju na volné noze.",
      design: "Obrazovky kreslím ve Figmě. Protože je pak sám programuju, vím, co se z návrhu dá postavit. Studuju na VŠE a pracuju na volné noze.",
      code: "Píšu hlavně v Reactu, Next.js a TypeScriptu. Návrh si umím udělat sám, takže nečekám na hotové obrazovky. Studuju na VŠE a pracuju na volné noze.",
    },
    projects: "Projekty",
    story: "Jak to vznikalo",
    items: {
      journeo: {
        what: "Plánovač výletů pro partu",
        design: ["Návrh celé aplikace ve Figmě, od prvních wireframů po design systém.", "Ze stejných komponent kreslím i posty pro @journeo.app."],
        code: ["Web v Reactu, server v Expressu a databáze MariaDB.", "Když výlet upravují dva lidé naráz, nikdo druhému nic nepřepíše."],
      },
      bookd: {
        what: "Rezervační systém pro barbery",
        design: ["Kalendář na telefon do jedné ruky, logo a celá značka.", "Majitel si stránku přebarví po svém a aplikace za něj pohlídá kontrast."],
        code: ["Next.js a Postgres. Dvě rezervace na stejný čas nepustí už sama databáze.", "Zákazník si termín z e-mailu sám přesune nebo zruší."],
      },
      splitee: {
        what: "Dělení výdajů, společně s kamarádem",
        design: ["Všechny obrazovky a vzhled podle poštovní složenky.", "Barvy mají jen lidé a tlačítka. Kdo komu dluží, poznáte ze slov."],
        code: ["Frontend v Next.js a vyrovnání na co nejméně převodů. Datový model psal kamarád.", "Host, který se později přihlásí, převezme svoji historii."],
      },
      outlay: {
        what: "Přehled předplatných",
        design: ["Přehled, kde je hned vidět cena za měsíc a nejbližší platba.", "U každé služby běží odpočet, kolik dnů do ní zbývá."],
        code: ["Next.js a Convex, před každou platbou odejde e-mail.", "Různé měny a období převádí na jednu částku za měsíc."],
      },
    },
    work: "Práce",
    jobs: [["2026 – dosud", "Na volné noze", "Návrh a vývoj webů a aplikací"], ["", "Kluci na zahradu", "Zahrady v Ústí a okolí, včetně webu"]],
    school: "Vzdělání",
    vse: ["2025 – dosud", "VŠE v Praze", "Aplikovaná informatika, bakalářské studium"],
    sps: ["2021 – 2025", "SPŠ Resslova, Ústí nad Labem", "Informační technologie, maturitní práce Journeo"],
    design: "Návrh",
    code: "Kód",
    tools: "Nástroje",
    langs: "Jazyky",
    langList: "Čeština rodná, angličtina B2",
    off: "Mimo práci",
    offText: "Basket od mládí, půlmaraton za 1:38",
    names: { figma: "Figma", systems: "Design systémy", prototypes: "Prototypy", wireframes: "Wireframy", flows: "User flows", brand: "Loga a značka", vse: "VŠE" } as Record<string, string>,
  },
  en: {
    title: "CV",
    who: "Who are you looking for?",
    options: { design: "A designer", code: "A developer", both: "Both in one" },
    hint: "The sheet rearranges to match. Click a skill to see where I used it.",
    pdf: "Download PDF",
    used: "Used in:",
    clear: "Clear",
    role: { both: "Frontend developer and UI/UX designer", design: "UI/UX designer", code: "Frontend developer" },
    place: "Prague and Ústí nad Labem",
    about: {
      both: "I design websites and apps and then code them too. I study applied informatics at VŠE in Prague and work freelance.",
      design: "I draw screens in Figma. Since I also code them, I know what can be built from a design. I study at VŠE in Prague and work freelance.",
      code: "I mostly write React, Next.js and TypeScript. I can do the design myself, so I don't wait for finished screens. I study at VŠE in Prague and work freelance.",
    },
    projects: "Projects",
    story: "How it was made",
    items: {
      journeo: {
        what: "Trip planner for groups of friends",
        design: ["Design of the whole app in Figma, from first wireframes to a design system.", "The posts for @journeo.app use the same components."],
        code: ["The site in React, the server in Express and a MariaDB database.", "When two people edit a trip at once, neither overwrites the other."],
      },
      bookd: {
        what: "Booking system for barbers",
        design: ["A calendar for a phone in one hand, plus the logo and brand.", "Owners recolour their page and the app looks after the contrast."],
        code: ["Next.js and Postgres. The database itself refuses two bookings for one slot.", "Customers move or cancel their booking straight from the e-mail."],
      },
      splitee: {
        what: "Bill splitting, made with a friend",
        design: ["All the screens and a look based on a Czech postal order.", "Only people and buttons get colour. Words say who owes whom."],
        code: ["Frontend in Next.js and settling up in as few transfers as possible. A friend wrote the data model.", "Guests who sign in later take over their history."],
      },
      outlay: {
        what: "Subscription tracker",
        design: ["An overview that shows the monthly cost and the next payment right away.", "Every service counts down the days to its payment."],
        code: ["Next.js and Convex, with an e-mail before each payment.", "Different currencies and periods become one monthly amount."],
      },
    },
    work: "Work",
    jobs: [["2026 – now", "Freelance", "Design and development of websites and apps"], ["", "Kluci na zahradu", "Gardening around Ústí, website included"]],
    school: "Education",
    vse: ["2025 – now", "Prague University of Economics and Business (VŠE)", "Applied informatics, bachelor's degree"],
    sps: ["2021 – 2025", "SPŠ Resslova, Ústí nad Labem", "Information technology, final project Journeo"],
    design: "Design",
    code: "Code",
    tools: "Tools",
    langs: "Languages",
    langList: "Czech native, English B2",
    off: "Off work",
    offText: "Basketball since childhood, half marathon in 1:38",
    names: { figma: "Figma", systems: "Design systems", prototypes: "Prototypes", wireframes: "Wireframes", flows: "User flows", brand: "Logos and brand", vse: "VŠE" } as Record<string, string>,
  },
});

export default function Resume() {
  const { language, setLanguage } = useLanguage();
  const c = COPY[language];
  const calm = useReducedMotion();
  const [focus, setFocus] = useState<Focus>("both");
  const [skill, setSkill] = useState<string | null>(null);

  // /cv?for=code&lang=en opens a given version. Read on the client so the page stays static.
   
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = q.get("for") as Focus;
    if (FOCUS.includes(f)) setFocus(f);
    const l = q.get("lang");
    if (l === "cs" || l === "en") setLanguage(l);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
   

  const pick = (f: Focus) => {
    setFocus(f);
    window.history.replaceState(null, "", f === "both" ? "/cv" : `/cv?for=${f}`);
  };
  const name = (id: string) => c.names[id] ?? caseBy(id)?.title ?? id;
  const state = (id: string) => (skill === null ? undefined : USED[skill].includes(id) ? "hit" : "miss");
  const spring = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 260, damping: 30 };

  const skills = (title: string, ids: string[]) => (
    <motion.section layout="position" transition={spring} key={title}>
      <h3>{title}</h3>
      <ul className="cv-skills">
        {ids.map((id) => (
          <li key={id}>
            <button type="button" aria-pressed={skill === id} onClick={() => setSkill(skill === id ? null : id)}>{name(id)}</button>
          </li>
        ))}
      </ul>
    </motion.section>
  );
  const design = skills(c.design, ["figma", "systems", "prototypes", "wireframes", "flows", "brand"]);
  const code = skills(c.code, CODE);
  const row = ([when, what, text]: string[], id?: string) => (
    <div className="cv-row" key={what} data-state={id && state(id)}>
      {when && <small>{when}</small>}
      <h4>{what}</h4>
      <p>{text}</p>
    </div>
  );

  return (
    <div className="live cv">
      <LiveNav />
      <main id="home">
        <div className="cv-desk" style={{ backgroundColor: COLORS[focus] }}>
          <div className="cv-side">
            <h1>{c.title}</h1>
            <fieldset>
              <legend>{c.who}</legend>
              {FOCUS.map((f) => (
                <label key={f}>
                  <input type="radio" name="focus" checked={focus === f} onChange={() => pick(f)} />
                  <span>{c.options[f]}</span>
                </label>
              ))}
            </fieldset>
            <a className="lv-btn lv-btn--solid" href={`/cv/petr-vorlicek-${language}-${focus}.pdf`} download={`Petr-Vorlicek-CV-${language.toUpperCase()}.pdf`}>{c.pdf}</a>
            <div className="cv-hint" data-skill={skill !== null || undefined} aria-live="polite">
              {skill === null ? <p>{c.hint}</p> : (
                <p>
                  <strong>{name(skill)}</strong>
                  <br />
                  {c.used} {USED[skill].map(name).join(", ")}. <button type="button" onClick={() => setSkill(null)}>{c.clear}</button>
                </p>
              )}
            </div>
          </div>

          <article className="cv-sheet">
            <header>
              <Logo />
              <div>
                <h2>Petr Vorlíček</h2>
                <p className="cv-role">{c.role[focus]}</p>
              </div>
              <p className="cv-reach">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <a href="https://vorlos.eu">vorlos.eu</a>
                <a href="https://github.com/PetrVorlos35">github.com/PetrVorlos35</a>
                <span>{c.place}</span>
              </p>
            </header>
            <p className="cv-about">{c.about[focus]}</p>
            <div className="cv-cols">
              <section>
                <h3>{c.projects}</h3>
                {ORDER[focus].map((slug) => {
                  const p = c.items[slug];
                  const study = caseBy(slug)!;
                  const lines = focus === "both" ? [p.design[0], p.code[0]] : p[focus];
                  return (
                    <motion.div layout="position" transition={spring} key={slug} className="cv-project" data-state={state(slug)}>
                      <h4><a href={study.live!} target="_blank" rel="noopener noreferrer">{study.title}</a></h4>
                      <p className="cv-what">{p.what}, <span>{study.live!.replace("https://", "")}</span></p>
                      {lines.map((l) => <p key={l}>{l}</p>)}
                      <Link href={`/projects/${slug}?from=cv`}>{c.story}</Link>
                    </motion.div>
                  );
                })}
              </section>
              <div className="cv-more">
                {focus === "code" ? [code, design] : [design, code]}
                <section>
                  <h3>{c.work}</h3>
                  {c.jobs.map((j) => row(j))}
                </section>
                <section>
                  <h3>{c.school}</h3>
                  {row(c.vse, "vse")}
                  {row(c.sps)}
                </section>
                <section className="cv-small">
                  <p><b>{c.tools}</b> Git, GitHub, Vercel, Claude Code, Cursor</p>
                  <p><b>{c.langs}</b> {c.langList}</p>
                  <p><b>{c.off}</b> {c.offText}</p>
                </section>
              </div>
            </div>
          </article>
        </div>
        <LiveContact />
      </main>
    </div>
  );
}
