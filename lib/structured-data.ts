import type { CaseStudy } from "@/data/case-studies";
import { faq } from "@/data/faq";
import { education, experience, mainStack, profile, projects, skillGroups } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

const home = `${siteUrl}/`;
const personId = `${home}#person`;
const websiteId = `${home}#website`;
const currentJob = experience.find((job) => job.period.endsWith("Present"));

type Project = (typeof projects)[number];

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": websiteId, url: home, name: profile.name, inLanguage: "en", publisher: { "@id": personId } },
      { "@type": "ProfilePage", "@id": `${home}#profile`, url: home, name: `${profile.name}, ${profile.role}`, inLanguage: "en", isPartOf: { "@id": websiteId }, mainEntity: { "@id": personId } },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        description: `${profile.role} in ${profile.location}, working with Java, Spring Boot, Angular, and Laravel.`,
        url: home,
        image: `${siteUrl}/harit-ennair.webp`,
        email: `mailto:${profile.email}`,
        address: { "@type": "PostalAddress", addressCountry: "MA" },
        hasOccupation: { "@type": "Occupation", name: profile.role, occupationLocation: { "@type": "Country", name: profile.location }, skills: mainStack.join(", ") },
        ...(currentJob && { worksFor: { "@type": "Organization", name: currentJob.company } }),
        alumniOf: { "@type": "EducationalOrganization", name: education[0].school },
        sameAs: [profile.github, profile.linkedin],
        knowsAbout: skillGroups.flatMap((group) => group.items),
      },
      {
        "@type": "FAQPage",
        "@id": `${home}#faq`,
        url: home,
        isPartOf: { "@id": websiteId },
        mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
      },
      {
        "@type": "ItemList",
        name: `Projects by ${profile.name}`,
        itemListElement: projects.map((project, index) => ({ "@type": "ListItem", position: index + 1, name: project.name, url: `${siteUrl}/work/${project.slug}/` })),
      },
    ],
  };
}

export function projectJsonLd(project: Project, demo?: CaseStudy["demo"], transcript?: string) {
  const url = `${siteUrl}/work/${project.slug}/`;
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
        inLanguage: "en",
        transcript,
        author: { "@id": personId },
      }] : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name, item: home },
          { "@type": "ListItem", position: 2, name: project.name, item: url },
        ],
      },
    ],
  };
}
