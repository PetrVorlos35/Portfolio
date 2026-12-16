import type { Metadata } from "next";
import Resume from "@/components/live/Resume";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vorlos.eu";
const title = "Petr Vorlíček · CV";
const description =
  "Životopis Petra Vorlíčka, frontend vývojáře a UI/UX designéra z Prahy. Projekty, dovednosti, vzdělání a PDF ke stažení.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cv" },
  openGraph: {
    type: "profile",
    url: `${siteUrl}/cv`,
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
  return <Resume />;
}
