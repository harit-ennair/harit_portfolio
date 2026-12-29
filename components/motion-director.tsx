"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { refreshScroll } from "@/lib/scroll";

export function MotionDirector() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>;
      const entrance = { duration: .5, ease: "power3.out" };
      const trigger = (element: Element) => ({ trigger: element, start: "top 98%", once: true });
      for (const block of items("[data-reveal]")) {
        gsap.from(block, {...entrance, y: 12, opacity: .4, delay: Number(block.dataset.reveal) * .4, scrollTrigger: trigger(block)});
      }
      gsap.from(".identity-photo img", {...entrance, duration: 1.1, clipPath: "inset(47% 0)", scrollTrigger: trigger(document.querySelector(".identity-photo")!)});
      gsap.from(".identity-photo", {"--square-offset": "-12%", duration: 1, scrollTrigger: {trigger: ".identity-photo", start: "top 92%"}});
      for (const selector of ["[data-about-line]", ".about-fact", ".skill-row"]) {
        items(selector).forEach((element, index) => {
          gsap.from(element, {...entrance, y: 16, opacity: .4, delay: Math.min(index, 4) * .04, scrollTrigger: trigger(element)});
        });
      }
      gsap.from(".skill-divider", {scaleX: 0, ...entrance, scrollTrigger: {trigger: ".skills-list", start: "top 92%"}});
      for (const entry of items(".timeline-entry")) {
        const sequence = gsap.timeline({defaults: entrance, scrollTrigger: trigger(entry)});
        sequence.from(entry.querySelector(".entry-rule"), {scaleY: 0}, 0)
          .from(entry.querySelector(".entry-marker"), {scale: 0}, .1)
          .from(entry.querySelector("h4"), {y: 12, opacity: 0}, .15)
          .from(entry.querySelectorAll("article p, .resume-meta"), {opacity: 0, stagger: .07}, .24);
      }

      const work = document.querySelector("#projects")!;
      const heading = gsap.timeline({defaults: entrance, scrollTrigger: {trigger: work, start: "top 75%", once: true}});
      heading.from("[data-work-line]", {yPercent: 105, stagger: .09})
        .from("[data-work-rule]", {scaleX: 0}, .2);
      const feature = gsap.timeline({defaults: entrance, scrollTrigger: {trigger: "[data-work-feature]", start: "top 80%", once: true}});
      feature.from("[data-feature-plate] [data-project-art]", {clipPath: "inset(0% 0% 100% 0%)", clearProps: "clipPath"})
        .from("[data-project-name]", {yPercent: 105}, .15)
        .from("[data-project-story] > :not(h3)", {y: 12, opacity: 0, stagger: .05}, .2);
      gsap.from("[data-project-preview]", {...entrance, y: 16, opacity: 0, stagger: .08, clearProps: "transform", scrollTrigger: {trigger: "[data-project-preview]", start: "top 92%", once: true}});

      const closing = gsap.timeline({defaults: entrance, scrollTrigger: {trigger: ".closing", start: "top 90%", once: true}});
      closing.from(".closing-wipe", {scaleX: 0, duration: 1.1})
        .from("[data-close-line]", {yPercent: 105, stagger: .1}, .18)
        .from(".closing-clock", {clipPath: "inset(0 0 100% 0)"}, .25)
        .call(() => document.querySelector(".closing-clock")?.classList.add("clock-sweep"), undefined, .45);
      let live = true;
      document.fonts.ready.then(() => { if (live) refreshScroll(); });
      return () => {
        live = false;
      };
    });
    return () => media.revert();
  }, []);
  return null;
}
