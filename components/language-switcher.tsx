"use client";

import { useContent } from "@/components/content-provider";
import { getAssetPath } from "@/lib/assets";
import { languages, localePath, locales } from "@/lib/i18n";

/** Links to the same page in the other languages. `path` has no language prefix. */
export function LanguageSwitcher({ path }: { path: string }) {
  const { locale, ui } = useContent();
  return (
    <nav className="language-switcher" aria-label={ui.nav.language}>
      {locales.map((item) => (
        <a
          key={item}
          href={getAssetPath(localePath(item, path))}
          hrefLang={item}
          lang={item}
          aria-label={languages[item].name}
          title={languages[item].name}
          aria-current={item === locale ? "page" : undefined}
          onClick={(event) => { event.currentTarget.hash = location.hash; }}
        >
          {languages[item].short}
        </a>
      ))}
    </nav>
  );
}
