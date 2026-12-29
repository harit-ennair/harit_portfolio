"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml, Coffee, Database, Leaf, Play } from "lucide-react";
import { useContent } from "@/components/content-provider";
import type { CaseStudy } from "@/data/case-studies";
import type { Project } from "@/data/content";
import { getAssetPath } from "@/lib/assets";
import { fill, languages, localePath } from "@/lib/i18n";
import styles from "./selected-work.module.css";

/** A project with only the parts of its case study that the home page shows. */
export type WorkItem = Project & Pick<CaseStudy, "facts" | "shots"> & { hasDemo: boolean };

const number = (value: number) => String(value).padStart(2, "0");
const tagIcons = { "Java 17": Coffee, "Spring Boot 3": Leaf, "Spring Boot": Leaf, MySQL: Database };

function ProjectImage({ image }: { image: Project["image"] }) {
  return <span className={styles.crop} data-project-art><Image src={getAssetPath(image.src)} width={image.width} height={image.height} alt="" className={styles.image} /></span>;
}

export function SelectedWork({ projects }: { projects: WorkItem[] }) {
  const { locale, ui: { work }, profile } = useContent();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const section = useRef<HTMLElement>(null);
  const project = projects[active];
  const href = localePath(locale, `/work/${project.slug}/`);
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
    // The new image comes from the side of the "next" button, which is on the left in Arabic.
    const fromRight = forward === (languages[locale].dir === "ltr");
    const find = gsap.utils.selector(section.current);
    const settle = { duration: .5, ease: "power3.out", overwrite: true };
    gsap.fromTo(find("[data-feature-plate] [data-project-art]"), { clipPath: fromRight ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }, { ...settle, clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" });
    gsap.fromTo(find("[data-project-name]"), { yPercent: forward ? 105 : -105 }, { ...settle, yPercent: 0 });
    gsap.fromTo(find("[data-project-story] > :not(h3)"), { opacity: 0, y: 8 }, { ...settle, duration: .35, opacity: 1, y: 0, stagger: .03 });
    gsap.fromTo(find("[data-project-proof], [data-preview-copy], [data-project-preview] [data-project-art]"), { opacity: 0 }, { ...settle, duration: .35, opacity: 1 });
  };

  return (
    <section ref={section} id="projects" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.sheet}>
        <div className={styles.mast}><span>{profile.name}</span><span>{work.mast}</span></div>
        <header className={styles.header}>
          <div>
            <span className={styles.issue}>{work.rail}</span>
            <h2 id="work-heading"><span className="type-mask"><b data-work-line>{work.heading[0]}</b></span><span className="type-mask"><b data-work-line>{work.heading[1]}<em>.</em></b></span></h2>
          </div>
          <p>{work.intro}</p>
        </header>

        <div className={styles.rule} data-work-rule />
        <div className={styles.feature} data-work-feature>
          <div className={styles.plate}>
          <Link className={styles.cover} data-feature-plate aria-label={fill(work.readOf, { name: project.name })} href={href}><ProjectImage key={project.slug} image={project.image} /><span className={styles.hoverLabel}>{work.read}</span></Link>
          {project.shots ? (
            <Link className={styles.proof} data-project-proof href={`${href}#demo`} aria-label={fill(work.running, { name: project.name })}>
              {project.shots.map((shot) => <Image key={shot.src} src={getAssetPath(shot.src)} width={shot.width} height={shot.height} alt="" />)}
            </Link>
          ) : (
            <dl className={styles.proof} data-project-proof>
              {project.facts.slice(0, 2).map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
            </dl>
          )}
          </div>
          <article className={styles.story} data-project-story>
            <small className={styles.folio}>{position(active)}</small>
            <h3 aria-live="polite" className="type-mask"><b data-project-name>{project.name === "SupplyChainX" ? <>SupplyChain<span>X</span></> : project.name}</b></h3>
            <small className={styles.category}>{project.type} / {project.tags.slice(0, 2).join(" / ")}</small>
            <p>{project.description}</p>
            <div data-project-tags className={styles.tags} aria-label={work.technologies}>
              {(expanded ? project.tags : project.tags.slice(0, 3)).map(tag => {
                const Icon = tagIcons[tag as keyof typeof tagIcons];
                return <span key={tag}>{Icon && <Icon size={17} aria-hidden="true" />}{tag}</span>;
              })}
              {project.tags.length > 3 && <button type="button" dir="ltr" aria-expanded={expanded} aria-label={expanded ? work.fewer : fill(work.more, { count: project.tags.length - 3 })} onClick={() => setExpanded(!expanded)}>{expanded ? "−" : `+${project.tags.length - 3}`}</button>}
            </div>
            <div className={styles.actions}>
              <Link className={styles.primary} href={href}>{work.read} <ArrowUpRight size={18} /></Link>
              {project.hasDemo && <Link href={`${href}#demo`}><Play size={18} aria-hidden="true" /> {work.demo}</Link>}
              <a href={project.url} target="_blank" rel="noreferrer"><CodeXml size={18} /> {work.code}</a>
            </div>
          </article>
          <div className={styles.controls} data-work-controls>
            <button aria-label={work.previous} disabled={active === 0} onClick={() => select(active - 1)}><ArrowLeft /></button>
            <button aria-label={work.next} disabled={active === count - 1} onClick={() => select(active + 1)}><ArrowRight /></button>
          </div>
        </div>

        <div className={styles.previews}>
          {projects.map((item, i) => ({ item, i })).filter(({ i }) => i !== active).map(({ item, i }, slot) => (
            <button key={slot} data-project-preview onClick={() => select(i)} className={styles.preview}>
              <span data-preview-copy className={styles.caption}>
                <small>{position(i)}</small><strong>{item.name}</strong>
                <span>{item.description}</span><ArrowUpRight size={22} aria-hidden="true" />
              </span>
              <span className={styles.previewArt}><ProjectImage image={item.image} /><span className={styles.hoverLabel}>{work.show}</span></span>
            </button>
          ))}
        </div>
        <noscript><div className={styles.staticLinks}>{projects.map(item => <Link key={item.slug} href={localePath(locale, `/work/${item.slug}/`)}>{item.name}</Link>)}</div></noscript>
      </div>
    </section>
  );
}
