import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES, caseBy } from "@/content/cases";
import JsonLd from "@/components/JsonLd";
import { caseData } from "@/lib/site";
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

  const { title, seo } = study;
  const fullTitle = `${title}: případová studie · Petr Vorlíček`;
  return {
    title: fullTitle,
    description: seo,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      images: ["/opengraph-image.png"],
      type: "article",
      url: `/projects/${slug}`,
      title: fullTitle,
      description: seo,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: seo,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseBy(slug);
  if (!study) notFound();
  return <><JsonLd data={caseData(study, study.seo)} /><LiveCase slug={slug} /></>;
}
