import type { Metadata } from "next";
import Privacy from "@/components/live/Privacy";

export const metadata: Metadata = {
  title: "Soukromí · Petr Vorlíček",
  description: "Co vorlos.eu měří, co si ukládá a jak to vypnout.",
  alternates: { canonical: "/soukromi" },
};

export default function PrivacyPage() {
  return <Privacy />;
}
