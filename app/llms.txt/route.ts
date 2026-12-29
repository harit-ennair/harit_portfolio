import { faq } from "@/data/faq";
import { experience, profile, projects, skillGroups } from "@/data/portfolio";
import { languages, localePath, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary of the site for AI assistants, built from the same data as the pages. */
export function GET() {
  const text = `# ${profile.name}

> ${profile.name} is a ${profile.role.toLowerCase()} in ${profile.location}, working with Java, Spring Boot, Angular, and Laravel.

- Email: ${profile.email}
- LinkedIn: ${profile.linkedin}
- GitHub: ${profile.github}
- Languages: ${locales.map((locale) => `[${languages[locale].name}](${siteUrl}${localePath(locale, "/")})`).join(", ")}

## Projects

${projects.map((project) => `- [${project.name}](${siteUrl}/work/${project.slug}/): ${project.description} Built with ${project.tags.join(", ")}.`).join("\n")}

## Experience

${experience.map((job) => `- ${job.role}, ${job.company}, ${job.location} (${job.period}): ${job.description}`).join("\n")}

## Skills

${skillGroups.map((group) => `- ${group.title}: ${group.items.join(", ")}`).join("\n")}

## Questions

${faq.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
