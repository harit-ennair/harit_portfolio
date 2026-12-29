import type { MetadataRoute } from "next";
import { getContent } from "@/data/content";
import { alternates, localePath, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const languageLinks = (path: string) => ({
  languages: Object.fromEntries(Object.entries(alternates("en", path).languages).map(([key, href]) => [key, siteUrl + href])),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => {
    const { projects, caseStudies } = getContent(locale);
    return [
      { url: siteUrl + localePath(locale, "/"), images: [`${siteUrl}/harit-ennair.webp`], alternates: languageLinks("/") },
      ...projects.map(({ slug, image }) => {
        const path = `/work/${slug}/`;
        const demo = caseStudies[slug].demo;
        return {
          url: siteUrl + localePath(locale, path),
          images: [`${siteUrl}${image.src}`],
          alternates: languageLinks(path),
          ...(demo && { videos: [{ title: demo.label, description: demo.caption, thumbnail_loc: `${siteUrl}${demo.poster}`, content_loc: `${siteUrl}${demo.src}` }] }),
        };
      }),
    ];
  });
}
