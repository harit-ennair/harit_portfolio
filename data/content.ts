import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { educationPhotos } from "@/data/education-photos";
import { faq, type FaqItem } from "@/data/faq";
import { ar } from "@/data/i18n/ar";
import { ui } from "@/data/i18n/en";
import { fr } from "@/data/i18n/fr";
import { education, experience, navigation, profile, projects, skillGroups } from "@/data/portfolio";
import type { Locale } from "@/lib/i18n";

const english = { ui, profile, navigation, experience, projects, skillGroups, education, educationPhotos, faq, caseStudies };
export type Content = typeof english;
export type Project = Content["projects"][number];

/** The site's content in one language: the English data with the translated text laid over it. */
export function getContent(locale: Locale): Content {
  if (locale === "en") return english;
  const text = { fr, ar }[locale];
  return {
    ui: text.ui,
    profile: { ...profile, role: text.role, location: text.location },
    navigation: navigation.map((item, index) => ({ ...item, label: text.navigation[index] })),
    experience: experience.map((job, index) => ({ ...job, ...text.experience[index] })),
    projects: projects.map((project) => {
      const { imageAlt, ...rest } = text.projects[project.slug];
      return { ...project, ...rest, image: { ...project.image, alt: imageAlt } };
    }),
    skillGroups: skillGroups.map((group, index) => ({ ...group, title: text.skills[index] })),
    education: education.map((item, index) => ({ ...item, ...text.education[index] })),
    educationPhotos: educationPhotos.map((photos, group) => photos.map((photo, index) => ({ ...photo, alt: text.photos[group][index] }))),
    faq: faq.map((item, index): FaqItem => {
      const { question, answer, link } = text.faq[index];
      // Project names are the same in every language; the other links have their own label.
      return { question, answer, links: item.links?.map((entry) => (entry.href.startsWith("/") ? entry : { ...entry, label: link ?? entry.label })) };
    }),
    caseStudies: Object.fromEntries(Object.entries(caseStudies).map(([slug, study]): [string, CaseStudy] => {
      const { demo, shots, links, figure, ...rest } = text.studies[slug];
      return [slug, {
        ...study,
        ...rest,
        demo: study.demo && { ...study.demo, ...demo, captions: study.demo.captions.replace(".vtt", `.${locale}.vtt`) },
        shots: study.shots?.map((shot, index) => ({ ...shot, ...shots?.[index] })),
        links: study.links.map((item, index) => ({ ...item, label: links[index] })),
        figure: study.figure && { ...study.figure, ...figure },
      }];
    })),
  };
}
