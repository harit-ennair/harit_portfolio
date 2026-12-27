import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const title = "Harit Ennair | Full-Stack Web Developer";
const description = "Harit Ennair is a full-stack web developer in Casablanca, working with Java, Spring Boot, Angular, and Laravel.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Harit Ennair" },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Harit Ennair",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Harit Ennair, Full-Stack Web Developer" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <noscript><style>{`.hero-label span, .hero h1 span, .hero-bottom { opacity: 1 !important; transform: none !important; filter: none !important; } #projects button, .theme-toggle, .mobile-menu, .education-gallery-grid, .education-gallery-link { display: none; } @media (max-width:760px) { .site-header {height:auto;position:static} .nav-layout {flex-wrap:wrap;gap:.7rem;padding-block:1rem} .desktop-nav {display:flex;flex-wrap:wrap;gap:.75rem;margin:0} }`}</style></noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t);if(t==="dark"){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
