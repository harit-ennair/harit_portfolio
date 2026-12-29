import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Measures the scroll triggers again once the fonts are in, then goes to the section in the address.
    Measuring stops the browser's own smooth scroll, so without this the page stays near the top. */
export function refreshScroll() {
  ScrollTrigger.refresh();
  // After a reload or "back", the browser restores the reader's own position.
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!location.hash || (entry && entry.type !== "navigate")) return;
  const section = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const jump = () => section?.scrollIntoView({ behavior: "instant" });
  jump();
  // The interrupted smooth scroll can still add one last step, so the position is set again after it.
  requestAnimationFrame(() => requestAnimationFrame(jump));
}
