import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CodeXml, Play } from "lucide-react";
import { CaseMotion } from "@/components/case-motion";
import { ContentProvider } from "@/components/content-provider";
import { JsonLd } from "@/components/json-ld";
import { LanguageSwitcher } from "@/components/language-switcher";
import { BrandLockup } from "@/components/logo-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { getContent } from "@/data/content";
import { getAssetPath } from "@/lib/assets";
import { languages, localePath, type Locale } from "@/lib/i18n";
import { projectJsonLd } from "@/lib/structured-data";
import { getTranscript } from "@/lib/transcript";
import styles from "./case-study.module.css";

export function CaseStudyPage({ locale, slug }: { locale: Locale; slug: string }) {
  const { ui, profile, navigation, projects, caseStudies } = getContent(locale);
  const text = ui.study;
  const home = localePath(locale, "/");
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  const study = caseStudies[slug];
  if (!project || !study) notFound();
  const transcript = study.demo && getTranscript(study.demo.captions);
  const next = projects[(index + 1) % projects.length];

  return (
    <ContentProvider value={{ locale, ui, profile, navigation }}>
      <JsonLd data={projectJsonLd(locale, project, study.demo, transcript)} />
      <a href="#main" className="skip-link">{ui.nav.skip}</a>
      <header className="site-header">
        <div className={`wrap nav-layout ${styles.nav}`}>
          <Link className="brand" href={home} aria-label={ui.nav.home}>
            <BrandLockup />
          </Link>
          <Link className={styles.back} href={`${home}#projects`}><ArrowLeft size={16} aria-hidden="true" /> {text.all}</Link>
          <LanguageSwitcher path={`/work/${slug}/`} />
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
            <h2 className={styles.kicker}>{text.problem}</h2>
            <p className={styles.lead}>{study.problem}</p>
            <div className={styles.actions}>
              {study.demo && <a className={styles.primary} href="#demo"><Play size={18} aria-hidden="true" /> {text.watch}</a>}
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
          <h2 id="role">{text.role}</h2>
          <ul className={styles.points}>{study.role.map((item) => <li key={item} data-case-item>{item}</li>)}</ul>
        </section>

        {study.demo && (
          <section id="demo" className={styles.media} aria-labelledby="demo-heading">
            <h2 id="demo-heading">{text.running}</h2>
            <figure>
              <video controls playsInline preload="none" width={study.demo.width} height={study.demo.height} poster={getAssetPath(study.demo.poster)} aria-label={study.demo.label}>
                <source src={getAssetPath(study.demo.src)} type="video/mp4" />
                <track kind="captions" src={getAssetPath(study.demo.captions)} srcLang={locale} label={languages[locale].name} default={locale !== "en"} />
              </video>
              <figcaption>{study.demo.caption}</figcaption>
            </figure>
            <details className={styles.transcript}>
              <summary>{text.transcript}</summary>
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
            <p className={styles.note}>{text.note}</p>
          </section>
        )}

        <section className={styles.block} data-case-block aria-labelledby="flow">
          <h2 id="flow">{text.flow}</h2>
          <ol className={styles.flow}>
            {study.flow.map((step) => <li key={step.title} data-case-item><h3>{step.title}</h3><p>{step.text}</p></li>)}
          </ol>
        </section>

        <section className={styles.block} data-case-block aria-labelledby="decisions">
          <h2 id="decisions">{text.decisions}</h2>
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
          <h2 id="result">{text.result}</h2>
          <ul className={styles.points}>{study.result.map((item) => <li key={item} data-case-item>{item}</li>)}</ul>
        </section>

        <section className={styles.block} data-case-block aria-labelledby="stack">
          <h2 id="stack">{text.stack}</h2>
          <ul className={styles.tags}>{project.tags.map((tag) => <li key={tag} data-case-item>{tag}</li>)}</ul>
        </section>

        <section className={styles.block} data-case-block aria-labelledby="next">
          <h2 id="next">{text.improve}</h2>
          <ul className={styles.improve}>{study.next.map((item) => <li key={item} data-case-item>{item}</li>)}</ul>
        </section>

        <Link className={styles.nextProject} href={localePath(locale, `/work/${next.slug}/`)}>
          <span>{text.next}</span>
          <strong>{next.name}</strong>
          <ArrowRight size={36} aria-hidden="true" />
        </Link>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Link href={home}><BrandLockup>{profile.name}<span>.</span></BrandLockup></Link>
          <p>{profile.role} · {profile.location}</p>
          <a href={`mailto:${profile.email}`}>{text.contact}</a>
        </div>
      </footer>
    </ContentProvider>
  );
}
