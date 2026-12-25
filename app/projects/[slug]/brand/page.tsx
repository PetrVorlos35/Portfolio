import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Onest } from "next/font/google";
import BookdBrand from "@/components/live/brand/BookdBrand";
import "./brand.css";

const onest = Onest({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "800"], variable: "--font-onest" });

// Only bookd has a brand breakdown for now.
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ slug: "bookd" }];
}

const TITLE = "bookd: rozbor značky · Petr Vorlíček";
const DESCRIPTION = "Jak vznikl název, logo a identita rezervačního systému bookd. Logo kreslené z kružnic a čar, plné o je obsazený termín, prázdné volné.";

const OG = { url: "/bookd-brand-og.png", width: 1200, height: 630, alt: "Logo bookd: plné o je obsazený termín, prázdné volný" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/projects/bookd/brand" },
  openGraph: { images: [OG], type: "article", url: "/projects/bookd/brand", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG] },
};

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== "bookd") notFound();
  return (
    <div className={onest.variable}>
      <BookdBrand />
    </div>
  );
}
