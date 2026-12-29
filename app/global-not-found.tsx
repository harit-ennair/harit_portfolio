import type { Metadata } from "next";
import Link from "next/link";
import { BrandLockup } from "@/components/logo-mark";
import styles from "./work/[slug]/case-study.module.css";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className={`wrap ${styles.missing}`}>
      <Link className="brand" href="/" aria-label="Harit Ennair, home"><BrandLockup /></Link>
      <p className={styles.label}>404</p>
      <h1>This page does not exist.</h1>
      <p>The link may be old, or the address may contain a typo.</p>
      <Link className={styles.primary} href="/">Back to the portfolio</Link>
    </main>
  );
}
