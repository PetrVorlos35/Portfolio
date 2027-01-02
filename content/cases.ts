// Case studies for the "Naživo" design. Facts come from the repos (commits,
// migrations, tests), so keep them in step when a project changes.
import { nbsp } from "@/lib/nbsp";
import type { FIGURES } from "@/components/live/figures";

type Img = { src: string; w: number; h: number; alt: string };
export type Chapter = {
  title: string;
  text: string[];
  /** A word in the text that links out. */
  link?: { word: string; href: string };
  figure?: keyof typeof FIGURES;
  images?: Img[];
};
export type CaseText = {
  tagline: string;
  demo: string;
  /** Phones show only part of some demos. */
  demoSmall?: string;
  /** Something the reader should know before the numbers, e.g. that a brief was an exercise. */
  note?: string;
  facts: [string, string][];
  chapters: Chapter[];
};
/** `seo` is the description in search results, in Czech like the page the crawlers get. */
export type Case = { slug: string; title: string; seo: string; live?: string; repo?: string; /** Public Figma link, shown at the end of the case. */ figma?: string; /** Listed under school projects, not among the apps. */ school?: boolean; cs: CaseText; en: CaseText };

export const CASES: Case[] = nbsp<Case[]>([
  {
    slug: "journeo",
    title: "Journeo",
    seo: "Případová studie plánovače výletů pro partu. Jak vznikl společný program, balení, mapa a rozpočet v cizích měnách. React, Express a MariaDB.",
    live: "https://journeo.vorlos.eu",
    repo: "https://github.com/PetrVorlos35/Journeov2",
    cs: {
      tagline: "Plánovač výletů pro partu. Program, balení, mapa a společné peníze jsou v jednom výletu, ke kterému mají přístup všichni.",
      demo: "Zmenšený výlet s vymyšlenými daty. Přepněte záložku a něco dopište.",
      facts: [["Co jsem dělal", "Návrh, web, server i databázi"], ["Kdy", "Od května 2026, pořád pokračuje"], ["Postaveno na", "React, Express, MariaDB, MapLibre"], ["Stav", "Běží a je zdarma"]],
      chapters: [
        { title: "Od maturity k přepisu", text: ["První Journeo byla moje maturitní práce. V květnu 2026 jsem založil nový repozitář a napsal ho znovu od základu.", "Problém zůstal stejný. Plán výletu je v chatu, útraty v tabulce, rezervace v něčím mailu a den před odjezdem se všichni ptají na to samé."] },
        { title: "Výlet jako zápisník", text: ["Každý den má svoji stránku. Nad ní je pás dnů, vedle záložky na balení, odkazy, mapu a rozpočet.", "Na telefonu se ze záložek stane spodní lišta. Doprostřed jsem dal tlačítko na výdaj, protože ten člověk zapisuje ve stoje u pokladny."], figure: "notebook" },
        { title: "Dva přepisují totéž", text: ["Výlet upravuje víc lidí najednou. Co jeden napíše, ostatním do vteřiny či dvou naskočí samo. Dřív server pozdější uložení odmítl a člověk musel svou změnu napsat znovu.", "Každý výlet má číslo verze. Když někdo ukládá ze starší, třeba po cestě bez signálu, Journeo jeho změny spojí s těmi novými. Na různých řádcích platí obě, na stejném zůstanou pod sebou a parta si vybere."], figure: "conflict" },
        { title: "Peníze v cizí měně", text: ["Výdaj jde zapsat ve třiceti měnách. Přepočítá se kurzem Evropské centrální banky ze dne, kdy vznikl, takže stará večeře nezdraží, když se pohne kurz.", "Na konci Journeo navrhne, kdo komu kolik pošle. Samo peníze neposílá."], figure: "money" },
        { title: "Stěhování na vlastní server", text: ["Do konce listopadu běželo Journeo na Vercelu. Teď běží na mém serveru ve Frankfurtu. Nová verze se nasadí sama po nahrání kódu na GitHub a databáze se každou noc zálohuje.", "Přihlášení jsem psal taky sám: heslo, účet Google a jednorázový kód do e-mailu."] },
        { title: "Co přijde teď", text: ["Píšu mobilní aplikaci v Expu. Do té doby jde web přidat na plochu telefonu a celý výlet stáhnout do PDF pro chvíle bez signálu."] },
      ],
    },
    en: {
      tagline: "A trip planner for groups of friends. The plan, packing, map and shared money live in one trip that everyone can open.",
      demo: "A miniature trip with made-up data. Switch a tab and add something.",
      facts: [["What I did", "Design, web, server and database"], ["When", "Since May 2026, still going"], ["Built with", "React, Express, MariaDB, MapLibre"], ["Status", "Live and free"]],
      chapters: [
        { title: "From school project to rewrite", text: ["The first Journeo was my final school project. In May 2026 I opened a new repository and wrote it again from scratch.", "The problem stayed the same. The plan is in a chat, the spending in a spreadsheet, the booking in somebody's inbox, and the day before you leave everyone asks the same question."] },
        { title: "A trip as a notebook", text: ["Each day has its own page. Above it is a strip of days, beside it tabs for packing, links, the map and the budget.", "On a phone the tabs become a bottom bar. I put the expense button in the middle, because people log expenses standing at the till."], figure: "notebook" },
        { title: "Two people, one edit", text: ["Several people edit a trip at once. What one of them writes shows up for the others by itself within a second or two. The server used to refuse the later save, and that person had to type their change again.", "Every trip has a version number. When someone saves from an older one, say after a ride without signal, Journeo merges their changes with the new ones. On different lines both apply; on the same line both stay, one under the other, and the group picks."], figure: "conflict" },
        { title: "Money in foreign currencies", text: ["An expense can be in any of thirty currencies. It is converted at the European Central Bank rate for the day it happened, so an old dinner doesn't get pricier when the rate moves.", "At the end Journeo suggests who sends what to whom. It doesn't move any money itself."], figure: "money" },
        { title: "Moving to my own server", text: ["Until the end of November Journeo ran on Vercel. Now it runs on my server in Frankfurt. A new version deploys itself after a push to GitHub and the database is backed up every night.", "I wrote the sign-in myself too: password, Google account and a one-time code by e-mail."] },
        { title: "What's next", text: ["I'm writing a mobile app in Expo. Until then the site can be added to a phone's home screen, and the whole trip downloads as a PDF for places without signal."] },
      ],
    },
  },
  {
    slug: "bookd",
    title: "bookd",
    seo: "Případová studie rezervačního systému pro barbery. Kalendář na telefon do jedné ruky a stránka, kterou si podnik obarví po svém. Next.js a Postgres.",
    live: "https://bookd.cz",
    cs: {
      tagline: "Rezervační systém pro barbery a další lidi, kteří prodávají svůj čas.",
      demo: "Zkrácená rezervace ve vymyšleném podniku. Objednejte se na prvním telefonu, na druhém to uvidí barber.",
      demoSmall: "Zkrácená rezervace ve vymyšleném podniku. Zkuste se objednat.",
      facts: [["Co jsem dělal", "Návrh, kód, značku i provoz"], ["Kdy", "Od prosince 2026"], ["Postaveno na", "Next.js, TypeScript, Postgres, Drizzle"], ["Stav", "Běží, registrace na pozvání"]],
      chapters: [
        { title: "Telefon v jedné ruce", text: ["bookd píšu pro dva barbery z Ústí. Mezi klienty mají pár vteřin a jednu volnou ruku a podle toho vypadá kalendář.", "Nahoře je, kolik dnes vydělají a kde mají díru. Pod tím člověk, který právě sedí na křesle, a dvě velká tlačítka: Hotovo a Nepřišel."], figure: "chair" },
        { title: "Dva lidi, jeden termín", text: ["Ověřit volno v aplikaci nestačí, když dva lidé kliknou ve stejnou vteřinu. Poslední slovo má databáze.", "V Postgresu je pravidlo, že se rezervace jednoho barbera nesmí překrývat. Druhý zápis spadne a zákazník si vybere jiný čas.", "Barberovi se nová rezervace objeví v kalendáři sama. Když zrovna někoho objednává po telefonu a vybraný čas mezitím zmizí, formulář ho upozorní, aby ho neslíbil dvakrát."], figure: "race" },
        { title: "Barvu si vybere majitel", text: ["Každý podnik má vlastní stránku a vlastní barvu. Někdo si vybere světle žlutou a bílý text na ní pak nikdo nepřečte.", "bookd proto barvu ztmavuje po malých krocích, dokud kontrast nevyjde aspoň na 4,5 : 1. Testy to hlídají ve všech kombinacích stylů."], figure: "contrast" },
        { title: "Různé podniky, jedna aplikace", text: ["Barbershop a nehtové studio nechtějí vypadat stejně. Majitel si vybere styl, písmo, rohy a pořadí sekcí a vedle toho vidí živý náhled.", "Zákazník si nezakládá účet. Vybere službu, den a čas, nechá kontakt a z odkazu v e-mailu může termín přesunout nebo zrušit."], figure: "styles" },
        { title: "Logo je rozvrh", text: ["Dvě o uprostřed jména jsou dva termíny. Plné je obsazené, prázdné volné. Samotná dvojice slouží jako ikona aplikace.", "Jak vznikl název, tři směry loga a celá identita, ukazuje rozbor značky."], figure: "logo", link: { word: "rozbor značky", href: "/projects/bookd/brand" } },
        { title: "Co ještě chybí", text: ["Registrace je zatím na pozvání, aby si první podniky mohly všechno v klidu vyzkoušet. Platby v aplikaci ještě nejsou."] },
      ],
    },
    en: {
      tagline: "A booking system for barbers and other people who sell their time.",
      demo: "A shortened booking at a made-up shop. Book on the first phone, the barber sees it on the second.",
      demoSmall: "A shortened booking at a made-up shop. Try booking a time.",
      facts: [["What I did", "Design, code, brand and hosting"], ["When", "Since December 2026"], ["Built with", "Next.js, TypeScript, Postgres, Drizzle"], ["Status", "Live, invite only"]],
      chapters: [
        { title: "A phone in one hand", text: ["I'm writing bookd for two barbers from Ústí. Between clients they have a few seconds and one free hand, and the calendar is shaped by that.", "At the top is what they'll earn today and where the gap is. Below it the person in the chair right now and two big buttons: Done and No-show."], figure: "chair" },
        { title: "Two people, one slot", text: ["Checking availability in the app isn't enough when two people tap in the same second. The database has the last word.", "Postgres holds a rule that one barber's bookings can't overlap. The second insert fails and the customer picks another time.", "A new booking appears in the barber's calendar by itself. If he is booking someone over the phone and the chosen time goes meanwhile, the form warns him so he doesn't promise it twice."], figure: "race" },
        { title: "The owner picks the colour", text: ["Every shop has its own page and its own colour. Someone will pick light yellow, and nobody can read white text on that.", "So bookd darkens the colour in small steps until the contrast reaches at least 4.5 : 1. Tests check it for every combination of styles."], figure: "contrast" },
        { title: "Different shops, one app", text: ["A barbershop and a nail studio don't want to look alike. The owner picks a style, typeface, corners and section order, with a live preview alongside.", "Customers don't create an account. They pick a service, day and time, leave a contact, and can move or cancel from the link in the e-mail."], figure: "styles" },
        { title: "The logo is a schedule", text: ["The two o's in the name are two appointments. The full one is booked, the empty one is free. On their own they are the app icon.", "How the name, three logo directions and the whole identity came about is in the brand breakdown."], figure: "logo", link: { word: "brand breakdown", href: "/projects/bookd/brand" } },
        { title: "What's still missing", text: ["Sign-up is by invitation for now, so the first shops can try everything in peace. There are no payments in the app yet."] },
      ],
    },
  },
  {
    slug: "splitee",
    title: "Splitee",
    seo: "Případová studie aplikace na dělení výdajů mezi kamarády. Vzhled podle poštovní složenky a vyrovnání na co nejméně převodů. Next.js a Convex.",
    live: "https://splitee.vorlos.eu",
    repo: "https://github.com/PetrVorlos35/splitee",
    cs: {
      tagline: "Dělení výdajů v partě, které vypadá jako poštovní složenka.",
      demo: "Přidejte pár výdajů a pak utrhněte ústřižek.",
      facts: [["Co jsem dělal", "Obrazovky, vzhled, hosty a vyrovnání"], ["Kdy", "Září 2026"], ["Postaveno na", "Next.js, Convex, Vitest"], ["Stav", "Běží na telefonu i z plochy"]],
      chapters: [
        { title: "Základ napsal Dejny", text: ["Splitee není celé moje. Kamarád Dejny navrhl datový model, výpočet podílů a napsal k nim testy.", "Já jsem na hotový backend postavil obrazovky pro výdaje a dluhy, vymyslel vzhled, přidal hosty a nové vyrovnání. S jeho souhlasem provozuju vlastní verzi."], figure: "credit", link: { word: "Dejny", href: "https://dejny.eu" } },
        { title: "Složenka", text: ["Výdaj je vyplněný řádek tiskopisu, dluh je ústřižek s perforací. Když ho vyrovnáte, utrhne se.", "Barvy mají jen lidé a tlačítka. Jestli dlužíte, nebo dluží vám, poznáte ze slov a znaménka, takže to funguje i pro toho, kdo nerozezná červenou od zelené."], figure: "slip" },
        { title: "Sto korun na tři", text: ["Beze zbytku to nejde. Částky se proto ukládají jako celé haléře a ty zbylé dostanou první lidé v pořadí. Součet pak vždycky sedí.", "Tohle je Dejnyho část a celé vyrovnání na ní stojí."], figure: "cents" },
        { title: "Míň převodů", text: ["Nejdřív se spočítá, kdo je celkem v plusu a kdo v minusu. Potom aplikace hledá dvojice, které se vyruší přesně. Zbytek doplatí největší dlužník největšímu věřiteli.", "Pěti lidem tak stačí nejvýš čtyři převody. Občas pošlete peníze někomu, s kým jste nic neplatili, proto jde rozkliknout, proč to tak vyšlo."], figure: "net" },
        { title: "Jeden se vždycky nezaregistruje", text: ["Přidáte ho jménem jako hosta a píšete výdaje za něj. Když se později přihlásí, převezme si svoji historii.", "Přepis hosta na skutečný účet proběhne najednou ve všech výdajích i platbách. Buď se povede celý, nebo vůbec."], figure: "guest" },
      ],
    },
    en: {
      tagline: "Bill splitting for a group of friends that looks like a Czech postal order.",
      demo: "Add a few expenses, then tear off a slip.",
      facts: [["What I did", "Screens, look, guests and settling up"], ["When", "September 2026"], ["Built with", "Next.js, Convex, Vitest"], ["Status", "Live, installs to the home screen"]],
      chapters: [
        { title: "Dejny laid the groundwork", text: ["Splitee isn't all mine. My friend Dejny designed the data model, the share calculations and the tests for them.", "On top of his finished backend I built the expense and debt screens, came up with the look, and added guests and a new way of settling up. I run my own version with his blessing."], figure: "credit", link: { word: "Dejny", href: "https://dejny.eu" } },
        { title: "The postal order", text: ["An expense is a filled-in line on a form, a debt is a perforated slip. Settle it and it tears off.", "Only people and buttons get colour. Whether you owe or are owed is in the words and the sign, so it also works for someone who can't tell red from green."], figure: "slip" },
        { title: "A hundred crowns by three", text: ["It doesn't divide. So amounts are stored as whole hellers and the leftover ones go to the first people in order. The total always adds up.", "This is Dejny's part, and all of the settling up rests on it."], figure: "cents" },
        { title: "Fewer transfers", text: ["First it works out who is up and who is down overall. Then it looks for pairs that cancel out exactly. For the rest, the biggest debtor pays the biggest creditor.", "Five people need four transfers at most. Sometimes you pay someone you never shared a bill with, so you can open an explanation of why."], figure: "net" },
        { title: "Somebody never signs up", text: ["Add them by name as a guest and log expenses for them. If they sign in later, they take over their history.", "Turning a guest into a real account happens in one go across all expenses and payments. It either works completely or not at all."], figure: "guest" },
      ],
    },
  },
  {
    slug: "outlay",
    title: "Outlay",
    seo: "Případová studie přehledu předplatných. Sečte, kolik stojí měsíc, a před každou platbou pošle e-mail. Next.js a Convex.",
    live: "https://outlay.vorlos.eu",
    repo: "https://github.com/PetrVorlos35/outlay",
    cs: {
      tagline: "Přehled předplatných, který se ozve dřív, než vám odejdou peníze.",
      demo: "Služby i ceny jsou vymyšlené. Vypínejte a zapínejte.",
      facts: [["Co jsem dělal", "Návrh, web i backend"], ["Kdy", "Od června 2026"], ["Postaveno na", "Next.js, Convex, next-intl"], ["Stav", "Běží česky i anglicky"]],
      chapters: [
        { title: "Minuta na založení", text: ["Předplatné si člověk založí za minutu a pak na něj zapomene. Outlay je ukáže všechna pohromadě, spočítá měsíc a u každého odpočítává dny do další platby."], figure: "minute" },
        { title: "Týden, měsíc, rok", text: ["Každá služba účtuje jinak a některé v eurech nebo dolarech. Aby šly sečíst, převádí se všechno na měsíc a na jednu měnu."], figure: "cycles" },
        { title: "Jeden e-mail, ne tři", text: ["Sami si zvolíte, kolik dní předem chcete o platbě vědět. Když jich na jeden den vychází víc, přijdou v jednom e-mailu.", "Outlay si u každého předplatného pamatuje, ke kterému datu už psal, takže stejnou platbu nepřipomíná každý den znovu."], figure: "mail" },
        { title: "Tiché zdražení", text: ["Když u služby změníte cenu, Outlay si nechá i tu starou a ukáže rozdíl. O stovku dražší hudba se tak neztratí v součtu."], figure: "hike" },
        { title: "Schválně jinak než Journeo", text: ["V Journeu jsem si server psal sám. Tady jsem chtěl zkusit opak, proto Convex: data se v prohlížeči obnovují sama a schéma, funkce i přihlášení jsou v jednom projektu.", "Nemusel jsem psát API ani hlídat, kdy se mají data načíst znovu. Cenou je, že aplikace stojí na jedné cizí službě."], figure: "sync" },
      ],
    },
    en: {
      tagline: "A list of your subscriptions that speaks up before the money leaves.",
      demo: "Services and prices are made up. Switch them on and off.",
      facts: [["What I did", "Design, web and backend"], ["When", "Since June 2026"], ["Built with", "Next.js, Convex, next-intl"], ["Status", "Live in Czech and English"]],
      chapters: [
        { title: "A minute to sign up", text: ["You start a subscription in a minute and then forget about it. Outlay shows all of them together, adds up the month and counts the days to each next payment."], figure: "minute" },
        { title: "Week, month, year", text: ["Every service bills differently, some in euros or dollars. To add them up, everything is converted to a month and to one currency."], figure: "cycles" },
        { title: "One e-mail, not three", text: ["You choose how many days ahead you want to know about a payment. If several fall on one day, they arrive in one e-mail.", "For each subscription Outlay remembers which date it already wrote about, so it doesn't remind you of the same payment every day."], figure: "mail" },
        { title: "Quiet price rises", text: ["When you change a price, Outlay keeps the old one and shows the difference. Music that got a hundred crowns dearer doesn't vanish in the total."], figure: "hike" },
        { title: "The opposite of Journeo on purpose", text: ["For Journeo I wrote the server myself. Here I wanted to try the opposite, hence Convex: data refreshes in the browser by itself, and the schema, functions and sign-in sit in one project.", "I didn't have to write an API or track when to reload data. The price is that the app rests on one outside service."], figure: "sync" },
      ],
    },
  },
  {
    slug: "csfd",
    title: "ČSFD",
    seo: "Případová studie školního redesignu ČSFD. Od osmi skic k prototypu, který pomůže vybrat film na večer. Koncept, obrazovky a prototyp ve Figmě.",
    school: true,
    figma: "https://www.figma.com/proto/u8Bc9weWAGXei6IGvq4lIV/Semestralka?page-id=180%3A659&node-id=180-1332&starting-point-node-id=180%3A1332&scaling=scale-down-width",
    cs: {
      tagline: "Školní redesign filmové databáze. Hlavní otázka byla, co pustit v pátek večer, aby vybírání netrvalo déle než film.",
      note: "Zadání bylo cvičné a čísla z výzkumu v něm jsou vymyšlená. S ČSFD projekt není nijak spojený.",
      demo: "Zmenšený prototyp s vymyšlenými filmy. Vyberte, kdo se dívá, a pak třikrát rozhodněte.",
      facts: [["Co jsem dělal", "Koncept, obrazovky i prototyp"], ["Kdy", "Říjen až prosinec 2026"], ["Postaveno na", "Figma, shadcn/ui"], ["Stav", "Odevzdaný studentský koncept"]],
      chapters: [
        { title: "Osm nápadů za osm minut", text: ["V zadání byl táta, který s dětmi každý pátek půl hodiny hledá film. Na jeho problém jsem nakreslil osm skic, na každou byla minuta. Krásné nejsou, ale o to v tu chvíli nejde.", "Dál šly tři. Než se podíváte které, zkuste vybrat sami."], figure: "sketches" },
        { title: "Nejdřív hvězdy, potom účet", text: ["Podle zadání lidé hodnotí hned po filmu, nebo vůbec. A registrační formulář jich 61 % nedokončí.", "Hodnocení se proto uloží hned do prohlížeče. Účet návrh nabídne až ve chvíli, kdy je co ztratit."], figure: "rate" },
        { title: "Jen to, co si můžu pustit", text: ["Tip na film, který nemám kde pustit, je k ničemu. Služby se proto zaškrtnou jednou a platí pro celý web."], figure: "services" },
        { title: "Co bych dnes udělal jinak", text: ["Začal bych telefonem. Podle zadání z něj chodí 68 % lidí a já mám všechny obrazovky pro počítač.", "A dal bych prototyp do ruky někomu, kdo v pátek opravdu vybírá film. Zatím nevím, jestli by souboj dvou filmů hádku u televize skutečně ukončil."] },
        { title: "Projděte si ho celý", text: ["Tohle je prototyp, který jsem na konci semestru odevzdal a obhajoval. Začíná třemi otázkami a dovede vás až k filmu na večer.", "Mně z něj zůstalo hlavně pořadí: nejdřív člověk a jeho pátek večer, teprve potom obrazovky."], figure: "proto" },
      ],
    },
    en: {
      tagline: "A school redesign of a Czech film database. The main question was what to play on a Friday night without choosing for longer than the film runs.",
      note: "The brief was an exercise and its research numbers are made up. The project has no connection to ČSFD.",
      demo: "A miniature prototype with made-up films. Choose who's watching, then decide three times.",
      facts: [["What I did", "Concept, screens and prototype"], ["When", "October to December 2026"], ["Built with", "Figma, shadcn/ui"], ["Status", "A finished student concept"]],
      chapters: [
        { title: "Eight ideas in eight minutes", text: ["The brief had a dad who spends half an hour every Friday looking for a film with his kids. I drew eight sketches for his problem, with a minute for each. They aren't pretty, but that isn't the point at that stage.", "Three went further. Before you see which, try picking your own."], figure: "sketches" },
        { title: "Stars first, account later", text: ["According to the brief, people rate a film right after watching or not at all. And 61% never finish the sign-up form.", "So the rating is saved in the browser straight away. The design offers an account only once there is something to lose."], figure: "rate" },
        { title: "Only what I can play", text: ["A tip for a film I have nowhere to watch is useless. So you tick your services once and the whole site respects it."], figure: "services" },
        { title: "What I'd do differently", text: ["I'd start with the phone. According to the brief 68% of visits come from one, and all my screens are for a computer.", "And I'd hand the prototype to someone who really is choosing a film on a Friday. I don't know yet whether two films head to head would settle the argument on the sofa."] },
        { title: "Click through all of it", text: ["This is the prototype I handed in and presented at the end of term. It is in Czech, starts with three questions and takes you all the way to tonight's film.", "What stayed with me is the order: first the person and their Friday night, and only then the screens."], figure: "proto" },
      ],
    },
  },
]);
export const caseBy = (slug: string) => CASES.find((c) => c.slug === slug);
/** Running apps, without school projects. */
export const APPS = CASES.filter((c) => !c.school);
