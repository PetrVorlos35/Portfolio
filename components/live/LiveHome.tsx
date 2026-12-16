"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { BigName } from "./Logo";
import { Btn, EMAIL, LiveContact, LiveNav } from "./Shell";
import { nbsp } from "@/lib/nbsp";
import { CASES, caseBy } from "@/content/cases";
import RouteDemo from "./RouteDemo";
import IgStrip from "./IgStrip";
import JourneoDemo from "./JourneoDemo";
import BookdDemo, { SHOP_COLORS } from "./BookdDemo";
import SplitDemo from "./SplitDemo";
import SubsDemo from "./SubsDemo";
import SpecSlider from "./SpecSlider";
import About from "./About";

const COPY = nbsp({
  cs: {
    lead: "Webové aplikace kreslím, programuju a pak je taky provozuju.",
    status: "Pracuju na volné noze a studuju na VŠE v Praze.",
    write: "Napsat mi",
    toy: "Mapa je jen na hraní. Naklikejte si po Evropě trasu a nechte ji zkrátit.",
    jump: "Níž si můžete osahat:",
    story: "Jak to vznikalo",
    open: "Otevřít aplikaci",
    journeo: [
      "Plánovač výletů pro partu. Začal jako maturitní práce, pak jsem ho celý přepsal.",
      "Tohle je jeho kousek. Dopište program, odškrtněte pas nebo přihoďte výdaj v korunách.",
    ],
    social: "Journeo na Instagramu",
    socialText: "Posty pro @journeo.app kreslím ve Figmě ze stejných barev a komponent, jaké má aplikace. Pás jde táhnout a každý post kliknutím prolistovat.",
    bookd: [
      "Rezervace pro barbery. Zákazník si termín vybere sám a barber má celý den v telefonu.",
      "Objednejte se jako zákazník a na druhém telefonu uvidíte, co přijde barberovi. Barvou podniku se přebarví i tahle část stránky.",
    ],
    splitee: [
      "Kdo komu kolik dluží. Základ napsal kamarád, já obrazovky, vzhled podle poštovní složenky a vyrovnání na co nejméně převodů.",
      "Zapište, kdo co platil, a pak utrhněte ústřižek.",
    ],
    outlay: [
      "Hlídá předplatná. Sečte je za měsíc a před každou platbou pošle e-mail.",
      "Zapněte si posilovnu a uvidíte, co udělá s měsícem.",
    ],
    work: "Půlka návrh, půlka kód",
    workText: "Táhněte za úchyt. Vlevo je wireframe, vpravo hotová karta, na kterou jde kliknout.",
    does: [
      ["Návrh", "Obrazovky kreslím ve Figmě, i ty prázdné, chybové a na malém telefonu. Právě tam se aplikace většinou rozbijí."],
      ["Kód", "React, Next.js nebo Astro, TypeScript a databáze, jakou projekt potřebuje. Malý web zvládnu celý sám."],
      ["Po spuštění", "Postarám se o doménu i hosting. A když budete za půl roku chtít něco změnit, napíšete rovnou mně."],
    ],
  },
  en: {
    lead: "I draw web apps, code them, and then keep them running.",
    status: "I work freelance and study in Prague.",
    write: "Write to me",
    toy: "The map is just for fun. Click a route around Europe and have it shortened.",
    jump: "Further down you can try:",
    story: "How it was made",
    open: "Open the app",
    journeo: [
      "A trip planner for groups of friends. It began as my final school project, then I rewrote all of it.",
      "This is a piece of it. Add to the plan, tick off the passport or throw in an expense in crowns.",
    ],
    social: "Journeo on Instagram",
    socialText: "I draw the posts for @journeo.app in Figma from the same colours and components the app uses. Drag the strip, click a post to page through it.",
    bookd: [
      "Bookings for barbers. Customers pick their own time and the barber has the whole day on a phone.",
      "Book as a customer and see on the second phone what the barber gets. The shop colour repaints this part of the page too.",
    ],
    splitee: [
      "Who owes whom. A friend wrote the groundwork; I did the screens, the postal-order look and settling up in as few transfers as possible.",
      "Log who paid for what, then tear off a slip.",
    ],
    outlay: [
      "Keeps an eye on subscriptions. It adds up the month and e-mails you before each payment.",
      "Switch on the gym and see what it does to the month.",
    ],
    work: "Half design, half code",
    workText: "Drag the handle. On the left is the wireframe, on the right the finished card you can click.",
    does: [
      ["Design", "I draw screens in Figma, including the empty ones, the errors and the small phone. That's where apps usually break."],
      ["Code", "React, Next.js or Astro, TypeScript, and whatever database the project needs. A small site I can do entirely on my own."],
      ["After launch", "I take care of the domain and hosting. And when you want something changed six months later, you write straight to me."],
    ],
  },
});

function Project({ slug, text, children, flip, style }: { slug: string; text: string[]; children: ReactNode; flip?: boolean; style?: CSSProperties }) {
  const c = COPY[useLanguage().language];
  const p = caseBy(slug)!;
  return (
    <section id={slug} className={`lv-app lv-app--${slug} ${flip ? "is-flip" : ""}`} style={style}>
      <div className="lv-app__text">
        <h2>{p.title}</h2>
        {text.map((x) => <p key={x}>{x}</p>)}
        <div className="lv-row">
          <Btn href={`/projects/${slug}`} solid>{c.story}</Btn>
          <Btn href={p.live}>{c.open}</Btn>
        </div>
      </div>
      {children}
    </section>
  );
}

export default function LiveHome() {
  const { language } = useLanguage();
  const c = COPY[language];
  const [shop, setShop] = useState(SHOP_COLORS[0].hex);

  return (
    <div className="live">
      <LiveNav home />
      <main id="home">
        <section className="lv-hero">
          <div className="lv-hero__text">
            <h1><BigName /></h1>
            <p className="lv-lead">{c.lead}</p>
            <p className="lv-status">{c.status}</p>
            <div className="lv-row">
              <a className="lv-btn lv-btn--solid" href={`mailto:${EMAIL}`}>{c.write}</a>
            </div>
            <div className="lv-hero__app">
              <p>{c.jump}</p>
              <p className="lv-links">
                {CASES.map((x) => <a key={x.slug} href={`#${x.slug}`}>{x.title}</a>)}
              </p>
            </div>
          </div>
          <RouteDemo note={c.toy} />
        </section>

        <Project slug="journeo" text={c.journeo}><JourneoDemo /></Project>

        <section id="social" className="lv-social">
          <div className="lv-app__text">
            <h2>{c.social}</h2>
            <p>{c.socialText}</p>
            <div className="lv-row"><Btn href="https://www.instagram.com/journeo.app/" solid>@journeo.app</Btn></div>
          </div>
          <IgStrip />
        </section>

        <Project slug="bookd" text={c.bookd} flip style={{ "--shop": shop } as CSSProperties}>
          <BookdDemo color={shop} onColor={setShop} />
        </Project>
        <Project slug="splitee" text={c.splitee}><SplitDemo /></Project>
        <Project slug="outlay" text={c.outlay} flip><SubsDemo /></Project>

        <section id="prace" className="lv-work">
          <div className="lv-work__top">
            <div className="lv-app__text">
              <h2>{c.work}</h2>
              <p>{c.workText}</p>
            </div>
            <SpecSlider />
          </div>
          <dl>
            {c.does.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>

        <About />
        <LiveContact />
      </main>
    </div>
  );
}
