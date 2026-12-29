"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Content } from "@/data/content";
import type { Locale } from "@/lib/i18n";

type Value = Pick<Content, "ui" | "profile" | "navigation"> & { locale: Locale };

const ContentContext = createContext<Value | null>(null);

/** Gives client components the text of the current language only, so the other two are never downloaded. */
export function ContentProvider({ value, children }: { value: Value; children: ReactNode }) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent(): Value {
  const value = useContext(ContentContext);
  if (!value) throw new Error("useContent needs a ContentProvider");
  return value;
}
