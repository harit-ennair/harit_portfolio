"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml, Coffee, Database, Leaf, Play } from "lucide-react";
import { caseStudies } from "@/data/case-studies";
import { projects, profile } from "@/data/portfolio";
import { getAssetPath } from "@/lib/assets";
import styles from "./selected-work.module.css";

const number = (value: number) => String(value).padStart(2, "0");
const tagIcons = { "Java 17": Coffee, "Spring Boot 3": Leaf, "Spring Boot": Leaf, MySQL: Database };

function ProjectImage({ image }: { image: (typeof projects)[number]["image"] }) {
  return <span className={styles.crop} data-project-art><Image src={getAssetPath(image.src)} width={image.width} height={image.height} alt="" className={styles.image} /></span>;
}

export function SelectedWork() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const section = useRef<HTMLElement>(null);
  const project = projects[active];
  const study = caseStudies[project.slug];
  const href = `/work/${project.slug}/`;
  const count = projects.length;
  const position = (index: number) => `${number(index + 1)} / ${number(count)}`;
  const select = (index: number) => {
    // Render first, so the motion below runs on the new project.
    flushSync(() => {
      setActive(index);
      setExpanded(false);
    });
    if (!section.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const forward = index > active;
    const find = gsap.utils.selector(section.current);
    const settle = { duration: .5, ease: "power3.out", overwrite: true };
    gsap.fromTo(find("[data-feature-plate] [data-project-art]"), { clipPath: forward ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }, { ...settle, clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" });
    gsap.fromTo(find("[data-project-name]"), { yPercent: forward ? 105 : -105 }, { ...settle, yPercent: 0 });
    gsap.fromTo(find("[data-project-story] > :not(h3)"), { opacity: 0, y: 8 }, { ...settle, duration: .35, opacity: 1, y: 0, stagger: .03 });
    gsap.fromTo(find("[data-project-proof], [data-preview-copy], [data-project-preview] [data-project-art]"), { opacity: 0 }, { ...settle, duration: .35, opacity: 1 });
  };

  return (
    <section ref={section} id="projects" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.sheet}>
        <div className={styles.mast}><span>{profile.name}</span><span>Portfolio / Selected work</span></div>
        <header className={styles.header}>
          <div>
            <span className={styles.issue}>02 / Work</span>
            <h2 id="work-heading"><span className="type-mask"><b data-work-line>Selected</b></span><span className="type-mask"><b data-work-line>work<em>.</em></b></span></h2>
          </div>
          <p>A selection of real projects I’ve built,<br className={styles.desktopBreak} /> from enterprise applications to full-stack platforms, focused on solving real problems.</p>
        </header>

        <div className={styles.rule} data-work-rule />
        <div className={styles.feature} data-work-feature>
          <div className={styles.plate}>
          <Link className={styles.cover} data-feature-plate aria-label={`Read the ${project.name} case study`} href={href}><ProjectImage key={project.slug} image={project.image} /><span className={styles.hoverLabel}>Read case study</span></Link>
          {study.shots ? (
            <Link className={styles.proof} data-project-proof href={`${href}#demo`} aria-label={`See ${project.name} running: demo and screenshots`}>
              {study.shots.map((shot) => <Image key={shot.src} src={getAssetPath(shot.src)} width={shot.width} height={shot.height} alt="" />)}
            </Link>
          ) : (
            <dl className={styles.proof} data-project-proof>
              {study.facts.slice(0, 2).map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
            </dl>
          )}
          </div>
          <article className={styles.story} data-project-story>
            <small className={styles.folio}>{position(active)}</small>
            <h3 aria-live="polite" className="type-mask"><b data-project-name>{project.name === "SupplyChainX" ? <>SupplyChain<span>X</span></> : project.name}</b></h3>
            <small className={styles.category}>{project.type} / {project.tags.slice(0, 2).join(" / ")}</small>
            <p>{project.description}</p>
            <div data-project-tags className={styles.tags} aria-label="Technologies">
              {(expanded ? project.tags : project.tags.slice(0, 3)).map(tag => {
                const Icon = tagIcons[tag as keyof typeof tagIcons];
                return <span key={tag}>{Icon && <Icon size={17} aria-hidden="true" />}{tag}</span>;
              })}
              {project.tags.length > 3 && <button type="button" aria-expanded={expanded} aria-label={expanded ? "− Show fewer technologies" : `+${project.tags.length - 3} more technologies`} onClick={() => setExpanded(!expanded)}>{expanded ? "−" : `+${project.tags.length - 3}`}</button>}
            </div>
            <div className={styles.actions}>
              <Link className={styles.primary} href={href}>Read case study <ArrowUpRight size={18} /></Link>
              {study.demo && <Link href={`${href}#demo`}><Play size={18} aria-hidden="true" /> Demo</Link>}
              <a href={project.url} target="_blank" rel="noreferrer"><CodeXml size={18} /> View code</a>
            </div>
          </article>
          <div className={styles.controls} data-work-controls>
            <button aria-label="Previous project" disabled={active === 0} onClick={() => select(active - 1)}><ArrowLeft /></button>
            <button aria-label="Next project" disabled={active === count - 1} onClick={() => select(active + 1)}><ArrowRight /></button>
          </div>
        </div>

        <div className={styles.previews}>
          {projects.map((item, i) => ({ item, i })).filter(({ i }) => i !== active).map(({ item, i }, slot) => (
            <button key={slot} data-project-preview onClick={() => select(i)} className={styles.preview}>
              <span data-preview-copy className={styles.caption}>
                <small>{position(i)}</small><strong>{item.name}</strong>
                <span>{item.description}</span><ArrowUpRight size={22} aria-hidden="true" />
              </span>
              <span className={styles.previewArt}><ProjectImage image={item.image} /><span className={styles.hoverLabel}>Show project</span></span>
            </button>
          ))}
        </div>
        <noscript><div className={styles.staticLinks}>{projects.map(item => <Link key={item.slug} href={`/work/${item.slug}/`}>{item.name}</Link>)}</div></noscript>
      </div>
    </section>
  );
}
