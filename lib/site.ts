/** The one address of the site. The server redirects vorlos.eu to www, so every canonical link must say www. */
export const SITE = "https://www.vorlos.eu";

const PERSON = `${SITE}/#petr`;

/** Who the site is about, for search engines and AI assistants. Everything here is also said on the pages. */
const person = {
  "@type": "Person",
  "@id": PERSON,
  name: "Petr Vorlíček",
  url: SITE,
  image: `${SITE}/opengraph-image.png`,
  email: "mailto:petr@vorlos.eu",
  jobTitle: ["Frontend vývojář", "UI/UX designér"],
  description: "Navrhuje a programuje weby a aplikace na volné noze. Studuje aplikovanou informatiku na VŠE v Praze.",
  homeLocation: { "@type": "Place", name: "Praha a Ústí nad Labem, Česko" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Vysoká škola ekonomická v Praze", url: "https://www.vse.cz" },
  alumniOf: { "@type": "EducationalOrganization", name: "SPŠ Resslova, Ústí nad Labem" },
  knowsLanguage: ["cs", "en"],
  knowsAbout: ["UI design", "UX design", "Figma", "Design systems", "React", "Next.js", "TypeScript", "Astro", "SQL"],
  sameAs: ["https://github.com/PetrVorlos35", "https://www.linkedin.com/in/petr-vorlicek", "https://instagram.com/petr.vorel35"],
};

export const homeData = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    { "@type": "WebSite", "@id": `${SITE}/#web`, url: SITE, name: "Petr Vorlíček", inLanguage: ["cs", "en"], publisher: { "@id": PERSON } },
  ],
};

export const cvData = { "@context": "https://schema.org", "@type": "ProfilePage", url: `${SITE}/cv`, inLanguage: "cs", mainEntity: person };

export const caseData = (p: { slug: string; title: string; live?: string; repo?: string }, description: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: `${p.title}: případová studie`,
      description,
      url: `${SITE}/projects/${p.slug}`,
      image: `${SITE}/opengraph-image.png`,
      inLanguage: "cs",
      author: { "@type": "Person", "@id": PERSON, name: "Petr Vorlíček", url: SITE },
      // A school concept has no running app to point at.
      ...(p.live ? { about: { "@type": "WebApplication", name: p.title, url: p.live, ...(p.repo ? { sameAs: p.repo } : {}) } } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Petr Vorlíček", item: SITE },
        { "@type": "ListItem", position: 2, name: p.title, item: `${SITE}/projects/${p.slug}` },
      ],
    },
  ],
});
