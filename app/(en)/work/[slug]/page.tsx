import { CaseStudyPage } from "@/components/case-study-page";
import { projects } from "@/data/portfolio";
import { caseStudyMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return caseStudyMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <CaseStudyPage locale="en" slug={(await params).slug} />;
}
