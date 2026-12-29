"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useContent } from "@/components/content-provider";
import { languages } from "@/lib/i18n";

export function ScrollProgress() {
  const { locale } = useContent();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <motion.div
      className="scroll-progress"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: "var(--orange)",
        transformOrigin: languages[locale].dir === "rtl" ? "right" : "left",
        scaleX,
        zIndex: 100,
      }}
    />
  );
}
