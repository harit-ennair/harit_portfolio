import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { projects } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, images: [`${siteUrl}/harit-ennair.webp`] },
    ...projects.map(({ slug, image }) => {
      const demo = caseStudies[slug].demo;
      return {
        url: `${siteUrl}/work/${slug}/`,
        images: [`${siteUrl}${image.src}`],
        ...(demo && { videos: [{ title: demo.label, description: demo.caption, thumbnail_loc: `${siteUrl}${demo.poster}`, content_loc: `${siteUrl}${demo.src}` }] }),
      };
    }),
  ];
}
