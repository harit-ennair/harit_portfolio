import type { Ui } from "./en";

type Item = { title: string; text: string };

/** Everything that changes with the language. Links, images, and technologies stay in the English data files. */
export type Translation = {
  ui: Ui;
  role: string;
  location: string;
  navigation: string[];
  experience: { role: string; location: string; period: string; description: string }[];
  projects: Record<string, { seoTitle: string; type: string; description: string; imageAlt: string }>;
  skills: string[];
  education: { title: string; detail: string; school: string; period: string }[];
  photos: string[][];
  faq: { question: string; answer: string; link?: string }[];
  studies: Record<string, {
    problem: string;
    role: string[];
    result: string[];
    demo: { label: string; caption: string };
    shots?: { alt: string; caption: string }[];
    facts: { value: string; label: string }[];
    flow: Item[];
    decisions: Item[];
    next: string[];
    links: string[];
    figure?: { alt: string; caption: string };
  }>;
};
