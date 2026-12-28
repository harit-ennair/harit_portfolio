import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, images: [`${siteUrl}/harit-ennair.webp`] },
    ...projects.map(({ slug, image }) => ({ url: `${siteUrl}/work/${slug}/`, images: [`${siteUrl}${image.src}`] })),
  ];
}
