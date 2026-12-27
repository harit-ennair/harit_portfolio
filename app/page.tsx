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
import { ContactSection } from "@/components/contact-section";
import { ScrollProgress } from "@/components/scroll-progress";
import { EducationGallery } from "@/components/education-gallery";
import { educationPhotos } from "@/data/education-photos";
import { siteUrl } from "@/lib/site";
import {
  education,
  experience,
  mainStack,
  profile,
  skillGroups,
} from "@/data/portfolio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: `${siteUrl}/`,
  image: `${siteUrl}/harit-ennair.webp`,
  address: { "@type": "PostalAddress", addressLocality: "Casablanca", addressCountry: "MA" },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: mainStack,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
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
              <figure className="identity-photo"><Image src={getAssetPath("/harit-ennair.webp")} width={800} height={1000} alt="Harit Ennair" /></figure>
              <AnimatedSection delay={0.1}>
                <p className="about-lead">
                  {["I turn complex", "requirements into", "clear, useful digital", "experiences."].map(line => <span className="type-mask" key={line}><span data-about-line>{line} </span></span>)}
                </p>
              </AnimatedSection>
              <AnimatedSection delay={0.2} className="body-copy">
                <p>
                  I’m a full-stack web developer and YouCode graduate. My work
                  spans interfaces and backend systems, with experience in Java,
                  Spring Boot, Angular, Laravel, and React.
                </p>
                <p>
                  I value thoughtful collaboration, continuous learning, and
                  the details that make an application dependable.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={0.3}>
                <p className="about-note">
                  <span>20+ web &amp; software projects</span>
                  <span>Agile / Scrum collaboration</span>
                </p>
              </AnimatedSection>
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

        <section id="experience" className="resume section wrap">
          <AnimatedSection direction="left" className="section-rail">
            <span>Experience</span>
            <span>04 / Practice</span>
          </AnimatedSection>
          <div className="section-content">
            <AnimatedSection className="section-topline">
              <h2>
                WORK &amp;
                <br />
                LEARNING.
              </h2>
              <span className="line-stroke" />
            </AnimatedSection>
            <div className="resume-layout">
              <div className="resume-column">
                <h3>Experience</h3>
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
              </div>
              <div className="education-column">
                <h3>Education</h3>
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
              </div>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a href="#top">
            Harit Ennair<span>.</span>
          </a>
          <p>Full-Stack Web Developer · Casablanca</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
