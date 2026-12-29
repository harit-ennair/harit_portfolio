import { profile, projects } from "@/data/portfolio";

/** Each answer stands on its own and names its subject, so search and answer engines can quote it. */
export type FaqItem = { question: string; answer: string; links?: { label: string; href: string }[] };

export const faq: FaqItem[] = [
  {
    question: "Who is Harit Ennair?",
    answer: "Harit Ennair is a full-stack web developer in Morocco, currently working at TCOMEVENT. Harit trained at YouCode, Mohammed VI Polytechnic University (UM6P), in the Java and Angular stack.",
    links: [{ label: "LinkedIn profile", href: profile.linkedin }],
  },
  {
    question: "Which technologies does Harit Ennair work with?",
    answer: "Java, Spring Boot, Laravel, and PHP on the backend. Angular, React, and TypeScript on the frontend. MySQL and PostgreSQL for data, with Docker and GitHub Actions for delivery.",
  },
  {
    question: "What kind of web applications does Harit Ennair build?",
    answer: "Harit Ennair builds complete web applications, from the database to the interface: REST APIs with Java and Spring Boot, internal platforms with Laravel, and front ends with Angular. The projects on this site cover supply chain management, technical assessments, and attendance tracking.",
  },
  {
    question: "What has Harit Ennair built?",
    answer: `${projects[0].name}, a Spring Boot API for supply chain management. The ${projects[1].name}, a Laravel platform for technical assessments, built during an internship at Aptiv in Tangier. ${projects[2].name}, a Spring Boot and Angular application for attendance and activities.`,
    links: projects.map(({ name, slug }) => ({ label: name, href: `/work/${slug}/` })),
  },
  {
    question: "What professional experience does Harit Ennair have?",
    answer: "Harit Ennair has worked as a full-stack web developer at TCOMEVENT since June 2026. Before that, Harit completed a full-stack development internship at Aptiv in Tangier, Morocco, from May to July 2025.",
    links: [{ label: "See the experience", href: "#experience" }],
  },
  {
    question: "How can I contact Harit Ennair?",
    answer: `Send an email to ${profile.email}, or write on LinkedIn. The source code of the projects is on GitHub.`,
    links: [{ label: "Send an email", href: `mailto:${profile.email}` }],
  },
];
