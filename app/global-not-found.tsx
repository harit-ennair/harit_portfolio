import type { Metadata } from "next";
import Link from "next/link";
import { BrandLockup } from "@/components/logo-mark";
import { SiteDocument } from "@/components/site-document";
import { languages, localePath, locales } from "@/lib/i18n";
import styles from "@/components/case-study.module.css";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | Harit Ennair", robots: { index: false } };

/** One static file serves every missing address, so it links to the home page in each language. */
export default function GlobalNotFound() {
  return (
    <SiteDocument locale="en">
      <main className={`wrap ${styles.missing}`}>
        <Link className="brand" href="/" aria-label="Harit Ennair, home"><BrandLockup /></Link>
        <p className={styles.label}>404</p>
        <h1>This page does not exist.</h1>
        <p>The link may be old, or the address may contain a typo.</p>
        <Link className={styles.primary} href="/">Back to the portfolio</Link>
        <p>{locales.map((item) => <Link key={item} href={localePath(item, "/")} hrefLang={item} lang={item} style={{ marginInlineEnd: "1.5rem", textDecoration: "underline" }}>{languages[item].name}</Link>)}</p>
      </main>
    </SiteDocument>
  );
}
