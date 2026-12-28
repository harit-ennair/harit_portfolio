import type { Metadata } from "next";
import { bingVerification, googleVerification, siteUrl } from "@/lib/site";
import { BackgroundGrid } from "@/components/background-grid";
import "./globals.css";

const title = "Harit Ennair | Full-Stack Web Developer in Casablanca";
const description = "Harit Ennair is a full-stack web developer in Casablanca, Morocco, working with Java, Spring Boot, Angular, and Laravel.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Harit Ennair" },
  description,
  authors: [{ name: "Harit Ennair", url: siteUrl }],
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  verification: { google: googleVerification || undefined, other: bingVerification ? { "msvalidate.01": bingVerification } : undefined },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    locale: "en_US",
    siteName: "Harit Ennair",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Harit Ennair, Full-Stack Web Developer" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <noscript><style>{`.hero-label span, .hero-headline span, .hero-bottom { opacity: 1 !important; transform: none !important; filter: none !important; } #projects button, .theme-toggle, .mobile-menu, .education-gallery-grid, .education-gallery-link { display: none; } @media (max-width:760px) { .site-header {height:auto;position:static} .nav-layout {flex-wrap:wrap;gap:.7rem;padding-block:1rem} .desktop-nav {display:flex;flex-wrap:wrap;gap:.75rem;margin:0} }`}</style></noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t);if(t==="dark"){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <BackgroundGrid />
        {children}
      </body>
    </html>
  );
}
