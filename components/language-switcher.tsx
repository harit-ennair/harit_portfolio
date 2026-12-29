"use client";

import { useEffect, useRef } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useContent } from "@/components/content-provider";
import { getAssetPath } from "@/lib/assets";
import { languages, localePath, locales } from "@/lib/i18n";

/** One button that opens links to the same page in each language. `path` has no language prefix.
    It is a <details> element, so it also opens without JavaScript. */
export function LanguageSwitcher({ path }: { path: string }) {
  const { locale, ui } = useContent();
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return (
    <details
      ref={menu}
      className="language-switcher"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }}
    >
      <summary aria-label={`${ui.nav.language}: ${languages[locale].name}`}>
        {languages[locale].short}<ChevronDown size={15} aria-hidden="true" />
      </summary>
      <ul>
        {locales.map((item) => (
          <li key={item}>
            <a
              href={getAssetPath(localePath(item, path))}
              hrefLang={item}
              lang={item}
              aria-current={item === locale ? "page" : undefined}
              onClick={(event) => { event.currentTarget.hash = location.hash; }}
            >
              {languages[item].name}{item === locale && <Check size={16} aria-hidden="true" />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
