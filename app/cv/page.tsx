import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { SITE, cvData } from "@/lib/site";
import Resume from "@/components/live/Resume";

const title = "Životopis · Petr Vorlíček, frontend vývojář a UI/UX designér";
const description =
  "Životopis Petra Vorlíčka, frontend vývojáře a UI/UX designéra z Prahy. Projekty, dovednosti, vzdělání a PDF ke stažení.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cv" },
  openGraph: {
    type: "profile",
    url: `${SITE}/cv`,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function CVPage() {
  return <><JsonLd data={cvData} /><Resume /></>;
}
