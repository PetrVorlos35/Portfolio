import { CASES } from "@/content/cases";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

/** A short plain summary for AI assistants, in English because the pages are served in Czech. */
export function GET() {
  const text = `# Petr Vorlíček

> Frontend developer and UI/UX designer from the Czech Republic (Prague and Ústí nad Labem). He designs websites and apps in Figma and then codes them himself, mostly in React, Next.js and TypeScript. Works freelance and studies applied informatics at VŠE in Prague.

Available for websites, web apps and redesigns of older sites. Contact: petr@vorlos.eu. Speaks Czech and English (B2).

## Projects

${CASES.map((c) => `- [${c.title}](${SITE}/projects/${c.slug}): ${c.en.tagline} ${c.live ? `Live at ${c.live}` : c.en.note}`).join("\n")}

## More

- [bookd brand breakdown](${SITE}/projects/bookd/brand): how the name, logo and identity of the booking system came about
- [CV](${SITE}/cv): projects, skills, education, PDF in Czech and English
- [GitHub](https://github.com/PetrVorlos35)
- [LinkedIn](https://www.linkedin.com/in/petr-vorlicek)
`;
  return new Response(text.replace(/\u00a0/g, " "), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
