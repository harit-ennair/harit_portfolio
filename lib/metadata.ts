import type { Metadata } from "next";
import { getContent } from "@/data/content";
import { alternates, fill, languages, localePath, locales, type Locale } from "@/lib/i18n";
import { bingVerification, googleVerification, siteUrl } from "@/lib/site";

const openGraph = (locale: Locale, title: string, description: string, path: string) => {
  const { profile } = getContent(locale);
  return {
    title,
    description,
    url: localePath(locale, path),
    siteName: profile.name,
    locale: languages[locale].og,
    alternateLocale: locales.filter((item) => item !== locale).map((item) => languages[item].og),
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` }],
  };
};

/** Defaults for every page of one language. */
export function layoutMetadata(locale: Locale): Metadata {
  const { ui, profile } = getContent(locale);
  const { title, description } = ui.meta;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${profile.name}` },
    description,
    authors: [{ name: profile.name, url: siteUrl }],
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    verification: { google: googleVerification || undefined, other: bingVerification ? { "msvalidate.01": bingVerification } : undefined },
    openGraph: { ...openGraph(locale, title, description, "/"), type: "website" },
    twitter: { card: "summary_large_image" },
  };
}

export const homeMetadata = (locale: Locale): Metadata => ({ alternates: alternates(locale, "/") });

export function caseStudyMetadata(locale: Locale, slug: string): Metadata {
  const { ui, profile, projects } = getContent(locale);
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const path = `/work/${slug}/`;
  const description = fill(ui.meta.caseStudy, { description: project.description });
  return {
    title: project.seoTitle,
    description,
    alternates: alternates(locale, path),
    openGraph: { ...openGraph(locale, `${project.seoTitle} | ${profile.name}`, description, path), type: "article" },
  };
}
