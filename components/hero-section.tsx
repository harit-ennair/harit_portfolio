"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useCallback, useRef, type MouseEvent as ReactMouseEvent } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";
import { HeroRadarRings } from "@/components/hero-radar-rings";
import { StackFlowPlayer } from "@/components/stack-flow-player";
import { profile } from "@/data/portfolio";
import { isTouchDevice } from "@/lib/animations";
import { getAssetPath } from "@/lib/assets";

const stackLayers = [
  { role: "Interface", name: "Angular" },
  { role: "API", name: "Spring Boot" },
  { role: "Database", name: "MySQL" },
];

const mouseSpring = { stiffness: 60, damping: 20, mass: 0.8 };

/** The text is plain HTML with CSS motion, so it is readable before any script runs. */
export function HeroSection() {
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
          <span className="hero-name">
            <span>HARIT </span>
            <span>ENNAIR<em>.</em> </span>
          </span>
          <span className="hero-role">{profile.role}</span>
        </h1>
        <p className="hero-lead">
          I build web applications from the database to the interface: REST APIs with Java and Spring Boot,
          platforms with Laravel, and front ends with Angular.
        </p>
        <div className="hero-actions">
          <a className="hero-cta" href="#projects">View projects <ArrowDown size={20} aria-hidden="true" /></a>
          <a className="hero-cta hero-cta-quiet" href="#contact">Get in touch <Mail size={18} aria-hidden="true" /></a>
          {profile.cv && (
            <a className="hero-cv" href={getAssetPath(profile.cv)} download>
              Download CV <Download size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="hero-side">
        <HeroRadarRings />
        <motion.div className="hero-accent" aria-hidden="true" style={{ x: offsetX, y: offsetY }}>
          {/* A request travels from the interface to the database and back. */}
          <span className="stack-rail"><span className="stack-pulse"><StackFlowPlayer /></span></span>
          {stackLayers.map((layer) => (
            <span className="stack-layer" key={layer.name}>
              <small>{layer.role}</small>
              <strong>{layer.name}</strong>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="hero-foot">
        <p className="hero-slogan">Thoughtful code. Meaningful experiences.</p>
        <p>{profile.location}</p>
      </div>
    </section>
  );
}
