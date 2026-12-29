import type { ReactNode } from "react";
import { SiteDocument } from "@/components/site-document";
import { layoutMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata = layoutMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
