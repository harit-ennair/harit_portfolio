import type { ReactNode } from "react";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { SiteDocument } from "@/components/site-document";
import { isLocale, translatedLocales } from "@/lib/i18n";
import { layoutMetadata } from "@/lib/metadata";
import "../globals.css";

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

// Only Arabic text uses this font, so French pages must not preload it.
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-arabic", preload: false });

export const dynamicParams = false;

export const generateStaticParams = () => translatedLocales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Pick<Props, "params">) {
  const { lang } = await params;
  return isLocale(lang) ? layoutMetadata(lang) : {};
}

export default async function TranslatedLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SiteDocument locale={lang} className={arabic.variable}>{children}</SiteDocument>;
}
