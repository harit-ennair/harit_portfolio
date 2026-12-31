/** Interface text in English. The French and Arabic files follow the same shape. */
export const ui = {
  meta: {
    title: "Harit Ennair | Full-Stack Web Developer in Morocco",
    description: "Harit Ennair is a full-stack web developer in Morocco, building web applications with Java, Spring Boot, Angular, and Laravel. See projects, demos, and contact details.",
    person: "Full-stack web developer in Morocco, working with Java, Spring Boot, Angular, and Laravel.",
    caseStudy: "{description} Case study by Harit Ennair, full-stack web developer in Morocco.",
  },
  nav: {
    skip: "Skip to content", home: "Harit Ennair, home", main: "Main navigation", mobile: "Mobile navigation",
    open: "Open menu", close: "Close menu", talk: "Let’s talk", dark: "Switch to dark theme", light: "Switch to light theme", language: "Language",
  },
  hero: {
    role: "Full-Stack Web Developer in Morocco",
    lead: "I build web applications from the database to the interface: REST APIs with Java and Spring Boot, platforms with Laravel, and front ends with Angular.",
    projects: "View projects", contact: "Get in touch", cv: "Download CV", slogan: "Thoughtful code. Meaningful experiences.",
  },
  about: {
    rail: ["About", "01 / Profile"],
    heading: ["GOOD SOFTWARE", "STARTS WITH", "THE PROBLEM."],
    lead: ["I turn complex requirements into", "clear, useful digital experiences."],
    body: [
      "I’m a full-stack web developer in Morocco and a YouCode graduate. My work spans interfaces and backend systems, with experience in Java, Spring Boot, Angular, Laravel, and React.",
      "I value thoughtful collaboration, continuous learning, and the details that make an application dependable.",
    ],
    photo: "Harit Ennair, full-stack web developer in Morocco",
    now: "Now", nowValue: "{role} at {company}", training: "Training", based: "Based in",
    built: "Built", builtValue: "20+ web & software projects", team: "Teamwork", teamValue: "Agile / Scrum collaboration",
  },
  work: {
    mast: "Portfolio / Selected work", rail: "02 / Work", heading: ["Selected", "work"],
    intro: "A selection of real projects I’ve built, from enterprise applications to full-stack platforms, focused on solving real problems.",
    read: "Read case study", readOf: "Read the {name} case study", running: "See {name} running: demo and screenshots", technologies: "Technologies",
    more: "+{count} more technologies", fewer: "− Show fewer technologies", demo: "Demo", code: "View code",
    previous: "Previous project", next: "Next project", show: "Show project",
  },
  skills: { rail: "03 / Skills", heading: ["TOOLS &", "SKILLS."], note: "The highlighted technologies are the ones behind the projects above." },
  resume: {
    rail: ["Experience", "04 / Practice"], heading: ["WORK &", "LEARNING."],
    context: "Experience, education, and moments from YouCode and Cultur.Ed.", experience: "Experience", education: "Education",
  },
  gallery: {
    group: "{title} photo gallery", browse: "Browse {count} photos", view: "View photo {number}: {alt}", all: "View all {count} photos",
    photos: "{title} photos", close: "Close gallery", previous: "Previous", next: "Next", watch: "Watch the video",
  },
  faq: { rail: ["Questions", "05 / FAQ"], heading: ["QUICK", "ANSWERS."] },
  contact: { rail: ["Contact", "06 / Contact"], heading: ["LET’S BUILD", "SOMETHING TOGETHER."], email: "Email", cv: "CV", download: "Download PDF", clock: "My local time in Morocco" },
  footer: { top: "Back to top" },
  study: {
    all: "All projects", problem: "The problem", watch: "Watch the demo", role: "What I did", running: "See it running", transcript: "Read the transcript",
    note: "Recorded on my machine with demo data. The names, scores, and records are fictional.",
    flow: "How it works", decisions: "Key decisions", result: "Result", stack: "Stack", improve: "What I would improve", next: "Next project", contact: "Get in touch",
  },
};

export type Ui = typeof ui;
