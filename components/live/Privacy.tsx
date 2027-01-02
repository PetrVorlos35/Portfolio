"use client";

import { useSyncExternalStore } from "react";
import { nbsp } from "@/lib/nbsp";
import { useLanguage } from "@/context/LanguageContext";
import { choice, decide, onChoice } from "@/lib/consent";
import { EMAIL, LiveNav } from "./Shell";

const COPY = nbsp({
  cs: {
    title: "Soukromí",
    lead: "Co se o vás na tomhle webu dozvím a jak to vypnout. Za web i data odpovídám já, Petr Vorlíček.",
    clarity: ["Heatmapa a nahrávky", [
      "Když to povolíte, spustí se Microsoft Clarity. Zaznamená, kam klikáte, jak scrollujete, odkud jste přišli a jaké máte zařízení i jazyk. Text, který píšete do políček, skryje.",
      "Data zpracovává Microsoft, i v USA. Nahrávky drží 30 dní, heatmapy a označené nahrávky 9 měsíců. Pro reklamu jsem jejich použití zakázal.",
      "Clarity ukládá cookies _clck a _clsk, podle kterých pozná, že jde o stejnou návštěvu. Microsoft může použít i své vlastní cookies CLID, MUID, MR, SM a ANONCHK.",
    ]],
    state: { granted: "Teď to máte povolené.", denied: "Teď to máte odmítnuté.", unset: "Zatím jste nevybrali, takže se nic nenahrává.", off: "Na tomhle zařízení je měření vypnuté." },
    no: "Odmítnout", yes: "Povolit",
    rest: [
      ["Počítání návštěv", [
        "Návštěvy počítám na vlastním serveru ve Frankfurtu a bez cookies. Uloží se stránka, odkud jste přišli, země, typ zařízení a prohlížeč. IP adresu neukládám a druhý den už nepoznám, že jste to vy.",
        "Dělám to proto, abych věděl, jestli web někdo čte (oprávněný zájem). Záznamy mažu po 400 dnech. Pokud to nechcete, otevřete jednou vorlos.eu/?notrack=1 a na tomhle zařízení se přestane měřit všechno.",
      ]],
      ["Co si web pamatuje u vás", ["V prohlížeči zůstane zvolený jazyk a vaše odpověď o nahrávání."]],
      ["Prototyp z Figmy", ["Na stránce projektu ČSFD je vložený prototyp přímo z Figmy. Jakmile k němu doscrollujete, Figma uvidí vaši IP adresu a může si uložit vlastní cookies. Na telefonu se nenačítá."]],
      ["Když mi napíšete", ["E-mail použiju jen k tomu, abych vám odpověděl a domluvili jsme se na práci."]],
      ["Vaše práva", ["Můžete chtít vědět, co o vás mám, nechat to opravit nebo smazat a vznést námitku. Stačí napsat na petr@vorlos.eu. Stížnost přijímá Úřad pro ochranu osobních údajů, uoou.gov.cz."]],
    ],
    date: "Platí od 2. ledna 2027.",
  },
  en: {
    title: "Privacy",
    lead: "What this site learns about you and how to turn it off. I, Petr Vorlíček, am responsible for the site and the data.",
    clarity: ["Heatmaps and recordings", [
      "If you allow it, Microsoft Clarity starts. It records where you click, how you scroll, where you came from and what device and language you use. Text you type into fields is hidden.",
      "Microsoft processes the data, in the USA as well. Recordings are kept for 30 days, heatmaps and labelled recordings for 9 months. I have switched off their use for advertising.",
      "Clarity stores the cookies _clck and _clsk to tell that it is the same visit. Microsoft may also use its own cookies CLID, MUID, MR, SM and ANONCHK.",
    ]],
    state: { granted: "You currently allow it.", denied: "You have declined it.", unset: "You haven't chosen yet, so nothing is being recorded.", off: "Measuring is switched off on this device." },
    no: "Decline", yes: "Allow",
    rest: [
      ["Counting visits", [
        "I count visits on my own server in Frankfurt, without cookies. It stores the page, where you came from, the country, device type and browser. I don't store IP addresses, and the next day I can't tell it's you.",
        "I do it to know whether anyone reads the site (legitimate interest). Records are deleted after 400 days. If you'd rather not be counted, open vorlos.eu/?notrack=1 once and everything stops on this device.",
      ]],
      ["What the site remembers on your side", ["Your browser keeps the chosen language and your answer about recordings."]],
      ["The Figma prototype", ["The ČSFD project page has a prototype embedded straight from Figma. Once you scroll to it, Figma sees your IP address and may store its own cookies. It doesn't load on phones."]],
      ["When you write to me", ["I use your e-mail only to reply and to agree on the work."]],
      ["Your rights", ["You can ask what I have about you, have it corrected or deleted, and object. Just write to petr@vorlos.eu. Complaints go to the Czech Office for Personal Data Protection, uoou.gov.cz."]],
    ],
    date: "Valid from 2 January 2027.",
  },
});

export default function Privacy() {
  const c = COPY[useLanguage().language];
  const now = useSyncExternalStore(onChoice, choice, () => "unset" as const);
  const [title, text] = c.clarity as [string, string[]];
  return (
    <div className="live pv">
      <LiveNav />
      <main id="home">
        <h1>{c.title}</h1>
        <p className="pv-lead">{c.lead}</p>
        <section>
          <h2>{title}</h2>
          {text.map((x) => <p key={x}>{x}</p>)}
          <div className="pv-pick">
            <p aria-live="polite">{c.state[now]}</p>
            {now !== "off" && (
              <div>
                <button type="button" aria-pressed={now === "denied"} onClick={() => decide("denied")}>{c.no}</button>
                <button type="button" aria-pressed={now === "granted"} onClick={() => decide("granted")}>{c.yes}</button>
              </div>
            )}
          </div>
        </section>
        {(c.rest as [string, string[]][]).map(([h, ps]) => (
          <section key={h}><h2>{h}</h2>{ps.map((x) => <p key={x}>{x}</p>)}</section>
        ))}
        <p id="kontakt"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />{c.date}</p>
      </main>
    </div>
  );
}
