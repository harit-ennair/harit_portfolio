import { Fragment } from "react";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";
import { MotionDirector } from "@/components/motion-director";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { ContentProvider } from "@/components/content-provider";
import { SelectedWork } from "@/components/selected-work";
import { AnimatedSection } from "@/components/animated-section";
import { AnimatedTimeline } from "@/components/animated-timeline";
import { SkillBadges } from "@/components/skill-badges";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { BrandLockup } from "@/components/logo-mark";
import { ContactSection } from "@/components/contact-section";
import { ScrollProgress } from "@/components/scroll-progress";
import { EducationGallery } from "@/components/education-gallery";
import { getContent } from "@/data/content";
import { mainStack } from "@/data/portfolio";
import { fill, type Locale } from "@/lib/i18n";
import { homeJsonLd } from "@/lib/structured-data";

/** Headings are set line by line. */
const lines = (text: string[]) => text.map((line, index) => <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>);

export function HomePage({ locale }: { locale: Locale }) {
  const { ui, profile, navigation, experience, education, educationPhotos, skillGroups, projects, caseStudies } = getContent(locale);
  const { about, skills, resume } = ui;
  const aboutFacts = [
    { label: about.now, value: fill(about.nowValue, { role: experience[0].role, company: experience[0].company }) },
    { label: about.training, value: education[0].school },
    { label: about.based, value: profile.location },
    { label: about.built, value: about.builtValue },
    { label: about.team, value: about.teamValue },
  ];
  const work = projects.map((project) => {
    const { facts, shots, demo } = caseStudies[project.slug];
    return { ...project, facts, shots, hasDemo: Boolean(demo) };
  });

  return (
    <ContentProvider value={{ locale, ui, profile, navigation }}>
      <JsonLd data={homeJsonLd(locale)} />
      <ScrollProgress />
      <a href="#main" className="skip-link">
        {ui.nav.skip}
      </a>
      <Navbar />
      <main id="main">
        <MotionDirector />
        <div className="hero-surface"><HeroSection /></div>

        <section id="about" className="about section wrap">
          <AnimatedSection direction="left" className="section-rail">
            <span>{about.rail[0]}</span>
            <span>{about.rail[1]}</span>
          </AnimatedSection>
          <div className="section-content">
            <AnimatedSection className="section-topline">
              <h2>{lines(about.heading)}</h2>
              <span className="line-stroke" />
            </AnimatedSection>
            <div className="about-columns">
              <figure className="identity-photo"><Image src={getAssetPath("/harit-ennair.webp")} width={800} height={1000} alt={about.photo} /></figure>
              <div className="about-story">
                <AnimatedSection delay={0.1}>
                  <p className="about-lead">
                    {about.lead.map(line => <span className="type-mask" key={line}><span data-about-line>{line} </span></span>)}
                  </p>
                </AnimatedSection>
                <AnimatedSection delay={0.2} className="body-copy">
                  {about.body.map((text) => <p key={text}>{text}</p>)}
                </AnimatedSection>
                <dl className="about-facts">
                  {aboutFacts.map((fact) => (
                    <div className="about-fact" key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <SelectedWork projects={work} />

        <section id="skills" className="skills section">
          <div className="wrap skills-layout">
            <AnimatedSection className="skills-heading">
              <span>{skills.rail}</span>
              <h2>{lines(skills.heading)}</h2>
              <p>{skills.note}</p>
            </AnimatedSection>
            <div className="skills-list"><span className="skill-divider" aria-hidden="true" />
              <SkillBadges groups={skillGroups} highlighted={mainStack} />
            </div>
          </div>
        </section>

        <section id="experience" className="resume section wrap" aria-labelledby="resume-heading">
          <AnimatedSection direction="left" className="section-rail">
            <span>{resume.rail[0]}</span>
            <span>{resume.rail[1]}</span>
          </AnimatedSection>
          <div className="section-content">
            <AnimatedSection className="section-topline">
              <h2 id="resume-heading">{lines(resume.heading)}</h2>
              <p className="resume-context">{resume.context}</p>
            </AnimatedSection>
            <div className="resume-layout">
              <section className="resume-column" aria-labelledby="experience-heading">
                <h3 id="experience-heading">{resume.experience}</h3>
                <AnimatedTimeline>
                  {experience.map((job) => (
                    <article className="resume-item" key={job.company}>
                      <div className="resume-meta">
                        <span>{job.period}</span>
                        <span>{job.location}</span>
                      </div>
                      <div>
                        <h4>{job.role}</h4>
                        <p className="resume-company">{job.company}</p>
                        <p>{job.description}</p>
                      </div>
                    </article>
                  ))}
                </AnimatedTimeline>
              </section>
              <section className="education-column" aria-labelledby="education-heading">
                <h3 id="education-heading">{resume.education}</h3>
                <AnimatedTimeline>
                  {education.map((item, index) => (
                    <article className="education-item" key={item.title}>
                      <div className="resume-meta">
                        {item.period && <span>{item.period}</span>}
                      </div>
                      <h4>{item.title}</h4>
                      <p className="resume-company">{item.school}</p>
                      <p>{item.detail}</p>
                      <EducationGallery
                        title={item.title}
                        photos={educationPhotos[index]}
                      />
                    </article>
                  ))}
                </AnimatedTimeline>
              </section>
            </div>
          </div>
        </section>

        <FaqSection locale={locale} />

        <ContactSection locale={locale} />
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a href="#top">
            <BrandLockup>{profile.name}<span>.</span></BrandLockup>
          </a>
          <p>{profile.role} · {profile.location}</p>
          <a href="#top">{ui.footer.top}</a>
        </div>
      </footer>
    </ContentProvider>
  );
}
