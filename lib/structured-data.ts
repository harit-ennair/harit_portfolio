import type { CaseStudy } from "@/data/case-studies";
import { getContent, type Project } from "@/data/content";
import { mainStack } from "@/data/portfolio";
import { localePath, locales, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const home = `${siteUrl}/`;
const personId = `${home}#person`;
const websiteId = `${home}#website`;

export function homeJsonLd(locale: Locale) {
  const { ui, profile, experience, education, projects, skillGroups, faq } = getContent(locale);
  const page = siteUrl + localePath(locale, "/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": websiteId, url: home, name: profile.name, inLanguage: locales, publisher: { "@id": personId } },
      { "@type": "ProfilePage", "@id": `${page}#profile`, url: page, name: `${profile.name}, ${profile.role}`, inLanguage: locale, isPartOf: { "@id": websiteId }, mainEntity: { "@id": personId } },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        description: ui.meta.person,
        url: home,
        image: `${siteUrl}/harit-ennair.webp`,
        email: `mailto:${profile.email}`,
        address: { "@type": "PostalAddress", addressCountry: "MA" },
        hasOccupation: { "@type": "Occupation", name: profile.role, occupationLocation: { "@type": "Country", name: profile.location }, skills: mainStack.join(", ") },
        // The current job is listed first.
        worksFor: { "@type": "Organization", name: experience[0].company },
        alumniOf: { "@type": "EducationalOrganization", name: education[0].school },
        sameAs: [profile.github, profile.linkedin],
        knowsAbout: skillGroups.flatMap((group) => group.items),
      },
      {
        "@type": "FAQPage",
        "@id": `${page}#faq`,
        url: page,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
      },
      {
        "@type": "ItemList",
        name: `${ui.work.heading.join(" ")}, ${profile.name}`,
        itemListElement: projects.map((project, index) => ({ "@type": "ListItem", position: index + 1, name: project.name, url: siteUrl + localePath(locale, `/work/${project.slug}/`) })),
      },
    ],
  };
}

export function projectJsonLd(locale: Locale, project: Project, demo?: CaseStudy["demo"], transcript?: string) {
  const { profile } = getContent(locale);
  const url = siteUrl + localePath(locale, `/work/${project.slug}/`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        "@id": `${url}#project`,
        name: project.name,
        description: project.description,
        url,
        image: `${siteUrl}${project.image.src}`,
        codeRepository: project.url,
        keywords: project.tags.join(", "),
        author: { "@type": "Person", "@id": personId, name: profile.name, url: home },
      },
      ...(demo ? [{
        "@type": "VideoObject",
        "@id": `${url}#video`,
        name: demo.label,
        description: demo.caption,
        thumbnailUrl: `${siteUrl}${demo.poster}`,
        contentUrl: `${siteUrl}${demo.src}`,
        uploadDate: "2026-12-29T17:00:00Z",
        duration: demo.duration,
        // The narration is in English; the translated pages add subtitles.
        inLanguage: "en",
        transcript,
        author: { "@id": personId },
      }] : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name, item: siteUrl + localePath(locale, "/") },
          { "@type": "ListItem", position: 2, name: project.name, item: url },
        ],
      },
    ],
  };
}
