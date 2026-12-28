import { profile, projects } from "@/data/portfolio";

/** Each answer stands on its own and names its subject, so search and answer engines can quote it. */
export const faq: { question: string; answer: string; link?: { label: string; href: string } }[] = [
  {
    question: "Who is Harit Ennair?",
    answer: "Harit Ennair is a full-stack web developer based in Casablanca, Morocco, currently working at TCOMEVENT. Harit trained at YouCode, Mohammed VI Polytechnic University (UM6P), in the Java and Angular stack.",
    link: { label: "LinkedIn profile", href: profile.linkedin },
  },
  {
    question: "Which technologies does Harit Ennair work with?",
    answer: "Java, Spring Boot, Laravel, and PHP on the backend. Angular, React, and TypeScript on the frontend. MySQL and PostgreSQL for data, with Docker and GitHub Actions for delivery.",
  },
  {
    question: "What has Harit Ennair built?",
    answer: `${projects[0].name}, a Spring Boot API for supply chain management. The ${projects[1].name}, a Laravel platform for technical assessments, built during an internship at Aptiv in Tangier. ${projects[2].name}, a Spring Boot and Angular application for attendance and activities.`,
    link: { label: "See the projects", href: "#projects" },
  },
  {
    question: "How can I contact Harit Ennair?",
    answer: `Send an email to ${profile.email}, or write on LinkedIn. The source code of the projects is on GitHub.`,
    link: { label: "Send an email", href: `mailto:${profile.email}` },
  },
];
