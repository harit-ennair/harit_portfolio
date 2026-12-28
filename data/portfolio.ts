export const profile = {
  name: "Harit Ennair",
  role: "Full-Stack Web Developer",
  location: "Casablanca, Morocco",
  email: "harit.enn@gmail.com",
  github: "https://github.com/harit-ennair",
  linkedin: "https://www.linkedin.com/in/harit-ennair/",
  /** Put the PDF in public/ and write its path here, e.g. "/harit-ennair-cv.pdf". The CV buttons appear once this is set. */
  cv: "",
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const experience = [
  {
    company: "TCOMEVENT", role: "Full-Stack Web Developer", location: "Casablanca", period: "June 2026 — Present",
    description: "Developing and maintaining full-stack solutions shaped by business and client requirements. Designing features, improving performance, and solving technical issues with an Agile team.",
  },
  {
    company: "Aptiv", role: "Full-Stack Web Developer Intern", location: "Tangier", period: "May 2025 — July 2025",
    description: "Built an internal Laravel platform to help automate technical assessments, from quiz management and online testing to result generation.",
  },
  {
    company: "OCP Group", role: "Mechanical Maintenance Intern", location: "Youssoufia", period: "June 2022 — July 2022",
    description: "Participated in equipment inspection, diagnostics, and preventive and corrective maintenance, strengthening problem-solving and teamwork skills.",
  },
];

export const projects = [
  {
    slug: "supplychainx", name: "SupplyChainX", seoTitle: "SupplyChainX: Spring Boot supply chain API", type: "Backend engineering", description: "A modular RESTful backend for supply chain management, connecting procurement, production, and distribution.",
    tags: ["Java 17", "Spring Boot 3", "MySQL", "Spring Security", "JWT", "MapStruct", "Docker", "GitHub Actions", "JaCoCo"],
    url: "https://github.com/harit-ennair/SupplyChainX", 
    image: { src: "/projects/supply-flow.webp", width: 1524, height: 798, alt: "Diagram of the SupplyChainX flow: supply order, production order, customer order, and delivery." },
  },
  {
    slug: "aptiv-quiz", name: "Aptiv Quiz Application", seoTitle: "Aptiv Quiz: Laravel assessment platform", type: "Full-stack application", description: "A platform for managing technical assessments, with multi-role authentication, quiz management, and progress dashboards.",
    tags: ["Laravel", "PHP", "MySQL", "Blade", "JavaScript"],
    url: "https://github.com/harit-ennair/Aptiv_Quiz_Application", 
    image: { src: "/projects/aptiv-flow.webp", width: 1524, height: 798, alt: "Diagram of the Aptiv quiz flow: prepare the questions, register, answer, and review the score." },
  },
  {
    slug: "inspire-environment", name: "Inspire Environment", seoTitle: "Inspire Environment: Spring Boot and Angular app", type: "Full-stack application", description: "A Spring Boot and Angular application for managing students, staff, activities, and attendance.",
    tags: ["Java 17", "Spring Boot", "Angular", "TypeScript", "Spring Security", "Spring Data JPA", "MySQL", "JWT", "Docker"],
    url: "https://github.com/harit-ennair/Inspire-Environment", 
    image: { src: "/projects/inspire-flow.webp", width: 1524, height: 798, alt: "Diagram of the Inspire Environment flow: set up, plan, check in, and follow up." },
  },
];

/** Highlighted in the skills section: the technologies behind the projects above. */
export const mainStack = ["Java", "Spring Boot", "Angular", "Laravel", "MySQL", "Docker"];

export const skillGroups = [
  { title: "Backend", items: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "PHP", "Laravel", "REST APIs", "MVC"] },
  { title: "Frontend", items: ["Angular", "React", "Vue.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Blade"] },
  { title: "Data & modeling", items: ["PostgreSQL", "MySQL", "SQL", "UML", "ERD"] },
  { title: "Tools & quality", items: ["Docker", "GitHub Actions", "SonarQube", "JaCoCo", "JUnit", "Maven", "Git", "GitHub", "Jira", "Agile / Scrum"] },
  { title: "Design", items: ["Figma", "Illustrator"] },
];

export const education = [
  { title: "Full-Stack Web Development Certificate", detail: "Java / Angular stack", school: "YouCode · Mohammed VI Polytechnic University (UM6P)", period: "2024 — 2026" },
  { title: "Nkoon by Cultur.Ed Program", detail: "Critical thinking, communication, creativity, and collaborative project management.", school: "Mohammed VI Polytechnic University (UM6P)", period: "" },
];

