"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { refreshScroll } from "@/lib/scroll";

/** Scroll motion for the case study pages. The first screen is animated in CSS so it never flashes. */
export function CaseMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const entrance = { duration: .45, ease: "power3.out" };
      const items = gsap.utils.toArray<HTMLElement>;
      for (const block of items("[data-case-block]")) {
        const sequence = gsap.timeline({ defaults: entrance, scrollTrigger: { trigger: block, start: "top 96%", once: true } });
        sequence.from(block, { "--draw": 0, duration: .9 }, 0)
          .from(block.querySelectorAll("h2"), { y: 16, opacity: .4 }, .1);
        const parts = block.querySelectorAll("[data-case-item]");
        if (parts.length) sequence.from(parts, { y: 16, opacity: .4, stagger: .07 }, .15);
      }
      for (const figure of items("[data-case-figure]")) {
        gsap.from(figure, { ...entrance, duration: .9, clipPath: "inset(0% 0% 100% 0%)", clearProps: "clipPath", scrollTrigger: { trigger: figure, start: "top 85%", once: true } });
      }
      let live = true;
      document.fonts.ready.then(() => { if (live) refreshScroll(); });
      return () => { live = false; };
    });
    return () => media.revert();
  }, []);
  return null;
}
