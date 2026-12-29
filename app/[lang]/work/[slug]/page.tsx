import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case-study-page";
import { projects } from "@/data/portfolio";
import { isLocale } from "@/lib/i18n";
import { caseStudyMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return isLocale(lang) ? caseStudyMetadata(lang, slug) : {};
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  return <CaseStudyPage locale={lang} slug={slug} />;
}
