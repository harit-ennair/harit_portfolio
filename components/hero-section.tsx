"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useCallback, useRef, type MouseEvent as ReactMouseEvent } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";
import { useContent } from "@/components/content-provider";
import { HeroRadarRings } from "@/components/hero-radar-rings";
import { LogoMark } from "@/components/logo-mark";
import { isTouchDevice } from "@/lib/animations";
import { getAssetPath } from "@/lib/assets";

const mouseSpring = { stiffness: 60, damping: 20, mass: 0.8 };

/** The text is plain HTML with CSS motion, so it is readable before any script runs. */
export function HeroSection() {
  const { ui: { hero }, profile } = useContent();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, mouseSpring);
  const mouseY = useSpring(rawMouseY, mouseSpring);
  const offsetX = useTransform(mouseX, (value) => value * 0.02);
  const offsetY = useTransform(mouseY, (value) => value * 0.02);
  const glow = useTransform(
    [mouseX, mouseY],
    ([x, y]: number[]) =>
      `radial-gradient(ellipse at ${50 + x * 0.015}% ${50 + y * 0.015}%, rgba(255,75,22,0.045) 0%, transparent 60%)`,
  );

  const handleMouseMove = useCallback(
    (event: ReactMouseEvent<HTMLElement>) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect || reduceMotion || isTouchDevice()) return;
      rawMouseX.set(event.clientX - rect.left - rect.width / 2);
      rawMouseY.set(event.clientY - rect.top - rect.height / 2);
    },
    [reduceMotion, rawMouseX, rawMouseY],
  );

  return (
    <section id="top" className="hero wrap" ref={sectionRef} onMouseMove={handleMouseMove}>
      <div className="hero-grid" aria-hidden="true" />
      <motion.div className="hero-glow" aria-hidden="true" style={{ background: glow }} />

      <div className="hero-main">
        <h1>
          <span className="hero-name" lang="en">
            <span><bdi dir="ltr">HARIT </bdi></span>
            <span><bdi dir="ltr">ENNAIR<em>.</em> </bdi></span>
          </span>
          <span className="hero-role">{hero.role.split(/(full-stack)/i).map((part, index) => index % 2 ? <span className="nowrap" key={index}>{part}</span> : part)}</span>
        </h1>
        <p className="hero-lead">{hero.lead}</p>
        <div className="hero-actions">
          <a className="hero-cta" href="#projects">{hero.projects} <ArrowDown size={20} aria-hidden="true" /></a>
          <a className="hero-cta hero-cta-quiet" href="#contact">{hero.contact} <Mail size={18} aria-hidden="true" /></a>
          {profile.cv && (
            <a className="hero-cv" href={getAssetPath(profile.cv)} download>
              {hero.cv} <Download size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="hero-side">
        <HeroRadarRings />
        <motion.div className="hero-accent" aria-hidden="true" style={{ x: offsetX, y: offsetY }}>
          <LogoMark className="hero-logo" />
        </motion.div>
      </div>

      <div className="hero-foot">
        <p className="hero-slogan">{hero.slogan}</p>
      </div>
    </section>
  );
}
