import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Mona_Sans } from "next/font/google";
import "./globals.css";
import "./styles-live.css";
import Analytics from "@/components/Analytics";
import Consent from "@/components/live/Consent";
import { LanguageProvider } from "@/context/LanguageContext";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-dm-sans",
});

const mona = Mona_Sans({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-mona" });
const jetbrains = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-jetbrains" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vorlos.eu";
const title = "Petr Vorlíček · Frontend Developer & UI/UX Designer";
const description =
  "Portfolio frontend vývojáře a UI/UX designéra z Prahy — návrh i kód, od nápadu po pixel.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Petr Vorlíček",
    title,
    description,
    locale: "cs_CZ",
    // og:image is supplied by app/opengraph-image.png (file-based convention)
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    // twitter:image is supplied by app/twitter-image.png
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`${dmSans.variable} ${mona.variable} ${jetbrains.variable}`}>
      <body className={`${dmSans.className} bg-white text-black antialiased w-full overflow-x-hidden`}>
        <LanguageProvider>
          <a href="#home" className="skip-link">Skip to content</a>
          {/* Own cookie-less tracking (lib/analytics.ts), served by the VPS. */}
          <Analytics />
          {children}
          <Consent />
        </LanguageProvider>
      </body>
    </html>
  );
}