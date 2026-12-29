"use client";

import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { useContent } from "@/components/content-provider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { ui } = useContent();

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme();
      return;
    }
    // The new theme opens as a circle from the button.
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add("theme-switching");
    const transition = document.startViewTransition(applyTheme);
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 450, easing: "cubic-bezier(.77, 0, .175, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    }).catch(() => {});
    transition.finished.finally(() => root.classList.remove("theme-switching"));
  }

  function applyTheme() {
    const root = document.documentElement;
    const next = root.classList.toggle("dark") ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // The current tab can still switch themes when storage is unavailable.
    }
  }

  return (
    <button type="button" className={`theme-toggle ${className}`} onClick={toggleTheme}>
      <Moon className="when-light" size={18} aria-hidden="true" />
      <Sun className="when-dark" size={18} aria-hidden="true" />
      <span className="sr-only when-light">{ui.nav.dark}</span>
      <span className="sr-only when-dark">{ui.nav.light}</span>
    </button>
  );
}
