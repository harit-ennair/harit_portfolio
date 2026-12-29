import type { Metadata } from "next";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";
import { MotionDirector } from "@/components/motion-director";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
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
import { educationPhotos } from "@/data/education-photos";
import { homeJsonLd } from "@/lib/structured-data";
import {
  education,
  experience,
  mainStack,
  skillGroups,
  profile,
} from "@/data/portfolio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const aboutFacts = [
  { label: "Now", value: `${experience[0].role} at ${experience[0].company}` },
  { label: "Training", value: education[0].school },
  { label: "Based in", value: profile.location },
  { label: "Built", value: "20+ web & software projects" },
  { label: "Teamwork", value: "Agile / Scrum collaboration" },
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <ScrollProgress />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <MotionDirector />
        <div className="hero-surface"><HeroSection /></div>

        <section id="about" className="about section wrap">
          <AnimatedSection direction="left" className="section-rail">
            <span>About</span>
            <span>01 / Profile</span>
          </AnimatedSection>
          <div className="section-content">
            <AnimatedSection className="section-topline">
              <h2>
                GOOD SOFTWARE
                <br />
                STARTS WITH
                <br />
                THE PROBLEM.
              </h2>
              <span className="line-stroke" />
            </AnimatedSection>
            <div className="about-columns">
              <figure className="identity-photo"><Image src={getAssetPath("/harit-ennair.webp")} width={800} height={1000} alt="Harit Ennair, full-stack web developer in Morocco" /></figure>
              <div className="about-story">
                <AnimatedSection delay={0.1}>
                  <p className="about-lead">
                    {["I turn complex requirements into", "clear, useful digital experiences."].map(line => <span className="type-mask" key={line}><span data-about-line>{line} </span></span>)}
                  </p>
                </AnimatedSection>
                <AnimatedSection delay={0.2} className="body-copy">
                  <p>
                    I’m a full-stack web developer in Morocco and a YouCode graduate.
                    My work spans interfaces and backend systems, with experience in Java,
                    Spring Boot, Angular, Laravel, and React.
                  </p>
                  <p>
                    I value thoughtful collaboration, continuous learning, and
                    the details that make an application dependable.
                  </p>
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

        <SelectedWork />

        <section id="skills" className="skills section">
          <div className="wrap skills-layout">
            <AnimatedSection className="skills-heading">
              <span>03 / Skills</span>
              <h2>
                TOOLS &amp;
                <br />
                SKILLS.
              </h2>
              <p>The highlighted technologies are the ones behind the projects above.</p>
            </AnimatedSection>
            <div className="skills-list"><span className="skill-divider" aria-hidden="true" />
              <SkillBadges groups={skillGroups} highlighted={mainStack} />
            </div>
          </div>
        </section>

        <section id="experience" className="resume section wrap" aria-labelledby="resume-heading">
          <AnimatedSection direction="left" className="section-rail">
            <span>Experience</span>
            <span>04 / Practice</span>
          </AnimatedSection>
          <div className="section-content">
            <AnimatedSection className="section-topline">
              <h2 id="resume-heading">
                WORK &amp;
                <br />
                LEARNING.
              </h2>
              <p className="resume-context">Experience, education, and moments from YouCode and Cultur.Ed.</p>
            </AnimatedSection>
            <div className="resume-layout">
              <section className="resume-column" aria-labelledby="experience-heading">
                <h3 id="experience-heading">Experience</h3>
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
                <h3 id="education-heading">Education</h3>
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

        <FaqSection />

        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a href="#top">
            <BrandLockup>Harit Ennair<span>.</span></BrandLockup>
          </a>
          <p>{profile.role} · {profile.location}</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
