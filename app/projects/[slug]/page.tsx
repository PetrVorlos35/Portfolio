import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES, caseBy } from "@/content/cases";
import LiveCase from "@/components/live/LiveCase";

export function generateStaticParams() {
  return CASES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseBy(slug);
  if (!study) return {};

  const { title } = study;
  const { tagline } = study.en;
  const fullTitle = `${title} · Case study · Petr Vorlíček`;
  return {
    title: fullTitle,
    description: tagline,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      images: ["/opengraph-image.png"],
      type: "article",
      url: `/projects/${slug}`,
      title: fullTitle,
      description: tagline,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: tagline,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!caseBy(slug)) notFound();
  return <LiveCase slug={slug} />;
}
