import type { ReactNode } from "react";
import { BackgroundGrid } from "@/components/background-grid";
import { languages, type Locale } from "@/lib/i18n";

/** The <html> shell shared by the English and the translated layouts. */
export function SiteDocument({ locale, className, children }: { locale: Locale; className?: string; children: ReactNode }) {
  return (
    <html lang={locale} dir={languages[locale].dir} className={className} data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout document */}
      <head>
        <noscript><style>{`#projects button, .theme-toggle, .mobile-menu, .education-gallery-grid, .education-gallery-link { display: none; } @media (max-width:760px) { .site-header {height:auto;position:static} .nav-layout {flex-wrap:wrap;gap:.7rem;padding-block:1rem} .desktop-nav {display:flex;flex-wrap:wrap;gap:.75rem;margin:0} }`}</style></noscript>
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
