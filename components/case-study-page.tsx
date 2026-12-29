import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CodeXml, Play } from "lucide-react";
import { CaseMotion } from "@/components/case-motion";
import { JsonLd } from "@/components/json-ld";
import { BrandLockup } from "@/components/logo-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { caseStudies } from "@/data/case-studies";
import { profile, projects } from "@/data/portfolio";
import { getAssetPath } from "@/lib/assets";
import { projectJsonLd } from "@/lib/structured-data";
import { getTranscript } from "@/lib/transcript";
import styles from "./case-study.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const url = `/work/${slug}/`;
  const description = `${project.description} Case study by ${profile.name}, ${profile.role.toLowerCase()} in ${profile.location}.`;
  return {
    title: project.seoTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.seoTitle} | ${profile.name}`,
      description,
      siteName: profile.name,
      locale: "en_US",
      type: "article",
      url,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` }],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  const study = caseStudies[slug];
  if (!project || !study) notFound();
  const transcript = study.demo && getTranscript(study.demo.captions);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <JsonLd data={projectJsonLd(project, study.demo, transcript)} />
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className={`wrap nav-layout ${styles.nav}`}>
          <Link className="brand" href="/" aria-label={`${profile.name}, home`}>
            <BrandLockup />
          </Link>
          <Link className={styles.back} href="/#projects"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className={`wrap ${styles.page}`}>
        <CaseMotion />
        <div className={styles.intro}>
          <div>
            <p className={styles.label}>{project.type}</p>
            <h1 className="type-mask"><span>{project.name}</span></h1>
          </div>
          <div>
            <h2 className={styles.kicker}>The problem</h2>
            <p className={styles.lead}>{study.problem}</p>
            <div className={styles.actions}>
              {study.demo && <a className={styles.primary} href="#demo"><Play size={18} aria-hidden="true" /> Watch the demo</a>}
              {study.links.map((link) => (
                <a key={link.url} className={study.demo ? styles.secondary : styles.primary} href={link.url} target="_blank" rel="noreferrer">
                  <CodeXml size={18} aria-hidden="true" /> {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <Image className={styles.cover} src={getAssetPath(project.image.src)} width={project.image.width} height={project.image.height} alt={project.image.alt} preload />

        <dl className={styles.facts}>
          {study.facts.map((fact) => (
            <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
          ))}
        </dl>

        <section className={styles.block} data-case-block aria-labelledby="role">
          <h2 id="role">What I did</h2>
          <ul className={styles.points}>{study.role.map((item) => <li key={item} data-case-item>{item}</li>)}</ul>
        </section>

        {study.demo && (
          <section id="demo" className={styles.media} aria-labelledby="demo-heading">
            <h2 id="demo-heading">See it running</h2>
            <figure>
              <video controls playsInline preload="none" width={study.demo.width} height={study.demo.height} poster={getAssetPath(study.demo.poster)} aria-label={study.demo.label}>
                <source src={getAssetPath(study.demo.src)} type="video/mp4" />
                <track kind="captions" src={getAssetPath(study.demo.captions)} srcLang="en" label="English" />
              </video>
              <figcaption>{study.demo.caption}</figcaption>
            </figure>
            <details className={styles.transcript}>
              <summary>Read the transcript</summary>
              <p>{transcript}</p>
            </details>
            {study.shots && <div className={styles.shots}>
              {study.shots.map((shot) => (
                <figure key={shot.src}>
                  <Image src={getAssetPath(shot.src)} width={shot.width} height={shot.height} alt={shot.alt} />
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>}
            <p className={styles.note}>Recorded on my machine with demo data. The names, scores, and records are fictional.</p>
          </section>
        )}

        <section className={styles.block} data-case-block aria-labelledby="flow">
          <h2 id="flow">How it works</h2>
          <ol className={styles.flow}>
            {study.flow.map((step) => <li key={step.title} data-case-item><h3>{step.title}</h3><p>{step.text}</p></li>)}
          </ol>
        </section>

        <section className={styles.block} data-case-block aria-labelledby="decisions">
          <h2 id="decisions">Key decisions</h2>
          <div className={styles.decisions}>
            {study.decisions.map((item) => <article key={item.title} data-case-item><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </section>

        {study.figure && (
          <figure className={styles.figure} data-case-figure>
            <Image src={getAssetPath(study.figure.src)} width={study.figure.width} height={study.figure.height} alt={study.figure.alt} />
            <figcaption>{study.figure.caption}</figcaption>
          </figure>
        )}

        <section className={styles.block} data-case-block aria-labelledby="result">
          <h2 id="result">Result</h2>
          <ul className={styles.points}>{study.result.map((item) => <li key={item} data-case-item>{item}</li>)}</ul>
        </section>

        <section className={styles.block} data-case-block aria-labelledby="stack">
          <h2 id="stack">Stack</h2>
          <ul className={styles.tags}>{project.tags.map((tag) => <li key={tag} data-case-item>{tag}</li>)}</ul>
        </section>

        <section className={styles.block} data-case-block aria-labelledby="next">
          <h2 id="next">What I would improve</h2>
          <ul className={styles.improve}>{study.next.map((item) => <li key={item} data-case-item>{item}</li>)}</ul>
        </section>

        <Link className={styles.nextProject} href={`/work/${next.slug}/`}>
          <span>Next project</span>
          <strong>{next.name}</strong>
          <ArrowRight size={36} aria-hidden="true" />
        </Link>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Link href="/"><BrandLockup>{profile.name}<span>.</span></BrandLockup></Link>
          <p>{profile.role} · {profile.location}</p>
          <a href={`mailto:${profile.email}`}>Get in touch</a>
        </div>
      </footer>
    </>
  );
}
